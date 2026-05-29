import React, { useState } from 'react';
import { Wallet, ArrowUpRight, TrendingUp, CheckCircle2, ChevronRight } from 'lucide-react';
import SpaceMonoPrice from '../shared/SpaceMonoPrice';

export default function MobileWallet({ balance, onPayout }) {
  const [cashoutProgress, setCashoutProgress] = useState(false);
  const [success, setSuccess] = useState(false);

  const transactions = [
    { id: 'tx-821', title: 'Generator service completed', amount: 15000, date: 'May 28', status: 'payout_completed' },
    { id: 'tx-714', title: 'AC repair counter-bid', amount: 11000, date: 'May 26', status: 'payout_completed' },
    { id: 'tx-482', title: 'Home dispatch delivery', amount: 4500, date: 'May 22', status: 'payout_completed' },
  ];

  const handlePayout = () => {
    if (balance <= 0) return;
    setCashoutProgress(true);
    setTimeout(() => {
      onPayout();
      setCashoutProgress(false);
      setSuccess(true);
      setTimeout(() => setSuccess(false), 3000);
    }, 1500);
  };

  return (
    <div style={{
      flex: 1,
      display: 'flex',
      flexDirection: 'column',
      height: '100%',
      backgroundColor: 'var(--color-bg)',
      overflowY: 'auto'
    }}>
      {/* Header */}
      <div style={{
        padding: '16px 20px',
        backgroundColor: '#ffffff',
        borderBottom: '1px solid var(--color-border)',
        display: 'flex',
        alignItems: 'center',
        gap: '8px'
      }}>
        <Wallet size={18} color="var(--color-secondary)" />
        <h2 style={{ fontSize: '18px', color: 'var(--color-secondary)' }}>Worker Wallet</h2>
      </div>

      {/* Main Balance Card */}
      <div style={{ padding: '20px' }}>
        <div style={{
          backgroundColor: 'var(--color-secondary)',
          color: '#ffffff',
          borderRadius: '24px',
          padding: '24px',
          boxShadow: 'var(--shadow-md)',
          position: 'relative',
          overflow: 'hidden'
        }}>
          {/* Decorative Background grid */}
          <div style={{
            position: 'absolute',
            right: '-10px',
            bottom: '-10px',
            width: '120px',
            height: '120px',
            borderRadius: '50%',
            backgroundColor: 'rgba(255,255,255,0.05)'
          }} />

          <span style={{ fontSize: '11px', fontFamily: 'var(--font-mono)', opacity: 0.8, display: 'block', marginBottom: '8px' }}>
            AVAILABLE PAYOUT BALANCE
          </span>
          <div style={{ fontSize: '32px', fontWeight: 'bold', fontFamily: 'var(--font-mono)', marginBottom: '24px' }}>
            ₦{new Intl.NumberFormat('en-NG').format(balance)}
          </div>

          {/* Cash out Button */}
          <button 
            onClick={handlePayout}
            disabled={balance <= 0 || cashoutProgress}
            className="primary-button"
            style={{ 
              width: '100%', 
              backgroundColor: 'var(--color-primary-container)', 
              borderRadius: 'var(--radius-md)',
              padding: '12px'
            }}
          >
            {cashoutProgress ? 'Processing Bank Payout...' : 'Instant Bank Cash-out'}
          </button>
        </div>

        {/* Success toast alerts */}
        {success && (
          <div style={{
            marginTop: '16px',
            padding: '12px 16px',
            backgroundColor: 'rgba(163,230,53,0.08)',
            border: '1px solid rgba(163,230,53,0.3)',
            borderRadius: 'var(--radius-md)',
            color: '#65a30d',
            fontSize: '12px',
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            animation: 'fadeIn 0.2s'
          }}>
            <CheckCircle2 size={16} />
            <span>Payout dispatched successfully to Access Bank account!</span>
          </div>
        )}

        {/* Dynamic statistics overview */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: '12px',
          marginTop: '20px'
        }}>
          <div style={{
            backgroundColor: '#ffffff',
            border: '1px solid var(--color-border)',
            borderRadius: '16px',
            padding: '16px'
          }}>
            <span style={{ fontSize: '10px', color: 'var(--color-text-muted)', display: 'block' }}>DAILY STATS</span>
            <div style={{ display: 'flex', alignItems: 'center', gap: '4px', marginTop: '4px' }}>
              <TrendingUp size={14} color="#65a30d" />
              <SpaceMonoPrice amount={15000} style={{ color: 'var(--color-secondary)' }} />
            </div>
          </div>

          <div style={{
            backgroundColor: '#ffffff',
            border: '1px solid var(--color-border)',
            borderRadius: '16px',
            padding: '16px'
          }}>
            <span style={{ fontSize: '10px', color: 'var(--color-text-muted)', display: 'block' }}>COMPLETED GIGS</span>
            <div style={{ fontWeight: 'bold', fontSize: '16px', color: 'var(--color-secondary)', marginTop: '4px' }}>
              8 Gigs Done
            </div>
          </div>
        </div>

        {/* Transactions Feed */}
        <div style={{ marginTop: '24px' }}>
          <h3 style={{ fontSize: '13px', fontWeight: 700, color: 'var(--color-text-secondary)', marginBottom: '12px' }}>
            TRANSACTION LOGS
          </h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            {transactions.map((tx) => (
              <div 
                key={tx.id}
                style={{
                  padding: '12px 16px',
                  borderRadius: 'var(--radius-md)',
                  backgroundColor: '#ffffff',
                  border: '1px solid var(--color-border)',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center'
                }}
              >
                <div>
                  <h4 style={{ fontSize: '12px', fontWeight: 600, color: 'var(--color-secondary)', marginBottom: '2px' }}>
                    {tx.title}
                  </h4>
                  <span style={{ fontSize: '10px', color: 'var(--color-text-muted)', fontFamily: 'var(--font-mono)' }}>
                    {tx.date} • #{tx.id}
                  </span>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <SpaceMonoPrice amount={tx.amount} style={{ color: '#65a30d' }} />
                  <span style={{ fontSize: '9px', color: '#65a30d', display: 'block', fontWeight: 700 }}>SUCCESS</span>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}
