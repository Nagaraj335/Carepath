import React, { useState, useEffect } from 'react';
import { AlertCircle, AlertTriangle, CheckCircle, Lightbulb } from 'lucide-react';

const CriticalAlerts = () => {
  const [alerts, setAlerts] = useState(() => {
    const stored = localStorage.getItem('health_alerts');
    return stored ? JSON.parse(stored) : [];
  });

  useEffect(() => {
    // Check latest check-in data for concerning values
    const latestCheckin = localStorage.getItem('last_checkin_data');
    if (latestCheckin) {
      const data = JSON.parse(latestCheckin);
      const newAlerts = [];

      // Check for concerning patterns
      if (data.appetite <= 2) {
        newAlerts.push({
          id: 'appetite',
          type: 'warning',
          title: 'Low Appetite Detected',
          message: 'Patient showed low appetite. Consider offering smaller, more frequent meals.',
          suggestion: '💡 Try softer foods or smoothies',
          icon: '🥗',
        });
      }

      if (data.sleep <= 2) {
        newAlerts.push({
          id: 'sleep',
          type: 'alert',
          title: 'Sleep Issues',
          message: 'Poor sleep quality detected. This may affect overall wellness.',
          suggestion: '💡 Establish a consistent sleep schedule, reduce screen time before bed',
          icon: '😴',
        });
      }

      if (data.pain >= 4) {
        newAlerts.push({
          id: 'pain',
          type: 'alert',
          title: 'High Pain Levels',
          message: 'Patient reported significant pain. Consider contacting healthcare provider.',
          suggestion: '💡 Apply comfort measures, consider pain medication as prescribed',
          icon: '⚠️',
        });
      }

      if (data.mood <= 2) {
        newAlerts.push({
          id: 'mood',
          type: 'warning',
          title: 'Low Mood',
          message: 'Patient showing signs of low mood. Provide emotional support.',
          suggestion: '💡 Engage in pleasant activities, spend quality time together',
          icon: '❤️',
        });
      }

      if (data.energy <= 2) {
        newAlerts.push({
          id: 'energy',
          type: 'warning',
          title: 'Low Energy',
          message: 'Patient appears fatigued. May need rest or light activity.',
          suggestion: '💡 Ensure adequate rest, check hydration and nutrition',
          icon: '⚡',
        });
      }

      setAlerts(newAlerts);
    }
  }, []);

  const dismissAlert = (id) => {
    setAlerts(alerts.filter(a => a.id !== id));
  };

  if (alerts.length === 0) {
    return (
      <div
        className="glass-card p-6 flex flex-col items-center gap-3 rounded-xl animate-slide-up text-center"
        style={{
          background: 'rgba(34,197,94,0.08)',
          border: '1px solid rgba(34,197,94,0.2)',
        }}
      >
        <CheckCircle size={32} className="text-green-400" />
        <div>
          <p className="font-bold text-green-400">All Good!</p>
          <p className="text-xs text-slate-400 mt-1">No concerning health patterns detected</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-3 animate-slide-up">
      {alerts.map((alert, idx) => (
        <div
          key={alert.id}
          className="glass-card p-4 border-l-4 rounded-xl animate-slide-up"
          style={{
            borderLeftColor: alert.type === 'alert' ? '#ef4444' : '#f59e0b',
            background:
              alert.type === 'alert'
                ? 'rgba(239,68,68,0.08)'
                : 'rgba(245,158,11,0.08)',
            animationDelay: `${idx * 0.1}s`,
          }}
        >
          <div className="flex items-start gap-3 mb-2">
            <span className="text-xl">{alert.icon}</span>
            <div className="flex-1">
              <p
                className="font-bold text-sm"
                style={{
                  color: alert.type === 'alert' ? '#fca5a5' : '#fcd34d',
                }}
              >
                {alert.title}
              </p>
              <p className="text-xs text-slate-400 mt-1">{alert.message}</p>
            </div>
            <button
              onClick={() => dismissAlert(alert.id)}
              className="text-slate-500 hover:text-slate-400 text-lg leading-none"
            >
              ×
            </button>
          </div>

          {/* Suggestion */}
          <div
            className="mt-3 p-3 rounded-lg flex items-start gap-2"
            style={{
              background:
                alert.type === 'alert'
                  ? 'rgba(239,68,68,0.1)'
                  : 'rgba(245,158,11,0.1)',
            }}
          >
            <Lightbulb size={14} className="text-yellow-400 mt-0.5 flex-shrink-0" />
            <p className="text-[11px] text-slate-300">{alert.suggestion}</p>
          </div>
        </div>
      ))}
    </div>
  );
};

export default CriticalAlerts;
