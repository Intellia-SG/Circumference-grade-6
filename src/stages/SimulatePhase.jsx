import React, { useState, useEffect } from 'react';
import '../styles/SimulatePhase.css';
import '../styles/Stations.css';
import { BgSymbols } from '../components/TopNav.jsx';
import { AUDIO_MAP } from '../audioMap.js';
import { narrate, cheer, stopNarration } from '../audio.js';

// 3 Real-World Animated Simulation Activities per Station (Grade 6 MOE Curriculum)
const STATION_ACTIVITIES = {
  1: [
    {
      id: 1,
      title: "Activity 1: Bicycle Tire Tread",
      desc: "Alex rides a bicycle. Move the slider to change the wheel radius, then unroll the rubber tread along the ruler to measure its circumference!",
      radius: 7,
      targetC: 44,
      piVal: "22/7",
      unit: "cm",
      icon: "🚲",
      type: "wheel",
      hint: "Remember: 1 full turn of the wheel covers a distance equal to its circumference (C = 2πr)!"
    },
    {
      id: 2,
      title: "Activity 2: Juicy Watermelon Slice",
      desc: "Chef Mario wraps ribbon around a circular watermelon. Adjust the radius, then unroll the ribbon flat to measure the outer boundary!",
      radius: 10,
      targetC: 62.8,
      piVal: "3.14",
      unit: "cm",
      icon: "🍉",
      type: "watermelon",
      hint: "The ribbon wraps along the curved outer boundary: C = 2 × 3.14 × 10 = 62.8 cm!"
    },
    {
      id: 3,
      title: "Activity 3: Ferris Wheel Outer Rim",
      desc: "Engineers string lights around a theme park Ferris wheel. Change the radius, then unroll the lights flat along the ground!",
      radius: 14,
      targetC: 88,
      piVal: "22/7",
      unit: "m",
      icon: "🎡",
      type: "ferris",
      hint: "Circumference = 2 × (22/7) × 14 = 88 meters around the rim!"
    }
  ],
  2: [
    {
      id: 1,
      title: "Activity 1: Circular Flower Bed Fence",
      desc: "A garden flower bed has diameter d = 14 m. Select different diameters and choose Pi to calculate how much fence is needed!",
      diameter: 14,
      useFraction: true,
      unit: "m",
      icon: "🌺",
      type: "flower",
      hint: "Formula: Circumference = Pi × Diameter. (22/7) × 14 = 44 m!"
    },
    {
      id: 2,
      title: "Activity 2: Wall Clock Gold Border",
      desc: "A clockmaker needs gold trim around a clock face with diameter d = 20 cm. Compute C = 3.14 × d!",
      diameter: 20,
      useFraction: false,
      unit: "cm",
      icon: "⏰",
      type: "clock",
      hint: "3.14 × 20 gives 62.8 cm border length around the clock face!"
    },
    {
      id: 3,
      title: "Activity 3: Running Track Circular Turn",
      desc: "Athletes sprint along a curved stadium bend with diameter d = 70 m. Calculate 1 full turn around the bend!",
      diameter: 70,
      useFraction: true,
      unit: "m",
      icon: "🏃",
      type: "track",
      hint: "C = (22/7) × 70 = 220 meters total running distance around the track!"
    }
  ],
  3: [
    {
      id: 1,
      title: "Activity 1: Measuring a Tree Trunk",
      desc: "A forester wraps measuring tape around a tree trunk (C = 44 cm, π = 22/7). Work backwards to find its diameter!",
      givenC: 44,
      piVal: "22/7",
      targetD: 14,
      ask: "diameter (d)",
      unit: "cm",
      icon: "🌲",
      type: "tree",
      hint: "Diameter = Circumference ÷ Pi = 44 ÷ (22/7) = 14 cm!"
    },
    {
      id: 2,
      title: "Activity 2: Swimming Pool Safety Rope",
      desc: "A pool guard measures safety rope (C = 62.8 m, π = 3.14). Work backwards to find the circular pool's radius!",
      givenC: 62.8,
      piVal: "3.14",
      targetD: 10,
      ask: "radius (r)",
      unit: "m",
      icon: "🏊",
      type: "pool",
      hint: "Radius = Circumference ÷ (2 × 3.14) = 62.8 ÷ 6.28 = 10 m!"
    },
    {
      id: 3,
      title: "Activity 3: Giant Gold Coin Edge",
      desc: "A museum curator measures a ceremonial gold coin (C = 88 cm, π = 22/7). Work backwards to find its diameter!",
      givenC: 88,
      piVal: "22/7",
      targetD: 28,
      ask: "diameter (d)",
      unit: "cm",
      icon: "🪙",
      type: "coin",
      hint: "Diameter = Circumference ÷ Pi = 88 ÷ (22/7) = 28 cm!"
    }
  ]
};

const STATIONS = [
  { id: 1, name: "Station 1: String Wrap", icon: "🎗️", desc: "Unroll string along ruler" },
  { id: 2, name: "Station 2: Formula Lab", icon: "📐", desc: "Test C = πd & C = 2πr" },
  { id: 3, name: "Station 3: Inverse Solver", icon: "🧩", desc: "Find r or d from C" }
];

export function SimulatePhase({ muted, onNext }) {
  const [station, setStation] = useState(1);
  const [actIdx, setActIdx] = useState(0);

  // Station 1 State
  const [customRadius, setCustomRadius] = useState(7);
  const [unrolled, setUnrolled] = useState(false);

  // Station 2 State
  const [customDiameter, setCustomDiameter] = useState(14);
  const [useFraction, setUseFraction] = useState(true);

  // Station 3 State
  const [reverseAnswer, setReverseAnswer] = useState('');
  const [reverseFeedback, setReverseFeedback] = useState(null);
  const [showHint, setShowHint] = useState(false);

  const currentActivity = STATION_ACTIVITIES[station][actIdx];

  useEffect(() => {
    setUnrolled(false);
    setReverseAnswer('');
    setReverseFeedback(null);
    setShowHint(false);
    if (station === 1) setCustomRadius(currentActivity.radius);
    if (station === 2) setCustomDiameter(currentActivity.diameter);
    const key = `sim_${station}_${actIdx + 1}`;
    if (AUDIO_MAP[key]) narrate(AUDIO_MAP[key], !muted);
    return () => stopNarration();
  }, [station, actIdx, muted]);

  const handleUnroll = () => {
    setUnrolled(true);
    cheer("Awesome! Ribbon unrolled flat along the ruler!");
  };

  const handleReverseCheck = () => {
    const num = parseFloat(reverseAnswer);
    if (num === currentActivity.targetD) {
      setReverseFeedback({
        success: true,
        text: `🎉 Amazing job! ${currentActivity.ask} = ${currentActivity.targetD} ${currentActivity.unit}!`
      });
      cheer("Awesome reverse engineering!");
    } else {
      setReverseFeedback({
        success: false,
        text: `Try again! Hint: ${currentActivity.ask} = ${currentActivity.targetD} ${currentActivity.unit}`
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

  const computedC1 = currentActivity.piVal === "22/7"
    ? Math.round((22 / 7) * 2 * customRadius)
    : Number((2 * 3.14 * customRadius).toFixed(2));

  const computedC2 = useFraction
    ? Math.round((22 / 7) * customDiameter)
    : Number((3.14 * customDiameter).toFixed(2));

  // Dynamic scaling for the centered circle
  // Base SVG is 260x260, circle radius scales smoothly based on inputs
  const dynamicRadiusStation1 = 45 + (customRadius / 14) * 60; // 45 to 105 px
  const dynamicRadiusStation2 = 45 + (customDiameter / 70) * 60; // 45 to 105 px

  return (
    <div className="sim-wrap select-none">
      <BgSymbols />

      <div className="sim-card glass-card fade-in-up">
        {/* Top Stations Tab Bar */}
        <div className="sim-tabs" role="tablist">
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
              <span className="tab-name">{st.name}</span>
            </button>
          ))}
        </div>

        {/* Station Content Area */}
        <div className="sim-station-area" role="tabpanel" key={`${station}-${actIdx}`}>
          <div className="station-wrap">
            {/* Station Header */}
            <div className="station-header">
              <div className="flex items-center gap-2">
                <span style={{ fontSize: '1.4rem' }}>{currentActivity.icon}</span>
                <h3 className="station-title">{currentActivity.title}</h3>
              </div>

              {/* Step Roadmap Breadcrumbs */}
              <div className="step-roadmap hidden sm:flex">
                <span className="step-badge active">Step 1: Set Circle Size 📏</span>
                <span className="text-slate-400 text-xs">→</span>
                <span className="step-badge active">Step 2: Understand Formula 🧠</span>
                <span className="text-slate-400 text-xs">→</span>
                <span className="step-badge active">Step 3: Measure & Verify 🎉</span>
              </div>

              <div className="station-target-box">
                <span className="station-target-label">Activity</span>
                <span className="station-target-num">{actIdx + 1} / 3</span>
              </div>
            </div>

            {/* Centered Simulation Stage */}
            <div className="sim-stage-centered">
              {/* Center Circle Arena */}
              <div className="sim-circle-arena">
                <div className="sim-circle-svg-wrap">
                  {/* STATION 1: WHEEL / WATERMELON / FERRIS WHEEL (CENTERED) */}
                  {station === 1 && currentActivity.type === 'wheel' && (
                    <svg width="220" height="200" viewBox="0 0 240 220" className="drop-shadow-[0_0_24px_rgba(56,189,248,0.55)]">
                      {/* Outer Tire */}
                      <circle cx="120" cy="110" r={dynamicRadiusStation1} fill="#1e293b" stroke="#0f172a" strokeWidth="10" />
                      {/* Tire Tread */}
                      <circle cx="120" cy="110" r={dynamicRadiusStation1 - 4} fill="none" stroke="#64748b" strokeWidth="2.5" strokeDasharray="6 5" />
                      {/* Inner Rim */}
                      <circle cx="120" cy="110" r={dynamicRadiusStation1 - 10} fill="#f1f5f9" stroke="#94a3b8" strokeWidth="4" />
                      <circle cx="120" cy="110" r={dynamicRadiusStation1 - 18} fill="#0f172a" />
                      {/* Spokes */}
                      {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((angle, i) => {
                        const rad = (angle * Math.PI) / 180;
                        const rOuter = dynamicRadiusStation1 - 18;
                        return <line key={i} x1="120" y1="110" x2={120 + rOuter * Math.cos(rad)} y2={110 + rOuter * Math.sin(rad)} stroke="#cbd5e1" strokeWidth="1.8" />;
                      })}
                      {/* Hub */}
                      <circle cx="120" cy="110" r="14" fill="#38bdf8" stroke="#0369a1" strokeWidth="2.5" />
                      <circle cx="120" cy="110" r="4.5" fill="#ffffff" />
                      {/* Radius Line */}
                      <line x1="120" y1="110" x2={120 + dynamicRadiusStation1} y2="110" stroke="#facc15" strokeWidth="3.5" />
                      <text x={120 + dynamicRadiusStation1 / 2} y="102" fill="#facc15" fontSize="15" fontWeight="900" textAnchor="middle">r = {customRadius} {currentActivity.unit}</text>
                      {/* Outer boundary indicator */}
                      <circle cx="120" cy="110" r={dynamicRadiusStation1 + 5} fill="none" stroke="#38bdf8" strokeWidth="2" strokeDasharray="5 3" opacity="0.8" />
                    </svg>
                  )}

                  {station === 1 && currentActivity.type === 'watermelon' && (
                    <svg width="220" height="200" viewBox="0 0 240 220" className="drop-shadow-[0_0_24px_rgba(239,68,68,0.55)]">
                      <circle cx="120" cy="110" r={dynamicRadiusStation1} fill="#15803d" stroke="#facc15" strokeWidth="4" />
                      <circle cx="120" cy="110" r={dynamicRadiusStation1 - 6} fill="#bbf7d0" />
                      <circle cx="120" cy="110" r={dynamicRadiusStation1 - 12} fill="#dc2626" />
                      <line x1="120" y1="110" x2={120 + dynamicRadiusStation1 - 12} y2="110" stroke="#ffffff" strokeWidth="3.5" strokeDasharray="4 3" />
                      <circle cx="120" cy="110" r="5" fill="#ffffff" />
                      <text x={120 + dynamicRadiusStation1 / 2} y="102" fill="#ffffff" fontSize="15" fontWeight="900" textAnchor="middle">r = {customRadius} {currentActivity.unit}</text>
                      <circle cx="120" cy="110" r={dynamicRadiusStation1 + 5} fill="none" stroke="#facc15" strokeWidth="2" strokeDasharray="5 3" opacity="0.8" />
                    </svg>
                  )}

                  {station === 1 && currentActivity.type === 'ferris' && (
                    <svg width="220" height="200" viewBox="0 0 240 220" className="drop-shadow-[0_0_24px_rgba(168,85,247,0.55)]">
                      <polygon points="120,110 75,210 165,210" fill="#1e1b4b" stroke="#4338ca" strokeWidth="3" />
                      <circle cx="120" cy="110" r={dynamicRadiusStation1} fill="none" stroke="#a855f7" strokeWidth="7" />
                      <circle cx="120" cy="110" r={dynamicRadiusStation1 - 14} fill="none" stroke="#38bdf8" strokeWidth="3" strokeDasharray="4 4" />
                      {[0, 45, 90, 135, 180, 225, 270, 315].map((angle, i) => {
                        const rad = (angle * Math.PI) / 180;
                        const rOuter = dynamicRadiusStation1;
                        return <line key={i} x1="120" y1="110" x2={120 + rOuter * Math.cos(rad)} y2={110 + rOuter * Math.sin(rad)} stroke="#c084fc" strokeWidth="2" />;
                      })}
                      <circle cx="120" cy="110" r="11" fill="#facc15" stroke="#b45309" strokeWidth="2" />
                      <line x1="120" y1="110" x2={120 + dynamicRadiusStation1} y2="110" stroke="#facc15" strokeWidth="3.5" />
                      <text x={120 + dynamicRadiusStation1 / 2} y="102" fill="#facc15" fontSize="15" fontWeight="900" textAnchor="middle">r = {customRadius} {currentActivity.unit}</text>
                      <circle cx="120" cy="110" r={dynamicRadiusStation1 + 6} fill="none" stroke="#c084fc" strokeWidth="2" strokeDasharray="5 3" opacity="0.8" />
                    </svg>
                  )}

                  {/* STATION 2: FLOWER / CLOCK / TRACK (CENTERED) */}
                  {station === 2 && currentActivity.type === 'flower' && (
                    <svg width="220" height="200" viewBox="0 0 240 220" className="drop-shadow-[0_0_24px_rgba(34,197,94,0.55)]">
                      <circle cx="120" cy="110" r={dynamicRadiusStation2} fill="#78350f" stroke="#f59e0b" strokeWidth="8" strokeDasharray="10 4" />
                      <circle cx="120" cy="110" r={dynamicRadiusStation2 - 8} fill="#451a03" stroke="#15803d" strokeWidth="4" />
                      <circle cx="120" cy="110" r={dynamicRadiusStation2 - 16} fill="#166534" opacity="0.4" />
                      {/* Full Diameter Line Across Center */}
                      <line x1={120 - dynamicRadiusStation2} y1="110" x2={120 + dynamicRadiusStation2} y2="110" stroke="#facc15" strokeWidth="3.5" strokeDasharray="5 3" />
                      <rect x="60" y="96" width="120" height="28" rx="14" fill="#09090b" opacity="0.9" stroke="#facc15" strokeWidth="1.5" />
                      <text x="120" y="115" fill="#facc15" fontSize="15" fontWeight="900" textAnchor="middle">d = {customDiameter} {currentActivity.unit}</text>
                      <circle cx="120" cy="110" r={dynamicRadiusStation2 + 6} fill="none" stroke="#22c55e" strokeWidth="2" strokeDasharray="5 3" opacity="0.8" />
                    </svg>
                  )}

                  {station === 2 && currentActivity.type === 'clock' && (
                    <svg width="220" height="200" viewBox="0 0 240 220" className="drop-shadow-[0_0_24px_rgba(245,158,11,0.55)]">
                      <circle cx="120" cy="110" r={dynamicRadiusStation2} fill="#78350f" stroke="#f59e0b" strokeWidth="8" />
                      <circle cx="120" cy="110" r={dynamicRadiusStation2 - 8} fill="#fef3c7" stroke="#b45309" strokeWidth="3" />
                      <circle cx="120" cy="110" r={dynamicRadiusStation2 - 14} fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.5" />
                      <line x1="120" y1="110" x2="85" y2="75" stroke="#0f172a" strokeWidth="5" strokeLinecap="round" />
                      <line x1="120" y1="110" x2="160" y2="75" stroke="#1e293b" strokeWidth="3.5" strokeLinecap="round" />
                      <circle cx="120" cy="110" r="6" fill="#f59e0b" stroke="#78350f" strokeWidth="1.5" />
                      {/* Diameter Line */}
                      <line x1={120 - dynamicRadiusStation2} y1="110" x2={120 + dynamicRadiusStation2} y2="110" stroke="#0284c7" strokeWidth="3" strokeDasharray="5 3" />
                      <rect x="60" y="96" width="120" height="28" rx="14" fill="#0c4a6e" opacity="0.9" stroke="#38bdf8" strokeWidth="1.5" />
                      <text x="120" y="115" fill="#f0f9ff" fontSize="15" fontWeight="900" textAnchor="middle">d = {customDiameter} {currentActivity.unit}</text>
                      <circle cx="120" cy="110" r={dynamicRadiusStation2 + 6} fill="none" stroke="#f59e0b" strokeWidth="2" strokeDasharray="5 3" opacity="0.8" />
                    </svg>
                  )}

                  {station === 2 && currentActivity.type === 'track' && (
                    <svg width="220" height="200" viewBox="0 0 240 220" className="drop-shadow-[0_0_24px_rgba(225,29,72,0.55)]">
                      <circle cx="120" cy="110" r={dynamicRadiusStation2} fill="#991b1b" stroke="#7f1d1d" strokeWidth="6" />
                      <circle cx="120" cy="110" r={dynamicRadiusStation2 - 10} fill="none" stroke="#ffffff" strokeWidth="2" />
                      <circle cx="120" cy="110" r={dynamicRadiusStation2 - 20} fill="#15803d" stroke="#166534" strokeWidth="2" />
                      <text x="120" y="80" fill="#ffffff" fontSize="28" textAnchor="middle">🏃</text>
                      <line x1={120 - dynamicRadiusStation2} y1="110" x2={120 + dynamicRadiusStation2} y2="110" stroke="#facc15" strokeWidth="3.5" strokeDasharray="5 3" />
                      <rect x="60" y="96" width="120" height="28" rx="14" fill="#09090b" opacity="0.9" stroke="#facc15" strokeWidth="1.5" />
                      <text x="120" y="115" fill="#facc15" fontSize="15" fontWeight="900" textAnchor="middle">d = {customDiameter} {currentActivity.unit}</text>
                      <circle cx="120" cy="110" r={dynamicRadiusStation2 + 6} fill="none" stroke="#f43f5e" strokeWidth="2" strokeDasharray="5 3" opacity="0.8" />
                    </svg>
                  )}

                  {/* STATION 3: INVERSE SOLVER (CENTERED) */}
                  {station === 3 && currentActivity.type === 'tree' && (
                    <svg width="220" height="200" viewBox="0 0 240 220" className="drop-shadow-[0_0_24px_rgba(217,119,6,0.55)]">
                      <circle cx="120" cy="110" r="95" fill="#451a03" stroke="#292524" strokeWidth="9" strokeDasharray="8 3" />
                      <circle cx="120" cy="110" r="85" fill="#78350f" stroke="#a16207" strokeWidth="3" />
                      <circle cx="120" cy="110" r="66" fill="#92400e" stroke="#ca8a04" strokeWidth="2" />
                      <circle cx="120" cy="110" r="46" fill="#b45309" stroke="#f59e0b" strokeWidth="1.5" />
                      <circle cx="120" cy="110" r="26" fill="#d97706" stroke="#fef08a" strokeWidth="1" />
                      <circle cx="120" cy="110" r="90" fill="none" stroke="#facc15" strokeWidth="4" strokeDasharray="6 4" />
                      <rect x="50" y="96" width="140" height="28" rx="14" fill="#09090b" opacity="0.9" stroke="#facc15" strokeWidth="1.5" />
                      <text x="120" y="115" fill="#facc15" fontSize="15" fontWeight="900" textAnchor="middle">C = {currentActivity.givenC} {currentActivity.unit}</text>
                    </svg>
                  )}

                  {station === 3 && currentActivity.type === 'pool' && (
                    <svg width="220" height="200" viewBox="0 0 240 220" className="drop-shadow-[0_0_24px_rgba(14,165,233,0.55)]">
                      <circle cx="120" cy="110" r="95" fill="#e2e8f0" stroke="#94a3b8" strokeWidth="7" strokeDasharray="12 4" />
                      <circle cx="120" cy="110" r="85" fill="#0284c7" stroke="#38bdf8" strokeWidth="4" />
                      <circle cx="120" cy="110" r="68" fill="#0369a1" opacity="0.7" />
                      <text x="120" y="85" fill="#ffffff" fontSize="28" textAnchor="middle">🏊</text>
                      <circle cx="120" cy="110" r="82" fill="none" stroke="#ffffff" strokeWidth="3" strokeDasharray="6 4" />
                      <rect x="50" y="96" width="140" height="28" rx="14" fill="#09090b" opacity="0.9" stroke="#38bdf8" strokeWidth="1.5" />
                      <text x="120" y="115" fill="#38bdf8" fontSize="15" fontWeight="900" textAnchor="middle">C = {currentActivity.givenC} {currentActivity.unit}</text>
                    </svg>
                  )}

                  {station === 3 && currentActivity.type === 'coin' && (
                    <svg width="220" height="200" viewBox="0 0 240 220" className="drop-shadow-[0_0_24px_rgba(245,158,11,0.55)]">
                      <circle cx="120" cy="110" r="95" fill="#b45309" stroke="#f59e0b" strokeWidth="9" strokeDasharray="6 3" />
                      <circle cx="120" cy="110" r="85" fill="#f59e0b" stroke="#78350f" strokeWidth="3" />
                      <circle cx="120" cy="110" r="72" fill="#fef08a" stroke="#d97706" strokeWidth="2" />
                      <text x="120" y="85" fill="#78350f" fontSize="36" textAnchor="middle">👑</text>
                      <circle cx="120" cy="110" r="82" fill="none" stroke="#b45309" strokeWidth="3" strokeDasharray="6 4" />
                      <rect x="50" y="96" width="140" height="28" rx="14" fill="#09090b" opacity="0.9" stroke="#facc15" strokeWidth="1.5" />
                      <text x="120" y="115" fill="#facc15" fontSize="15" fontWeight="900" textAnchor="middle">C = {currentActivity.givenC} {currentActivity.unit}</text>
                    </svg>
                  )}
                </div>

                {/* Station 1: Animated Ruler & Unrolled Ribbon Display */}
                {station === 1 && unrolled && (
                  <div className="ruler-track fade-in-up">
                    <div className="flex items-center justify-between text-xs text-cyan-300 font-black">
                      <span>Ruler Start: 0 cm</span>
                      <span className="text-amber-300 font-extrabold uppercase">Unrolled Distance: {computedC1} {currentActivity.unit}</span>
                      <span>100 cm</span>
                    </div>
                    {/* Ruler SVG Track */}
                    <svg width="100%" height="28" viewBox="0 0 400 28" className="bg-slate-950/80 rounded border border-cyan-400/40">
                      {/* Ruler inch/cm tick marks */}
                      {[...Array(21)].map((_, idx) => (
                        <line key={idx} x1={idx * 20} y1="0" x2={idx * 20} y2={idx % 5 === 0 ? "14" : "7"} stroke="#94a3b8" strokeWidth="1.5" />
                      ))}
                      {/* Unrolled Ribbon filling across */}
                      <rect x="0" y="14" width={Math.min(380, (computedC1 / 100) * 380)} height="12" rx="4" fill="url(#ribbonGrad)" />
                      <defs>
                        <linearGradient id="ribbonGrad" x1="0" y1="0" x2="1" y2="0">
                          <stop offset="0%" stopColor="#f59e0b" />
                          <stop offset="100%" stopColor="#fde047" />
                        </linearGradient>
                      </defs>
                    </svg>
                  </div>
                )}
              </div>

              {/* 3 Clear Grade 6 Learning Steps (Grid Beneath Centered Circle) */}
              <div className="steps-grid-3">
                {/* STEP 1: Set Circle Size */}
                <div className="step-card">
                  <span className="step-card-num">Step 1: Set Circle Size 📏</span>
                  {station === 1 && (
                    <div className="flex flex-col gap-1.5 mt-1">
                      <div className="flex items-center justify-between text-xs font-bold text-slate-200">
                        <span>Radius (r):</span>
                        <span className="text-amber-300 font-black bg-amber-400/15 px-2 py-0.5 rounded border border-amber-400/30">
                          r = {customRadius} {currentActivity.unit}
                        </span>
                      </div>
                      <input
                        type="range"
                        min="3"
                        max="14"
                        value={customRadius}
                        onChange={e => {
                          setCustomRadius(Number(e.target.value));
                          setUnrolled(false);
                        }}
                        className="w-full h-2 accent-amber-400 cursor-pointer"
                      />
                      <span className="text-[11px] text-slate-300">
                        Diameter d = 2 × r = <b className="text-white">{customRadius * 2} {currentActivity.unit}</b>
                      </span>
                    </div>
                  )}

                  {station === 2 && (
                    <div className="flex flex-col gap-1.5 mt-1">
                      <span className="text-xs font-bold text-slate-200">Choose Diameter (d):</span>
                      <div className="flex items-center gap-1.5 flex-wrap">
                        {[7, 14, 20, 28, 70].map(val => (
                          <button
                            key={val}
                            onClick={() => setCustomDiameter(val)}
                            className={`px-2 py-0.5 rounded text-xs font-black transition cursor-pointer ${
                              customDiameter === val ? 'bg-amber-400 text-slate-950 shadow scale-105' : 'bg-white/10 text-white hover:bg-white/20'
                            }`}
                          >
                            {val} {currentActivity.unit}
                          </button>
                        ))}
                      </div>
                      <span className="text-[11px] text-slate-300">
                        Radius r = d ÷ 2 = <b className="text-white">{customDiameter / 2} {currentActivity.unit}</b>
                      </span>
                    </div>
                  )}

                  {station === 3 && (
                    <div className="flex flex-col gap-1 mt-1 text-xs text-slate-200 font-extrabold">
                      <p>• Given Circumference: <b className="text-amber-300">{currentActivity.givenC} {currentActivity.unit}</b></p>
                      <p>• Pi Constant: <b className="text-cyan-300">{currentActivity.piVal}</b></p>
                      <p>• Goal: Find the unknown <b className="text-white">{currentActivity.ask}</b>!</p>
                    </div>
                  )}
                </div>

                {/* STEP 2: Understand the Formula */}
                <div className="step-card">
                  <span className="step-card-num">Step 2: Understand Formula 🧠</span>
                  {station === 1 && (
                    <div className="flex flex-col gap-1 mt-1 text-xs text-slate-200 leading-snug font-bold">
                      <p>Circumference (<b className="text-amber-300">C</b>) is the distance all the way around the outside edge.</p>
                      <p className="bg-purple-950/70 p-1.5 rounded border border-purple-400/30 text-amber-300 font-black text-center text-xs">
                        C = 2 × π × r &nbsp;(or π × d)
                      </p>
                      <p className="text-[11px] text-slate-300">
                        Using π = <b className="text-cyan-300">{currentActivity.piVal}</b>
                      </p>
                    </div>
                  )}

                  {station === 2 && (
                    <div className="flex flex-col gap-1 mt-1 text-xs text-slate-200 leading-snug font-bold">
                      <div className="flex items-center gap-1.5 mb-0.5">
                        <span className="text-xs">Choose Pi:</span>
                        <button
                          onClick={() => setUseFraction(true)}
                          className={`px-2 py-0.5 rounded text-xs font-black cursor-pointer ${useFraction ? 'bg-cyan-400 text-slate-950 shadow' : 'bg-white/10 text-white'}`}
                        >
                          22/7
                        </button>
                        <button
                          onClick={() => setUseFraction(false)}
                          className={`px-2 py-0.5 rounded text-xs font-black cursor-pointer ${!useFraction ? 'bg-cyan-400 text-slate-950 shadow' : 'bg-white/10 text-white'}`}
                        >
                          3.14
                        </button>
                      </div>
                      <p className="bg-purple-950/70 p-1 rounded border border-purple-400/30 text-amber-300 font-black text-center text-xs">
                        C = Pi × Diameter
                      </p>
                      <span className="text-[11px] text-slate-300">
                        {useFraction ? "Tip: 22/7 is great for multiples of 7!" : "Tip: 3.14 is standard decimal form."}
                      </span>
                    </div>
                  )}

                  {station === 3 && (
                    <div className="flex flex-col gap-1 mt-1 text-xs text-slate-200 leading-snug font-bold">
                      <p>Rearrange formula to work backwards:</p>
                      <p className="bg-purple-950/70 p-1.5 rounded border border-purple-400/30 text-amber-300 font-black text-center text-xs">
                        {currentActivity.ask.includes("diameter") ? "Diameter = C ÷ π" : "Radius = C ÷ (2 × π)"}
                      </p>
                      <span className="text-[11px] text-slate-300">
                        Divide the total circumference by Pi to get the diameter!
                      </span>
                    </div>
                  )}
                </div>

                {/* STEP 3: Measure / Calculate & Verify */}
                <div className="step-card">
                  <span className="step-card-num">Step 3: Measure & Verify 🎉</span>
                  {station === 1 && (
                    <div className="flex flex-col gap-1.5 mt-1">
                      {unrolled ? (
                        <div className="bg-emerald-950/90 border border-emerald-400/50 p-2 rounded-xl text-center">
                          <span className="text-[11px] font-bold text-emerald-300 block">Circumference Verified:</span>
                          <span className="font-display font-black text-amber-300 text-sm sm:text-base">
                            C = 2 × {currentActivity.piVal} × {customRadius} = {computedC1} {currentActivity.unit}
                          </span>
                        </div>
                      ) : (
                        <button
                          onClick={handleUnroll}
                          className="btn btn-primary btn-sm w-full py-2"
                        >
                          🎗️ Unroll Ribbon & Measure
                        </button>
                      )}
                      <span className="text-[11px] text-slate-300 text-center">
                        Watch the ribbon stretch flat along the ruler!
                      </span>
                    </div>
                  )}

                  {station === 2 && (
                    <div className="flex flex-col gap-1 mt-1">
                      <div className="bg-amber-400/15 border border-amber-400/50 p-2 rounded-xl text-center">
                        <span className="text-[11px] font-bold text-amber-200 block">Calculation Result:</span>
                        <span className="font-display font-black text-amber-300 text-sm sm:text-base">
                          C = {useFraction ? `(22/7) × ${customDiameter}` : `3.14 × ${customDiameter}`} = {computedC2} {currentActivity.unit}
                        </span>
                      </div>
                      <span className="text-[11px] text-slate-300 text-center">
                        Total fence/border length around the circle = <b>{computedC2} {currentActivity.unit}</b>
                      </span>
                    </div>
                  )}

                  {station === 3 && (
                    <div className="flex flex-col gap-1.5 mt-1">
                      <div className="flex items-center gap-1.5">
                        <input
                          type="number"
                          placeholder={`Enter ${currentActivity.ask}`}
                          value={reverseAnswer}
                          onChange={e => setReverseAnswer(e.target.value)}
                          className="bg-[#1b123d] border border-cyan-400/60 rounded-xl px-2.5 py-1 text-white font-display font-black text-xs text-center outline-none focus:border-amber-400 flex-1 min-w-[90px]"
                        />
                        <button
                          onClick={handleReverseCheck}
                          className="btn btn-primary btn-sm px-2.5 py-1 text-xs"
                        >
                          Check ✨
                        </button>
                        <button
                          onClick={() => setShowHint(h => !h)}
                          className="btn btn-outline btn-sm px-2 py-1 text-xs"
                          title="Show Hint"
                        >
                          💡
                        </button>
                      </div>

                      {showHint && (
                        <div className="p-1.5 bg-amber-950/80 border border-amber-400/40 text-amber-200 rounded text-[11px] font-bold text-center fade-in-up">
                          💡 {currentActivity.hint}
                        </div>
                      )}

                      {reverseFeedback && (
                        <div className={`p-1.5 rounded-lg text-[11px] font-black text-center shadow ${
                          reverseFeedback.success ? 'bg-emerald-950/90 text-emerald-300 border border-emerald-400/60' : 'bg-rose-950/90 text-rose-300 border border-rose-400/60'
                        }`}>
                          {reverseFeedback.text}
                        </div>
                      )}
                    </div>
                  )}
                </div>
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
              <span
                key={i}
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
