/* =========================================================================
   PURE ELEVENLABS AUDIO ENGINE (NO BROWSER DEFAULT SPEECH SYNTHESIS)
   Voice: Alice (Clear, Engaging Educator) — Voice ID: Xb7hH8MSUJpSbSDYk0k2
   Implements static AUDIO_MAP / AUDIO_BY_TEXT lookup, eager segment
   preloading, and optional dynamic ElevenLabs API fallback.
   ========================================================================= */
import { AUDIO_MAP, AUDIO_BY_TEXT } from './audioMap.js';
import { VOICE_ID, MODEL_ID, STYLE_SETTINGS } from './utils/narration.js';

export { VOICE_ID };

export let audioMuted = false;
let currentAudioElement = null;
let currentQueue = 0;
let subtitleListeners = [];
let activeSubtitleText = '';
let activeAudioPlaying = false;

const elevenLabsCache = new Map();

function getEnvApiKey() {
  try {
    if (typeof import.meta !== 'undefined' && import.meta.env) {
      return import.meta.env.VITE_ELEVENLABS_API_KEY || import.meta.env.VITE_ELEVENBLAS_API_KEY || '';
    }
  } catch (e) {}
  return '';
}

// ─── Subtitle & Narration Subscription API ─────────────────────────────────
export function subscribeSubtitles(listener) {
  subtitleListeners.push(listener);
  listener({ text: activeSubtitleText, isPlaying: activeAudioPlaying });
  return () => {
    subtitleListeners = subtitleListeners.filter(l => l !== listener);
  };
}

function notifySubtitles(text, isPlaying) {
  activeSubtitleText = text || '';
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

// ─── Lookup & Resolution ───────────────────────────────────────────────────
function normalizeSegment(input) {
  if (!input) return null;
  if (typeof input === 'string') {
    if (AUDIO_MAP[input]) return { ...AUDIO_MAP[input], key: input };
    if (AUDIO_BY_TEXT[input]) return { ...AUDIO_BY_TEXT[input] };
    return { text: input, style: 'statement' };
  }
  if (typeof input === 'object') {
    if (input.key && AUDIO_MAP[input.key]) {
      return { ...AUDIO_MAP[input.key], style: input.style || AUDIO_MAP[input.key].style, key: input.key };
    }
    if (input.file) return input;
    if (input.text && AUDIO_BY_TEXT[input.text]) {
      return { ...AUDIO_BY_TEXT[input.text], style: input.style || AUDIO_BY_TEXT[input.text].style };
    }
    return { text: input.text || '', style: input.style || 'statement', key: input.key };
  }
  return null;
}

export async function getAudioUrl(input, styleOverride) {
  const seg = normalizeSegment(input);
  if (!seg) return null;
  if (seg.file) return seg.file;

  const text = seg.text;
  if (!text) return null;

  if (AUDIO_BY_TEXT[text]?.file) {
    return AUDIO_BY_TEXT[text].file;
  }

  const style = styleOverride || seg.style || 'statement';
  const cacheKey = `${style}::${text}`;
  if (elevenLabsCache.has(cacheKey)) {
    return elevenLabsCache.get(cacheKey);
  }

  const apiKey = getEnvApiKey();
  if (!apiKey) return null;

  try {
    const voiceSettings = STYLE_SETTINGS[style] || STYLE_SETTINGS.statement;
    const response = await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${VOICE_ID}`, {
      method: 'POST',
      headers: {
        'xi-api-key': apiKey,
        'Content-Type': 'application/json',
        'Accept': 'audio/mpeg',
      },
      body: JSON.stringify({
        text,
        model_id: MODEL_ID,
        voice_settings: voiceSettings,
      }),
    });

    if (!response.ok) return null;
    const blob = await response.blob();
    const blobUrl = URL.createObjectURL(blob);
    elevenLabsCache.set(cacheKey, blobUrl);
    return blobUrl;
  } catch (e) {
    console.warn('Dynamic ElevenLabs request skipped:', e);
    return null;
  }
}

export function preloadNarration(segments, startIndex = 0) {
  const segList = Array.isArray(segments) ? segments : [segments];
  const nextSeg = segList[startIndex + 1];
  if (nextSeg) {
    getAudioUrl(nextSeg).then((url) => {
      if (url && typeof Audio !== 'undefined') {
        const pre = new Audio();
        pre.preload = 'auto';
        pre.src = url;
      }
    }).catch(() => {});
  }
}

// ─── Playback Engine ───────────────────────────────────────────────────────
async function playResolvedSegment(seg, myQueue, nextSeg) {
  if (audioMuted || !seg || myQueue !== currentQueue) {
    return;
  }

  const normalized = normalizeSegment(seg);
  const text = normalized?.text || '';
  notifySubtitles(text, true);

  if (nextSeg) {
    preloadNarration([normalized, nextSeg], 0);
  }

  const url = await getAudioUrl(normalized);
  if (myQueue !== currentQueue || audioMuted) return;

  if (!url) {
    notifySubtitles(text, false);
    return;
  }

  return new Promise((resolve) => {
    try {
      const audio = new Audio(url);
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
        console.warn('Audio playback error:', url, e);
        cleanup();
        resolve();
      };

      audio.play().then(() => {
        if (myQueue === currentQueue) {
          notifySubtitles(text, true);
        }
      }).catch((err) => {
        console.warn('Audio playback blocked or failed:', url, err);
        cleanup();
        resolve();
      });
    } catch (e) {
      console.warn('Audio exception:', e);
      notifySubtitles(text, false);
      resolve();
    }
  });
}

export async function speakSegment(seg) {
  stopNarration();
  const myQueue = currentQueue;
  if (audioMuted || !seg) {
    notifySubtitles('', false);
    return;
  }
  await playResolvedSegment(seg, myQueue, null);
}

export async function narrate(segments, autoplay = true) {
  stopNarration();
  if (!autoplay || audioMuted || !segments) {
    return;
  }
  const myQueue = currentQueue;
  const segList = Array.isArray(segments) ? segments : [segments];

  for (let i = 0; i < segList.length; i++) {
    if (myQueue !== currentQueue || audioMuted) return;
    await playResolvedSegment(segList[i], myQueue, segList[i + 1] || null);
  }
}

export const say       = (text) => narrate(normalizeSegment(typeof text === 'string' ? { text, style: 'statement' } : text));
export const instruct  = (text) => narrate(normalizeSegment(typeof text === 'string' ? { text, style: 'instruction' } : text));
export const ask       = (text) => narrate(normalizeSegment(typeof text === 'string' ? { text, style: 'question' } : text));
export const cheer     = (text) => narrate(normalizeSegment(typeof text === 'string' ? { text, style: 'encouragement' } : text));
export const emphasize = (text) => narrate(normalizeSegment(typeof text === 'string' ? { text, style: 'emphasis' } : text));
export const think     = (text) => narrate(normalizeSegment(typeof text === 'string' ? { text, style: 'thinking' } : text));
export const celebrate = (text) => narrate(normalizeSegment(typeof text === 'string' ? { text, style: 'celebration' } : text));
