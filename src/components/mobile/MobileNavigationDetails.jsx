import React, { useState } from 'react';
import { Navigation, Compass, MapPin, CheckCircle, Clock } from 'lucide-react';
import MapMock from '../shared/MapMock';

export default function MobileNavigationDetails({ task, onCompleteTask }) {
  const [checklist, setChecklist] = useState([
    { id: 1, text: 'Confirm generator specifications with client', checked: true },
    { id: 2, text: 'Inspect oil levels and clean filter nodes', checked: false },
    { id: 3, text: 'Perform secondary engine testing', checked: false }
  ]);

  const toggleCheck = (id) => {
    setChecklist(checklist.map(item => 
      item.id === id ? { ...item, checked: !item.checked } : item
    ));
  };

  const allDone = checklist.every(item => item.checked);

  return (
    <div style={{
      flex: 1,
      display: 'flex',
      flexDirection: 'column',
      height: '100%',
      backgroundColor: 'var(--color-bg)'
    }}>
      {/* Top Header */}
      <div style={{
        padding: '12px 16px',
        backgroundColor: '#ffffff',
        borderBottom: '1px solid var(--color-border)',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        zIndex: 10
      }}>
        <div>
          <h3 style={{ fontSize: '14px', color: 'var(--color-secondary)', fontWeight: 700 }}>
            Active Task Navigation
          </h3>
          <span style={{ fontSize: '10px', color: 'var(--color-primary)', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '4px' }}>
            <Clock size={10} /> ROUTING NOW (LEKKI DISTRICT)
          </span>
        </div>
        <span className="mono-badge">#IN_PROGRESS</span>
      </div>

      {/* Map Viewport Area */}
      <div style={{ height: '180px', flexShrink: 0, position: 'relative' }}>
        <MapMock 
          height="100%" 
          showRadar={false}
          routeFrom={{ x: 250, y: 300 }}
          routeTo={{ x: 400, y: 280 }}
        />
        {/* Floating Direction panel on Map */}
        <div style={{
          position: 'absolute',
          top: '12px',
          left: '12px',
          right: '12px',
          backgroundColor: 'var(--color-secondary)',
          color: 'white',
          padding: '10px 14px',
          borderRadius: '12px',
          fontSize: '11px',
          display: 'flex',
          alignItems: 'center',
          gap: '8px',
          boxShadow: 'var(--shadow-sm)',
          zIndex: 5
        }}>
          <Compass size={16} color="var(--color-primary-container)" />
          <span>Turn left onto Third Mainland Bridge towards Lagos Island (0.8 km)</span>
        </div>
      </div>

      {/* Task & Action checklist details */}
      <div style={{
        flex: 1,
        padding: '16px',
        overflowY: 'auto',
        display: 'flex',
        flexDirection: 'column',
        gap: '16px'
      }}>
        {/* Client details card */}
        <div style={{
          padding: '12px 16px',
          borderRadius: 'var(--radius-md)',
          border: '1px solid var(--color-border)',
          backgroundColor: '#ffffff'
        }}>
          <span style={{ fontSize: '10px', color: 'var(--color-text-muted)', display: 'block' }}>CLIENT ADDRESS</span>
          <span style={{ fontSize: '13px', fontWeight: 700, color: 'var(--color-secondary)' }}>
            {task.location}
          </span>
          <div style={{ marginTop: '8px', fontSize: '12px', color: 'var(--color-text-secondary)', borderTop: '1px solid var(--color-border)', paddingTop: '8px' }}>
            <strong>Task:</strong> {task.title}
          </div>
        </div>

        {/* Job checklist */}
        <div>
          <h4 style={{ fontSize: '12px', fontWeight: 700, color: 'var(--color-text-secondary)', marginBottom: '8px' }}>
            JOB CHECKS SHEET
          </h4>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            {checklist.map(item => (
              <div 
                key={item.id}
                onClick={() => toggleCheck(item.id)}
                style={{
                  padding: '10px 14px',
                  borderRadius: 'var(--radius-sm)',
                  backgroundColor: '#ffffff',
                  border: '1px solid var(--color-border)',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '10px',
                  transition: 'all 0.2s'
                }}
              >
                <div style={{
                  width: '18px',
                  height: '18px',
                  borderRadius: '4px',
                  border: '2px solid',
                  borderColor: item.checked ? 'var(--color-primary)' : 'var(--color-text-muted)',
                  backgroundColor: item.checked ? 'var(--color-primary)' : 'transparent',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: 'white'
                }}>
                  {item.checked && <CheckCircle size={12} strokeWidth={3} />}
                </div>
                <span style={{ 
                  fontSize: '12px', 
                  color: 'var(--color-text-primary)',
                  textDecoration: item.checked ? 'line-through' : 'none',
                  opacity: item.checked ? 0.6 : 1
                }}>
                  {item.text}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Complete buttons */}
        <button 
          onClick={onCompleteTask}
          disabled={!allDone}
          className="primary-button"
          style={{ 
            width: '100%', 
            padding: '14px', 
            borderRadius: 'var(--radius-full)', 
            marginTop: 'auto',
            backgroundColor: allDone ? '#65a30d' : undefined,
            opacity: !allDone ? 0.6 : 1
          }}
        >
          <CheckCircle size={16} /> Mark Task Fully Complete
        </button>

      </div>
    </div>
  );
}
