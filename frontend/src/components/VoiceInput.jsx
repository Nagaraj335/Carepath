import React, { useState, useRef } from 'react';
import { Mic, Square, Info } from 'lucide-react';

const VoiceInput = ({ onComplete }) => {
  const [isRecording, setIsRecording] = useState(false);
  const [transcript, setTranscript] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);

  const handleRecord = () => {
    if (!isRecording) {
      setIsRecording(true);
      setTranscript('');
      setTimeout(() => {
        setTranscript("Today she slept poorly and skipped lunch. She seemed a bit tired but no pain.");
      }, 2500);
    } else {
      setIsRecording(false);
    }
  };

  const handleSubmit = async () => {
    setIsProcessing(true);
    setTimeout(() => {
      setIsProcessing(false);
      onComplete({});
    }, 1200);
  };

  return (
    <div className="glass-card p-8 max-w-md mx-auto text-center animate-slide-up">
      <h2 className="text-xl font-bold text-white mb-1">Voice Note</h2>
      <p className="text-slate-400 text-sm mb-8">Describe how the day went in your own words.</p>

      {/* Mic button with ripple rings */}
      <div className="relative w-28 h-28 mx-auto mb-6">
        {isRecording && (
          <>
            <div className="voice-ring" />
            <div className="voice-ring" />
            <div className="voice-ring" />
          </>
        )}
        <button
          onClick={handleRecord}
          className="relative w-28 h-28 rounded-full flex items-center justify-center transition-all duration-300 z-10"
          style={{
            background: isRecording
              ? 'linear-gradient(135deg,#ef4444,#dc2626)'
              : 'linear-gradient(135deg,#22c55e,#16a34a)',
            boxShadow: isRecording
              ? '0 0 0 0 rgba(239,68,68,0.4), 0 8px 32px rgba(239,68,68,0.35)'
              : '0 8px 32px rgba(34,197,94,0.35)',
          }}
        >
          {isRecording
            ? <Square size={30} fill="white" className="text-white" />
            : <Mic size={34} className="text-white" />
          }
        </button>
      </div>

      {isRecording && (
        <p className="text-red-400 font-semibold text-sm animate-pulse mb-4">
          🔴 Listening... tap to stop
        </p>
      )}

      {transcript && !isRecording && (
        <div
          className="text-left mb-6 p-4 rounded-xl animate-fade-in"
          style={{
            background: 'rgba(255,255,255,0.05)',
            border: '1px solid rgba(255,255,255,0.10)',
          }}
        >
          <p className="text-xs text-slate-400 uppercase tracking-widest font-semibold mb-2">Transcript</p>
          <p className="text-slate-300 text-sm italic leading-relaxed">"{transcript}"</p>
        </div>
      )}

      {transcript && !isRecording && (
        <button
          onClick={handleSubmit}
          disabled={isProcessing}
          className="btn-gradient w-full text-white font-semibold py-4 rounded-xl mb-4"
        >
          {isProcessing ? '🔍 Analyzing with AI...' : '✓ Save Voice Note'}
        </button>
      )}

      {!isRecording && !transcript && (
        <p className="text-slate-500 text-sm mb-6">Tap the mic to start recording</p>
      )}

      <div
        className="flex items-start gap-2 text-xs text-slate-500 text-left p-3 rounded-xl"
        style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.06)' }}
      >
        <Info size={14} className="shrink-0 mt-0.5 text-primary-500" />
        <p>AI will analyze this note to extract sleep, appetite, and mood signals — no form needed.</p>
      </div>
    </div>
  );
};

export default VoiceInput;
