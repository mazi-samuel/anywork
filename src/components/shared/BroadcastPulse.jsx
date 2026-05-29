import React from 'react';

export default function BroadcastPulse({ size = '10px', className = '' }) {
  return (
    <span 
      className={`pulse-dot ${className}`} 
      style={{ 
        width: size, 
        height: size,
        flexShrink: 0
      }} 
    />
  );
}
