import React, { useState, useEffect } from 'react';
import { subscribeSubtitles, speakSegment } from '../audio.js';

export function NarrationBanner() {
  const [narration, setNarration] = useState({ text: '', isPlaying: false });

  useEffect(() => {
    const unsubscribe = subscribeSubtitles((state) => {
      setNarration(state);
    });
    return unsubscribe;
  }, []);

  if (!narration.text) return null;

  return (
    <div className="fixed bottom-3 left-1/2 -translate-x-1/2 w-[94%] max-w-3xl z-50 pointer-events-auto fade-in-up">
      <div className="bg-[#0b0520]/95 border-2 border-amber-400/60 rounded-2xl p-2.5 sm:p-3 shadow-[0_0_30px_rgba(250,204,21,0.45)] backdrop-blur-md flex items-center justify-between gap-3">
        {/* Voice Icon */}
        <div className="flex items-center gap-2.5 shrink-0">
          <div className={`w-9 h-9 rounded-full flex items-center justify-center text-lg font-bold transition-all ${
            narration.isPlaying 
              ? 'bg-amber-400 text-slate-950 animate-pulse shadow-[0_0_15px_rgba(250,204,21,0.85)] scale-105' 
              : 'bg-white/15 text-slate-200'
          }`}>
            {narration.isPlaying ? '🔊' : '🗣️'}
          </div>
          <span className="text-xs font-display font-900 text-amber-300 tracking-wider uppercase hidden sm:inline">
            Voice Narration
          </span>
        </div>

        {/* Center Narration Subtitle Text */}
        <p className="text-slate-100 text-xs sm:text-sm md:text-base font-extrabold text-center flex-1 leading-snug drop-shadow-sm px-2 font-sans line-clamp-2">
          "{narration.text}"
        </p>

        {/* Replay Audio Button */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            onClick={() => speakSegment({ text: narration.text })}
            title="Replay Voice Narration"
            className="w-8 h-8 rounded-xl bg-purple-900/90 hover:bg-purple-800 border border-purple-400/50 text-amber-300 flex items-center justify-center text-sm cursor-pointer transition hover:scale-105 shadow-md"
          >
            🔁
          </button>
        </div>
      </div>
    </div>
  );
}
