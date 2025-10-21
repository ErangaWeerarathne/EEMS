import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { equipmentAPI, categoriesAPI } from '../services/api';
import { Equipment, EquipmentCategory } from '../types';

const Dashboard: React.FC = () => {
  const navigate = useNavigate();
  const [equipments, setEquipments] = useState<Equipment[]>([]);
  const [categories, setCategories] = useState<EquipmentCategory[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState<string>('');
  const [searchTerm, setSearchTerm] = useState<string>('');

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const [equipmentsRes, categoriesRes] = await Promise.all([
        equipmentAPI.getAll(),
        categoriesAPI.getHierarchy()
      ]);
      
      setEquipments(equipmentsRes.data);
      setCategories(categoriesRes.data);
    } catch (error) {
      console.error('Error loading data:', error);
      alert('Error loading equipment data');
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = async () => {
    if (!searchTerm.trim()) {
      loadData();
      return;
    }

    try {
      setLoading(true);
      const response = await equipmentAPI.search(searchTerm);
      setEquipments(response.data);
    } catch (error) {
      console.error('Error searching equipment:', error);
      alert('Error searching equipment');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: number) => {
    if (!window.confirm('Are you sure you want to delete this equipment?')) {
      return;
    }

    try {
      await equipmentAPI.delete(id);
      alert('Equipment deleted successfully');
      loadData();
    } catch (error) {
      console.error('Error deleting equipment:', error);
      alert('Error deleting equipment');
    }
  };

  const filteredEquipments = selectedCategory
    ? equipments.filter(eq => eq.category.name === selectedCategory)
    : equipments;

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Operational':
        return { backgroundColor: '#d4edda', color: '#155724' };
      case 'Under Maintenance':
        return { backgroundColor: '#fff3cd', color: '#856404' };
      case 'Out of Service':
        return { backgroundColor: '#f8d7da', color: '#721c24' };
      default:
        return { backgroundColor: '#e2e3e5', color: '#383d41' };
    }
  };

  if (loading) {
    return (
      <div className="container">
        <div style={{ 
          textAlign: 'center', 
          padding: '4rem',
          background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
          borderRadius: '15px',
          margin: '2rem 0',
          color: 'white'
        }}>
          <div style={{
            fontSize: '2rem',
            marginBottom: '1rem'
          }}>
            ⚡
          </div>
          <h3>Loading Equipment Data...</h3>
          <p>Please wait while we load your equipment information</p>
        </div>
      </div>
    );
  }

  return (
    <div className="container">
      {/* Header Section with Gradient */}
      <div style={{
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        borderRadius: '15px',
        padding: '2rem',
        marginBottom: '2rem',
        color: 'white',
        boxShadow: '0 10px 30px rgba(0,0,0,0.2)',
        transform: 'translateY(0)',
        transition: 'transform 0.3s ease, box-shadow 0.3s ease'
      }} className="header-card">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div>
            <h1 style={{ margin: 0, fontSize: '2.5rem', fontWeight: 'bold' }}>Equipment Dashboard</h1>
            <p style={{ margin: '0.5rem 0 0 0', opacity: 0.9 }}>Manage all naval equipment in one place</p>
          </div>
          <button 
            className="btn btn-primary"
            onClick={() => navigate('/equipment/add-new')}
            style={{
              background: 'rgba(255,255,255,0.2)',
              border: '2px solid rgba(255,255,255,0.3)',
              color: 'white',
              padding: '0.75rem 1.5rem',
              borderRadius: '8px',
              fontWeight: 'bold',
              transition: 'all 0.3s ease',
              backdropFilter: 'blur(10px)'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = 'rgba(255,255,255,0.3)';
              e.currentTarget.style.transform = 'translateY(-2px)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = 'rgba(255,255,255,0.2)';
              e.currentTarget.style.transform = 'translateY(0)';
            }}
          >
            + Add New Equipment
          </button>
        </div>
      </div>

      {/* Search and Filter Section */}
      <div style={{
        background: 'white',
        borderRadius: '15px',
        padding: '2rem',
        marginBottom: '2rem',
        boxShadow: '0 5px 15px rgba(0,0,0,0.1)',
        transition: 'transform 0.3s ease, box-shadow 0.3s ease'
      }} className="search-card"
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = 'translateY(-5px)';
        e.currentTarget.style.boxShadow = '0 10px 25px rgba(0,0,0,0.15)';
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = 'translateY(0)';
        e.currentTarget.style.boxShadow = '0 5px 15px rgba(0,0,0,0.1)';
      }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem', marginBottom: '1.5rem' }}>
          <div className="form-group">
            <label style={{ fontWeight: 'bold', marginBottom: '0.5rem', display: 'block' }}>🔍 Search Equipment</label>
            <div style={{ display: 'flex', gap: '0.5rem' }}>
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search by serial number, make, model..."
                onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
                style={{
                  flex: 1,
                  padding: '0.75rem',
                  border: '2px solid #e9ecef',
                  borderRadius: '8px',
                  transition: 'all 0.3s ease',
                  fontSize: '1rem'
                }}
                onFocus={(e) => {
                  e.target.style.borderColor = '#667eea';
                  e.target.style.boxShadow = '0 0 0 3px rgba(102, 126, 234, 0.1)';
                }}
                onBlur={(e) => {
                  e.target.style.borderColor = '#e9ecef';
                  e.target.style.boxShadow = 'none';
                }}
              />
              <button 
                className="btn btn-primary"
                onClick={handleSearch}
                style={{
                  whiteSpace: 'nowrap',
                  padding: '0.75rem 1.5rem',
                  background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                  border: 'none',
                  borderRadius: '8px',
                  color: 'white',
                  fontWeight: 'bold',
                  transition: 'all 0.3s ease',
                  transform: 'translateY(0)'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'translateY(-2px)';
                  e.currentTarget.style.boxShadow = '0 5px 15px rgba(102, 126, 234, 0.4)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.boxShadow = 'none';
                }}
              >
                Search
              </button>
            </div>
          </div>

          <div className="form-group">
            <label style={{ fontWeight: 'bold', marginBottom: '0.5rem', display: 'block' }}>📊 Filter by Category</label>
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              style={{
                width: '100%',
                padding: '0.75rem',
                border: '2px solid #e9ecef',
                borderRadius: '8px',
                fontSize: '1rem',
                background: 'white',
                transition: 'all 0.3s ease',
                cursor: 'pointer'
              }}
              onFocus={(e) => {
                e.target.style.borderColor = '#667eea';
                e.target.style.boxShadow = '0 0 0 3px rgba(102, 126, 234, 0.1)';
              }}
              onBlur={(e) => {
                e.target.style.borderColor = '#e9ecef';
                e.target.style.boxShadow = 'none';
              }}
            >
              <option value="">All Categories</option>
              {categories.map(category => (
                <option key={category.id} value={category.name}>
                  {category.name}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div style={{ 
          display: 'flex', 
          justifyContent: 'space-between', 
          alignItems: 'center',
          padding: '1rem',
          background: 'linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%)',
          borderRadius: '8px'
        }}>
          <div style={{ fontSize: '1.1rem', fontWeight: 'bold' }}>
            📦 Total Equipment: <span style={{ color: '#667eea' }}>{filteredEquipments.length}</span> items
          </div>
          <button 
            className="btn btn-primary"
            onClick={loadData}
            style={{
              padding: '0.5rem 1rem',
              background: 'white',
              border: '2px solid #667eea',
              color: '#667eea',
              borderRadius: '6px',
              fontWeight: 'bold',
              transition: 'all 0.3s ease'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = '#667eea';
              e.currentTarget.style.color = 'white';
              e.currentTarget.style.transform = 'rotate(5deg)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = 'white';
              e.currentTarget.style.color = '#667eea';
              e.currentTarget.style.transform = 'rotate(0)';
            }}
          >
            🔄 Refresh
          </button>
        </div>
      </div>

      {/* Statistics Cards */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
        gap: '1.5rem',
        marginBottom: '2rem'
      }}>
        {[
          { title: 'Total Equipment', value: equipments.length, color: '#667eea', icon: '📊' },
          { title: 'Operational', value: equipments.filter(e => e.equipmentStatus === 'Operational').length, color: '#28a745', icon: '✅' },
          { title: 'Under Maintenance', value: equipments.filter(e => e.equipmentStatus === 'Under Maintenance').length, color: '#ffc107', icon: '🔧' },
          { title: 'Out of Service', value: equipments.filter(e => e.equipmentStatus === 'Out of Service').length, color: '#dc3545', icon: '⚠️' }
        ].map((stat, index) => (
          <div
            key={index}
            style={{
              background: `linear-gradient(135deg, ${stat.color} 0%, ${stat.color}99 100%)`,
              color: 'white',
              padding: '2rem',
              borderRadius: '15px',
              textAlign: 'center',
              boxShadow: '0 5px 15px rgba(0,0,0,0.2)',
              transition: 'all 0.3s ease',
              transform: 'translateY(0)'
            }}
            className="stat-card"
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'translateY(-10px)';
              e.currentTarget.style.boxShadow = '0 15px 30px rgba(0,0,0,0.3)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.boxShadow = '0 5px 15px rgba(0,0,0,0.2)';
            }}
          >
            <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>
              {stat.icon}
            </div>
            <h3 style={{ margin: '0 0 0.5rem 0', fontSize: '2.5rem', fontWeight: 'bold' }}>
              {stat.value}
            </h3>
            <p style={{ margin: 0, fontSize: '1.1rem', opacity: 0.9 }}>
              {stat.title}
            </p>
          </div>
        ))}
      </div>

      {/* Equipment List */}
      <div style={{
        background: 'white',
        borderRadius: '15px',
        padding: '2rem',
        boxShadow: '0 5px 15px rgba(0,0,0,0.1)',
        transition: 'all 0.3s ease'
      }} className="equipment-card"
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = 'translateY(-5px)';
        e.currentTarget.style.boxShadow = '0 10px 25px rgba(0,0,0,0.15)';
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = 'translateY(0)';
        e.currentTarget.style.boxShadow = '0 5px 15px rgba(0,0,0,0.1)';
      }}>
        <h3 style={{ 
          marginBottom: '1.5rem', 
          color: '#2c3e50',
          display: 'flex',
          alignItems: 'center',
          gap: '0.5rem'
        }}>
          ⚡ Equipment List
        </h3>
        
        {filteredEquipments.length === 0 ? (
          <div style={{ 
            textAlign: 'center', 
            padding: '4rem',
            background: 'linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%)',
            borderRadius: '10px'
          }}>
            <div style={{ fontSize: '4rem', marginBottom: '1rem' }}>📭</div>
            <h4 style={{ color: '#6c757d', marginBottom: '1rem' }}>No Equipment Found</h4>
            <p style={{ color: '#6c757d', marginBottom: '2rem' }}>
              {searchTerm || selectedCategory ? 'Try changing your search or filter criteria' : 'Get started by adding your first equipment'}
            </p>
            <button 
              className="btn btn-primary"
              onClick={() => navigate('/equipment/add')}
              style={{
                background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                border: 'none',
                padding: '1rem 2rem',
                borderRadius: '8px',
                color: 'white',
                fontWeight: 'bold',
                fontSize: '1.1rem',
                transition: 'all 0.3s ease'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'scale(1.05)';
                e.currentTarget.style.boxShadow = '0 10px 25px rgba(102, 126, 234, 0.4)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'scale(1)';
                e.currentTarget.style.boxShadow = 'none';
              }}
            >
              + Add Your First Equipment
            </button>
          </div>
        ) : (
          <div style={{ overflowX: 'auto' }}>
            <table className="table" style={{ 
              width: '100%',
              borderCollapse: 'separate',
              borderSpacing: '0 0.5rem'
            }}>
              <thead>
                <tr>
                  <th style={{ 
                    padding: '1rem',
                    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                    color: 'white',
                    borderRadius: '8px 0 0 8px'
                  }}>Serial Number</th>
                  <th style={{ 
                    padding: '1rem',
                    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                    color: 'white'
                  }}>Make & Model</th>
                  <th style={{ 
                    padding: '1rem',
                    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                    color: 'white'
                  }}>Category</th>
                  <th style={{ 
                    padding: '1rem',
                    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                    color: 'white'
                  }}>Location</th>
                  <th style={{ 
                    padding: '1rem',
                    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                    color: 'white'
                  }}>Status</th>
                  <th style={{ 
                    padding: '1rem',
                    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                    color: 'white',
                    borderRadius: '0 8px 8px 0'
                  }}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredEquipments.map(equipment => (
                  <tr key={equipment.id} style={{
                    background: 'white',
                    boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
                    borderRadius: '8px',
                    transition: 'all 0.3s ease',
                    transform: 'translateY(0)'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = 'translateY(-5px)';
                    e.currentTarget.style.boxShadow = '0 5px 20px rgba(0,0,0,0.15)';
                    e.currentTarget.style.background = '#f8f9fa';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = 'translateY(0)';
                    e.currentTarget.style.boxShadow = '0 2px 10px rgba(0,0,0,0.1)';
                    e.currentTarget.style.background = 'white';
                  }}>
                    <td style={{ padding: '1rem', borderRadius: '8px 0 0 8px', borderBottom: 'none' }}>
                      <strong style={{ color: '#2c3e50' }}>{equipment.serialNumber}</strong>
                    </td>
                    <td style={{ padding: '1rem', borderBottom: 'none' }}>
                      {equipment.make} {equipment.model}
                    </td>
                    <td style={{ padding: '1rem', borderBottom: 'none' }}>
                      <span style={{
                        background: '#e9ecef',
                        padding: '0.25rem 0.75rem',
                        borderRadius: '20px',
                        fontSize: '0.875rem',
                        fontWeight: 'bold'
                      }}>
                        {equipment.category.name}
                      </span>
                    </td>
                    <td style={{ padding: '1rem', borderBottom: 'none' }}>
                      {equipment.presentLocation || 'Not specified'}
                    </td>
                    <td style={{ padding: '1rem', borderBottom: 'none' }}>
                      <span 
                        style={{ 
                          padding: '0.5rem 1rem', 
                          borderRadius: '20px',
                          fontSize: '0.875rem',
                          fontWeight: 'bold',
                          display: 'inline-block',
                          minWidth: '120px',
                          textAlign: 'center',
                          transition: 'all 0.3s ease',
                          ...getStatusColor(equipment.equipmentStatus)
                        }}
                        onMouseEnter={(e) => {
                          e.currentTarget.style.transform = 'scale(1.1)';
                        }}
                        onMouseLeave={(e) => {
                          e.currentTarget.style.transform = 'scale(1)';
                        }}
                      >
                        {equipment.equipmentStatus}
                      </span>
                    </td>
                    <td style={{ padding: '1rem', borderRadius: '0 8px 8px 0', borderBottom: 'none' }}>
                      <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                        <button 
                          className="btn btn-primary"
                          style={{ 
                            fontSize: '0.875rem', 
                            padding: '0.5rem 1rem',
                            background: 'linear-gradient(135deg, #28a745 0%, #20c997 100%)',
                            border: 'none',
                            borderRadius: '6px',
                            color: 'white',
                            fontWeight: 'bold',
                            transition: 'all 0.3s ease'
                          }}
                          onMouseEnter={(e) => {
                            e.currentTarget.style.transform = 'scale(1.1)';
                            e.currentTarget.style.boxShadow = '0 5px 15px rgba(40, 167, 69, 0.4)';
                          }}
                          onMouseLeave={(e) => {
                            e.currentTarget.style.transform = 'scale(1)';
                            e.currentTarget.style.boxShadow = 'none';
                          }}
                          onClick={() => navigate(`/equipment/${equipment.id}`)}
                        >
                          👁️ View
                        </button>
                        <button 
                          className="btn btn-danger"
                          style={{ 
                            fontSize: '0.875rem', 
                            padding: '0.5rem 1rem',
                            background: 'linear-gradient(135deg, #ffc107 0%, #fd7e14 100%)',
                            border: 'none',
                            borderRadius: '6px',
                            color: 'white',
                            fontWeight: 'bold',
                            transition: 'all 0.3s ease'
                          }}
                          onMouseEnter={(e) => {
                            e.currentTarget.style.transform = 'scale(1.1)';
                            e.currentTarget.style.boxShadow = '0 5px 15px rgba(255, 193, 7, 0.4)';
                          }}
                          onMouseLeave={(e) => {
                            e.currentTarget.style.transform = 'scale(1)';
                            e.currentTarget.style.boxShadow = 'none';
                          }}
                          onClick={() => navigate(`/equipment/edit/${equipment.id}`)}
                        >
                          ✏️ Edit
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;