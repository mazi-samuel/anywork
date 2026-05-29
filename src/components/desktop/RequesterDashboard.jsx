import React, { useState } from 'react';
import { Plus, Wallet, Shield, MessageSquare, Send, CheckCircle2, Star, UserCheck, AlertTriangle } from 'lucide-react';
import SpaceMonoPrice from '../shared/SpaceMonoPrice';
import MapMock from '../shared/MapMock';
import BroadcastPulse from '../shared/BroadcastPulse';

export default function RequesterDashboard({
  tasks,
  walletBalance,
  escrowBalance,
  onOpenPostFlow,
  onSelectTask,
  activeTask,
  onAddFunds,
  onReleaseEscrow,
  workers,
  chatMessages,
  onSendChatMessage,
  onAcceptCounterOffer,
  onRateWorker
}) {
  const [inputText, setInputText] = useState('');
  const [stashAmount, setStashAmount] = useState('5000');
  const [selectedWorker, setSelectedWorker] = useState(null);

  const handleSendChat = (e) => {
    e.preventDefault();
    if (!inputText.trim() || !activeTask) return;
    onSendChatMessage(activeTask.id, inputText, 'requester');
    setInputText('');
  };

  const handleStashAdjust = () => {
    const val = parseFloat(stashAmount);
    if (!isNaN(val) && val > 0) {
      onAddFunds(val);
      setStashAmount('');
    }
  };

  return (
    <div style={{
      display: 'grid',
      gridTemplateColumns: '320px 1fr 340px',
      height: 'calc(100vh - 64px)',
      overflow: 'hidden',
      backgroundColor: '#fcf8fb'
    }}>
      {/* LEFT COLUMN: Broadcasts & Stash Wallet */}
      <div style={{
        borderRight: '1px solid var(--color-border)',
        padding: '20px',
        display: 'flex',
        flexDirection: 'column',
        gap: '20px',
        backgroundColor: '#ffffff',
        overflowY: 'auto'
      }}>
        {/* Wallet Balance Card */}
        <div style={{
          backgroundColor: 'var(--color-secondary)',
          color: 'white',
          padding: '20px',
          borderRadius: 'var(--radius-lg)',
          boxShadow: 'var(--shadow-sm)'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
            <Wallet size={18} />
            <span style={{ fontSize: '12px', fontFamily: 'var(--font-mono)', opacity: 0.8 }}>ANYWORK STASH</span>
          </div>
          <div style={{ fontSize: '28px', fontWeight: 'bold', fontFamily: 'var(--font-mono)', marginBottom: '16px' }}>
            ₦{new Intl.NumberFormat('en-NG').format(walletBalance)}
          </div>
          
          {/* Quick Stash Adjust input */}
          <div style={{ display: 'flex', gap: '8px' }}>
            <input 
              type="number"
              value={stashAmount}
              onChange={(e) => setStashAmount(e.target.value)}
              placeholder="Amount"
              style={{
                width: '100%',
                padding: '6px 12px',
                borderRadius: 'var(--radius-sm)',
                border: 'none',
                outline: 'none',
                fontFamily: 'var(--font-mono)',
                fontSize: '12px',
                color: 'var(--color-text-primary)'
              }}
            />
            <button 
              onClick={handleStashAdjust}
              className="primary-button"
              style={{ 
                padding: '6px 12px', 
                fontSize: '11px', 
                backgroundColor: 'var(--color-primary-container)'
              }}
            >
              Add
            </button>
          </div>
        </div>

        {/* Escrow Status Summary */}
        <div style={{
          backgroundColor: '#fbf7f4',
          border: '1px solid rgba(167, 59, 0, 0.15)',
          borderRadius: 'var(--radius-md)',
          padding: '16px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between'
        }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '11px', color: 'var(--color-primary)', fontWeight: 700 }}>
              <Shield size={14} /> ESCROW LOCKED
            </div>
            <div style={{ fontSize: '18px', fontWeight: 'bold', fontFamily: 'var(--font-mono)', marginTop: '4px' }}>
              ₦{new Intl.NumberFormat('en-NG').format(escrowBalance)}
            </div>
          </div>
          <span style={{ fontSize: '10px', color: 'var(--color-text-muted)', fontFamily: 'var(--font-mono)' }}>SECURED</span>
        </div>

        {/* Broadcast Trigger Button */}
        <button 
          onClick={onOpenPostFlow}
          className="primary-button"
          style={{ width: '100%', padding: '14px' }}
        >
          <Plus size={18} /> Broadcast New Task
        </button>

        {/* Task Feeds */}
        <div>
          <h3 style={{ fontSize: '14px', fontFamily: 'var(--font-display)', color: 'var(--color-text-primary)', marginBottom: '12px' }}>
            Your Active Broadcasts
          </h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            {tasks.length === 0 ? (
              <div style={{ textAlign: 'center', padding: '32px 16px', color: 'var(--color-text-muted)', fontSize: '12px', border: '1px dashed var(--color-border)', borderRadius: 'var(--radius-md)' }}>
                No active tasks. Tap Broadcast New Task above to start matching!
              </div>
            ) : (
              tasks.map((task) => (
                <div 
                  key={task.id}
                  onClick={() => onSelectTask(task)}
                  style={{
                    padding: '12px 16px',
                    borderRadius: 'var(--radius-md)',
                    border: '1px solid var(--color-border)',
                    backgroundColor: activeTask?.id === task.id ? 'rgba(80, 91, 146, 0.05)' : '#ffffff',
                    borderColor: activeTask?.id === task.id ? 'var(--color-secondary)' : 'var(--color-border)',
                    cursor: 'pointer',
                    transition: 'all 0.2s'
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '6px' }}>
                    <span style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', color: 'var(--color-text-muted)' }}>#{task.id}</span>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                      {task.status === 'broadcasting' && <BroadcastPulse size="6px" />}
                      <span className="mono-badge" style={{ 
                        backgroundColor: task.status === 'completed' ? 'var(--color-success-bg)' : undefined,
                        color: task.status === 'completed' ? '#65a30d' : undefined
                      }}>
                        {task.status.toUpperCase()}
                      </span>
                    </div>
                  </div>
                  <h4 style={{ fontSize: '14px', color: 'var(--color-secondary)', fontWeight: 600, marginBottom: '8px' }}>{task.title}</h4>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span style={{ fontSize: '11px', color: 'var(--color-text-muted)' }}>{task.category}</span>
                    <SpaceMonoPrice amount={task.budget} fontSize="14px" />
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>

      {/* CENTER: Maps Screen & Negotiation Room */}
      <div style={{
        display: 'grid',
        gridTemplateRows: '1fr 300px',
        backgroundColor: '#eae7ea',
        overflow: 'hidden'
      }}>
        {/* Dynamic Vector Map Area */}
        <MapMock 
          workers={workers}
          activeBroadcast={activeTask?.status === 'broadcasting' ? { x: 400, y: 280 } : null}
          routeFrom={activeTask?.status === 'in_progress' ? { x: 250, y: 300 } : null}
          routeTo={activeTask?.status === 'in_progress' ? { x: 400, y: 280 } : null}
          showRadar={activeTask?.status === 'broadcasting'}
        />

        {/* Live Negotiation Chat Board */}
        <div style={{
          backgroundColor: '#ffffff',
          borderTop: '1px solid var(--color-border)',
          display: 'flex',
          flexDirection: 'column',
          overflow: 'hidden'
        }}>
          <div style={{
            padding: '12px 20px',
            borderBottom: '1px solid var(--color-border)',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            backgroundColor: 'var(--color-bg)'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <MessageSquare size={16} color="var(--color-secondary)" />
              <span style={{ fontSize: '13px', fontWeight: 700, color: 'var(--color-secondary)', fontFamily: 'var(--font-display)' }}>
                Negotiation Board {activeTask ? `- #${activeTask.id}` : ''}
              </span>
            </div>
            {activeTask && (
              <span className="mono-badge">STATUS: {activeTask.status.toUpperCase()}</span>
            )}
          </div>

          {/* Messages Flow */}
          <div style={{
            flex: 1,
            overflowY: 'auto',
            padding: '16px 20px',
            display: 'flex',
            flexDirection: 'column',
            gap: '12px'
          }}>
            {!activeTask ? (
              <div style={{ margin: 'auto', textAlign: 'center', color: 'var(--color-text-muted)', fontSize: '13px' }}>
                Select an active task from the left to open the negotiation board.
              </div>
            ) : chatMessages.filter(m => m.taskId === activeTask.id).length === 0 ? (
              <div style={{ margin: 'auto', textAlign: 'center', color: 'var(--color-text-muted)', fontSize: '13px' }}>
                No active bids or messages yet. Task is actively broadcasting in Lagos radius!
              </div>
            ) : (
              chatMessages.filter(m => m.taskId === activeTask.id).map((msg, index) => (
                <div 
                  key={index}
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    alignSelf: msg.sender === 'requester' ? 'flex-end' : 'flex-start',
                    alignItems: msg.sender === 'requester' ? 'flex-end' : 'flex-start',
                    maxWidth: '70%'
                  }}
                >
                  <div style={{
                    padding: '10px 14px',
                    borderRadius: '16px',
                    fontSize: '13px',
                    lineHeight: '1.4',
                    backgroundColor: msg.sender === 'requester' ? 'var(--color-secondary)' : 'var(--color-surface-dim)',
                    color: msg.sender === 'requester' ? '#ffffff' : 'var(--color-text-primary)',
                    borderTopRightRadius: msg.sender === 'requester' ? '4px' : '16px',
                    borderTopLeftRadius: msg.sender === 'worker' ? '4px' : '16px',
                  }}>
                    {msg.text}

                    {/* Render Accept Offer card if it is a counter-offer */}
                    {msg.isCounterOffer && activeTask.status !== 'in_progress' && activeTask.status !== 'completed' && (
                      <div style={{
                        marginTop: '10px',
                        padding: '10px',
                        backgroundColor: msg.sender === 'requester' ? 'rgba(255,255,255,0.1)' : '#ffffff',
                        borderRadius: 'var(--radius-sm)',
                        border: '1px solid var(--color-border)',
                        display: 'flex',
                        flexDirection: 'column',
                        gap: '8px'
                      }}>
                        <div style={{ fontSize: '11px', fontWeight: 600 }}>NEW COUNTER OFFER</div>
                        <div style={{ fontSize: '18px', fontWeight: 'bold', fontFamily: 'var(--font-mono)' }}>
                          ₦{new Intl.NumberFormat('en-NG').format(msg.counterAmount)}
                        </div>
                        {msg.sender === 'worker' && (
                          <button 
                            onClick={() => onAcceptCounterOffer(activeTask.id, msg.counterAmount)}
                            className="primary-button"
                            style={{ 
                              padding: '6px 12px', 
                              fontSize: '11px', 
                              backgroundColor: 'var(--color-primary)' 
                            }}
                          >
                            Accept & Fund Escrow
                          </button>
                        )}
                      </div>
                    )}
                  </div>
                  <span style={{ fontSize: '9px', color: 'var(--color-text-muted)', marginTop: '4px', fontFamily: 'var(--font-mono)' }}>
                    {msg.sender === 'requester' ? 'YOU (REQUESTER)' : 'WORKER'}
                  </span>
                </div>
              ))
            )}
          </div>

          {/* Message Input Box */}
          <form 
            onSubmit={handleSendChat}
            style={{
              padding: '12px 20px',
              borderTop: '1px solid var(--color-border)',
              display: 'flex',
              gap: '12px',
              alignItems: 'center'
            }}
          >
            <input 
              type="text" 
              placeholder="Send message to bidding worker..." 
              value={inputText}
              disabled={!activeTask || activeTask.status === 'completed'}
              onChange={(e) => setInputText(e.target.value)}
              style={{
                flex: 1,
                padding: '10px 16px',
                borderRadius: 'var(--radius-full)',
                border: '1px solid var(--color-border)',
                outline: 'none',
                fontSize: '13px',
                fontFamily: 'var(--font-body)'
              }}
            />
            <button 
              type="submit"
              disabled={!activeTask || activeTask.status === 'completed'}
              className="secondary-button"
              style={{ padding: '10px 16px' }}
            >
              <Send size={14} /> Send
            </button>
          </form>
        </div>
      </div>

      {/* RIGHT COLUMN: Active Worker Inspector & Escrow Release */}
      <div style={{
        borderLeft: '1px solid var(--color-border)',
        padding: '20px',
        display: 'flex',
        flexDirection: 'column',
        gap: '20px',
        backgroundColor: '#ffffff',
        overflowY: 'auto'
      }}>
        {/* activeTask Info card */}
        {activeTask ? (
          <>
            <div>
              <h3 style={{ fontSize: '16px', color: 'var(--color-secondary)', marginBottom: '8px' }}>Current Task</h3>
              <div style={{
                padding: '16px',
                borderRadius: 'var(--radius-md)',
                backgroundColor: 'var(--color-bg)',
                border: '1px solid var(--color-border)'
              }}>
                <h4 style={{ fontSize: '14px', fontWeight: 700, marginBottom: '6px' }}>{activeTask.title}</h4>
                <p style={{ fontSize: '12px', color: 'var(--color-text-secondary)', marginBottom: '12px' }}>
                  {activeTask.description}
                </p>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span className="mono-badge">{activeTask.category}</span>
                  <SpaceMonoPrice amount={activeTask.budget} />
                </div>
              </div>
            </div>

            {/* Escrow Release Card */}
            {activeTask.status === 'in_progress' && (
              <div style={{
                padding: '20px',
                borderRadius: 'var(--radius-lg)',
                backgroundColor: 'rgba(163,230,53,0.06)',
                border: '1px solid rgba(163,230,53,0.3)',
                display: 'flex',
                flexDirection: 'column',
                gap: '12px'
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: '#65a30d', fontWeight: 700, fontSize: '13px' }}>
                  <Shield size={16} /> Fund Escrow Active
                </div>
                <p style={{ fontSize: '11px', color: 'var(--color-text-secondary)', lineHeight: '1.4' }}>
                  Funds are secured. The worker is navigating Third Mainland grid. Release only upon completion.
                </p>
                <button 
                  onClick={() => onReleaseEscrow(activeTask.id)}
                  className="primary-button"
                  style={{ width: '100%', backgroundColor: '#65a30d' }}
                >
                  <CheckCircle2 size={16} /> Release Escrow Pay
                </button>
              </div>
            )}

            {/* Completion Star Rating Feedback Panel */}
            {activeTask.status === 'completed' && !activeTask.rated && (
              <div style={{
                padding: '20px',
                borderRadius: 'var(--radius-lg)',
                backgroundColor: 'rgba(0,100,150,0.06)',
                border: '1px solid rgba(0,100,150,0.3)',
                display: 'flex',
                flexDirection: 'column',
                gap: '12px',
                textAlign: 'center'
              }}>
                <h4 style={{ fontSize: '14px', color: 'var(--color-tertiary)', fontWeight: 700 }}>Rate Worker Service</h4>
                <div style={{ display: 'flex', gap: '8px', justifyContent: 'center' }}>
                  {[1,2,3,4,5].map((star) => (
                    <Star 
                      key={star} 
                      size={24} 
                      onClick={() => onRateWorker(activeTask.id, star)}
                      style={{ cursor: 'pointer', fill: 'none', stroke: 'var(--color-primary)' }} 
                    />
                  ))}
                </div>
                <p style={{ fontSize: '11px', color: 'var(--color-text-secondary)' }}>
                  Submit star rating feedback to help maintain Lagos professional network!
                </p>
              </div>
            )}

            {activeTask.status === 'completed' && activeTask.rated && (
              <div style={{
                padding: '16px',
                borderRadius: 'var(--radius-md)',
                backgroundColor: 'var(--color-bg)',
                border: '1px solid var(--color-border)',
                textAlign: 'center',
                color: '#65a30d',
                fontWeight: 600,
                fontSize: '12px'
              }}>
                <CheckCircle2 size={16} style={{ display: 'inline', marginRight: '6px' }} />
                TASK FULLY COMPLETED & RATED!
              </div>
            )}

            {/* Selected Worker Info Panel */}
            <div>
              <h3 style={{ fontSize: '16px', color: 'var(--color-secondary)', marginBottom: '8px' }}>Matched Professional</h3>
              <div style={{
                padding: '16px',
                borderRadius: 'var(--radius-md)',
                border: '1px solid var(--color-border)',
                display: 'flex',
                flexDirection: 'column',
                gap: '12px'
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <div style={{
                    width: '40px',
                    height: '40px',
                    borderRadius: '50%',
                    backgroundColor: 'var(--color-secondary-container)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontWeight: 'bold',
                    fontSize: '16px',
                    color: 'var(--color-secondary)'
                  }}>
                    SM
                  </div>
                  <div>
                    <h4 style={{ fontSize: '14px', fontWeight: 700 }}>Samuel Nwakaeze</h4>
                    <span className="electric-badge" style={{ padding: '1px 8px', fontSize: '10px' }}>
                      <UserCheck size={10} /> VERIFIED
                    </span>
                  </div>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px', borderTop: '1px solid var(--color-border)', paddingTop: '10px', fontSize: '11px' }}>
                  <div>
                    <span style={{ color: 'var(--color-text-muted)' }}>Success Rate</span>
                    <div style={{ fontWeight: 'bold', color: 'var(--color-secondary)' }}>99.2%</div>
                  </div>
                  <div>
                    <span style={{ color: 'var(--color-text-muted)' }}>Average Rating</span>
                    <div style={{ fontWeight: 'bold', color: 'var(--color-primary)' }}>4.92 ★</div>
                  </div>
                </div>

                <div style={{ fontSize: '11px', color: 'var(--color-text-secondary)', fontStyle: 'italic', borderTop: '1px dashed var(--color-border)', paddingTop: '8px' }}>
                  "Highly skilled generator engineer. Reached Lekki within 15 minutes of broadcasting."
                </div>
              </div>
            </div>
          </>
        ) : (
          <div style={{ margin: 'auto', textAlign: 'center', color: 'var(--color-text-muted)', fontSize: '13px' }}>
            No task selected. Select one on the left to see active controls.
          </div>
        )}
      </div>
    </div>
  );
}
