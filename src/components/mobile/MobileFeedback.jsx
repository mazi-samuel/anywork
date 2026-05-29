import React, { useState } from 'react';
import { Star, CheckCircle, Sparkles } from 'lucide-react';

export default function MobileFeedback({ task, onCompleteFeedback }) {
  const [rating, setRating] = useState(5);
  const [comments, setComments] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    onCompleteFeedback(rating);
  };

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
      {/* Drawer */}
      <div style={{
        backgroundColor: '#ffffff',
        borderTopLeftRadius: '32px',
        borderTopRightRadius: '32px',
        padding: '24px 20px 32px',
        boxShadow: '0px -10px 40px rgba(0, 0, 0, 0.2)',
        display: 'flex',
        flexDirection: 'column',
        gap: '16px'
      }}>
        {/* Handle */}
        <div style={{
          width: '40px',
          height: '4px',
          backgroundColor: 'var(--color-border)',
          borderRadius: '2px',
          margin: '0 auto 8px'
        }} />

        <div style={{ textAlign: 'center' }}>
          <div style={{
            width: '56px',
            height: '56px',
            borderRadius: '50%',
            backgroundColor: 'rgba(163,230,53,0.1)',
            color: '#65a30d',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            margin: '0 auto 12px'
          }}>
            <CheckCircle size={28} />
          </div>
          <h2 style={{ fontSize: '20px', color: 'var(--color-secondary)', fontWeight: 700 }}>
            Task Completed!
          </h2>
          <p style={{ fontSize: '12px', color: 'var(--color-text-secondary)', marginTop: '4px' }}>
            Rate your experience with the task broadcaster to lock the completion node.
          </p>
        </div>

        {/* Stars Selector */}
        <div style={{
          display: 'flex',
          gap: '12px',
          justifyContent: 'center',
          padding: '12px 0'
        }}>
          {[1, 2, 3, 4, 5].map((star) => (
            <Star 
              key={star}
              size={32}
              onClick={() => setRating(star)}
              style={{
                cursor: 'pointer',
                fill: star <= rating ? 'var(--color-primary)' : 'none',
                stroke: 'var(--color-primary)',
                transition: 'all 0.1s'
              }}
            />
          ))}
        </div>

        {/* Comments area */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
          <label style={{ fontSize: '11px', fontWeight: 600, color: 'var(--color-text-muted)' }}>
            FEEDBACK COMMENT (OPTIONAL)
          </label>
          <input 
            type="text"
            placeholder="e.g. Great client, detailed instructions provided."
            value={comments}
            onChange={(e) => setComments(e.target.value)}
            style={{
              padding: '12px 16px',
              borderRadius: 'var(--radius-sm)',
              border: '1px solid var(--color-border)',
              outline: 'none',
              fontSize: '13px',
              fontFamily: 'var(--font-body)'
            }}
          />
        </div>

        {/* Submit action */}
        <button 
          onClick={handleSubmit}
          className="primary-button"
          style={{ width: '100%', padding: '14px', borderRadius: 'var(--radius-full)', marginTop: '8px' }}
        >
          Submit Review & Add Stash
        </button>

      </div>
    </div>
  );
}
