import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { AUDIO_MAP } from '../src/audioMap.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const AUDIO_DIR = path.join(__dirname, '..', 'public', 'assets', 'audio');

function main() {
  if (!fs.existsSync(AUDIO_DIR)) {
    console.log('No audio directory found.');
    return;
  }

  const referencedFiles = new Set(
    Object.values(AUDIO_MAP).map((entry) => path.basename(entry.file))
  );

  const diskFiles = fs.readdirSync(AUDIO_DIR).filter((f) => f.endsWith('.mp3'));
  let removed = 0;

  for (const file of diskFiles) {
    if (!referencedFiles.has(file)) {
      fs.unlinkSync(path.join(AUDIO_DIR, file));
      console.log(`Removed orphaned audio file: ${file}`);
      removed++;
    }
  }

  console.log(`Audio cleanup complete. Active: ${referencedFiles.size}, Removed: ${removed}`);
}

main();
