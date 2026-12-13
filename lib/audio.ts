// Procedural lofi loop built on WebAudio: no audio files, no network,
// no licensing surface. A master lowpass keeps every layer mellow.

type Engine = {
  ctx: AudioContext;
  master: GainNode;
  timer: ReturnType<typeof setInterval>;
};

let engine: Engine | null = null;

// Cmaj9, Am9, Fmaj9, G9 as MIDI notes: a slow, familiar lofi progression.
const CHORDS: number[][] = [
  [48, 52, 55, 59, 62],
  [45, 48, 52, 55, 59],
  [41, 45, 48, 52, 55],
  [43, 47, 50, 53, 57],
];
const CHORD_SECONDS = 4;
const MAX_LEVEL = 0.8;
let volumeLevel = 0.7;
let muted = false;

function effectiveLevel(): number {
  return muted ? 0 : MAX_LEVEL * volumeLevel;
}

function midiToFreq(midi: number): number {
  return 440 * Math.pow(2, (midi - 69) / 12);
}

function playChord(ctx: AudioContext, destination: AudioNode, chord: number[]) {
  const start = ctx.currentTime;
  const peak = 0.045;

  // Bass root, one octave below the chord root.
  const bass = ctx.createOscillator();
  bass.type = "sine";
  bass.frequency.value = midiToFreq(chord[0] - 12);
  const bassGain = ctx.createGain();
  bassGain.gain.setValueAtTime(0, start);
  bassGain.gain.linearRampToValueAtTime(peak * 1.15, start + 1.2);
  bassGain.gain.setValueAtTime(peak * 1.15, start + CHORD_SECONDS + 0.6);
  bassGain.gain.linearRampToValueAtTime(0, start + CHORD_SECONDS + 2.4);
  bass.connect(bassGain).connect(destination);
  bass.start(start);
  bass.stop(start + CHORD_SECONDS + 2.6);

  for (const note of chord) {
    for (const detune of [-4, 4]) {
      const osc = ctx.createOscillator();
      osc.type = "triangle";
      osc.frequency.value = midiToFreq(note);
      osc.detune.value = detune;
      const gain = ctx.createGain();
      gain.gain.setValueAtTime(0, start);
      gain.gain.linearRampToValueAtTime(peak, start + 1.4);
      gain.gain.setValueAtTime(peak, start + CHORD_SECONDS + 0.6);
      gain.gain.linearRampToValueAtTime(0, start + CHORD_SECONDS + 2.4);
      osc.connect(gain).connect(destination);
      osc.start(start);
      osc.stop(start + CHORD_SECONDS + 2.6);
    }
  }
}

function startVinylHiss(ctx: AudioContext, destination: AudioNode) {
  const length = ctx.sampleRate * 2;
  const buffer = ctx.createBuffer(1, length, ctx.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < length; i++) {
    data[i] = Math.random() * 2 - 1;
  }
  const source = ctx.createBufferSource();
  source.buffer = buffer;
  source.loop = true;
  const filter = ctx.createBiquadFilter();
  filter.type = "lowpass";
  filter.frequency.value = 700;
  const gain = ctx.createGain();
  gain.gain.value = 0.012;
  source.connect(filter).connect(gain).connect(destination);
  source.start();
}

export function startBgm(): void {
  if (typeof window === "undefined") return;
  if (engine) {
    engine.master.gain.linearRampToValueAtTime(
      effectiveLevel(),
      engine.ctx.currentTime + 0.4,
    );
    void engine.ctx.resume();
    return;
  }

  const ctx = new AudioContext();
  const master = ctx.createGain();
  master.gain.value = 0;
  const lowpass = ctx.createBiquadFilter();
  lowpass.type = "lowpass";
  lowpass.frequency.value = 1600;
  master.connect(lowpass).connect(ctx.destination);
  master.gain.linearRampToValueAtTime(effectiveLevel(), ctx.currentTime + 1.5);

  startVinylHiss(ctx, master);

  let index = 0;
  playChord(ctx, master, CHORDS[index]);
  const timer = setInterval(() => {
    index = (index + 1) % CHORDS.length;
    playChord(ctx, master, CHORDS[index]);
  }, CHORD_SECONDS * 1000);

  engine = { ctx, master, timer };
}

export function setBgmMuted(nextMuted: boolean): void {
  muted = nextMuted;
  if (!engine) return;
  const now = engine.ctx.currentTime;
  engine.master.gain.cancelScheduledValues(now);
  engine.master.gain.linearRampToValueAtTime(effectiveLevel(), now + 0.8);
}

export function setBgmVolume(level: number): void {
  volumeLevel = Math.min(1, Math.max(0, level));
  if (!engine || muted) return;
  const now = engine.ctx.currentTime;
  engine.master.gain.cancelScheduledValues(now);
  engine.master.gain.linearRampToValueAtTime(effectiveLevel(), now + 0.35);
}

export function stopBgm(): void {
  if (!engine) return;
  const { ctx, master, timer } = engine;
  engine = null;
  muted = false;
  clearInterval(timer);
  master.gain.linearRampToValueAtTime(0, ctx.currentTime + 0.3);
  window.setTimeout(() => {
    void ctx.close();
  }, 400);
}
