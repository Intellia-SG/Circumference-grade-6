import React, { useState, useEffect } from 'react';
import '../styles/StoryPhase.css';
import { BgSymbols } from '../components/TopNav.jsx';
import { AUDIO_MAP } from '../audioMap.js';
import { narrate, stopNarration } from '../audio.js';

const STORY_SLIDES = [
  {
    id: 1,
    tag: "Part 1 of 5 • Circles & Perimeter",
    title: "Everyday Circles & Circumference",
    audioKeys: ["story_1", "story_3"],
    image: "/assets/images/story1.jpg",
    body: "Wheels, clocks, coins, and plates are all circles! Unlike straight-sided shapes, we measure all the way around a curved circle by finding its circumference (C)—just like wrapping a ribbon around a tire and unrolling it flat along a ruler.",
    quote: "Circumference (C) = The distance all the way around a circle",
    bubble: "Imagine unrolling a wheel's outer rubber tire into one straight line!"
  },
  {
    id: 2,
    tag: "Part 2 of 5 • Circle Anatomy",
    title: "Radius (r) & Diameter (d)",
    audioKeys: ["story_2"],
    image: "/assets/images/story2.jpg",
    body: "Every circle has two key measurements. The radius (r) stretches from the center point to the outer edge. The diameter (d) stretches straight across the entire circle through the center.",
    quote: "Key Rule: Diameter is always TWICE the radius (d = 2r)",
    bubble: "Remember: radius goes halfway across, diameter goes all the way!"
  },
  {
    id: 3,
    tag: "Part 3 of 5 • The Universal Ratio",
    title: "The Magic Constant: Pi (π)",
    audioKeys: ["story_4"],
    image: "/assets/images/story3.jpg",
    body: "Thousands of years ago, mathematicians made an amazing discovery! For EVERY circle in the universe—from a tiny coin to a giant planet—dividing its circumference by its diameter gives the exact same magic number: Pi (π).",
    quote: "π = Circumference ÷ Diameter ≈ 3.14  or  22/7",
    bubble: "Just over 3 diameters (3.14) wrap cleanly around any circle!"
  },
  {
    id: 4,
    tag: "Part 4 of 5 • Master Formulas",
    title: "Two Formulas: C = πd & C = 2πr",
    audioKeys: ["story_5", "story_6"],
    image: "/assets/images/story4.jpg",
    body: "Because π = C ÷ d, multiplying gives our first master formula: C = π × d. And since diameter is twice the radius (d = 2r), swapping d for 2r gives our second master formula: C = 2 × π × r!",
    quote: "Know d? Use C = πd   •   Know r? Use C = 2πr",
    bubble: "Use 22/7 for multiples of 7, and 3.14 for other diameters or radii!"
  },
  {
    id: 5,
    tag: "Part 5 of 5 • Real-World Action",
    title: "Wheels in Motion & Enter the Lab!",
    audioKeys: ["story_7", "story_8"],
    image: "/assets/images/story5.jpg",
    body: "Alex rides a bike with a 70 cm wheel diameter. One full spin travels C = 22/7 × 70 = 220 cm! Engineers rely on circumference for speedometers, gears, and Ferris wheels. Ready to test it yourself?",
    quote: "1 Full Wheel Rotation = 1 Full Circumference Distance",
    bubble: "Step into the Simulation Lab to roll wheels, wrap diameters, and solve puzzles!"
  }
];

export function StoryPhase({ muted, onDone, onSlideChange }) {
  const [slideIdx, setSlideIdx] = useState(0);
  const slide = STORY_SLIDES[slideIdx];

  useEffect(() => {
    if (onSlideChange) {
      onSlideChange(slideIdx + 1, STORY_SLIDES.length);
    }
  }, [slideIdx, onSlideChange]);

  useEffect(() => {
    const segments = slide.audioKeys
      .map(key => AUDIO_MAP[key])
      .filter(Boolean);
    if (segments.length > 0) {
      narrate(segments, !muted);
    }
    return () => stopNarration();
  }, [slideIdx, muted, slide.audioKeys]);

  const goNext = () => {
    if (slideIdx < STORY_SLIDES.length - 1) {
      setSlideIdx(i => i + 1);
    } else {
      onDone();
    }
  };

  const goPrev = () => {
    if (slideIdx > 0) setSlideIdx(i => i - 1);
  };

  const progressPercent = Math.round(((slideIdx + 1) / STORY_SLIDES.length) * 100);

  return (
    <div className="story-wrap select-none">
      <BgSymbols />

      <div className="story-container fade-in-up">
        {/* Story Top Progress Track */}
        <div className="story-progress-bar-row">
          <div className="story-track">
            <div className="story-fill" style={{ width: `${progressPercent}%` }} />
          </div>
          <span className="story-counter-text">
            Slide {slideIdx + 1} of {STORY_SLIDES.length}
          </span>
        </div>

        {/* Story Main Grid Card */}
        <div className="story-main-card" key={slide.id}>
          {/* Left Column: Distinct Custom Illustration */}
          <div className="story-image-section">
            <div className="story-image-container">
              <img
                src={slide.image}
                alt={slide.title}
                className="story-full-img"
              />
            </div>
          </div>

          {/* Right Column: Narrative Content & Callouts */}
          <div className="story-content-section">
            <div className="story-tag-pill">{slide.tag}</div>

            <h2 className="story-title">
              {slide.title}
            </h2>

            <p className="story-text">
              {slide.body}
            </p>

            {/* Pull-Quote Sparkle Pill */}
            <div className="story-prompt-pill">
              <span className="prompt-icon">✨</span>
              <span>{slide.quote}</span>
              <span className="prompt-icon">✨</span>
            </div>

            {/* Mascot Speech Bubble */}
            <div className="story-character-badge">
              <div className="character-avatar-circle">
                🦁
              </div>
              <div className="intro-speech-bubble story-bubble-box">
                {slide.bubble}
              </div>
            </div>
          </div>
        </div>

        {/* Footer Navigation Row */}
        <div className="story-footer-nav">
          <button
            onClick={goPrev}
            disabled={slideIdx === 0}
            className="btn btn-outline btn-sm"
          >
            ← Back
          </button>

          {/* Dots Indicator */}
          <div className="story-dots-center">
            {STORY_SLIDES.map((s, i) => (
              <button
                key={s.id}
                onClick={() => setSlideIdx(i)}
                className={`story-nav-dot ${i === slideIdx ? 'active' : i < slideIdx ? 'done' : ''}`}
                aria-label={`Go to slide ${i + 1}: ${s.title}`}
              />
            ))}
          </div>

          <button
            onClick={goNext}
            className="btn btn-primary btn-sm"
          >
            <span>{slideIdx === STORY_SLIDES.length - 1 ? 'Enter Lab 🧪' : 'Next →'}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
