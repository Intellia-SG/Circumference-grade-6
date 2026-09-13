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

// 28 Audio Items optimized for 100% Proper ElevenLabs Speech Synthesis Pronunciation
const AUDIO_ITEMS = [
  // --- CORE MODULE PHASE AUDIO ---
  {
    key: 'wonder_1',
    text: 'How far does a wheel travel in one spin? Leo and Emma watched a giant Ferris wheel spin at the theme park. A wheel with a 100-meter diameter rolls over 314 meters in just one single turn! How can engineers calculate the exact distance around a circle before building it?'
  },
  {
    key: 'story_1',
    text: 'Look around! Wheels, clocks, coins, and plates are all circles. But unlike squares or triangles with straight sides, how do we measure the distance all the way around a curved circle?'
  },
  {
    key: 'story_2',
    text: 'Every circle has two key measurements. The radius, r, is the distance from the center point to the outer edge. The diameter, d, stretches straight across the circle through the center. Diameter is always twice the radius: d equals 2 r.'
  },
  {
    key: 'story_3',
    text: 'The distance around the outside edge of a circle is called its circumference. If you wrapped a string tightly around a circle and unrolled it flat, that total length is the circumference!'
  },
  {
    key: 'story_4',
    text: 'Thousands of years ago, mathematicians made an amazing discovery! For EVERY circle in the universe, dividing its circumference by its diameter gives the exact same magic number: Pi, which is approximately 3.14 or 22 over 7.'
  },
  {
    key: 'story_5',
    text: 'Because Pi equals Circumference divided by Diameter, we get our first master formula! Circumference equals Pi times Diameter, or C equals Pi d.'
  },
  {
    key: 'story_6',
    text: 'Since diameter is twice the radius, we can replace d with 2 r to get our second master formula! Circumference equals 2 times Pi times radius, or C equals 2 Pi r.'
  },
  {
    key: 'story_7',
    text: 'Alex rides a bicycle with a wheel diameter of 70 centimeters. One full spin travels Circumference equals 22 over 7 times 70, which equals 220 centimeters. Knowing circumference helps engineers design speedometers, gears, and tracks!'
  },
  {
    key: 'story_8',
    text: "Awesome job! You've learned how radius, diameter, Pi, and circumference work together. Now step into the simulation lab to wrap strings, test formulas, and reverse engineer circles!"
  },
  {
    key: 'sim_1',
    text: "Drag the slider to adjust the circle's radius. Click 'Wrap the String' to see how unrolling the perimeter reveals the circumference!"
  },
  {
    key: 'sim_1_1',
    text: "Section A Activity 1: Bicycle Tire Tread. Alex's bike wheel has radius 7 cm. Slide the bar to change size, then click Unroll to see the tread stretch flat!"
  },
  {
    key: 'sim_1_2',
    text: "Section A Activity 2: Juicy Watermelon Slice. Chef Mario wraps ribbon around a watermelon slice with radius 10 cm. Unroll the ribbon to measure its outer boundary!"
  },
  {
    key: 'sim_1_3',
    text: "Section A Activity 3: Ferris Wheel Outer Rim. Engineers string cable around a giant Ferris wheel with radius 14 meters. Unroll the cable along the ground!"
  },
  {
    key: 'sim_2',
    text: 'In Formula Lab, use the given diameter to calculate circumference using C equals Pi times d step by step!'
  },
  {
    key: 'sim_2_1',
    text: "Section B Activity 1: Circular Flower Bed Fence. A garden flower bed has diameter 14 meters. Choose Pi, 22 over 7 or 3.14, to calculate how much fence is needed!"
  },
  {
    key: 'sim_2_2',
    text: "Section B Activity 2: Wall Clock Gold Border. A clock maker needs gold trim around a clock with diameter 20 cm. Compute C equals 3.14 times d!"
  },
  {
    key: 'sim_2_3',
    text: "Section B Activity 3: Running Track Circular Turn. Athletes run around a curved track with diameter 70 meters. Calculate 1 full turn around the bend!"
  },
  {
    key: 'sim_3',
    text: "In Reverse Engineer, given a circle's circumference, find its diameter by dividing by Pi!"
  },
  {
    key: 'sim_3_1',
    text: "Section C Activity 1: Measuring a Tree Trunk. A forester wraps measuring tape around a tree with circumference 44 cm. Work backwards to find its diameter!"
  },
  {
    key: 'sim_3_2',
    text: "Section C Activity 2: Swimming Pool Safety Rope. A pool guard measures safety rope with circumference 62.8 meters. Work backwards to find the pool's radius!"
  },
  {
    key: 'sim_3_3',
    text: "Section C Activity 3: Ancient Gold Coin. An archaeologist measures a coin's rim with circumference 88 millimeters. Work backwards to find its diameter!"
  },
  {
    key: 'reflect_1',
    text: 'Great work completing the module! In your own words, explain what circumference is and how radius, diameter, and Pi help us calculate it.'
  },
  {
    key: 'cheer_1',
    text: 'Awesome! Ribbon unrolled flat along the ruler!'
  },
  {
    key: 'cheer_2',
    text: 'Awesome reverse engineering!'
  },
  {
    key: 'cheer_3',
    text: 'Outstanding reflection! Lesson complete!'
  },
  {
    key: 'cheer_4',
    text: 'Correct! Excellent circumference math!'
  },
  {
    key: 'instruct_1',
    text: "Not quite! Let's try again."
  },

  // --- 10 PRACTICE GAME WORLDS AUDIO ---
  {
    key: 'world_0',
    text: 'Welcome to World 1: Bicycle Wheel Kingdom! Calculate the distance traveled in centimeters as bike wheels roll across the land using C equals 2 Pi r!'
  },
  {
    key: 'world_1',
    text: 'Welcome to World 2: Pizza Planet! Help Chef Mario find the exact crust circumference of delicious circular pizzas using diameter and Pi!'
  },
  {
    key: 'world_2',
    text: 'Welcome to World 3: Clockwork Tower! Help the clock maker measure the outer gold trim of circular clock faces in centimeters!'
  },
  {
    key: 'world_3',
    text: 'Welcome to World 4: Ferris Wheel Island! Calculate the giant circular distances around amusement park rides in meters!'
  },
  {
    key: 'world_4',
    text: 'Welcome to World 5: Track and Field Arena! Determine the total distance athletes run around curved circular tracks!'
  },
  {
    key: 'world_5',
    text: 'Welcome to World 6: Coin Vault! Work backwards from given circumferences to find the precise diameter of ancient coins in millimeters!'
  },
  {
    key: 'world_6',
    text: 'Welcome to World 7: Sunken Plate Reef! Measure the circumferences and radii of antique ceramic plates discovered underwater!'
  },
  {
    key: 'world_7',
    text: 'Welcome to World 8: Flower Bed Garden! Calculate the exact fence boundary needed to enclose beautiful circular flower beds!'
  },
  {
    key: 'world_8',
    text: 'Welcome to World 9: Orbiting Satellites! Calculate massive circumferences and radii in kilometers for space station rings!'
  },
  {
    key: 'world_9',
    text: 'Welcome to World 10: Golden Medal Citadel! Master advanced multi-step circumference challenges to claim your gold medal!'
  }
];

async function generateAudio(item) {
  const filePath = path.join(OUTPUT_DIR, `${item.key}.mp3`);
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

async function main() {
  for (const item of AUDIO_ITEMS) {
    try {
      await generateAudio(item);
    } catch (err) {
      console.error(`Error generating ${item.key}:`, err);
    }
  }
  console.log('Finished generating all 28 audio files!');
}

main();
