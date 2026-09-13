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

const AUDIO_ITEMS = [
  {
    key: 'wonder_1',
    text: 'Ever wondered why a giant Ferris wheel travels over 300 meters in just one single spin? How can we calculate the exact distance around a circle before building it?'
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
    text: 'Thousands of years ago, mathematicians made an amazing discovery! For EVERY circle in the universe, dividing its circumference by its diameter gives the exact same magic number: Pi, written as π, which is approximately 3.14 or 22 over 7.'
  },
  {
    key: 'story_5',
    text: 'Because Pi equals Circumference divided by Diameter, we get our first master formula! Circumference equals Pi times Diameter, or C equals π d.'
  },
  {
    key: 'story_6',
    text: 'Since diameter is twice the radius, we can replace d with 2 r to get our second master formula! Circumference equals 2 times Pi times radius, or C equals 2 π r.'
  },
  {
    key: 'story_7',
    text: "Let's see it in action! A bicycle wheel with a diameter of 70 centimeters travels C equals 22 over 7 times 70, which equals 220 centimeters in one full rotation. Knowing circumference lets engineers design wheels, tracks, and gears!"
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
    key: 'sim_2',
    text: 'In Formula Lab, use the given diameter to calculate circumference using C equals π d step by step!'
  },
  {
    key: 'sim_3',
    text: "In Reverse Engineer, given a circle's circumference, find its diameter by dividing by Pi!"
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
    text: 'Not quite!'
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
  console.log('Finished generating audio files!');
}

main();
