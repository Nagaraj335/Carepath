import React, { useState, useEffect } from 'react';
import { Sparkles, ChevronRight } from 'lucide-react';

const CARE_TIPS = {
  sleep: {
    low: [
      { icon: '🌙', tip: 'Try dimming all lights 1 hour before bedtime.' },
      { icon: '🎵', tip: 'Soft, calming music or white noise can improve sleep quality.' },
      { icon: '🍵', tip: 'Warm herbal tea (chamomile) 30 min before bed often helps.' },
    ],
    high: [
      { icon: '✨', tip: 'Great sleep reported! Keep the routine consistent.' },
    ],
  },
  appetite: {
    low: [
      { icon: '🥣', tip: 'Small, frequent meals every 2–3 hours can be easier to manage.' },
      { icon: '🍋', tip: 'Adding lemon or mild herbs can make food more appealing.' },
      { icon: '💊', tip: 'Mention persistent low appetite to the doctor at next visit.' },
    ],
    high: [
      { icon: '🥗', tip: 'Great appetite! Try adding colorful fruits for extra vitamins.' },
    ],
  },
  pain: {
    high: [
      { icon: '🧊', tip: 'Cold compress for 15 min can ease localized discomfort.' },
      { icon: '🛁', tip: 'A warm bath with Epsom salts may relieve muscle soreness.' },
      { icon: '📞', tip: 'If pain is persistent or worsening, consult your care team.' },
    ],
    low: [
      { icon: '🎉', tip: 'No pain today — that\'s wonderful! Note what went well.' },
    ],
  },
  mood: {
    low: [
      { icon: '🌸', tip: 'Gentle outdoor time, even 10 minutes, can lift spirits.' },
      { icon: '📸', tip: 'Sharing old, happy photos together often sparks joy.' },
      { icon: '🤝', tip: 'Your presence matters most — just sitting together helps.' },
    ],
    high: [
      { icon: '😊', tip: 'Great mood! Consider documenting what made today special.' },
    ],
  },
  energy: {
    low: [
      { icon: '💧', tip: 'Dehydration can cause fatigue — encourage small sips often.' },
      { icon: '🌞', tip: 'Short exposure to morning sunlight boosts energy naturally.' },
      { icon: '🪑', tip: 'Brief, gentle seated stretches can improve circulation.' },
    ],
    high: [
      { icon: '⚡', tip: 'High energy today! Light activity like a walk can be wonderful.' },
    ],
  },
};

function getCareTips(data) {
  const tips = [];
  if (data.sleep <= 2)    tips.push(...(CARE_TIPS.sleep.low   || []));
  if (data.appetite <= 2) tips.push(...(CARE_TIPS.appetite.low || []));
  if (data.pain >= 4)     tips.push(...(CARE_TIPS.pain.high   || []));
  if (data.mood <= 2)     tips.push(...(CARE_TIPS.mood.low    || []));
  if (data.energy <= 2)   tips.push(...(CARE_TIPS.energy.low  || []));

  if (tips.length === 0) {
    tips.push(
      { icon: '🌟', tip: 'Today\'s check-in looks positive overall. You\'re doing an amazing job!' },
      { icon: '🫂', tip: 'Caregiver self-care matters too. Take a moment for yourself today.' }
    );
  }
  return tips.slice(0, 3);
}

const CareTipCard = ({ data, onDone }) => {
  const [tipIndex, setTipIndex] = useState(0);
  const tips = getCareTips(data);

  const handleNext = () => {
    if (tipIndex < tips.length - 1) {
      setTipIndex(tipIndex + 1);
    } else {
      onDone();
    }
  };

  return (
    <div className="glass-card p-6 max-w-md mx-auto animate-zoom-in">
      {/* Header */}
      <div className="flex items-center gap-2 mb-5">
        <div className="w-9 h-9 rounded-xl flex items-center justify-center"
          style={{ background: 'linear-gradient(135deg,#22c55e,#4ade80)' }}>
          <Sparkles size={18} className="text-white" />
        </div>
        <div>
          <p className="text-[11px] text-slate-400 uppercase tracking-widest font-semibold">AI Care Tip</p>
          <p className="text-xs text-slate-500">{tipIndex + 1} of {tips.length}</p>
        </div>
      </div>

      {/* Tip content */}
      <div key={tipIndex} className="animate-fade-in mb-6">
        <div className="text-5xl mb-4 text-center">{tips[tipIndex].icon}</div>
        <p className="text-slate-200 text-base leading-relaxed text-center font-medium">
          {tips[tipIndex].tip}
        </p>
      </div>

      {/* Dots */}
      <div className="flex justify-center gap-1.5 mb-6">
        {tips.map((_, i) => (
          <div
            key={i}
            className="rounded-full transition-all duration-300"
            style={{
              width: i === tipIndex ? 20 : 6,
              height: 6,
              background: i === tipIndex ? '#22c55e' : 'rgba(255,255,255,0.15)',
            }}
          />
        ))}
      </div>

      <button
        onClick={handleNext}
        className="btn-gradient w-full text-white font-semibold py-3.5 rounded-xl flex items-center justify-center gap-2"
      >
        {tipIndex < tips.length - 1 ? (
          <><span>Next Tip</span><ChevronRight size={18} /></>
        ) : (
          <span>View My Insights →</span>
        )}
      </button>
    </div>
  );
};

export default CareTipCard;
