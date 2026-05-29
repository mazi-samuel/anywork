import React, { useState } from 'react';
import { ArrowLeft, Send, Sparkles, ShieldAlert, MessageSquare } from 'lucide-react';
import SpaceMonoPrice from '../shared/SpaceMonoPrice';

export default function MobileNegotiation({
  task,
  chatMessages,
  onSendMessage,
  onBack,
  onAcceptOffer,
  onSubmitCounter
}) {
  const [text, setText] = useState('');
  const [counterValue, setCounterValue] = useState(task.budget + 2000);

  const messages = chatMessages.filter(m => m.taskId === task.id);

  const handleSend = (e) => {
    e.preventDefault();
    if (!text.trim()) return;
    onSendMessage(text);
    setText('');
  };

  const handleQuickCounter = (amountToAdd) => {
    const finalAmount = task.budget + amountToAdd;
    onSubmitCounter(finalAmount);
  };

  return (
    <div style={{
      flex: 1,
      display: 'flex',
      flexDirection: 'column',
      height: '100%',
      backgroundColor: 'var(--color-bg)'
    }}>
      {/* Header bar */}
      <div style={{
        padding: '12px 16px',
        backgroundColor: '#ffffff',
        borderBottom: '1px solid var(--color-border)',
        display: 'flex',
        alignItems: 'center',
        gap: '12px',
        zIndex: 10
      }}>
        <button 
          onClick={onBack}
          style={{ background: 'none', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center' }}
        >
          <ArrowLeft size={20} color="var(--color-secondary)" />
        </button>
        <div>
          <h3 style={{ fontSize: '14px', color: 'var(--color-secondary)', fontWeight: 700 }}>
            Negotiation Board
          </h3>
          <span style={{ fontSize: '10px', color: 'var(--color-text-muted)', display: 'block' }}>
            Broadcaster: ₦{new Intl.NumberFormat('en-NG').format(task.budget)}
          </span>
        </div>
      </div>

      {/* Messages Stream */}
      <div style={{
        flex: 1,
        overflowY: 'auto',
        padding: '16px',
        display: 'flex',
        flexDirection: 'column',
        gap: '12px'
      }}>
        <div style={{
          padding: '10px 14px',
          backgroundColor: 'rgba(80, 91, 146, 0.05)',
          borderRadius: 'var(--radius-md)',
          border: '1px solid var(--color-border)',
          fontSize: '11px',
          color: 'var(--color-text-secondary)',
          display: 'flex',
          gap: '8px',
          alignItems: 'center'
        }}>
          <MessageSquare size={14} color="var(--color-secondary)" />
          <span>You can suggest a counter-offer or chat directly with the broadcaster to align on budget.</span>
        </div>

        {messages.map((msg, index) => (
          <div 
            key={index}
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignSelf: msg.sender === 'worker' ? 'flex-end' : 'flex-start',
              alignItems: msg.sender === 'worker' ? 'flex-end' : 'flex-start',
              maxWidth: '80%'
            }}
          >
            <div style={{
              padding: '10px 14px',
              borderRadius: '16px',
              fontSize: '12px',
              lineHeight: '1.4',
              backgroundColor: msg.sender === 'worker' ? 'var(--color-primary)' : 'var(--color-secondary)',
              color: '#ffffff',
              borderTopRightRadius: msg.sender === 'worker' ? '4px' : '16px',
              borderTopLeftRadius: msg.sender === 'requester' ? '4px' : '16px',
            }}>
              {msg.text}

              {msg.isCounterOffer && (
                <div style={{
                  marginTop: '6px',
                  padding: '8px',
                  backgroundColor: 'rgba(255,255,255,0.15)',
                  borderRadius: '6px',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center'
                }}>
                  <span style={{ fontSize: '10px', fontWeight: 600 }}>BID RATE:</span>
                  <SpaceMonoPrice amount={msg.counterAmount} style={{ color: 'white' }} />
                </div>
              )}
            </div>
            <span style={{ fontSize: '8px', color: 'var(--color-text-muted)', marginTop: '2px', fontFamily: 'var(--font-mono)' }}>
              {msg.sender === 'worker' ? 'YOU (PRO)' : 'CLIENT (BROADCASTER)'}
            </span>
          </div>
        ))}
      </div>

      {/* QUICK COUNTER OFFER BAR */}
      <div style={{
        padding: '12px',
        backgroundColor: '#ffffff',
        borderTop: '1px solid var(--color-border)',
        display: 'flex',
        flexDirection: 'column',
        gap: '8px'
      }}>
        <div style={{ fontSize: '11px', fontWeight: 600, color: 'var(--color-text-muted)' }}>QUICK COUNTER OFFERS</div>
        <div style={{ display: 'flex', gap: '8px' }}>
          <button 
            onClick={() => handleQuickCounter(1500)}
            className="outline-button"
            style={{ flex: 1, padding: '8px 4px', fontSize: '11px' }}
          >
            +₦1,500
          </button>
          <button 
            onClick={() => handleQuickCounter(3000)}
            className="outline-button"
            style={{ flex: 1, padding: '8px 4px', fontSize: '11px' }}
          >
            +₦3,000
          </button>
          <button 
            onClick={() => handleQuickCounter(5000)}
            className="outline-button"
            style={{ flex: 1, padding: '8px 4px', fontSize: '11px' }}
          >
            +₦5,000
          </button>
        </div>
      </div>

      {/* Input box */}
      <form 
        onSubmit={handleSend}
        style={{
          padding: '10px 16px 24px',
          backgroundColor: '#ffffff',
          borderTop: '1px solid var(--color-border)',
          display: 'flex',
          gap: '8px',
          alignItems: 'center'
        }}
      >
        <input 
          type="text" 
          placeholder="Type bargaining message..." 
          value={text}
          onChange={(e) => setText(e.target.value)}
          style={{
            flex: 1,
            padding: '10px 14px',
            borderRadius: 'var(--radius-full)',
            border: '1px solid var(--color-border)',
            outline: 'none',
            fontSize: '12px',
            fontFamily: 'var(--font-body)'
          }}
        />
        <button 
          type="submit"
          className="primary-button"
          style={{ padding: '10px', borderRadius: '50%' }}
        >
          <Send size={14} />
        </button>
      </form>
    </div>
  );
}
