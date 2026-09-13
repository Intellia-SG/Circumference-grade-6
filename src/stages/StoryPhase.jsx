import React, { useState, useEffect } from 'react';
import '../styles/StoryPhase.css';
import { BgSymbols } from '../components/TopNav.jsx';
import { AUDIO_MAP } from '../audioMap.js';
import { narrate, stopNarration } from '../audio.js';

const STORY_SLIDES = [
  {
    id: 1,
    title: "The Magic of Everyday Circles",
    audioKey: "story_1",
    image: "/assets/images/slide1.png",
    body: "Look around! Wheels, clocks, coins, and plates are all circles. But unlike squares or triangles with straight sides, how do we measure the distance all the way around a curved circle?",
    quote: "Circles are everywhere in science, engineering, and nature!",
    bubble: "Let's uncover the secrets hidden inside every circle!"
  },
  {
    id: 2,
    title: "Radius & Diameter: Two Key Measurements",
    audioKey: "story_2",
    image: "/assets/images/slide2.png",
    body: "Every circle has two key measurements. The radius (r) is the distance from the center point to the outer edge. The diameter (d) stretches straight across the circle through the center.",
    quote: "Key Rule: Diameter is always TWICE the radius (d = 2r).",
    bubble: "Remember: radius goes halfway, diameter goes all the way across!"
  },
  {
    id: 3,
    title: "What is Circumference?",
    audioKey: "story_3",
    image: "/assets/images/slide3.png",
    body: "The distance around the outside edge of a circle is called its circumference. If you wrapped a string tightly around a circle and unrolled it flat along a ruler, that total length is the circumference!",
    quote: "Circumference (C) = Perimeter of a circle.",
    bubble: "Imagine unrolling a wheel's outer rubber tire into a straight line!"
  },
  {
    id: 4,
    title: "The Magic Constant: Pi (π)",
    audioKey: "story_4",
    image: "/assets/images/slide4.png",
    body: "Thousands of years ago, mathematicians made an amazing discovery! For EVERY circle in the universe, dividing its circumference by its diameter gives the exact same magic number: Pi (π).",
    quote: "Pi (π) ≈ 3.14  or  22/7",
    bubble: "Whether it's a tiny coin or a giant planet, Circumference ÷ Diameter = π!"
  },
  {
    id: 5,
    title: "Master Formula #1: C = πd",
    audioKey: "story_5",
    image: "/assets/images/slide5.png",
    body: "Because Pi equals Circumference divided by Diameter (π = C / d), we multiply both sides by d to get our first master formula!",
    quote: "Circumference = Pi × Diameter   (C = πd)",
    bubble: "If you know the diameter, just multiply it by 3.14 or 22/7!"
  },
  {
    id: 6,
    title: "Master Formula #2: C = 2πr",
    audioKey: "story_6",
    image: "/assets/images/slide6.png",
    body: "Since diameter is twice the radius (d = 2r), we can replace d with 2r to get our second master formula!",
    quote: "Circumference = 2 × Pi × Radius   (C = 2πr)",
    bubble: "If you know the radius, double it first, then multiply by Pi!"
  },
  {
    id: 7,
    title: "Real World Magic: Wheels in Motion",
    audioKey: "story_7",
    image: "/assets/images/slide7.png",
    body: "Alex rides a bicycle with a wheel diameter of 70 cm. One full spin travels C = 22/7 × 70 = 220 cm. Knowing circumference helps engineers design speedometers, gears, and tracks!",
    quote: "1 Full Wheel Rotation = 1 Full Circumference Distance",
    bubble: "Spinning wheels convert circular distance into straight distance!"
  },
  {
    id: 8,
    title: "Step Into the Simulation Lab!",
    audioKey: "story_8",
    image: "/assets/images/slide8.png",
    body: "Awesome job! You've learned how radius, diameter, Pi, and circumference work together. Now step into the lab to wrap strings, test formulas, and solve reverse engineer puzzles!",
    quote: "Ready to test your hands-on circle skills?",
    bubble: "Click below to enter the interactive lab!"
  }
];

export function StoryPhase({ muted, onDone, onSlideChange }) {
  const [slideIdx, setSlideIdx] = useState(0);
  const slide = STORY_SLIDES[slideIdx];

  useEffect(() => {
    if (onSlideChange) {
      onSlideChange(slideIdx + 1, STORY_SLIDES.length);
    }
  }, [slideIdx]);

  useEffect(() => {
    const audioData = AUDIO_MAP[slide.audioKey];
    if (audioData) {
      narrate(audioData, !muted);
    }
    return () => stopNarration();
  }, [slideIdx, muted]);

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
        <div className="story-main-card">
          {/* Left Column: Scaled Image Illustration */}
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
            <h2 className="story-title">
              {slide.title}
            </h2>

            <p className="story-text">
              {slide.body}
            </p>

            {/* Pull-Quote Sparkle Pill */}
            <div className="story-prompt-pill">
              <span className="prompt-icon">✨</span>
              <span>"{slide.quote}"</span>
              <span className="prompt-icon">✨</span>
            </div>

            {/* Mascot Speech Bubble */}
            <div className="story-character-badge">
              <div className="character-avatar-circle">
                🦁
              </div>
              <div className="intro-speech-bubble" style={{ fontSize: '0.96rem', padding: '8px 18px', borderRadius: '16px' }}>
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
            {STORY_SLIDES.map((_, i) => (
              <button
                key={i}
                onClick={() => setSlideIdx(i)}
                className={`story-nav-dot ${i === slideIdx ? 'active' : i < slideIdx ? 'done' : ''}`}
                aria-label={`Go to slide ${i + 1}`}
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
