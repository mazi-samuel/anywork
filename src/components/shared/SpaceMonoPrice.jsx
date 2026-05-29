import React from 'react';

export default function SpaceMonoPrice({ amount, currency = '₦', suffix = '', className = '' }) {
  // Format with commas
  const formatted = new Intl.NumberFormat('en-NG', {
    minimumFractionDigits: 0,
    maximumFractionDigits: 0
  }).format(amount);

  return (
    <span className={`mono-price ${className}`} style={{ letterSpacing: '-0.02em' }}>
      {currency}{formatted}{suffix}
    </span>
  );
}
