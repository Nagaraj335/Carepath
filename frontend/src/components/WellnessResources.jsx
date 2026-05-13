import React, { useState } from 'react';
import { BookOpen, Heart, Apple, Moon, Lightbulb, Phone } from 'lucide-react';

const RESOURCES = [
  {
    id: 1,
    category: 'Nutrition',
    icon: Apple,
    color: '#22c55e',
    title: 'Healthy Eating Tips',
    tips: [
      'Serve smaller, frequent meals',
      'Include protein-rich foods',
      'Keep hydrating drinks accessible',
      'Try foods they once enjoyed'
    ]
  },
  {
    id: 2,
    category: 'Sleep & Rest',
    icon: Moon,
    color: '#818cf8',
    title: 'Sleep Quality Tips',
    tips: [
      'Maintain consistent sleep schedule',
      'Keep bedroom cool and dark',
      'Limit screen time before bed',
      'Try gentle bedtime routines'
    ]
  },
  {
    id: 3,
    category: 'Mental Health',
    icon: Heart,
    color: '#f97316',
    title: 'Emotional Wellness',
    tips: [
      'Practice deep breathing exercises',
      'Schedule regular breaks',
      'Connect with support groups',
      'Celebrate small wins daily'
    ]
  },
  {
    id: 4,
    category: 'Learning',
    icon: Lightbulb,
    color: '#fbbf24',
    title: 'Caregiver Education',
    tips: [
      'Take caregiver training courses',
      'Learn about disease progression',
      'Understand medication effects',
      'Know when to seek help'
    ]
  },
];

const WellnessResources = () => {
  const [expandedId, setExpandedId] = useState(null);

  return (
    <div className="max-w-2xl mx-auto space-y-4 pb-8">
      {/* Header */}
      <div className="animate-slide-up">
        <div className="flex items-center gap-2 mb-3">
          <BookOpen size={20} className="text-slate-400" />
          <h2 className="text-xl font-bold text-white">Wellness Resources</h2>
        </div>
        <p className="text-sm text-slate-400">
          Practical tips and resources to support you and your care recipient
        </p>
      </div>

      {/* Resource Cards */}
      <div className="space-y-3">
        {RESOURCES.map((resource, idx) => {
          const Icon = resource.icon;
          const isExpanded = expandedId === resource.id;

          return (
            <div
              key={resource.id}
              className={`glass-card rounded-xl transition-all cursor-pointer animate-slide-up stagger-${idx + 1}`}
              style={{
                background: isExpanded 
                  ? 'rgba(255,255,255,0.08)' 
                  : 'rgba(255,255,255,0.04)',
                border: isExpanded
                  ? `1px solid ${resource.color}40`
                  : '1px solid rgba(255,255,255,0.08)',
                boxShadow: isExpanded
                  ? `0 0 20px ${resource.color}20`
                  : 'none'
              }}
              onClick={() => setExpandedId(isExpanded ? null : resource.id)}
            >
              {/* Header */}
              <div className="p-4 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div
                    className="w-10 h-10 rounded-lg flex items-center justify-center animate-pop"
                    style={{
                      background: `${resource.color}20`,
                      border: `2px solid ${resource.color}40`
                    }}
                  >
                    <Icon size={18} style={{ color: resource.color }} />
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-slate-400" style={{ color: resource.color }}>
                      {resource.category}
                    </p>
                    <p className="text-sm font-bold text-white">{resource.title}</p>
                  </div>
                </div>
                <span className="text-lg text-slate-400 transition-transform" style={{
                  transform: isExpanded ? 'rotate(180deg)' : 'rotate(0deg)'
                }}>
                  ↓
                </span>
              </div>

              {/* Expanded Content */}
              {isExpanded && (
                <div className="px-4 pb-4 pt-2 border-t border-slate-700 animate-slide-down">
                  <ul className="space-y-2">
                    {resource.tips.map((tip, tipIdx) => (
                      <li
                        key={tipIdx}
                        className="flex items-start gap-2.5 text-sm text-slate-300 animate-slide-up"
                        style={{ animationDelay: `${tipIdx * 50}ms` }}
                      >
                        <span
                          className="w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5 font-bold text-xs text-white"
                          style={{ background: `${resource.color}30`, color: resource.color }}
                        >
                          ✓
                        </span>
                        <span>{tip}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Support Section */}
      <div
        className="glass-card p-5 rounded-xl animate-slide-up flex items-start gap-3"
        style={{
          background: 'linear-gradient(135deg, rgba(139,92,246,0.1) 0%, rgba(59,130,246,0.08) 100%)',
          border: '1px solid rgba(139,92,246,0.2)',
        }}
      >
        <Phone size={18} className="text-purple-400 flex-shrink-0 mt-1" />
        <div>
          <p className="text-sm font-bold text-white mb-1">Need Support?</p>
          <p className="text-xs text-slate-400 leading-relaxed">
            If you're feeling overwhelmed, reach out to local caregiver support groups or a healthcare professional. Remember: taking care of yourself helps you care for others.
          </p>
        </div>
      </div>
    </div>
  );
};

export default WellnessResources;
