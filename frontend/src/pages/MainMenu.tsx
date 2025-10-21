import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

// Updated data structure based on your PDF hierarchy
const equipmentData = {
  mainCategories: [
    {
      id: 1,
      name: 'Electronic and Telecommunication',
      subCategories: [
        {
          id: 101,
          name: 'Communication and EW Systems',
          equipmentTypes: [
            {
              id: 1001,
              name: 'RF communication',
              subEquipment: [
                {
                  id: 10001,
                  name: 'HF Communication',
                  specificUnits: []
                },
                {
                  id: 10002,
                  name: 'VHF Communication',
                  specificUnits: [
                    { id: 100021, name: 'Fixed Repeater' },
                    { id: 100022, name: 'Mobile Repeater' },
                    { id: 100023, name: 'Base Station com set' },
                    { id: 100024, name: 'Man Pack' },
                    { id: 100025, name: 'Hand Held com set' }
                  ]
                },
                {
                  id: 10003,
                  name: 'UHF Communication',
                  specificUnits: [
                    { id: 100031, name: 'Fixed Repeater' },
                    { id: 100032, name: 'Base Station com set' },
                    { id: 100033, name: 'Hand Held com set' }
                  ]
                }
              ]
            },
            {
              id: 1002,
              name: 'Ground to Air VHF communication',
              subEquipment: [],
              specificUnits: []
            },
            {
              id: 1003,
              name: 'GMDSS communication equipments',
              subEquipment: [],
              specificUnits: []
            },
            {
              id: 1004,
              name: 'EW, ECM and ESM equipment',
              subEquipment: [],
              specificUnits: []
            },
            {
              id: 1005,
              name: 'Satellite communication equipment',
              subEquipment: [],
              specificUnits: []
            },
            {
              id: 1006,
              name: 'Intercom systems',
              subEquipment: [],
              specificUnits: []
            },
            {
              id: 1007,
              name: 'Gun com systems',
              subEquipment: [],
              specificUnits: []
            }
          ]
        },
        {
          id: 102,
          name: 'Navigational Aids & Surveillance Sensors/Equipment/Systems',
          equipmentTypes: [
            {
              id: 1008,
              name: 'Radar',
              subEquipment: [],
              specificUnits: []
            },
            {
              id: 1009,
              name: 'Navigational safety systems/equipment',
              subEquipment: [
                {
                  id: 100091,
                  name: 'SART',
                  specificUnits: []
                },
                {
                  id: 100092,
                  name: 'EPIRB',
                  specificUnits: []
                }
              ]
            },
            {
              id: 1010,
              name: 'Global Positioning Systems (GPS)',
              subEquipment: [],
              specificUnits: []
            },
            {
              id: 1011,
              name: 'Sonar and Echo Sounder',
              subEquipment: [],
              specificUnits: []
            },
            {
              id: 1012,
              name: 'Automatic Identification System (AIS)',
              subEquipment: [],
              specificUnits: []
            },
            {
              id: 1013,
              name: 'Electronic chart equipment/systems',
              subEquipment: [
                {
                  id: 10131,
                  name: 'ECDIS',
                  specificUnits: []
                },
                {
                  id: 10132,
                  name: 'Max Sea',
                  specificUnits: []
                }
              ]
            },
            {
              id: 1014,
              name: 'Heading Sensor',
              subEquipment: [],
              specificUnits: []
            },
            {
              id: 1015,
              name: 'Anemometers & Wind sensors',
              subEquipment: [],
              specificUnits: []
            }
          ]
        },
        {
          id: 103,
          name: 'General Electronic Systems',
          equipmentTypes: [
            {
              id: 1016,
              name: 'Audio and video equipment',
              subEquipment: [
                {
                  id: 10161,
                  name: 'Power amplifier',
                  specificUnits: []
                },
                {
                  id: 10162,
                  name: 'PA amplifier',
                  specificUnits: []
                },
                {
                  id: 10163,
                  name: 'Speaker(Active/Passive)',
                  specificUnits: []
                },
                {
                  id: 10164,
                  name: 'Sound Mixer',
                  specificUnits: []
                },
                {
                  id: 10165,
                  name: 'Microphone',
                  specificUnits: []
                }
              ]
            },
            {
              id: 1017,
              name: 'Cable (CATV) and satellite TV',
              subEquipment: [],
              specificUnits: []
            },
            {
              id: 1018,
              name: 'Closed Circuit TV (CCTV) equipment/system',
              subEquipment: [
                {
                  id: 10181,
                  name: 'DVR',
                  specificUnits: []
                },
                {
                  id: 10182,
                  name: 'NVR',
                  specificUnits: []
                },
                {
                  id: 10183,
                  name: 'CCTV Camera',
                  specificUnits: []
                }
              ]
            }
          ]
        },
        {
          id: 104,
          name: 'Telecommunication and Data communication Equipment/Systems',
          equipmentTypes: [
            {
              id: 1019,
              name: 'Radio link',
              subEquipment: [],
              specificUnits: []
            },
            {
              id: 1020,
              name: 'Data communication equipment',
              subEquipment: [
                {
                  id: 10201,
                  name: 'Switches',
                  specificUnits: []
                },
                {
                  id: 10202,
                  name: 'Routers',
                  specificUnits: []
                },
                {
                  id: 10203,
                  name: 'Wireless devices',
                  specificUnits: []
                }
              ]
            },
            {
              id: 1021,
              name: 'PABXs',
              subEquipment: [],
              specificUnits: []
            }
          ]
        },
        {
          id: 105,
          name: 'TOWER DETAILS',
          equipmentTypes: [],
          specificUnits: []
        }
      ]
    },
    {
      id: 2,
      name: 'Power & Utility',
      subCategories: [
        {
          id: 201,
          name: 'Electricity Bill details',
          equipmentTypes: [],
          specificUnits: []
        },
        {
          id: 202,
          name: 'Fuel Bill details',
          equipmentTypes: [],
          specificUnits: []
        },
        {
          id: 203,
          name: 'Generator details',
          equipmentTypes: [
            {
              id: 2031,
              name: 'Shore Base Generators',
              subEquipment: [],
              specificUnits: []
            },
            {
              id: 2032,
              name: 'Mobile Generators',
              subEquipment: [],
              specificUnits: []
            }
          ]
        }
      ]
    },
    {
      id: 3,
      name: 'Fleet & Weapon Engineering',
      subCategories: [
        {
          id: 301,
          name: 'EOD',
          equipmentTypes: [],
          specificUnits: []
        },
        {
          id: 302,
          name: 'Weapon Systems',
          equipmentTypes: [],
          specificUnits: []
        },
        {
          id: 303,
          name: 'GYRO',
          equipmentTypes: [],
          specificUnits: []
        },
        {
          id: 304,
          name: 'Xenon Search lights',
          equipmentTypes: [],
          specificUnits: []
        },
        {
          id: 305,
          name: 'Speed Log',
          equipmentTypes: [],
          specificUnits: []
        },
        {
          id: 306,
          name: 'Engine',
          equipmentTypes: [],
          specificUnits: []
        }
      ]
    }
  ]
};

const MainMenu: React.FC = () => {
  const navigate = useNavigate();
  const [selectedMainCategory, setSelectedMainCategory] = useState<string>('');
  const [selectedSubCategory, setSelectedSubCategory] = useState<string>('');
  const [selectedEquipmentType, setSelectedEquipmentType] = useState<string>('');
  const [selectedSubEquipment, setSelectedSubEquipment] = useState<string>('');
  const [selectedSpecificUnit, setSelectedSpecificUnit] = useState<string>('');

  const getCurrentSubCategories = () => {
    if (!selectedMainCategory) return [];
    const mainCat = equipmentData.mainCategories.find(cat => cat.name === selectedMainCategory);
    return mainCat ? mainCat.subCategories : [];
  };

  const getCurrentEquipmentTypes = () => {
    if (!selectedSubCategory) return [];
    const subCat = getCurrentSubCategories().find(sub => sub.name === selectedSubCategory);
    return subCat ? subCat.equipmentTypes : [];
  };

  const getCurrentSubEquipment = () => {
    if (!selectedEquipmentType) return [];
    const eqType = getCurrentEquipmentTypes().find(type => type.name === selectedEquipmentType);
    return eqType ? eqType.subEquipment : [];
  };

  const getCurrentSpecificUnits = () => {
    if (!selectedSubEquipment) return [];
    const subEq = getCurrentSubEquipment().find(sub => sub.name === selectedSubEquipment);
    return subEq ? subEq.specificUnits : [];
  };

  // Check if current selection path is complete (reached the end)
  const isSelectionPathComplete = () => {
    const currentSubCategories = getCurrentSubCategories();
    const currentEquipmentTypes = getCurrentEquipmentTypes();
    const currentSubEquipment = getCurrentSubEquipment();
    const currentSpecificUnits = getCurrentSpecificUnits();

    // Case 1: No subcategories at all (direct submit after main category)
    if (selectedMainCategory && currentSubCategories.length === 0) {
      return true;
    }

    // Case 2: No equipment types (submit after subcategory)
    if (selectedSubCategory && currentEquipmentTypes.length === 0) {
      return true;
    }

    // Case 3: No sub-equipment (submit after equipment type)
    if (selectedEquipmentType && currentSubEquipment.length === 0) {
      return true;
    }

    // Case 4: No specific units (submit after sub-equipment)
    if (selectedSubEquipment && currentSpecificUnits.length === 0) {
      return true;
    }

    // Case 5: All levels selected including specific unit
    if (selectedSpecificUnit) {
      return true;
    }

    return false;
  };

  const handleSubmit = () => {
    if (isSelectionPathComplete()) {
      navigate('/equipment-actions', { 
        state: { 
          selectedEquipment: {
            mainCategory: selectedMainCategory,
            subCategory: selectedSubCategory,
            equipmentType: selectedEquipmentType,
            subEquipment: selectedSubEquipment,
            specificUnit: selectedSpecificUnit
          }
        }
      });
    }
  };

  const handleReset = () => {
    setSelectedMainCategory('');
    setSelectedSubCategory('');
    setSelectedEquipmentType('');
    setSelectedSubEquipment('');
    setSelectedSpecificUnit('');
  };

  // Check if any selection has been made
  const hasSelection = selectedMainCategory || selectedSubCategory || selectedEquipmentType || selectedSubEquipment || selectedSpecificUnit;

  return (
    <div className="container">
      <div style={{ 
        maxWidth: '1200px', 
        margin: '0 auto',
        padding: '2rem 1rem'
      }}>
        {/* Header */}
        

        {/* Equipment Selection Section */}
        <div style={{
          background: 'white',
          borderRadius: '8px',
          padding: '2rem',
          boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
          border: '1px solid #e2e8f0',
          marginBottom: '2rem'
        }}>
          <h2 style={{ 
            textAlign: 'center',
            color: '#1e293b', 
            marginBottom: '1.5rem',
            fontWeight: '600',
            fontSize: '1.25rem'
          }}>
            Equipment Selection & Classification
          </h2>
          <p style={{ 
            textAlign: 'center',
            color: '#64748b', 
            marginBottom: '2rem',
            fontSize: '0.95rem'
          }}>
            Select equipment using the hierarchical classification system
          </p>

          {/* Horizontal Selection Grid */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
            gap: '1rem',
            marginBottom: '2rem'
          }}>
            {/* Main Category */}
            <div>
              <label style={{
                display: 'block',
                marginBottom: '8px',
                fontWeight: '500',
                color: '#374151',
                fontSize: '0.875rem'
              }}>
                Main Category
              </label>
              <select
                value={selectedMainCategory}
                onChange={(e) => {
                  setSelectedMainCategory(e.target.value);
                  setSelectedSubCategory('');
                  setSelectedEquipmentType('');
                  setSelectedSubEquipment('');
                  setSelectedSpecificUnit('');
                }}
                style={{
                  width: '100%',
                  padding: '10px 12px',
                  border: '1.5px solid #e2e8f0',
                  borderRadius: '6px',
                  fontSize: '0.9375rem',
                  background: 'white',
                  transition: 'all 0.2s ease',
                  cursor: 'pointer',
                  fontFamily: 'inherit'
                }}
              >
                <option value="">Select category...</option>
                {equipmentData.mainCategories.map(category => (
                  <option key={category.id} value={category.name}>
                    {category.name}
                  </option>
                ))}
              </select>
            </div>

            {/* Sub Category */}
            <div>
              <label style={{
                display: 'block',
                marginBottom: '8px',
                fontWeight: '500',
                color: '#374151',
                fontSize: '0.875rem'
              }}>
                Sub Category
              </label>
              <select
                value={selectedSubCategory}
                onChange={(e) => {
                  setSelectedSubCategory(e.target.value);
                  setSelectedEquipmentType('');
                  setSelectedSubEquipment('');
                  setSelectedSpecificUnit('');
                }}
                disabled={!selectedMainCategory}
                style={{
                  width: '100%',
                  padding: '10px 12px',
                  border: '1.5px solid #e2e8f0',
                  borderRadius: '6px',
                  fontSize: '0.9375rem',
                  background: selectedMainCategory ? 'white' : '#f9fafb',
                  transition: 'all 0.2s ease',
                  cursor: selectedMainCategory ? 'pointer' : 'not-allowed',
                  fontFamily: 'inherit',
                  opacity: selectedMainCategory ? 1 : 0.6
                }}
              >
                <option value="">Select subcategory...</option>
                {getCurrentSubCategories().map(category => (
                  <option key={category.id} value={category.name}>
                    {category.name}
                  </option>
                ))}
              </select>
            </div>

            {/* Equipment Type */}
            <div>
              <label style={{
                display: 'block',
                marginBottom: '8px',
                fontWeight: '500',
                color: '#374151',
                fontSize: '0.875rem'
              }}>
                Equipment Type
              </label>
              <select
                value={selectedEquipmentType}
                onChange={(e) => {
                  setSelectedEquipmentType(e.target.value);
                  setSelectedSubEquipment('');
                  setSelectedSpecificUnit('');
                }}
                disabled={!selectedSubCategory}
                style={{
                  width: '100%',
                  padding: '10px 12px',
                  border: '1.5px solid #e2e8f0',
                  borderRadius: '6px',
                  fontSize: '0.9375rem',
                  background: selectedSubCategory ? 'white' : '#f9fafb',
                  transition: 'all 0.2s ease',
                  cursor: selectedSubCategory ? 'pointer' : 'not-allowed',
                  fontFamily: 'inherit',
                  opacity: selectedSubCategory ? 1 : 0.6
                }}
              >
                <option value="">Select equipment...</option>
                {getCurrentEquipmentTypes().map(type => (
                  <option key={type.id} value={type.name}>
                    {type.name}
                  </option>
                ))}
              </select>
            </div>

            {/* Sub Equipment */}
            <div>
              <label style={{
                display: 'block',
                marginBottom: '8px',
                fontWeight: '500',
                color: '#374151',
                fontSize: '0.875rem'
              }}>
                Sub Equipment
              </label>
              <select
                value={selectedSubEquipment}
                onChange={(e) => {
                  setSelectedSubEquipment(e.target.value);
                  setSelectedSpecificUnit('');
                }}
                disabled={!selectedEquipmentType}
                style={{
                  width: '100%',
                  padding: '10px 12px',
                  border: '1.5px solid #e2e8f0',
                  borderRadius: '6px',
                  fontSize: '0.9375rem',
                  background: selectedEquipmentType ? 'white' : '#f9fafb',
                  transition: 'all 0.2s ease',
                  cursor: selectedEquipmentType ? 'pointer' : 'not-allowed',
                  fontFamily: 'inherit',
                  opacity: selectedEquipmentType ? 1 : 0.6
                }}
              >
                <option value="">Select sub-equipment...</option>
                {getCurrentSubEquipment().map(sub => (
                  <option key={sub.id} value={sub.name}>
                    {sub.name}
                  </option>
                ))}
              </select>
            </div>

            {/* Specific Unit - Only show if needed */}
            {selectedSubEquipment && getCurrentSpecificUnits().length > 0 && (
              <div>
                <label style={{
                  display: 'block',
                  marginBottom: '8px',
                  fontWeight: '500',
                  color: '#374151',
                  fontSize: '0.875rem'
                }}>
                  Specific Unit
                </label>
                <select
                  value={selectedSpecificUnit}
                  onChange={(e) => setSelectedSpecificUnit(e.target.value)}
                  style={{
                    width: '100%',
                    padding: '10px 12px',
                    border: '1.5px solid #e2e8f0',
                    borderRadius: '6px',
                    fontSize: '0.9375rem',
                    background: 'white',
                    transition: 'all 0.2s ease',
                    cursor: 'pointer',
                    fontFamily: 'inherit'
                  }}
                >
                  <option value="">Select specific unit...</option>
                  {getCurrentSpecificUnits().map(unit => (
                    <option key={unit.id} value={unit.name}>
                      {unit.name}
                    </option>
                  ))}
                </select>
              </div>
            )}
          </div>

          {/* Action Buttons */}
          <div style={{ 
            display: 'flex', 
            gap: '1rem', 
            justifyContent: 'center',
            marginTop: '1.5rem'
          }}>
            {/* Reset Button */}
            {hasSelection && (
              <button
                onClick={handleReset}
                style={{
                  background: '#ef4444',
                  color: 'white',
                  border: 'none',
                  padding: '10px 24px',
                  borderRadius: '6px',
                  fontSize: '0.9375rem',
                  fontWeight: '500',
                  cursor: 'pointer',
                  transition: 'all 0.2s ease',
                  fontFamily: 'inherit'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = '#dc2626';
                  e.currentTarget.style.transform = 'translateY(-1px)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = '#ef4444';
                  e.currentTarget.style.transform = 'translateY(0)';
                }}
              >
                Reset Selection
              </button>
            )}

            {/* Submit Button */}
            {isSelectionPathComplete() && (
              <button
                onClick={handleSubmit}
                style={{
                  background: '#10b981',
                  color: 'white',
                  border: 'none',
                  padding: '10px 32px',
                  borderRadius: '6px',
                  fontSize: '0.9375rem',
                  fontWeight: '500',
                  cursor: 'pointer',
                  transition: 'all 0.2s ease',
                  fontFamily: 'inherit'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = '#059669';
                  e.currentTarget.style.transform = 'translateY(-1px)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = '#10b981';
                  e.currentTarget.style.transform = 'translateY(0)';
                }}
              >
                Continue to Equipment Actions →
              </button>
            )}
          </div>
        </div>

        {/* Selected Equipment Preview */}
        {isSelectionPathComplete() && (
          <div style={{
            background: '#f8fafc',
            borderRadius: '6px',
            padding: '1.5rem',
            border: '1px solid #e2e8f0'
          }}>
            <h4 style={{ 
              margin: '0 0 12px 0',
              color: '#1e293b',
              fontSize: '1rem',
              fontWeight: '500',
              textAlign: 'center'
            }}>
              Selected Equipment Preview
            </h4>
            <div style={{ 
              display: 'grid', 
              gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', 
              gap: '12px',
              fontSize: '0.875rem'
            }}>
              <div><strong style={{ color: '#64748b' }}>Main Category:</strong> {selectedMainCategory}</div>
              {selectedSubCategory && <div><strong style={{ color: '#64748b' }}>Sub Category:</strong> {selectedSubCategory}</div>}
              {selectedEquipmentType && <div><strong style={{ color: '#64748b' }}>Equipment Type:</strong> {selectedEquipmentType}</div>}
              {selectedSubEquipment && <div><strong style={{ color: '#64748b' }}>Sub Equipment:</strong> {selectedSubEquipment}</div>}
              {selectedSpecificUnit && <div><strong style={{ color: '#64748b' }}>Specific Unit:</strong> {selectedSpecificUnit}</div>}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default MainMenu;