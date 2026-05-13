import React, { useState } from 'react';
import { Info, HelpCircle, Zap, Shield, AlertCircle, TrendingUp, Brain } from 'lucide-react';

const STATUS_CONFIG = {
  stable: {
    label: 'All Stable',
    icon: Shield,
    confidence: 92,
    colors: {
      card: 'rgba(34,197,94,0.08)',
      border: 'rgba(34,197,94,0.25)',
      glow: '0 0 0 1px rgba(34,197,94,0.3), 0 8px 32px rgba(34,197,94,0.15)',
      badge: 'linear-gradient(135deg,#22c55e,#16a34a)',
      accent: '#22c55e',
    },
  },
  monitor: {
    label: 'Monitor',
    icon: Zap,
    confidence: 78,
    colors: {
      card: 'rgba(245,158,11,0.08)',
      border: 'rgba(245,158,11,0.25)',
      glow: '0 0 0 1px rgba(245,158,11,0.3), 0 8px 32px rgba(245,158,11,0.15)',
      badge: 'linear-gradient(135deg,#fbbf24,#f59e0b)',
      accent: '#f59e0b',
    },
  },
  attention: {
    label: 'Needs Attention',
    icon: AlertCircle,
    confidence: 85,
    colors: {
      card: 'rgba(249,115,22,0.08)',
      border: 'rgba(249,115,22,0.25)',
      glow: '0 0 0 1px rgba(249,115,22,0.3), 0 8px 32px rgba(249,115,22,0.15)',
      badge: 'linear-gradient(135deg,#f97316,#ea580c)',
      accent: '#f97316',
    },
  },
};

const GuidanceCard = ({ guidance }) => {
  const [showExplanation, setShowExplanation] = useState(false);

  const status = guidance?.status || 'stable';
  const message = guidance?.message || 'Everything looks stable right now. You are doing a wonderful job.';
  const explanation = guidance?.explanation || 'Based on the last 3 days of check-ins, appetite, sleep, and mood remain steady within the normal baseline.';

  const config = STATUS_CONFIG[status] || STATUS_CONFIG.stable;
  const { colors } = config;
  const Icon = config.icon;
  const confidence = config.confidence;

  return (
    <div
      className="rounded-2xl p-6 animate-slide-up"
      style={{
        background: colors.card,
        border: `1px solid ${colors.border}`,
        boxShadow: colors.glow,
        backdropFilter: 'blur(16px)',
      }}
    >
      {/* Header with status and confidence */}
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3">
          <div
            className="w-10 h-10 rounded-lg flex items-center justify-center animate-pop"
            style={{ background: colors.badge }}
          >
            <Icon size={18} className="text-white" />
          </div>
          <div>
            <div
              className="text-xs font-bold uppercase tracking-widest"
              style={{ color: colors.accent }}
            >
              {config.label}
            </div>
            <p className="text-[11px] text-slate-400 mt-0.5">AI-Powered Insights</p>
          </div>
        </div>
        
        {/* Confidence Badge */}
        <div className="flex flex-col items-end gap-1">
          <div className="flex items-center gap-1.5">
            <Brain size={13} className="text-slate-400" />
            <span className="text-xs font-bold" style={{ color: colors.accent }}>
              {confidence}% confident
            </span>
          </div>
          <div className="w-16 h-1 bg-slate-700 rounded-full overflow-hidden">
            <div
              className="h-full rounded-full transition-all duration-500"
              style={{
                width: `${confidence}%`,
                background: colors.badge
              }}
            />
          </div>
        </div>
      </div>

      {/* Message */}
      <p className="text-slate-100 text-base font-medium leading-relaxed mb-5">
        {message}
      </p>

      {/* Key Insights (if explanation is long) */}
      <div className="flex items-center gap-2 mb-4 p-3 rounded-lg" style={{ background: 'rgba(255,255,255,0.03)' }}>
        <TrendingUp size={14} style={{ color: colors.accent }} />
        <span className="text-xs text-slate-300">
          <strong>Pattern detected:</strong> {status === 'stable' ? 'Consistent positive trends' : status === 'monitor' ? 'Minor fluctuations detected' : 'Significant trend change'}
        </span>
      </div>

      {/* Explain button */}
      <button
        onClick={() => setShowExplanation(!showExplanation)}
        className="flex items-center gap-1.5 text-sm font-medium transition-all hover:scale-105"
        style={{ color: colors.accent, opacity: 0.85 }}
        onMouseEnter={e => e.currentTarget.style.opacity = 1}
        onMouseLeave={e => e.currentTarget.style.opacity = 0.85}
      >
        <HelpCircle size={15} />
        {showExplanation ? 'Hide explanation' : 'Why this suggestion?'}
      </button>

      {/* Expandable explanation */}
      {showExplanation && (
        <div
          className="mt-4 p-4 rounded-xl text-sm leading-relaxed animate-slide-down"
          style={{
            background: 'rgba(255,255,255,0.05)',
            border: `1px solid ${colors.border}`,
          }}
        >
          <div className="flex items-center gap-2 font-semibold text-slate-200 mb-2">
            <Info size={15} style={{ color: colors.accent }} />
            <span>How We Arrived at This</span>
          </div>
          <p className="text-slate-400 mb-3">{explanation}</p>
          
          {/* Disclaimer with style */}
          <div
            className="mt-3 p-2.5 text-xs text-slate-500 rounded-lg"
            style={{ 
              background: 'rgba(255,255,255,0.03)',
              borderLeft: `2px solid ${colors.accent}`
            }}
          >
            <strong className="text-slate-400">⚕️ Medical Disclaimer:</strong> This is an early-awareness tool based on observed patterns. It is <em>not</em> a medical diagnosis. Always consult a healthcare professional for medical concerns.
          </div>
        </div>
      )}
    </div>
  );
};

export default GuidanceCard;
