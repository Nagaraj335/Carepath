import React, { useEffect, useRef, useState } from 'react';

const SCORE_COLORS = [
  { min: 0,  max: 40, start: '#f97316', end: '#ef4444' },
  { min: 40, max: 65, start: '#fbbf24', end: '#f59e0b' },
  { min: 65, max: 100,start: '#22c55e', end: '#4ade80' },
];

function getGradient(score) {
  for (const c of SCORE_COLORS) {
    if (score >= c.min && score <= c.max) return [c.start, c.end];
  }
  return ['#22c55e', '#4ade80'];
}

function getLabel(score) {
  if (score >= 75) return 'Great';
  if (score >= 55) return 'Good';
  if (score >= 40) return 'Fair';
  return 'Low';
}

const WellnessRing = ({ score = 72, size = 160, animate = true }) => {
  const [displayScore, setDisplayScore] = useState(0);
  const [displayDash, setDisplayDash] = useState(0);
  const radius = (size / 2) - 16;
  const circumference = 2 * Math.PI * radius;

  useEffect(() => {
    if (!animate) {
      setDisplayScore(score);
      setDisplayDash((score / 100) * circumference);
      return;
    }
    let frame;
    let start;
    const duration = 1200;
    const target = score;
    const animate_ = (timestamp) => {
      if (!start) start = timestamp;
      const progress = Math.min((timestamp - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3); // ease-out cubic
      setDisplayScore(Math.round(eased * target));
      setDisplayDash((eased * target / 100) * circumference);
      if (progress < 1) frame = requestAnimationFrame(animate_);
    };
    frame = requestAnimationFrame(animate_);
    return () => cancelAnimationFrame(frame);
  }, [score, circumference, animate]);

  const [colorStart, colorEnd] = getGradient(score);
  const gradId = `wellnessGrad-${size}`;

  return (
    <div
      className="relative flex items-center justify-center animate-heartbeat"
      style={{ width: size, height: size }}
    >
      {/* Outer glow ring */}
      <div
        className="absolute inset-0 rounded-full"
        style={{
          background: `radial-gradient(circle, ${colorStart}22 0%, transparent 70%)`,
          animation: 'pulse-glow 2.5s ease-in-out infinite',
        }}
      />
      <svg width={size} height={size} style={{ transform: 'rotate(-90deg)' }}>
        <defs>
          <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor={colorStart} />
            <stop offset="100%" stopColor={colorEnd} />
          </linearGradient>
        </defs>
        {/* Track */}
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="rgba(255,255,255,0.07)"
          strokeWidth={10}
        />
        {/* Progress */}
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke={`url(#${gradId})`}
          strokeWidth={10}
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={circumference - displayDash}
          style={{ transition: 'stroke-dashoffset 0.05s linear', filter: `drop-shadow(0 0 6px ${colorStart})` }}
        />
      </svg>
      {/* Center text */}
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="text-3xl font-bold" style={{ color: colorStart }}>{displayScore}</span>
        <span className="text-xs font-semibold mt-0.5" style={{ color: colorEnd }}>{getLabel(score)}</span>
        <span className="text-[10px] text-slate-400 mt-0.5">Wellness</span>
      </div>
    </div>
  );
};

export default WellnessRing;
