import React from 'react';
import '../styles/ProgressMap.css';

export function BgSymbols() {
  const symbols = [
    { text: "π", top: "12%", left: "8%", size: "44px" },
    { text: "3.14", top: "25%", left: "85%", size: "34px" },
    { text: "C = 2πr", top: "72%", left: "14%", size: "26px" },
    { text: "r", top: "80%", left: "75%", size: "40px" },
    { text: "d = 2r", top: "45%", left: "92%", size: "24px" },
    { text: "22/7", top: "18%", left: "45%", size: "30px" },
    { text: "C = πd", top: "62%", left: "52%", size: "28px" },
    { text: "360°", top: "88%", left: "38%", size: "32px" }
  ];

  return (
    <div className="floating-bg-container" aria-hidden="true">
      {symbols.map((s, idx) => (
        <span
          key={idx}
          className="floating-bg-item"
          style={{
            top: s.top,
            left: s.left,
            fontSize: s.size,
            animationDelay: `${idx * 2.2}s`
          }}
        >
          {s.text}
        </span>
      ))}
    </div>
  );
}

const PHASES = [
  { key: 'wonder',   num: '01', icon: '🔍', label: 'Wonder'   },
  { key: 'story',    num: '02', icon: '📖', label: 'Story'    },
  { key: 'simulate', num: '03', icon: '🧪', label: 'Simulate' },
  { key: 'practice', num: '04', icon: '🎮', label: 'Practice' },
  { key: 'reflect',  num: '05', icon: '📝', label: 'Reflect'  },
];

export function TopNav({ phase, completed = {}, muted, onToggleMute, onHome, onGoPhase, slideInfo }) {
  const currentPhaseKey = phase === 'practice-quiz' || phase === 'practice-worlds' ? 'practice' : phase;

  return (
    <header className="app-header">
      {/* Home button on the left */}
      <button className="home-btn" onClick={onHome} aria-label="Home">
        <span className="home-icon">🏠</span>
        <span className="home-text">Home</span>
      </button>

      {/* Centered Progress Map and Audio Toggle */}
      <div className="header-progress">
        <nav className="progress-bar-nav" role="navigation" aria-label="Learning journey phases">
          <div className="progress-bar-pill">
            {PHASES.map((p, i) => {
              const isActive    = currentPhaseKey === p.key;
              const isCompleted = completed[p.key];

              return (
                <React.Fragment key={p.key}>
                  <div
                    className={`step-item ${isActive ? 'active' : ''} ${isCompleted ? 'completed' : ''}`}
                    onClick={() => onGoPhase && onGoPhase(p.key)}
                    role="button"
                    tabIndex={0}
                    aria-label={`Go to ${p.label} phase`}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        onGoPhase && onGoPhase(p.key);
                      }
                    }}
                  >
                    <span className={`step-circle ${isCompleted ? 'circle-done' : isActive ? 'circle-active' : 'circle-idle'}`}>
                      {isCompleted ? '✓' : p.num}
                    </span>
                    <span className="step-label">
                      <span className="step-label-icon">{p.icon}</span> {p.label}
                    </span>
                  </div>
                  {i < PHASES.length - 1 && <span className="step-divider">—</span>}
                </React.Fragment>
              );
            })}
          </div>

          {/* Audio toggle button */}
          <button
            className="audio-btn"
            onClick={onToggleMute}
            aria-label={muted ? 'Unmute audio' : 'Mute audio'}
            title={muted ? 'Unmute audio' : 'Mute audio'}
          >
            {muted ? '🔇' : '🔊'}
          </button>
        </nav>
      </div>
    </header>
  );
}
