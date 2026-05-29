import React from 'react';

export default function MapMock({ 
  height = '100%', 
  workers = [], 
  activeBroadcast = null, 
  routeTo = null, 
  routeFrom = null,
  showRadar = true,
  className = '' 
}) {
  return (
    <div 
      className={`map-wrapper ${className}`} 
      style={{ 
        width: '100%', 
        height: height, 
        position: 'relative', 
        overflow: 'hidden',
        backgroundColor: '#eae7ea',
        borderRadius: 'inherit'
      }}
    >
      <svg 
        width="100%" 
        height="100%" 
        viewBox="0 0 800 600" 
        preserveAspectRatio="xMidYMid slice"
        style={{ display: 'block' }}
      >
        {/* Landmass & Lagoon */}
        <rect width="800" height="600" fill="#f0edef" />
        
        {/* Water body (Lagoon) */}
        <path 
          d="M0,150 Q180,220 320,180 T600,380 T800,280 L800,600 L0,600 Z" 
          fill="#b5c0fe" 
          opacity="0.35" 
        />

        {/* Major Roads (Lagos-style layout) */}
        {/* Third Mainland Bridge */}
        <path 
          d="M100,500 L250,300 C320,200 450,150 550,120 L800,100" 
          fill="none" 
          stroke="#505b92" 
          strokeWidth="6" 
          opacity="0.25" 
        />
        <path 
          d="M100,500 L250,300 C320,200 450,150 550,120 L800,100" 
          fill="none" 
          stroke="#ffffff" 
          strokeWidth="2" 
          opacity="0.8" 
        />

        {/* Eko Bridge / Carter Bridge network */}
        <path 
          d="M50,100 L300,220 L500,450 L750,550" 
          fill="none" 
          stroke="#505b92" 
          strokeWidth="4" 
          opacity="0.2" 
        />
        <path 
          d="M200,50 L380,180 L420,380 L600,550" 
          fill="none" 
          stroke="#505b92" 
          strokeWidth="4" 
          opacity="0.2" 
        />

        {/* Secondary Grid Lines (Grid pattern) */}
        <line x1="100" y1="0" x2="100" y2="600" stroke="#ffffff" strokeWidth="1.5" opacity="0.4" />
        <line x1="300" y1="0" x2="300" y2="600" stroke="#ffffff" strokeWidth="1.5" opacity="0.4" />
        <line x1="500" y1="0" x2="500" y2="600" stroke="#ffffff" strokeWidth="1.5" opacity="0.4" />
        <line x1="700" y1="0" x2="700" y2="600" stroke="#ffffff" strokeWidth="1.5" opacity="0.4" />
        <line x1="0" y1="200" x2="800" y2="200" stroke="#ffffff" strokeWidth="1.5" opacity="0.4" />
        <line x1="0" y1="400" x2="800" y2="400" stroke="#ffffff" strokeWidth="1.5" opacity="0.4" />

        {/* Dynamic Route Tracing if active */}
        {routeFrom && routeTo && (
          <>
            <path 
              d={`M${routeFrom.x},${routeFrom.y} L400,280 L${routeTo.x},${routeTo.y}`} 
              fill="none" 
              stroke="#a73b00" 
              strokeWidth="4" 
              strokeDasharray="8,5" 
              opacity="0.85" 
              style={{
                strokeDashoffset: 100,
                animation: 'strokePlay 10s linear infinite'
              }}
            />
            {/* Animated vehicle/marker on path */}
            <circle r="6" fill="#a73b00">
              <animateMotion 
                path={`M${routeFrom.x},${routeFrom.y} L400,280 L${routeTo.x},${routeTo.y}`} 
                dur="8s" 
                repeatCount="indefinite" 
              />
            </circle>
          </>
        )}

        {/* Active Broadcast Radar Scanner */}
        {showRadar && activeBroadcast && (
          <g transform={`translate(${activeBroadcast.x || 400}, ${activeBroadcast.y || 280})`}>
            <circle r="80" fill="none" stroke="#a73b00" strokeWidth="2" opacity="0.3">
              <animate attributeName="r" values="0;120" dur="2.5s" repeatCount="indefinite" />
              <animate attributeName="opacity" values="0.8;0" dur="2.5s" repeatCount="indefinite" />
            </circle>
            <circle r="40" fill="none" stroke="#a73b00" strokeWidth="1.5" opacity="0.5">
              <animate attributeName="r" values="0;80" values="0;80" dur="2.5s" begin="0.8s" repeatCount="indefinite" />
              <animate attributeName="opacity" values="0.8;0" dur="2.5s" begin="0.8s" repeatCount="indefinite" />
            </circle>
            <circle r="8" fill="#a73b00" />
            <circle r="14" fill="none" stroke="#a73b00" strokeWidth="1.5" opacity="0.7" />
          </g>
        )}

        {/* Worker Pins */}
        {workers.map((worker) => (
          <g 
            key={worker.id} 
            transform={`translate(${worker.x}, ${worker.y})`}
            style={{ cursor: 'pointer' }}
          >
            {/* Soft Pin Shadow */}
            <ellipse cx="0" cy="12" rx="6" ry="2.5" fill="rgba(30, 42, 94, 0.25)" />
            
            {/* Outer Ring */}
            <circle r="15" fill="#505b92" opacity="0.15" />
            
            {/* Pin Body */}
            <path 
              d="M0,-12 C-7,-12 -7,-5 0,12 C7,-5 7,-12 0,-12 Z" 
              fill={worker.online ? "#505b92" : "#8d7166"} 
            />
            {/* Status dot in Pin */}
            <circle cx="0" cy="-4" r="4.5" fill={worker.online ? "#a3e635" : "#ffffff"} />
          </g>
        ))}

        {/* Destination Task Pin */}
        {routeTo && (
          <g transform={`translate(${routeTo.x}, ${routeTo.y})`}>
            <ellipse cx="0" cy="12" rx="7" ry="3" fill="rgba(30, 42, 94, 0.3)" />
            <circle r="18" fill="#a73b00" opacity="0.2">
              <animate attributeName="r" values="10;22;10" dur="2s" repeatCount="indefinite" />
            </circle>
            <path 
              d="M0,-14 C-8,-14 -8,-6 0,14 C8,-6 8,-14 0,-14 Z" 
              fill="#a73b00" 
            />
            <circle cx="0" cy="-5" r="4" fill="#ffffff" />
          </g>
        )}
      </svg>

      {/* Styled controls panel on Map */}
      <div 
        style={{ 
          position: 'absolute', 
          bottom: '12px', 
          left: '12px', 
          backgroundColor: 'rgba(255,255,255,0.92)',
          backdropFilter: 'blur(4px)',
          padding: '6px 12px',
          borderRadius: '12px',
          fontSize: '11px',
          fontFamily: 'var(--font-mono)',
          fontWeight: 600,
          color: 'var(--color-text-secondary)',
          display: 'flex',
          alignItems: 'center',
          gap: '8px',
          boxShadow: 'var(--shadow-sm)',
          border: '1px solid var(--color-border)',
          zIndex: 10
        }}
      >
        <span 
          style={{ 
            width: '8px', 
            height: '8px', 
            borderRadius: '50%', 
            backgroundColor: '#a3e635', 
            display: 'inline-block' 
          }} 
        />
        LAGOS DISTRICT (LIVE BROADCAST ACTIVE)
      </div>

      <style dangerouslySetInnerHTML={{__html: `
        @keyframes strokePlay {
          to { stroke-dashoffset: 0; }
        }
      `}} />
    </div>
  );
}
