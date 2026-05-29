import React, { useState } from 'react';
import { X, ArrowRight, ArrowLeft, ShieldCheck, MapPin, Sparkles } from 'lucide-react';
import SpaceMonoPrice from '../shared/SpaceMonoPrice';

export default function PostTaskFlow({ 
  onClose, 
  onSubmitTask, 
  walletBalance 
}) {
  const [step, setStep] = useState(1);
  const [category, setCategory] = useState('');
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [budget, setBudget] = useState('12000');
  const [location, setLocation] = useState('Yaba Central, Lagos');

  const categories = [
    { id: 'electrical', name: 'Electrical & AC repairs', avgRate: 9000 },
    { id: 'dispatch', name: 'Same-day Courier Dispatch', avgRate: 4500 },
    { id: 'plumbing', name: 'Plumbing / Pipe fix', avgRate: 7500 },
    { id: 'cleaning', name: 'Urgent Home Cleaning', avgRate: 6000 },
    { id: 'generator', name: 'Backup Generator Service', avgRate: 15000 },
    { id: 'other', name: 'Other Urgent Errand', avgRate: 5000 }
  ];

  const handleNext = () => {
    if (step === 1 && !category) return;
    if (step === 2 && (!title.trim() || !description.trim())) return;
    setStep(step + 1);
  };

  const handleBack = () => {
    setStep(step - 1);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const finalBudget = parseFloat(budget);
    if (isNaN(finalBudget) || finalBudget <= 0) return;

    onSubmitTask({
      category: categories.find(c => c.id === category)?.name || 'General Errand',
      title,
      description,
      budget: finalBudget,
      location
    });
    onClose();
  };

  const isLowBalance = parseFloat(budget) > walletBalance;

  return (
    <div style={{
      position: 'fixed',
      top: 0,
      left: 0,
      width: '100vw',
      height: '100vh',
      backgroundColor: 'rgba(11, 12, 16, 0.6)',
      backdropFilter: 'blur(4px)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      zIndex: 2000
    }}>
      <div className="anywork-card" style={{
        width: '100%',
        maxWidth: '560px',
        backgroundColor: '#ffffff',
        padding: '32px',
        position: 'relative',
        animation: 'slideUp 0.3s ease-out'
      }}>
        {/* Close Button */}
        <button 
          onClick={onClose}
          style={{
            position: 'absolute',
            top: '20px',
            right: '20px',
            background: 'none',
            border: 'none',
            cursor: 'pointer',
            color: 'var(--color-text-muted)'
          }}
        >
          <X size={20} />
        </button>

        {/* Form Wizard Progress header */}
        <div style={{ display: 'flex', gap: '8px', marginBottom: '24px', alignItems: 'center' }}>
          <div style={{ 
            width: '24px', 
            height: '24px', 
            borderRadius: '50%', 
            backgroundColor: 'var(--color-primary)', 
            color: 'white',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '11px',
            fontFamily: 'var(--font-mono)'
          }}>{step}</div>
          <span style={{ fontSize: '13px', fontFamily: 'var(--font-display)', fontWeight: 700, color: 'var(--color-secondary)' }}>
            {step === 1 && 'Select Task Category'}
            {step === 2 && 'Enter Task Details'}
            {step === 3 && 'Set Secure Budget'}
          </span>
          <span style={{ marginLeft: 'auto', fontSize: '11px', color: 'var(--color-text-muted)' }}>STEP {step} OF 3</span>
        </div>

        {/* STEP 1: Categories selector grid */}
        {step === 1 && (
          <div>
            <h3 style={{ fontSize: '18px', color: 'var(--color-secondary)', marginBottom: '16px' }}>What category does this task fall under?</h3>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '12px', marginBottom: '24px' }}>
              {categories.map((cat) => (
                <div 
                  key={cat.id}
                  onClick={() => setCategory(cat.id)}
                  style={{
                    padding: '16px',
                    borderRadius: 'var(--radius-md)',
                    border: '1.5px solid',
                    borderColor: category === cat.id ? 'var(--color-primary)' : 'var(--color-border)',
                    backgroundColor: category === cat.id ? 'rgba(167, 59, 0, 0.04)' : '#ffffff',
                    cursor: 'pointer',
                    transition: 'all 0.2s'
                  }}
                >
                  <div style={{ fontWeight: 600, fontSize: '13px', color: 'var(--color-secondary)', marginBottom: '4px' }}>{cat.name}</div>
                  <span style={{ fontSize: '10px', color: 'var(--color-text-muted)', fontFamily: 'var(--font-mono)' }}>
                    Avg: ₦{new Intl.NumberFormat('en-NG').format(cat.avgRate)}
                  </span>
                </div>
              ))}
            </div>
            <button 
              onClick={handleNext}
              disabled={!category}
              className="primary-button"
              style={{ width: '100%', opacity: !category ? 0.6 : 1 }}
            >
              Continue <ArrowRight size={16} />
            </button>
          </div>
        )}

        {/* STEP 2: Input Details */}
        {step === 2 && (
          <div>
            <h3 style={{ fontSize: '18px', color: 'var(--color-secondary)', marginBottom: '16px' }}>Describe what you need completed</h3>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', marginBottom: '24px' }}>
              <div>
                <label style={{ fontSize: '11px', fontWeight: 600, color: 'var(--color-text-muted)', display: 'block', marginBottom: '6px' }}>
                  TASK TITLE
                </label>
                <input 
                  type="text" 
                  placeholder="e.g. Need generator filter replaced"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  style={{
                    width: '100%',
                    padding: '12px 16px',
                    borderRadius: 'var(--radius-sm)',
                    border: '1px solid var(--color-border)',
                    outline: 'none',
                    fontFamily: 'var(--font-body)',
                    fontSize: '13px'
                  }}
                />
              </div>

              <div>
                <label style={{ fontSize: '11px', fontWeight: 600, color: 'var(--color-text-muted)', display: 'block', marginBottom: '6px' }}>
                  DETAILED INSTRUCTIONS
                </label>
                <textarea 
                  rows="4"
                  placeholder="Provide precise details, parts required, or event specifications to help pros bid accurately..."
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  style={{
                    width: '100%',
                    padding: '12px 16px',
                    borderRadius: 'var(--radius-sm)',
                    border: '1px solid var(--color-border)',
                    outline: 'none',
                    fontFamily: 'var(--font-body)',
                    fontSize: '13px',
                    resize: 'none'
                  }}
                />
              </div>
            </div>

            <div style={{ display: 'flex', gap: '12px' }}>
              <button onClick={handleBack} className="outline-button" style={{ flex: 1 }}>
                <ArrowLeft size={16} /> Back
              </button>
              <button 
                onClick={handleNext} 
                disabled={!title.trim() || !description.trim()}
                className="primary-button" 
                style={{ flex: 1, opacity: (!title.trim() || !description.trim()) ? 0.6 : 1 }}
              >
                Continue <ArrowRight size={16} />
              </button>
            </div>
          </div>
        )}

        {/* STEP 3: Secure Budget Picker & Submit */}
        {step === 3 && (
          <form onSubmit={handleSubmit}>
            <h3 style={{ fontSize: '18px', color: 'var(--color-secondary)', marginBottom: '16px' }}>Define Broadcaster Budget</h3>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', marginBottom: '24px' }}>
              <div>
                <label style={{ fontSize: '11px', fontWeight: 600, color: 'var(--color-text-muted)', display: 'block', marginBottom: '6px' }}>
                  LOCATION RADIUS MARK
                </label>
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  backgroundColor: 'var(--color-surface-dim)',
                  padding: '10px 14px',
                  borderRadius: 'var(--radius-sm)',
                  fontSize: '13px'
                }}>
                  <MapPin size={16} color="var(--color-primary)" />
                  <input 
                    type="text" 
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    style={{
                      background: 'none',
                      border: 'none',
                      outline: 'none',
                      width: '100%',
                      fontFamily: 'var(--font-body)',
                      fontSize: '13px'
                    }}
                  />
                </div>
              </div>

              <div>
                <label style={{ fontSize: '11px', fontWeight: 600, color: 'var(--color-text-muted)', display: 'block', marginBottom: '6px' }}>
                  ESCROW FUND AMOUNT
                </label>
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  border: '1px solid var(--color-border)',
                  borderRadius: 'var(--radius-sm)',
                  padding: '10px 16px',
                  gap: '8px'
                }}>
                  <span style={{ fontSize: '18px', fontWeight: 'bold', fontFamily: 'var(--font-mono)' }}>₦</span>
                  <input 
                    type="number" 
                    value={budget}
                    onChange={(e) => setBudget(e.target.value)}
                    style={{
                      width: '100%',
                      border: 'none',
                      outline: 'none',
                      fontSize: '20px',
                      fontFamily: 'var(--font-mono)',
                      fontWeight: 'bold',
                      color: 'var(--color-primary)'
                    }}
                  />
                </div>
              </div>
            </div>

            {/* Escrow Check warning */}
            {isLowBalance ? (
              <div style={{
                padding: '12px 16px',
                borderRadius: 'var(--radius-sm)',
                backgroundColor: 'rgba(186, 26, 26, 0.08)',
                border: '1px solid rgba(186, 26, 26, 0.2)',
                color: 'var(--color-error)',
                fontSize: '11px',
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                marginBottom: '20px'
              }}>
                <Sparkles size={16} /> Budget exceeds stash balance. Extra funds will be added automatically to escrow stash.
              </div>
            ) : (
              <div style={{
                padding: '12px 16px',
                borderRadius: 'var(--radius-sm)',
                backgroundColor: 'rgba(163, 230, 53, 0.08)',
                border: '1px solid rgba(163, 230, 53, 0.2)',
                color: '#65a30d',
                fontSize: '11px',
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                marginBottom: '20px'
              }}>
                <ShieldCheck size={16} /> Funds are safe. Escrow will automatically lock once worker is selected.
              </div>
            )}

            <div style={{ display: 'flex', gap: '12px' }}>
              <button type="button" onClick={handleBack} className="outline-button" style={{ flex: 1 }}>
                <ArrowLeft size={16} /> Back
              </button>
              <button 
                type="submit"
                className="primary-button" 
                style={{ flex: 1 }}
              >
                Broadcast Now
              </button>
            </div>
          </form>
        )}

      </div>

      <style dangerouslySetInnerHTML={{__html: `
        @keyframes slideUp {
          from { transform: translateY(20px); opacity: 0; }
          to { transform: translateY(0); opacity: 1; }
        }
      `}} />
    </div>
  );
}
