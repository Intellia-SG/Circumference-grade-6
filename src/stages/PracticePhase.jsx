import React, { useState, useEffect, useRef } from 'react';
import '../styles/PlayPhase.css';
import '../styles/QuestionRenderer.css';
import { BgSymbols } from '../components/TopNav.jsx';
import { PRACTICE_WORLDS, makeQuestion } from '../mathData.js';
import { CircleDiagram } from '../components/CircleDiagram.jsx';
import { cheer, instruct, narrate, stopNarration } from '../audio.js';
import { AUDIO_MAP } from '../audioMap.js';

/* =========================================================================
   PRACTICE WORLD SELECT GRID (COMPACT SINGLE-VIEWPORT FIT)
   ========================================================================= */
export function PracticeWorldSelect({ worldResults, onPlay, onGoReflect }) {
  const totalStars = worldResults.reduce((a, b) => a + (b || 0), 0);

  // Check if ALL 10 worlds have been completed with at least 1 star (at least 4/10 correct)
  const allWorldsCompleted = worldResults.length === 10 && worldResults.every(r => r != null && r > 0);

  return (
    <div className="play-map-wrap select-none">
      <BgSymbols />

      <div className="play-map-card glass-card fade-in-up">
        {/* Phase Band */}
        <div className="phase-band phase-band--play mb-1" />

        {/* Top Title & Stars Summary */}
        <div className="w-full flex items-center justify-between flex-wrap gap-2 px-1">
          <div>
            <h2 className="text-lg sm:text-2xl font-display font-black text-emerald-300 m-0 leading-tight">
              Circumference Game Worlds
            </h2>
            <span className="text-xs sm:text-sm font-bold text-slate-300">
              10 Themed Worlds · Need 4/10 Correct to Unlock Next World
            </span>
          </div>

          <div className="flex items-center gap-2 sm:gap-3">
            <div className="bg-[#10072a] border border-emerald-400/40 rounded-full px-3 sm:px-4 py-1 flex items-center gap-1.5 shadow">
              <span className="text-amber-400 text-sm sm:text-base">⭐</span>
              <span className="font-display font-black text-white text-xs sm:text-sm">
                {totalStars} / 30
              </span>
            </div>

            {allWorldsCompleted && (
              <button
                onClick={onGoReflect}
                className="btn btn-primary btn-sm animate-bounce"
              >
                Go to Reflect 📝
              </button>
            )}
          </div>
        </div>

        {/* 10 Worlds Grid (Compact, Guaranteed Single-Viewport Fit) */}
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5 sm:gap-3 w-full my-auto">
          {PRACTICE_WORLDS.map((w, idx) => {
            const isUnlocked = idx === 0 || (worldResults[idx - 1] != null && worldResults[idx - 1] > 0);
            const stars = worldResults[idx];

            return (
              <div
                key={w.id}
                onClick={() => isUnlocked && onPlay(idx)}
                className={`p-2.5 sm:p-3 rounded-2xl border-2 flex flex-col items-center justify-between text-center transition-all duration-200 min-h-[105px] sm:min-h-[120px] ${
                  isUnlocked
                    ? 'bg-[#14082c]/95 border-emerald-400/40 hover:border-emerald-300 hover:scale-[1.03] cursor-pointer shadow-lg'
                    : 'bg-[#100724]/40 border-white/10 opacity-50 cursor-not-allowed'
                }`}
              >
                <div className="w-full flex items-center justify-between text-xs font-black text-slate-300">
                  <span className="bg-white/10 px-1.5 py-0.5 rounded">W{idx + 1}</span>
                  <span className="text-emerald-300 font-mono">{w.range}</span>
                </div>

                <span className="text-3xl sm:text-4xl my-0.5 drop-shadow">{isUnlocked ? w.icon : "🔒"}</span>

                <span className="font-display font-black text-white text-xs sm:text-sm leading-tight line-clamp-1">
                  {w.name}
                </span>

                <div className="mt-0.5">
                  {isUnlocked ? (
                    stars != null && stars > 0 ? (
                      <span className="text-amber-400 text-xs sm:text-sm font-black tracking-wider">
                        {"★".repeat(stars)}{"☆".repeat(3 - stars)}
                      </span>
                    ) : (
                      <span className="text-emerald-400 text-xs font-black">Play →</span>
                    )
                  ) : (
                    <span className="text-slate-400 text-[10px] font-bold">Locked</span>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

/* =========================================================================
   PRACTICE QUIZ COMPONENT (SINGLE-VIEWPORT HUD + OPTIONS GRID)
   ========================================================================= */
export function PracticeQuiz({ worldIndex, muted, addXp, onFinish }) {
  const world = PRACTICE_WORLDS[worldIndex];
  const [qIndex, setQIndex] = useState(0);
  const [qData, setQData] = useState(() => makeQuestion(worldIndex));
  const [selectedIdx, setSelectedIdx] = useState(null);
  const [lives, setLives] = useState(3);
  const [streak, setStreak] = useState(0);
  const [correctCount, setCorrectCount] = useState(0);
  const [popupState, setPopupState] = useState(null);

  const timerRef = useRef(null);

  useEffect(() => {
    const data = makeQuestion(worldIndex, qIndex);
    setQData(data);
    setSelectedIdx(null);
    setPopupState(null);
    if (data && data.key && AUDIO_MAP[data.key]) {
      narrate(AUDIO_MAP[data.key], !muted);
    } else {
      const key = `world_${worldIndex}`;
      if (AUDIO_MAP[key]) narrate(AUDIO_MAP[key], !muted);
    }
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
      stopNarration();
    };
  }, [qIndex, worldIndex, muted]);

  const restartQuiz = () => {
    setQIndex(0);
    setLives(3);
    setStreak(0);
    setCorrectCount(0);
    setSelectedIdx(null);
    setPopupState(null);
    setQData(makeQuestion(worldIndex, 0));
  };

  const handleOptionClick = (idx) => {
    if (selectedIdx != null || lives <= 0 || popupState != null) return;

    setSelectedIdx(idx);
    const isCorrect = idx === qData.correctIndex;

    let updatedLives = lives;
    let updatedCorrectCount = correctCount;

    if (isCorrect) {
      updatedCorrectCount = correctCount + 1;
      setCorrectCount(updatedCorrectCount);
      setStreak(s => s + 1);
      addXp(10);
      cheer("Correct! Excellent circumference math!");
      setPopupState({
        type: 'correct',
        title: 'Correct! 🎉',
        text: qData.explanation
      });
    } else {
      updatedLives = lives - 1;
      setLives(updatedLives);
      setStreak(0);
      instruct("Not quite!");
      setPopupState({
        type: 'incorrect',
        title: 'Not quite!',
        text: `Solution: ${qData.explanation}`
      });
    }

    timerRef.current = setTimeout(() => {
      setPopupState(null);
      if (updatedLives > 0) {
        if (qIndex < 9) {
          setQIndex(i => i + 1);
        } else {
          let stars = 0;
          if (updatedCorrectCount >= 8) stars = 3;
          else if (updatedCorrectCount >= 6) stars = 2;
          else if (updatedCorrectCount >= 4) stars = 1;
          onFinish(worldIndex, stars);
        }
      }
    }, 1000);
  };

  const isGameOver = lives <= 0;
  const progressPercent = Math.round(((qIndex + 1) / 10) * 100);

  return (
    <div className="play-wrap select-none">
      <BgSymbols />

      {/* Center 1-Second Animated Pop-up Overlay */}
      {popupState && !isGameOver && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4 fade-in-up">
          <div className={`w-80 sm:w-96 rounded-2xl p-5 shadow-2xl flex flex-col items-center text-center border-2 border-white/20 scale-105 transition-all ${
            popupState.type === 'correct'
              ? 'bg-gradient-to-b from-emerald-600 to-green-800 text-white shadow-[0_0_40px_rgba(52,211,153,0.5)]'
              : 'bg-gradient-to-b from-rose-600 to-red-800 text-white shadow-[0_0_40px_rgba(244,63,94,0.5)]'
          }`}>
            <span className="text-5xl mb-2 drop-shadow animate-bounce">
              {popupState.type === 'correct' ? '🎉' : '🥺'}
            </span>
            <h3 className="font-display font-black text-2xl text-white mb-1">
              {popupState.title}
            </h3>
            <p className="font-bold text-sm text-slate-100 leading-relaxed">
              {popupState.text}
            </p>
          </div>
        </div>
      )}

      <div className="w-full max-w-3xl flex flex-col items-center fade-in-up">
        {/* Top HUD Compact Bar */}
        <div className="play-top-bar">
          <div className="play-topic-compact">
            <button
              onClick={() => onFinish(worldIndex, null)}
              className="topic-mini-btn"
            >
              ← Worlds
            </button>
            <span className="topic-name">
              <span>⭐</span> {world.name}
            </span>
          </div>

          <div className="play-hud-compact">
            <div className="hud-pill-mini">
              ⭐ {correctCount * 10}
            </div>
            <div className="flex items-center gap-1">
              {[1, 2, 3].map(h => (
                <span key={h} className="text-base sm:text-lg">
                  {h <= lives ? "❤️" : "🖤"}
                </span>
              ))}
            </div>
            <div className="hud-pill-mini">
              🔥 {streak}x
            </div>
            <div className="hud-pill-mini q-num">
              Q {qIndex + 1}/10
            </div>
          </div>
        </div>

        {/* Progress Line */}
        <div className="play-progress-line">
          <div
            className="play-progress-fill"
            style={{ width: `${progressPercent}%` }}
          />
        </div>

        {/* Game Over Screen */}
        {isGameOver ? (
          <div className="w-full glass-card p-6 flex flex-col items-center justify-center text-center gap-3 fade-in-up my-auto">
            <span className="text-5xl drop-shadow">🥺</span>
            <h3 className="font-display font-black text-rose-500 text-2xl">Out of Hearts!</h3>
            <p className="font-bold text-slate-200 text-sm max-w-md leading-relaxed">
              Robo says: "No worries! Let's practice some more. Try again to master this world!"
            </p>
            <div className="flex items-center gap-3 mt-1">
              <button
                onClick={restartQuiz}
                className="btn btn-primary btn-sm"
              >
                🔁 Retry World
              </button>
              <button
                onClick={() => onFinish(worldIndex, 0)}
                className="btn btn-outline btn-sm"
              >
                🚪 Quit World
              </button>
            </div>
          </div>
        ) : (
          /* Main Question Card */
          <div className="w-full glass-card p-4 sm:p-5 flex flex-col items-center gap-2.5 relative">
            {/* Rule Pill Badge */}
            <div className="bg-gradient-to-r from-amber-400 to-yellow-300 text-slate-950 font-display font-black text-xs px-4 py-1 rounded-full shadow absolute -top-3 uppercase tracking-wider">
              ✦ CIRCLE RULE
            </div>

            {/* SVG Visual Diagram Cleanly Proportioned */}
            <div className="mt-1 shrink-0">
              <CircleDiagram diagramData={qData.diagramData} size={105} />
            </div>

            {/* Question Text */}
            <p className="font-display font-black text-white text-base sm:text-lg md:text-xl max-w-2xl text-center leading-snug">
              {qData.prompt}
            </p>

            {/* 4 Options Grid */}
            <div className="options-grid mt-1">
              {qData.options.map((opt, idx) => {
                let optState = "";
                if (selectedIdx != null) {
                  if (idx === qData.correctIndex) optState = "correct";
                  else if (idx === selectedIdx) optState = "wrong";
                  else optState = "disabled";
                }

                return (
                  <button
                    key={idx}
                    disabled={selectedIdx != null}
                    onClick={() => handleOptionClick(idx)}
                    className={`option-btn ${optState}`}
                  >
                    {opt}
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
