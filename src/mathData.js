/* =========================================================================
   MATH DATA & FIXED 100 PRACTICE QUESTIONS DATASET
   Contains 100 Grade 6 circumference questions across 10 worlds with pre-generated ElevenLabs audio
   ========================================================================= */

export const PRACTICE_WORLDS = [
  {
    "id": 0,
    "name": "Bicycle Wheel Kingdom",
    "icon": "🚲",
    "range": "Q1–10",
    "difficulty": 1,
    "object": "bicycle wheel",
    "unit": "cm"
  },
  {
    "id": 1,
    "name": "Pizza Planet",
    "icon": "🍕",
    "range": "Q11–20",
    "difficulty": 1,
    "object": "pizza pie",
    "unit": "cm"
  },
  {
    "id": 2,
    "name": "Clockwork Tower",
    "icon": "🕰️",
    "range": "Q21–30",
    "difficulty": 2,
    "object": "clockface",
    "unit": "cm"
  },
  {
    "id": 3,
    "name": "Ferris Wheel Island",
    "icon": "🎡",
    "range": "Q31–40",
    "difficulty": 2,
    "object": "Ferris wheel",
    "unit": "m"
  },
  {
    "id": 4,
    "name": "Track & Field Arena",
    "icon": "🏃",
    "range": "Q41–50",
    "difficulty": 3,
    "object": "circular track",
    "unit": "m"
  },
  {
    "id": 5,
    "name": "Coin Vault",
    "icon": "🪙",
    "range": "Q51–60",
    "difficulty": 3,
    "object": "giant gold coin",
    "unit": "mm"
  },
  {
    "id": 6,
    "name": "Sunken Plate Reef",
    "icon": "🍽️",
    "range": "Q61–70",
    "difficulty": 3,
    "object": "ceramic plate",
    "unit": "cm"
  },
  {
    "id": 7,
    "name": "Flower Bed Garden",
    "icon": "🌻",
    "range": "Q71–80",
    "difficulty": 4,
    "object": "flower bed",
    "unit": "m"
  },
  {
    "id": 8,
    "name": "Orbiting Satellites",
    "icon": "🛰️",
    "range": "Q81–90",
    "difficulty": 4,
    "object": "space station ring",
    "unit": "km"
  },
  {
    "id": 9,
    "name": "Golden Medal Citadel",
    "icon": "🥇",
    "range": "Q91–100",
    "difficulty": 4,
    "object": "champion medal",
    "unit": "cm"
  }
];

export const ALL_100_QUESTIONS = {
  "0": [
    {
      "key": "w0_q0",
      "prompt": "Leo is measuring a circular bicycle wheel. Its radius is 7 cm. Find its circumference (take π = 22/7).",
      "promptAudioText": "Leo is measuring a circular bicycle wheel. Its radius is 7 centimeters. Find its circumference, take Pi = 22 over 7.",
      "options": [
        "66 cm",
        "14 cm",
        "44 cm",
        "22 cm"
      ],
      "correctIndex": 2,
      "explanation": "Circumference C = 2 × π × r = 2 × 22/7 × 7 = 44 cm.",
      "diagramData": {
        "radius": 7,
        "diameter": 14,
        "radius2": 14,
        "mode": "radius",
        "circumference": 44,
        "rotations": 1
      }
    },
    {
      "key": "w0_q1",
      "prompt": "Emma has a circular bicycle wheel with a diameter of 30 cm. Calculate the circumference around it (take π = 3.14).",
      "promptAudioText": "Emma has a circular bicycle wheel with a diameter of 30 centimeters. Calculate the circumference around it, take Pi = 3 point 1 4.",
      "options": [
        "94.2 cm",
        "60 cm",
        "47.1 cm",
        "188.4 cm"
      ],
      "correctIndex": 0,
      "explanation": "Circumference C = π × d = 3.14 × 30 = 94.2 cm.",
      "diagramData": {
        "radius": 15,
        "diameter": 30,
        "radius2": 14,
        "mode": "diameter",
        "circumference": 94.2,
        "rotations": 1
      }
    },
    {
      "key": "w0_q2",
      "prompt": "Alex is measuring a circular bicycle wheel. Its radius is 21 cm. Find its circumference (take π = 22/7).",
      "promptAudioText": "Alex is measuring a circular bicycle wheel. Its radius is 21 centimeters. Find its circumference, take Pi = 22 over 7.",
      "options": [
        "42 cm",
        "132 cm",
        "198 cm",
        "66 cm"
      ],
      "correctIndex": 1,
      "explanation": "Circumference C = 2 × π × r = 2 × 22/7 × 21 = 132 cm.",
      "diagramData": {
        "radius": 21,
        "diameter": 42,
        "radius2": 14,
        "mode": "radius",
        "circumference": 132,
        "rotations": 1
      }
    },
    {
      "key": "w0_q3",
      "prompt": "Sophia knows the circumference of a circular bicycle wheel is 157 cm. What is its radius? (take π = 3.14)",
      "promptAudioText": "Sophia knows the circumference of a circular bicycle wheel is 157 centimeters. What is its radius, take Pi = 3 point 1 4?",
      "options": [
        "50 cm",
        "50 cm",
        "50 cm",
        "25 cm"
      ],
      "correctIndex": 3,
      "explanation": "Radius r = C ÷ (2 × π) = 157 ÷ (2 × 3.14) = 25 cm.",
      "diagramData": {
        "radius": 25,
        "diameter": 50,
        "radius2": 14,
        "mode": "find_r",
        "circumference": 157,
        "rotations": 1
      }
    },
    {
      "key": "w0_q4",
      "prompt": "Oliver is measuring a circular bicycle wheel. Its radius is 14 cm. Find its circumference (take π = 22/7).",
      "promptAudioText": "Oliver is measuring a circular bicycle wheel. Its radius is 14 centimeters. Find its circumference, take Pi = 22 over 7.",
      "options": [
        "28 cm",
        "132 cm",
        "88 cm",
        "44 cm"
      ],
      "correctIndex": 2,
      "explanation": "Circumference C = 2 × π × r = 2 × 22/7 × 14 = 88 cm.",
      "diagramData": {
        "radius": 14,
        "diameter": 28,
        "radius2": 14,
        "mode": "radius",
        "circumference": 88,
        "rotations": 1
      }
    },
    {
      "key": "w0_q5",
      "prompt": "Jack has a circular bicycle wheel with a diameter of 70 cm. Calculate the circumference around it (take π = 3.14).",
      "promptAudioText": "Jack has a circular bicycle wheel with a diameter of 70 centimeters. Calculate the circumference around it, take Pi = 3 point 1 4.",
      "options": [
        "439.6 cm",
        "109.9 cm",
        "140 cm",
        "219.8 cm"
      ],
      "correctIndex": 3,
      "explanation": "Circumference C = π × d = 3.14 × 70 = 219.8 cm.",
      "diagramData": {
        "radius": 35,
        "diameter": 70,
        "radius2": 14,
        "mode": "diameter",
        "circumference": 219.8,
        "rotations": 1
      }
    },
    {
      "key": "w0_q6",
      "prompt": "Maya is measuring a circular bicycle wheel. Its radius is 7 cm. Find its circumference (take π = 22/7).",
      "promptAudioText": "Maya is measuring a circular bicycle wheel. Its radius is 7 centimeters. Find its circumference, take Pi = 22 over 7.",
      "options": [
        "44 cm",
        "66 cm",
        "22 cm",
        "14 cm"
      ],
      "correctIndex": 0,
      "explanation": "Circumference C = 2 × π × r = 2 × 22/7 × 7 = 44 cm.",
      "diagramData": {
        "radius": 7,
        "diameter": 14,
        "radius2": 14,
        "mode": "radius",
        "circumference": 44,
        "rotations": 1
      }
    },
    {
      "key": "w0_q7",
      "prompt": "Lucas knows the circumference of a circular bicycle wheel is 282.6 cm. What is its radius? (take π = 3.14)",
      "promptAudioText": "Lucas knows the circumference of a circular bicycle wheel is 282.6 centimeters. What is its radius, take Pi = 3 point 1 4?",
      "options": [
        "90 cm",
        "45 cm",
        "90 cm",
        "90 cm"
      ],
      "correctIndex": 1,
      "explanation": "Radius r = C ÷ (2 × π) = 282.6 ÷ (2 × 3.14) = 45 cm.",
      "diagramData": {
        "radius": 45,
        "diameter": 90,
        "radius2": 14,
        "mode": "find_r",
        "circumference": 282.6,
        "rotations": 1
      }
    },
    {
      "key": "w0_q8",
      "prompt": "Ethan is measuring a circular bicycle wheel. Its radius is 21 cm. Find its circumference (take π = 22/7).",
      "promptAudioText": "Ethan is measuring a circular bicycle wheel. Its radius is 21 centimeters. Find its circumference, take Pi = 22 over 7.",
      "options": [
        "66 cm",
        "198 cm",
        "132 cm",
        "42 cm"
      ],
      "correctIndex": 2,
      "explanation": "Circumference C = 2 × π × r = 2 × 22/7 × 21 = 132 cm.",
      "diagramData": {
        "radius": 21,
        "diameter": 42,
        "radius2": 14,
        "mode": "radius",
        "circumference": 132,
        "rotations": 1
      }
    },
    {
      "key": "w0_q9",
      "prompt": "Chloe has a circular bicycle wheel with a diameter of 110 cm. Calculate the circumference around it (take π = 3.14).",
      "promptAudioText": "Chloe has a circular bicycle wheel with a diameter of 110 centimeters. Calculate the circumference around it, take Pi = 3 point 1 4.",
      "options": [
        "172.7 cm",
        "690.8 cm",
        "220 cm",
        "345.4 cm"
      ],
      "correctIndex": 3,
      "explanation": "Circumference C = π × d = 3.14 × 110 = 345.4 cm.",
      "diagramData": {
        "radius": 55,
        "diameter": 110,
        "radius2": 14,
        "mode": "diameter",
        "circumference": 345.4,
        "rotations": 1
      }
    }
  ],
  "1": [
    {
      "key": "w1_q0",
      "prompt": "Alex is measuring a circular pizza pie. Its radius is 7 cm. Find its circumference (take π = 22/7).",
      "promptAudioText": "Alex is measuring a circular pizza pie. Its radius is 7 centimeters. Find its circumference, take Pi = 22 over 7.",
      "options": [
        "22 cm",
        "66 cm",
        "14 cm",
        "44 cm"
      ],
      "correctIndex": 3,
      "explanation": "Circumference C = 2 × π × r = 2 × 22/7 × 7 = 44 cm.",
      "diagramData": {
        "radius": 7,
        "diameter": 14,
        "radius2": 14,
        "mode": "radius",
        "circumference": 44,
        "rotations": 1
      }
    },
    {
      "key": "w1_q1",
      "prompt": "Sophia has a circular pizza pie with a diameter of 30 cm. Calculate the circumference around it (take π = 3.14).",
      "promptAudioText": "Sophia has a circular pizza pie with a diameter of 30 centimeters. Calculate the circumference around it, take Pi = 3 point 1 4.",
      "options": [
        "47.1 cm",
        "188.4 cm",
        "60 cm",
        "94.2 cm"
      ],
      "correctIndex": 3,
      "explanation": "Circumference C = π × d = 3.14 × 30 = 94.2 cm.",
      "diagramData": {
        "radius": 15,
        "diameter": 30,
        "radius2": 14,
        "mode": "diameter",
        "circumference": 94.2,
        "rotations": 1
      }
    },
    {
      "key": "w1_q2",
      "prompt": "Oliver is measuring a circular pizza pie. Its radius is 21 cm. Find its circumference (take π = 22/7).",
      "promptAudioText": "Oliver is measuring a circular pizza pie. Its radius is 21 centimeters. Find its circumference, take Pi = 22 over 7.",
      "options": [
        "198 cm",
        "42 cm",
        "132 cm",
        "66 cm"
      ],
      "correctIndex": 2,
      "explanation": "Circumference C = 2 × π × r = 2 × 22/7 × 21 = 132 cm.",
      "diagramData": {
        "radius": 21,
        "diameter": 42,
        "radius2": 14,
        "mode": "radius",
        "circumference": 132,
        "rotations": 1
      }
    },
    {
      "key": "w1_q3",
      "prompt": "Jack knows the circumference of a circular pizza pie is 157 cm. What is its radius? (take π = 3.14)",
      "promptAudioText": "Jack knows the circumference of a circular pizza pie is 157 centimeters. What is its radius, take Pi = 3 point 1 4?",
      "options": [
        "50 cm",
        "25 cm",
        "50 cm",
        "50 cm"
      ],
      "correctIndex": 1,
      "explanation": "Radius r = C ÷ (2 × π) = 157 ÷ (2 × 3.14) = 25 cm.",
      "diagramData": {
        "radius": 25,
        "diameter": 50,
        "radius2": 14,
        "mode": "find_r",
        "circumference": 157,
        "rotations": 1
      }
    },
    {
      "key": "w1_q4",
      "prompt": "Maya is measuring a circular pizza pie. Its radius is 14 cm. Find its circumference (take π = 22/7).",
      "promptAudioText": "Maya is measuring a circular pizza pie. Its radius is 14 centimeters. Find its circumference, take Pi = 22 over 7.",
      "options": [
        "28 cm",
        "44 cm",
        "132 cm",
        "88 cm"
      ],
      "correctIndex": 3,
      "explanation": "Circumference C = 2 × π × r = 2 × 22/7 × 14 = 88 cm.",
      "diagramData": {
        "radius": 14,
        "diameter": 28,
        "radius2": 14,
        "mode": "radius",
        "circumference": 88,
        "rotations": 1
      }
    },
    {
      "key": "w1_q5",
      "prompt": "Lucas has a circular pizza pie with a diameter of 70 cm. Calculate the circumference around it (take π = 3.14).",
      "promptAudioText": "Lucas has a circular pizza pie with a diameter of 70 centimeters. Calculate the circumference around it, take Pi = 3 point 1 4.",
      "options": [
        "219.8 cm",
        "109.9 cm",
        "439.6 cm",
        "140 cm"
      ],
      "correctIndex": 0,
      "explanation": "Circumference C = π × d = 3.14 × 70 = 219.8 cm.",
      "diagramData": {
        "radius": 35,
        "diameter": 70,
        "radius2": 14,
        "mode": "diameter",
        "circumference": 219.8,
        "rotations": 1
      }
    },
    {
      "key": "w1_q6",
      "prompt": "Ethan is measuring a circular pizza pie. Its radius is 7 cm. Find its circumference (take π = 22/7).",
      "promptAudioText": "Ethan is measuring a circular pizza pie. Its radius is 7 centimeters. Find its circumference, take Pi = 22 over 7.",
      "options": [
        "66 cm",
        "22 cm",
        "14 cm",
        "44 cm"
      ],
      "correctIndex": 3,
      "explanation": "Circumference C = 2 × π × r = 2 × 22/7 × 7 = 44 cm.",
      "diagramData": {
        "radius": 7,
        "diameter": 14,
        "radius2": 14,
        "mode": "radius",
        "circumference": 44,
        "rotations": 1
      }
    },
    {
      "key": "w1_q7",
      "prompt": "Chloe knows the circumference of a circular pizza pie is 282.6 cm. What is its radius? (take π = 3.14)",
      "promptAudioText": "Chloe knows the circumference of a circular pizza pie is 282.6 centimeters. What is its radius, take Pi = 3 point 1 4?",
      "options": [
        "45 cm",
        "90 cm",
        "90 cm",
        "90 cm"
      ],
      "correctIndex": 0,
      "explanation": "Radius r = C ÷ (2 × π) = 282.6 ÷ (2 × 3.14) = 45 cm.",
      "diagramData": {
        "radius": 45,
        "diameter": 90,
        "radius2": 14,
        "mode": "find_r",
        "circumference": 282.6,
        "rotations": 1
      }
    },
    {
      "key": "w1_q8",
      "prompt": "Noah is measuring a circular pizza pie. Its radius is 21 cm. Find its circumference (take π = 22/7).",
      "promptAudioText": "Noah is measuring a circular pizza pie. Its radius is 21 centimeters. Find its circumference, take Pi = 22 over 7.",
      "options": [
        "198 cm",
        "42 cm",
        "66 cm",
        "132 cm"
      ],
      "correctIndex": 3,
      "explanation": "Circumference C = 2 × π × r = 2 × 22/7 × 21 = 132 cm.",
      "diagramData": {
        "radius": 21,
        "diameter": 42,
        "radius2": 14,
        "mode": "radius",
        "circumference": 132,
        "rotations": 1
      }
    },
    {
      "key": "w1_q9",
      "prompt": "Liam has a circular pizza pie with a diameter of 110 cm. Calculate the circumference around it (take π = 3.14).",
      "promptAudioText": "Liam has a circular pizza pie with a diameter of 110 centimeters. Calculate the circumference around it, take Pi = 3 point 1 4.",
      "options": [
        "172.7 cm",
        "345.4 cm",
        "220 cm",
        "690.8 cm"
      ],
      "correctIndex": 1,
      "explanation": "Circumference C = π × d = 3.14 × 110 = 345.4 cm.",
      "diagramData": {
        "radius": 55,
        "diameter": 110,
        "radius2": 14,
        "mode": "diameter",
        "circumference": 345.4,
        "rotations": 1
      }
    }
  ],
  "2": [
    {
      "key": "w2_q0",
      "prompt": "Oliver is measuring a circular clockface. Its radius is 14 cm. Find its circumference (take π = 22/7).",
      "promptAudioText": "Oliver is measuring a circular clockface. Its radius is 14 centimeters. Find its circumference, take Pi = 22 over 7.",
      "options": [
        "88 cm",
        "28 cm",
        "44 cm",
        "132 cm"
      ],
      "correctIndex": 0,
      "explanation": "Circumference C = 2 × π × r = 2 × 22/7 × 14 = 88 cm.",
      "diagramData": {
        "radius": 14,
        "diameter": 28,
        "radius2": 14,
        "mode": "radius",
        "circumference": 88,
        "rotations": 1
      }
    },
    {
      "key": "w2_q1",
      "prompt": "Jack has a circular clockface with a diameter of 30 cm. Calculate the circumference around it (take π = 3.14).",
      "promptAudioText": "Jack has a circular clockface with a diameter of 30 centimeters. Calculate the circumference around it, take Pi = 3 point 1 4.",
      "options": [
        "47.1 cm",
        "188.4 cm",
        "94.2 cm",
        "60 cm"
      ],
      "correctIndex": 2,
      "explanation": "Circumference C = π × d = 3.14 × 30 = 94.2 cm.",
      "diagramData": {
        "radius": 15,
        "diameter": 30,
        "radius2": 14,
        "mode": "diameter",
        "circumference": 94.2,
        "rotations": 1
      }
    },
    {
      "key": "w2_q2",
      "prompt": "A circular clockface has a measured circumference of 264 cm. What is its diameter? (take π = 22/7)",
      "promptAudioText": "A circular clockface has a measured circumference of 264 centimeters. What is its diameter, take Pi = 22 over 7?",
      "options": [
        "168 cm",
        "829.71 cm",
        "42 cm",
        "84 cm"
      ],
      "correctIndex": 3,
      "explanation": "Diameter d = C ÷ π = 264 ÷ 22/7 = 84 cm.",
      "diagramData": {
        "radius": 42,
        "diameter": 84,
        "radius2": 14,
        "mode": "find_d",
        "circumference": 264,
        "rotations": 1
      }
    },
    {
      "key": "w2_q3",
      "prompt": "Lucas knows the circumference of a circular clockface is 157 cm. What is its radius? (take π = 3.14)",
      "promptAudioText": "Lucas knows the circumference of a circular clockface is 157 centimeters. What is its radius, take Pi = 3 point 1 4?",
      "options": [
        "50 cm",
        "50 cm",
        "25 cm",
        "50 cm"
      ],
      "correctIndex": 2,
      "explanation": "Radius r = C ÷ (2 × π) = 157 ÷ (2 × 3.14) = 25 cm.",
      "diagramData": {
        "radius": 25,
        "diameter": 50,
        "radius2": 14,
        "mode": "find_r",
        "circumference": 157,
        "rotations": 1
      }
    },
    {
      "key": "w2_q4",
      "prompt": "Ethan is measuring a circular clockface. Its radius is 28 cm. Find its circumference (take π = 22/7).",
      "promptAudioText": "Ethan is measuring a circular clockface. Its radius is 28 centimeters. Find its circumference, take Pi = 22 over 7.",
      "options": [
        "264 cm",
        "176 cm",
        "88 cm",
        "56 cm"
      ],
      "correctIndex": 1,
      "explanation": "Circumference C = 2 × π × r = 2 × 22/7 × 28 = 176 cm.",
      "diagramData": {
        "radius": 28,
        "diameter": 56,
        "radius2": 14,
        "mode": "radius",
        "circumference": 176,
        "rotations": 1
      }
    },
    {
      "key": "w2_q5",
      "prompt": "Chloe has a circular clockface with a diameter of 70 cm. Calculate the circumference around it (take π = 3.14).",
      "promptAudioText": "Chloe has a circular clockface with a diameter of 70 centimeters. Calculate the circumference around it, take Pi = 3 point 1 4.",
      "options": [
        "140 cm",
        "219.8 cm",
        "439.6 cm",
        "109.9 cm"
      ],
      "correctIndex": 1,
      "explanation": "Circumference C = π × d = 3.14 × 70 = 219.8 cm.",
      "diagramData": {
        "radius": 35,
        "diameter": 70,
        "radius2": 14,
        "mode": "diameter",
        "circumference": 219.8,
        "rotations": 1
      }
    },
    {
      "key": "w2_q6",
      "prompt": "A circular clockface has a measured circumference of 88 cm. What is its diameter? (take π = 22/7)",
      "promptAudioText": "A circular clockface has a measured circumference of 88 centimeters. What is its diameter, take Pi = 22 over 7?",
      "options": [
        "56 cm",
        "14 cm",
        "276.57 cm",
        "28 cm"
      ],
      "correctIndex": 3,
      "explanation": "Diameter d = C ÷ π = 88 ÷ 22/7 = 28 cm.",
      "diagramData": {
        "radius": 14,
        "diameter": 28,
        "radius2": 14,
        "mode": "find_d",
        "circumference": 88,
        "rotations": 1
      }
    },
    {
      "key": "w2_q7",
      "prompt": "Liam knows the circumference of a circular clockface is 282.6 cm. What is its radius? (take π = 3.14)",
      "promptAudioText": "Liam knows the circumference of a circular clockface is 282.6 centimeters. What is its radius, take Pi = 3 point 1 4?",
      "options": [
        "90 cm",
        "90 cm",
        "45 cm",
        "90 cm"
      ],
      "correctIndex": 2,
      "explanation": "Radius r = C ÷ (2 × π) = 282.6 ÷ (2 × 3.14) = 45 cm.",
      "diagramData": {
        "radius": 45,
        "diameter": 90,
        "radius2": 14,
        "mode": "find_r",
        "circumference": 282.6,
        "rotations": 1
      }
    },
    {
      "key": "w2_q8",
      "prompt": "Harper is measuring a circular clockface. Its radius is 42 cm. Find its circumference (take π = 22/7).",
      "promptAudioText": "Harper is measuring a circular clockface. Its radius is 42 centimeters. Find its circumference, take Pi = 22 over 7.",
      "options": [
        "132 cm",
        "84 cm",
        "396 cm",
        "264 cm"
      ],
      "correctIndex": 3,
      "explanation": "Circumference C = 2 × π × r = 2 × 22/7 × 42 = 264 cm.",
      "diagramData": {
        "radius": 42,
        "diameter": 84,
        "radius2": 14,
        "mode": "radius",
        "circumference": 264,
        "rotations": 1
      }
    },
    {
      "key": "w2_q9",
      "prompt": "Ava has a circular clockface with a diameter of 110 cm. Calculate the circumference around it (take π = 3.14).",
      "promptAudioText": "Ava has a circular clockface with a diameter of 110 centimeters. Calculate the circumference around it, take Pi = 3 point 1 4.",
      "options": [
        "220 cm",
        "345.4 cm",
        "172.7 cm",
        "690.8 cm"
      ],
      "correctIndex": 1,
      "explanation": "Circumference C = π × d = 3.14 × 110 = 345.4 cm.",
      "diagramData": {
        "radius": 55,
        "diameter": 110,
        "radius2": 14,
        "mode": "diameter",
        "circumference": 345.4,
        "rotations": 1
      }
    }
  ],
  "3": [
    {
      "key": "w3_q0",
      "prompt": "Maya is measuring a circular Ferris wheel. Its radius is 14 m. Find its circumference (take π = 22/7).",
      "promptAudioText": "Maya is measuring a circular Ferris wheel. Its radius is 14 meters. Find its circumference, take Pi = 22 over 7.",
      "options": [
        "88 m",
        "28 m",
        "44 m",
        "132 m"
      ],
      "correctIndex": 0,
      "explanation": "Circumference C = 2 × π × r = 2 × 22/7 × 14 = 88 m.",
      "diagramData": {
        "radius": 14,
        "diameter": 28,
        "radius2": 14,
        "mode": "radius",
        "circumference": 88,
        "rotations": 1
      }
    },
    {
      "key": "w3_q1",
      "prompt": "Lucas has a circular Ferris wheel with a diameter of 30 m. Calculate the circumference around it (take π = 3.14).",
      "promptAudioText": "Lucas has a circular Ferris wheel with a diameter of 30 meters. Calculate the circumference around it, take Pi = 3 point 1 4.",
      "options": [
        "94.2 m",
        "188.4 m",
        "60 m",
        "47.1 m"
      ],
      "correctIndex": 0,
      "explanation": "Circumference C = π × d = 3.14 × 30 = 94.2 m.",
      "diagramData": {
        "radius": 15,
        "diameter": 30,
        "radius2": 14,
        "mode": "diameter",
        "circumference": 94.2,
        "rotations": 1
      }
    },
    {
      "key": "w3_q2",
      "prompt": "A circular Ferris wheel has a measured circumference of 264 m. What is its diameter? (take π = 22/7)",
      "promptAudioText": "A circular Ferris wheel has a measured circumference of 264 meters. What is its diameter, take Pi = 22 over 7?",
      "options": [
        "42 m",
        "829.71 m",
        "168 m",
        "84 m"
      ],
      "correctIndex": 3,
      "explanation": "Diameter d = C ÷ π = 264 ÷ 22/7 = 84 m.",
      "diagramData": {
        "radius": 42,
        "diameter": 84,
        "radius2": 14,
        "mode": "find_d",
        "circumference": 264,
        "rotations": 1
      }
    },
    {
      "key": "w3_q3",
      "prompt": "Chloe knows the circumference of a circular Ferris wheel is 157 m. What is its radius? (take π = 3.14)",
      "promptAudioText": "Chloe knows the circumference of a circular Ferris wheel is 157 meters. What is its radius, take Pi = 3 point 1 4?",
      "options": [
        "25 m",
        "50 m",
        "50 m",
        "50 m"
      ],
      "correctIndex": 0,
      "explanation": "Radius r = C ÷ (2 × π) = 157 ÷ (2 × 3.14) = 25 m.",
      "diagramData": {
        "radius": 25,
        "diameter": 50,
        "radius2": 14,
        "mode": "find_r",
        "circumference": 157,
        "rotations": 1
      }
    },
    {
      "key": "w3_q4",
      "prompt": "Noah is measuring a circular Ferris wheel. Its radius is 28 m. Find its circumference (take π = 22/7).",
      "promptAudioText": "Noah is measuring a circular Ferris wheel. Its radius is 28 meters. Find its circumference, take Pi = 22 over 7.",
      "options": [
        "264 m",
        "88 m",
        "176 m",
        "56 m"
      ],
      "correctIndex": 2,
      "explanation": "Circumference C = 2 × π × r = 2 × 22/7 × 28 = 176 m.",
      "diagramData": {
        "radius": 28,
        "diameter": 56,
        "radius2": 14,
        "mode": "radius",
        "circumference": 176,
        "rotations": 1
      }
    },
    {
      "key": "w3_q5",
      "prompt": "Liam has a circular Ferris wheel with a diameter of 70 m. Calculate the circumference around it (take π = 3.14).",
      "promptAudioText": "Liam has a circular Ferris wheel with a diameter of 70 meters. Calculate the circumference around it, take Pi = 3 point 1 4.",
      "options": [
        "140 m",
        "109.9 m",
        "219.8 m",
        "439.6 m"
      ],
      "correctIndex": 2,
      "explanation": "Circumference C = π × d = 3.14 × 70 = 219.8 m.",
      "diagramData": {
        "radius": 35,
        "diameter": 70,
        "radius2": 14,
        "mode": "diameter",
        "circumference": 219.8,
        "rotations": 1
      }
    },
    {
      "key": "w3_q6",
      "prompt": "A circular Ferris wheel has a measured circumference of 88 m. What is its diameter? (take π = 22/7)",
      "promptAudioText": "A circular Ferris wheel has a measured circumference of 88 meters. What is its diameter, take Pi = 22 over 7?",
      "options": [
        "276.57 m",
        "56 m",
        "14 m",
        "28 m"
      ],
      "correctIndex": 3,
      "explanation": "Diameter d = C ÷ π = 88 ÷ 22/7 = 28 m.",
      "diagramData": {
        "radius": 14,
        "diameter": 28,
        "radius2": 14,
        "mode": "find_d",
        "circumference": 88,
        "rotations": 1
      }
    },
    {
      "key": "w3_q7",
      "prompt": "Ava knows the circumference of a circular Ferris wheel is 282.6 m. What is its radius? (take π = 3.14)",
      "promptAudioText": "Ava knows the circumference of a circular Ferris wheel is 282.6 meters. What is its radius, take Pi = 3 point 1 4?",
      "options": [
        "90 m",
        "90 m",
        "45 m",
        "90 m"
      ],
      "correctIndex": 2,
      "explanation": "Radius r = C ÷ (2 × π) = 282.6 ÷ (2 × 3.14) = 45 m.",
      "diagramData": {
        "radius": 45,
        "diameter": 90,
        "radius2": 14,
        "mode": "find_r",
        "circumference": 282.6,
        "rotations": 1
      }
    },
    {
      "key": "w3_q8",
      "prompt": "Mason is measuring a circular Ferris wheel. Its radius is 42 m. Find its circumference (take π = 22/7).",
      "promptAudioText": "Mason is measuring a circular Ferris wheel. Its radius is 42 meters. Find its circumference, take Pi = 22 over 7.",
      "options": [
        "132 m",
        "84 m",
        "396 m",
        "264 m"
      ],
      "correctIndex": 3,
      "explanation": "Circumference C = 2 × π × r = 2 × 22/7 × 42 = 264 m.",
      "diagramData": {
        "radius": 42,
        "diameter": 84,
        "radius2": 14,
        "mode": "radius",
        "circumference": 264,
        "rotations": 1
      }
    },
    {
      "key": "w3_q9",
      "prompt": "Ella has a circular Ferris wheel with a diameter of 110 m. Calculate the circumference around it (take π = 3.14).",
      "promptAudioText": "Ella has a circular Ferris wheel with a diameter of 110 meters. Calculate the circumference around it, take Pi = 3 point 1 4.",
      "options": [
        "345.4 m",
        "172.7 m",
        "690.8 m",
        "220 m"
      ],
      "correctIndex": 0,
      "explanation": "Circumference C = π × d = 3.14 × 110 = 345.4 m.",
      "diagramData": {
        "radius": 55,
        "diameter": 110,
        "radius2": 14,
        "mode": "diameter",
        "circumference": 345.4,
        "rotations": 1
      }
    }
  ],
  "4": [
    {
      "key": "w4_q0",
      "prompt": "Ethan is measuring a circular circular track. Its radius is 21 m. Find its circumference (take π = 22/7).",
      "promptAudioText": "Ethan is measuring a circular circular track. Its radius is 21 meters. Find its circumference, take Pi = 22 over 7.",
      "options": [
        "132 m",
        "66 m",
        "42 m",
        "198 m"
      ],
      "correctIndex": 0,
      "explanation": "Circumference C = 2 × π × r = 2 × 22/7 × 21 = 132 m.",
      "diagramData": {
        "radius": 21,
        "diameter": 42,
        "radius2": 14,
        "mode": "radius",
        "circumference": 132,
        "rotations": 1
      }
    },
    {
      "key": "w4_q1",
      "prompt": "Chloe has a circular circular track with a diameter of 30 m. Calculate the circumference around it (take π = 3.14).",
      "promptAudioText": "Chloe has a circular circular track with a diameter of 30 meters. Calculate the circumference around it, take Pi = 3 point 1 4.",
      "options": [
        "188.4 m",
        "94.2 m",
        "47.1 m",
        "60 m"
      ],
      "correctIndex": 1,
      "explanation": "Circumference C = π × d = 3.14 × 30 = 94.2 m.",
      "diagramData": {
        "radius": 15,
        "diameter": 30,
        "radius2": 14,
        "mode": "diameter",
        "circumference": 94.2,
        "rotations": 1
      }
    },
    {
      "key": "w4_q2",
      "prompt": "A circular circular track has a measured circumference of 396 m. What is its diameter? (take π = 22/7)",
      "promptAudioText": "A circular circular track has a measured circumference of 396 meters. What is its diameter, take Pi = 22 over 7?",
      "options": [
        "1244.57 m",
        "252 m",
        "63 m",
        "126 m"
      ],
      "correctIndex": 3,
      "explanation": "Diameter d = C ÷ π = 396 ÷ 22/7 = 126 m.",
      "diagramData": {
        "radius": 63,
        "diameter": 126,
        "radius2": 14,
        "mode": "find_d",
        "circumference": 396,
        "rotations": 1
      }
    },
    {
      "key": "w4_q3",
      "prompt": "A circular track with radius 25 m completes 6 full rotations. What total distance does it travel? (take π = 3.14)",
      "promptAudioText": "A circular track with radius 25 meters completes 6 full rotations. What total distance does it travel, take Pi = 3 point 1 4?",
      "options": [
        "150 m",
        "300 m",
        "942 m",
        "157 m"
      ],
      "correctIndex": 2,
      "explanation": "Distance = C × rotations = 157 × 6 = 942 m.",
      "diagramData": {
        "radius": 25,
        "diameter": 50,
        "radius2": 14,
        "mode": "rotation",
        "circumference": 157,
        "rotations": 6
      }
    },
    {
      "key": "w4_q4",
      "prompt": "Harper is measuring a circular circular track. Its radius is 42 m. Find its circumference (take π = 22/7).",
      "promptAudioText": "Harper is measuring a circular circular track. Its radius is 42 meters. Find its circumference, take Pi = 22 over 7.",
      "options": [
        "396 m",
        "264 m",
        "132 m",
        "84 m"
      ],
      "correctIndex": 1,
      "explanation": "Circumference C = 2 × π × r = 2 × 22/7 × 42 = 264 m.",
      "diagramData": {
        "radius": 42,
        "diameter": 84,
        "radius2": 14,
        "mode": "radius",
        "circumference": 264,
        "rotations": 1
      }
    },
    {
      "key": "w4_q5",
      "prompt": "Ava has a circular circular track with a diameter of 70 m. Calculate the circumference around it (take π = 3.14).",
      "promptAudioText": "Ava has a circular circular track with a diameter of 70 meters. Calculate the circumference around it, take Pi = 3 point 1 4.",
      "options": [
        "439.6 m",
        "140 m",
        "109.9 m",
        "219.8 m"
      ],
      "correctIndex": 3,
      "explanation": "Circumference C = π × d = 3.14 × 70 = 219.8 m.",
      "diagramData": {
        "radius": 35,
        "diameter": 70,
        "radius2": 14,
        "mode": "diameter",
        "circumference": 219.8,
        "rotations": 1
      }
    },
    {
      "key": "w4_q6",
      "prompt": "A circular circular track has a measured circumference of 132 m. What is its diameter? (take π = 22/7)",
      "promptAudioText": "A circular circular track has a measured circumference of 132 meters. What is its diameter, take Pi = 22 over 7?",
      "options": [
        "21 m",
        "84 m",
        "42 m",
        "414.86 m"
      ],
      "correctIndex": 2,
      "explanation": "Diameter d = C ÷ π = 132 ÷ 22/7 = 42 m.",
      "diagramData": {
        "radius": 21,
        "diameter": 42,
        "radius2": 14,
        "mode": "find_d",
        "circumference": 132,
        "rotations": 1
      }
    },
    {
      "key": "w4_q7",
      "prompt": "A circular track with radius 45 m completes 6 full rotations. What total distance does it travel? (take π = 3.14)",
      "promptAudioText": "A circular track with radius 45 meters completes 6 full rotations. What total distance does it travel, take Pi = 3 point 1 4?",
      "options": [
        "282.6 m",
        "270 m",
        "540 m",
        "1695.6 m"
      ],
      "correctIndex": 3,
      "explanation": "Distance = C × rotations = 282.6 × 6 = 1695.6 m.",
      "diagramData": {
        "radius": 45,
        "diameter": 90,
        "radius2": 14,
        "mode": "rotation",
        "circumference": 282.6,
        "rotations": 6
      }
    },
    {
      "key": "w4_q8",
      "prompt": "James is measuring a circular circular track. Its radius is 63 m. Find its circumference (take π = 22/7).",
      "promptAudioText": "James is measuring a circular circular track. Its radius is 63 meters. Find its circumference, take Pi = 22 over 7.",
      "options": [
        "126 m",
        "198 m",
        "396 m",
        "594 m"
      ],
      "correctIndex": 2,
      "explanation": "Circumference C = 2 × π × r = 2 × 22/7 × 63 = 396 m.",
      "diagramData": {
        "radius": 63,
        "diameter": 126,
        "radius2": 14,
        "mode": "radius",
        "circumference": 396,
        "rotations": 1
      }
    },
    {
      "key": "w4_q9",
      "prompt": "Mia has a circular circular track with a diameter of 110 m. Calculate the circumference around it (take π = 3.14).",
      "promptAudioText": "Mia has a circular circular track with a diameter of 110 meters. Calculate the circumference around it, take Pi = 3 point 1 4.",
      "options": [
        "690.8 m",
        "172.7 m",
        "220 m",
        "345.4 m"
      ],
      "correctIndex": 3,
      "explanation": "Circumference C = π × d = 3.14 × 110 = 345.4 m.",
      "diagramData": {
        "radius": 55,
        "diameter": 110,
        "radius2": 14,
        "mode": "diameter",
        "circumference": 345.4,
        "rotations": 1
      }
    }
  ],
  "5": [
    {
      "key": "w5_q0",
      "prompt": "Noah is measuring a circular giant gold coin. Its radius is 21 mm. Find its circumference (take π = 22/7).",
      "promptAudioText": "Noah is measuring a circular giant gold coin. Its radius is 21 millimeters. Find its circumference, take Pi = 22 over 7.",
      "options": [
        "66 mm",
        "198 mm",
        "42 mm",
        "132 mm"
      ],
      "correctIndex": 3,
      "explanation": "Circumference C = 2 × π × r = 2 × 22/7 × 21 = 132 mm.",
      "diagramData": {
        "radius": 21,
        "diameter": 42,
        "radius2": 14,
        "mode": "radius",
        "circumference": 132,
        "rotations": 1
      }
    },
    {
      "key": "w5_q1",
      "prompt": "Liam has a circular giant gold coin with a diameter of 30 mm. Calculate the circumference around it (take π = 3.14).",
      "promptAudioText": "Liam has a circular giant gold coin with a diameter of 30 millimeters. Calculate the circumference around it, take Pi = 3 point 1 4.",
      "options": [
        "47.1 mm",
        "60 mm",
        "94.2 mm",
        "188.4 mm"
      ],
      "correctIndex": 2,
      "explanation": "Circumference C = π × d = 3.14 × 30 = 94.2 mm.",
      "diagramData": {
        "radius": 15,
        "diameter": 30,
        "radius2": 14,
        "mode": "diameter",
        "circumference": 94.2,
        "rotations": 1
      }
    },
    {
      "key": "w5_q2",
      "prompt": "A circular giant gold coin has a measured circumference of 396 mm. What is its diameter? (take π = 22/7)",
      "promptAudioText": "A circular giant gold coin has a measured circumference of 396 millimeters. What is its diameter, take Pi = 22 over 7?",
      "options": [
        "126 mm",
        "252 mm",
        "63 mm",
        "1244.57 mm"
      ],
      "correctIndex": 0,
      "explanation": "Diameter d = C ÷ π = 396 ÷ 22/7 = 126 mm.",
      "diagramData": {
        "radius": 63,
        "diameter": 126,
        "radius2": 14,
        "mode": "find_d",
        "circumference": 396,
        "rotations": 1
      }
    },
    {
      "key": "w5_q3",
      "prompt": "A giant gold coin with radius 25 mm completes 6 full rotations. What total distance does it travel? (take π = 3.14)",
      "promptAudioText": "A giant gold coin with radius 25 millimeters completes 6 full rotations. What total distance does it travel, take Pi = 3 point 1 4?",
      "options": [
        "157 mm",
        "150 mm",
        "300 mm",
        "942 mm"
      ],
      "correctIndex": 3,
      "explanation": "Distance = C × rotations = 157 × 6 = 942 mm.",
      "diagramData": {
        "radius": 25,
        "diameter": 50,
        "radius2": 14,
        "mode": "rotation",
        "circumference": 157,
        "rotations": 6
      }
    },
    {
      "key": "w5_q4",
      "prompt": "Mason is measuring a circular giant gold coin. Its radius is 42 mm. Find its circumference (take π = 22/7).",
      "promptAudioText": "Mason is measuring a circular giant gold coin. Its radius is 42 millimeters. Find its circumference, take Pi = 22 over 7.",
      "options": [
        "264 mm",
        "396 mm",
        "84 mm",
        "132 mm"
      ],
      "correctIndex": 0,
      "explanation": "Circumference C = 2 × π × r = 2 × 22/7 × 42 = 264 mm.",
      "diagramData": {
        "radius": 42,
        "diameter": 84,
        "radius2": 14,
        "mode": "radius",
        "circumference": 264,
        "rotations": 1
      }
    },
    {
      "key": "w5_q5",
      "prompt": "Ella has a circular giant gold coin with a diameter of 70 mm. Calculate the circumference around it (take π = 3.14).",
      "promptAudioText": "Ella has a circular giant gold coin with a diameter of 70 millimeters. Calculate the circumference around it, take Pi = 3 point 1 4.",
      "options": [
        "140 mm",
        "109.9 mm",
        "439.6 mm",
        "219.8 mm"
      ],
      "correctIndex": 3,
      "explanation": "Circumference C = π × d = 3.14 × 70 = 219.8 mm.",
      "diagramData": {
        "radius": 35,
        "diameter": 70,
        "radius2": 14,
        "mode": "diameter",
        "circumference": 219.8,
        "rotations": 1
      }
    },
    {
      "key": "w5_q6",
      "prompt": "A circular giant gold coin has a measured circumference of 132 mm. What is its diameter? (take π = 22/7)",
      "promptAudioText": "A circular giant gold coin has a measured circumference of 132 millimeters. What is its diameter, take Pi = 22 over 7?",
      "options": [
        "414.86 mm",
        "42 mm",
        "21 mm",
        "84 mm"
      ],
      "correctIndex": 1,
      "explanation": "Diameter d = C ÷ π = 132 ÷ 22/7 = 42 mm.",
      "diagramData": {
        "radius": 21,
        "diameter": 42,
        "radius2": 14,
        "mode": "find_d",
        "circumference": 132,
        "rotations": 1
      }
    },
    {
      "key": "w5_q7",
      "prompt": "A giant gold coin with radius 45 mm completes 6 full rotations. What total distance does it travel? (take π = 3.14)",
      "promptAudioText": "A giant gold coin with radius 45 millimeters completes 6 full rotations. What total distance does it travel, take Pi = 3 point 1 4?",
      "options": [
        "270 mm",
        "282.6 mm",
        "540 mm",
        "1695.6 mm"
      ],
      "correctIndex": 3,
      "explanation": "Distance = C × rotations = 282.6 × 6 = 1695.6 mm.",
      "diagramData": {
        "radius": 45,
        "diameter": 90,
        "radius2": 14,
        "mode": "rotation",
        "circumference": 282.6,
        "rotations": 6
      }
    },
    {
      "key": "w5_q8",
      "prompt": "Logan is measuring a circular giant gold coin. Its radius is 63 mm. Find its circumference (take π = 22/7).",
      "promptAudioText": "Logan is measuring a circular giant gold coin. Its radius is 63 millimeters. Find its circumference, take Pi = 22 over 7.",
      "options": [
        "126 mm",
        "198 mm",
        "396 mm",
        "594 mm"
      ],
      "correctIndex": 2,
      "explanation": "Circumference C = 2 × π × r = 2 × 22/7 × 63 = 396 mm.",
      "diagramData": {
        "radius": 63,
        "diameter": 126,
        "radius2": 14,
        "mode": "radius",
        "circumference": 396,
        "rotations": 1
      }
    },
    {
      "key": "w5_q9",
      "prompt": "Charlotte has a circular giant gold coin with a diameter of 110 mm. Calculate the circumference around it (take π = 3.14).",
      "promptAudioText": "Charlotte has a circular giant gold coin with a diameter of 110 millimeters. Calculate the circumference around it, take Pi = 3 point 1 4.",
      "options": [
        "172.7 mm",
        "690.8 mm",
        "345.4 mm",
        "220 mm"
      ],
      "correctIndex": 2,
      "explanation": "Circumference C = π × d = 3.14 × 110 = 345.4 mm.",
      "diagramData": {
        "radius": 55,
        "diameter": 110,
        "radius2": 14,
        "mode": "diameter",
        "circumference": 345.4,
        "rotations": 1
      }
    }
  ],
  "6": [
    {
      "key": "w6_q0",
      "prompt": "Harper is measuring a circular ceramic plate. Its radius is 21 cm. Find its circumference (take π = 22/7).",
      "promptAudioText": "Harper is measuring a circular ceramic plate. Its radius is 21 centimeters. Find its circumference, take Pi = 22 over 7.",
      "options": [
        "198 cm",
        "66 cm",
        "132 cm",
        "42 cm"
      ],
      "correctIndex": 2,
      "explanation": "Circumference C = 2 × π × r = 2 × 22/7 × 21 = 132 cm.",
      "diagramData": {
        "radius": 21,
        "diameter": 42,
        "radius2": 14,
        "mode": "radius",
        "circumference": 132,
        "rotations": 1
      }
    },
    {
      "key": "w6_q1",
      "prompt": "Ava has a circular ceramic plate with a diameter of 30 cm. Calculate the circumference around it (take π = 3.14).",
      "promptAudioText": "Ava has a circular ceramic plate with a diameter of 30 centimeters. Calculate the circumference around it, take Pi = 3 point 1 4.",
      "options": [
        "188.4 cm",
        "47.1 cm",
        "94.2 cm",
        "60 cm"
      ],
      "correctIndex": 2,
      "explanation": "Circumference C = π × d = 3.14 × 30 = 94.2 cm.",
      "diagramData": {
        "radius": 15,
        "diameter": 30,
        "radius2": 14,
        "mode": "diameter",
        "circumference": 94.2,
        "rotations": 1
      }
    },
    {
      "key": "w6_q2",
      "prompt": "A circular ceramic plate has a measured circumference of 396 cm. What is its diameter? (take π = 22/7)",
      "promptAudioText": "A circular ceramic plate has a measured circumference of 396 centimeters. What is its diameter, take Pi = 22 over 7?",
      "options": [
        "252 cm",
        "63 cm",
        "126 cm",
        "1244.57 cm"
      ],
      "correctIndex": 2,
      "explanation": "Diameter d = C ÷ π = 396 ÷ 22/7 = 126 cm.",
      "diagramData": {
        "radius": 63,
        "diameter": 126,
        "radius2": 14,
        "mode": "find_d",
        "circumference": 396,
        "rotations": 1
      }
    },
    {
      "key": "w6_q3",
      "prompt": "A ceramic plate with radius 25 cm completes 6 full rotations. What total distance does it travel? (take π = 3.14)",
      "promptAudioText": "A ceramic plate with radius 25 centimeters completes 6 full rotations. What total distance does it travel, take Pi = 3 point 1 4?",
      "options": [
        "300 cm",
        "942 cm",
        "157 cm",
        "150 cm"
      ],
      "correctIndex": 1,
      "explanation": "Distance = C × rotations = 157 × 6 = 942 cm.",
      "diagramData": {
        "radius": 25,
        "diameter": 50,
        "radius2": 14,
        "mode": "rotation",
        "circumference": 157,
        "rotations": 6
      }
    },
    {
      "key": "w6_q4",
      "prompt": "James is measuring a circular ceramic plate. Its radius is 42 cm. Find its circumference (take π = 22/7).",
      "promptAudioText": "James is measuring a circular ceramic plate. Its radius is 42 centimeters. Find its circumference, take Pi = 22 over 7.",
      "options": [
        "84 cm",
        "396 cm",
        "132 cm",
        "264 cm"
      ],
      "correctIndex": 3,
      "explanation": "Circumference C = 2 × π × r = 2 × 22/7 × 42 = 264 cm.",
      "diagramData": {
        "radius": 42,
        "diameter": 84,
        "radius2": 14,
        "mode": "radius",
        "circumference": 264,
        "rotations": 1
      }
    },
    {
      "key": "w6_q5",
      "prompt": "Mia has a circular ceramic plate with a diameter of 70 cm. Calculate the circumference around it (take π = 3.14).",
      "promptAudioText": "Mia has a circular ceramic plate with a diameter of 70 centimeters. Calculate the circumference around it, take Pi = 3 point 1 4.",
      "options": [
        "140 cm",
        "439.6 cm",
        "109.9 cm",
        "219.8 cm"
      ],
      "correctIndex": 3,
      "explanation": "Circumference C = π × d = 3.14 × 70 = 219.8 cm.",
      "diagramData": {
        "radius": 35,
        "diameter": 70,
        "radius2": 14,
        "mode": "diameter",
        "circumference": 219.8,
        "rotations": 1
      }
    },
    {
      "key": "w6_q6",
      "prompt": "A circular ceramic plate has a measured circumference of 132 cm. What is its diameter? (take π = 22/7)",
      "promptAudioText": "A circular ceramic plate has a measured circumference of 132 centimeters. What is its diameter, take Pi = 22 over 7?",
      "options": [
        "21 cm",
        "42 cm",
        "84 cm",
        "414.86 cm"
      ],
      "correctIndex": 1,
      "explanation": "Diameter d = C ÷ π = 132 ÷ 22/7 = 42 cm.",
      "diagramData": {
        "radius": 21,
        "diameter": 42,
        "radius2": 14,
        "mode": "find_d",
        "circumference": 132,
        "rotations": 1
      }
    },
    {
      "key": "w6_q7",
      "prompt": "A ceramic plate with radius 45 cm completes 6 full rotations. What total distance does it travel? (take π = 3.14)",
      "promptAudioText": "A ceramic plate with radius 45 centimeters completes 6 full rotations. What total distance does it travel, take Pi = 3 point 1 4?",
      "options": [
        "540 cm",
        "282.6 cm",
        "1695.6 cm",
        "270 cm"
      ],
      "correctIndex": 2,
      "explanation": "Distance = C × rotations = 282.6 × 6 = 1695.6 cm.",
      "diagramData": {
        "radius": 45,
        "diameter": 90,
        "radius2": 14,
        "mode": "rotation",
        "circumference": 282.6,
        "rotations": 6
      }
    },
    {
      "key": "w6_q8",
      "prompt": "Leo is measuring a circular ceramic plate. Its radius is 63 cm. Find its circumference (take π = 22/7).",
      "promptAudioText": "Leo is measuring a circular ceramic plate. Its radius is 63 centimeters. Find its circumference, take Pi = 22 over 7.",
      "options": [
        "198 cm",
        "594 cm",
        "396 cm",
        "126 cm"
      ],
      "correctIndex": 2,
      "explanation": "Circumference C = 2 × π × r = 2 × 22/7 × 63 = 396 cm.",
      "diagramData": {
        "radius": 63,
        "diameter": 126,
        "radius2": 14,
        "mode": "radius",
        "circumference": 396,
        "rotations": 1
      }
    },
    {
      "key": "w6_q9",
      "prompt": "Emma has a circular ceramic plate with a diameter of 110 cm. Calculate the circumference around it (take π = 3.14).",
      "promptAudioText": "Emma has a circular ceramic plate with a diameter of 110 centimeters. Calculate the circumference around it, take Pi = 3 point 1 4.",
      "options": [
        "345.4 cm",
        "220 cm",
        "172.7 cm",
        "690.8 cm"
      ],
      "correctIndex": 0,
      "explanation": "Circumference C = π × d = 3.14 × 110 = 345.4 cm.",
      "diagramData": {
        "radius": 55,
        "diameter": 110,
        "radius2": 14,
        "mode": "diameter",
        "circumference": 345.4,
        "rotations": 1
      }
    }
  ],
  "7": [
    {
      "key": "w7_q0",
      "prompt": "Mason is measuring a circular flower bed. Its radius is 28 m. Find its circumference (take π = 22/7).",
      "promptAudioText": "Mason is measuring a circular flower bed. Its radius is 28 meters. Find its circumference, take Pi = 22 over 7.",
      "options": [
        "264 m",
        "56 m",
        "176 m",
        "88 m"
      ],
      "correctIndex": 2,
      "explanation": "Circumference C = 2 × π × r = 2 × 22/7 × 28 = 176 m.",
      "diagramData": {
        "radius": 28,
        "diameter": 56,
        "radius2": 14,
        "mode": "radius",
        "circumference": 176,
        "rotations": 1
      }
    },
    {
      "key": "w7_q1",
      "prompt": "Ella has a circular flower bed with a diameter of 30 m. Calculate the circumference around it (take π = 3.14).",
      "promptAudioText": "Ella has a circular flower bed with a diameter of 30 meters. Calculate the circumference around it, take Pi = 3 point 1 4.",
      "options": [
        "60 m",
        "47.1 m",
        "94.2 m",
        "188.4 m"
      ],
      "correctIndex": 2,
      "explanation": "Circumference C = π × d = 3.14 × 30 = 94.2 m.",
      "diagramData": {
        "radius": 15,
        "diameter": 30,
        "radius2": 14,
        "mode": "diameter",
        "circumference": 94.2,
        "rotations": 1
      }
    },
    {
      "key": "w7_q2",
      "prompt": "A circular flower bed has a measured circumference of 528 m. What is its diameter? (take π = 22/7)",
      "promptAudioText": "A circular flower bed has a measured circumference of 528 meters. What is its diameter, take Pi = 22 over 7?",
      "options": [
        "336 m",
        "1659.43 m",
        "84 m",
        "168 m"
      ],
      "correctIndex": 3,
      "explanation": "Diameter d = C ÷ π = 528 ÷ 22/7 = 168 m.",
      "diagramData": {
        "radius": 84,
        "diameter": 168,
        "radius2": 14,
        "mode": "find_d",
        "circumference": 528,
        "rotations": 1
      }
    },
    {
      "key": "w7_q3",
      "prompt": "A flower bed with radius 25 m completes 6 full rotations. What total distance does it travel? (take π = 3.14)",
      "promptAudioText": "A flower bed with radius 25 meters completes 6 full rotations. What total distance does it travel, take Pi = 3 point 1 4?",
      "options": [
        "150 m",
        "157 m",
        "300 m",
        "942 m"
      ],
      "correctIndex": 3,
      "explanation": "Distance = C × rotations = 157 × 6 = 942 m.",
      "diagramData": {
        "radius": 25,
        "diameter": 50,
        "radius2": 14,
        "mode": "rotation",
        "circumference": 157,
        "rotations": 6
      }
    },
    {
      "key": "w7_q4",
      "prompt": "Logan is measuring a circular flower bed. Its radius is 56 m. Find its circumference (take π = 22/7).",
      "promptAudioText": "Logan is measuring a circular flower bed. Its radius is 56 meters. Find its circumference, take Pi = 22 over 7.",
      "options": [
        "352 m",
        "176 m",
        "112 m",
        "528 m"
      ],
      "correctIndex": 0,
      "explanation": "Circumference C = 2 × π × r = 2 × 22/7 × 56 = 352 m.",
      "diagramData": {
        "radius": 56,
        "diameter": 112,
        "radius2": 14,
        "mode": "radius",
        "circumference": 352,
        "rotations": 1
      }
    },
    {
      "key": "w7_q5",
      "prompt": "Charlotte has a circular flower bed with a diameter of 70 m. Calculate the circumference around it (take π = 3.14).",
      "promptAudioText": "Charlotte has a circular flower bed with a diameter of 70 meters. Calculate the circumference around it, take Pi = 3 point 1 4.",
      "options": [
        "109.9 m",
        "140 m",
        "439.6 m",
        "219.8 m"
      ],
      "correctIndex": 3,
      "explanation": "Circumference C = π × d = 3.14 × 70 = 219.8 m.",
      "diagramData": {
        "radius": 35,
        "diameter": 70,
        "radius2": 14,
        "mode": "diameter",
        "circumference": 219.8,
        "rotations": 1
      }
    },
    {
      "key": "w7_q6",
      "prompt": "A circular flower bed has a measured circumference of 176 m. What is its diameter? (take π = 22/7)",
      "promptAudioText": "A circular flower bed has a measured circumference of 176 meters. What is its diameter, take Pi = 22 over 7?",
      "options": [
        "56 m",
        "553.14 m",
        "112 m",
        "28 m"
      ],
      "correctIndex": 0,
      "explanation": "Diameter d = C ÷ π = 176 ÷ 22/7 = 56 m.",
      "diagramData": {
        "radius": 28,
        "diameter": 56,
        "radius2": 14,
        "mode": "find_d",
        "circumference": 176,
        "rotations": 1
      }
    },
    {
      "key": "w7_q7",
      "prompt": "A flower bed with radius 45 m completes 6 full rotations. What total distance does it travel? (take π = 3.14)",
      "promptAudioText": "A flower bed with radius 45 meters completes 6 full rotations. What total distance does it travel, take Pi = 3 point 1 4?",
      "options": [
        "270 m",
        "1695.6 m",
        "540 m",
        "282.6 m"
      ],
      "correctIndex": 1,
      "explanation": "Distance = C × rotations = 282.6 × 6 = 1695.6 m.",
      "diagramData": {
        "radius": 45,
        "diameter": 90,
        "radius2": 14,
        "mode": "rotation",
        "circumference": 282.6,
        "rotations": 6
      }
    },
    {
      "key": "w7_q8",
      "prompt": "Alex is measuring a circular flower bed. Its radius is 84 m. Find its circumference (take π = 22/7).",
      "promptAudioText": "Alex is measuring a circular flower bed. Its radius is 84 meters. Find its circumference, take Pi = 22 over 7.",
      "options": [
        "264 m",
        "168 m",
        "528 m",
        "792 m"
      ],
      "correctIndex": 2,
      "explanation": "Circumference C = 2 × π × r = 2 × 22/7 × 84 = 528 m.",
      "diagramData": {
        "radius": 84,
        "diameter": 168,
        "radius2": 14,
        "mode": "radius",
        "circumference": 528,
        "rotations": 1
      }
    },
    {
      "key": "w7_q9",
      "prompt": "Sophia has a circular flower bed with a diameter of 110 m. Calculate the circumference around it (take π = 3.14).",
      "promptAudioText": "Sophia has a circular flower bed with a diameter of 110 meters. Calculate the circumference around it, take Pi = 3 point 1 4.",
      "options": [
        "345.4 m",
        "172.7 m",
        "220 m",
        "690.8 m"
      ],
      "correctIndex": 0,
      "explanation": "Circumference C = π × d = 3.14 × 110 = 345.4 m.",
      "diagramData": {
        "radius": 55,
        "diameter": 110,
        "radius2": 14,
        "mode": "diameter",
        "circumference": 345.4,
        "rotations": 1
      }
    }
  ],
  "8": [
    {
      "key": "w8_q0",
      "prompt": "James is measuring a circular space station ring. Its radius is 28 km. Find its circumference (take π = 22/7).",
      "promptAudioText": "James is measuring a circular space station ring. Its radius is 28 kilometers. Find its circumference, take Pi = 22 over 7.",
      "options": [
        "56 km",
        "88 km",
        "264 km",
        "176 km"
      ],
      "correctIndex": 3,
      "explanation": "Circumference C = 2 × π × r = 2 × 22/7 × 28 = 176 km.",
      "diagramData": {
        "radius": 28,
        "diameter": 56,
        "radius2": 14,
        "mode": "radius",
        "circumference": 176,
        "rotations": 1
      }
    },
    {
      "key": "w8_q1",
      "prompt": "Mia has a circular space station ring with a diameter of 30 km. Calculate the circumference around it (take π = 3.14).",
      "promptAudioText": "Mia has a circular space station ring with a diameter of 30 kilometers. Calculate the circumference around it, take Pi = 3 point 1 4.",
      "options": [
        "47.1 km",
        "60 km",
        "188.4 km",
        "94.2 km"
      ],
      "correctIndex": 3,
      "explanation": "Circumference C = π × d = 3.14 × 30 = 94.2 km.",
      "diagramData": {
        "radius": 15,
        "diameter": 30,
        "radius2": 14,
        "mode": "diameter",
        "circumference": 94.2,
        "rotations": 1
      }
    },
    {
      "key": "w8_q2",
      "prompt": "A circular space station ring has a measured circumference of 528 km. What is its diameter? (take π = 22/7)",
      "promptAudioText": "A circular space station ring has a measured circumference of 528 kilometers. What is its diameter, take Pi = 22 over 7?",
      "options": [
        "1659.43 km",
        "84 km",
        "168 km",
        "336 km"
      ],
      "correctIndex": 2,
      "explanation": "Diameter d = C ÷ π = 528 ÷ 22/7 = 168 km.",
      "diagramData": {
        "radius": 84,
        "diameter": 168,
        "radius2": 14,
        "mode": "find_d",
        "circumference": 528,
        "rotations": 1
      }
    },
    {
      "key": "w8_q3",
      "prompt": "A space station ring with radius 25 km completes 6 full rotations. What total distance does it travel? (take π = 3.14)",
      "promptAudioText": "A space station ring with radius 25 kilometers completes 6 full rotations. What total distance does it travel, take Pi = 3 point 1 4?",
      "options": [
        "942 km",
        "157 km",
        "150 km",
        "300 km"
      ],
      "correctIndex": 0,
      "explanation": "Distance = C × rotations = 157 × 6 = 942 km.",
      "diagramData": {
        "radius": 25,
        "diameter": 50,
        "radius2": 14,
        "mode": "rotation",
        "circumference": 157,
        "rotations": 6
      }
    },
    {
      "key": "w8_q4",
      "prompt": "Leo is measuring a circular space station ring. Its radius is 56 km. Find its circumference (take π = 22/7).",
      "promptAudioText": "Leo is measuring a circular space station ring. Its radius is 56 kilometers. Find its circumference, take Pi = 22 over 7.",
      "options": [
        "352 km",
        "112 km",
        "176 km",
        "528 km"
      ],
      "correctIndex": 0,
      "explanation": "Circumference C = 2 × π × r = 2 × 22/7 × 56 = 352 km.",
      "diagramData": {
        "radius": 56,
        "diameter": 112,
        "radius2": 14,
        "mode": "radius",
        "circumference": 352,
        "rotations": 1
      }
    },
    {
      "key": "w8_q5",
      "prompt": "Emma has a circular space station ring with a diameter of 70 km. Calculate the circumference around it (take π = 3.14).",
      "promptAudioText": "Emma has a circular space station ring with a diameter of 70 kilometers. Calculate the circumference around it, take Pi = 3 point 1 4.",
      "options": [
        "439.6 km",
        "219.8 km",
        "140 km",
        "109.9 km"
      ],
      "correctIndex": 1,
      "explanation": "Circumference C = π × d = 3.14 × 70 = 219.8 km.",
      "diagramData": {
        "radius": 35,
        "diameter": 70,
        "radius2": 14,
        "mode": "diameter",
        "circumference": 219.8,
        "rotations": 1
      }
    },
    {
      "key": "w8_q6",
      "prompt": "A circular space station ring has a measured circumference of 176 km. What is its diameter? (take π = 22/7)",
      "promptAudioText": "A circular space station ring has a measured circumference of 176 kilometers. What is its diameter, take Pi = 22 over 7?",
      "options": [
        "56 km",
        "112 km",
        "553.14 km",
        "28 km"
      ],
      "correctIndex": 0,
      "explanation": "Diameter d = C ÷ π = 176 ÷ 22/7 = 56 km.",
      "diagramData": {
        "radius": 28,
        "diameter": 56,
        "radius2": 14,
        "mode": "find_d",
        "circumference": 176,
        "rotations": 1
      }
    },
    {
      "key": "w8_q7",
      "prompt": "A space station ring with radius 45 km completes 6 full rotations. What total distance does it travel? (take π = 3.14)",
      "promptAudioText": "A space station ring with radius 45 kilometers completes 6 full rotations. What total distance does it travel, take Pi = 3 point 1 4?",
      "options": [
        "540 km",
        "270 km",
        "282.6 km",
        "1695.6 km"
      ],
      "correctIndex": 3,
      "explanation": "Distance = C × rotations = 282.6 × 6 = 1695.6 km.",
      "diagramData": {
        "radius": 45,
        "diameter": 90,
        "radius2": 14,
        "mode": "rotation",
        "circumference": 282.6,
        "rotations": 6
      }
    },
    {
      "key": "w8_q8",
      "prompt": "Oliver is measuring a circular space station ring. Its radius is 84 km. Find its circumference (take π = 22/7).",
      "promptAudioText": "Oliver is measuring a circular space station ring. Its radius is 84 kilometers. Find its circumference, take Pi = 22 over 7.",
      "options": [
        "528 km",
        "792 km",
        "264 km",
        "168 km"
      ],
      "correctIndex": 0,
      "explanation": "Circumference C = 2 × π × r = 2 × 22/7 × 84 = 528 km.",
      "diagramData": {
        "radius": 84,
        "diameter": 168,
        "radius2": 14,
        "mode": "radius",
        "circumference": 528,
        "rotations": 1
      }
    },
    {
      "key": "w8_q9",
      "prompt": "Jack has a circular space station ring with a diameter of 110 km. Calculate the circumference around it (take π = 3.14).",
      "promptAudioText": "Jack has a circular space station ring with a diameter of 110 kilometers. Calculate the circumference around it, take Pi = 3 point 1 4.",
      "options": [
        "172.7 km",
        "220 km",
        "690.8 km",
        "345.4 km"
      ],
      "correctIndex": 3,
      "explanation": "Circumference C = π × d = 3.14 × 110 = 345.4 km.",
      "diagramData": {
        "radius": 55,
        "diameter": 110,
        "radius2": 14,
        "mode": "diameter",
        "circumference": 345.4,
        "rotations": 1
      }
    }
  ],
  "9": [
    {
      "key": "w9_q0",
      "prompt": "Logan is measuring a circular champion medal. Its radius is 28 cm. Find its circumference (take π = 22/7).",
      "promptAudioText": "Logan is measuring a circular champion medal. Its radius is 28 centimeters. Find its circumference, take Pi = 22 over 7.",
      "options": [
        "176 cm",
        "56 cm",
        "88 cm",
        "264 cm"
      ],
      "correctIndex": 0,
      "explanation": "Circumference C = 2 × π × r = 2 × 22/7 × 28 = 176 cm.",
      "diagramData": {
        "radius": 28,
        "diameter": 56,
        "radius2": 14,
        "mode": "radius",
        "circumference": 176,
        "rotations": 1
      }
    },
    {
      "key": "w9_q1",
      "prompt": "Charlotte has a circular champion medal with a diameter of 30 cm. Calculate the circumference around it (take π = 3.14).",
      "promptAudioText": "Charlotte has a circular champion medal with a diameter of 30 centimeters. Calculate the circumference around it, take Pi = 3 point 1 4.",
      "options": [
        "47.1 cm",
        "188.4 cm",
        "60 cm",
        "94.2 cm"
      ],
      "correctIndex": 3,
      "explanation": "Circumference C = π × d = 3.14 × 30 = 94.2 cm.",
      "diagramData": {
        "radius": 15,
        "diameter": 30,
        "radius2": 14,
        "mode": "diameter",
        "circumference": 94.2,
        "rotations": 1
      }
    },
    {
      "key": "w9_q2",
      "prompt": "A circular champion medal has a measured circumference of 528 cm. What is its diameter? (take π = 22/7)",
      "promptAudioText": "A circular champion medal has a measured circumference of 528 centimeters. What is its diameter, take Pi = 22 over 7?",
      "options": [
        "336 cm",
        "84 cm",
        "1659.43 cm",
        "168 cm"
      ],
      "correctIndex": 3,
      "explanation": "Diameter d = C ÷ π = 528 ÷ 22/7 = 168 cm.",
      "diagramData": {
        "radius": 84,
        "diameter": 168,
        "radius2": 14,
        "mode": "find_d",
        "circumference": 528,
        "rotations": 1
      }
    },
    {
      "key": "w9_q3",
      "prompt": "A champion medal with radius 25 cm completes 6 full rotations. What total distance does it travel? (take π = 3.14)",
      "promptAudioText": "A champion medal with radius 25 centimeters completes 6 full rotations. What total distance does it travel, take Pi = 3 point 1 4?",
      "options": [
        "942 cm",
        "157 cm",
        "300 cm",
        "150 cm"
      ],
      "correctIndex": 0,
      "explanation": "Distance = C × rotations = 157 × 6 = 942 cm.",
      "diagramData": {
        "radius": 25,
        "diameter": 50,
        "radius2": 14,
        "mode": "rotation",
        "circumference": 157,
        "rotations": 6
      }
    },
    {
      "key": "w9_q4",
      "prompt": "Alex is measuring a circular champion medal. Its radius is 56 cm. Find its circumference (take π = 22/7).",
      "promptAudioText": "Alex is measuring a circular champion medal. Its radius is 56 centimeters. Find its circumference, take Pi = 22 over 7.",
      "options": [
        "176 cm",
        "352 cm",
        "112 cm",
        "528 cm"
      ],
      "correctIndex": 1,
      "explanation": "Circumference C = 2 × π × r = 2 × 22/7 × 56 = 352 cm.",
      "diagramData": {
        "radius": 56,
        "diameter": 112,
        "radius2": 14,
        "mode": "radius",
        "circumference": 352,
        "rotations": 1
      }
    },
    {
      "key": "w9_q5",
      "prompt": "Sophia has a circular champion medal with a diameter of 70 cm. Calculate the circumference around it (take π = 3.14).",
      "promptAudioText": "Sophia has a circular champion medal with a diameter of 70 centimeters. Calculate the circumference around it, take Pi = 3 point 1 4.",
      "options": [
        "140 cm",
        "219.8 cm",
        "439.6 cm",
        "109.9 cm"
      ],
      "correctIndex": 1,
      "explanation": "Circumference C = π × d = 3.14 × 70 = 219.8 cm.",
      "diagramData": {
        "radius": 35,
        "diameter": 70,
        "radius2": 14,
        "mode": "diameter",
        "circumference": 219.8,
        "rotations": 1
      }
    },
    {
      "key": "w9_q6",
      "prompt": "A circular champion medal has a measured circumference of 176 cm. What is its diameter? (take π = 22/7)",
      "promptAudioText": "A circular champion medal has a measured circumference of 176 centimeters. What is its diameter, take Pi = 22 over 7?",
      "options": [
        "112 cm",
        "28 cm",
        "56 cm",
        "553.14 cm"
      ],
      "correctIndex": 2,
      "explanation": "Diameter d = C ÷ π = 176 ÷ 22/7 = 56 cm.",
      "diagramData": {
        "radius": 28,
        "diameter": 56,
        "radius2": 14,
        "mode": "find_d",
        "circumference": 176,
        "rotations": 1
      }
    },
    {
      "key": "w9_q7",
      "prompt": "A champion medal with radius 45 cm completes 6 full rotations. What total distance does it travel? (take π = 3.14)",
      "promptAudioText": "A champion medal with radius 45 centimeters completes 6 full rotations. What total distance does it travel, take Pi = 3 point 1 4?",
      "options": [
        "282.6 cm",
        "540 cm",
        "270 cm",
        "1695.6 cm"
      ],
      "correctIndex": 3,
      "explanation": "Distance = C × rotations = 282.6 × 6 = 1695.6 cm.",
      "diagramData": {
        "radius": 45,
        "diameter": 90,
        "radius2": 14,
        "mode": "rotation",
        "circumference": 282.6,
        "rotations": 6
      }
    },
    {
      "key": "w9_q8",
      "prompt": "Maya is measuring a circular champion medal. Its radius is 84 cm. Find its circumference (take π = 22/7).",
      "promptAudioText": "Maya is measuring a circular champion medal. Its radius is 84 centimeters. Find its circumference, take Pi = 22 over 7.",
      "options": [
        "264 cm",
        "528 cm",
        "792 cm",
        "168 cm"
      ],
      "correctIndex": 1,
      "explanation": "Circumference C = 2 × π × r = 2 × 22/7 × 84 = 528 cm.",
      "diagramData": {
        "radius": 84,
        "diameter": 168,
        "radius2": 14,
        "mode": "radius",
        "circumference": 528,
        "rotations": 1
      }
    },
    {
      "key": "w9_q9",
      "prompt": "Lucas has a circular champion medal with a diameter of 110 cm. Calculate the circumference around it (take π = 3.14).",
      "promptAudioText": "Lucas has a circular champion medal with a diameter of 110 centimeters. Calculate the circumference around it, take Pi = 3 point 1 4.",
      "options": [
        "345.4 cm",
        "220 cm",
        "690.8 cm",
        "172.7 cm"
      ],
      "correctIndex": 0,
      "explanation": "Circumference C = π × d = 3.14 × 110 = 345.4 cm.",
      "diagramData": {
        "radius": 55,
        "diameter": 110,
        "radius2": 14,
        "mode": "diameter",
        "circumference": 345.4,
        "rotations": 1
      }
    }
  ]
};

export function makeQuestion(worldIndex = 0, questionIndex = 0) {
  const worldQs = ALL_100_QUESTIONS[worldIndex] || ALL_100_QUESTIONS[0];
  const q = worldQs[questionIndex % worldQs.length];
  return {
    world: PRACTICE_WORLDS[worldIndex] || PRACTICE_WORLDS[0],
    ...q
  };
}
