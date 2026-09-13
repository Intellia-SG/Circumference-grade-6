/* =========================================================================
   PURE ELEVENLABS AUDIO ENGINE (NO BROWSER DEFAULT SPEECH SYNTHESIS)
   Voice: Alice (Clear, Engaging Educator) — Voice ID: Xb7hH8MSUJpSbSDYk0k2
   ========================================================================= */
import { AUDIO_MAP } from './audioMap.js';

export const VOICE_ID = "Xb7hH8MSUJpSbSDYk0k2";

export let audioMuted = false;
let currentAudioElement = null;
let currentQueue = 0;
let subtitleListeners = [];
let activeSubtitleText = "";
let activeAudioPlaying = false;

// Subtitle & Narration Subscription API
export function subscribeSubtitles(listener) {
  subtitleListeners.push(listener);
  listener({ text: activeSubtitleText, isPlaying: activeAudioPlaying });
  return () => {
    subtitleListeners = subtitleListeners.filter(l => l !== listener);
  };
}

function notifySubtitles(text, isPlaying) {
  activeSubtitleText = text || "";
  activeAudioPlaying = !!isPlaying;
  subtitleListeners.forEach(l => {
    try {
      l({ text: activeSubtitleText, isPlaying: activeAudioPlaying });
    } catch (e) {}
  });
}

export function setMuted(m) {
  audioMuted = m;
  if (m) stopNarration();
}

export function stopNarration() {
  currentQueue++;
  if (currentAudioElement) {
    currentAudioElement.onended = null;
    currentAudioElement.onerror = null;
    currentAudioElement.pause();
    currentAudioElement.currentTime = 0;
    currentAudioElement = null;
  }
  notifySubtitles(activeSubtitleText, false);
}

function findAudioInMap(input) {
  if (!input) return null;
  if (typeof input === 'object' && input.file) return input;
  if (typeof input === 'string') {
    if (AUDIO_MAP[input]) return AUDIO_MAP[input];
    const matchKey = Object.keys(AUDIO_MAP).find(k => AUDIO_MAP[k].text === input);
    if (matchKey) return AUDIO_MAP[matchKey];
    return { text: input };
  }
  if (typeof input === 'object' && input.text) {
    const matchKey = Object.keys(AUDIO_MAP).find(k => AUDIO_MAP[k].text === input.text);
    if (matchKey) return AUDIO_MAP[matchKey];
    return input;
  }
  return null;
}

export function speakSegment(seg) {
  return new Promise((resolve) => {
    stopNarration();
    const myQueue = currentQueue;

    if (audioMuted || !seg) {
      notifySubtitles("", false);
      return resolve();
    }

    const item = findAudioInMap(seg) || seg;
    const file = item.file;
    const text = item.text || (typeof seg === 'string' ? seg : '');

    notifySubtitles(text, true);

    if (file) {
      try {
        const audio = new Audio(file);
        currentAudioElement = audio;

        const cleanup = () => {
          if (currentAudioElement === audio) {
            currentAudioElement = null;
          }
          if (myQueue === currentQueue) {
            notifySubtitles(text, false);
          }
        };

        audio.onended = () => {
          cleanup();
          resolve();
        };

        audio.onerror = (e) => {
          console.warn("Audio file error:", file, e);
          cleanup();
          resolve();
        };

        audio.play().then(() => {
          if (myQueue === currentQueue) {
            notifySubtitles(text, true);
          }
        }).catch((err) => {
          console.warn("Audio playback gesture blocked or failed:", file, err);
          cleanup();
          resolve();
        });

        return;
      } catch (e) {
        console.warn("Audio exception:", e);
      }
    }

    // Absolutely NO fallback to browser default SpeechSynthesis!
    notifySubtitles(text, false);
    resolve();
  });
}

export async function narrate(segments, autoplay = true) {
  stopNarration();
  if (!autoplay || audioMuted) {
    return;
  }
  const myQueue = currentQueue;
  const segList = Array.isArray(segments) ? segments : [segments];
  for (const seg of segList) {
    if (myQueue !== currentQueue || audioMuted) return;
    await speakSegment(seg);
  }
}

export const say = text => narrate(findAudioInMap(text) || { text });
export const ask = text => narrate(findAudioInMap(text) || { text });
export const cheer = text => narrate(findAudioInMap(text) || { text });
export const emphasize = text => narrate(findAudioInMap(text) || { text });
export const think = text => narrate(findAudioInMap(text) || { text });
export const celebrate = text => cheer(text);
export const instruct = text => narrate(findAudioInMap(text) || { text });
