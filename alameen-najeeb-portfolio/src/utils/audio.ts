/**
 * Futuristic Web Audio Synth for interactive UI sound effects
 */

let audioCtx: AudioContext | null = null;
let isMuted = true; // Start muted to align with modern browser autoplay policies

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  if (!audioCtx) {
    // Try standard and legacy names
    const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
    if (AudioContextClass) {
      audioCtx = new AudioContextClass();
    }
  }
  return audioCtx;
}

export const playSound = {
  toggleMute: () => {
    isMuted = !isMuted;
    if (!isMuted && audioCtx && audioCtx.state === 'suspended') {
      audioCtx.resume();
    }
    return isMuted;
  },
  
  getMuteState: () => isMuted,

  hover: () => {
    if (isMuted) return;
    const ctx = getAudioContext();
    if (!ctx) return;
    if (ctx.state === 'suspended') ctx.resume();

    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = 'triangle';
    osc.frequency.setValueAtTime(1200, ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(1800, ctx.currentTime + 0.05);

    gain.gain.setValueAtTime(0.015, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.05);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start();
    osc.stop(ctx.currentTime + 0.05);
  },

  click: () => {
    if (isMuted) return;
    const ctx = getAudioContext();
    if (!ctx) return;
    if (ctx.state === 'suspended') ctx.resume();

    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(800, ctx.currentTime);
    osc.frequency.linearRampToValueAtTime(200, ctx.currentTime + 0.1);

    gain.gain.setValueAtTime(0.05, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.1);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start();
    osc.stop(ctx.currentTime + 0.1);
  },

  cyberScan: () => {
    if (isMuted) return;
    const ctx = getAudioContext();
    if (!ctx) return;
    if (ctx.state === 'suspended') ctx.resume();

    const now = ctx.currentTime;
    const duration = 0.4;

    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(100, now);
    osc.frequency.linearRampToValueAtTime(1500, now + duration);

    // Create bandpass filter for an industrial cyber tone
    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(600, now);
    filter.Q.setValueAtTime(3.0, now);

    gain.gain.setValueAtTime(0.03, now);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);

    osc.start();
    osc.stop(now + duration);
  },

  accessGranted: () => {
    if (isMuted) return;
    const ctx = getAudioContext();
    if (!ctx) return;
    if (ctx.state === 'suspended') ctx.resume();

    const now = ctx.currentTime;

    // Fast success double-beep
    [0, 0.12].forEach((delay, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      
      osc.type = 'sine';
      osc.frequency.setValueAtTime(idx === 0 ? 1000 : 1500, now + delay);
      
      gain.gain.setValueAtTime(0.06, now + delay);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + delay + 0.15);
      
      osc.connect(gain);
      gain.connect(ctx.destination);
      
      osc.start(now + delay);
      osc.stop(now + delay + 0.15);
    });
  },

  denied: () => {
    if (isMuted) return;
    const ctx = getAudioContext();
    if (!ctx) return;
    if (ctx.state === 'suspended') ctx.resume();

    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(120, now);
    osc.frequency.linearRampToValueAtTime(80, now + 0.35);

    gain.gain.setValueAtTime(0.08, now);
    gain.gain.linearRampToValueAtTime(0.0001, now + 0.35);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start();
    osc.stop(now + 0.35);
  },

  matrixFlicker: () => {
    if (isMuted) return;
    const ctx = getAudioContext();
    if (!ctx) return;
    if (ctx.state === 'suspended') ctx.resume();

    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = 'sine';
    // Modulate rate
    osc.frequency.setValueAtTime(300, now);
    osc.frequency.setValueAtTime(900, now + 0.05);
    osc.frequency.setValueAtTime(600, now + 0.1);

    gain.gain.setValueAtTime(0.02, now);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.15);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start();
    osc.stop(now + 0.15);
  },

  charge: () => {
    if (isMuted) return;
    const ctx = getAudioContext();
    if (!ctx) return;
    if (ctx.state === 'suspended') ctx.resume();

    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = 'sawtooth';
    // Deep core frequency ramping up rapidly
    osc.frequency.setValueAtTime(80, now);
    osc.frequency.exponentialRampToValueAtTime(1400, now + 0.8);

    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(0.06, now + 0.6);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.82);

    // Dynamic bandpass filter sweeps up alongside frequency
    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(120, now);
    filter.frequency.exponentialRampToValueAtTime(1600, now + 0.8);
    filter.Q.setValueAtTime(3.5, now);

    osc.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);

    osc.start();
    osc.stop(now + 0.82);
  },

  thunderAndShockwave: () => {
    if (isMuted) return;
    const ctx = getAudioContext();
    if (!ctx) return;
    if (ctx.state === 'suspended') ctx.resume();

    const now = ctx.currentTime;

    // 1. Lightning Crackle (High frequency noise / rapid snaps)
    const crackleCount = 5;
    for (let i = 0; i < crackleCount; i++) {
      const snapTime = now + (i * 0.04);
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(2200 - (i * 250), snapTime);
      
      gain.gain.setValueAtTime(0.03, snapTime);
      gain.gain.exponentialRampToValueAtTime(0.0001, snapTime + 0.03);
      
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(snapTime);
      osc.stop(snapTime + 0.03);
    }

    // 2. High-energy shockwave synth swoop (electric wave passing through)
    const oscWave = ctx.createOscillator();
    const filterWave = ctx.createBiquadFilter();
    const gainWave = ctx.createGain();

    oscWave.type = 'sawtooth';
    oscWave.frequency.setValueAtTime(50, now);
    oscWave.frequency.exponentialRampToValueAtTime(320, now + 0.35);
    oscWave.frequency.linearRampToValueAtTime(65, now + 0.85);

    filterWave.type = 'lowpass';
    filterWave.frequency.setValueAtTime(1800, now);
    filterWave.frequency.exponentialRampToValueAtTime(150, now + 0.55);
    filterWave.Q.setValueAtTime(8, now);

    gainWave.gain.setValueAtTime(0.08, now);
    gainWave.gain.exponentialRampToValueAtTime(0.0001, now + 1.2);

    oscWave.connect(filterWave);
    filterWave.connect(gainWave);
    gainWave.connect(ctx.destination);

    oscWave.start(now);
    oscWave.stop(now + 1.2);

    // 3. Deep Rumble (Sub-bass rumble mimicking a thunder/shockwave tail)
    const rumbleOsc = ctx.createOscillator();
    const rumbleGain = ctx.createGain();

    rumbleOsc.type = 'sine';
    rumbleOsc.frequency.setValueAtTime(60, now + 0.08);
    rumbleOsc.frequency.linearRampToValueAtTime(28, now + 1.7);

    rumbleGain.gain.setValueAtTime(0.15, now + 0.08);
    rumbleGain.gain.linearRampToValueAtTime(0.0001, now + 1.7);

    rumbleOsc.connect(rumbleGain);
    rumbleGain.connect(ctx.destination);

    rumbleOsc.start(now + 0.08);
    rumbleOsc.stop(now + 1.7);
  }
};
