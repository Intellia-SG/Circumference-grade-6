import React from 'react';
import '../styles/IntroScreen.css';
import { BgSymbols } from '../components/TopNav.jsx';

export function IntroModal({ onBegin }) {
  return (
    <div className="intro-wrap select-none fade-in-up">
      <BgSymbols />

      {/* Top Curriculum Pill Badge */}
      <div className="intro-top-badge">
        ✨ MOE Curriculum · Grade 6
      </div>

      {/* Main Title */}
      <h1 className="intro-title">
        <span className="text-white">Circumference of a </span>
        <span className="text-orange">Circle</span>
      </h1>

      {/* Mascot Avatar & Speech Bubble */}
      <div className="intro-mascot-row">
        <div className="intro-mascot-circle" aria-label="Wheel Mascot">
          🎡
        </div>
        <div className="intro-speech-bubble">
          Ready to roll into circles? 🎉
        </div>
      </div>

      {/* Narrative Subtitle Description */}
      <p className="intro-desc">
        Join Zara on a journey to measure, wrap, and calculate the distance around any circle — using <span className="text-yellow">radius</span>, <span className="text-yellow">diameter</span>, and the magic number <span className="text-yellow">π</span>!
      </p>

      {/* Learning Journey Roadmap Card */}
      <div className="journey-card">
        <div className="journey-card-title">YOUR LEARNING JOURNEY</div>
        <div className="journey-steps-container">
          <div className="journey-row">
            {/* Step 1: Wonder */}
            <div className="journey-step-item">
              <div className="journey-icon-circle" style={{ borderColor: 'rgba(192, 132, 252, 0.7)', background: 'rgba(93, 33, 145, 0.4)' }}>
                🔍
              </div>
              <div className="journey-text-col">
                <span className="journey-item-title">Wonder</span>
                <span className="journey-item-desc">Spark curiosity</span>
              </div>
            </div>

            <span className="journey-arrow">→</span>

            {/* Step 2: Story */}
            <div className="journey-step-item">
              <div className="journey-icon-circle" style={{ borderColor: 'rgba(251, 146, 60, 0.7)', background: 'rgba(154, 52, 18, 0.4)' }}>
                📖
              </div>
              <div className="journey-text-col">
                <span className="journey-item-title">Story</span>
                <span className="journey-item-desc">Hear the tale</span>
              </div>
            </div>

            <span className="journey-arrow">→</span>

            {/* Step 3: Simulate */}
            <div className="journey-step-item">
              <div className="journey-icon-circle" style={{ borderColor: 'rgba(56, 189, 248, 0.7)', background: 'rgba(12, 74, 110, 0.4)' }}>
                🧪
              </div>
              <div className="journey-text-col">
                <span className="journey-item-title">Simulate</span>
                <span className="journey-item-desc">Explore & discover</span>
              </div>
            </div>

            <span className="journey-arrow">→</span>

            {/* Step 4: Practice */}
            <div className="journey-step-item">
              <div className="journey-icon-circle" style={{ borderColor: 'rgba(74, 222, 128, 0.7)', background: 'rgba(20, 83, 45, 0.4)' }}>
                🎮
              </div>
              <div className="journey-text-col">
                <span className="journey-item-title">Practice</span>
                <span className="journey-item-desc">Test your skills</span>
              </div>
            </div>

            <span className="journey-arrow">→</span>

            {/* Step 5: Reflect */}
            <div className="journey-step-item">
              <div className="journey-icon-circle" style={{ borderColor: 'rgba(129, 140, 248, 0.7)', background: 'rgba(49, 46, 129, 0.4)' }}>
                📝
              </div>
              <div className="journey-text-col">
                <span className="journey-item-title">Reflect</span>
                <span className="journey-item-desc">What did you learn?</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Start Action Button */}
      <div className="intro-ctas">
        <button onClick={onBegin} className="btn btn-primary intro-cta-main">
          🚀 Begin Your Journey!
        </button>
      </div>

      {/* 3 Bottom Feature Cards */}
      <div className="intro-bottom-cards">
        <div className="bottom-card">
          <span className="bottom-card-icon">📐</span>
          <span>Circle Parts</span>
          <span style={{ fontSize: '0.8rem', color: '#a4b0be', fontWeight: 600 }}>r, d & C</span>
        </div>

        <div className="bottom-card">
          <span className="bottom-card-icon">🧪</span>
          <span>Simulations</span>
          <span style={{ fontSize: '0.8rem', color: '#a4b0be', fontWeight: 600 }}>Interactive labs</span>
        </div>

        <div className="bottom-card">
          <span className="bottom-card-icon">🏆</span>
          <span>10 Game Worlds</span>
          <span style={{ fontSize: '0.8rem', color: '#a4b0be', fontWeight: 600 }}>XP & awards</span>
        </div>
      </div>
    </div>
  );
}
