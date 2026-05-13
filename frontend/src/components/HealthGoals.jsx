import React, { useState, useEffect } from 'react';
import { Target, Plus, Trash2, TrendingUp, CheckCircle2 } from 'lucide-react';

const HealthGoals = () => {
  const [goals, setGoals] = useState(() => {
    const stored = localStorage.getItem('health_goals');
    return stored ? JSON.parse(stored) : [];
  });
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    metric: 'sleep',
    target: 7,
    unit: 'hours',
    deadline: '30',
  });

  useEffect(() => {
    localStorage.setItem('health_goals', JSON.stringify(goals));
  }, [goals]);

  const GOAL_OPTIONS = {
    sleep: { label: '😴 Sleep Quality', unit: 'hours', max: 12, color: '#818cf8' },
    appetite: { label: '🥗 Appetite', unit: 'score', max: 5, color: '#22c55e' },
    mood: { label: '😊 Mood', unit: 'score', max: 5, color: '#fbbf24' },
    energy: { label: '⚡ Energy', unit: 'score', max: 5, color: '#4ade80' },
    pain: { label: '❌ Pain', unit: 'score (lower better)', max: 5, color: '#f97316' },
  };

  const handleAddGoal = () => {
    if (!formData.target) return;
    const newGoal = {
      id: Date.now(),
      ...formData,
      createdAt: new Date().toISOString(),
      progress: 0,
    };
    setGoals([...goals, newGoal]);
    setFormData({ metric: 'sleep', target: 7, unit: 'hours', deadline: '30' });
    setShowForm(false);
  };

  const handleDeleteGoal = (id) => {
    setGoals(goals.filter(g => g.id !== id));
  };

  const calculateProgress = (goal) => {
    // Simulated progress based on deadline
    const created = new Date(goal.createdAt);
    const deadlineMs = parseInt(goal.deadline) * 24 * 3600000;
    const elapsed = Date.now() - created.getTime();
    const progressPct = Math.min((elapsed / deadlineMs) * 100, 100);
    return Math.round(progressPct);
  };

  return (
    <div className="max-w-md mx-auto space-y-4">
      {/* Header */}
      <div className="glass-card p-5 flex items-center gap-3 animate-slide-up">
        <div
          className="w-10 h-10 rounded-xl flex items-center justify-center animate-glow"
          style={{
            background: 'linear-gradient(135deg, #06b6d4, #0891b2)',
            boxShadow: '0 0 16px rgba(6, 182, 212, 0.4)',
          }}
        >
          <Target size={20} className="text-white" />
        </div>
        <div>
          <h2 className="font-bold text-white">Health Goals</h2>
          <p className="text-xs text-slate-400">Track your wellness targets</p>
        </div>
      </div>

      {/* Goals List */}
      <div className="space-y-3 animate-slide-up stagger-1">
        {goals.length === 0 ? (
          <div
            className="p-8 rounded-xl text-center"
            style={{
              background: 'rgba(100,116,139,0.05)',
              border: '1px dashed rgba(100,116,139,0.2)',
            }}
          >
            <Target size={32} className="text-slate-500 mx-auto mb-2" />
            <p className="text-sm text-slate-400">No goals yet. Create one to get started!</p>
          </div>
        ) : (
          goals.map((goal, idx) => {
            const option = GOAL_OPTIONS[goal.metric];
            const progress = calculateProgress(goal);
            return (
              <div
                key={goal.id}
                className="glass-card p-4 animate-slide-up"
                style={{ animationDelay: `${idx * 0.1}s` }}
              >
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <p className="text-sm font-bold text-white">{option.label}</p>
                    <p className="text-xs text-slate-400">
                      Target: <span className="font-semibold text-cyan-400">{goal.target} {goal.unit}</span>
                    </p>
                  </div>
                  <button
                    onClick={() => handleDeleteGoal(goal.id)}
                    className="text-slate-500 hover:text-red-400 transition-colors"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>

                {/* Progress Bar */}
                <div className="mb-2">
                  <div className="h-2 bg-slate-700 rounded-full overflow-hidden">
                    <div
                      className="h-full transition-all duration-300"
                      style={{
                        background: `linear-gradient(90deg, ${option.color}, ${option.color}dd)`,
                        width: `${progress}%`,
                      }}
                    />
                  </div>
                </div>

                <div className="flex items-center justify-between">
                  <p className="text-[10px] text-slate-400">
                    {goal.deadline} days • {progress}% progress
                  </p>
                  {progress >= 80 && (
                    <CheckCircle2 size={14} className="text-green-400" />
                  )}
                </div>
              </div>
            );
          })
        )}
      </div>

      {/* Add Goal Form */}
      {showForm ? (
        <div className="glass-card p-4 space-y-3 animate-slide-up rounded-xl">
          <label className="block">
            <p className="text-xs font-semibold text-slate-300 mb-2">Select Metric</p>
            <select
              value={formData.metric}
              onChange={(e) => setFormData({ ...formData, metric: e.target.value })}
              className="w-full bg-slate-700/30 border border-slate-600 rounded-lg px-3 py-2 text-sm text-white outline-none focus:border-cyan-400"
            >
              {Object.entries(GOAL_OPTIONS).map(([key, val]) => (
                <option key={key} value={key}>
                  {val.label}
                </option>
              ))}
            </select>
          </label>

          <label className="block">
            <p className="text-xs font-semibold text-slate-300 mb-2">Target Value</p>
            <input
              type="number"
              value={formData.target}
              onChange={(e) => setFormData({ ...formData, target: parseInt(e.target.value) })}
              max={GOAL_OPTIONS[formData.metric].max}
              className="w-full bg-slate-700/30 border border-slate-600 rounded-lg px-3 py-2 text-sm text-white outline-none focus:border-cyan-400"
            />
          </label>

          <label className="block">
            <p className="text-xs font-semibold text-slate-300 mb-2">Deadline (Days)</p>
            <select
              value={formData.deadline}
              onChange={(e) => setFormData({ ...formData, deadline: e.target.value })}
              className="w-full bg-slate-700/30 border border-slate-600 rounded-lg px-3 py-2 text-sm text-white outline-none focus:border-cyan-400"
            >
              <option value="7">1 week</option>
              <option value="14">2 weeks</option>
              <option value="30">1 month</option>
              <option value="60">2 months</option>
              <option value="90">3 months</option>
            </select>
          </label>

          <div className="flex gap-2">
            <button
              onClick={handleAddGoal}
              className="flex-1 bg-cyan-500 hover:bg-cyan-600 text-white font-semibold py-2 rounded-lg text-sm transition-all"
            >
              Create Goal
            </button>
            <button
              onClick={() => setShowForm(false)}
              className="flex-1 bg-slate-700 hover:bg-slate-600 text-white font-semibold py-2 rounded-lg text-sm transition-all"
            >
              Cancel
            </button>
          </div>
        </div>
      ) : (
        <button
          onClick={() => setShowForm(true)}
          className="w-full glass-card p-4 flex items-center justify-center gap-2 hover:border-cyan-400/50 transition-all"
          style={{ border: '1px solid rgba(6, 182, 212, 0.2)' }}
        >
          <Plus size={18} className="text-cyan-400" />
          <span className="text-sm font-semibold text-cyan-400">Add New Goal</span>
        </button>
      )}
    </div>
  );
};

export default HealthGoals;
