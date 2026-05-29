import React from 'react';
import { Bell, Navigation, MapPin } from 'lucide-react';
import SpaceMonoPrice from '../shared/SpaceMonoPrice';

export default function MobileWorkerAlert({ tasks, onSelectTask }) {
  const activeBroadcasts = tasks.filter(t => t.status === 'broadcasting');

  return (
    <div style={{
      flex: 1,
      display: 'flex',
      flexDirection: 'column',
      height: '100%',
      backgroundColor: 'var(--color-bg)',
      overflowY: 'auto'
    }}>
      {/* Top Header */}
      <div style={{
        padding: '16px 20px',
        backgroundColor: '#ffffff',
        borderBottom: '1px solid var(--color-border)',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        position: 'sticky',
        top: 0,
        zIndex: 10
      }}>
        <div>
          <h2 style={{ fontSize: '18px', color: 'var(--color-secondary)' }}>Radar Gigs</h2>
          <span style={{ fontSize: '11px', color: 'var(--color-text-muted)', display: 'block' }}>MAINLAND RADAR (5KM)</span>
        </div>
        <div style={{ position: 'relative' }}>
          <Bell size={20} color="var(--color-secondary)" />
          {activeBroadcasts.length > 0 && (
            <span style={{
              position: 'absolute',
              top: '-2px',
              right: '-2px',
              width: '8px',
              height: '8px',
              backgroundColor: 'var(--color-primary)',
              borderRadius: '50%'
            }} />
          )}
        </div>
      </div>

      {/* Dynamic Radar scanner visual */}
      <div style={{
        height: '160px',
        backgroundColor: '#eae7ea',
        position: 'relative',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        borderBottom: '1px solid var(--color-border)',
        overflow: 'hidden'
      }}>
        {/* Mock Radar Waves */}
        <div style={{
          position: 'absolute',
          width: '240px',
          height: '240px',
          borderRadius: '50%',
          border: '1.5px dashed rgba(167, 59, 0, 0.25)',
          animation: 'radarRotate 20s linear infinite'
        }} />
        <div style={{
          position: 'absolute',
          width: '140px',
          height: '140px',
          borderRadius: '50%',
          border: '1.5px dashed rgba(80, 91, 146, 0.25)',
          animation: 'radarRotate 12s linear infinite reverse'
        }} />
        
        {/* Animated scanning lines */}
        <div style={{
          position: 'absolute',
          width: '2px',
          height: '120px',
          background: 'linear-gradient(to top, var(--color-primary), transparent)',
          transformOrigin: 'bottom center',
          bottom: '50%',
          animation: 'radarSweep 4s linear infinite'
        }} />

        <div style={{ textAlign: 'center', zIndex: 5 }}>
          <div style={{
            width: '48px',
            height: '48px',
            borderRadius: '50%',
            backgroundColor: 'var(--color-primary)',
            color: 'white',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            margin: '0 auto 8px',
            boxShadow: '0 0 16px rgba(167, 59, 0, 0.4)'
          }}>
            <Navigation size={20} />
          </div>
          <span style={{ fontSize: '11px', fontWeight: 700, fontFamily: 'var(--font-mono)', color: 'var(--color-secondary)' }}>
            {activeBroadcasts.length} MATCHING BROADCASTS
          </span>
        </div>
      </div>

      {/* Matching Task Feed */}
      <div style={{ padding: '16px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
        {activeBroadcasts.length === 0 ? (
          <div style={{
            textAlign: 'center',
            padding: '40px 16px',
            color: 'var(--color-text-muted)',
            fontSize: '12px',
            border: '1px dashed var(--color-border)',
            borderRadius: 'var(--radius-md)',
            backgroundColor: '#ffffff'
          }}>
            <span style={{ fontSize: '24px', display: 'block', marginBottom: '8px' }}>📡</span>
            Listening for new Lagos broadcasts...
          </div>
        ) : (
          activeBroadcasts.map((task) => (
            <div 
              key={task.id}
              onClick={() => onSelectTask(task)}
              className="anywork-card"
              style={{ 
                padding: '16px', 
                cursor: 'pointer',
                animation: 'slideUpMobile 0.3s ease-out'
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                <span className="broadcast-badge" style={{ padding: '2px 8px', fontSize: '10px' }}>
                  <span className="pulse-dot" style={{ width: '6px', height: '6px' }} />
                  MATCHING NOW
                </span>
                <span style={{ fontSize: '10px', color: 'var(--color-text-muted)', fontFamily: 'var(--font-mono)' }}>#{task.id}</span>
              </div>

              <h4 style={{ fontSize: '14px', color: 'var(--color-secondary)', fontWeight: 700, marginBottom: '6px' }}>
                {task.title}
              </h4>
              <p style={{ fontSize: '12px', color: 'var(--color-text-secondary)', marginBottom: '12px', display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
                {task.description}
              </p>

              <div style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                borderTop: '1px solid var(--color-border)',
                paddingTop: '10px',
                marginTop: '10px'
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '4px', fontSize: '11px', color: 'var(--color-text-muted)' }}>
                  <MapPin size={12} color="var(--color-primary)" />
                  {task.location}
                </div>
                <SpaceMonoPrice amount={task.budget} />
              </div>
            </div>
          ))
        )}
      </div>

      <style dangerouslySetInnerHTML={{__html: `
        @keyframes radarRotate {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        @keyframes radarSweep {
          0% { transform: rotate(0deg); opacity: 0.8; }
          50% { opacity: 0.3; }
          100% { transform: rotate(360deg); opacity: 0.8; }
        }
        @keyframes slideUpMobile {
          from { transform: translateY(12px); opacity: 0; }
          to { transform: translateY(0); opacity: 1; }
        }
      `}} />
    </div>
  );
}
