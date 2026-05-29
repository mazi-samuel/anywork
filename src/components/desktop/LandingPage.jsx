import React, { useState } from 'react';
import { Search, Zap, Shield, Navigation, Star, ArrowRight, CheckCircle2, ChevronRight } from 'lucide-react';
import SpaceMonoPrice from '../shared/SpaceMonoPrice';

export default function LandingPage({ onLaunchDashboard }) {
  const [searchQuery, setSearchQuery] = useState('');

  const categories = [
    { name: 'Electrical & AC', count: '142 Active', price: 8500, emoji: '⚡' },
    { name: 'Same-day Dispatch', count: '89 Active', price: 4200, emoji: '🛵' },
    { name: 'Plumbing & Gas', count: '63 Active', price: 7500, emoji: '🔧' },
    { name: 'Urgent Home Cleaning', count: '112 Active', price: 6000, emoji: '🧹' },
    { name: 'Backup Generator Service', count: '41 Active', price: 12000, emoji: '🔌' },
    { name: 'Sound/Event Setup', count: '29 Active', price: 15000, emoji: '🔊' },
  ];

  return (
    <div className="landing-container" style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', backgroundColor: '#fcf8fb' }}>
      {/* Navigation Header */}
      <nav style={{ 
        display: 'flex', 
        justifyContent: 'space-between', 
        alignItems: 'center', 
        padding: '24px 40px',
        borderBottom: '1px solid var(--color-border)',
        backgroundColor: '#ffffff'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <div style={{ 
            width: '32px', 
            height: '32px', 
            borderRadius: '50%', 
            backgroundColor: 'var(--color-primary)', 
            display: 'flex', 
            alignItems: 'center', 
            justifyContent: 'center',
            color: 'white',
            fontWeight: 'bold',
            fontFamily: 'var(--font-display)'
          }}>⚡</div>
          <span style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: '22px', color: 'var(--color-secondary)' }}>
            Any<span style={{ color: 'var(--color-primary)' }}>Work</span>
          </span>
        </div>
        <div style={{ display: 'flex', gap: '32px', fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: '15px' }}>
          <a href="#features" style={{ color: 'var(--color-text-secondary)', textDecoration: 'none' }}>Features</a>
          <a href="#categories" style={{ color: 'var(--color-text-secondary)', textDecoration: 'none' }}>Categories</a>
          <a href="#how-it-works" style={{ color: 'var(--color-text-secondary)', textDecoration: 'none' }}>Trust & Safety</a>
        </div>
        <button 
          onClick={onLaunchDashboard}
          className="primary-button"
        >
          Launch Portal <ArrowRight size={16} />
        </button>
      </nav>

      {/* Hero Section */}
      <section style={{ 
        padding: '80px 40px 100px', 
        textAlign: 'center', 
        maxWidth: '1000px', 
        margin: '0 auto',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center'
      }}>
        <div className="broadcast-badge" style={{ marginBottom: '24px' }}>
          <span className="pulse-dot" style={{ width: '8px', height: '8px' }} />
          LAGOS' REAL-TIME INSTANT TASK GIG PLATFORM
        </div>
        <h1 style={{ 
          fontSize: '54px', 
          lineHeight: '1.15', 
          letterSpacing: '-0.02em', 
          color: 'var(--color-secondary)',
          marginBottom: '24px',
          fontWeight: 700
        }}>
          Broadcast Any Urgent Task.<br/>
          Get Local Pros in <span style={{ color: 'var(--color-primary)', borderBottom: '4px solid var(--color-primary-container)' }}>60 Seconds.</span>
        </h1>
        <p style={{ 
          fontSize: '18px', 
          maxWidth: '650px', 
          color: 'var(--color-text-secondary)',
          marginBottom: '40px',
          lineHeight: '1.6'
        }}>
          The ultimate high-velocity marketplace. Instantly broadcast your home repairs, urgent dispatch, or tech errands to verified workers in Lagos. Fully secured via secure escrow stash.
        </p>

        {/* Hero Search input */}
        <div style={{
          display: 'flex',
          width: '100%',
          maxWidth: '620px',
          backgroundColor: '#ffffff',
          border: '1px solid var(--color-border)',
          borderRadius: 'var(--radius-full)',
          padding: '8px 12px 8px 24px',
          boxShadow: 'var(--shadow-md)',
          alignItems: 'center',
          gap: '12px',
          marginBottom: '56px'
        }}>
          <Search size={20} color="var(--color-text-muted)" />
          <input 
            type="text" 
            placeholder="What urgent task do you need completed today?" 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            style={{
              border: 'none',
              outline: 'none',
              width: '100%',
              fontSize: '15px',
              fontFamily: 'var(--font-body)',
              color: 'var(--color-text-primary)'
            }}
          />
          <button 
            onClick={onLaunchDashboard}
            className="primary-button" 
            style={{ flexShrink: 0 }}
          >
            Find Pros
          </button>
        </div>

        {/* Live Marketplace Statistics Banner */}
        <div style={{
          display: 'flex',
          gap: '40px',
          backgroundColor: 'var(--color-surface)',
          padding: '20px 48px',
          borderRadius: 'var(--radius-lg)',
          border: '1px solid var(--color-border)',
          fontFamily: 'var(--font-mono)'
        }}>
          <div>
            <div style={{ fontSize: '24px', fontWeight: 'bold', color: 'var(--color-secondary)' }}>4,821+</div>
            <div style={{ fontSize: '11px', color: 'var(--color-text-muted)' }}>VERIFIED TASKERS</div>
          </div>
          <div style={{ width: '1px', backgroundColor: 'var(--color-border)' }} />
          <div>
            <div style={{ fontSize: '24px', fontWeight: 'bold', color: 'var(--color-primary)' }}>₦38.4M+</div>
            <div style={{ fontSize: '11px', color: 'var(--color-text-muted)' }}>SECURED IN ESCROW</div>
          </div>
          <div style={{ width: '1px', backgroundColor: 'var(--color-border)' }} />
          <div>
            <div style={{ fontSize: '24px', fontWeight: 'bold', color: 'var(--color-tertiary)' }}>98.4%</div>
            <div style={{ fontSize: '11px', color: 'var(--color-text-muted)' }}>COMPLETION RATE</div>
          </div>
        </div>
      </section>

      {/* Modern High-contrast Feature Grid */}
      <section id="features" style={{ backgroundColor: '#ffffff', padding: '100px 40px', borderTop: '1px solid var(--color-border)' }}>
        <div style={{ maxWidth: '1140px', margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: '64px' }}>
            <h2 style={{ fontSize: '36px', color: 'var(--color-secondary)', marginBottom: '16px' }}>Built For Speed and Absolute Trust</h2>
            <p style={{ maxWidth: '600px', margin: '0 auto', color: 'var(--color-text-secondary)' }}>
              Engineered with advanced real-time matching nodes, instant micro-payment security, and map routing alerts.
            </p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '32px' }}>
            {/* Feature 1 */}
            <div className="anywork-card" style={{ padding: '32px' }}>
              <div style={{ 
                width: '48px', 
                height: '48px', 
                borderRadius: '16px', 
                backgroundColor: 'rgba(167, 59, 0, 0.1)', 
                display: 'flex', 
                alignItems: 'center', 
                justifyContent: 'center',
                color: 'var(--color-primary)',
                marginBottom: '24px'
              }}>
                <Zap size={24} />
              </div>
              <h3 style={{ fontSize: '20px', marginBottom: '12px' }}>60-Second Broadcasts</h3>
              <p style={{ fontSize: '14px', lineHeight: '1.6' }}>
                Your task triggers a high-priority push broadcast to qualified workers in a 5km radius. Bids appear in real time.
              </p>
            </div>

            {/* Feature 2 */}
            <div className="anywork-card" style={{ padding: '32px' }}>
              <div style={{ 
                width: '48px', 
                height: '48px', 
                borderRadius: '16px', 
                backgroundColor: 'rgba(80, 91, 146, 0.1)', 
                display: 'flex', 
                alignItems: 'center', 
                justifyContent: 'center',
                color: 'var(--color-secondary)',
                marginBottom: '24px'
              }}>
                <Shield size={24} />
              </div>
              <h3 style={{ fontSize: '20px', marginBottom: '12px' }}>Secure Escrow Stash</h3>
              <p style={{ fontSize: '14px', lineHeight: '1.6' }}>
                Funds are securely locked in escrow before the worker begins. Released instantly upon job verification and rating.
              </p>
            </div>

            {/* Feature 3 */}
            <div className="anywork-card" style={{ padding: '32px' }}>
              <div style={{ 
                width: '48px', 
                height: '48px', 
                borderRadius: '16px', 
                backgroundColor: 'rgba(0, 100, 150, 0.1)', 
                display: 'flex', 
                alignItems: 'center', 
                justifyContent: 'center',
                color: 'var(--color-tertiary)',
                marginBottom: '24px'
              }}>
                <Navigation size={24} />
              </div>
              <h3 style={{ fontSize: '20px', marginBottom: '12px' }}>Live Map Tracking</h3>
              <p style={{ fontSize: '14px', lineHeight: '1.6' }}>
                Track the exact route of your incoming worker with step-by-step navigation notifications. Avoid delays on bridge networks.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Categories Grid */}
      <section id="categories" style={{ padding: '100px 40px', maxWidth: '1140px', margin: '0 auto', width: '100%' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '48px' }}>
          <div>
            <h2 style={{ fontSize: '32px', color: 'var(--color-secondary)' }}>Trending Urgent Needs</h2>
            <p style={{ color: 'var(--color-text-secondary)', marginTop: '8px' }}>Instant category-matched professionals active in Lagos mainland & islands right now.</p>
          </div>
          <button 
            onClick={onLaunchDashboard}
            className="outline-button"
          >
            See All Categories <ChevronRight size={16} />
          </button>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '24px' }}>
          {categories.map((cat, index) => (
            <div 
              key={index}
              onClick={onLaunchDashboard}
              className="anywork-card" 
              style={{ 
                display: 'flex', 
                justifyContent: 'space-between', 
                alignItems: 'center',
                cursor: 'pointer',
                padding: '24px'
              }}
            >
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
                  <span style={{ fontSize: '20px' }}>{cat.emoji}</span>
                  <h4 style={{ fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: '16px', color: 'var(--color-secondary)' }}>{cat.name}</h4>
                </div>
                <span className="electric-badge">{cat.count}</span>
              </div>
              <div style={{ textAlign: 'right' }}>
                <span style={{ fontSize: '10px', display: 'block', color: 'var(--color-text-muted)', fontFamily: 'var(--font-mono)' }}>MIN RATE</span>
                <SpaceMonoPrice amount={cat.price} />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Footer Section */}
      <section style={{ 
        backgroundColor: 'var(--color-secondary)', 
        color: '#ffffff',
        padding: '80px 40px',
        textAlign: 'center',
        borderTop: '1px solid var(--color-border)',
        marginTop: 'auto'
      }}>
        <div style={{ maxWidth: '800px', margin: '0 auto' }}>
          <h2 style={{ fontSize: '36px', color: '#ffffff', marginBottom: '24px' }}>Ready to Get Things Done?</h2>
          <p style={{ color: 'rgba(255,255,255,0.8)', marginBottom: '40px', fontSize: '16px' }}>
            Open the requester panel or run the mobile worker app simulator. Toggle devices at the top of the screen to test both perspectives in real time!
          </p>
          <div style={{ display: 'flex', gap: '20px', justifyContent: 'center' }}>
            <button 
              onClick={onLaunchDashboard}
              className="primary-button" 
              style={{ padding: '16px 36px', fontSize: '16px' }}
            >
              Open Requester Portal
            </button>
            <button 
              onClick={onLaunchDashboard}
              className="outline-button" 
              style={{ borderColor: '#ffffff', color: '#ffffff', padding: '16px 36px', fontSize: '16px' }}
            >
              Simulate Mobile App
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
