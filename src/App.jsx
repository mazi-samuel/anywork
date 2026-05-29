import React, { useState, useEffect } from 'react';
import { Monitor, Smartphone, Sparkles, ArrowRight, ShieldCheck, Heart } from 'lucide-react';
import LandingPage from './components/desktop/LandingPage';
import RequesterDashboard from './components/desktop/RequesterDashboard';
import PostTaskFlow from './components/desktop/PostTaskFlow';
import MobileSimulator from './components/mobile/MobileSimulator';

export default function App() {
  // Navigation state
  const [activeMode, setActiveMode] = useState('desktop'); // desktop, mobile
  const [desktopSubView, setDesktopSubView] = useState('landing'); // landing, dashboard
  const [showPostFlow, setShowPostFlow] = useState(false);

  // Wallets & Balances state
  const [walletBalance, setWalletBalance] = useState(75000); // Requester Stash
  const [escrowBalance, setEscrowBalance] = useState(0);     // Locked funds
  const [workerWalletBalance, setWorkerWalletBalance] = useState(15000); // Worker earnings

  // Gigs Database State
  const [tasks, setTasks] = useState([
    {
      id: 'task-102',
      category: 'Same-day Courier Dispatch',
      title: 'Urgent document pick-up from Lagos Island to Lekki Phase 1',
      description: 'Need a fast dispatch rider. Deliver immediately. Document is sealed and ready for pick-up. Road conditions are normal.',
      budget: 4500,
      location: 'Broad Street, Lagos',
      status: 'broadcasting',
      rated: false,
      workerRated: false
    }
  ]);
  const [activeTaskId, setActiveTaskId] = useState('task-102');

  // Map Workers Database State
  const [workers, setWorkers] = useState([
    { id: 'w-1', name: 'Samuel Nwakaeze', x: 220, y: 320, online: true, service: 'generator' },
    { id: 'w-2', name: 'Precious Anozie', x: 480, y: 190, online: true, service: 'electrical' },
    { id: 'w-3', name: 'Chisom Iwuoma', x: 580, y: 410, online: false, service: 'cleaning' },
    { id: 'w-4', name: 'Tobiloba Olaore', x: 380, y: 120, online: true, service: 'plumbing' }
  ]);

  // Live Chat Stream state
  const [chatMessages, setChatMessages] = useState([
    {
      taskId: 'task-102',
      sender: 'worker',
      text: "Hi client! I'm nearby Carter bridge and can pick this up in 5 minutes.",
      isCounterOffer: false
    },
    {
      taskId: 'task-102',
      sender: 'worker',
      text: "Can we do ₦6,000 instead? Third Mainland bridge traffic is starting to build up.",
      isCounterOffer: true,
      counterAmount: 6000
    }
  ]);

  // Global derived state
  const activeTask = tasks.find(t => t.id === activeTaskId);

  // Sync scroll lock or notifier alerts
  useEffect(() => {
    // When a task is actively broadcasting, show status notifications
  }, [tasks]);

  // 1. Post a new Task (Desktop)
  const handlePostTask = (taskData) => {
    const newId = `task-${Math.floor(100 + Math.random() * 900)}`;
    const newTask = {
      id: newId,
      ...taskData,
      status: 'broadcasting',
      rated: false,
      workerRated: false
    };

    // Auto-adjust stash balance and lock escrow
    if (walletBalance >= taskData.budget) {
      setWalletBalance(prev => prev - taskData.budget);
      setEscrowBalance(prev => prev + taskData.budget);
    } else {
      // Add necessary funds automatically to stash first
      const difference = taskData.budget - walletBalance;
      setWalletBalance(0);
      setEscrowBalance(prev => prev + taskData.budget);
    }

    setTasks(prev => [newTask, ...prev]);
    setActiveTaskId(newId);
    setDesktopSubView('dashboard');
  };

  // 2. Adjust Stash / Wallet Funds (Desktop)
  const handleAddFunds = (amount) => {
    setWalletBalance(prev => prev + amount);
  };

  // 3. Worker Accept Task (Mobile)
  const handleWorkerAcceptTask = (taskId) => {
    setTasks(prev => prev.map(t => {
      if (t.id === taskId) {
        return { ...t, status: 'in_progress' };
      }
      return t;
    }));
  };

  // 4. Worker Submit Counter Offer Bid (Mobile)
  const handleWorkerSubmitCounterOffer = (taskId, amount) => {
    const newMsg = {
      taskId,
      sender: 'worker',
      text: `Submitted counter-offer for ₦${new Intl.NumberFormat('en-NG').format(amount)}`,
      isCounterOffer: true,
      counterAmount: amount
    };
    setChatMessages(prev => [...prev, newMsg]);
  };

  // 5. Requester Accept Counter Offer (Desktop)
  const handleAcceptCounterOffer = (taskId, amount) => {
    setTasks(prev => prev.map(t => {
      if (t.id === taskId) {
        // Adjust Escrow locked balance differences
        const diff = amount - t.budget;
        if (walletBalance >= diff) {
          setWalletBalance(p => p - diff);
          setEscrowBalance(e => e + diff);
        } else {
          setEscrowBalance(e => e + diff);
        }
        return { ...t, budget: amount, status: 'in_progress' };
      }
      return t;
    }));

    // Post system message inside Chat
    const systemMsg = {
      taskId,
      sender: 'requester',
      text: `Broadcaster accepted counter-offer. ₦${new Intl.NumberFormat('en-NG').format(amount)} is locked in Escrow Stash. Job is now in progress!`,
      isCounterOffer: false
    };
    setChatMessages(prev => [...prev, systemMsg]);
  };

  // 6. Send Normal Chat Message (Both Desktop/Mobile)
  const handleSendChatMessage = (taskId, text, sender) => {
    const newMsg = {
      taskId,
      sender,
      text,
      isCounterOffer: false
    };
    setChatMessages(prev => [...prev, newMsg]);
  };

  // 7. Worker Complete Task (Mobile)
  const handleWorkerCompleteTask = (taskId) => {
    setTasks(prev => prev.map(t => {
      if (t.id === taskId) {
        return { ...t, status: 'completed' };
      }
      return t;
    }));

    const systemMsg = {
      taskId,
      sender: 'worker',
      text: "Worker has completed all checklist items! Awaiting escrow payout release.",
      isCounterOffer: false
    };
    setChatMessages(prev => [...prev, systemMsg]);
  };

  // 8. Requester Release Escrow payout (Desktop)
  const handleReleaseEscrow = (taskId) => {
    const taskObj = tasks.find(t => t.id === taskId);
    if (!taskObj) return;

    // Shift funds from Escrow locked balance to Worker Wallet earnings
    setEscrowBalance(prev => Math.max(0, prev - taskObj.budget));
    setWorkerWalletBalance(prev => prev + taskObj.budget);

    setTasks(prev => prev.map(t => {
      if (t.id === taskId) {
        return { ...t, status: 'completed', rated: false }; // unlock requester rating
      }
      return t;
    }));

    const systemMsg = {
      taskId,
      sender: 'requester',
      text: `Escrow payout released successfully! ₦${new Intl.NumberFormat('en-NG').format(taskObj.budget)} is added to your earnings wallet.`,
      isCounterOffer: false
    };
    setChatMessages(prev => [...prev, systemMsg]);
  };

  // 9. Rate Task Broadcaster / Worker (Both sides)
  const handleRateTask = (taskId, rating, role = 'requester') => {
    setTasks(prev => prev.map(t => {
      if (t.id === taskId) {
        if (role === 'requester') {
          return { ...t, rated: true };
        } else {
          return { ...t, workerRated: true };
        }
      }
      return t;
    }));
  };

  // 10. Worker bank cash-out transfer payout
  const handleWorkerPayout = () => {
    setWorkerWalletBalance(0);
  };

  return (
    <div className="app-shell">
      {/* Global Device Switcher Header */}
      <header className="global-header">
        <div className="brand-title">
          <span>⚡</span> AnyWork <span style={{ fontSize: '11px', color: 'rgba(255,255,255,0.6)', fontFamily: 'var(--font-mono)', border: '1px solid rgba(255,255,255,0.2)', padding: '2px 8px', borderRadius: '4px', marginLeft: '6px' }}>PROTOTYPE</span>
        </div>

        {/* Floating Device Navigation Tabs */}
        <div className="view-selector-tabs">
          <button 
            className={`selector-tab-btn ${activeMode === 'desktop' ? 'active' : ''}`}
            onClick={() => setActiveMode('desktop')}
          >
            <Monitor size={14} /> Desktop Portal
          </button>
          <button 
            className={`selector-tab-btn ${activeMode === 'mobile' ? 'active' : ''}`}
            onClick={() => setActiveMode('mobile')}
          >
            <Smartphone size={14} /> Mobile Simulator
          </button>
        </div>

        {/* Sync Status Badge */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '11px', fontFamily: 'var(--font-mono)' }}>
          <span style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: '#a3e635', display: 'inline-block', boxShadow: '0 0 8px #a3e635' }} />
          REAL-TIME ENGINE ONLINE
        </div>
      </header>

      {/* VIEWPORT CONTROLLER */}
      {activeMode === 'desktop' ? (
        // DESKTOP INTERFACES
        desktopSubView === 'landing' ? (
          <LandingPage onLaunchDashboard={() => setDesktopSubView('dashboard')} />
        ) : (
          <RequesterDashboard 
            tasks={tasks}
            walletBalance={walletBalance}
            escrowBalance={escrowBalance}
            onOpenPostFlow={() => setShowPostFlow(true)}
            onSelectTask={(task) => setActiveTaskId(task.id)}
            activeTask={activeTask}
            onAddFunds={handleAddFunds}
            onReleaseEscrow={handleReleaseEscrow}
            workers={workers}
            chatMessages={chatMessages}
            onSendChatMessage={handleSendChatMessage}
            onAcceptCounterOffer={handleAcceptCounterOffer}
            onRateWorker={(id, r) => handleRateTask(id, r, 'requester')}
          />
        )
      ) : (
        // SMARTPHONE VIEWPORT SIMULATOR
        <MobileSimulator 
          tasks={tasks}
          walletBalance={walletBalance}
          escrowBalance={escrowBalance}
          workers={workers}
          chatMessages={chatMessages}
          onSendChatMessage={handleSendChatMessage}
          onAcceptCounterOffer={handleAcceptCounterOffer}
          onRateWorker={handleRateTask}
          onWorkerAcceptTask={handleWorkerAcceptTask}
          onWorkerSubmitCounterOffer={handleWorkerSubmitCounterOffer}
          onWorkerCompleteTask={handleWorkerCompleteTask}
          activeTask={activeTask}
          workerWalletBalance={workerWalletBalance}
          onWorkerPayout={handleWorkerPayout}
        />
      )}

      {/* FLOATING DIALOGS */}
      {showPostFlow && (
        <PostTaskFlow 
          onClose={() => setShowPostFlow(false)}
          onSubmitTask={handlePostTask}
          walletBalance={walletBalance}
        />
      )}
    </div>
  );
}
