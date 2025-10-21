import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { equipmentAPI, categoriesAPI } from '../services/api';
import { EquipmentCategory } from '../types';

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

const AddEquipment: React.FC = () => {
  const navigate = useNavigate();
  
  // State for equipment hierarchy
  const [mainCategories, setMainCategories] = useState<EquipmentCategory[]>([]);
  const [subCategories, setSubCategories] = useState<EquipmentCategory[]>([]);
  const [equipmentTypes, setEquipmentTypes] = useState<EquipmentCategory[]>([]);
  const [subEquipment, setSubEquipment] = useState<EquipmentCategory[]>([]);
  const [specificUnits, setSpecificUnits] = useState<SpecificUnit[]>([]);
  
  // Selected values
  const [selectedMainCategory, setSelectedMainCategory] = useState<number>(0);
  const [selectedSubCategory, setSelectedSubCategory] = useState<number>(0);
  const [selectedEquipmentType, setSelectedEquipmentType] = useState<number>(0);
  const [selectedSubEquipment, setSelectedSubEquipment] = useState<number>(0);
  const [selectedSpecificUnit, setSelectedSpecificUnit] = useState<number>(0);

  const [loading, setLoading] = useState(false);
  const [categoriesLoading, setCategoriesLoading] = useState(true);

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
    loadMainCategories();
  }, []);

  const loadMainCategories = async () => {
  try {
    console.log('🔍 Loading main categories...');
    
    // Try the existing endpoint first
    const response = await categoriesAPI.getAll();
    console.log('✅ Categories loaded:', response.data);
    
    // Filter to get only main categories (Level 1)
    const mainCats = response.data.filter((cat: any) => cat.parentCategoryId === null);
    setMainCategories(mainCats);
    
  } catch (error: any) {
    console.error('❌ Error loading main categories:', error);
    alert('Error loading equipment categories. Please check if backend is running.');
  } finally {
    setCategoriesLoading(false);
  }
};

  const loadSubCategories = async (mainCategoryId: number) => {
  try {
    const response = await categoriesAPI.getAll();
    const subs = response.data.filter((cat: any) => cat.parentCategoryId === mainCategoryId);
    setSubCategories(subs);
    // ... reset other states
  } catch (error) {
    console.error('Error loading sub categories:', error);
  }
};

const loadEquipmentTypes = async (subCategoryId: number) => {
  try {
    const response = await categoriesAPI.getAll();
    const types = response.data.filter((cat: any) => cat.parentCategoryId === subCategoryId);
    setEquipmentTypes(types);
    // ... reset other states
  } catch (error) {
    console.error('Error loading equipment types:', error);
  }
};

const loadSubEquipment = async (equipmentTypeId: number) => {
  try {
    const response = await categoriesAPI.getAll();
    const subs = response.data.filter((cat: any) => cat.parentCategoryId === equipmentTypeId);
    setSubEquipment(subs);
    // ... reset other states
  } catch (error) {
    console.error('Error loading sub equipment:', error);
  }
};

const loadSpecificUnits = async (subEquipmentId: number) => {
  try {
    const response = await categoriesAPI.getSpecificUnits(subEquipmentId);
    setSpecificUnits(response.data);
    setSelectedSpecificUnit(0);
  } catch (error) {
    console.error('Error loading specific units:', error);
    // If specific units endpoint doesn't exist, set empty array
    setSpecificUnits([]);
  }
};

  const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault();
  
  // Find the deepest selected level in the hierarchy
  const selectedSpecificUnitId = findDeepestSelectedLevel();
  
  if (selectedSpecificUnitId === 0) {
    alert('Please select at least the main category and available sub-levels');
    return;
  }

  setLoading(true);

  try {
    const equipmentData = {
      ...formData,
      specificUnitId: selectedSpecificUnitId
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

// NEW: Find the deepest selected level in the hierarchy
const findDeepestSelectedLevel = () => {
  if (selectedSpecificUnit > 0) return selectedSpecificUnit;
  if (selectedSubEquipment > 0) return selectedSubEquipment; 
  if (selectedEquipmentType > 0) return selectedEquipmentType;
  if (selectedSubCategory > 0) return selectedSubCategory;
  if (selectedMainCategory > 0) return selectedMainCategory;
  
  return 0;
};


  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: name === 'specificUnitId' || name === 'outputPower' || name === 'price' ? 
              (value === '' ? 0 : Number(value)) : value
    }));
  };

  const handleMainCategoryChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const value = Number(e.target.value);
    setSelectedMainCategory(value);
    if (value > 0) {
      loadSubCategories(value);
    } else {
      setSubCategories([]);
      setEquipmentTypes([]);
      setSubEquipment([]);
      setSpecificUnits([]);
    }
  };

  const handleSubCategoryChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const value = Number(e.target.value);
    setSelectedSubCategory(value);
    if (value > 0) {
      loadEquipmentTypes(value);
    } else {
      setEquipmentTypes([]);
      setSubEquipment([]);
      setSpecificUnits([]);
    }
  };

  const handleEquipmentTypeChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const value = Number(e.target.value);
    setSelectedEquipmentType(value);
    if (value > 0) {
      loadSubEquipment(value);
    } else {
      setSubEquipment([]);
      setSpecificUnits([]);
    }
  };

  const handleSubEquipmentChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const value = Number(e.target.value);
    setSelectedSubEquipment(value);
    if (value > 0) {
      loadSpecificUnits(value);
    } else {
      setSpecificUnits([]);
    }
  };

const handleSpecificUnitChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
  const value = Number(e.target.value);
  setSelectedSpecificUnit(value);
  
  // Auto-generate serial number if not provided AND we have a specific unit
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

  if (categoriesLoading) {
    return (
      <div className="container">
        <div style={{ textAlign: 'center', padding: '4rem' }}>
          <p>Loading equipment categories...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="container">
      <div style={{ maxWidth: '1000px', margin: '0 auto' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
          <h1 style={{ color: '#1e293b', margin: 0 }}>Register New Equipment</h1>
          <button 
            className="btn btn-primary"
            onClick={() => navigate('/dashboard')}
            style={{ padding: '10px 20px' }}
          >
            ← Back to Dashboard
          </button>
        </div>

        <div className="card">
          <form onSubmit={handleSubmit}>
            {/* Equipment Hierarchy Selection */}
            <div style={{ marginBottom: '2rem' }}>
              <h3 style={{ color: '#1e293b', marginBottom: '1rem', fontSize: '1.125rem' }}>
                Equipment Selection & Classification
              </h3>
              
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem', marginBottom: '1.5rem' }}>
                {/* Main Category */}
                <div className="form-group">
                  <label>Main Category *</label>
                  <select
                    value={selectedMainCategory}
                    onChange={handleMainCategoryChange}
                    required
                  >
                    <option value={0}>Select Main Category</option>
                    {mainCategories.map(category => (
                      <option key={category.id} value={category.id}>
                        {category.name}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Sub Category */}
                <div className="form-group">
                  <label>Sub Category</label>
                  <select
                    value={selectedSubCategory}
                    onChange={handleSubCategoryChange}
                    disabled={!selectedMainCategory}
                  >
                    <option value={0}>Select Sub Category</option>
                    {subCategories.map(category => (
                      <option key={category.id} value={category.id}>
                        {category.name}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Equipment Type */}
                <div className="form-group">
                  <label>Equipment Type</label>
                  <select
                    value={selectedEquipmentType}
                    onChange={handleEquipmentTypeChange}
                    disabled={!selectedSubCategory}
                  >
                    <option value={0}>Select Equipment Type</option>
                    {equipmentTypes.map(type => (
                      <option key={type.id} value={type.id}>
                        {type.name}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Sub Equipment */}
                <div className="form-group">
                  <label>Sub Equipment</label>
                  <select
                    value={selectedSubEquipment}
                    onChange={handleSubEquipmentChange}
                    disabled={!selectedEquipmentType}
                  >
                    <option value={0}>Select Sub Equipment</option>
                    {subEquipment.map(sub => (
                      <option key={sub.id} value={sub.id}>
                        {sub.name}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Specific Unit */}
                <div className="form-group">
                  <label>Specific Unit *</label>
                  <select
                    value={selectedSpecificUnit}
                    onChange={handleSpecificUnitChange}
                    required
                    disabled={!selectedSubEquipment}
                  >
                    <option value={0}>Select Specific Unit</option>
                    {specificUnits.map(unit => (
                      <option key={unit.id} value={unit.id}>
                        {unit.name}
                      </option>
                    ))}
                  </select>
                </div>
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
              <h4 style={{ color: '#1e293b', marginBottom: '1rem' }}>G47 Information</h4>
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
                onClick={() => navigate('/dashboard')}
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

export default AddEquipment;