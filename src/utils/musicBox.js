// Pure Web Audio API background Christmas music engine for Noel Arcade.
// Plays gentle music-box celesta melodies with soft harmonic chords — zero external audio files.

import { isMuted } from './sound';

const NOTE_FREQ = {
  REST: 0,
  G3: 196.0, A3: 220.0, B3: 246.94,
  C4: 261.63, Cs4: 277.18, D4: 293.66, Eb4: 311.13, E4: 329.63, F4: 349.23, Fs4: 369.99, G4: 392.0, Gs4: 415.3, A4: 440.0, Bb4: 466.16, B4: 493.88,
  C5: 523.25, Cs5: 554.37, D5: 587.33, Eb5: 622.25, E5: 659.25, F5: 698.46, Fs5: 739.99, G5: 783.99, A5: 880.0,
};

export const CHRISTMAS_TRACKS = [
  {
    id: 'jingle-bells',
    title: 'Jingle Bells',
    bpm: 132,
    notes: [
      ['E5', 1], ['E5', 1], ['E5', 2],
      ['E5', 1], ['E5', 1], ['E5', 2],
      ['E5', 1], ['G5', 1], ['C5', 1.5], ['D5', 0.5], ['E5', 4],
      ['F5', 1], ['F5', 1], ['F5', 1.5], ['F5', 0.5],
      ['F5', 1], ['E5', 1], ['E5', 1], ['E5', 0.5], ['E5', 0.5],
      ['E5', 1], ['D5', 1], ['D5', 1], ['E5', 1], ['D5', 2], ['G5', 2],
      ['E5', 1], ['E5', 1], ['E5', 2],
      ['E5', 1], ['E5', 1], ['E5', 2],
      ['E5', 1], ['G5', 1], ['C5', 1.5], ['D5', 0.5], ['E5', 4],
      ['F5', 1], ['F5', 1], ['F5', 1.5], ['F5', 0.5],
      ['F5', 1], ['E5', 1], ['E5', 1], ['E5', 0.5], ['E5', 0.5],
      ['G5', 1], ['G5', 1], ['F5', 1], ['D5', 1], ['C5', 4],
    ],
    bass: [
      ['C4', 4], ['C4', 4], ['C4', 4], ['C4', 4],
      ['F4', 4], ['C4', 4], ['G3', 4], ['G3', 4],
      ['C4', 4], ['C4', 4], ['C4', 4], ['C4', 4],
      ['F4', 4], ['C4', 4], ['G3', 4], ['C4', 4],
    ],
  },
  {
    id: 'silent-night',
    title: 'Silent Night',
    bpm: 88,
    notes: [
      ['G4', 1.5], ['A4', 0.5], ['G4', 1], ['E4', 3],
      ['G4', 1.5], ['A4', 0.5], ['G4', 1], ['E4', 3],
      ['D5', 2], ['D5', 1], ['B4', 3],
      ['C5', 2], ['C5', 1], ['G4', 3],
      ['A4', 2], ['A4', 1], ['C5', 1.5], ['B4', 0.5], ['A4', 1],
      ['G4', 1.5], ['A4', 0.5], ['G4', 1], ['E4', 3],
      ['D5', 2], ['D5', 1], ['F5', 1.5], ['D5', 0.5], ['B4', 1],
      ['C5', 3], ['E5', 3],
      ['C5', 1], ['G4', 1], ['E4', 1], ['G4', 1.5], ['F4', 0.5], ['D4', 1], ['C4', 5],
    ],
    bass: [
      ['C4', 6], ['C4', 6], ['G3', 6], ['C4', 6],
      ['F4', 3], ['C4', 3], ['G3', 3], ['C4', 3],
      ['G3', 6], ['C4', 6], ['C4', 3], ['G3', 3], ['C4', 6],
    ],
  },
  {
    id: 'we-wish-you',
    title: 'We Wish You',
    bpm: 126,
    notes: [
      ['C4', 1], ['F4', 1], ['F4', 0.5], ['G4', 0.5], ['F4', 0.5], ['E4', 0.5],
      ['D4', 1], ['D4', 1], ['D4', 1], ['G4', 1], ['G4', 0.5], ['A4', 0.5], ['G4', 0.5], ['F4', 0.5],
      ['E4', 1], ['C4', 1], ['C4', 1], ['A4', 1], ['A4', 0.5], ['Bb4', 0.5], ['A4', 0.5], ['G4', 0.5],
      ['F4', 1], ['D4', 1], ['C4', 0.5], ['C4', 0.5], ['D4', 1], ['G4', 1], ['E4', 1], ['F4', 3],
      ['C4', 1], ['F4', 1], ['F4', 1], ['F4', 1], ['E4', 2], ['E4', 1],
      ['F4', 1], ['E4', 1], ['D4', 1], ['C4', 2], ['G4', 1],
      ['A4', 1], ['G4', 1], ['F4', 1], ['C5', 1], ['C4', 1], ['C4', 0.5], ['C4', 0.5],
      ['D4', 1], ['G4', 1], ['E4', 1], ['F4', 3],
    ],
    bass: [
      ['F4', 3], ['Bb4', 3], ['C4', 3], ['F4', 3],
      ['G3', 3], ['C4', 3], ['F4', 3], ['C4', 3],
      ['F4', 3], ['C4', 3], ['F4', 3], ['C4', 3],
      ['F4', 3], ['Bb4', 3], ['C4', 3], ['F4', 3],
    ],
  },
  {
    id: 'deck-the-halls',
    title: 'Deck the Halls',
    bpm: 132,
    notes: [
      ['G5', 1.5], ['F5', 0.5], ['E5', 1], ['D5', 1],
      ['C5', 1], ['D5', 1], ['E5', 1], ['C5', 1],
      ['D5', 0.5], ['E5', 0.5], ['F5', 0.5], ['D5', 0.5], ['E5', 1.5], ['D5', 0.5],
      ['C5', 1], ['B4', 1], ['C5', 2],
      ['G5', 1.5], ['F5', 0.5], ['E5', 1], ['D5', 1],
      ['C5', 1], ['D5', 1], ['E5', 1], ['C5', 1],
      ['D5', 0.5], ['E5', 0.5], ['F5', 0.5], ['D5', 0.5], ['E5', 1.5], ['D5', 0.5],
      ['C5', 1], ['B4', 1], ['C5', 2],
    ],
    bass: [
      ['C4', 4], ['C4', 4], ['G3', 4], ['C4', 4],
      ['C4', 4], ['C4', 4], ['G3', 4], ['C4', 4],
    ],
  },
  {
    id: 'joy-to-world',
    title: 'Joy to the World',
    bpm: 112,
    notes: [
      ['C5', 2], ['B4', 1.5], ['A4', 0.5], ['G4', 3], ['F4', 1],
      ['E4', 2], ['D4', 2], ['C4', 3], ['G4', 1],
      ['A4', 3], ['A4', 1], ['B4', 3], ['B4', 1], ['C5', 4],
      ['C5', 1], ['C5', 1], ['B4', 1], ['A4', 1], ['G4', 1.5], ['F4', 0.5], ['E4', 2],
      ['E4', 1], ['E4', 1], ['E4', 1], ['F4', 0.5], ['G4', 1.5],
      ['G4', 0.5], ['F4', 0.5], ['E4', 1], ['D4', 1], ['C4', 3],
    ],
    bass: [
      ['C4', 4], ['G3', 4], ['C4', 4], ['C4', 4],
      ['F4', 4], ['G3', 4], ['C4', 4], ['C4', 4],
      ['G3', 4], ['C4', 4], ['G3', 4], ['C4', 4],
    ],
  },
];

let ctx = null;
let masterGain = null;
let playing = false;
let enabled = true;
let trackIndex = 0;
let volume = 0.32;
let stepTimers = [];
let loopTimer = null;
const listeners = new Set();

function notify() {
  const snapshot = getMusicState();
  listeners.forEach((fn) => fn(snapshot));
}

function ensureCtx() {
  if (typeof window === 'undefined') return null;
  if (!ctx) {
    const AudioContext = window.AudioContext || window.webkitAudioContext;
    if (!AudioContext) return null;
    ctx = new AudioContext();
    masterGain = ctx.createGain();
    masterGain.gain.value = isMuted() ? 0 : volume;
    masterGain.connect(ctx.destination);
  }
  if (ctx.state === 'suspended') {
    ctx.resume().catch(() => {});
  }
  return ctx;
}

function playMusicBoxNote(freq, durationSec, level = 0.14) {
  if (!freq || isMuted() || !playing) return;
  const c = ensureCtx();
  if (!c || !masterGain) return;

  const now = c.currentTime;
  const osc1 = c.createOscillator();
  const osc2 = c.createOscillator();
  const gain = c.createGain();
  const overtoneGain = c.createGain();

  osc1.type = 'sine';
  osc1.frequency.setValueAtTime(freq, now);

  osc2.type = 'triangle';
  osc2.frequency.setValueAtTime(freq * 2, now);

  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.linearRampToValueAtTime(level, now + 0.018);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + Math.max(0.28, durationSec * 1.4));

  overtoneGain.gain.setValueAtTime(0.0001, now);
  overtoneGain.gain.linearRampToValueAtTime(level * 0.22, now + 0.012);
  overtoneGain.gain.exponentialRampToValueAtTime(0.0001, now + Math.max(0.18, durationSec * 0.65));

  osc1.connect(gain);
  osc2.connect(overtoneGain);
  overtoneGain.connect(gain);
  gain.connect(masterGain);

  osc1.start(now);
  osc2.start(now);
  const stopAt = now + Math.max(0.32, durationSec * 1.45);
  osc1.stop(stopAt);
  osc2.stop(stopAt);
}

function playPadNote(freq, durationSec) {
  if (!freq || isMuted() || !playing) return;
  const c = ensureCtx();
  if (!c || !masterGain) return;

  const now = c.currentTime;
  const osc = c.createOscillator();
  const filter = c.createBiquadFilter();
  const gain = c.createGain();

  osc.type = 'triangle';
  osc.frequency.setValueAtTime(freq * 0.5, now);

  filter.type = 'lowpass';
  filter.frequency.value = 520;

  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.linearRampToValueAtTime(0.065, now + 0.08);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + Math.max(0.4, durationSec * 0.96));

  osc.connect(filter);
  filter.connect(gain);
  gain.connect(masterGain);

  osc.start(now);
  osc.stop(now + durationSec + 0.1);
}

function clearTimers() {
  stepTimers.forEach(clearTimeout);
  stepTimers = [];
  if (loopTimer) {
    clearTimeout(loopTimer);
    loopTimer = null;
  }
}

function scheduleTrack(idx) {
  clearTimers();
  const track = CHRISTMAS_TRACKS[idx] || CHRISTMAS_TRACKS[0];
  const beatMs = (60 / track.bpm) * 1000;

  let elapsed = 0;
  track.notes.forEach(([noteName, beats]) => {
    const durMs = beats * beatMs;
    const t = setTimeout(() => {
      if (!playing) return;
      playMusicBoxNote(NOTE_FREQ[noteName] || 0, durMs / 1000, 0.16);
    }, elapsed);
    stepTimers.push(t);
    elapsed += durMs;
  });

  let bassElapsed = 0;
  (track.bass || []).forEach(([noteName, beats]) => {
    const durMs = beats * beatMs;
    const t = setTimeout(() => {
      if (!playing) return;
      playPadNote(NOTE_FREQ[noteName] || 0, durMs / 1000);
    }, bassElapsed);
    stepTimers.push(t);
    bassElapsed += durMs;
  });

  // Gentle pause then advance to next Christmas carol
  loopTimer = setTimeout(() => {
    if (!playing) return;
    trackIndex = (trackIndex + 1) % CHRISTMAS_TRACKS.length;
    notify();
    scheduleTrack(trackIndex);
  }, elapsed + 900);
}

export function getMusicState() {
  return {
    playing,
    enabled,
    volume,
    trackIndex,
    track: CHRISTMAS_TRACKS[trackIndex] || CHRISTMAS_TRACKS[0],
  };
}

export function subscribeMusic(fn) {
  listeners.add(fn);
  fn(getMusicState());
  return () => listeners.delete(fn);
}

export function startMusic() {
  if (isMuted()) return;
  ensureCtx();
  enabled = true;
  if (masterGain && ctx) {
    masterGain.gain.setTargetAtTime(volume, ctx.currentTime, 0.08);
  }
  if (!playing) {
    playing = true;
    scheduleTrack(trackIndex);
    notify();
  }
}

export function pauseMusic() {
  playing = false;
  enabled = false;
  clearTimers();
  notify();
}

export function toggleMusic() {
  if (playing) {
    pauseMusic();
  } else {
    startMusic();
  }
}

export function syncMusicMute(muted) {
  if (masterGain && ctx) {
    masterGain.gain.setTargetAtTime(muted ? 0 : volume, ctx.currentTime, 0.06);
  }
  if (muted && playing) {
    playing = false;
    clearTimers();
    notify();
  } else if (!muted && enabled && !playing) {
    playing = true;
    ensureCtx();
    scheduleTrack(trackIndex);
    notify();
  }
}

export function selectTrack(idx) {
  trackIndex = ((idx % CHRISTMAS_TRACKS.length) + CHRISTMAS_TRACKS.length) % CHRISTMAS_TRACKS.length;
  if (playing) {
    scheduleTrack(trackIndex);
  } else {
    startMusic();
  }
  notify();
}

export function nextTrack() {
  selectTrack(trackIndex + 1);
}

export function prevTrack() {
  selectTrack(trackIndex - 1);
}

export function setMusicVolume(val) {
  volume = Math.max(0, Math.min(1, Number(val)));
  if (masterGain && ctx && !isMuted()) {
    masterGain.gain.setTargetAtTime(volume, ctx.currentTime, 0.05);
  }
  notify();
}
