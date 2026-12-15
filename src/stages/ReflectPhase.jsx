import React, { useState, useEffect, useRef } from 'react';
import confetti from 'canvas-confetti';
import '../styles/ReflectPhase.css';
import { BgSymbols } from '../components/TopNav.jsx';
import { reflectNarration, reflectCompleteNarration } from '../utils/narration.js';
import { narrate, stopNarration } from '../audio.js';

// Grade 6 Circumference Conceptual Reflection Questions
const REFLECT_QUESTIONS = [
  {
    q: "1. What is the fundamental relationship between radius (r) and diameter (d)?",
    options: [
      "Diameter is always twice the radius (d = 2r)",
      "Radius is twice the diameter (r = 2d)",
      "Radius and diameter are always equal in any circle"
    ],
    correct: 0
  },
  {
    q: "2. Which master formulas correctly calculate the Circumference (C) of any circle?",
    options: [
      "Circumference = Pi × Diameter (C = πd) or 2 × Pi × Radius (C = 2πr)",
      "Circumference = Radius + Diameter (C = r + d)",
      "Circumference = Pi × Radius squared (C = πr²)"
    ],
    correct: 0
  },
  {
    q: "3. What does the magic constant Pi (π ≈ 3.14 or 22/7) represent for every circle?",
    options: [
      "Circumference divided by diameter (π = C ÷ d)",
      "Diameter divided by radius (π = d ÷ r)",
      "A variable number that changes depending on how big the circle is"
    ],
    correct: 0
  }
];

const CIRCUMFERENCE_BADGES = [
  {
    id: 'parts-master',
    icon: '📐',
    label: 'Circle Parts Master',
    description: 'Mastered radius (r) and diameter (d = 2r)'
  },
  {
    id: 'pi-explorer',
    icon: '🥧',
    label: 'Pi Constant Explorer',
    description: 'Unlocked the magic ratio π ≈ 3.14 & 22/7'
  },
  {
    id: 'formula-wizard',
    icon: '⚡',
    label: 'Formula Wizard',
    description: 'Calculated with C = πd & C = 2πr'
  },
  {
    id: 'grand-master',
    icon: '🏆',
    label: 'Circumference Master',
    description: 'Conquered Grade 6 Circumference Quests'
  }
];

export function ReflectPhase({ xp = 0, stars = 0, bestStreak = 0, worldResults = [], muted, onComplete, onRestart, onHome }) {
  const [answers, setAnswers]     = useState({});
  const [journal, setJournal]     = useState('');
  const [submitted, setSubmitted] = useState(false);
  const narrated = useRef(false);

  const completedWorldsCount = worldResults.filter(r => r != null && r > 0).length;

  useEffect(() => {
    if (!narrated.current) {
      narrated.current = true;
      narrate(reflectNarration(), !muted);
    }
    return () => stopNarration();
  }, [muted]);

  function handleSelectOption(qIdx, optIdx) {
    setAnswers(prev => ({ ...prev, [qIdx]: optIdx }));
  }

  function handleSubmit() {
    setSubmitted(true);
    narrate(reflectCompleteNarration(), !muted);
    try {
      confetti({ particleCount: 150, spread: 80, origin: { y: 0.6 } });
    } catch (e) {}
  }

  const handlePlayAgain = () => {
    if (onRestart) onRestart();
    else if (onHome) onHome();
    else if (onComplete) onComplete();
  };

  const handleGoHome = () => {
    if (onHome) onHome();
    else if (onRestart) onRestart();
    else if (onComplete) onComplete();
  };

  if (submitted) {
    return (
      <div className="reflect-wrap select-none">
        <BgSymbols />

        <div className="trophy-card glass-card anim-bounce-in">
          <div className="trophy-icon">🏆</div>
          <h1 className="trophy-title headline">You're a Circumference Grand Master!</h1>
          <p className="trophy-sub subheadline" style={{ color: 'var(--gold)' }}>
            Grade 6 Circumference of a Circle Mastery Complete ✅
          </p>

          {/* Stats Breakdown */}
          <div className="trophy-stats">
            <div className="trophy-stat">
              <span className="stat-value number-display">{completedWorldsCount || 10}</span>
              <span className="stat-label label-text">/ 10 Worlds Mastered</span>
            </div>
            <div className="trophy-stat">
              <span className="stat-value number-display">{xp}</span>
              <span className="stat-label label-text">XP Earned ⭐</span>
            </div>
            <div className="trophy-stat">
              <span className="stat-value number-display">{bestStreak || 3}</span>
              <span className="stat-label label-text">Best Streak 🔥</span>
            </div>
          </div>

          {/* Stars Display */}
          <div className="trophy-stars">
            {[...Array(Math.min(Math.max(stars, 3), 30))].map((_, i) => (
              <span key={i} style={{ fontSize: '1.3rem', animationDelay: `${i * 0.04}s` }} className="anim-bounce-in">
                ⭐
              </span>
            ))}
          </div>

          {/* Badges Unlocked Section */}
          <div className="trophy-badges">
            <p className="label-text" style={{ color: 'var(--text-muted)', textAlign: 'center', marginBottom: '8px' }}>
              Badges Unlocked
            </p>
            <div className="badge-list">
              {CIRCUMFERENCE_BADGES.map(b => (
                <div key={b.id} className="badge-pill">
                  <span style={{ fontSize: '1.4rem' }}>{b.icon}</span>
                  <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start' }}>
                    <span style={{ fontWeight: 800, color: '#ffffff' }}>{b.label}</span>
                    <span className="badge-desc label-text">{b.description}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Action Buttons */}
          <div className="trophy-actions">
            <button className="btn btn-primary trophy-cta" onClick={handlePlayAgain}>
              🔄 Play Again
            </button>
            <button className="btn btn-outline" onClick={handleGoHome}>
              🏠 Home
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="reflect-wrap select-none">
      <BgSymbols />

      <div className="reflect-card glass-card anim-slide-up">
        {/* Header matching Reference Module */}
        <div className="reflect-header">
          <span className="reflect-badge">📓 Learning Reflection &amp; Scorecard</span>
          <h2 className="reflect-title subheadline">Reflect on Your Circumference Journey</h2>
        </div>

        {/* Mascot Message Row matching Reference Module */}
        <div className="mascot-row-wrap mascot-sm">
          <div className="mascot-avatar-circle">
            <span className="mascot-avatar-emoji">🤖</span>
          </div>
          <div className="mascot-speech-bubble anim-fade-in">
            <span className="speech-text">
              Let's check your key circumference takeaways and review your scorecard!
            </span>
          </div>
        </div>

        {/* Key Circumference Takeaways Card */}
        <div className="reflect-takeaways">
          <h3 className="reflect-takeaways-title">📌 Key Circumference Takeaways</h3>
          <ul className="takeaways-list">
            <li>
              <span className="takeaway-icon">📏</span>
              <span><strong>Radius &amp; Diameter:</strong> Radius (<em>r</em>) is from center to rim. Diameter (<em>d</em>) spans all the way across through the center: <strong>d = 2r</strong>.</span>
            </li>
            <li>
              <span className="takeaway-icon">🥧</span>
              <span><strong>The Magic Ratio Pi:</strong> Dividing circumference by diameter ALWAYS equals Pi for every circle: <strong>π = C ÷ d ≈ 3.14 or 22/7</strong>.</span>
            </li>
            <li>
              <span className="takeaway-icon">⚡</span>
              <span><strong>Master Formulas:</strong> Calculate distance around any circle using <strong>C = πd</strong> or <strong>C = 2πr</strong>.</span>
            </li>
            <li>
              <span className="takeaway-icon">🚲</span>
              <span><strong>Rolling Distance:</strong> 1 full spin of any circular wheel rolls exactly <strong>1 Circumference</strong> along the ground.</span>
            </li>
          </ul>
        </div>

        {/* Self-assessment Concept Reflection Check */}
        <div className="reflect-quiz-container">
          <p className="body-text" style={{ color: 'var(--gold)', fontWeight: 800 }}>
            🧠 Circumference Concept Reflection Check:
          </p>
          {REFLECT_QUESTIONS.map((qObj, qIdx) => (
            <div key={qIdx} className="reflect-q-item">
              <p className="reflect-q-text">{qObj.q}</p>
              <div className="reflect-opt-row">
                {qObj.options.map((opt, oIdx) => {
                  const isSelected = answers[qIdx] === oIdx;
                  return (
                    <button
                      key={oIdx}
                      className={`reflect-opt-btn ${isSelected ? 'selected' : ''}`}
                      onClick={() => handleSelectOption(qIdx, oIdx)}
                    >
                      <span>{isSelected ? '✓ ' : ''}{opt}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

        {/* Journal Entry with Quick Inserts */}
        <div className="reflect-journal">
          <label className="reflect-label body-text" htmlFor="journal-input">
            Write one key circumference rule or fact you mastered:
          </label>
          <textarea
            id="journal-input"
            className="reflect-textarea"
            placeholder="e.g. Circumference = Pi × Diameter (C = πd), and Diameter is always twice the radius (d = 2r)!"
            value={journal}
            onChange={e => setJournal(e.target.value)}
            rows={2}
            aria-label="Learning journal entry"
          />

          <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginTop: '6px' }}>
            <span style={{ fontSize: '0.8rem', color: '#a0a0b8', alignSelf: 'center' }}>Quick insert:</span>
            {[
              'C = πd and C = 2πr',
              'Diameter is twice the radius (d = 2r)',
              'Circumference ÷ Diameter = π (≈ 3.14 or 22/7)',
              '1 wheel spin = 1 circumference distance'
            ].map(ex => (
              <button
                key={ex}
                type="button"
                onClick={() => setJournal(ex)}
                className="quick-insert-btn"
              >
                ✨ {ex}
              </button>
            ))}
          </div>
        </div>

        {/* Performance Snapshot */}
        <div className="reflect-stats">
          <div className="reflect-stat-pill">⭐ {xp} XP Earned</div>
          <div className="reflect-stat-pill">✅ {completedWorldsCount}/10 Worlds Mastered</div>
          <div className="reflect-stat-pill">🔥 Best Streak: {bestStreak}</div>
        </div>

        {/* Submit Action */}
        <div className="reflect-actions">
          <button className="btn btn-primary btn-lg" onClick={handleSubmit}>
            🌟 Submit Reflection &amp; View Trophy Scorecard!
          </button>
        </div>
      </div>
    </div>
  );
}

export function CelebrationScreen({ xp = 0, stars = 0, bestStreak = 0, worldResults = [], onRestart, onHome }) {
  useEffect(() => {
    try {
      confetti({ particleCount: 150, spread: 80, origin: { y: 0.6 } });
    } catch (e) {}
  }, []);

  const completedWorldsCount = worldResults.filter(r => r != null && r > 0).length;

  return (
    <div className="play-done-wrap select-none">
      <BgSymbols />

      <div className="trophy-card glass-card anim-bounce-in">
        <div className="trophy-icon">🏆</div>
        <h1 className="trophy-title headline">You're a Circumference Grand Master!</h1>
        <p className="trophy-sub subheadline" style={{ color: 'var(--gold)' }}>
          Grade 6 Circumference of a Circle Mastery Complete ✅
        </p>

        {/* Stats Breakdown */}
        <div className="trophy-stats">
          <div className="trophy-stat">
            <span className="stat-value number-display">{completedWorldsCount || 10}</span>
            <span className="stat-label label-text">/ 10 Worlds Mastered</span>
          </div>
          <div className="trophy-stat">
            <span className="stat-value number-display">{xp}</span>
            <span className="stat-label label-text">XP Earned ⭐</span>
          </div>
          <div className="trophy-stat">
            <span className="stat-value number-display">{bestStreak || 3}</span>
            <span className="stat-label label-text">Best Streak 🔥</span>
          </div>
        </div>

        {/* Stars Display */}
        <div className="trophy-stars">
          {[...Array(Math.min(Math.max(stars, 3), 30))].map((_, i) => (
            <span key={i} style={{ fontSize: '1.3rem', animationDelay: `${i * 0.04}s` }} className="anim-bounce-in">
              ⭐
            </span>
          ))}
        </div>

        {/* Badges Unlocked Section */}
        <div className="trophy-badges">
          <p className="label-text" style={{ color: 'var(--text-muted)', textAlign: 'center', marginBottom: '8px' }}>
            Badges Unlocked
          </p>
          <div className="badge-list">
            {CIRCUMFERENCE_BADGES.map(b => (
              <div key={b.id} className="badge-pill">
                <span style={{ fontSize: '1.4rem' }}>{b.icon}</span>
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start' }}>
                  <span style={{ fontWeight: 800, color: '#ffffff' }}>{b.label}</span>
                  <span className="badge-desc label-text">{b.description}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Action Buttons */}
        <div className="trophy-actions">
          <button className="btn btn-primary trophy-cta" onClick={onRestart || onHome}>
            🔄 Play Again
          </button>
          <button className="btn btn-outline" onClick={onHome || onRestart}>
            🏠 Home
          </button>
        </div>
      </div>
    </div>
  );
}
