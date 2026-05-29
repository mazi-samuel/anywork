import React, { useState, useEffect } from 'react';
import { X, Navigation, ShieldCheck, HelpCircle, Check, ArrowRight } from 'lucide-react';
import SpaceMonoPrice from '../shared/SpaceMonoPrice';

export default function MobileIncomingAlert({ 
  task, 
  onDecline, 
  onAccept, 
  onOpenNegotiate 
}) {
  const [timeLeft, setTimeLeft] = useState(60);

  // Countdown timer for matching matching urgency!
  useEffect(() => {
    if (timeLeft <= 0) {
      onDecline();
      return;
    }
    const timer = setTimeout(() => {
      setTimeLeft(timeLeft - 1);
    }, 1000);
    return () => clearTimeout(timer);
  }, [timeLeft]);

  return (
    <div style={{
      position: 'absolute',
      top: 0,
      left: 0,
      width: '100%',
      height: '100%',
      backgroundColor: 'rgba(11, 12, 16, 0.4)',
      backdropFilter: 'blur(3px)',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'flex-end',
      zIndex: 1000,
      animation: 'slideUpOverlay 0.3s cubic-bezier(0.4, 0, 0.2, 1)'
    }}>
      {/* Slide-out Bottom Sheet */}
      <div style={{
        backgroundColor: '#ffffff',
        borderTopLeftRadius: '32px',
        borderTopRightRadius: '32px',
        padding: '24px 20px 32px',
        boxShadow: '0px -10px 40px rgba(0, 0, 0, 0.2)',
        display: 'flex',
        flexDirection: 'column',
        gap: '16px',
        maxHeight: '85%',
        overflowY: 'auto'
      }}>
        {/* Drag handle line */}
        <div style={{
          width: '40px',
          height: '4px',
          backgroundColor: 'var(--color-border)',
          borderRadius: '2px',
          margin: '0 auto 8px'
        }} />

        {/* Urgency Progress bar */}
        <div style={{
          height: '4px',
          width: '100%',
          backgroundColor: 'var(--color-surface-dim)',
          borderRadius: '2px',
          overflow: 'hidden'
        }}>
          <div style={{
            height: '100%',
            backgroundColor: 'var(--color-primary)',
            width: `${(timeLeft / 60) * 100}%`,
            transition: 'width 1s linear'
          }} />
        </div>

        {/* Timer countdown layout */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div className="broadcast-badge" style={{ color: 'var(--color-primary)' }}>
            <span className="pulse-dot" style={{ width: '6px', height: '6px' }} />
            INCOMING LURKING BROADCAST
          </div>
          <span style={{ fontSize: '12px', fontFamily: 'var(--font-mono)', fontWeight: 'bold', color: 'var(--color-primary)' }}>
            00:{timeLeft < 10 ? '0' + timeLeft : timeLeft}s
          </span>
        </div>

        {/* Task Title & Meta details */}
        <div>
          <h3 style={{ fontSize: '18px', color: 'var(--color-secondary)', fontWeight: 700, marginBottom: '6px' }}>
            {task.title}
          </h3>
          <span className="mono-badge">{task.category}</span>
        </div>

        {/* Full description */}
        <p style={{ fontSize: '13px', color: 'var(--color-text-secondary)', lineHeight: '1.5' }}>
          {task.description}
        </p>

        {/* Location radius card */}
        <div style={{
          backgroundColor: 'var(--color-bg)',
          padding: '12px 16px',
          borderRadius: 'var(--radius-md)',
          border: '1px solid var(--color-border)',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center'
        }}>
          <div>
            <span style={{ fontSize: '10px', color: 'var(--color-text-muted)', display: 'block' }}>LOCATION DISTANCE</span>
            <span style={{ fontSize: '13px', fontWeight: 700, color: 'var(--color-text-primary)' }}>{task.location}</span>
          </div>
          <span style={{ fontSize: '12px', fontWeight: 'bold', color: 'var(--color-primary)' }}>~2.4 km</span>
        </div>

        {/* Secure Stash Guarantee */}
        <div style={{
          display: 'flex',
          gap: '10px',
          alignItems: 'center',
          backgroundColor: 'rgba(163,230,53,0.06)',
          border: '1px solid rgba(163,230,53,0.2)',
          borderRadius: 'var(--radius-md)',
          padding: '12px 16px',
          fontSize: '11px',
          color: '#65a30d'
        }}>
          <ShieldCheck size={18} />
          <span>₦{new Intl.NumberFormat('en-NG').format(task.budget)} is secured in Escrow Stash. Guaranteed payout.</span>
        </div>

        {/* Pricing Layout */}
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          backgroundColor: 'var(--color-bg)',
          padding: '16px',
          borderRadius: 'var(--radius-md)',
          border: '1px dashed var(--color-border)',
          marginTop: '4px'
        }}>
          <span style={{ fontSize: '13px', fontWeight: 600, color: 'var(--color-text-muted)' }}>PAYOUT BUDGET</span>
          <SpaceMonoPrice amount={task.budget} style={{ fontSize: '24px' }} />
        </div>

        {/* Actions Buttons */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginTop: '8px' }}>
          <button 
            onClick={onAccept}
            className="primary-button"
            style={{ width: '100%', padding: '14px', borderRadius: 'var(--radius-full)' }}
          >
            <Check size={16} /> Accept & Start Navigation
          </button>
          
          <div style={{ display: 'flex', gap: '10px' }}>
            <button 
              onClick={onOpenNegotiate}
              className="outline-button"
              style={{ flex: 1, padding: '12px', border: '1.5px solid var(--color-secondary)', color: 'var(--color-secondary)' }}
            >
              Negotiate Pay
            </button>
            <button 
              onClick={onDecline}
              className="outline-button"
              style={{ flex: 1, padding: '12px', borderColor: 'var(--color-border)', color: 'var(--color-text-muted)' }}
            >
              Decline Job
            </button>
          </div>
        </div>

      </div>

      <style dangerouslySetInnerHTML={{__html: `
        @keyframes slideUpOverlay {
          from { transform: translateY(50px); opacity: 0; }
          to { transform: translateY(0); opacity: 1; }
        }
      `}} />
    </div>
  );
}
