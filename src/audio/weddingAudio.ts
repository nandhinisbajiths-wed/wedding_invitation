/**
 * Procedural Web Audio South Indian wedding ambiance synthesizer.
 * Creates an authentic warm tanpura drone (Sa-Pa-Sa) with subtle overtone shimmer,
 * gentle flute/veena-like melodic phrases in auspicious Raga Hamsadhwani,
 * and resonant brass temple bell strikes when doors open or on user interaction.
 * Zero external MP3 dependencies, muted by default, respects autoplay policies.
 */
class WeddingAudioEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private isPlaying = false;
  private melodyTimer: number | null = null;
  private droneNodes: AudioNode[] = [];
  private baseFreq = 130.81; // C3 (Sa)

  // Raga Hamsadhwani pentatonic auspicious ratios: Sa, Ri2, Ga3, Pa, Ni3, Sa'
  private readonly hamsadhwani = [1, 9 / 8, 5 / 4, 3 / 2, 15 / 8, 2, 9 / 4, 5 / 2];
  private stepIdx = 0;

  private ensureContext() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = 0.0001;
      this.masterGain.connect(this.ctx.destination);
    }
    if (this.ctx.state === 'suspended') {
      void this.ctx.resume();
    }
  }

  private startDrone() {
    if (!this.ctx || !this.masterGain || this.droneNodes.length > 0) return;

    const droneGain = this.ctx.createGain();
    droneGain.gain.value = 0.14;

    const lowpass = this.ctx.createBiquadFilter();
    lowpass.type = 'lowpass';
    lowpass.frequency.value = 620;
    lowpass.Q.value = 1.8;

    droneGain.connect(lowpass);
    lowpass.connect(this.masterGain);

    // Classic tanpura strings: Pa (G2), Sa (C3), Sa (C3 slight detune), Low Sa (C2)
    const freqs = [this.baseFreq * 0.75, this.baseFreq, this.baseFreq * 1.0025, this.baseFreq * 0.5];
    freqs.forEach((f, idx) => {
      const osc = this.ctx!.createOscillator();
      osc.type = idx === 3 ? 'triangle' : 'sawtooth';
      osc.frequency.value = f;

      const oscGain = this.ctx!.createGain();
      oscGain.gain.value = idx === 3 ? 0.35 : 0.16;

      // Subtle jawari breathing LFO
      const lfo = this.ctx!.createOscillator();
      const lfoGain = this.ctx!.createGain();
      lfo.frequency.value = 0.16 + idx * 0.07;
      lfoGain.gain.value = 0.05;
      lfo.connect(lfoGain);
      lfoGain.connect(oscGain.gain);
      lfo.start();

      osc.connect(oscGain);
      oscGain.connect(droneGain);
      osc.start();
      this.droneNodes.push(osc, lfo, oscGain);
    });

    this.droneNodes.push(droneGain, lowpass);
  }

  private playVeenaNote(freq: number, duration = 2.6, velocity = 0.14) {
    if (!this.ctx || !this.masterGain || !this.isPlaying) return;
    const now = this.ctx.currentTime;

    const osc1 = this.ctx.createOscillator();
    const osc2 = this.ctx.createOscillator();
    osc1.type = 'triangle';
    osc2.type = 'sine';
    osc1.frequency.setValueAtTime(freq, now);
    osc2.frequency.setValueAtTime(freq * 2, now);

    // Gentle gamaka pitch glide
    osc1.frequency.exponentialRampToValueAtTime(freq * 1.004, now + 0.25);
    osc1.frequency.exponentialRampToValueAtTime(freq, now + 0.65);

    const filter = this.ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(1600, now);
    filter.frequency.exponentialRampToValueAtTime(420, now + duration);

    const gain = this.ctx.createGain();
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(velocity, now + 0.08);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    const osc2Gain = this.ctx.createGain();
    osc2Gain.gain.value = 0.25;

    osc1.connect(filter);
    osc2.connect(osc2Gain);
    osc2Gain.connect(filter);
    filter.connect(gain);
    gain.connect(this.masterGain);

    osc1.start(now);
    osc2.start(now);
    osc1.stop(now + duration + 0.1);
    osc2.stop(now + duration + 0.1);
  }

  public playTempleBell(volume = 0.12) {
    if (!this.isPlaying) return;
    try {
      this.ensureContext();
      if (!this.ctx || !this.masterGain) return;
      const now = this.ctx.currentTime;
      const partials = [528, 1058, 1584, 2190];
      partials.forEach((f, idx) => {
        const osc = this.ctx!.createOscillator();
        const g = this.ctx!.createGain();
        osc.type = 'sine';
        osc.frequency.value = f;
        const peak = volume / (idx + 1);
        g.gain.setValueAtTime(0.0001, now);
        g.gain.linearRampToValueAtTime(peak, now + 0.015);
        g.gain.exponentialRampToValueAtTime(0.0001, now + (3.6 - idx * 0.55));
        osc.connect(g);
        g.connect(this.masterGain!);
        osc.start(now);
        osc.stop(now + 4.0);
      });
    } catch {
      // Ignore audio errors if blocked
    }
  }

  private scheduleMelody() {
    if (this.melodyTimer !== null) return;
    const phrase = [0, 2, 3, 4, 5, 4, 3, 2, 1, 2, 3, 5, 6, 5, 4, 3, 2, 0];
    const playNext = () => {
      if (!this.isPlaying) return;
      const noteIdx = phrase[this.stepIdx % phrase.length];
      const ratio = this.hamsadhwani[noteIdx] ?? 1;
      const freq = this.baseFreq * 2 * ratio;
      this.playVeenaNote(freq, 2.8 + Math.random() * 1.1, 0.11);
      this.stepIdx++;
      const delay = (1450 + Math.random() * 950) | 0;
      this.melodyTimer = window.setTimeout(playNext, delay);
    };
    this.melodyTimer = window.setTimeout(playNext, 700);
  }

  public start() {
    this.ensureContext();
    if (!this.ctx || !this.masterGain) return;
    this.isPlaying = true;
    this.startDrone();
    const now = this.ctx.currentTime;
    this.masterGain.gain.cancelScheduledValues(now);
    this.masterGain.gain.setTargetAtTime(0.45, now, 0.45);
    this.playTempleBell(0.16);
    this.scheduleMelody();
  }

  public stop() {
    this.isPlaying = false;
    if (this.melodyTimer !== null) {
      window.clearTimeout(this.melodyTimer);
      this.melodyTimer = null;
    }
    if (this.ctx && this.masterGain) {
      const now = this.ctx.currentTime;
      this.masterGain.gain.cancelScheduledValues(now);
      this.masterGain.gain.setTargetAtTime(0.0001, now, 0.3);
    }
  }

  public toggle(): boolean {
    if (this.isPlaying) {
      this.stop();
      return false;
    }
    this.start();
    return true;
  }

  public getIsPlaying() {
    return this.isPlaying;
  }
}

export const weddingAudio = new WeddingAudioEngine();
