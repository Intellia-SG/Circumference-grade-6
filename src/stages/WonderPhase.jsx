import React, { useEffect } from 'react';
import '../styles/WonderPhase.css';
import { BgSymbols } from '../components/TopNav.jsx';
import { wonderNarration } from '../utils/narration.js';
import { narrate, stopNarration } from '../audio.js';

export function WonderPhase({ muted, onNext }) {
  useEffect(() => {
    narrate(wonderNarration(), !muted);
    return () => stopNarration();
  }, [muted]);

  return (
    <div className="wonder-wrap select-none">
      <BgSymbols />

      <div className="wonder-content fade-in-up">
        <div className="wonder-card glass-card">
          {/* Glowing Phase Band */}
          <div className="phase-band phase-band--wonder" />

          <div className="wonder-stadium-icon" role="img" aria-label="Magnifying glass">
            🔍
          </div>

          <h2 className="wonder-title">
            How Far Does a Wheel Travel in One Spin?
          </h2>

          {/* Feature Stat Box */}
          <div className="wonder-number-display">
            <div className="wonder-num">
              Over 300 Meters!
            </div>
          </div>

          {/* Description */}
          <div className="wonder-question-card">
            <p className="wonder-q">
              Leo and Emma watched a giant Ferris wheel spin at the theme park. A wheel with a 100-meter diameter rolls over <span className="wonder-highlight">314 meters</span> in just one single turn!
            </p>
          </div>

          {/* Mascot Thinking Bubble */}
          <div className="wonder-mascot-row">
            <div className="intro-speech-bubble" style={{ fontSize: '0.98rem', padding: '8px 20px', borderRadius: '16px' }}>
              🤖 How can engineers calculate the exact distance around a circle before building it?
            </div>
          </div>

          {/* Action CTA */}
          <button onClick={onNext} className="btn btn-primary wonder-cta">
            <span>Explore the Story</span>
            <span>→</span>
          </button>
        </div>
      </div>
    </div>
  );
}
