// Pure Web Audio API sound engine for Noel Arcade — zero external audio files.

let audioCtx = null;
let muted = false;

export function setMuted(value) {
  muted = Boolean(value);
}

export function isMuted() {
  return muted;
}

function getCtx() {
  if (typeof window === 'undefined') return null;
  if (!audioCtx) {
    const AudioContext = window.AudioContext || window.webkitAudioContext;
    if (!AudioContext) return null;
    audioCtx = new AudioContext();
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

export function playTone(freq, duration = 0.22, type = 'triangle', volume = 0.14) {
  if (muted) return;
  const ctx = getCtx();
  if (!ctx) return;

  const now = ctx.currentTime;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, now);

  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.linearRampToValueAtTime(volume, now + 0.015);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(now);
  osc.stop(now + duration + 0.02);
}

export function playBellNote(freq, duration = 0.85, volume = 0.14) {
  if (muted) return;
  const ctx = getCtx();
  if (!ctx) return;

  const now = ctx.currentTime;
  const fundamental = ctx.createOscillator();
  const overtone = ctx.createOscillator();
  const gain = ctx.createGain();
  const overtoneGain = ctx.createGain();

  fundamental.type = 'sine';
  fundamental.frequency.setValueAtTime(freq, now);

  overtone.type = 'triangle';
  overtone.frequency.setValueAtTime(freq * 2, now);

  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.linearRampToValueAtTime(volume, now + 0.012);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

  overtoneGain.gain.setValueAtTime(0.0001, now);
  overtoneGain.gain.linearRampToValueAtTime(volume * 0.28, now + 0.008);
  overtoneGain.gain.exponentialRampToValueAtTime(0.0001, now + duration * 0.45);

  fundamental.connect(gain);
  overtone.connect(overtoneGain);
  overtoneGain.connect(gain);
  gain.connect(ctx.destination);

  fundamental.start(now);
  overtone.start(now);
  fundamental.stop(now + duration + 0.04);
  overtone.stop(now + duration + 0.04);
}

export const sfx = {
  click() {
    playTone(580, 0.07, 'sine', 0.07);
  },
  catchGift() {
    playBellNote(784, 0.28, 0.11);
    setTimeout(() => playBellNote(1046.5, 0.34, 0.09), 55);
  },
  catchStar() {
    playBellNote(880, 0.35, 0.11);
    setTimeout(() => playBellNote(1174.66, 0.35, 0.1), 50);
    setTimeout(() => playBellNote(1567.98, 0.5, 0.09), 110);
  },
  dropGift() {
    playTone(523.25, 0.12, 'triangle', 0.1);
    setTimeout(() => playTone(659.25, 0.18, 'triangle', 0.1), 65);
  },
  jump() {
    if (muted) return;
    const ctx = getCtx();
    if (!ctx) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(220, now);
    osc.frequency.exponentialRampToValueAtTime(480, now + 0.14);
    gain.gain.setValueAtTime(0.08, now);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.16);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.17);
  },
  boom() {
    if (muted) return;
    const ctx = getCtx();
    if (!ctx) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(140, now);
    osc.frequency.exponentialRampToValueAtTime(42, now + 0.3);
    gain.gain.setValueAtTime(0.14, now);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.34);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.35);
  },
  correct() {
    playBellNote(659.25, 0.28, 0.11);
    setTimeout(() => playBellNote(987.77, 0.42, 0.11), 80);
  },
  wrong() {
    playTone(230, 0.16, 'sawtooth', 0.08);
    setTimeout(() => playTone(185, 0.24, 'sawtooth', 0.08), 110);
  },
  chime() {
    playBellNote(1046.5, 0.75, 0.1);
    setTimeout(() => playBellNote(1318.51, 0.85, 0.08), 90);
  },
  shake() {
    for (let i = 0; i < 4; i++) {
      setTimeout(() => playBellNote(1200 + i * 240, 0.22, 0.05), i * 65);
    }
  },
};

export function createAmbientNoise(type = 'fire') {
  const ctx = getCtx();
  if (!ctx) return null;

  const bufferSize = ctx.sampleRate * 2;
  const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
  const output = buffer.getChannelData(0);

  if (type === 'fire') {
    let lastOut = 0;
    for (let i = 0; i < bufferSize; i++) {
      const white = Math.random() * 2 - 1;
      output[i] = (lastOut + 0.04 * white) / 1.04;
      lastOut = output[i];
      if (Math.random() < 0.0018) {
        output[i] += (Math.random() * 2 - 1) * 0.75; // crackle pop
      }
      output[i] *= 2.4;
    }
  } else {
    // winter wind
    let lastOut = 0;
    for (let i = 0; i < bufferSize; i++) {
      const white = Math.random() * 2 - 1;
      output[i] = (lastOut + 0.02 * white) / 1.02;
      lastOut = output[i];
      output[i] *= 2.8;
    }
  }

  const noise = ctx.createBufferSource();
  noise.buffer = buffer;
  noise.loop = true;

  const filter = ctx.createBiquadFilter();
  if (type === 'fire') {
    filter.type = 'lowpass';
    filter.frequency.value = 620;
  } else {
    filter.type = 'bandpass';
    filter.frequency.value = 340;
    filter.Q.value = 1.4;
  }

  const gain = ctx.createGain();
  gain.gain.value = 0;

  noise.connect(filter);
  filter.connect(gain);
  gain.connect(ctx.destination);
  noise.start();

  return {
    setVolume(val) {
      if (ctx.state === 'suspended') ctx.resume().catch(() => {});
      gain.gain.setTargetAtTime(muted ? 0 : val, ctx.currentTime, 0.12);
    },
    stop() {
      try {
        noise.stop();
        noise.disconnect();
      } catch {
        // already stopped
      }
    },
  };
}
