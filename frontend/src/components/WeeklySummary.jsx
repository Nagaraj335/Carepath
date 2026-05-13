import React, { useState, useEffect } from 'react';
import { TrendingUp, TrendingDown, Zap, Activity, Award } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const WeeklySummary = () => {
  const [summary, setSummary] = useState(null);

  useEffect(() => {
    // Simulate weekly data
    const weekData = [
      { day: 'Mon', sleep: 6, appetite: 3, mood: 3, pain: 2, energy: 3 },
      { day: 'Tue', sleep: 6.5, appetite: 3, mood: 3, pain: 2, energy: 3 },
      { day: 'Wed', sleep: 7, appetite: 4, mood: 4, pain: 1, energy: 4 },
      { day: 'Thu', sleep: 7.5, appetite: 4, mood: 4, pain: 1, energy: 4 },
      { day: 'Fri', sleep: 7, appetite: 3.5, mood: 3.5, pain: 2, energy: 3.5 },
      { day: 'Sat', sleep: 8, appetite: 4, mood: 4, pain: 1, energy: 4.5 },
      { day: 'Sun', sleep: 7.5, appetite: 3.5, mood: 3.5, pain: 2, energy: 4 },
    ];

    // Calculate trends
    const firstHalf = weekData.slice(0, 3);
    const secondHalf = weekData.slice(4);

    const avgMetric = (data, metric) =>
      data.reduce((sum, d) => sum + d[metric], 0) / data.length;

    const trends = {
      sleep: avgMetric(secondHalf, 'sleep') > avgMetric(firstHalf, 'sleep') ? 'up' : 'down',
      appetite: avgMetric(secondHalf, 'appetite') > avgMetric(firstHalf, 'appetite') ? 'up' : 'down',
      mood: avgMetric(secondHalf, 'mood') > avgMetric(firstHalf, 'mood') ? 'up' : 'down',
      pain: avgMetric(secondHalf, 'pain') < avgMetric(firstHalf, 'pain') ? 'up' : 'down', // Lower pain is better
      energy: avgMetric(secondHalf, 'energy') > avgMetric(firstHalf, 'energy') ? 'up' : 'down',
    };

    setSummary({
      weekData,
      trends,
      avgSleep: avgMetric(secondHalf, 'sleep'),
      avgMood: avgMetric(secondHalf, 'mood'),
      insights: generateInsights(trends, weekData),
    });
  }, []);

  const generateInsights = (trends, data) => {
    const insights = [];

    if (trends.sleep === 'up') {
      insights.push({
        type: 'positive',
        text: '✅ Sleep quality improving! Keep maintaining consistent sleep schedule',
      });
    }

    if (trends.mood === 'up') {
      insights.push({
        type: 'positive',
        text: '😊 Mood trending upward. Keep engaging in enjoyed activities',
      });
    }

    if (trends.pain === 'up') {
      insights.push({
        type: 'positive',
        text: '⚡ Pain levels decreasing. Current care strategy is working well',
      });
    }

    if (trends.energy === 'down') {
      insights.push({
        type: 'warning',
        text: '⚠️ Energy levels declining. Ensure adequate rest and hydration',
      });
    }

    if (trends.appetite === 'down') {
      insights.push({
        type: 'warning',
        text: '⚠️ Appetite decreasing. Monitor food intake and nutrition',
      });
    }

    return insights;
  };

  if (!summary) return null;

  return (
    <div className="max-w-md mx-auto space-y-4">
      {/* Header */}
      <div className="glass-card p-5 flex items-center gap-3 animate-slide-up">
        <div
          className="w-10 h-10 rounded-xl flex items-center justify-center animate-glow"
          style={{
            background: 'linear-gradient(135deg, #6366f1, #4f46e5)',
            boxShadow: '0 0 16px rgba(99, 102, 241, 0.4)',
          }}
        >
          <Activity size={20} className="text-white" />
        </div>
        <div>
          <h2 className="font-bold text-white">Weekly Summary</h2>
          <p className="text-xs text-slate-400">Last 7 days overview</p>
        </div>
      </div>

      {/* Chart */}
      <div className="glass-card p-4 rounded-xl animate-slide-up stagger-1">
        <p className="text-xs font-semibold text-slate-300 mb-3">Sleep Trend</p>
        <ResponsiveContainer width="100%" height={160}>
          <LineChart data={summary.weekData}>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
            <XAxis dataKey="day" stroke="#94a3b8" style={{ fontSize: '11px' }} />
            <YAxis stroke="#94a3b8" style={{ fontSize: '11px' }} />
            <Tooltip
              contentStyle={{
                background: 'rgba(30,30,50,0.9)',
                border: '1px solid rgba(100,116,139,0.3)',
              }}
              formatter={(value) => `${value.toFixed(1)}h`}
            />
            <Line
              type="monotone"
              dataKey="sleep"
              stroke="#818cf8"
              dot={false}
              strokeWidth={2}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-2 gap-3 animate-slide-up stagger-2">
        <div className="glass-card p-4 rounded-xl text-center">
          <p className="text-xs text-slate-400 mb-1">Avg Sleep</p>
          <p className="text-lg font-bold text-indigo-400">{summary.avgSleep.toFixed(1)}h</p>
        </div>
        <div className="glass-card p-4 rounded-xl text-center">
          <p className="text-xs text-slate-400 mb-1">Avg Mood</p>
          <p className="text-lg font-bold text-yellow-400">{summary.avgMood.toFixed(1)}/5</p>
        </div>
      </div>

      {/* Trends */}
      <div className="glass-card p-4 space-y-3 rounded-xl animate-slide-up stagger-3">
        <p className="text-sm font-bold text-white mb-3">Health Trends</p>

        {['sleep', 'appetite', 'mood', 'pain', 'energy'].map((metric) => {
          const trend = summary.trends[metric];
          const icons = {
            sleep: '😴',
            appetite: '🥗',
            mood: '😊',
            pain: '⚠️',
            energy: '⚡',
          };
          const labels = {
            sleep: 'Sleep',
            appetite: 'Appetite',
            mood: 'Mood',
            pain: 'Pain',
            energy: 'Energy',
          };

          return (
            <div key={metric} className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="text-lg">{icons[metric]}</span>
                <span className="text-sm text-slate-300">{labels[metric]}</span>
              </div>
              <div
                className="flex items-center gap-1 px-2 py-1 rounded-full"
                style={{
                  background:
                    trend === 'up'
                      ? 'rgba(34,197,94,0.15)'
                      : 'rgba(239,68,68,0.15)',
                }}
              >
                {trend === 'up' ? (
                  <TrendingUp size={14} className="text-green-400" />
                ) : (
                  <TrendingDown size={14} className="text-red-400" />
                )}
                <span
                  className="text-[10px] font-bold"
                  style={{
                    color: trend === 'up' ? '#4ade80' : '#f87171',
                  }}
                >
                  {trend === 'up' ? 'Improving' : 'Declining'}
                </span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Insights */}
      <div className="space-y-2 animate-slide-up stagger-4">
        <p className="text-sm font-bold text-white px-4">AI Insights</p>
        {summary.insights.map((insight, idx) => (
          <div
            key={idx}
            className="glass-card p-3 rounded-lg text-xs"
            style={{
              background:
                insight.type === 'positive'
                  ? 'rgba(34,197,94,0.1)'
                  : 'rgba(245,158,11,0.1)',
              borderLeft:
                insight.type === 'positive'
                  ? '3px solid #22c55e'
                  : '3px solid #fbbf24',
            }}
          >
            {insight.text}
          </div>
        ))}
      </div>

      {/* Recommendation */}
      <div
        className="glass-card p-4 rounded-xl text-center animate-slide-up stagger-5"
        style={{
          background: 'rgba(168,85,247,0.08)',
          border: '1px solid rgba(168,85,247,0.2)',
        }}
      >
        <Award size={24} className="text-purple-400 mx-auto mb-2" />
        <p className="text-xs text-slate-300">
          <span className="font-bold text-purple-400">Pro Tip:</span> Your patient is responding well to current care. Continue monitoring and adapt as needed.
        </p>
      </div>
    </div>
  );
};

export default WeeklySummary;
