import React from 'react';
import { TrendingUp, TrendingDown, Zap, AlertCircle, CheckCircle, Activity } from 'lucide-react';

const PatternAnalysis = ({ trends = [] }) => {
  // Analyze trends
  const analyzeTrends = () => {
    if (!trends || trends.length < 2) {
      return { status: 'insufficient', message: 'Need more data for pattern analysis' };
    }

    const recent = trends.slice(-3);
    const avg = (arr) => arr.reduce((a, b) => a + b, 0) / arr.length;
    
    const appetiteAvg = avg(recent.map(t => t.appetite || 0));
    const sleepAvg = avg(recent.map(t => t.sleep || 0));
    const moodAvg = avg(recent.map(t => t.mood || 0));

    const allAvg = (appetiteAvg + sleepAvg + moodAvg) / 3;

    let status = 'stable';
    let message = '✓ Everything is looking good!';
    
    if (allAvg < 2.5) {
      status = 'concerning';
      message = '⚠ Multiple metrics showing decline. Monitor closely.';
    } else if (allAvg < 3.5) {
      status = 'monitor';
      message = '→ Some variations detected. Keep watching trends.';
    }

    return { status, message, appetiteAvg, sleepAvg, moodAvg };
  };

  const analysis = analyzeTrends();

  if (analysis.status === 'insufficient') {
    return (
      <div
        className="glass-card p-6 rounded-xl text-center"
        style={{
          background: 'rgba(139,92,246,0.08)',
          border: '1px solid rgba(139,92,246,0.2)'
        }}
      >
        <Activity size={32} className="mx-auto mb-2 text-purple-400" />
        <p className="text-sm font-semibold text-slate-300 mb-1">Pattern Analysis</p>
        <p className="text-xs text-slate-400">Complete 2+ check-ins to see trend patterns</p>
      </div>
    );
  }

  const statusConfig = {
    stable: { color: '#22c55e', icon: CheckCircle, label: 'Stable' },
    monitor: { color: '#fbbf24', icon: AlertCircle, label: 'Monitor' },
    concerning: { color: '#f97316', icon: TrendingDown, label: 'Concerning' },
  };

  const config = statusConfig[analysis.status];
  const StatusIcon = config.icon;

  return (
    <div className="space-y-4">
      {/* Status Badge */}
      <div
        className="glass-card p-4 rounded-xl"
        style={{
          background: `${config.color}15`,
          border: `1px solid ${config.color}40`
        }}
      >
        <div className="flex items-center gap-3 mb-2">
          <StatusIcon size={20} style={{ color: config.color }} />
          <span className="font-bold text-sm" style={{ color: config.color }}>
            {config.label}
          </span>
        </div>
        <p className="text-sm text-slate-300">{analysis.message}</p>
      </div>

      {/* Metric Cards */}
      <div className="grid grid-cols-3 gap-2">
        <div
          className="p-3 rounded-lg text-center"
          style={{
            background: 'rgba(34,197,94,0.1)',
            border: '1px solid rgba(34,197,94,0.2)'
          }}
        >
          <p className="text-xs text-slate-400 mb-1">Appetite</p>
          <p className="text-xl font-bold text-green-400">
            {analysis.appetiteAvg.toFixed(1)}
          </p>
          <p className="text-[10px] text-slate-500 mt-0.5">avg</p>
        </div>
        
        <div
          className="p-3 rounded-lg text-center"
          style={{
            background: 'rgba(129,140,248,0.1)',
            border: '1px solid rgba(129,140,248,0.2)'
          }}
        >
          <p className="text-xs text-slate-400 mb-1">Sleep</p>
          <p className="text-xl font-bold text-indigo-400">
            {analysis.sleepAvg.toFixed(1)}
          </p>
          <p className="text-[10px] text-slate-500 mt-0.5">avg</p>
        </div>
        
        <div
          className="p-3 rounded-lg text-center"
          style={{
            background: 'rgba(251,191,36,0.1)',
            border: '1px solid rgba(251,191,36,0.2)'
          }}
        >
          <p className="text-xs text-slate-400 mb-1">Mood</p>
          <p className="text-xl font-bold text-yellow-400">
            {analysis.moodAvg.toFixed(1)}
          </p>
          <p className="text-[10px] text-slate-500 mt-0.5">avg</p>
        </div>
      </div>

      {/* Insights Text */}
      <div className="text-xs text-slate-400 p-3 rounded-lg bg-slate-900/30">
        <p className="font-semibold text-slate-300 mb-1">💡 Pro Tip</p>
        <p>
          {analysis.status === 'stable' 
            ? 'Maintain current routines. Consistency is key!'
            : 'Consider adjusting care routines. Check with healthcare provider if concerns persist.'}
        </p>
      </div>
    </div>
  );
};

export default PatternAnalysis;
