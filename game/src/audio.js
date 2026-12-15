// Tiny synthesized chimes: no audio files, everything is an oscillator.
let audioContext = null;
let soundEnabled = true;

export function setSoundEnabled(enabled) {
  soundEnabled = enabled;
}

function ensureContext() {
  if (!audioContext) {
    const Factory = window.AudioContext || window.webkitAudioContext;
    if (!Factory) return null;
    audioContext = new Factory();
  }
  if (audioContext.state === "suspended") audioContext.resume();
  return audioContext;
}

function tone(frequency, delay, length, type = "sine", volume = 0.14) {
  if (!soundEnabled) return;
  const ctx = ensureContext();
  if (!ctx) return;
  const start = ctx.currentTime + delay;
  const oscillator = ctx.createOscillator();
  const gain = ctx.createGain();
  oscillator.type = type;
  oscillator.frequency.setValueAtTime(frequency, start);
  gain.gain.setValueAtTime(0.0001, start);
  gain.gain.exponentialRampToValueAtTime(volume, start + 0.02);
  gain.gain.exponentialRampToValueAtTime(0.0001, start + length);
  oscillator.connect(gain).connect(ctx.destination);
  oscillator.start(start);
  oscillator.stop(start + length + 0.05);
}

export function playFoundChime(combo) {
  const lift = Math.min(combo, 6) * 40;
  tone(660 + lift, 0, 0.22);
  tone(990 + lift, 0.09, 0.3);
  tone(1320 + lift, 0.18, 0.34, "triangle", 0.1);
}

export function playWrongBuzz() {
  tone(170, 0, 0.2, "square", 0.06);
  tone(140, 0.08, 0.24, "square", 0.06);
}

export function playHintSparkle() {
  tone(1180, 0, 0.16, "triangle", 0.1);
  tone(1560, 0.1, 0.22, "triangle", 0.09);
}

export function playWinFanfare() {
  [523, 659, 784, 1046, 1318].forEach((note, i) => tone(note, i * 0.13, 0.42, "triangle", 0.13));
}

export function playTimeWarning() {
  tone(880, 0, 0.12, "square", 0.05);
}
