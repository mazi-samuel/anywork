import React, { useState, useEffect } from 'react';
import { Wifi, Battery, Signal, Home, Wallet, Settings, Bell } from 'lucide-react';
import MobileSplash from './MobileSplash';
import MobileWorkerAlert from './MobileWorkerAlert';
import MobileIncomingAlert from './MobileIncomingAlert';
import MobileNegotiation from './MobileNegotiation';
import MobileNavigationDetails from './MobileNavigationDetails';
import MobileWallet from './MobileWallet';
import MobileSettings from './MobileSettings';
import MobileFeedback from './MobileFeedback';

export default function MobileSimulator({
  tasks,
  walletBalance,
  escrowBalance,
  workers,
  chatMessages,
  onSendChatMessage,
  onAcceptCounterOffer,
  onRateWorker,
  onWorkerAcceptTask,
  onWorkerSubmitCounterOffer,
  onWorkerCompleteTask,
  activeTask,
  workerWalletBalance,
  onWorkerPayout
}) {
  const [currentScreen, setCurrentScreen] = useState('splash'); // splash, home, alert, chat, nav, wallet, settings, feedback
  const [currentTime, setCurrentTime] = useState('12:30');
  const [onboardingData, setOnboardingData] = useState(null);

  // Update clock every minute
  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      let hrs = now.getHours();
      let mins = now.getMinutes();
      hrs = hrs < 10 ? '0' + hrs : hrs;
      mins = mins < 10 ? '0' + mins : mins;
      setCurrentTime(`${hrs}:${mins}`);
    };
    updateTime();
    const interval = setInterval(updateTime, 60000);
    return () => clearInterval(interval);
  }, []);

  const handleOnboardingComplete = (data) => {
    setOnboardingData(data);
    setCurrentScreen('home');
  };

  // Detect when activeTask status switches to trigger appropriate screen
  useEffect(() => {
    if (!activeTask) return;

    if (activeTask.status === 'broadcasting' && currentScreen !== 'alert' && currentScreen !== 'chat') {
      setCurrentScreen('alert');
    } else if (activeTask.status === 'in_progress' && currentScreen !== 'nav') {
      setCurrentScreen('nav');
    } else if (activeTask.status === 'completed' && !activeTask.workerRated && currentScreen !== 'feedback') {
      setCurrentScreen('feedback');
    }
  }, [activeTask?.status]);

  return (
    <div className="mobile-simulator-container">
      {/* Smartphone Outer Obsidian Frame */}
      <div className="smartphone-frame">
        {/* Mock Physical Buttons */}
        <div style={{ position: 'absolute', left: '-3px', top: '120px', width: '3px', height: '40px', backgroundColor: '#33333e', borderRadius: '4px 0 0 4px' }} />
        <div style={{ position: 'absolute', left: '-3px', top: '170px', width: '3px', height: '60px', backgroundColor: '#33333e', borderRadius: '4px 0 0 4px' }} />
        <div style={{ position: 'absolute', left: '-3px', top: '240px', width: '3px', height: '60px', backgroundColor: '#33333e', borderRadius: '4px 0 0 4px' }} />
        <div style={{ position: 'absolute', right: '-3px', top: '180px', width: '3px', height: '80px', backgroundColor: '#33333e', borderRadius: '0 4px 4px 0' }} />

        {/* Smartphone Screen Glass */}
        <div className="smartphone-screen">
          
          {/* Top Notch Container */}
          <div className="smartphone-notch">
            <div style={{ width: '40px', height: '4px', backgroundColor: '#1a1a24', borderRadius: '2px', marginBottom: '4px' }} />
            <div className="notch-camera" />
          </div>

          {/* iOS-Style Top Status Bar */}
          <div className="smartphone-status-bar">
            <span>{currentTime}</span>
            <div className="status-bar-right">
              <Signal size={12} strokeWidth={2.5} />
              <span style={{ fontSize: '9px', fontWeight: 'bold' }}>LTE</span>
              <Wifi size={12} strokeWidth={2.5} />
              <Battery size={14} strokeWidth={2.5} />
            </div>
          </div>

          {/* ACTIVE SIMULATED SCREEN VIEWPORT */}
          <div style={{ flex: 1, overflow: 'hidden', display: 'flex', flexDirection: 'column', position: 'relative' }}>
            
            {currentScreen === 'splash' && (
              <MobileSplash onComplete={handleOnboardingComplete} />
            )}

            {currentScreen === 'home' && (
              <MobileWorkerAlert 
                tasks={tasks}
                onSelectTask={(task) => {
                  if (task.status === 'broadcasting') {
                    setCurrentScreen('alert');
                  } else if (task.status === 'in_progress') {
                    setCurrentScreen('nav');
                  }
                }}
              />
            )}

            {currentScreen === 'alert' && activeTask && (
              <MobileIncomingAlert 
                task={activeTask}
                onDecline={() => setCurrentScreen('home')}
                onAccept={() => {
                  onWorkerAcceptTask(activeTask.id);
                  setCurrentScreen('nav');
                }}
                onOpenNegotiate={() => setCurrentScreen('chat')}
              />
            )}

            {currentScreen === 'chat' && activeTask && (
              <MobileNegotiation 
                task={activeTask}
                chatMessages={chatMessages}
                onSendMessage={(text) => onSendChatMessage(activeTask.id, text, 'worker')}
                onBack={() => setCurrentScreen('alert')}
                onAcceptOffer={onWorkerAcceptTask}
                onSubmitCounter={(amount) => {
                  onWorkerSubmitCounterOffer(activeTask.id, amount);
                }}
              />
            )}

            {currentScreen === 'nav' && activeTask && (
              <MobileNavigationDetails 
                task={activeTask}
                onCompleteTask={() => {
                  onWorkerCompleteTask(activeTask.id);
                  setCurrentScreen('feedback');
                }}
              />
            )}

            {currentScreen === 'feedback' && activeTask && (
              <MobileFeedback 
                task={activeTask}
                onCompleteFeedback={(rating) => {
                  onRateWorker(activeTask.id, rating, 'worker');
                  setCurrentScreen('wallet');
                }}
              />
            )}

            {currentScreen === 'wallet' && (
              <MobileWallet 
                balance={workerWalletBalance}
                onPayout={onWorkerPayout}
              />
            )}

            {currentScreen === 'settings' && (
              <MobileSettings 
                radius={8}
                categories={['electrical', 'generator']}
              />
            )}

          </div>

          {/* Bottom Simulated iOS Home Bar & Tab Navigation */}
          {currentScreen !== 'splash' && (
            <div style={{
              backgroundColor: '#ffffff',
              borderTop: '1px solid var(--color-border)',
              padding: '8px 16px 20px',
              display: 'grid',
              gridTemplateColumns: 'repeat(3, 1fr)',
              textAlign: 'center',
              userSelect: 'none',
              zIndex: 999
            }}>
              <div 
                onClick={() => setCurrentScreen('home')}
                style={{
                  cursor: 'pointer',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  gap: '4px',
                  color: currentScreen === 'home' || currentScreen === 'alert' || currentScreen === 'chat' || currentScreen === 'nav' ? 'var(--color-primary)' : 'var(--color-text-muted)',
                  fontSize: '10px',
                  fontWeight: 600
                }}
              >
                <Home size={18} />
                <span>Radar Gigs</span>
              </div>

              <div 
                onClick={() => setCurrentScreen('wallet')}
                style={{
                  cursor: 'pointer',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  gap: '4px',
                  color: currentScreen === 'wallet' ? 'var(--color-primary)' : 'var(--color-text-muted)',
                  fontSize: '10px',
                  fontWeight: 600
                }}
              >
                <Wallet size={18} />
                <span>Wallet</span>
              </div>

              <div 
                onClick={() => setCurrentScreen('settings')}
                style={{
                  cursor: 'pointer',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  gap: '4px',
                  color: currentScreen === 'settings' ? 'var(--color-primary)' : 'var(--color-text-muted)',
                  fontSize: '10px',
                  fontWeight: 600
                }}
              >
                <Settings size={18} />
                <span>Settings</span>
              </div>
            </div>
          )}

          {/* Physical Bottom iOS Swipe Home Bar Overlay */}
          <div className="home-indicator" />
        </div>
      </div>
    </div>
  );
}
