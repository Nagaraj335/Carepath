import React, { useState, useEffect } from 'react';
import { Activity, Home, BarChart2, Sparkles, Heart, BookOpen, Brain, Award } from 'lucide-react';
import CheckInForm from './components/CheckInForm';
import Dashboard from './components/Dashboard';
import CareTipCard from './components/CareTipCard';
import WellnessRing from './components/WellnessRing';
import WellnessResources from './components/WellnessResources';
import AskAI from './components/AskAI';
import HealthGoals from './components/HealthGoals';
import WeeklySummary from './components/WeeklySummary';
import CriticalAlerts from './components/CriticalAlerts';

// Floating background particles (static positions for SSR-safety)
const PARTICLES = [
  { left: '8%',  top: '15%', dur: '4.2s', delay: '0s'   },
  { left: '20%', top: '72%', dur: '5.1s', delay: '0.8s' },
  { left: '35%', top: '38%', dur: '3.8s', delay: '0.3s' },
  { left: '50%', top: '85%', dur: '4.7s', delay: '1.2s' },
  { left: '63%', top: '22%', dur: '5.5s', delay: '0.5s' },
  { left: '78%', top: '60%', dur: '4.0s', delay: '1.7s' },
  { left: '90%', top: '10%', dur: '3.5s', delay: '0.2s' },
  { left: '14%', top: '50%', dur: '6.0s', delay: '2.0s' },
  { left: '87%', top: '80%', dur: '4.4s', delay: '0.9s' },
  { left: '42%', top: '5%',  dur: '5.2s', delay: '1.5s' },
];

// Confetti component
function Confetti() {
  return (
    <div className="fixed inset-0 pointer-events-none z-50 flex items-start justify-center">
      <div className="relative w-full h-full">
        {['c1','c2','c3','c4','c5','c6','c7','c8'].map(cls => (
          <div key={cls} className={`confetti-piece ${cls}`} />
        ))}
      </div>
    </div>
  );
}

// Greeting based on time
function getGreeting() {
  const h = new Date().getHours();
  if (h < 12) return 'Good morning';
  if (h < 17) return 'Good afternoon';
  return 'Good evening';
}

// Format relative time
function getRelativeTime(date) {
  const now = new Date();
  const diff = now - date;
  const hours = Math.floor(diff / 3600000);
  const days = Math.floor(diff / 86400000);

  if (hours < 24) {
    const time = date.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit', hour12: true });
    return `Today at ${time}`;
  } else if (days === 1) {
    const time = date.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit', hour12: true });
    return `Yesterday at ${time}`;
  } else if (days < 7) {
    return `${days} days ago`;
  } else {
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
  }
}

// Home hero screen
function HomeScreen({ onStartCheckin }) {
  const [streak, setStreak] = useState(0);
  const [lastCheckIn, setLastCheckIn] = useState(null);
  const [reminderTime, setReminderTime] = useState('9:00 AM');
  const [showReminderEdit, setShowReminderEdit] = useState(false);

  useEffect(() => {
    // Load streak and last check-in time
    const streakCount = parseInt(localStorage.getItem('checkin_streak') || '0');
    const lastTime = localStorage.getItem('last_checkin_time');
    const reminderSetting = localStorage.getItem('reminder_time') || '9:00 AM';
    
    setStreak(streakCount);
    if (lastTime) setLastCheckIn(new Date(lastTime));
    setReminderTime(reminderSetting);
  }, []);

  const handleReminderChange = (e) => {
    const newTime = e.target.value;
    setReminderTime(newTime);
    localStorage.setItem('reminder_time', newTime);
    setShowReminderEdit(false);
    
    // Request notification permission
    if ('Notification' in window && Notification.permission === 'granted') {
      // Schedule reminder
      scheduleReminder(newTime);
    }
  };

  const scheduleReminder = (time) => {
    // Parse time
    const [hours, minutes] = time.split(':').map((x, i) => {
      if (i === 1) return parseInt(x);
      const pm = time.includes('PM');
      const h = parseInt(x);
      return pm && h !== 12 ? h + 12 : h;
    });

    // Set reminder for tomorrow
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    tomorrow.setHours(hours, minutes, 0, 0);

    const delay = tomorrow - new Date();
    setTimeout(() => {
      if ('Notification' in window) {
        new Notification('Daily Check-in Reminder 🔔', {
          body: "It's time to log your daily check-in!",
          icon: '💚',
        });
      }
    }, delay);
  };

  return (
    <div className="space-y-6 pb-4 animate-slide-up">
      {/* Hero card */}
      <div
        className="rounded-2xl p-6 relative overflow-hidden"
        style={{
          background: 'linear-gradient(135deg, rgba(22,197,94,0.15) 0%, rgba(139,92,246,0.12) 100%)',
          border: '1px solid rgba(34,197,94,0.2)',
        }}
      >
        {/* Subtle glow orb */}
        <div
          className="absolute -top-12 -right-12 w-40 h-40 rounded-full opacity-30"
          style={{ background: 'radial-gradient(circle, #22c55e 0%, transparent 70%)' }}
        />
        <div className="relative z-10">
          <p className="text-slate-400 text-sm font-medium mb-1">{getGreeting()},</p>
          <h2 className="text-2xl font-bold text-white mb-1">Anjali 👋</h2>
          <p className="text-slate-400 text-sm leading-relaxed">
            Supporting the people who support patients.
          </p>
        </div>
      </div>

      {/* Wellness ring + daily status */}
      <div className="glass-card p-6">
        <div className="flex items-center justify-between mb-4">
          <div>
            <p className="text-xs text-slate-400 uppercase tracking-widest font-semibold">Today's Wellness</p>
            <p className="text-white font-bold text-lg mt-0.5">Overall Score</p>
          </div>
          <WellnessRing score={72} size={110} animate={true} />
        </div>
        <div
          className="p-3 rounded-xl flex items-center gap-2"
          style={{ background: 'rgba(34,197,94,0.08)', border: '1px solid rgba(34,197,94,0.15)' }}
        >
          <span className="text-green-400 text-lg">✅</span>
          <p className="text-sm text-slate-300">
            Last check-in: <span className="text-green-400 font-semibold">{lastCheckIn ? getRelativeTime(lastCheckIn) : 'No check-in yet'}</span>
          </p>
        </div>
      </div>

      {/* Quick action cards */}
      <div className="grid grid-cols-2 gap-3">
        <button
          onClick={onStartCheckin}
          className="glass-card p-5 text-left hover:border-green-500/40 transition-all duration-200 hover:-translate-y-1 group"
          style={{ border: '1px solid rgba(34,197,94,0.15)' }}
        >
          <div
            className="w-10 h-10 rounded-xl flex items-center justify-center mb-3 group-hover:scale-110 transition-transform"
            style={{ background: 'linear-gradient(135deg,#22c55e,#16a34a)' }}
          >
            <Heart size={20} className="text-white" />
          </div>
          <p className="font-bold text-white text-sm">Daily Check-in</p>
          <p className="text-xs text-slate-400 mt-1">Log today's health</p>
        </button>

        <div
          className="glass-card p-5 text-left"
          style={{ border: '1px solid rgba(139,92,246,0.15)' }}
        >
          <div
            className="w-10 h-10 rounded-xl flex items-center justify-center mb-3"
            style={{ background: 'linear-gradient(135deg,#8b5cf6,#6d28d9)' }}
          >
            <Sparkles size={20} className="text-white" />
          </div>
          <p className="font-bold text-white text-sm">Streak</p>
          <p className="text-xs text-slate-400 mt-1">
            <span className="text-purple-400 font-bold text-lg">{streak}</span> days 🔥
          </p>
          {lastCheckIn && (
            <p className="text-[10px] text-slate-500 mt-2">{getRelativeTime(lastCheckIn)}</p>
          )}
        </div>
      </div>

      {/* Reminder card */}
      <button
        onClick={() => {
          if ('Notification' in window && Notification.permission !== 'granted') {
            Notification.requestPermission();
          }
          setShowReminderEdit(!showReminderEdit);
        }}
        className="w-full rounded-2xl p-4 flex items-center gap-3 transition-all hover:scale-102 active:scale-95"
        style={{
          background: 'rgba(251,191,36,0.08)',
          border: '1px solid rgba(251,191,36,0.2)',
        }}
      >
        <span className="text-2xl">⏰</span>
        <div className="flex-1 text-left">
          <p className="text-sm font-semibold text-yellow-300">Daily reminder</p>
          <p className="text-xs text-slate-400">
            Check-in time: <span className="text-yellow-400 font-semibold">{reminderTime}</span> — tap to update
          </p>
        </div>
        <span className="text-xl">⚙️</span>
      </button>

      {/* Reminder time picker */}
      {showReminderEdit && (
        <div
          className="glass-card p-4 animate-slide-up rounded-xl"
          style={{
            background: 'rgba(251,191,36,0.12)',
            border: '1px solid rgba(251,191,36,0.3)',
          }}
        >
          <label className="block text-sm font-semibold text-yellow-300 mb-2">Set reminder time:</label>
          <input
            type="time"
            value={reminderTime.replace(/[A-Z\s]/g, '')}
            onChange={(e) => {
              const [h, m] = e.target.value.split(':');
              const hNum = parseInt(h);
              const ampm = hNum >= 12 ? 'PM' : 'AM';
              const displayH = hNum % 12 || 12;
              const newTime = `${displayH}:${m} ${ampm}`;
              handleReminderChange({ target: { value: newTime } });
            }}
            className="w-full bg-slate-700/30 border border-slate-600 rounded-lg px-3 py-2 text-white outline-none focus:border-yellow-400"
          />
          <p className="text-[10px] text-slate-400 mt-2">You'll receive a notification at this time each day</p>
        </div>
      )}
    </div>
  );
}

// ─── Main App ─────────────────────────────────────────────────────────────────
function App() {
  const [activeTab, setActiveTab]     = useState('home');
  const [phase, setPhase]             = useState('home'); // 'home' | 'checkin' | 'tips' | 'done'
  const [showConfetti, setShowConfetti] = useState(false);
  const [lastCheckinData, setLastCheckinData] = useState(null);

  const handleCheckInComplete = (data) => {
    setLastCheckinData(data);
    setShowConfetti(true);
    setPhase('tips');
    setTimeout(() => setShowConfetti(false), 1600);
  };

  const handleTipsDone = () => {
    setPhase('home');
    setActiveTab('dashboard');
  };

  const handleTabChange = (tab) => {
    setActiveTab(tab);
    if (tab === 'home') setPhase('home');
  };

  const handleStartCheckin = () => {
    setPhase('checkin');
    setActiveTab('checkin');
  };

  // What to render in main
  const renderMain = () => {
    if (activeTab === 'dashboard') return <Dashboard />;
    if (activeTab === 'resources') return <WellnessResources />;
    if (activeTab === 'askai') return <AskAI />;
    if (activeTab === 'goals') return <HealthGoals />;
    if (activeTab === 'summary') return <WeeklySummary />;

    // home / checkin tab
    if (phase === 'tips' && lastCheckinData) {
      return (
        <div className="pt-2 animate-zoom-in">
          {/* Success banner */}
          <div
            className="rounded-2xl p-4 flex items-center gap-3 mb-5"
            style={{ background: 'rgba(34,197,94,0.12)', border: '1px solid rgba(34,197,94,0.3)' }}
          >
            <span className="text-3xl">🎉</span>
            <div>
              <p className="font-bold text-green-400">Check-in logged!</p>
              <p className="text-xs text-slate-400">Here are today's personalized care tips:</p>
            </div>
          </div>
          <CareTipCard data={lastCheckinData} onDone={handleTipsDone} />
        </div>
      );
    }

    if (phase === 'checkin') {
      return (
        <div className="pt-2">
          <div className="flex items-center gap-2 mb-5">
            <button
              onClick={() => { setPhase('home'); setActiveTab('home'); }}
              className="text-slate-400 hover:text-white text-sm transition-colors"
            >
              ← Back
            </button>
          </div>
          <CheckInForm onComplete={handleCheckInComplete} />
        </div>
      );
    }

    // Default home
    return <HomeScreen onStartCheckin={handleStartCheckin} />;
  };

  return (
    <div className="min-h-screen flex flex-col relative" style={{ background: '#0a0f1e' }}>
      {/* Particles */}
      <div className="particles">
        {PARTICLES.map((p, i) => (
          <div
            key={i}
            className="particle"
            style={{
              left: p.left,
              top: p.top,
              '--dur': p.dur,
              '--delay': p.delay,
            }}
          />
        ))}
      </div>

      {/* Gradient orbs background */}
      <div
        className="fixed top-0 left-0 w-96 h-96 rounded-full pointer-events-none"
        style={{
          background: 'radial-gradient(circle, rgba(34,197,94,0.06) 0%, transparent 70%)',
          filter: 'blur(40px)',
          transform: 'translate(-30%, -30%)',
        }}
      />
      <div
        className="fixed bottom-0 right-0 w-96 h-96 rounded-full pointer-events-none"
        style={{
          background: 'radial-gradient(circle, rgba(139,92,246,0.06) 0%, transparent 70%)',
          filter: 'blur(40px)',
          transform: 'translate(30%, 30%)',
        }}
      />

      {/* Confetti */}
      {showConfetti && <Confetti />}

      {/* Header */}
      <header
        className="sticky top-0 z-20 px-5 py-4 flex items-center justify-between animate-slide-down"
        style={{
          background: 'rgba(10,15,30,0.90)',
          backdropFilter: 'blur(20px)',
          borderBottom: '1px solid rgba(255,255,255,0.08)',
          boxShadow: '0 4px 12px rgba(0,0,0,0.3)'
        }}
      >
        <div className="flex items-center gap-2.5">
          <div
            className="w-9 h-9 rounded-xl flex items-center justify-center animate-glow"
            style={{ 
              background: 'linear-gradient(135deg,#22c55e,#16a34a)', 
              boxShadow: '0 0 16px rgba(34,197,94,0.6)' 
            }}
          >
            <Activity size={18} className="text-white" />
          </div>
          <div>
            <h1 className="font-black text-base tracking-tight gradient-text">CAREPATH.AI</h1>
            <p className="text-[10px] text-slate-500 -mt-0.5 font-medium">Your care companion</p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <div
            className="px-3 py-1.5 rounded-full text-[10px] font-bold animate-pulse"
            style={{
              background: 'rgba(34,197,94,0.12)',
              border: '1px solid rgba(34,197,94,0.30)',
              color: '#4ade80',
            }}
          >
            ● LIVE
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto px-4 py-5 max-w-lg mx-auto w-full pb-28 relative z-10">
        {renderMain()}
      </main>

      {/* Bottom Navigation */}
      <nav
        className="fixed bottom-0 left-0 right-0 z-20 px-4 py-2"
        style={{
          background: 'rgba(10,15,30,0.95)',
          backdropFilter: 'blur(24px)',
          borderTop: '1px solid rgba(255,255,255,0.08)',
        }}
      >
        <div className="max-w-lg mx-auto flex items-center justify-between">

          {/* Home */}
          <button
            onClick={() => handleTabChange('home')}
            className="flex flex-col items-center gap-1 px-3 py-2 transition-all hover:scale-110 active:scale-95"
          >
            <Home
              size={22}
              style={{ color: activeTab === 'home' ? '#22c55e' : '#64748b' }}
              className="transition-all"
            />
            <span className="text-[9px] font-bold" style={{ color: activeTab === 'home' ? '#22c55e' : '#64748b' }}>
              Home
            </span>
            {activeTab === 'home' && <div className="nav-active-dot" />}
          </button>

          {/* Insights */}
          <button
            onClick={() => handleTabChange('dashboard')}
            className="flex flex-col items-center gap-1 px-3 py-2 transition-all hover:scale-110 active:scale-95"
          >
            <BarChart2
              size={22}
              style={{ color: activeTab === 'dashboard' ? '#22c55e' : '#64748b' }}
              className="transition-all"
            />
            <span className="text-[9px] font-bold" style={{ color: activeTab === 'dashboard' ? '#22c55e' : '#64748b' }}>
              Insights
            </span>
            {activeTab === 'dashboard' && <div className="nav-active-dot" />}
          </button>

          {/* Resources */}
          <button
            onClick={() => handleTabChange('resources')}
            className="flex flex-col items-center gap-1 px-3 py-2 transition-all hover:scale-110 active:scale-95"
          >
            <BookOpen
              size={22}
              style={{ color: activeTab === 'resources' ? '#22c55e' : '#64748b' }}
              className="transition-all"
            />
            <span className="text-[9px] font-bold" style={{ color: activeTab === 'resources' ? '#22c55e' : '#64748b' }}>
              Learn
            </span>
            {activeTab === 'resources' && <div className="nav-active-dot" />}
          </button>

          {/* Ask AI */}
          <button
            onClick={() => handleTabChange('askai')}
            className="flex flex-col items-center gap-1 px-3 py-2 transition-all hover:scale-110 active:scale-95"
          >
            <Brain
              size={22}
              style={{ color: activeTab === 'askai' ? '#22c55e' : '#64748b' }}
              className="transition-all"
            />
            <span className="text-[9px] font-bold" style={{ color: activeTab === 'askai' ? '#22c55e' : '#64748b' }}>
              Ask AI
            </span>
            {activeTab === 'askai' && <div className="nav-active-dot" />}
          </button>

          {/* Goals */}
          <button
            onClick={() => handleTabChange('goals')}
            className="flex flex-col items-center gap-1 px-3 py-2 transition-all hover:scale-110 active:scale-95"
          >
            <Award
              size={22}
              style={{ color: activeTab === 'goals' ? '#22c55e' : '#64748b' }}
              className="transition-all"
            />
            <span className="text-[9px] font-bold" style={{ color: activeTab === 'goals' ? '#22c55e' : '#64748b' }}>
              Goals
            </span>
            {activeTab === 'goals' && <div className="nav-active-dot" />}
          </button>

        </div>
      </nav>
    </div>
  );
}

export default App;
