import React, { useEffect, useState } from 'react';
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, Area, AreaChart, Legend,
} from 'recharts';
import { getInsights } from '../utils/api';
import GuidanceCard from './GuidanceCard';
import WellnessRing from './WellnessRing';
import PatternAnalysis from './PatternAnalysis';
import CriticalAlerts from './CriticalAlerts';
import WeeklySummary from './WeeklySummary';
import { TrendingUp, TrendingDown, Minus, Lightbulb, Calendar } from 'lucide-react';

const MOCK_DATA = {
  trends: [
    { day: 'Mon', appetite: 4, sleep: 3, mood: 4 },
    { day: 'Tue', appetite: 3, sleep: 4, mood: 3 },
    { day: 'Wed', appetite: 4, sleep: 3, mood: 4 },
    { day: 'Thu', appetite: 3, sleep: 2, mood: 3 },
    { day: 'Fri', appetite: 2, sleep: 2, mood: 2 },
  ],
  guidance: {
    status: 'monitor',
    message: 'We noticed a slight dip in sleep and appetite over the last 2 days.',
    explanation: 'The AI detected a consecutive downward trend in sleep (from 4→2) and appetite (from 4→2). This is not an emergency, but it is a pattern to watch. Consider ensuring a quiet sleep environment tonight.'
  },
  caregiver_wellness: 'Good'
};

function calcOverallScore(trends) {
  if (!trends || trends.length === 0) return 72;
  const last = trends[trends.length - 1];
  const avg = (last.appetite + last.sleep + last.mood) / 3;
  return Math.round(((avg - 1) / 4) * 100);
}

function getTrend(trends, key) {
  if (!trends || trends.length < 2) return 'stable';
  const last  = trends[trends.length - 1][key];
  const prev  = trends[trends.length - 2][key];
  if (last > prev) return 'up';
  if (last < prev) return 'down';
  return 'stable';
}

function MetricBadge({ label, value, trend, color }) {
  const TrendIcon = trend === 'up' ? TrendingUp : trend === 'down' ? TrendingDown : Minus;
  const trendColor = trend === 'up' ? '#22c55e' : trend === 'down' ? '#f97316' : '#94a3b8';
  const trendLabel = trend === 'up' ? '↑ Improving' : trend === 'down' ? '↓ Declining' : '→ Stable';
  
  return (
    <div
      className="flex-1 rounded-xl p-4 animate-slide-up transition-all hover:scale-105"
      style={{
        background: 'rgba(255,255,255,0.05)',
        border: '1px solid rgba(255,255,255,0.08)',
      }}
    >
      <div className="flex items-center justify-between mb-2">
        <span className="text-xs text-slate-400 font-medium">{label}</span>
        <div className="flex items-center gap-1" style={{ color: trendColor }}>
          <TrendIcon size={13} />
          <span className="text-[10px] font-bold">{trendLabel}</span>
        </div>
      </div>
      <div className="text-3xl font-bold" style={{ color }}>{value}/5</div>
      <div className="w-full h-1 mt-2 bg-slate-700 rounded-full overflow-hidden">
        <div
          className="h-full rounded-full transition-all"
          style={{
            width: typeof value === 'number' ? `${(value / 5) * 100}%` : '60%',
            background: color,
            boxShadow: `0 0 8px ${color}80`
          }}
        />
      </div>
    </div>
  );
}

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div
        className="p-3 rounded-xl text-xs"
        style={{
          background: 'rgba(13,20,38,0.95)',
          border: '1px solid rgba(255,255,255,0.12)',
          backdropFilter: 'blur(16px)',
        }}
      >
        <p className="text-slate-300 font-semibold mb-2">{label}</p>
        {payload.map(p => (
          <div key={p.name} className="flex items-center gap-2 mb-1">
            <div className="w-2 h-2 rounded-full" style={{ background: p.color }} />
            <span className="text-slate-400">{p.name}:</span>
            <span className="text-white font-bold">{p.value}/5</span>
          </div>
        ))}
      </div>
    );
  }
  return null;
};

const Dashboard = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchInsights = async () => {
      try {
        const res = await getInsights();
        setData(res);
      } catch {
        setData(MOCK_DATA);
      } finally {
        setLoading(false);
      }
    };
    fetchInsights();
  }, []);

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center h-64 gap-3">
        <div
          className="w-10 h-10 rounded-full border-2 border-t-primary-500 border-slate-700 animate-spin"
        />
        <p className="text-slate-400 text-sm">Loading insights...</p>
      </div>
    );
  }

  if (!data) {
    return (
      <div className="text-center p-10 text-slate-500">
        No data yet. Complete a check-in to see your insights.
      </div>
    );
  }

  const overallScore = calcOverallScore(data.trends);
  const lastTrend = data.trends[data.trends.length - 1] || {};
  const appetiteTrend = getTrend(data.trends, 'appetite');
  const sleepTrend    = getTrend(data.trends, 'sleep');
  const moodTrend     = getTrend(data.trends, 'mood');

  return (
    <div className="max-w-2xl mx-auto space-y-5 pb-8">

      {/* Overall score hero */}
      <div
        className="glass-card p-6 flex items-center gap-6 animate-slide-up"
      >
        <WellnessRing score={overallScore} size={120} animate={true} />
        <div className="flex-1">
          <h2 className="text-lg font-bold text-white mb-1">Overall Wellness</h2>
          <p className="text-sm text-slate-400 mb-3">Based on your last 7 check-ins</p>
          <div
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold animate-pop"
            style={{
              background: data.guidance?.status === 'stable'
                ? 'rgba(34,197,94,0.15)' : 'rgba(245,158,11,0.15)',
              color: data.guidance?.status === 'stable' ? '#4ade80' : '#fbbf24',
              border: `1px solid ${data.guidance?.status === 'stable' ? 'rgba(34,197,94,0.3)' : 'rgba(245,158,11,0.3)'}`,
            }}
          >
            {data.guidance?.status === 'stable' ? '✓ Stable' : '⚠ Monitor'} - {data.caregiver_wellness || 'Stable'}
          </div>
        </div>
      </div>

      {/* Critical Alerts */}
      <div className="animate-slide-up stagger-1">
        <CriticalAlerts />
      </div>

      {/* Pattern Insights */}
      <div className="glass-card p-4 flex items-start gap-3 animate-slide-up stagger-1">
        <Lightbulb size={18} className="text-yellow-400 flex-shrink-0 mt-0.5" />
        <div>
          <p className="text-xs font-bold text-yellow-300 uppercase tracking-widest mb-1">Smart Pattern Detection</p>
          <p className="text-sm text-slate-300">
            {data.trends && data.trends.length >= 3 
              ? "Your patterns show consistent check-ins. Keep it up! The AI is building a stronger baseline." 
              : "Complete more check-ins for better pattern recognition and personalized insights."}
          </p>
        </div>
      </div>

      {/* Metric badges */}
      <div className="flex gap-3 stagger-2">
        <MetricBadge label="Appetite"  value={lastTrend.appetite || '—'} trend={appetiteTrend} color="#22c55e" />
        <MetricBadge label="Sleep"     value={lastTrend.sleep    || '—'} trend={sleepTrend}    color="#818cf8" />
        <MetricBadge label="Mood"      value={lastTrend.mood     || '—'} trend={moodTrend}     color="#fbbf24" />
      </div>

      {/* AI Guidance */}
      <GuidanceCard guidance={data.guidance} />

      {/* Pattern Analysis */}
      <div className="animate-slide-up stagger-3">
        <h3 className="text-base font-bold text-white mb-3">Pattern Analysis</h3>
        <PatternAnalysis trends={data.trends} />
      </div>

      {/* Weekly Summary */}
      <div className="animate-slide-up stagger-4">
        <WeeklySummary />
      </div>

      {/* Chart */}
      <div className="glass-card p-6 animate-slide-up" style={{ animationDelay: '0.1s' }}>
        <div className="flex items-center gap-2 mb-5">
          <Calendar size={18} className="text-slate-400" />
          <h3 className="text-base font-bold text-white">7-Day Health Trend</h3>
        </div>
        <div className="h-56">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={data.trends}>
              <defs>
                <linearGradient id="appGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%"  stopColor="#22c55e" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#22c55e" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="slpGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%"  stopColor="#818cf8" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#818cf8" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="mooGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%"  stopColor="#fbbf24" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#fbbf24" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(255,255,255,0.05)" />
              <XAxis
                dataKey="day"
                axisLine={false}
                tickLine={false}
                tick={{ fill: '#64748b', fontSize: 11 }}
                dy={8}
              />
              <YAxis
                axisLine={false}
                tickLine={false}
                tick={{ fill: '#64748b', fontSize: 11 }}
                dx={-6}
                domain={[1, 5]}
              />
              <Tooltip content={<CustomTooltip />} />
              <Legend
                iconType="circle"
                iconSize={8}
                wrapperStyle={{ fontSize: '12px', color: '#94a3b8', paddingTop: '12px' }}
              />
              <Area type="monotone" dataKey="appetite" stroke="#22c55e" strokeWidth={2.5}
                fill="url(#appGrad)" dot={{ r: 4, fill: '#22c55e', strokeWidth: 0 }}
                activeDot={{ r: 6, fill: '#22c55e' }} name="Appetite" />
              <Area type="monotone" dataKey="sleep"    stroke="#818cf8" strokeWidth={2.5}
                fill="url(#slpGrad)" dot={{ r: 4, fill: '#818cf8', strokeWidth: 0 }}
                activeDot={{ r: 6, fill: '#818cf8' }} name="Sleep" />
              <Area type="monotone" dataKey="mood"     stroke="#fbbf24" strokeWidth={2.5}
                fill="url(#mooGrad)" dot={{ r: 4, fill: '#fbbf24', strokeWidth: 0 }}
                activeDot={{ r: 6, fill: '#fbbf24' }} name="Mood" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

    </div>
  );
};

export default Dashboard;
