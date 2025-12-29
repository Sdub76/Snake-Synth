import { Track } from '../types';

class AudioService {
  private ctx: AudioContext | null = null;
  private isPlaying: boolean = false;
  private currentInterval: number | null = null;
  private noteIndex: number = 0;
  
  // Pentatonic scales for "pleasant" random generation
  private scales = {
    minor: [0, 3, 5, 7, 10, 12, 15, 17], // Minor Pentatonic
    major: [0, 4, 7, 9, 11, 12, 16, 19], // Major Pentatonic
    cyber: [0, 2, 3, 7, 8, 12, 14, 15],  // Phrygian-ish
  };

  private initCtx() {
    if (!this.ctx) {
      this.ctx = new (window.AudioContext || (window as any).webkitAudioContext)();
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
  }

  // Simple pseudo-random function seeded by track ID + index
  private random(seed: number): number {
    const x = Math.sin(seed) * 10000;
    return x - Math.floor(x);
  }

  private mtof(note: number): number {
    return 440 * Math.pow(2, (note - 69) / 12);
  }

  public playTrack(track: Track) {
    this.initCtx();
    this.stop(); // Stop any current loop
    this.isPlaying = true;

    if (!this.ctx) return;

    const baseNote = 48; // C3
    const noteDuration = 60 / track.bpm / 2; // Eighth notes
    let step = 0;

    const scale = track.id === '1' ? this.scales.cyber : (track.id === '2' ? this.scales.minor : this.scales.major);

    this.currentInterval = window.setInterval(() => {
      if (!this.ctx || !this.isPlaying) return;

      const time = this.ctx.currentTime;
      
      // Bass line (every 4 steps)
      if (step % 4 === 0) {
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = track.waveType;
        // Random bass note from root or fifth
        const bassInterval = this.random(track.seed + step) > 0.5 ? 0 : 7;
        osc.frequency.setValueAtTime(this.mtof(baseNote - 12 + bassInterval), time);
        
        gain.gain.setValueAtTime(0.3, time);
        gain.gain.exponentialRampToValueAtTime(0.01, time + noteDuration * 4);
        
        osc.connect(gain);
        gain.connect(this.ctx.destination);
        osc.start(time);
        osc.stop(time + noteDuration * 4);
      }

      // Melody/Arp
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      
      // Select a random note from scale based on seed and step
      const noteIdx = Math.floor(this.random(track.seed + step * 12.3) * scale.length);
      const note = baseNote + scale[noteIdx] + (step % 8 === 7 ? 12 : 0); // Octave jump on last beat
      
      osc.type = track.waveType === 'sawtooth' ? 'square' : 'triangle'; // Contrast with bass
      osc.frequency.setValueAtTime(this.mtof(note), time);

      // Envelope
      gain.gain.setValueAtTime(0.15, time);
      gain.gain.exponentialRampToValueAtTime(0.001, time + noteDuration);

      // Filter for "synth" sound
      const filter = this.ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(800 + (Math.sin(step)*500), time);
      filter.Q.value = 5;

      osc.connect(filter);
      filter.connect(gain);
      gain.connect(this.ctx.destination);

      osc.start(time);
      osc.stop(time + noteDuration);

      step++;
    }, noteDuration * 1000);
  }

  public pause() {
    this.isPlaying = false;
    this.stop();
  }

  public stop() {
    if (this.currentInterval) {
      clearInterval(this.currentInterval);
      this.currentInterval = null;
    }
  }

  public resume(track: Track) {
    if (!this.isPlaying) {
        this.playTrack(track);
    }
  }
}

export const audioService = new AudioService();
