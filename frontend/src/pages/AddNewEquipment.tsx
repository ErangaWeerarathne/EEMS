import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { equipmentAPI, categoriesAPI } from '../services/api';
//import { SpecificUnit } from '../types';


interface SpecificUnit {
  id: number;
  name: string;
  serialNumberPrefix?: string;
}


interface EquipmentFormData {
  serialNumber: string;
  specificUnitId: number;
  make: string;
  model: string;
  frequencyBand: string;
  outputPower: number;
  procurementFileNo: string;
  procurementFileDate: string;
  price: number;
  qciDate: string;
  warrantyExpiryDate: string;
  securityLevel: string;
  equipmentType: string;
  initialInstalledLocation: string;
  initialInstalledDate: string;
  presentLocation: string;
  presentInstalledDate: string;
  equipmentStatus: string;
  g47Grade: string;
  g47ReferenceNo: string;
  remarks: string;
}

interface PreSelectedEquipment {
  mainCategory: string;
  subCategory: string;
  equipmentType: string;
  subEquipment: string;
  specificUnit: string;
}

const AddNewEquipment: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  
  // Get pre-selected equipment from navigation state (if coming from Main Menu)
  const preSelectedEquipment = location.state?.preSelectedEquipment as PreSelectedEquipment;
  
  const [specificUnits, setSpecificUnits] = useState<SpecificUnit[]>([]);
  const [selectedSpecificUnit, setSelectedSpecificUnit] = useState<number>(0);
  const [loading, setLoading] = useState(false);
  const [unitsLoading, setUnitsLoading] = useState(true);

  const [formData, setFormData] = useState<EquipmentFormData>({
    serialNumber: '',
    specificUnitId: 0,
    make: '',
    model: '',
    frequencyBand: '',
    outputPower: 0,
    procurementFileNo: '',
    procurementFileDate: '',
    price: 0,
    qciDate: '',
    warrantyExpiryDate: '',
    securityLevel: 'Non Secure',
    equipmentType: '',
    initialInstalledLocation: '',
    initialInstalledDate: '',
    presentLocation: '',
    presentInstalledDate: '',
    equipmentStatus: 'Operational',
    g47Grade: '',
    g47ReferenceNo: '',
    remarks: ''
  });

  useEffect(() => {
    loadAllSpecificUnits();
  }, []);

  // NEW: Auto-select equipment when units are loaded and we have pre-selected data
  useEffect(() => {
    if (specificUnits.length > 0 && preSelectedEquipment) {
      autoSelectPreSelectedEquipment();
    }
  }, [specificUnits, preSelectedEquipment]);

  const autoSelectPreSelectedEquipment = () => {
    if (!preSelectedEquipment) return;

    console.log('🔄 Auto-selecting pre-selected equipment:', preSelectedEquipment);
    
    // Try to find and auto-select the specific unit based on the selected equipment path
    if (preSelectedEquipment.specificUnit) {
      const unit = specificUnits.find(su => 
        su.name.toLowerCase().includes(preSelectedEquipment.specificUnit.toLowerCase()) ||
        preSelectedEquipment.specificUnit.toLowerCase().includes(su.name.toLowerCase())
      );
      
      if (unit) {
        console.log('✅ Found matching unit:', unit);
        setSelectedSpecificUnit(unit.id);
        setFormData(prev => ({ ...prev, specificUnitId: unit.id }));
        
        // Auto-generate serial number
        if (unit.serialNumberPrefix && !formData.serialNumber) {
          const timestamp = new Date().getTime().toString().slice(-4);
          setFormData(prev => ({
            ...prev,
            serialNumber: `${unit.serialNumberPrefix}-${timestamp}`
          }));
        }
      } else {
        console.log('⚠️ No exact match found, trying partial match...');
        // Try partial matching for equipment type
        const partialMatch = specificUnits.find(su => 
          preSelectedEquipment.equipmentType?.toLowerCase().includes(su.name.toLowerCase()) ||
          su.name.toLowerCase().includes(preSelectedEquipment.equipmentType?.toLowerCase() || '')
        );
        
        if (partialMatch) {
          console.log('✅ Found partial match:', partialMatch);
          setSelectedSpecificUnit(partialMatch.id);
          setFormData(prev => ({ ...prev, specificUnitId: partialMatch.id }));
          
          if (partialMatch.serialNumberPrefix && !formData.serialNumber) {
            const timestamp = new Date().getTime().toString().slice(-4);
            setFormData(prev => ({
              ...prev,
              serialNumber: `${partialMatch.serialNumberPrefix}-${timestamp}`
            }));
          }
        }
      }
    }
  };

  const loadAllSpecificUnits = async () => {
    try {
      // We'll get all categories and extract specific units
      const response = await categoriesAPI.getAll();
      
      // For now, let's create a simple list of common equipment types
      // In a real app, you'd have a proper API endpoint for this
      const commonUnits: SpecificUnit[] = [
        { id: 1, name: 'VHF Fixed Repeater', serialNumberPrefix: 'VHF-FR' },
        { id: 2, name: 'VHF Mobile Repeater', serialNumberPrefix: 'VHF-MR' },
        { id: 3, name: 'VHF Base Station', serialNumberPrefix: 'VHF-BS' },
        { id: 4, name: 'VHF Handheld Set', serialNumberPrefix: 'VHF-HH' },
        { id: 5, name: 'UHF Fixed Repeater', serialNumberPrefix: 'UHF-FR' },
        { id: 6, name: 'UHF Handheld Set', serialNumberPrefix: 'UHF-HH' },
        { id: 7, name: 'HF Transceiver', serialNumberPrefix: 'HF-TX' },
        { id: 8, name: 'GPS Receiver', serialNumberPrefix: 'GPS-RX' },
        { id: 9, name: 'Radar System', serialNumberPrefix: 'RAD-SYS' },
        { id: 10, name: 'Sonar Equipment', serialNumberPrefix: 'SON-EQ' },
        { id: 11, name: 'Fixed Repeater', serialNumberPrefix: 'FR' },
        { id: 12, name: 'Mobile Repeater', serialNumberPrefix: 'MR' },
        { id: 13, name: 'Base Station', serialNumberPrefix: 'BS' },
        { id: 14, name: 'Hand Held Set', serialNumberPrefix: 'HH' },
        { id: 15, name: 'Man Pack', serialNumberPrefix: 'MP' }
      ];
      
      setSpecificUnits(commonUnits);
    } catch (error: any) {
      console.error('Error loading specific units:', error);
      alert('Error loading equipment types');
    } finally {
      setUnitsLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (selectedSpecificUnit === 0) {
      alert('Please select equipment type');
      return;
    }

    if (!formData.serialNumber || !formData.make || !formData.model) {
      alert('Please fill in all required fields');
      return;
    }

    setLoading(true);

    try {
      const equipmentData = {
        ...formData,
        specificUnitId: selectedSpecificUnit
      };

      await equipmentAPI.create(equipmentData);
      alert('Equipment registered successfully!');
      navigate('/dashboard');
    } catch (error: any) {
      console.error('Error creating equipment:', error);
      alert(error.response?.data?.message || 'Error creating equipment. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: name === 'specificUnitId' || name === 'outputPower' || name === 'price' ? 
              (value === '' ? 0 : Number(value)) : value
    }));
  };

  const handleSpecificUnitChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const value = Number(e.target.value);
    setSelectedSpecificUnit(value);
    setFormData(prev => ({ ...prev, specificUnitId: value }));
    
    // Auto-generate serial number if not provided
    if (value > 0 && !formData.serialNumber) {
      const selectedUnit = specificUnits.find(su => su.id === value);
      if (selectedUnit && selectedUnit.serialNumberPrefix) {
        const timestamp = new Date().getTime().toString().slice(-4);
        setFormData(prev => ({
          ...prev,
          serialNumber: `${selectedUnit.serialNumberPrefix}-${timestamp}`
        }));
      }
    }
  };

  const generateSerialNumber = () => {
    if (selectedSpecificUnit > 0) {
      const selectedUnit = specificUnits.find(su => su.id === selectedSpecificUnit);
      if (selectedUnit && selectedUnit.serialNumberPrefix) {
        const timestamp = new Date().getTime().toString().slice(-6);
        setFormData(prev => ({
          ...prev,
          serialNumber: `${selectedUnit.serialNumberPrefix}-${timestamp}`
        }));
      }
    } else {
      alert('Please select equipment type first');
    }
  };

  if (unitsLoading) {
    return (
      <div className="container">
        <div style={{ textAlign: 'center', padding: '4rem' }}>
          <p>Loading equipment types...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="container">
      <div style={{ maxWidth: '1000px', margin: '0 auto' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
          <div>
            <h1 style={{ color: '#1e293b', margin: 0 }}>Register New Equipment</h1>
            {preSelectedEquipment && (
              <p style={{ color: '#64748b', margin: '0.5rem 0 0 0', fontSize: '0.9rem' }}>
                Pre-selected: {preSelectedEquipment.mainCategory}
                {preSelectedEquipment.subCategory && ` → ${preSelectedEquipment.subCategory}`}
                {preSelectedEquipment.equipmentType && ` → ${preSelectedEquipment.equipmentType}`}
                {preSelectedEquipment.subEquipment && ` → ${preSelectedEquipment.subEquipment}`}
                {preSelectedEquipment.specificUnit && ` → ${preSelectedEquipment.specificUnit}`}
              </p>
            )}
          </div>
          <button 
            className="btn btn-primary"
            onClick={() => navigate(preSelectedEquipment ? '/main-menu' : '/dashboard')}
            style={{ padding: '10px 20px' }}
          >
            ← Back to {preSelectedEquipment ? 'Selection' : 'Dashboard'}
          </button>
        </div>

        <div className="card">
          <form onSubmit={handleSubmit}>
            {/* Quick Equipment Type Selection */}
            <div style={{ marginBottom: '2rem' }}>
              <h3 style={{ color: '#1e293b', marginBottom: '1rem', fontSize: '1.125rem' }}>
                Equipment Type
              </h3>
              
              <div style={{ display: 'grid', gridTemplateColumns: '1fr auto', gap: '1rem', alignItems: 'end' }}>
                <div className="form-group">
                  <label>Equipment Type *</label>
                  <select
                    value={selectedSpecificUnit}
                    onChange={handleSpecificUnitChange}
                    required
                  >
                    <option value={0}>Select Equipment Type</option>
                    {specificUnits.map(unit => (
                      <option key={unit.id} value={unit.id}>
                        {unit.name} {unit.serialNumberPrefix && `(${unit.serialNumberPrefix})`}
                      </option>
                    ))}
                  </select>
                </div>

                <button 
                  type="button"
                  className="btn btn-secondary"
                  onClick={generateSerialNumber}
                  disabled={!selectedSpecificUnit}
                  style={{ padding: '10px 16px', whiteSpace: 'nowrap' }}
                >
                  Generate Serial No
                </button>
              </div>
            </div>

            {/* Equipment Details */}
            <h3 style={{ color: '#1e293b', marginBottom: '1rem', fontSize: '1.125rem' }}>
              Equipment Details
            </h3>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1rem' }}>
              <div className="form-group">
                <label>Equipment Serial Number *</label>
                <input
                  type="text"
                  name="serialNumber"
                  value={formData.serialNumber}
                  onChange={handleChange}
                  required
                  placeholder="e.g., VHF-FR-1234"
                />
              </div>

              <div className="form-group">
                <label>Make *</label>
                <input
                  type="text"
                  name="make"
                  value={formData.make}
                  onChange={handleChange}
                  required
                  placeholder="e.g., HYT"
                />
              </div>

              <div className="form-group">
                <label>Model *</label>
                <input
                  type="text"
                  name="model"
                  value={formData.model}
                  onChange={handleChange}
                  required
                  placeholder="e.g., TC-2685"
                />
              </div>

              <div className="form-group">
                <label>Frequency Band</label>
                <input
                  type="text"
                  name="frequencyBand"
                  value={formData.frequencyBand}
                  onChange={handleChange}
                  placeholder="e.g., VHF"
                />
              </div>

              <div className="form-group">
                <label>Output Power (W)</label>
                <input
                  type="number"
                  name="outputPower"
                  value={formData.outputPower}
                  onChange={handleChange}
                  step="0.01"
                  placeholder="e.g., 50.0"
                />
              </div>

              <div className="form-group">
                <label>Equipment Status</label>
                <select
                  name="equipmentStatus"
                  value={formData.equipmentStatus}
                  onChange={handleChange}
                >
                  <option value="Operational">Operational</option>
                  <option value="Under Maintenance">Under Maintenance</option>
                  <option value="Out of Service">Out of Service</option>
                </select>
              </div>

              <div className="form-group">
                <label>Present Location</label>
                <input
                  type="text"
                  name="presentLocation"
                  value={formData.presentLocation}
                  onChange={handleChange}
                  placeholder="e.g., NHQ, Colombo"
                />
              </div>

              <div className="form-group">
                <label>Security Level</label>
                <select
                  name="securityLevel"
                  value={formData.securityLevel}
                  onChange={handleChange}
                >
                  <option value="Non Secure">Non Secure</option>
                  <option value="Secure">Secure</option>
                  <option value="Classified">Classified</option>
                </select>
              </div>

              <div className="form-group">
                <label>QCI Date</label>
                <input
                  type="date"
                  name="qciDate"
                  value={formData.qciDate}
                  onChange={handleChange}
                />
              </div>

              <div className="form-group">
                <label>Warranty Expiry Date</label>
                <input
                  type="date"
                  name="warrantyExpiryDate"
                  value={formData.warrantyExpiryDate}
                  onChange={handleChange}
                />
              </div>
            </div>

            {/* Additional Details */}
            <div style={{ marginTop: '1.5rem' }}>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1rem' }}>
                <div className="form-group">
                  <label>Procurement File No</label>
                  <input
                    type="text"
                    name="procurementFileNo"
                    value={formData.procurementFileNo}
                    onChange={handleChange}
                    placeholder="e.g., PROC-2024-001"
                  />
                </div>

                <div className="form-group">
                  <label>Procurement File Date</label>
                  <input
                    type="date"
                    name="procurementFileDate"
                    value={formData.procurementFileDate}
                    onChange={handleChange}
                  />
                </div>

                <div className="form-group">
                  <label>Price (LKR)</label>
                  <input
                    type="number"
                    name="price"
                    value={formData.price}
                    onChange={handleChange}
                    step="0.01"
                    placeholder="e.g., 250000.00"
                  />
                </div>

                <div className="form-group">
                  <label>Initial Installed Location</label>
                  <input
                    type="text"
                    name="initialInstalledLocation"
                    value={formData.initialInstalledLocation}
                    onChange={handleChange}
                    placeholder="e.g., Workshop A"
                  />
                </div>

                <div className="form-group">
                  <label>Initial Installed Date</label>
                  <input
                    type="date"
                    name="initialInstalledDate"
                    value={formData.initialInstalledDate}
                    onChange={handleChange}
                  />
                </div>

                <div className="form-group">
                  <label>Present Installed Date</label>
                  <input
                    type="date"
                    name="presentInstalledDate"
                    value={formData.presentInstalledDate}
                    onChange={handleChange}
                  />
                </div>
              </div>
            </div>

            {/* G47 Information */}
            <div style={{ marginTop: '1.5rem' }}>
              <h4 style={{ color: '#1e293b', marginBottom: '1rem' }}>G47 Information (Optional)</h4>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1rem' }}>
                <div className="form-group">
                  <label>G47 Grade</label>
                  <input
                    type="text"
                    name="g47Grade"
                    value={formData.g47Grade}
                    onChange={handleChange}
                    placeholder="e.g., A, B, C"
                  />
                </div>

                <div className="form-group">
                  <label>G47 Reference No</label>
                  <input
                    type="text"
                    name="g47ReferenceNo"
                    value={formData.g47ReferenceNo}
                    onChange={handleChange}
                    placeholder="e.g., G47-REF-001"
                  />
                </div>
              </div>
            </div>

            {/* Remarks */}
            <div className="form-group" style={{ marginTop: '1.5rem' }}>
              <label>Remarks</label>
              <textarea
                name="remarks"
                value={formData.remarks}
                onChange={handleChange}
                rows={3}
                placeholder="Any additional remarks or notes"
              />
            </div>

            {/* Submit Buttons */}
            <div style={{ display: 'flex', gap: '1rem', marginTop: '2rem' }}>
              <button 
                type="submit" 
                className="btn btn-primary"
                disabled={loading}
                style={{ padding: '12px 24px' }}
              >
                {loading ? 'Saving Equipment...' : 'Save Equipment'}
              </button>
              <button 
                type="button" 
                className="btn btn-danger"
                onClick={() => navigate(preSelectedEquipment ? '/main-menu' : '/dashboard')}
                style={{ padding: '12px 24px' }}
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default AddNewEquipment;