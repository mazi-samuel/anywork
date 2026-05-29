import React, { useState } from 'react';
import { ShieldCheck, Phone, ArrowRight, User, Briefcase } from 'lucide-react';

export default function MobileSplash({ onComplete }) {
  const [step, setStep] = useState(1); // 1: logo, 2: phone input, 3: role choice
  const [phoneNumber, setPhoneNumber] = useState('');
  const [smsCode, setSmsCode] = useState('');
  const [role, setRole] = useState('');

  const handlePhoneSubmit = (e) => {
    e.preventDefault();
    if (phoneNumber.length >= 10) {
      setStep(3); // skip SMS coding verify for slick prototype feel
    }
  };

  const handleRoleSelect = (selectedRole) => {
    setRole(selectedRole);
    onComplete({
      phoneNumber,
      role: selectedRole
    });
  };

  return (
    <div style={{
      flex: 1,
      display: 'flex',
      flexDirection: 'column',
      padding: '24px',
      justifyContent: 'center',
      backgroundColor: 'var(--color-bg)',
      height: '100%',
      position: 'relative'
    }}>
      {/* STEP 1: Logo & Fade-in Intro */}
      {step === 1 && (
        <div style={{ textAlign: 'center', animation: 'fadeIn 1s ease-in' }}>
          <div style={{
            width: '80px',
            height: '80px',
            borderRadius: '24px',
            backgroundColor: 'var(--color-primary)',
            color: 'white',
            fontSize: '44px',
            fontWeight: 'bold',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            margin: '0 auto 24px',
            boxShadow: 'var(--shadow-md)',
            animation: 'heartbeat 1.5s infinite'
          }}>
            ⚡
          </div>
          <h1 style={{ fontSize: '32px', color: 'var(--color-secondary)', marginBottom: '8px' }}>AnyWork</h1>
          <p style={{ fontSize: '13px', color: 'var(--color-text-secondary)', marginBottom: '48px' }}>
            Instant Broadcast Gig Networks
          </p>
          <button 
            onClick={() => setStep(2)}
            className="primary-button"
            style={{ width: '100%', padding: '14px' }}
          >
            Get Started <ArrowRight size={16} />
          </button>
        </div>
      )}

      {/* STEP 2: Phone Register panel */}
      {step === 2 && (
        <div style={{ animation: 'slideIn 0.3s ease-out' }}>
          <h2 style={{ fontSize: '24px', color: 'var(--color-secondary)', marginBottom: '8px' }}>Enter Phone Number</h2>
          <p style={{ fontSize: '12px', color: 'var(--color-text-secondary)', marginBottom: '24px' }}>
            We'll send a quick verification code to lock your secured stash wallet.
          </p>

          <form onSubmit={handlePhoneSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <div style={{
              display: 'flex',
              alignItems: 'center',
              border: '1px solid var(--color-border)',
              borderRadius: 'var(--radius-md)',
              padding: '12px 16px',
              backgroundColor: '#ffffff',
              gap: '12px'
            }}>
              <Phone size={18} color="var(--color-text-muted)" />
              <span style={{ fontSize: '14px', fontWeight: 600, color: 'var(--color-text-secondary)' }}>+234</span>
              <input 
                type="tel"
                placeholder="803 123 4567"
                value={phoneNumber}
                onChange={(e) => setPhoneNumber(e.target.value)}
                style={{
                  border: 'none',
                  outline: 'none',
                  fontSize: '14px',
                  width: '100%',
                  fontFamily: 'var(--font-mono)'
                }}
              />
            </div>

            <button 
              type="submit"
              disabled={phoneNumber.length < 9}
              className="primary-button"
              style={{ width: '100%', padding: '14px', opacity: phoneNumber.length < 9 ? 0.6 : 1 }}
            >
              Verify Code <ArrowRight size={16} />
            </button>
          </form>
        </div>
      )}

      {/* STEP 3: Dual Role Selection */}
      {step === 3 && (
        <div style={{ animation: 'slideIn 0.3s ease-out' }}>
          <h2 style={{ fontSize: '24px', color: 'var(--color-secondary)', marginBottom: '8px' }}>Choose Your Role</h2>
          <p style={{ fontSize: '12px', color: 'var(--color-text-secondary)', marginBottom: '24px' }}>
            Select how you would like to participate in the AnyWork platform today.
          </p>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            {/* Requester Option */}
            <div 
              onClick={() => handleRoleSelect('requester')}
              className="anywork-card"
              style={{
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '16px',
                padding: '20px'
              }}
            >
              <div style={{
                width: '44px',
                height: '44px',
                borderRadius: '12px',
                backgroundColor: 'rgba(80, 91, 146, 0.1)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'var(--color-secondary)'
              }}>
                <User size={20} />
              </div>
              <div>
                <h3 style={{ fontSize: '16px', marginBottom: '4px' }}>I need a Tasker</h3>
                <p style={{ fontSize: '11px', color: 'var(--color-text-secondary)' }}>Broadcast jobs and find local pros instantly.</p>
              </div>
            </div>

            {/* Worker Option */}
            <div 
              onClick={() => handleRoleSelect('worker')}
              className="anywork-card"
              style={{
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '16px',
                padding: '20px',
                borderColor: 'var(--color-primary-container)'
              }}
            >
              <div style={{
                width: '44px',
                height: '44px',
                borderRadius: '12px',
                backgroundColor: 'rgba(167, 59, 0, 0.1)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'var(--color-primary)'
              }}>
                <Briefcase size={20} />
              </div>
              <div>
                <h3 style={{ fontSize: '16px', marginBottom: '4px', color: 'var(--color-primary)' }}>I want to Work</h3>
                <p style={{ fontSize: '11px', color: 'var(--color-text-secondary)' }}>Subscribe to local broadcasts and earn stash rewards.</p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Styled inline animation keyframes */}
      <style dangerouslySetInnerHTML={{__html: `
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes heartbeat {
          0% { transform: scale(1); }
          50% { transform: scale(1.05); }
          100% { transform: scale(1); }
        }
        @keyframes slideIn {
          from { transform: translateX(20px); opacity: 0; }
          to { transform: translateX(0); opacity: 1; }
        }
      `}} />
    </div>
  );
}
