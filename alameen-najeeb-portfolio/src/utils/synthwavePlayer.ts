/**
 * Professional Procedural Cyberpunk Synthwave Audio Engine for React/Vite
 * Generates custom synthesized drum and basslines without relying on external media.
 * Supports real-time frequency analysis and track selection.
 */

export interface TrackConfig {
  id: string;
  name: string;
  bpm: number;
  keyName: string;
  bassSequence: number[]; // Index offsets for notes
  melodyPattern: number[]; // Rhythmic melody steps
}

export const TRACKS: TrackConfig[] = [
  {
    id: 'neon-runner',
    name: 'NEON GRID RUNNER',
    bpm: 115,
    keyName: 'A Minor',
    bassSequence: [0, 0, 0, 0, -4, -4, -4, -4, -2, -2, -2, -2, -5, -5, -3, -3], // A, F, G, E, G
    melodyPattern: [0, 2, 4, 7, 9, 7, 4, 2, 12, 9, 7, 4, 2, 0, 2, 4] // Pentatonic scale offsets
  },
  {
    id: 'chrome-crash',
    name: 'CHROME CRASH',
    bpm: 125,
    keyName: 'D Minor',
    bassSequence: [5, 5, 5, 5, 1, 1, 1, 1, 3, 3, 3, 3, 0, 0, 2, 2], // D, Bb, C, A, C
    melodyPattern: [5, 5, 8, 10, 12, 10, 8, 5, 12, 12, 10, 8, 5, 3, 5, 8]
  },
  {
    id: 'data-outpost',
    name: 'DATA OUTPOST',
    bpm: 95,
    keyName: 'E Minor',
    bassSequence: [7, 7, 7, 7, 3, 3, 3, 3, 5, 5, 5, 5, 2, 2, 4, 4], // E, C, D, B, D
    melodyPattern: [7, 9, 11, 14, 16, 14, 11, 9, 19, 16, 14, 11, 9, 7, 9, 11]
  }
];

// MIDI to Frequency helper (Root A4 = 440Hz -> MIDI 69)
const midiNoteToFreq = (note: number): number => {
  return 440 * Math.pow(2, (note - 69) / 12);
};

// Map offsets relative to minor scale degrees: [0: Root, 1: Maj2nd, 2: Min3rd, 3: Perfect4, 4: Perfect5, 5: Min6th, 6: Min7th]
const MINOR_SCALE_STEPS = [0, 2, 3, 5, 7, 8, 10, 12, 14, 15, 17, 19, 20, 22];

export class SynthwavePlayer {
  private ctx: AudioContext | null = null;
  private analyser: AnalyserNode | null = null;
  private delayNode: DelayNode | null = null;
  private mainGain: GainNode | null = null;
  private noiseBuffer: AudioBuffer | null = null;

  private isPlaying: boolean = false;
  private currentTrackIndex: number = 0;
  private volume: number = 0.15; // Set a default comfortable level

  // Time scheduling states
  private timerId: any = null;
  private nextStepTime: number = 0.0;
  private currentStep: number = 0;
  private scheduleAheadTime = 0.12; // 120ms ahead
  private lookaheadMs = 45; // check every 45ms

  constructor() {
    // Lazy loaded initialization
  }

  public init() {
    if (this.ctx) return;

    const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
    if (!AudioContextClass) return;

    this.ctx = new AudioContextClass();
    this.analyser = this.ctx.createAnalyser();
    this.analyser.fftSize = 64; // Small fft for simple desktop visuals

    this.mainGain = this.ctx.createGain();
    this.mainGain.gain.setValueAtTime(this.volume, this.ctx.currentTime);

    // Create delay unit for ambient echo
    this.delayNode = this.ctx.createDelay(1.0);
    this.delayNode.delayTime.setValueAtTime(0.28, this.ctx.currentTime); // Echo sync of ~280ms
    const delayGain = this.ctx.createGain();
    delayGain.gain.setValueAtTime(0.3, this.ctx.currentTime); // feedback level

    // Wire up stereo delay loop
    this.delayNode.connect(delayGain);
    delayGain.connect(this.delayNode);

    // Route system
    this.mainGain.connect(this.analyser);
    this.analyser.connect(this.ctx.destination);

    // Seed White Noise for Snare sounds
    this.noiseBuffer = this.createNoiseBuffer();
  }

  private createNoiseBuffer(): AudioBuffer {
    if (!this.ctx) throw new Error('AudioContext unavailable');
    const bufferSize = this.ctx.sampleRate * 0.2; // 200ms
    const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = Math.random() * 2 - 1;
    }
    return buffer;
  }

  public play() {
    this.init();
    if (!this.ctx) return;

    if (this.ctx.state === 'suspended') {
      this.ctx.resume();
    }

    if (this.isPlaying) return;
    this.isPlaying = true;

    this.currentStep = 0;
    this.nextStepTime = this.ctx.currentTime + 0.05;

    // Start timer loop
    this.timerId = setInterval(() => this.scheduler(), this.lookaheadMs);
  }

  public stop() {
    this.isPlaying = false;
    if (this.timerId) {
      clearInterval(this.timerId);
      this.timerId = null;
    }
  }

  public toggle() {
    if (this.isPlaying) {
      this.stop();
    } else {
      this.play();
    }
    return this.isPlaying;
  }

  public setVolume(v: number) {
    this.volume = Math.max(0, Math.min(1, v));
    if (this.mainGain && this.ctx) {
      this.mainGain.gain.setValueAtTime(this.volume, this.ctx.currentTime);
    }
  }

  public getVolume(): number {
    return this.volume;
  }

  public getIsPlaying(): boolean {
    return this.isPlaying;
  }

  public getCurrentTrack(): TrackConfig {
    return TRACKS[this.currentTrackIndex];
  }

  public selectTrack(index: number) {
    this.currentTrackIndex = index % TRACKS.length;
    this.currentStep = 0;
    if (this.ctx) {
      this.nextStepTime = this.ctx.currentTime + 0.05;
    }
  }

  public nextTrack() {
    this.selectTrack((this.currentTrackIndex + 1) % TRACKS.length);
  }

  public getAnalyserData(): Uint8Array {
    if (!this.analyser) return new Uint8Array(20);
    const bufferLength = this.analyser.frequencyBinCount;
    const dataArray = new Uint8Array(bufferLength);
    this.analyser.getByteFrequencyData(dataArray);
    return dataArray;
  }

  private scheduler() {
    if (!this.ctx) return;
    while (this.nextStepTime < this.ctx.currentTime + this.scheduleAheadTime) {
      this.scheduleStep(this.currentStep, this.nextStepTime);
      this.advanceStep();
    }
  }

  private advanceStep() {
    const track = TRACKS[this.currentTrackIndex];
    const secondsPerBeat = 60.0 / track.bpm;
    const stepDuration = secondsPerBeat / 4; // 16th notes
    this.nextStepTime += stepDuration;
    this.currentStep = (this.currentStep + 1) % 16;
  }

  private scheduleStep(step: number, time: number) {
    if (!this.ctx || !this.mainGain) return;

    const track = TRACKS[this.currentTrackIndex];

    // Midi base parameters
    const rootNoteIdx = 45; // A2 MIDI Note (110Hz root)

    // 1. DRUMS SEQUENCER (Pure analog kick / noise snare)
    const isQuarter = step % 4 === 0;
    const isSnare = step === 4 || step === 12;

    if (isQuarter) {
      this.triggerKick(time);
    }

    if (isSnare) {
      this.triggerSnare(time);
    }

    // 2. BACKING BASSLINE RHYTHM
    // Bass plays eighth notes
    const isEighth = step % 2 === 0;
    if (isEighth) {
      const bassSeqValue = track.bassSequence[step];
      const bassMidi = rootNoteIdx + (MINOR_SCALE_STEPS[Math.abs(bassSeqValue) % MINOR_SCALE_STEPS.length] * (bassSeqValue < 0 ? -1 : 1));
      this.triggerBass(bassMidi, time, 60.0 / track.bpm / 2);
    }

    // 3. RETRO MELODY LEADS (Delicate delay pulses)
    // Melody note trigger indices on specific syncopated steps
    const melodySteps = [0, 3, 6, 8, 10, 11, 14];
    if (melodySteps.includes(step)) {
      const melodyOffset = track.melodyPattern[step];
      const melodyMidi = rootNoteIdx + 24 + MINOR_SCALE_STEPS[melodyOffset % MINOR_SCALE_STEPS.length];
      this.triggerMelody(melodyMidi, time);
    }
  }

  // Pure Web Audio Kick Synthesis
  private triggerKick(time: number) {
    if (!this.ctx || !this.mainGain) return;

    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.type = 'sine';
    // Frequency pitch sweep
    osc.frequency.setValueAtTime(140, time);
    osc.frequency.exponentialRampToValueAtTime(45, time + 0.12);

    // Gain volume sweep
    gain.gain.setValueAtTime(0.48, time);
    gain.gain.linearRampToValueAtTime(0.0001, time + 0.15);

    osc.connect(gain);
    gain.connect(this.mainGain);

    osc.start(time);
    osc.stop(time + 0.16);
  }

  // Pure Web Audio noise-snare Synthesis
  private triggerSnare(time: number) {
    if (!this.ctx || !this.mainGain || !this.noiseBuffer) return;

    const noiseSource = this.ctx.createBufferSource();
    noiseSource.buffer = this.noiseBuffer;

    const filter = this.ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(1000, time);
    filter.Q.setValueAtTime(1.5, time);

    const gain = this.ctx.createGain();
    gain.gain.setValueAtTime(0.24, time);
    gain.gain.exponentialRampToValueAtTime(0.001, time + 0.14);

    noiseSource.connect(filter);
    filter.connect(gain);
    gain.connect(this.mainGain);

    noiseSource.start(time);
    noiseSource.stop(time + 0.15);
  }

  // Pure Web Audio sawtooth cyber-bass Synthesis
  private triggerBass(midiNote: number, time: number, duration: number) {
    if (!this.ctx || !this.mainGain) return;

    const osc1 = this.ctx.createOscillator();
    const osc2 = this.ctx.createOscillator();
    const filter = this.ctx.createBiquadFilter();
    const gain = this.ctx.createGain();

    const freq = midiNoteToFreq(midiNote);

    // Fat double detuned sawtooth
    osc1.type = 'sawtooth';
    osc1.frequency.setValueAtTime(freq - 0.7, time);

    osc2.type = 'sawtooth';
    osc2.frequency.setValueAtTime(freq + 0.7, time);

    // Warm Lowpass Filter envelope for synthwaves
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(550, time);
    filter.frequency.exponentialRampToValueAtTime(200, time + duration);
    filter.Q.setValueAtTime(2.0, time);

    // Gain envelope
    gain.gain.setValueAtTime(0.24, time);
    gain.gain.exponentialRampToValueAtTime(0.01, time + duration);

    osc1.connect(filter);
    osc2.connect(filter);
    filter.connect(gain);
    gain.connect(this.mainGain);

    osc1.start(time);
    osc2.start(time);
    osc1.stop(time + duration);
    osc2.stop(time + duration);
  }

  // Ambient delay synth lead pulse Synthesis
  private triggerMelody(midiNote: number, time: number) {
    if (!this.ctx || !this.mainGain || !this.delayNode) return;

    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.type = 'triangle'; // Sweet smooth vintage arpeggiator
    osc.frequency.setValueAtTime(midiNoteToFreq(midiNote), time);

    gain.gain.setValueAtTime(0.14, time);
    gain.gain.exponentialRampToValueAtTime(0.001, time + 0.22);

    osc.connect(gain);
    
    // Connect to BOTH the clean mix AND the stereo echo delays
    gain.connect(this.mainGain);
    
    // Route delay through helper echo system
    gain.connect(this.delayNode);
    this.delayNode.connect(this.mainGain);

    osc.start(time);
    osc.stop(time + 0.25);
  }
}

// Singleton global player instance
export const synthwaveEngine = new SynthwavePlayer();
