import React, { useState, useEffect, useCallback } from 'react';
import { submitCheckIn } from '../utils/api';
import WellnessRing from './WellnessRing';
import { Flame, Star, Zap } from 'lucide-react';

const QUESTIONS = [
  {
    id: 'appetite',
    label: 'How was their appetite today?',
    sub: 'Did they eat their meals well?',
    options: [
      { value: 1, emoji: '😞', label: 'Refused' },
      { value: 2, emoji: '😕', label: 'Barely ate' },
      { value: 3, emoji: '😐', label: 'So-so' },
      { value: 4, emoji: '😊', label: 'Good' },
      { value: 5, emoji: '😄', label: 'Great!' },
    ],
    color: '#22c55e',
  },
  {
    id: 'sleep',
    label: 'How did they sleep last night?',
    sub: 'Quality and duration of sleep',
    options: [
      { value: 1, emoji: '😩', label: 'Awful' },
      { value: 2, emoji: '😓', label: 'Restless' },
      { value: 3, emoji: '😴', label: 'Average' },
      { value: 4, emoji: '💤', label: 'Well' },
      { value: 5, emoji: '🌙', label: 'Peaceful' },
    ],
    color: '#818cf8',
  },
  {
    id: 'pain',
    label: 'Did they seem to be in pain?',
    sub: 'Any signs of discomfort or distress?',
    options: [
      { value: 1, emoji: '✅', label: 'No pain' },
      { value: 2, emoji: '🤔', label: 'Slight' },
      { value: 3, emoji: '😟', label: 'Moderate' },
      { value: 4, emoji: '😖', label: 'Significant' },
      { value: 5, emoji: '😣', label: 'Severe' },
    ],
    color: '#f97316',
    reverse: true,
  },
  {
    id: 'mood',
    label: "How was their mood today?",
    sub: 'Overall emotional well-being',
    options: [
      { value: 1, emoji: '😢', label: 'Very sad' },
      { value: 2, emoji: '😔', label: 'Low' },
      { value: 3, emoji: '😑', label: 'Neutral' },
      { value: 4, emoji: '🙂', label: 'Happy' },
      { value: 5, emoji: '😁', label: 'Joyful!' },
    ],
    color: '#fbbf24',
  },
  {
    id: 'energy',
    label: 'What was their energy level?',
    sub: 'How active and alert were they?',
    options: [
      { value: 1, emoji: '🪫', label: 'Drained' },
      { value: 2, emoji: '😪', label: 'Low' },
      { value: 3, emoji: '😶', label: 'Okay' },
      { value: 4, emoji: '⚡', label: 'Active' },
      { value: 5, emoji: '🚀', label: 'Energetic' },
    ],
    color: '#4ade80',
  },
  {
    id: 'medication',
    label: 'Did they take their medications?',
    sub: 'Were medications taken as scheduled?',
    options: [
      { value: 0, emoji: '❌', label: 'Forgot' },
      { value: 1, emoji: '⏰', label: 'Late' },
      { value: 2, emoji: '🤔', label: 'Partial' },
      { value: 3, emoji: '✅', label: 'On time' },
      { value: 4, emoji: '🎯', label: 'Perfect' },
    ],
    color: '#6366f1',
  },
];

function calcWellnessScore(data) {
  const { appetite, sleep, pain, mood, energy } = data;
  // Pain is inverted (high pain = bad)
  const painScore = 6 - pain;
  const raw = (appetite + sleep + painScore + mood + energy) / 5;
  return Math.round(((raw - 1) / 4) * 100);
}

const CheckInForm = ({ onComplete }) => {
  const [step, setStep] = useState(0);
  const [loading, setLoading] = useState(false);
  const [animDir, setAnimDir] = useState('right');
  const [visible, setVisible] = useState(true);
  const [showCelebration, setShowCelebration] = useState(false);
  const [streak, setStreak] = useState(() => {
    const today = new Date().toDateString();
    const stored = localStorage.getItem('checkin_streak_date');
    const count = parseInt(localStorage.getItem('checkin_streak') || '0');
    return stored === today ? count : 0;
  });

  const [lastCheckInTime, setLastCheckInTime] = useState(() => {
    const time = localStorage.getItem('last_checkin_time');
    return time ? new Date(time) : null;
  });

  const [data, setData] = useState({
    appetite: 3, sleep: 3, pain: 1, mood: 3, energy: 3, medication: 3, notes: ''
  });

  const currentQ = QUESTIONS[step];
  const wellnessScore = calcWellnessScore(data);
  const progress = ((step + 1) / QUESTIONS.length) * 100;

  const handleSelect = (value) => {
    setData(prev => ({ ...prev, [currentQ.id]: value }));
  };

  const updateStreak = () => {
    const today = new Date().toDateString();
    const stored = localStorage.getItem('checkin_streak_date');
    let newStreak = streak;
    
    if (stored !== today) {
      const yesterday = new Date(Date.now() - 86400000).toDateString();
      // If last check-in was yesterday, increment streak
      if (stored === yesterday) {
        newStreak = streak + 1;
      } else {
        newStreak = 1;
      }
      localStorage.setItem('checkin_streak', newStreak);
      localStorage.setItem('checkin_streak_date', today);
      // Store timestamp of check-in
      const now = new Date();
      localStorage.setItem('last_checkin_time', now.toISOString());
      setStreak(newStreak);
      setLastCheckInTime(now);
    }
    return newStreak;
  };

  const handleNext = async () => {
    if (step < QUESTIONS.length - 1) {
      setAnimDir('right');
      setVisible(false);
      setTimeout(() => {
        setStep(s => s + 1);
        setVisible(true);
      }, 220);
    } else {
      setLoading(true);
      try {
        // Save to localStorage for alerts and summary
        localStorage.setItem('last_checkin_data', JSON.stringify(data));
        await submitCheckIn(data);
      } catch (e) {
        console.log('API offline, continuing with local data');
      }
      
      // Update streak and show celebration
      updateStreak();
      setShowCelebration(true);
      
      setTimeout(() => {
        onComplete(data);
        setLoading(false);
      }, 1200);
    }
  };

  const handleBack = () => {
    if (step === 0) return;
    setAnimDir('left');
    setVisible(false);
    setTimeout(() => {
      setStep(s => s - 1);
      setVisible(true);
    }, 220);
  };

  const isLast = step === QUESTIONS.length - 1;
  const selectedValue = data[currentQ.id];

  return (
    <div className="max-w-md mx-auto space-y-5">
      {/* Celebration Confetti */}
      {showCelebration && (
        <div className="fixed inset-0 pointer-events-none z-50 flex items-start justify-center overflow-hidden">
          {[...Array(8)].map((_, i) => (
            <div
              key={i}
              className="celebrate-float absolute"
              style={{
                left: `${40 + Math.random() * 20}%`,
                top: '50%',
                fontSize: ['🎉', '🌟', '✨', '💚', '🚀', '🔥'][Math.floor(Math.random() * 6)],
                animationDelay: `${i * 0.1}s`,
              }}
            >
              {['🎉', '🌟', '✨', '💚', '🚀', '🔥'][i % 6]}
            </div>
          ))}
        </div>
      )}

      {/* Streak & Stats */}
      <div className="glass-card p-4 flex items-center justify-between animate-slide-up">
        <div className="flex items-center gap-3">
          <div className="relative">
            <Flame size={24} className="text-orange-500" />
            {streak > 0 && (
              <div className="absolute -top-2 -right-2 w-5 h-5 bg-orange-500 rounded-full flex items-center justify-center text-white text-xs font-bold animate-pop">
                {streak}
              </div>
            )}
          </div>
          <div>
            <p className="text-xs text-slate-400 font-medium">Streak</p>
            <p className="text-sm font-bold text-white">{streak} days</p>
          </div>
        </div>
        <div className="text-right">
          <p className="text-xs text-slate-400 font-medium">Progress</p>
          <p className="text-sm font-bold" style={{ color: '#22c55e' }}>{Math.round(progress)}%</p>
        </div>
      </div>

      {/* Wellness Score Ring */}
      <div className="glass-card p-5 flex items-center gap-5 animate-slide-up stagger-1">
        <WellnessRing score={wellnessScore} size={100} animate={false} />
        <div>
          <p className="text-xs text-slate-400 uppercase tracking-widest font-semibold mb-1">Live Wellness Score</p>
          <p className="text-slate-300 text-sm leading-relaxed">
            Updates as you answer each question in real time.
          </p>
        </div>
      </div>

      {/* Question Card */}
      <div
        className="glass-card p-6 stagger-2"
        style={{
          opacity: visible ? 1 : 0,
          transform: visible
            ? 'translateX(0)'
            : animDir === 'right' ? 'translateX(-20px)' : 'translateX(20px)',
          transition: 'opacity 0.22s ease, transform 0.22s ease',
        }}
      >
        {/* Progress */}
        <div className="flex items-center justify-between mb-2">
          <span className="text-xs text-slate-400 font-medium">
            Question {step + 1} of {QUESTIONS.length}
          </span>
          <button
            onClick={handleBack}
            disabled={step === 0}
            className="text-xs text-slate-500 hover:text-slate-300 disabled:opacity-0 transition-all hover:scale-110"
          >
            ← Back
          </button>
        </div>

        <div className="progress-bar mb-6">
          <div className="progress-fill" style={{ width: `${progress}%` }} />
        </div>

        {/* Question */}
        <div className="mb-6">
          <h2 className="text-lg font-bold text-white mb-1">{currentQ.label}</h2>
          <p className="text-sm text-slate-400">{currentQ.sub}</p>
        </div>

        {/* Emoji Options */}
        <div className="grid grid-cols-5 gap-2 mb-8">
          {currentQ.options.map((opt, idx) => (
            <button
              key={opt.value}
              onClick={() => handleSelect(opt.value)}
              className={`emoji-card flex flex-col items-center py-3 px-1 transition-all stagger-${idx + 1}`}
              style={selectedValue === opt.value ? { 
                borderColor: currentQ.color,
                animation: 'none'
              } : {}}
            >
              <span className="text-2xl mb-1 block">
                {opt.emoji}
              </span>
              <span className="text-[10px] text-slate-400 font-medium leading-tight text-center">{opt.label}</span>
            </button>
          ))}
        </div>

        {/* Next Button */}
        <button
          onClick={handleNext}
          disabled={loading}
          className="btn-gradient w-full text-white font-semibold py-4 rounded-xl text-sm transition-all hover:scale-105 active:scale-95"
        >
          {loading
            ? 'Saving...'
            : isLast
            ? '✓ Complete Check-in'
            : 'Next Question →'}
        </button>
      </div>
    </div>
  );
};

export default CheckInForm;
