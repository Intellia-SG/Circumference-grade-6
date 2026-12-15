/* =========================================================================
   FRONTEND NARRATION DIALOGUES & SEMANTIC HELPERS
   Strictly synchronized with UI components across all 6 module phases.
   ========================================================================= */

export const VOICE_ID = 'Xb7hH8MSUJpSbSDYk0k2';
export const MODEL_ID = 'eleven_multilingual_v2';

// Speech styles mapped to ElevenLabs voice_settings tuned for young learners
export const STYLE_SETTINGS = {
  statement:     { stability: 0.50, similarity_boost: 0.75, style: 0.35, use_speaker_boost: true },
  instruction:   { stability: 0.52, similarity_boost: 0.75, style: 0.35, use_speaker_boost: true },
  question:      { stability: 0.44, similarity_boost: 0.75, style: 0.55, use_speaker_boost: true },
  encouragement: { stability: 0.40, similarity_boost: 0.80, style: 0.65, use_speaker_boost: true },
  emphasis:      { stability: 0.65, similarity_boost: 0.80, style: 0.25, use_speaker_boost: true },
  thinking:      { stability: 0.55, similarity_boost: 0.75, style: 0.42, use_speaker_boost: true },
  celebration:   { stability: 0.35, similarity_boost: 0.82, style: 0.80, use_speaker_boost: true },
};

// Semantic narration segment builders
export const say       = (text, key) => ({ text, style: 'statement',     ...(key ? { key } : {}) });
export const instruct  = (text, key) => ({ text, style: 'instruction',   ...(key ? { key } : {}) });
export const ask       = (text, key) => ({ text, style: 'question',      ...(key ? { key } : {}) });
export const cheer     = (text, key) => ({ text, style: 'encouragement', ...(key ? { key } : {}) });
export const emphasize = (text, key) => ({ text, style: 'emphasis',      ...(key ? { key } : {}) });
export const think     = (text, key) => ({ text, style: 'thinking',      ...(key ? { key } : {}) });
export const celebrate = (text, key) => ({ text, style: 'celebration',   ...(key ? { key } : {}) });

// ─── Phase Dialogue Builders ───────────────────────────────────────────────

export function introNarration() {
  return [
    say(
      "Join Zara on a journey to measure, wrap, and calculate the distance around any circle using radius, diameter, and the magic number Pi!",
      "intro_1"
    ),
    cheer("Ready to roll into circles?", "intro_2"),
  ];
}

export function wonderNarration() {
  return [
    ask("How far does a wheel travel in one spin?", "wonder_1"),
    say(
      "Leo and Emma watched a giant Ferris wheel spin at the theme park. A wheel with a 100-meter diameter rolls over 314 meters in just one single turn!",
      "wonder_2"
    ),
    think(
      "How can engineers calculate the exact distance around a circle before building it?",
      "wonder_3"
    ),
  ];
}

export const STORY_NARRATIONS = [
  // Slide 1: Everyday Circles & Circumference
  [
    say(
      "Wheels, clocks, coins, and plates are all circles! Unlike straight-sided shapes, we measure all the way around a curved circle by finding its circumference, C, just like wrapping a ribbon around a tire and unrolling it flat along a ruler.",
      "story_s1_1"
    ),
    emphasize("Circumference C equals the distance all the way around a circle.", "story_s1_2"),
    think("Imagine unrolling a wheel's outer rubber tire into one straight line!", "story_s1_3"),
  ],
  // Slide 2: Radius (r) & Diameter (d)
  [
    say(
      "Every circle has two key measurements. The radius, r, stretches from the center point to the outer edge. The diameter, d, stretches straight across the entire circle through the center.",
      "story_s2_1"
    ),
    emphasize("Key Rule: Diameter is always twice the radius, d equals 2 r.", "story_s2_2"),
    cheer("Remember: radius goes halfway across, diameter goes all the way!", "story_s2_3"),
  ],
  // Slide 3: The Magic Constant: Pi (π)
  [
    say(
      "Thousands of years ago, mathematicians made an amazing discovery! For EVERY circle in the universe, from a tiny coin to a giant planet, dividing its circumference by its diameter always gives the exact same magic number: Pi.",
      "story_s3_1"
    ),
    emphasize("Pi equals Circumference divided by Diameter, approximately 3.14 or 22 over 7.", "story_s3_2"),
    cheer("Just over 3 diameters, 3.14, wrap cleanly around any circle!", "story_s3_3"),
  ],
  // Slide 4: Two Formulas: C = πd & C = 2πr
  [
    say(
      "Because Pi equals C divided by d, multiplying gives our first master formula: C equals Pi times d. And since diameter is twice the radius, d equals 2 r, swapping d for 2 r gives our second master formula: C equals 2 times Pi times r!",
      "story_s4_1"
    ),
    emphasize("Know diameter? Use C equals Pi d. Know radius? Use C equals 2 Pi r.", "story_s4_2"),
    instruct("Use 22 over 7 for multiples of 7, and 3.14 for other diameters or radii!", "story_s4_3"),
  ],
  // Slide 5: Wheels in Motion & Enter the Lab
  [
    say(
      "Alex rides a bike with a 70 centimeter wheel diameter. One full spin travels C equals 22 over 7 times 70, which equals 220 centimeters! Engineers rely on circumference for speedometers, gears, and Ferris wheels. Ready to test it yourself?",
      "story_s5_1"
    ),
    emphasize("1 full wheel rotation equals 1 full circumference distance.", "story_s5_2"),
    celebrate("Step into the Simulation Lab to roll wheels, wrap diameters, and solve puzzles!", "story_s5_3"),
  ],
];

export function storyNarration(slideIndex) {
  return STORY_NARRATIONS[slideIndex] || STORY_NARRATIONS[0];
}

export const SIMULATE_NARRATIONS = {
  "1_1": [
    instruct(
      "Activity 1: Bicycle Tire Tread. Adjust the bike wheel's radius, then roll it 1 full turn to watch its tread unroll flat along the ruler!",
      "sim_1_1"
    ),
  ],
  "1_2": [
    instruct(
      "Activity 2: Watermelon Ribbon. Chef Mario wraps ribbon around a watermelon slice. Change the radius and roll to measure its outer edge!",
      "sim_1_2"
    ),
  ],
  "1_3": [
    instruct(
      "Activity 3: Ferris Wheel Outer Rim. Engineers string lights around a giant Ferris wheel. Adjust the radius and spin 1 full turn to unroll the cable!",
      "sim_1_3"
    ),
  ],
  "2_1": [
    instruct(
      "Activity 1: Circular Flower Bed Fence. Pick a diameter and Pi value, predict the fence length, then watch 3.14 diameters wrap around the rim!",
      "sim_2_1"
    ),
  ],
  "2_2": [
    instruct(
      "Activity 2: Wall Clock Gold Border. A clockmaker fits gold trim around a clock with diameter 20 centimeters. Predict C equals 3.14 times d and test by wrapping diameters!",
      "sim_2_2"
    ),
  ],
  "2_3": [
    instruct(
      "Activity 3: Running Track Circular Turn. Athletes sprint around a stadium track with diameter 70 meters. Test C equals Pi times d and see how 3.14 diameters equal 1 lap!",
      "sim_2_3"
    ),
  ],
  "3_1": [
    think(
      "Activity 1: Measuring a Tree Trunk. A forester measures around a tree trunk with circumference 44 centimeters and Pi equals 22 over 7. Adjust the probe slider or type d to match!",
      "sim_3_1"
    ),
  ],
  "3_2": [
    think(
      "Activity 2: Swimming Pool Safety Rope. A lifeguard measures a pool's outer rope with circumference 62.8 meters and Pi equals 3.14. Probe different radii to match 62.8 meters!",
      "sim_3_2"
    ),
  ],
  "3_3": [
    think(
      "Activity 3: Giant Gold Coin Edge. A curator measures a ceremonial gold coin with circumference 88 centimeters and Pi equals 22 over 7. Find its unknown diameter d!",
      "sim_3_3"
    ),
  ],
};

export function simulateNarration(station, actIdx) {
  return SIMULATE_NARRATIONS[`${station}_${actIdx + 1}`] || SIMULATE_NARRATIONS["1_1"];
}

export function reflectNarration() {
  return [
    say("Let's check your key circumference takeaways and review your scorecard!", "reflect_1"),
  ];
}

export function reflectCompleteNarration() {
  return [
    celebrate("Outstanding reflection! You are a Circumference Grand Master!", "cheer_3"),
  ];
}

export const FEEDBACK_PHRASES = [
  cheer("Awesome! Ribbon unrolled flat along the ruler!", "cheer_1"),
  cheer("Awesome reverse engineering!", "cheer_2"),
  celebrate("Outstanding reflection! You are a Circumference Grand Master!", "cheer_3"),
  cheer("Correct! Excellent circumference math!", "cheer_4"),
  instruct("Not quite! Let's try again.", "instruct_1"),
];

// Compile all core phrase definitions for scripts/generate_audio.js
export function getAllCorePhrases() {
  return [
    ...introNarration(),
    ...wonderNarration(),
    ...STORY_NARRATIONS.flat(),
    ...Object.values(SIMULATE_NARRATIONS).flat(),
    ...reflectNarration(),
    ...FEEDBACK_PHRASES,
  ];
}
