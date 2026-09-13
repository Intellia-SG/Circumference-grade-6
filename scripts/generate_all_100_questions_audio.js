import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const VOICE_ID = 'Xb7hH8MSUJpSbSDYk0k2';
const API_KEY = 'sk_0af55b573c54fe31387443150c45624fed865ccc914cd486';

const OUTPUT_DIR = path.join(__dirname, '..', 'public', 'assets', 'audio');

if (!fs.existsSync(OUTPUT_DIR)) {
  fs.mkdirSync(OUTPUT_DIR, { recursive: true });
}

// 10 Practice Worlds Definitions
const PRACTICE_WORLDS = [
  { id: 0, name: "Bicycle Wheel Kingdom", icon: "🚲", range: "Q1–10", difficulty: 1, object: "bicycle wheel", unit: "cm" },
  { id: 1, name: "Pizza Planet", icon: "🍕", range: "Q11–20", difficulty: 1, object: "pizza pie", unit: "cm" },
  { id: 2, name: "Clockwork Tower", icon: "🕰️", range: "Q21–30", difficulty: 2, object: "clockface", unit: "cm" },
  { id: 3, name: "Ferris Wheel Island", icon: "🎡", range: "Q31–40", difficulty: 2, object: "Ferris wheel", unit: "m" },
  { id: 4, name: "Track & Field Arena", icon: "🏃", range: "Q41–50", difficulty: 3, object: "circular track", unit: "m" },
  { id: 5, name: "Coin Vault", icon: "🪙", range: "Q51–60", difficulty: 3, object: "giant gold coin", unit: "mm" },
  { id: 6, name: "Sunken Plate Reef", icon: "🍽️", range: "Q61–70", difficulty: 3, object: "ceramic plate", unit: "cm" },
  { id: 7, name: "Flower Bed Garden", icon: "🌻", range: "Q71–80", difficulty: 4, object: "flower bed", unit: "m" },
  { id: 8, name: "Orbiting Satellites", icon: "🛰️", range: "Q81–90", difficulty: 4, object: "space station ring", unit: "km" },
  { id: 9, name: "Golden Medal Citadel", icon: "🥇", range: "Q91–100", difficulty: 4, object: "champion medal", unit: "cm" }
];

// Helper to format math values for display
function formatNum(val) {
  if (Number.isInteger(val)) return val.toString();
  return Number(val.toFixed(2)).toString();
}

// Raw Question Generator per World (10 questions per world = 100 questions total)
function buildWorldQuestions(worldIdx) {
  const world = PRACTICE_WORLDS[worldIdx];
  const unit = world.unit;
  const questions = [];

  const names = ["Leo", "Emma", "Alex", "Sophia", "Oliver", "Jack", "Maya", "Lucas", "Ethan", "Chloe", "Noah", "Liam", "Harper", "Ava", "Mason", "Ella", "James", "Mia", "Logan", "Charlotte"];

  for (let q = 0; q < 10; q++) {
    const name = names[(worldIdx * 2 + q) % names.length];
    let promptText = "";
    let promptAudioText = "";
    let r = 7, d = 14, C = 44;
    let piVal = 22 / 7;
    let piLabelDisplay = "take π = 22/7";
    let piLabelAudio = "take Pi = 22 over 7";
    let archetype = 'r2c';
    let options = [];
    let correctIndex = 0;
    let explanation = "";
    let diagramMode = 'radius';
    let rotations = 1;
    let r2 = 14, C2 = 88;

    // Pattern distribution per world
    if (q % 4 === 0) archetype = 'r2c';
    else if (q % 4 === 1) archetype = 'd2c';
    else if (q % 4 === 2) archetype = (world.difficulty >= 2) ? 'c2d' : 'r2c';
    else archetype = (world.difficulty >= 3) ? (q % 2 === 0 ? 'compare' : 'rotation') : 'c2r';

    // Set numbers dynamically based on q
    const isFractionPi = (q % 2 === 0);
    piVal = isFractionPi ? 22 / 7 : 3.14;
    piLabelDisplay = isFractionPi ? "take π = 22/7" : "take π = 3.14";
    piLabelAudio = isFractionPi ? "take Pi = 22 over 7" : "take Pi = 3 point 1 4";

    if (isFractionPi) {
      r = 7 * ((q % 3) + 1) * world.difficulty;
      d = 2 * r;
      C = Math.round(2 * (22 / 7) * r);
    } else {
      r = (q + 2) * 5;
      d = 2 * r;
      C = Number((2 * 3.14 * r).toFixed(2));
    }

    switch (archetype) {
      case 'r2c': {
        diagramMode = 'radius';
        promptText = `${name} is measuring a circular ${world.object}. Its radius is ${formatNum(r)} ${unit}. Find its circumference (${piLabelDisplay}).`;
        promptAudioText = `${name} is measuring a circular ${world.object}. Its radius is ${formatNum(r)} ${unit === 'cm' ? 'centimeters' : unit === 'm' ? 'meters' : unit === 'mm' ? 'millimeters' : 'kilometers'}. Find its circumference, ${piLabelAudio}.`;
        const distractors = [formatNum(C / 2), formatNum(C * 1.5), formatNum(2 * r)];
        options = [`${formatNum(C)} ${unit}`, `${distractors[0]} ${unit}`, `${distractors[1]} ${unit}`, `${distractors[2]} ${unit}`];
        explanation = `Circumference C = 2 × π × r = 2 × ${isFractionPi ? '22/7' : '3.14'} × ${r} = ${formatNum(C)} ${unit}.`;
        break;
      }
      case 'd2c': {
        diagramMode = 'diameter';
        promptText = `${name} has a circular ${world.object} with a diameter of ${formatNum(d)} ${unit}. Calculate the circumference around it (${piLabelDisplay}).`;
        promptAudioText = `${name} has a circular ${world.object} with a diameter of ${formatNum(d)} ${unit === 'cm' ? 'centimeters' : unit === 'm' ? 'meters' : unit === 'mm' ? 'millimeters' : 'kilometers'}. Calculate the circumference around it, ${piLabelAudio}.`;
        const distractors = [formatNum(C / 2), formatNum(d * 2), formatNum(C * 2)];
        options = [`${formatNum(C)} ${unit}`, `${distractors[0]} ${unit}`, `${distractors[1]} ${unit}`, `${distractors[2]} ${unit}`];
        explanation = `Circumference C = π × d = ${isFractionPi ? '22/7' : '3.14'} × ${d} = ${formatNum(C)} ${unit}.`;
        break;
      }
      case 'c2d': {
        diagramMode = 'find_d';
        promptText = `A circular ${world.object} has a measured circumference of ${formatNum(C)} ${unit}. What is its diameter? (${piLabelDisplay})`;
        promptAudioText = `A circular ${world.object} has a measured circumference of ${formatNum(C)} ${unit === 'cm' ? 'centimeters' : unit === 'm' ? 'meters' : unit === 'mm' ? 'millimeters' : 'kilometers'}. What is its diameter, ${piLabelAudio}?`;
        const distractors = [formatNum(r), formatNum(d * 2), formatNum(C * piVal)];
        options = [`${formatNum(d)} ${unit}`, `${distractors[0]} ${unit}`, `${distractors[1]} ${unit}`, `${distractors[2]} ${unit}`];
        explanation = `Diameter d = C ÷ π = ${formatNum(C)} ÷ ${isFractionPi ? '22/7' : '3.14'} = ${formatNum(d)} ${unit}.`;
        break;
      }
      case 'c2r': {
        diagramMode = 'find_r';
        promptText = `${name} knows the circumference of a circular ${world.object} is ${formatNum(C)} ${unit}. What is its radius? (${piLabelDisplay})`;
        promptAudioText = `${name} knows the circumference of a circular ${world.object} is ${formatNum(C)} ${unit === 'cm' ? 'centimeters' : unit === 'm' ? 'meters' : unit === 'mm' ? 'millimeters' : 'kilometers'}. What is its radius, ${piLabelAudio}?`;
        const distractors = [formatNum(d), formatNum(r * 2), formatNum(C / piVal)];
        options = [`${formatNum(r)} ${unit}`, `${distractors[0]} ${unit}`, `${distractors[1]} ${unit}`, `${distractors[2]} ${unit}`];
        explanation = `Radius r = C ÷ (2 × π) = ${formatNum(C)} ÷ ${isFractionPi ? '(2 × 22/7)' : '(2 × 3.14)'} = ${formatNum(r)} ${unit}.`;
        break;
      }
      case 'compare': {
        diagramMode = 'compare';
        r2 = r + 7;
        C2 = isFractionPi ? Math.round(2 * (22 / 7) * r2) : Number((2 * 3.14 * r2).toFixed(2));
        promptText = `${name} compares two circular ${world.object}s. Circle A has radius ${formatNum(r)} ${unit} (C = ${formatNum(C)} ${unit}). Circle B has radius ${formatNum(r2)} ${unit} (C = ${formatNum(C2)} ${unit}). Which circle has the greater circumference?`;
        promptAudioText = `${name} compares two circular ${world.object}s. Circle A has radius ${formatNum(r)} ${unit}. Circle B has radius ${formatNum(r2)} ${unit}. Which circle has the greater circumference?`;
        options = [`Circle B (${formatNum(C2)} ${unit})`, `Circle A (${formatNum(C)} ${unit})`, `Both are equal`, `Cannot be determined`];
        correctIndex = 0;
        explanation = `Circle B has a larger radius (${r2} ${unit} vs ${r} ${unit}), so its circumference (${formatNum(C2)} ${unit}) is greater.`;
        break;
      }
      case 'rotation': {
        diagramMode = 'rotation';
        rotations = (q % 4) + 3;
        const totalDistance = isFractionPi ? C * rotations : Number((C * rotations).toFixed(2));
        promptText = `A ${world.object} with radius ${formatNum(r)} ${unit} completes ${rotations} full rotations. What total distance does it travel? (${piLabelDisplay})`;
        promptAudioText = `A ${world.object} with radius ${formatNum(r)} ${unit === 'cm' ? 'centimeters' : unit === 'm' ? 'meters' : unit === 'mm' ? 'millimeters' : 'kilometers'} completes ${rotations} full rotations. What total distance does it travel, ${piLabelAudio}?`;
        const distractors = [formatNum(d * rotations), formatNum(C), formatNum(r * rotations)];
        options = [`${formatNum(totalDistance)} ${unit}`, `${distractors[0]} ${unit}`, `${distractors[1]} ${unit}`, `${distractors[2]} ${unit}`];
        explanation = `Distance = C × rotations = ${formatNum(C)} × ${rotations} = ${formatNum(totalDistance)} ${unit}.`;
        break;
      }
    }

    // Shuffle options except for compare
    if (archetype !== 'compare') {
      const targetOpt = options[0];
      for (let i = options.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [options[i], options[j]] = [options[j], options[i]];
      }
      correctIndex = options.indexOf(targetOpt);
    }

    questions.push({
      key: `w${worldIdx}_q${q}`,
      prompt: promptText,
      promptAudioText: promptAudioText,
      options,
      correctIndex,
      explanation,
      diagramData: { radius: r, diameter: d, radius2: r2, mode: diagramMode, circumference: C, rotations }
    });
  }

  return questions;
}

// Compile all 100 questions
const ALL_100_QUESTIONS = {};
PRACTICE_WORLDS.forEach(w => {
  ALL_100_QUESTIONS[w.id] = buildWorldQuestions(w.id);
});

// Compile all Audio Items to generate via ElevenLabs API
const AUDIO_ITEMS = [];

// 1. Core Module Phase Audio
AUDIO_ITEMS.push(
  { key: 'wonder_1', text: 'Ever wondered why a giant Ferris wheel travels over 300 meters in just one single spin? How can we calculate the exact distance around a circle before building it?' },
  { key: 'story_1', text: 'Look around! Wheels, clocks, coins, and plates are all circles. But unlike squares or triangles with straight sides, how do we measure the distance all the way around a curved circle?' },
  { key: 'story_2', text: 'Every circle has two key measurements. The radius, r, is the distance from the center point to the outer edge. The diameter, d, stretches straight across the circle through the center. Diameter is always twice the radius: d equals 2 r.' },
  { key: 'story_3', text: 'The distance around the outside edge of a circle is called its circumference. If you wrapped a string tightly around a circle and unrolled it flat, that total length is the circumference!' },
  { key: 'story_4', text: 'Thousands of years ago, mathematicians made an amazing discovery! For EVERY circle in the universe, dividing its circumference by its diameter gives the exact same magic number: Pi, which is approximately 3.14 or 22 over 7.' },
  { key: 'story_5', text: 'Because Pi equals Circumference divided by Diameter, we get our first master formula! Circumference equals Pi times Diameter, or C equals Pi d.' },
  { key: 'story_6', text: 'Since diameter is twice the radius, we can replace d with 2 r to get our second master formula! Circumference equals 2 times Pi times radius, or C equals 2 Pi r.' },
  { key: 'story_7', text: 'Let\'s see it in action! A bicycle wheel with a diameter of 70 centimeters travels C equals 22 over 7 times 70, which equals 220 centimeters in one full rotation. Knowing circumference lets engineers design wheels, tracks, and gears!' },
  { key: 'story_8', text: 'Awesome job! You\'ve learned how radius, diameter, Pi, and circumference work together. Now step into the simulation lab to wrap strings, test formulas, and reverse engineer circles!' },
  { key: 'sim_1', text: 'Drag the slider to adjust the circle\'s radius. Click Wrap the String to see how unrolling the perimeter reveals the circumference!' },
  { key: 'sim_2', text: 'In Formula Lab, use the given diameter to calculate circumference using C equals Pi times d step by step!' },
  { key: 'sim_3', text: 'In Reverse Engineer, given a circle\'s circumference, find its diameter by dividing by Pi!' },
  { key: 'reflect_1', text: 'Great work completing the module! In your own words, explain what circumference is and how radius, diameter, and Pi help us calculate it.' },
  { key: 'cheer_1', text: 'Awesome! Ribbon unrolled flat along the ruler!' },
  { key: 'cheer_2', text: 'Awesome reverse engineering!' },
  { key: 'cheer_3', text: 'Outstanding reflection! Lesson complete!' },
  { key: 'cheer_4', text: 'Correct! Excellent circumference math!' },
  { key: 'instruct_1', text: 'Not quite! Let\'s try again.' }
);

// 2. 10 World Intro Audio Files
PRACTICE_WORLDS.forEach(w => {
  AUDIO_ITEMS.push({
    key: `world_${w.id}`,
    text: `Welcome to World ${w.id + 1}: ${w.name}! Answer the 10 circumference questions to earn your stars!`
  });
});

// 3. All 100 Practice Questions Audio Files
Object.keys(ALL_100_QUESTIONS).forEach(worldId => {
  ALL_100_QUESTIONS[worldId].forEach(q => {
    AUDIO_ITEMS.push({
      key: q.key,
      text: q.promptAudioText
    });
  });
});

console.log(`Total Audio Items to generate: ${AUDIO_ITEMS.length}`);

// Generate Audio Function
async function generateAudio(item) {
  const filePath = path.join(OUTPUT_DIR, `${item.key}.mp3`);
  if (fs.existsSync(filePath) && fs.statSync(filePath).size > 5000) {
    console.log(`Skipping existing valid file [${item.key}.mp3]`);
    return;
  }

  console.log(`Generating [${item.key}]...`);

  const url = `https://api.elevenlabs.io/v1/text-to-speech/${VOICE_ID}`;
  const response = await fetch(url, {
    method: 'POST',
    headers: {
      'xi-api-key': API_KEY,
      'Content-Type': 'application/json',
      'Accept': 'audio/mpeg'
    },
    body: JSON.stringify({
      text: item.text,
      model_id: 'eleven_multilingual_v2',
      voice_settings: {
        stability: 0.5,
        similarity_boost: 0.75,
        style: 0.5,
        use_speaker_boost: true
      }
    })
  });

  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(`Failed to generate ${item.key}: ${response.status} ${response.statusText} - ${errorText}`);
  }

  const arrayBuffer = await response.arrayBuffer();
  const buffer = Buffer.from(arrayBuffer);
  fs.writeFileSync(filePath, buffer);
  console.log(`Saved ${item.key}.mp3 (${buffer.length} bytes)`);
}

// Generate Javascript Math Data File (`src/mathData.js`)
function saveMathDataJS() {
  const content = `/* =========================================================================
   MATH DATA & FIXED 100 PRACTICE QUESTIONS DATASET
   Contains 100 Grade 6 circumference questions across 10 worlds with pre-generated ElevenLabs audio
   ========================================================================= */

export const PRACTICE_WORLDS = ${JSON.stringify(PRACTICE_WORLDS, null, 2)};

export const ALL_100_QUESTIONS = ${JSON.stringify(ALL_100_QUESTIONS, null, 2)};

export function makeQuestion(worldIndex = 0, questionIndex = 0) {
  const worldQs = ALL_100_QUESTIONS[worldIndex] || ALL_100_QUESTIONS[0];
  const q = worldQs[questionIndex % worldQs.length];
  return {
    world: PRACTICE_WORLDS[worldIndex] || PRACTICE_WORLDS[0],
    ...q
  };
}
`;
  const mathDataPath = path.join(__dirname, '..', 'src', 'mathData.js');
  fs.writeFileSync(mathDataPath, content);
  console.log('Saved src/mathData.js with 100 questions dataset!');
}

// Generate Audio Map JS File (`src/audioMap.js`)
function saveAudioMapJS() {
  const audioMapObj = {};
  AUDIO_ITEMS.forEach(item => {
    audioMapObj[item.key] = {
      text: item.text,
      file: `/assets/audio/${item.key}.mp3`
    };
  });

  const content = `/* =========================================================================
   AUDIO MAP — Mapping 128 keys to pre-generated ElevenLabs .mp3 audio files
   Voice: Alice (Voice ID: Xb7hH8MSUJpSbSDYk0k2)
   ========================================================================= */
export const AUDIO_MAP = ${JSON.stringify(audioMapObj, null, 2)};
`;
  const audioMapPath = path.join(__dirname, '..', 'src', 'audioMap.js');
  fs.writeFileSync(audioMapPath, content);
  console.log('Saved src/audioMap.js with all 128 audio keys!');
}

async function main() {
  saveMathDataJS();
  saveAudioMapJS();

  let count = 0;
  for (const item of AUDIO_ITEMS) {
    try {
      await generateAudio(item);
      count++;
    } catch (err) {
      console.error(`Error generating ${item.key}:`, err);
    }
  }
  console.log(`Finished processing all ${count} / ${AUDIO_ITEMS.length} audio files!`);
}

main();
