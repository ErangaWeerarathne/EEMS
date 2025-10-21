import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';

const EquipmentActions: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { selectedEquipment } = location.state || {};

  // Action cards configuration
  const actionCards = [
  {
    id: 1,
    title: 'New Equipments',
    description: 'Register new equipment in the system',
    icon: '🆕',
    color: '#10b981',
    path: '/equipment/add-new',  // ← Changed to new page
    enabled: true
  },
  {
    id: 2,
    title: 'Equipment G47 Action',
    description: 'Manage G47 status and stock removal',
    icon: '📋',
    color: '#f59e0b',
    path: '/equipment/g47',
    enabled: true
  },
  {
    id: 3,
    title: 'Update Equipment',
    description: 'Modify existing equipment details',
    icon: '✏️',
    color: '#3b82f6',
    path: '/equipment/update',
    enabled: true
  },
  {
    id: 4,
    title: 'Equipment Status',
    description: 'View current equipment status and operational state',
    icon: '📊',
    color: '#8b5cf6',
    path: '/equipment/status',
    enabled: true
  },
  {
    id: 5,
    title: 'Equipment History',
    description: 'View maintenance and operational history',
    icon: '📜',
    color: '#6366f1',
    path: '/equipment/history',
    enabled: true
  }
];

  const handleCardClick = (card: typeof actionCards[0]) => {
  if (card.enabled) {
    if (card.id === 1) { // New Equipments card
      // Pass the selected equipment to pre-fill the form
      navigate(card.path, { 
        state: { 
          preSelectedEquipment: selectedEquipment 
        }
      });
    } else {
      // For other cards, pass the selected equipment
      navigate(card.path, { state: { selectedEquipment } });
    }
  }
};

  if (!selectedEquipment) {
    return (
      <div className="container">
        <div style={{ textAlign: 'center', padding: '4rem' }}>
          <h3>No Equipment Selected</h3>
          <p>Please go back and select an equipment first.</p>
          <button 
            onClick={() => navigate('/main-menu')}
            className="btn btn-primary"
          >
            Back to Equipment Selection
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="container">
      <div style={{ 
        maxWidth: '1200px', 
        margin: '0 auto',
        padding: '2rem 1rem'
      }}>
        {/* Header */}
        <div style={{ 
          textAlign: 'center', 
          marginBottom: '3rem' 
        }}>
          <h1 style={{ 
            color: '#1e293b', 
            marginBottom: '0.75rem',
            fontWeight: '600',
            fontSize: '1.5rem'
          }}>
            Equipment Management Options
          </h1>
          <p style={{ 
            color: '#64748b', 
            fontSize: '1rem',
            margin: 0,
            fontWeight: '400'
          }}>
            Choose the action you want to perform for the selected equipment
          </p>
          
          {/* Selected Equipment Display */}
          <div style={{
            background: '#f8fafc',
            borderRadius: '6px',
            padding: '1rem 1.5rem',
            marginTop: '1.5rem',
            display: 'inline-block',
            border: '1px solid #e2e8f0'
          }}>
            <div style={{ 
              display: 'flex', 
              gap: '1.5rem',
              fontSize: '0.875rem',
              flexWrap: 'wrap',
              justifyContent: 'center'
            }}>
              <div><strong style={{ color: '#64748b' }}>Selected:</strong> {selectedEquipment.mainCategory}</div>
              {selectedEquipment.subCategory && <div><strong style={{ color: '#64748b' }}>→</strong> {selectedEquipment.subCategory}</div>}
              {selectedEquipment.equipmentType && <div><strong style={{ color: '#64748b' }}>→</strong> {selectedEquipment.equipmentType}</div>}
              {selectedEquipment.subEquipment && <div><strong style={{ color: '#64748b' }}>→</strong> {selectedEquipment.subEquipment}</div>}
              {selectedEquipment.specificUnit && <div><strong style={{ color: '#64748b' }}>→</strong> {selectedEquipment.specificUnit}</div>}
            </div>
          </div>
        </div>

        {/* Action Cards Grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
          gap: '1.5rem',
          marginBottom: '2rem'
        }}>
          {actionCards.map((card) => (
            <div
              key={card.id}
              onClick={() => handleCardClick(card)}
              style={{
                background: 'white',
                borderRadius: '8px',
                padding: '2rem',
                boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
                border: '1px solid #e2e8f0',
                cursor: card.enabled ? 'pointer' : 'not-allowed',
                transition: 'all 0.2s ease',
                opacity: card.enabled ? 1 : 0.6,
                position: 'relative',
                overflow: 'hidden'
              }}
              onMouseEnter={(e) => {
                if (card.enabled) {
                  e.currentTarget.style.transform = 'translateY(-4px)';
                  e.currentTarget.style.boxShadow = '0 4px 12px rgba(0,0,0,0.15)';
                }
              }}
              onMouseLeave={(e) => {
                if (card.enabled) {
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.boxShadow = '0 1px 3px rgba(0,0,0,0.1)';
                }
              }}
            >
              {/* Accent Bar */}
              <div style={{
                position: 'absolute',
                top: 0,
                left: 0,
                right: 0,
                height: '4px',
                background: card.color
              }}></div>

              {/* Card Content */}
              <div style={{ textAlign: 'center' }}>
                <div style={{
                  fontSize: '3rem',
                  marginBottom: '1rem'
                }}>
                  {card.icon}
                </div>
                
                <h3 style={{
                  color: '#1e293b',
                  marginBottom: '0.75rem',
                  fontWeight: '600',
                  fontSize: '1.125rem'
                }}>
                  {card.title}
                </h3>
                
                <p style={{
                  color: '#64748b',
                  fontSize: '0.875rem',
                  lineHeight: '1.5',
                  margin: 0
                }}>
                  {card.description}
                </p>
              </div>

              {/* Status Badge */}
              {!card.enabled && (
                <div style={{
                  position: 'absolute',
                  top: '12px',
                  right: '12px',
                  background: '#ef4444',
                  color: 'white',
                  fontSize: '0.75rem',
                  fontWeight: '500',
                  padding: '4px 8px',
                  borderRadius: '4px'
                }}>
                  Coming Soon
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Back Button */}
        <div style={{ textAlign: 'center' }}>
          <button
            onClick={() => navigate('/main-menu')}
            style={{
              background: 'none',
              color: '#64748b',
              border: '1px solid #e2e8f0',
              padding: '10px 24px',
              borderRadius: '6px',
              fontSize: '0.9375rem',
              fontWeight: '500',
              cursor: 'pointer',
              transition: 'all 0.2s ease',
              fontFamily: 'inherit'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = '#f8fafc';
              e.currentTarget.style.color = '#374151';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = 'none';
              e.currentTarget.style.color = '#64748b';
            }}
          >
            ← Back to Equipment Selection
          </button>
        </div>
      </div>
    </div>
  );
};

export default EquipmentActions;