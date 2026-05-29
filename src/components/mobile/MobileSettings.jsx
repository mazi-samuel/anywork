import React, { useState } from 'react';
import { Settings, ShieldAlert, Sparkles, Navigation } from 'lucide-react';

export default function MobileSettings() {
  const [radius, setRadius] = useState(8);
  const [activeCategories, setActiveCategories] = useState({
    electrical: true,
    dispatch: false,
    plumbing: true,
    cleaning: false,
    generator: true
  });
  const [autoReply, setAutoReply] = useState("Hello! I'm a certified engineer nearby Third Mainland bridge. I can head out immediately.");

  const toggleCategory = (key) => {
    setActiveCategories({
      ...activeCategories,
      [key]: !activeCategories[key]
    });
  };

  return (
    <div style={{
      flex: 1,
      display: 'flex',
      flexDirection: 'column',
      height: '100%',
      backgroundColor: 'var(--color-bg)',
      overflowY: 'auto'
    }}>
      {/* Header */}
      <div style={{
        padding: '16px 20px',
        backgroundColor: '#ffffff',
        borderBottom: '1px solid var(--color-border)',
        display: 'flex',
        alignItems: 'center',
        gap: '8px'
      }}>
        <Settings size={18} color="var(--color-secondary)" />
        <h2 style={{ fontSize: '18px', color: 'var(--color-secondary)' }}>Radar Settings</h2>
      </div>

      <div style={{ padding: '20px', display: 'flex', flexDirection: 'column', gap: '20px' }}>
        
        {/* Radius Search Adjust slider */}
        <div className="anywork-card" style={{ padding: '16px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
            <span style={{ fontSize: '12px', fontWeight: 700, color: 'var(--color-secondary)' }}>
              BROADCAST MATCH RADIUS
            </span>
            <span style={{ fontSize: '14px', fontFamily: 'var(--font-mono)', fontWeight: 'bold', color: 'var(--color-primary)' }}>
              {radius} KM
            </span>
          </div>
          <input 
            type="range"
            min="1"
            max="25"
            value={radius}
            onChange={(e) => setRadius(parseInt(e.target.value))}
            style={{
              width: '100%',
              accentColor: 'var(--color-primary)',
              cursor: 'pointer'
            }}
          />
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '9px', color: 'var(--color-text-muted)', marginTop: '8px', fontFamily: 'var(--font-mono)' }}>
            <span>MIN: 1KM</span>
            <span>LAGOS DISTRICT COVERAGE</span>
            <span>MAX: 25KM</span>
          </div>
        </div>

        {/* Category subscriptions */}
        <div>
          <h4 style={{ fontSize: '11px', fontWeight: 700, color: 'var(--color-text-muted)', marginBottom: '8px' }}>
            GIG FEED SUBSCRIPTIONS
          </h4>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            {Object.keys(activeCategories).map((key) => (
              <div 
                key={key}
                onClick={() => toggleCategory(key)}
                style={{
                  padding: '12px 16px',
                  borderRadius: 'var(--radius-sm)',
                  backgroundColor: '#ffffff',
                  border: '1px solid var(--color-border)',
                  cursor: 'pointer',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center'
                }}
              >
                <span style={{ fontSize: '12px', textTransform: 'capitalize', fontWeight: 600, color: 'var(--color-secondary)' }}>
                  {key} Services
                </span>
                <div style={{
                  width: '36px',
                  height: '20px',
                  borderRadius: '10px',
                  backgroundColor: activeCategories[key] ? 'var(--color-primary)' : 'var(--color-surface-dim)',
                  position: 'relative',
                  transition: 'background-color 0.2s'
                }}>
                  <div style={{
                    width: '16px',
                    height: '16px',
                    borderRadius: '50%',
                    backgroundColor: '#ffffff',
                    position: 'absolute',
                    top: '2px',
                    left: activeCategories[key] ? '18px' : '2px',
                    transition: 'left 0.2s',
                    boxShadow: '0 1px 3px rgba(0,0,0,0.2)'
                  }} />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Auto Reply Script */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
          <h4 style={{ fontSize: '11px', fontWeight: 700, color: 'var(--color-text-muted)' }}>
            AUTO-BARGAIN SCRIPT
          </h4>
          <textarea 
            rows="3"
            value={autoReply}
            onChange={(e) => setAutoReply(e.target.value)}
            placeholder="Introduce yourself instantly to broadcasting clients..."
            style={{
              width: '100%',
              padding: '12px',
              borderRadius: 'var(--radius-sm)',
              border: '1px solid var(--color-border)',
              outline: 'none',
              fontSize: '12px',
              fontFamily: 'var(--font-body)',
              resize: 'none'
            }}
          />
          <span style={{ fontSize: '9px', color: 'var(--color-text-muted)' }}>
            Sends automatically whenever you submit counter-offers to broadcasters.
          </span>
        </div>

      </div>
    </div>
  );
}
