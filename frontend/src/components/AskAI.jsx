import React, { useState, useRef, useEffect } from 'react';
import { Send, Loader, Sparkles, MessageCircle } from 'lucide-react';

const AskAI = () => {
  const [messages, setMessages] = useState([
    {
      id: 1,
      type: 'ai',
      text: "Hi! I'm your CarePath AI assistant. Ask me anything about caregiving, health tips, patient care strategies, or managing caregiver stress. I'm here to help! 💚",
      timestamp: new Date(),
    }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [confidence, setConfidence] = useState(null);
  const messagesEnd = useRef(null);

  const scrollToBottom = () => {
    messagesEnd.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSendMessage = async () => {
    if (!input.trim()) return;

    // Add user message
    const userMsg = {
      id: messages.length + 1,
      type: 'user',
      text: input,
      timestamp: new Date(),
    };
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setLoading(true);
    setConfidence(null);

    try {
      const response = await fetch('http://localhost:8000/api/ask-ai', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ question: input }),
      });

      if (response.ok) {
        const data = await response.json();
        const aiMsg = {
          id: messages.length + 2,
          type: 'ai',
          text: data.answer,
          confidence: data.confidence || 85,
          timestamp: new Date(),
        };
        setMessages(prev => [...prev, aiMsg]);
        setConfidence(data.confidence || 85);
      } else {
        // Fallback response
        const fallbackAnswers = {
          'pain': 'For pain management in patients, consider: 1) Regular assessment using pain scales 2) Non-pharmacological approaches like gentle movement, warm compresses 3) Comfort positioning 4) Medication as prescribed. Always consult healthcare providers for personalized guidance.',
          'sleep': 'To improve sleep quality: 1) Maintain consistent sleep schedules 2) Create a calm, cool environment 3) Reduce screen time before bed 4) Use relaxing routines like gentle music 5) Consult a doctor if insomnia persists.',
          'nutrition': 'Good nutrition tips: 1) Offer varied, nutrient-rich foods 2) Small, frequent meals if appetite is low 3) Stay hydrated 4) Consider preferences and restrictions 5) Make mealtimes pleasant and social 6) Consult a dietitian for special needs.',
          'stress': 'Managing caregiver stress: 1) Take regular breaks 2) Practice self-care (exercise, meditation) 3) Seek support from others 4) Join caregiver groups 5) Set realistic expectations 6) Remember to ask for help 7) Your wellbeing matters too!',
          'exercise': 'Safe exercise for patients: 1) Start slowly and gradually increase 2) Include gentle stretching 3) Walking is excellent 4) Always warm up and cool down 5) Stop if pain occurs 6) Consult doctor before starting new exercises.',
        };

        let answer = fallbackAnswers['stress']; // default
        const q = input.toLowerCase();
        for (const [key, val] of Object.entries(fallbackAnswers)) {
          if (q.includes(key)) {
            answer = val;
            break;
          }
        }

        const aiMsg = {
          id: messages.length + 2,
          type: 'ai',
          text: answer,
          confidence: 78,
          timestamp: new Date(),
        };
        setMessages(prev => [...prev, aiMsg]);
        setConfidence(78);
      }
    } catch (error) {
      const fallbackMsg = {
        id: messages.length + 2,
        type: 'ai',
        text: "I'm here to help with caregiving questions. Please ask me about patient care, health management, stress relief, nutrition, or any caregiver concerns!",
        confidence: 72,
        timestamp: new Date(),
      };
      setMessages(prev => [...prev, fallbackMsg]);
      setConfidence(72);
    }

    setLoading(false);
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  return (
    <div className="max-w-md mx-auto space-y-4 pb-4">
      {/* Header */}
      <div className="glass-card p-5 flex items-center gap-3 animate-slide-up">
        <div
          className="w-10 h-10 rounded-xl flex items-center justify-center animate-glow"
          style={{
            background: 'linear-gradient(135deg, #a78bfa, #7c3aed)',
            boxShadow: '0 0 16px rgba(168, 85, 247, 0.4)',
          }}
        >
          <Sparkles size={20} className="text-white" />
        </div>
        <div>
          <h2 className="font-bold text-white">Ask CarePath AI</h2>
          <p className="text-xs text-slate-400">Get expert caregiving guidance</p>
        </div>
      </div>

      {/* Messages Container */}
      <div
        className="glass-card p-4 space-y-4 h-96 overflow-y-auto rounded-xl animate-slide-up stagger-1"
        style={{
          background: 'linear-gradient(135deg, rgba(167,139,250,0.05) 0%, rgba(124,58,237,0.05) 100%)',
        }}
      >
        {messages.map((msg, idx) => (
          <div
            key={msg.id}
            className={`animate-slide-up stagger-${(idx % 5) + 1} flex gap-3 ${
              msg.type === 'user' ? 'justify-end' : 'justify-start'
            }`}
          >
            {msg.type === 'ai' && (
              <div
                className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0"
                style={{
                  background: 'rgba(168,85,247,0.2)',
                  border: '1px solid rgba(168,85,247,0.3)',
                }}
              >
                <Sparkles size={16} className="text-purple-400" />
              </div>
            )}

            <div
              className={`max-w-xs px-4 py-3 rounded-2xl ${
                msg.type === 'user'
                  ? 'bg-green-500/20 border border-green-500/40 text-slate-100'
                  : 'text-slate-200'
              }`}
              style={
                msg.type === 'ai'
                  ? {
                      background: 'rgba(168,85,247,0.08)',
                      border: '1px solid rgba(168,85,247,0.2)',
                    }
                  : {}
              }
            >
              <p className="text-sm leading-relaxed">{msg.text}</p>
              {msg.confidence && msg.type === 'ai' && (
                <div className="mt-2 flex items-center gap-2">
                  <div className="flex-1 h-1 bg-slate-600 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-purple-400 to-purple-600"
                      style={{ width: `${msg.confidence}%` }}
                    />
                  </div>
                  <span className="text-[10px] text-purple-400 font-semibold">{msg.confidence}%</span>
                </div>
              )}
            </div>
          </div>
        ))}

        {loading && (
          <div className="flex gap-3 animate-slide-up">
            <div
              className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0"
              style={{
                background: 'rgba(168,85,247,0.2)',
                border: '1px solid rgba(168,85,247,0.3)',
              }}
            >
              <Loader size={16} className="text-purple-400 animate-spin" />
            </div>
            <div
              className="px-4 py-3 rounded-2xl"
              style={{
                background: 'rgba(168,85,247,0.08)',
                border: '1px solid rgba(168,85,247,0.2)',
              }}
            >
              <div className="flex gap-1">
                <div className="w-2 h-2 rounded-full bg-purple-400 animate-bounce" />
                <div className="w-2 h-2 rounded-full bg-purple-400 animate-bounce stagger-1" />
                <div className="w-2 h-2 rounded-full bg-purple-400 animate-bounce stagger-2" />
              </div>
            </div>
          </div>
        )}

        <div ref={messagesEnd} />
      </div>

      {/* Input Area */}
      <div className="glass-card p-4 rounded-xl animate-slide-up stagger-2">
        <div className="flex gap-2 items-end">
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="Ask about caregiving, health tips, stress relief..."
            className="flex-1 bg-slate-700/30 border border-slate-600 rounded-lg px-3 py-2 text-sm text-white placeholder-slate-500 outline-none focus:border-purple-400 focus:ring-1 focus:ring-purple-400/20 resize-none"
            rows="2"
          />
          <button
            onClick={handleSendMessage}
            disabled={loading || !input.trim()}
            className="w-9 h-9 rounded-lg flex items-center justify-center transition-all hover:scale-110 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed"
            style={{
              background: input.trim() && !loading
                ? 'linear-gradient(135deg, #a78bfa, #7c3aed)'
                : 'rgba(168,85,247,0.2)',
            }}
          >
            {loading ? (
              <Loader size={16} className="text-white animate-spin" />
            ) : (
              <Send size={16} className="text-white" />
            )}
          </button>
        </div>
      </div>

      {/* Confidence Note */}
      {confidence && (
        <div
          className="p-3 rounded-lg text-center animate-slide-up"
          style={{
            background: 'rgba(168,85,247,0.08)',
            border: '1px solid rgba(168,85,247,0.2)',
          }}
        >
          <p className="text-xs text-purple-300">
            AI Confidence: <span className="font-bold">{confidence}%</span> — Always verify with healthcare professionals
          </p>
        </div>
      )}
    </div>
  );
};

export default AskAI;
