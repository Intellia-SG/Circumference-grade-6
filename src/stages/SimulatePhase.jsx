import React, { useState, useEffect, useRef } from 'react';
import '../styles/SimulatePhase.css';
import '../styles/Stations.css';
import { BgSymbols } from '../components/TopNav.jsx';
import { AUDIO_MAP } from '../audioMap.js';
import { narrate, cheer, stopNarration } from '../audio.js';

const STATION_ACTIVITIES = {
  1: [
    {
      id: 1,
      title: "Activity 1: Bicycle Tire Tread",
      desc: "Adjust the bike wheel's radius, then roll it 1 full turn to watch its tread unroll flat along the ruler!",
      radius: 7,
      minR: 3,
      maxR: 14,
      piVal: "22/7",
      unit: "cm",
      icon: "🚲",
      type: "wheel",
      hint: "1 full turn covers a straight distance equal to its circumference: C = 2 × π × r!"
    },
    {
      id: 2,
      title: "Activity 2: Watermelon Ribbon",
      desc: "Chef Mario wraps ribbon around a watermelon slice. Change the radius and roll to measure its outer edge!",
      radius: 10,
      minR: 4,
      maxR: 14,
      piVal: "3.14",
      unit: "cm",
      icon: "🍉",
      type: "watermelon",
      hint: "Notice that Unrolled Length ÷ Diameter is always right around 3.14 (π)!"
    },
    {
      id: 3,
      title: "Activity 3: Ferris Wheel Outer Rim",
      desc: "Engineers string lights around a giant Ferris wheel. Adjust the radius and spin 1 full turn to unroll the cable!",
      radius: 14,
      minR: 7,
      maxR: 21,
      piVal: "22/7",
      unit: "m",
      icon: "🎡",
      type: "ferris",
      hint: "When r = 14 m and π = 22/7, C = 2 × (22/7) × 14 = 88 meters!"
    }
  ],
  2: [
    {
      id: 1,
      title: "Activity 1: Circular Flower Bed Fence",
      desc: "Pick a diameter and Pi value, predict the fence length, then watch 3.14 diameters wrap around the rim!",
      diameter: 14,
      useFraction: true,
      unit: "m",
      icon: "🌺",
      type: "flower",
      hint: "Multiply Diameter by Pi: C = π × d. With d = 14 and π = 22/7: (22/7) × 14 = 44 m!"
    },
    {
      id: 2,
      title: "Activity 2: Wall Clock Gold Border",
      desc: "A clockmaker fits gold trim around a clock (d = 20 cm). Predict C = 3.14 × d and test by wrapping diameters!",
      diameter: 20,
      useFraction: false,
      unit: "cm",
      icon: "⏰",
      type: "clock",
      hint: "With d = 20 and π = 3.14: 3.14 × 20 = 62.8 cm!"
    },
    {
      id: 3,
      title: "Activity 3: Running Track Circular Turn",
      desc: "Athletes sprint around a stadium track (d = 70 m). Test C = π × d and see how 3.14 diameters equal 1 lap!",
      diameter: 70,
      useFraction: true,
      unit: "m",
      icon: "🏃",
      type: "track",
      hint: "With d = 70 and π = 22/7: (22/7) × 70 = 220 meters!"
    }
  ],
  3: [
    {
      id: 1,
      title: "Activity 1: Measuring a Tree Trunk",
      desc: "A forester measures around a tree trunk (C = 44 cm, π = 22/7). Adjust the probe slider or type d to match!",
      givenC: 44,
      piVal: "22/7",
      targetD: 14,
      defaultProbe: 8,
      minProbe: 2,
      maxProbe: 28,
      stepProbe: 1,
      ask: "diameter (d)",
      unit: "cm",
      icon: "🌲",
      type: "tree",
      hint: "Work backwards: d = C ÷ π = 44 ÷ (22/7) = 44 × 7 ÷ 22."
    },
    {
      id: 2,
      title: "Activity 2: Swimming Pool Safety Rope",
      desc: "A lifeguard measures a pool's outer rope (C = 62.8 m, π = 3.14). Probe different radii to match 62.8 m!",
      givenC: 62.8,
      piVal: "3.14",
      targetD: 10,
      defaultProbe: 6,
      minProbe: 2,
      maxProbe: 20,
      stepProbe: 1,
      ask: "radius (r)",
      unit: "m",
      icon: "🏊",
      type: "pool",
      hint: "Work backwards: r = C ÷ (2 × π) = 62.8 ÷ (2 × 3.14) = 62.8 ÷ 6.28."
    },
    {
      id: 3,
      title: "Activity 3: Giant Gold Coin Edge",
      desc: "A curator measures a ceremonial gold coin (C = 88 cm, π = 22/7). Find its unknown diameter (d)!",
      givenC: 88,
      piVal: "22/7",
      targetD: 28,
      defaultProbe: 14,
      minProbe: 7,
      maxProbe: 42,
      stepProbe: 1,
      ask: "diameter (d)",
      unit: "cm",
      icon: "🪙",
      type: "coin",
      hint: "Divide Circumference by Pi: d = 88 ÷ (22/7) = 88 × 7 ÷ 22."
    }
  ]
};

const STATIONS = [
  { id: 1, name: "Station 1: String Wrap & Roll", icon: "🎗️" },
  { id: 2, name: "Station 2: Diameter Wrap Lab", icon: "📐" },
  { id: 3, name: "Station 3: Inverse Probe Lab", icon: "🧩" }
];

function formatNum(val) {
  const rounded = Math.round(val * 100) / 100;
  return Number.isInteger(rounded) ? String(rounded) : rounded.toFixed(2).replace(/\.?0+$/, '');
}

export function SimulatePhase({ muted, onNext }) {
  const [station, setStation] = useState(1);
  const [actIdx, setActIdx] = useState(0);

  // Station 1 State
  const [customRadius, setCustomRadius] = useState(7);
  const [unrollProgress, setUnrollProgress] = useState(0);
  const [isRolling, setIsRolling] = useState(false);

  // Station 2 State
  const [customDiameter, setCustomDiameter] = useState(14);
  const [useFraction, setUseFraction] = useState(true);
  const [wrapProgress, setWrapProgress] = useState(0);
  const [isWrapping, setIsWrapping] = useState(false);
  const [predictInput, setPredictInput] = useState('');
  const [predictFeedback, setPredictFeedback] = useState(null);

  // Station 3 State
  const [probeVal, setProbeVal] = useState(8);
  const [reverseAnswer, setReverseAnswer] = useState('');
  const [reverseFeedback, setReverseFeedback] = useState(null);
  const [showHint, setShowHint] = useState(false);

  const animRef = useRef(null);
  const currentActivity = STATION_ACTIVITIES[station][actIdx];

  const cancelAnim = () => {
    if (animRef.current) {
      cancelAnimationFrame(animRef.current);
      animRef.current = null;
    }
    setIsRolling(false);
    setIsWrapping(false);
  };

  useEffect(() => {
    cancelAnim();
    setUnrollProgress(0);
    setWrapProgress(0);
    setPredictInput('');
    setPredictFeedback(null);
    setReverseAnswer('');
    setReverseFeedback(null);
    setShowHint(false);

    if (station === 1) {
      setCustomRadius(currentActivity.radius);
    } else if (station === 2) {
      setCustomDiameter(currentActivity.diameter);
      setUseFraction(currentActivity.useFraction);
    } else if (station === 3) {
      setProbeVal(currentActivity.defaultProbe);
    }

    const key = `sim_${station}_${actIdx + 1}`;
    if (AUDIO_MAP[key]) narrate(AUDIO_MAP[key], !muted);
    return () => {
      cancelAnim();
      stopNarration();
    };
  }, [station, actIdx, muted]);

  // Station 1 Calculations
  const piNum1 = currentActivity.piVal === "22/7" ? 22 / 7 : 3.14;
  const computedC1 = Number((2 * piNum1 * customRadius).toFixed(2));
  const currentRolledDist = Number((computedC1 * unrollProgress).toFixed(2));
  const currentRatio1 = customRadius > 0 ? (currentRolledDist / (customRadius * 2)) : 0;

  // Station 2 Calculations
  const piNum2 = useFraction ? 22 / 7 : 3.14;
  const computedC2 = Number((piNum2 * customDiameter).toFixed(2));
  const wrappedDiameters = wrapProgress * piNum2;
  const wrappedLength2 = Number((wrapProgress * computedC2).toFixed(2));

  // Station 3 Calculations
  const isAskingRadius = currentActivity.ask?.includes("radius");
  const piNum3 = currentActivity.piVal === "22/7" ? 22 / 7 : 3.14;
  const probeC3 = isAskingRadius
    ? Number((2 * piNum3 * probeVal).toFixed(2))
    : Number((piNum3 * probeVal).toFixed(2));
  const probeDiff = Number((probeC3 - (currentActivity.givenC || 0)).toFixed(2));

  // Smooth Animation Runners
  const runRollAnimation = () => {
    cancelAnim();
    setIsRolling(true);
    setUnrollProgress(0);
    const start = performance.now();
    const duration = 1500;

    const tick = (now) => {
      const t = Math.min(1, (now - start) / duration);
      const eased = t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
      setUnrollProgress(eased);
      if (t < 1) {
        animRef.current = requestAnimationFrame(tick);
      } else {
        setIsRolling(false);
        animRef.current = null;
        cheer("Awesome! Ribbon unrolled flat along the ruler!");
      }
    };
    animRef.current = requestAnimationFrame(tick);
  };

  const runWrapAnimation = (onCompleteCheer = false) => {
    cancelAnim();
    setIsWrapping(true);
    setWrapProgress(0);
    const start = performance.now();
    const duration = 1600;

    const tick = (now) => {
      const t = Math.min(1, (now - start) / duration);
      const eased = t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
      setWrapProgress(eased);
      if (t < 1) {
        animRef.current = requestAnimationFrame(tick);
      } else {
        setIsWrapping(false);
        animRef.current = null;
        if (onCompleteCheer) {
          cheer("Correct! Excellent circumference math!");
        }
      }
    };
    animRef.current = requestAnimationFrame(tick);
  };

  const handlePredictCheck = () => {
    const num = parseFloat(predictInput);
    if (Number.isNaN(num)) {
      setPredictFeedback({
        success: false,
        text: "Enter your estimate first, or click 'Wrap Diameters'!"
      });
      return;
    }
    const diff = Math.abs(num - computedC2);
    if (diff <= 0.25) {
      setPredictFeedback({
        success: true,
        text: `🎉 Spot on! ${useFraction ? '22/7' : '3.14'} × ${customDiameter} = ${formatNum(computedC2)} ${currentActivity.unit}!`
      });
      runWrapAnimation(true);
    } else {
      setPredictFeedback({
        success: false,
        text: `Not quite (${num} ${currentActivity.unit}). Try ${useFraction ? '22/7' : '3.14'} × ${customDiameter}, then watch the wrap!`
      });
      runWrapAnimation(false);
    }
  };

  const handleReverseCheck = (valToCheck) => {
    const raw = valToCheck !== undefined ? valToCheck : reverseAnswer;
    const num = parseFloat(raw);
    if (Number.isNaN(num)) {
      setReverseFeedback({
        success: false,
        text: `Slide the test circle or enter a number for ${currentActivity.ask}!`
      });
      return;
    }
    if (Math.abs(num - currentActivity.targetD) < 0.01) {
      setProbeVal(currentActivity.targetD);
      setReverseAnswer(String(currentActivity.targetD));
      setReverseFeedback({
        success: true,
        text: `🎉 Exact match! ${currentActivity.ask} = ${currentActivity.targetD} ${currentActivity.unit}!`
      });
      cheer("Awesome reverse engineering!");
    } else {
      const testC = isAskingRadius ? 2 * piNum3 * num : piNum3 * num;
      const comparison = testC < currentActivity.givenC ? "too small" : "too large";
      setReverseFeedback({
        success: false,
        text: `With ${num} ${currentActivity.unit}, C = ${formatNum(testC)} ${currentActivity.unit} (${comparison}). Try adjusting!`
      });
    }
  };

  const nextActivity = () => {
    if (actIdx < 2) {
      setActIdx(i => i + 1);
    } else if (station < 3) {
      setStation(s => s + 1);
      setActIdx(0);
    } else {
      onNext();
    }
  };

  const prevActivity = () => {
    if (actIdx > 0) {
      setActIdx(i => i - 1);
    } else if (station > 1) {
      setStation(s => s - 1);
      setActIdx(2);
    }
  };

  // Large SVG Geometry: Station 1 (720 x 400)
  const s1Min = currentActivity.minR || 3;
  const s1Max = currentActivity.maxR || 14;
  const s1Rpx = 52 + ((customRadius - s1Min) / (s1Max - s1Min)) * 24; // 52..76 px
  const s1CircumPx = 2 * Math.PI * s1Rpx; // max 477 px
  const s1StartX = 115;
  const s1GroundY = 295;
  const s1IsStationary = currentActivity.type === 'ferris';
  const s1Cx = s1IsStationary ? s1StartX : s1StartX + unrollProgress * s1CircumPx;
  const s1Cy = s1GroundY - s1Rpx;
  const s1RotDeg = unrollProgress * 360;
  const s1UnrolledEndX = s1StartX + unrollProgress * s1CircumPx;

  // Large SVG Geometry: Station 2 (720 x 400)
  const s2Rpx = 86 + ((customDiameter - 7) / (70 - 7)) * 46; // 86..132 px
  const s2Cx = 215;
  const s2Cy = 200;
  const s2RingR = s2Rpx + 15;
  const s2RingCircum = 2 * Math.PI * s2RingR;
  const s2Arc1 = (Math.min(wrappedDiameters, 1) / piNum2) * s2RingCircum;
  const s2Arc2 = (Math.max(0, Math.min(wrappedDiameters - 1, 1)) / piNum2) * s2RingCircum;
  const s2Arc3 = (Math.max(0, Math.min(wrappedDiameters - 2, 1)) / piNum2) * s2RingCircum;
  const s2Arc4 = (Math.max(0, wrappedDiameters - 3) / piNum2) * s2RingCircum;

  // Large SVG Geometry: Station 3 (720 x 400)
  const s3TargetRpx = 112;
  const s3Scale = Math.max(0.36, Math.min(1.24, probeVal / (currentActivity.targetD || 14)));
  const s3ProbeRpx = s3TargetRpx * s3Scale;
  const s3Matched = Math.abs(probeDiff) < 0.25;

  return (
    <div className="sim-wrap select-none">
      <BgSymbols />

      <div className="sim-card glass-card fade-in-up">
        {/* Top Stations Tab Bar */}
        <div className="sim-tabs" role="tablist">
          <div className="sim-tabs-group">
            {STATIONS.map((st) => (
              <button
                key={st.id}
                role="tab"
                aria-selected={station === st.id}
                className={`sim-tab ${station === st.id ? 'active' : ''}`}
                onClick={() => {
                  setStation(st.id);
                  setActIdx(0);
                }}
              >
                <span className="tab-icon">{st.icon}</span>
                <span>{st.name}</span>
              </button>
            ))}
          </div>

          <span className="sim-lab-badge">
            Simulation Lab • Station {station} of 3
          </span>
        </div>

        {/* Station Content Area */}
        <div className="sim-station-area" role="tabpanel" key={`${station}-${actIdx}`}>
          <div className="station-wrap">
            {/* Station Header */}
            <div className="station-header">
              <div className="station-title-group">
                <div className="station-icon-badge">{currentActivity.icon}</div>
                <h3 className="station-title">{currentActivity.title}</h3>
              </div>

              <div className="station-header-right">
                <div className="step-roadmap">
                  <span className="step-badge">1. Adjust</span>
                  <span className="text-slate-400 font-bold">→</span>
                  <span className="step-badge">2. Simulate</span>
                  <span className="text-slate-400 font-bold">→</span>
                  <span className="step-badge">3. Discover</span>
                </div>

                <div className="station-target-box">
                  <span className="station-target-label">Activity</span>
                  <span className="station-target-num">{actIdx + 1} / 3</span>
                </div>
              </div>
            </div>

            {/* Main 2-Column Simulation Lab Stage */}
            <div className="sim-lab-grid">
              {/* LEFT: HUGE Interactive Visual Canvas */}
              <div className="sim-canvas-panel">
                {/* Compact 1-row Telemetry HUD */}
                {station === 1 && (
                  <div className="sim-hud-strip">
                    <div className="sim-hud-tile highlight-cyan">
                      <span className="sim-hud-label">Diameter (d):</span>
                      <span className="sim-hud-value">{customRadius * 2} {currentActivity.unit}</span>
                    </div>
                    <div className="sim-hud-tile highlight-gold">
                      <span className="sim-hud-label">Rolled:</span>
                      <span className="sim-hud-value">{formatNum(currentRolledDist)} {currentActivity.unit}</span>
                    </div>
                    <div className={`sim-hud-tile ${unrollProgress >= 0.99 ? 'highlight-green' : ''}`}>
                      <span className="sim-hud-label">Ratio (C ÷ d):</span>
                      <span className="sim-hud-value">
                        {unrollProgress > 0.02 ? currentRatio1.toFixed(2) : '0.00'}
                        {unrollProgress >= 0.99 ? ' ≈ π' : ''}
                      </span>
                    </div>
                  </div>
                )}

                {station === 2 && (
                  <div className="sim-hud-strip">
                    <div className="sim-hud-tile highlight-cyan">
                      <span className="sim-hud-label">Diameter (d):</span>
                      <span className="sim-hud-value">{customDiameter} {currentActivity.unit}</span>
                    </div>
                    <div className="sim-hud-tile highlight-gold">
                      <span className="sim-hud-label">Wrapped:</span>
                      <span className="sim-hud-value">{wrappedDiameters.toFixed(2)} d</span>
                    </div>
                    <div className={`sim-hud-tile ${wrapProgress >= 0.99 ? 'highlight-green' : ''}`}>
                      <span className="sim-hud-label">Length:</span>
                      <span className="sim-hud-value">{formatNum(wrappedLength2)} {currentActivity.unit}</span>
                    </div>
                  </div>
                )}

                {station === 3 && (
                  <div className="sim-hud-strip">
                    <div className="sim-hud-tile highlight-gold">
                      <span className="sim-hud-label">Target C:</span>
                      <span className="sim-hud-value">{currentActivity.givenC} {currentActivity.unit}</span>
                    </div>
                    <div className="sim-hud-tile highlight-cyan">
                      <span className="sim-hud-label">Test {isAskingRadius ? 'r' : 'd'}:</span>
                      <span className="sim-hud-value">{probeVal} {currentActivity.unit}</span>
                    </div>
                    <div className={`sim-hud-tile ${s3Matched ? 'highlight-green' : ''}`}>
                      <span className="sim-hud-label">Your C:</span>
                      <span className="sim-hud-value">{formatNum(probeC3)} {currentActivity.unit}</span>
                    </div>
                  </div>
                )}

                {/* Large Interactive SVG Canvas */}
                <div className="sim-svg-stage">
                  {station === 1 && (
                    <svg viewBox="0 0 720 400" className="sim-svg-canvas" preserveAspectRatio="xMidYMid meet">
                      <defs>
                        <linearGradient id="ribbonGold" x1="0" y1="0" x2="1" y2="0">
                          <stop offset="0%" stopColor="#f59e0b" />
                          <stop offset="100%" stopColor="#fde047" />
                        </linearGradient>
                      </defs>

                      {/* Subtle Grid */}
                      <line x1="40" y1="80" x2="680" y2="80" stroke="rgba(255,255,255,0.06)" strokeWidth="1" />
                      <line x1="40" y1="150" x2="680" y2="150" stroke="rgba(255,255,255,0.06)" strokeWidth="1" />
                      <line x1="40" y1="220" x2="680" y2="220" stroke="rgba(255,255,255,0.06)" strokeWidth="1" />

                      {/* Target Full Distance Guide */}
                      <line
                        x1={s1StartX}
                        y1={s1GroundY}
                        x2={s1StartX + s1CircumPx}
                        y2={s1GroundY}
                        stroke="rgba(148, 163, 184, 0.35)"
                        strokeWidth="8"
                        strokeDasharray="10 7"
                        strokeLinecap="round"
                      />

                      {/* Calibrated Ruler Track */}
                      <rect x="65" y={s1GroundY + 18} width="600" height="54" rx="12" fill="#0f172a" stroke="#38bdf8" strokeWidth="2" />
                      {[0, 0.25, 0.5, 0.75, 1].map((frac, idx) => {
                        const tx = s1StartX + frac * s1CircumPx;
                        const labelVal = formatNum(frac * computedC1);
                        return (
                          <g key={idx}>
                            <line x1={tx} y1={s1GroundY + 18} x2={tx} y2={s1GroundY + 38} stroke="#38bdf8" strokeWidth="3" />
                            <text x={tx} y={s1GroundY + 59} fill="#f8fafc" fontSize="16" fontWeight="900" textAnchor="middle">
                              {labelVal} {currentActivity.unit}
                            </text>
                          </g>
                        );
                      })}
                      {Array.from({ length: 21 }).map((_, idx) => {
                        const tx = s1StartX + (idx / 20) * s1CircumPx;
                        return (
                          <line
                            key={idx}
                            x1={tx}
                            y1={s1GroundY + 18}
                            x2={tx}
                            y2={s1GroundY + (idx % 5 === 0 ? 35 : 27)}
                            stroke="#64748b"
                            strokeWidth="2"
                          />
                        );
                      })}

                      {/* Unrolled Ribbon on Ground */}
                      {unrollProgress > 0.005 && (
                        <g>
                          <line
                            x1={s1StartX}
                            y1={s1GroundY}
                            x2={s1UnrolledEndX}
                            y2={s1GroundY}
                            stroke="url(#ribbonGold)"
                            strokeWidth="12"
                            strokeLinecap="round"
                          />
                          {unrollProgress > 0.16 && (
                            <g>
                              <rect
                                x={(s1StartX + s1UnrolledEndX) / 2 - 74}
                                y={s1GroundY - 46}
                                width="148"
                                height="32"
                                rx="16"
                                fill="#09090b"
                                stroke="#fbbf24"
                                strokeWidth="2"
                              />
                              <text
                                x={(s1StartX + s1UnrolledEndX) / 2}
                                y={s1GroundY - 24}
                                fill="#fde047"
                                fontSize="17"
                                fontWeight="900"
                                textAnchor="middle"
                              >
                                {formatNum(currentRolledDist)} {currentActivity.unit}
                              </text>
                            </g>
                          )}
                        </g>
                      )}

                      {/* Start Pin */}
                      <circle cx={s1StartX} cy={s1GroundY} r="7" fill="#38bdf8" stroke="#ffffff" strokeWidth="2.5" />
                      <text x={s1StartX} y={s1GroundY - 16} fill="#7dd3fc" fontSize="15" fontWeight="900" textAnchor="middle">START</text>

                      {/* Rotating Circular Object */}
                      {currentActivity.type === 'wheel' && (
                        <g transform={`rotate(${s1RotDeg} ${s1Cx} ${s1Cy})`}>
                          <circle cx={s1Cx} cy={s1Cy} r={s1Rpx} fill="#1e293b" stroke="#0f172a" strokeWidth="11" />
                          <circle cx={s1Cx} cy={s1Cy} r={s1Rpx - 11} fill="#0f172a" stroke="#94a3b8" strokeWidth="4.5" />
                          {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((deg, i) => {
                            const rad = (deg * Math.PI) / 180;
                            const rIn = s1Rpx - 13;
                            return <line key={i} x1={s1Cx} y1={s1Cy} x2={s1Cx + rIn * Math.cos(rad)} y2={s1Cy + rIn * Math.sin(rad)} stroke="#cbd5e1" strokeWidth="2.5" />;
                          })}
                          <circle cx={s1Cx} cy={s1Cy} r="14" fill="#38bdf8" stroke="#0369a1" strokeWidth="3" />
                          <circle cx={s1Cx} cy={s1Cy + s1Rpx} r="7" fill="#ef4444" stroke="#ffffff" strokeWidth="2.5" />
                        </g>
                      )}

                      {currentActivity.type === 'watermelon' && (
                        <g transform={`rotate(${s1RotDeg} ${s1Cx} ${s1Cy})`}>
                          <circle cx={s1Cx} cy={s1Cy} r={s1Rpx} fill="#15803d" stroke="#166534" strokeWidth="6" />
                          <circle cx={s1Cx} cy={s1Cy} r={s1Rpx - 7} fill="#bbf7d0" />
                          <circle cx={s1Cx} cy={s1Cy} r={s1Rpx - 13} fill="#dc2626" />
                          {[35, 95, 155, 215, 275, 325].map((deg, i) => {
                            const rad = (deg * Math.PI) / 180;
                            const sr = (s1Rpx - 18) * 0.58;
                            return <ellipse key={i} cx={s1Cx + sr * Math.cos(rad)} cy={s1Cy + sr * Math.sin(rad)} rx="3.5" ry="6" fill="#18181b" />;
                          })}
                          <circle cx={s1Cx} cy={s1Cy} r="6" fill="#ffffff" />
                          <circle cx={s1Cx} cy={s1Cy + s1Rpx} r="7" fill="#38bdf8" stroke="#ffffff" strokeWidth="2.5" />
                        </g>
                      )}

                      {currentActivity.type === 'ferris' && (
                        <g>
                          <polygon points={`${s1Cx},${s1Cy} ${s1Cx - s1Rpx * 0.68},${s1GroundY} ${s1Cx + s1Rpx * 0.68},${s1GroundY}`} fill="rgba(30,27,75,0.8)" stroke="#6366f1" strokeWidth="4" />
                          <g transform={`rotate(${s1RotDeg} ${s1Cx} ${s1Cy})`}>
                            <circle cx={s1Cx} cy={s1Cy} r={s1Rpx} fill="none" stroke="#a855f7" strokeWidth="8" />
                            <circle cx={s1Cx} cy={s1Cy} r={s1Rpx - 15} fill="none" stroke="#38bdf8" strokeWidth="3" strokeDasharray="5 5" />
                            {[0, 45, 90, 135, 180, 225, 270, 315].map((deg, i) => {
                              const rad = (deg * Math.PI) / 180;
                              return (
                                <g key={i}>
                                  <line x1={s1Cx} y1={s1Cy} x2={s1Cx + s1Rpx * Math.cos(rad)} y2={s1Cy + s1Rpx * Math.sin(rad)} stroke="#c084fc" strokeWidth="2.5" />
                                  <circle cx={s1Cx + s1Rpx * Math.cos(rad)} cy={s1Cy + s1Rpx * Math.sin(rad)} r="6.5" fill="#facc15" />
                                </g>
                              );
                            })}
                            <circle cx={s1Cx} cy={s1Cy} r="12" fill="#facc15" stroke="#b45309" strokeWidth="3" />
                          </g>
                        </g>
                      )}

                      {/* Remaining Wrapped Golden Ribbon on Rim */}
                      {unrollProgress < 0.995 && (
                        <circle
                          cx={s1Cx}
                          cy={s1Cy}
                          r={s1Rpx + 5}
                          fill="none"
                          stroke="#fbbf24"
                          strokeWidth="7"
                          strokeLinecap="round"
                          strokeDasharray={2 * Math.PI * (s1Rpx + 5)}
                          strokeDashoffset={unrollProgress * 2 * Math.PI * (s1Rpx + 5)}
                          transform={`rotate(90 ${s1Cx} ${s1Cy})`}
                        />
                      )}

                      {/* Radius Measurement Badge */}
                      <line x1={s1Cx} y1={s1Cy} x2={s1Cx + s1Rpx} y2={s1Cy} stroke="#facc15" strokeWidth="4" />
                      <circle cx={s1Cx} cy={s1Cy} r="5.5" fill="#ffffff" />
                      <rect x={s1Cx - 56} y={s1Cy - s1Rpx - 44} width="128" height="32" rx="16" fill="#09090b" stroke="#facc15" strokeWidth="2" />
                      <text x={s1Cx + 8} y={s1Cy - s1Rpx - 22} fill="#fde047" fontSize="18" fontWeight="900" textAnchor="middle">
                        r = {customRadius} {currentActivity.unit}
                      </text>
                    </svg>
                  )}

                  {station === 2 && (
                    <svg viewBox="0 0 720 400" className="sim-svg-canvas" preserveAspectRatio="xMidYMid meet">
                      {currentActivity.type === 'flower' && (
                        <g>
                          <circle cx={s2Cx} cy={s2Cy} r={s2Rpx} fill="#78350f" stroke="#f59e0b" strokeWidth="8" strokeDasharray="12 5" />
                          <circle cx={s2Cx} cy={s2Cy} r={s2Rpx - 10} fill="#14532d" stroke="#22c55e" strokeWidth="3.5" />
                          {[-38, 0, 38].map((dx, i) => (
                            <text key={i} x={s2Cx + dx} y={s2Cy - 32} fontSize="32" textAnchor="middle">🌸</text>
                          ))}
                        </g>
                      )}
                      {currentActivity.type === 'clock' && (
                        <g>
                          <circle cx={s2Cx} cy={s2Cy} r={s2Rpx} fill="#fef3c7" stroke="#f59e0b" strokeWidth="9" />
                          <circle cx={s2Cx} cy={s2Cy} r={s2Rpx - 14} fill="#fffbeb" stroke="#d97706" strokeWidth="2.5" />
                          <line x1={s2Cx} y1={s2Cy} x2={s2Cx - 38} y2={s2Cy - 45} stroke="#0f172a" strokeWidth="6" strokeLinecap="round" />
                          <line x1={s2Cx} y1={s2Cy} x2={s2Cx + 52} y2={s2Cy - 34} stroke="#334155" strokeWidth="4" strokeLinecap="round" />
                          <circle cx={s2Cx} cy={s2Cy} r="7" fill="#f59e0b" />
                        </g>
                      )}
                      {currentActivity.type === 'track' && (
                        <g>
                          <circle cx={s2Cx} cy={s2Cy} r={s2Rpx} fill="#991b1b" stroke="#fca5a5" strokeWidth="6" />
                          <circle cx={s2Cx} cy={s2Cy} r={s2Rpx - 16} fill="none" stroke="#ffffff" strokeWidth="2.5" strokeDasharray="7 5" />
                          <circle cx={s2Cx} cy={s2Cy} r={s2Rpx - 28} fill="#15803d" stroke="#22c55e" strokeWidth="2.5" />
                          <text x={s2Cx} y={s2Cy - 36} fontSize="36" textAnchor="middle">🏃</text>
                        </g>
                      )}

                      {/* Full Diameter Line + Badge */}
                      <line x1={s2Cx - s2Rpx} y1={s2Cy} x2={s2Cx + s2Rpx} y2={s2Cy} stroke="#38bdf8" strokeWidth="4.5" strokeDasharray="7 5" />
                      <circle cx={s2Cx - s2Rpx} cy={s2Cy} r="6" fill="#38bdf8" />
                      <circle cx={s2Cx + s2Rpx} cy={s2Cy} r="6" fill="#38bdf8" />
                      <rect x={s2Cx - 74} y={s2Cy + 14} width="148" height="34" rx="17" fill="#09090b" stroke="#38bdf8" strokeWidth="2" />
                      <text x={s2Cx} y={s2Cy + 37} fill="#7dd3fc" fontSize="18" fontWeight="900" textAnchor="middle">
                        d = {customDiameter} {currentActivity.unit}
                      </text>

                      {/* 4 Colored Wrapping Diameter Arcs Around Rim */}
                      <circle cx={s2Cx} cy={s2Cy} r={s2RingR} fill="none" stroke="rgba(255,255,255,0.14)" strokeWidth="9" />
                      {s2Arc1 > 0.5 && (
                        <circle
                          cx={s2Cx} cy={s2Cy} r={s2RingR} fill="none" stroke="#38bdf8" strokeWidth="10" strokeLinecap="round"
                          strokeDasharray={`${s2Arc1} ${s2RingCircum}`}
                          transform={`rotate(-90 ${s2Cx} ${s2Cy})`}
                        />
                      )}
                      {s2Arc2 > 0.5 && (
                        <circle
                          cx={s2Cx} cy={s2Cy} r={s2RingR} fill="none" stroke="#4ade80" strokeWidth="10" strokeLinecap="round"
                          strokeDasharray={`${s2Arc2} ${s2RingCircum}`}
                          transform={`rotate(${-90 + (1 / piNum2) * 360} ${s2Cx} ${s2Cy})`}
                        />
                      )}
                      {s2Arc3 > 0.5 && (
                        <circle
                          cx={s2Cx} cy={s2Cy} r={s2RingR} fill="none" stroke="#fbbf24" strokeWidth="10" strokeLinecap="round"
                          strokeDasharray={`${s2Arc3} ${s2RingCircum}`}
                          transform={`rotate(${-90 + (2 / piNum2) * 360} ${s2Cx} ${s2Cy})`}
                        />
                      )}
                      {s2Arc4 > 0.5 && (
                        <circle
                          cx={s2Cx} cy={s2Cy} r={s2RingR} fill="none" stroke="#f472b6" strokeWidth="10" strokeLinecap="round"
                          strokeDasharray={`${s2Arc4} ${s2RingCircum}`}
                          transform={`rotate(${-90 + (3 / piNum2) * 360} ${s2Cx} ${s2Cy})`}
                        />
                      )}

                      {/* Right Side: Diameter Wrap Legend & Meter */}
                      <g transform="translate(405, 45)">
                        <rect x="0" y="0" width="290" height="310" rx="18" fill="rgba(15, 23, 42, 0.88)" stroke="rgba(255,255,255,0.18)" strokeWidth="1.5" />
                        <text x="145" y="34" fill="#fde047" fontSize="18" fontWeight="900" textAnchor="middle">
                          How Many Diameters Fit?
                        </text>

                        {[
                          { label: `1st d (${customDiameter} ${currentActivity.unit})`, color: "#38bdf8", fill: Math.min(1, wrappedDiameters) },
                          { label: `2nd d (${customDiameter} ${currentActivity.unit})`, color: "#4ade80", fill: Math.max(0, Math.min(1, wrappedDiameters - 1)) },
                          { label: `3rd d (${customDiameter} ${currentActivity.unit})`, color: "#fbbf24", fill: Math.max(0, Math.min(1, wrappedDiameters - 2)) },
                          { label: `+0.14 d (extra piece!)`, color: "#f472b6", fill: Math.max(0, (wrappedDiameters - 3) / (piNum2 - 3)) }
                        ].map((seg, i) => (
                          <g key={i} transform={`translate(22, ${62 + i * 58})`}>
                            <text x="0" y="16" fill="#f1f5f9" fontSize="16" fontWeight="800">{seg.label}</text>
                            <rect x="0" y="26" width="246" height="16" rx="8" fill="rgba(255,255,255,0.1)" />
                            <rect x="0" y="26" width={seg.fill * (i === 3 ? 52 : 246)} height="16" rx="8" fill={seg.color} />
                          </g>
                        ))}
                      </g>
                    </svg>
                  )}

                  {station === 3 && (
                    <svg viewBox="0 0 720 400" className="sim-svg-canvas" preserveAspectRatio="xMidYMid meet">
                      {/* Target Dashed Reference Ring */}
                      <circle
                        cx="205"
                        cy="208"
                        r={s3TargetRpx}
                        fill="none"
                        stroke="#fbbf24"
                        strokeWidth="4.5"
                        strokeDasharray="12 7"
                        opacity="0.9"
                      />
                      <rect x="112" y="32" width="186" height="34" rx="17" fill="#09090b" stroke="#fbbf24" strokeWidth="2" />
                      <text x="205" y="55" fill="#fde047" fontSize="18" fontWeight="900" textAnchor="middle">
                        Target C = {currentActivity.givenC} {currentActivity.unit}
                      </text>

                      {/* Student's Scaled Test Circle */}
                      {currentActivity.type === 'tree' && (
                        <g>
                          <circle cx="205" cy="208" r={s3ProbeRpx} fill="#451a03" stroke={s3Matched ? '#4ade80' : '#a16207'} strokeWidth="8" />
                          <circle cx="205" cy="208" r={s3ProbeRpx * 0.78} fill="#78350f" stroke="#ca8a04" strokeWidth="2.5" />
                          <circle cx="205" cy="208" r={s3ProbeRpx * 0.52} fill="#92400e" stroke="#f59e0b" strokeWidth="2" />
                        </g>
                      )}
                      {currentActivity.type === 'pool' && (
                        <g>
                          <circle cx="205" cy="208" r={s3ProbeRpx} fill="#0284c7" stroke={s3Matched ? '#4ade80' : '#38bdf8'} strokeWidth="7" />
                          <circle cx="205" cy="208" r={s3ProbeRpx * 0.75} fill="#0369a1" opacity="0.7" />
                          <text x="205" y="182" fontSize="36" textAnchor="middle">🏊</text>
                        </g>
                      )}
                      {currentActivity.type === 'coin' && (
                        <g>
                          <circle cx="205" cy="208" r={s3ProbeRpx} fill="#f59e0b" stroke={s3Matched ? '#4ade80' : '#fde047'} strokeWidth="7" />
                          <circle cx="205" cy="208" r={s3ProbeRpx * 0.8} fill="#fef08a" stroke="#d97706" strokeWidth="2.5" />
                          <text x="205" y="184" fontSize="36" textAnchor="middle">👑</text>
                        </g>
                      )}

                      {/* Measurement Line (r or d) */}
                      <line
                        x1={isAskingRadius ? 205 : 205 - s3ProbeRpx}
                        y1="208"
                        x2={205 + s3ProbeRpx}
                        y2="208"
                        stroke="#38bdf8"
                        strokeWidth="4.5"
                      />
                      <circle cx="205" cy="208" r="6" fill="#ffffff" />
                      <rect x="128" y="222" width="154" height="34" rx="17" fill="#09090b" stroke="#38bdf8" strokeWidth="2" />
                      <text x="205" y="245" fill="#7dd3fc" fontSize="18" fontWeight="900" textAnchor="middle">
                        {isAskingRadius ? 'r' : 'd'} = {probeVal} {currentActivity.unit}
                      </text>

                      {/* Right Side: Live Match Gauge */}
                      <g transform="translate(385, 52)">
                        <rect x="0" y="0" width="310" height="296" rx="18" fill="rgba(15, 23, 42, 0.9)" stroke={s3Matched ? '#4ade80' : 'rgba(56,189,248,0.45)'} strokeWidth="2" />
                        <text x="155" y="36" fill="#f8fafc" fontSize="19" fontWeight="900" textAnchor="middle">
                          Circumference Match Meter
                        </text>

                        {/* Target Bar */}
                        <text x="24" y="78" fill="#fde047" fontSize="16" fontWeight="800">
                          Target: {currentActivity.givenC} {currentActivity.unit}
                        </text>
                        <rect x="24" y="90" width="262" height="22" rx="11" fill="rgba(255,255,255,0.1)" />
                        <rect x="24" y="90" width="185" height="22" rx="11" fill="#fbbf24" />

                        {/* Your Test Bar */}
                        <text x="24" y="152" fill="#7dd3fc" fontSize="16" fontWeight="800">
                          Your Circle: {formatNum(probeC3)} {currentActivity.unit}
                        </text>
                        <rect x="24" y="164" width="262" height="22" rx="11" fill="rgba(255,255,255,0.1)" />
                        <rect
                          x="24"
                          y="164"
                          width={Math.min(262, Math.max(14, (probeC3 / currentActivity.givenC) * 185))}
                          height="22"
                          rx="11"
                          fill={s3Matched ? '#4ade80' : probeDiff < 0 ? '#38bdf8' : '#f87171'}
                        />

                        {/* Status Badge */}
                        <rect
                          x="24"
                          y="214"
                          width="262"
                          height="50"
                          rx="14"
                          fill={s3Matched ? 'rgba(34,197,94,0.22)' : 'rgba(255,255,255,0.08)'}
                          stroke={s3Matched ? '#4ade80' : 'rgba(255,255,255,0.22)'}
                          strokeWidth="1.5"
                        />
                        <text x="155" y="245" fill={s3Matched ? '#86efac' : '#f8fafc'} fontSize="17" fontWeight="900" textAnchor="middle">
                          {s3Matched
                            ? '🎯 PERFECT MATCH!'
                            : probeDiff < 0
                              ? `Too Small (+${formatNum(Math.abs(probeDiff))} needed)`
                              : `Too Big (-${formatNum(probeDiff)} over)`}
                        </text>
                      </g>
                    </svg>
                  )}
                </div>

                {/* Bottom Scrubber / Probe Bar */}
                {station === 1 && (
                  <div className="sim-scrubber-bar">
                    <span className="sim-scrubber-label">Unroll Turn: {Math.round(unrollProgress * 100)}%</span>
                    <input
                      type="range"
                      min="0"
                      max="100"
                      value={Math.round(unrollProgress * 100)}
                      onChange={e => {
                        cancelAnim();
                        setUnrollProgress(Number(e.target.value) / 100);
                      }}
                      className="sim-range-slider"
                      aria-label="Scrub unroll progress"
                    />
                    <button
                      onClick={runRollAnimation}
                      disabled={isRolling}
                      className="btn btn-primary btn-sm"
                    >
                      {isRolling ? 'Rolling...' : '▶ Roll & Unroll'}
                    </button>
                  </div>
                )}

                {station === 2 && (
                  <div className="sim-scrubber-bar">
                    <span className="sim-scrubber-label">Wrap: {wrappedDiameters.toFixed(2)} × d</span>
                    <input
                      type="range"
                      min="0"
                      max="100"
                      value={Math.round(wrapProgress * 100)}
                      onChange={e => {
                        cancelAnim();
                        setWrapProgress(Number(e.target.value) / 100);
                      }}
                      className="sim-range-slider"
                      aria-label="Scrub diameter wrap progress"
                    />
                    <button
                      onClick={() => runWrapAnimation(false)}
                      disabled={isWrapping}
                      className="btn btn-primary btn-sm"
                    >
                      {isWrapping ? 'Wrapping...' : '▶ Wrap Diameters'}
                    </button>
                  </div>
                )}

                {station === 3 && (
                  <div className="sim-scrubber-bar">
                    <span className="sim-scrubber-label">
                      Probe {isAskingRadius ? 'r' : 'd'}: {probeVal} {currentActivity.unit}
                    </span>
                    <input
                      type="range"
                      min={currentActivity.minProbe}
                      max={currentActivity.maxProbe}
                      step={currentActivity.stepProbe}
                      value={probeVal}
                      onChange={e => {
                        const v = Number(e.target.value);
                        setProbeVal(v);
                        setReverseAnswer(String(v));
                        setReverseFeedback(null);
                      }}
                      className="sim-range-slider"
                      aria-label="Adjust test circle size"
                    />
                  </div>
                )}
              </div>

              {/* RIGHT: Zero-Scroll Inquiry & Controls Panel (Prompt + 2 Clean Cards) */}
              <div className="sim-controls-panel">
                <div className="sim-scenario-banner">
                  {currentActivity.desc}
                </div>

                {/* STATION 1 CONTROLS */}
                {station === 1 && (
                  <>
                    <div className="sim-step-card">
                      <div className="sim-step-heading">
                        <span>1. Adjust Circle Size</span>
                        <span className="sim-value-pill">r = {customRadius} {currentActivity.unit}</span>
                      </div>
                      <input
                        type="range"
                        min={s1Min}
                        max={s1Max}
                        value={customRadius}
                        onChange={e => {
                          cancelAnim();
                          setCustomRadius(Number(e.target.value));
                          setUnrollProgress(0);
                        }}
                        className="sim-range-slider"
                      />
                      <p className="sim-sub-note">
                        Diameter d = <strong className="text-white">{customRadius * 2} {currentActivity.unit}</strong> &nbsp;•&nbsp; Using π = <strong className="text-cyan-300">{currentActivity.piVal}</strong>
                      </p>
                    </div>

                    <div className={`sim-step-card ${unrollProgress >= 0.99 ? 'accent-green' : 'accent-gold'}`}>
                      <div className="sim-step-heading">
                        <span>2. Formula & Verification</span>
                      </div>
                      <div className="sim-formula-box">
                        C = 2 × {currentActivity.piVal} × {customRadius} = {formatNum(computedC1)} {currentActivity.unit}
                      </div>
                      {unrollProgress >= 0.99 ? (
                        <div className="sim-feedback-box success">
                          🎉 Verified! 1 full turn unrolled <strong>{formatNum(computedC1)} {currentActivity.unit}</strong> (C ÷ d ≈ π)!
                        </div>
                      ) : (
                        <button onClick={runRollAnimation} className="btn btn-primary sim-action-btn">
                          🎗️ Roll 1 Full Turn & Measure
                        </button>
                      )}
                    </div>
                  </>
                )}

                {/* STATION 2 CONTROLS */}
                {station === 2 && (
                  <>
                    <div className="sim-step-card">
                      <div className="sim-step-heading">
                        <span>1. Set Diameter & Pi</span>
                        <span className="sim-value-pill">d = {customDiameter} {currentActivity.unit}</span>
                      </div>
                      <div className="sim-chip-group">
                        {[7, 14, 20, 28, 70].map(val => (
                          <button
                            key={val}
                            onClick={() => {
                              cancelAnim();
                              setCustomDiameter(val);
                              setWrapProgress(0);
                              setPredictFeedback(null);
                            }}
                            className={`sim-chip-btn ${customDiameter === val ? 'active-gold' : ''}`}
                          >
                            {val} {currentActivity.unit}
                          </button>
                        ))}
                      </div>
                      <div className="sim-control-row">
                        <span>Choose Pi (π):</span>
                        <div className="sim-chip-group">
                          <button
                            onClick={() => {
                              setUseFraction(true);
                              setPredictFeedback(null);
                            }}
                            className={`sim-chip-btn ${useFraction ? 'active-cyan' : ''}`}
                          >
                            22/7
                          </button>
                          <button
                            onClick={() => {
                              setUseFraction(false);
                              setPredictFeedback(null);
                            }}
                            className={`sim-chip-btn ${!useFraction ? 'active-cyan' : ''}`}
                          >
                            3.14
                          </button>
                        </div>
                      </div>
                    </div>

                    <div className={`sim-step-card ${wrapProgress >= 0.99 ? 'accent-green' : 'accent-gold'}`}>
                      <div className="sim-step-heading">
                        <span>2. Predict & Wrap (C = π × d)</span>
                      </div>
                      <div className="sim-formula-box">
                        {wrapProgress >= 0.99
                          ? `C = ${useFraction ? '(22/7)' : '3.14'} × ${customDiameter} = ${formatNum(computedC2)} ${currentActivity.unit}`
                          : `3 diameters + 0.14d ≈ π × d`}
                      </div>
                      <div className="sim-input-row">
                        <input
                          type="number"
                          step="0.1"
                          placeholder={`Predict C (${currentActivity.unit})`}
                          value={predictInput}
                          onChange={e => setPredictInput(e.target.value)}
                          className="sim-number-input"
                        />
                        <button onClick={handlePredictCheck} className="btn btn-primary btn-sm">
                          Test & Wrap ▶
                        </button>
                        <button
                          onClick={() => setShowHint(h => !h)}
                          className="btn btn-outline btn-sm"
                          title="Show Hint"
                        >
                          💡
                        </button>
                      </div>
                      {showHint && (
                        <div className="sim-feedback-box hint fade-in-up">
                          💡 {currentActivity.hint}
                        </div>
                      )}
                      {predictFeedback && (
                        <div className={`sim-feedback-box ${predictFeedback.success ? 'success' : 'error'}`}>
                          {predictFeedback.text}
                        </div>
                      )}
                    </div>
                  </>
                )}

                {/* STATION 3 CONTROLS */}
                {station === 3 && (
                  <>
                    <div className="sim-step-card">
                      <div className="sim-step-heading">
                        <span>1. Inverse Reasoning</span>
                        <span className="sim-value-pill">C = {currentActivity.givenC} {currentActivity.unit}</span>
                      </div>
                      <div className="sim-formula-box">
                        {isAskingRadius ? "Radius (r) = C ÷ (2 × π)" : "Diameter (d) = C ÷ π"}
                      </div>
                      <p className="sim-sub-note">
                        Pi = <strong className="text-cyan-300">{currentActivity.piVal}</strong> &nbsp;•&nbsp; Find unknown <strong className="text-white">{currentActivity.ask}</strong>
                      </p>
                    </div>

                    <div className={`sim-step-card ${reverseFeedback?.success ? 'accent-green' : 'accent-gold'}`}>
                      <div className="sim-step-heading">
                        <span>2. Probe & Verify Match</span>
                      </div>
                      <div className="sim-input-row">
                        <input
                          type="number"
                          placeholder={`Enter ${currentActivity.ask}`}
                          value={reverseAnswer}
                          onChange={e => {
                            setReverseAnswer(e.target.value);
                            const v = parseFloat(e.target.value);
                            if (!Number.isNaN(v) && v > 0) setProbeVal(v);
                          }}
                          className="sim-number-input"
                        />
                        <button
                          onClick={() => handleReverseCheck()}
                          className="btn btn-primary btn-sm"
                        >
                          Check ✨
                        </button>
                        <button
                          onClick={() => setShowHint(h => !h)}
                          className="btn btn-outline btn-sm"
                          title="Show Hint"
                        >
                          💡
                        </button>
                      </div>

                      {showHint && (
                        <div className="sim-feedback-box hint fade-in-up">
                          💡 {currentActivity.hint}
                        </div>
                      )}

                      {reverseFeedback && (
                        <div className={`sim-feedback-box ${reverseFeedback.success ? 'success' : 'error'}`}>
                          {reverseFeedback.text}
                        </div>
                      )}
                    </div>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Footer Navigation Bar */}
        <div className="sim-footer">
          <button
            className="btn btn-outline btn-sm"
            onClick={prevActivity}
            disabled={station === 1 && actIdx === 0}
          >
            ← Previous Activity
          </button>

          <div className="sim-progress-dots">
            {[0, 1, 2].map((i) => (
              <button
                key={i}
                onClick={() => setActIdx(i)}
                aria-label={`Activity ${i + 1}`}
                className={`sim-dot ${actIdx === i ? 'active' : actIdx > i ? 'done' : ''}`}
              />
            ))}
          </div>

          <button
            className="btn btn-primary btn-sm"
            onClick={nextActivity}
          >
            <span>{station === 3 && actIdx === 2 ? 'Practice Worlds! 🎮' : 'Next Activity →'}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
