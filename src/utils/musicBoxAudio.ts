/**
 * Polyphonic Web Audio API Christmas Music Box synthesizer.
 * Used as the zero-dependency, zero-404 default melody when no custom MP3 is configured.
 * Plays gently only after explicit user interaction.
 */

interface NoteStep {
  freq: number;
  duration: number;
  harmonyFreq?: number;
}

// MIDI note helper -> frequency in Hz
const note = (midi: number): number => 440 * Math.pow(2, (midi - 69) / 12);

// Gentle music-box arrangement: "We Wish You a Merry Christmas" + warm interlude
const MELODY: NoteStep[] = [
  // We wish you a merry Christmas
  { freq: note(62), duration: 0.45, harmonyFreq: note(55) }, // D4
  { freq: note(67), duration: 0.45, harmonyFreq: note(59) }, // G4
  { freq: note(67), duration: 0.24 }, // G4
  { freq: note(69), duration: 0.24 }, // A4
  { freq: note(67), duration: 0.24 }, // G4
  { freq: note(66), duration: 0.24 }, // F#4
  { freq: note(64), duration: 0.45, harmonyFreq: note(55) }, // E4
  { freq: note(64), duration: 0.45 }, // E4

  // We wish you a merry Christmas
  { freq: note(64), duration: 0.45, harmonyFreq: note(57) }, // E4
  { freq: note(69), duration: 0.45, harmonyFreq: note(60) }, // A4
  { freq: note(69), duration: 0.24 }, // A4
  { freq: note(71), duration: 0.24 }, // B4
  { freq: note(69), duration: 0.24 }, // A4
  { freq: note(67), duration: 0.24 }, // G4
  { freq: note(66), duration: 0.45, harmonyFreq: note(57) }, // F#4
  { freq: note(62), duration: 0.45 }, // D4

  // We wish you a merry Christmas
  { freq: note(62), duration: 0.45, harmonyFreq: note(59) }, // D4
  { freq: note(71), duration: 0.45, harmonyFreq: note(62) }, // B4
  { freq: note(71), duration: 0.24 }, // B4
  { freq: note(72), duration: 0.24 }, // C5
  { freq: note(71), duration: 0.24 }, // B4
  { freq: note(69), duration: 0.24 }, // A4
  { freq: note(67), duration: 0.45, harmonyFreq: note(60) }, // G4
  { freq: note(64), duration: 0.45 }, // E4

  // And a happy new year
  { freq: note(62), duration: 0.24, harmonyFreq: note(55) }, // D4
  { freq: note(62), duration: 0.24 }, // D4
  { freq: note(64), duration: 0.45, harmonyFreq: note(57) }, // E4
  { freq: note(69), duration: 0.45, harmonyFreq: note(60) }, // A4
  { freq: note(66), duration: 0.45, harmonyFreq: note(57) }, // F#4
  { freq: note(67), duration: 0.95, harmonyFreq: note(55) }, // G4

  // Soft romantic chime turnaround
  { freq: note(71), duration: 0.5, harmonyFreq: note(59) },
  { freq: note(69), duration: 0.5, harmonyFreq: note(57) },
  { freq: note(67), duration: 0.8, harmonyFreq: note(55) },
];

export class MusicBoxPlayer {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private timerId: number | null = null;
  private stepIndex = 0;
  private playing = false;

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return null;

    if (!this.ctx) {
      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = 0.22;
      this.masterGain.connect(this.ctx.destination);
    }

    if (this.ctx.state === 'suspended') {
      void this.ctx.resume();
    }

    return this.ctx;
  }

  private playBellNote(freq: number, volume: number, decay: number): void {
    if (!this.ctx || !this.masterGain) return;

    const now = this.ctx.currentTime;

    // Fundamental sine tone
    const osc = this.ctx.createOscillator();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, now);

    // Subtle music-box overtone
    const overtone = this.ctx.createOscillator();
    overtone.type = 'triangle';
    overtone.frequency.setValueAtTime(freq * 2, now);

    const noteGain = this.ctx.createGain();
    noteGain.gain.setValueAtTime(0.0001, now);
    noteGain.gain.linearRampToValueAtTime(volume, now + 0.015);
    noteGain.gain.exponentialRampToValueAtTime(0.0001, now + decay);

    const overtoneGain = this.ctx.createGain();
    overtoneGain.gain.setValueAtTime(0.0001, now);
    overtoneGain.gain.linearRampToValueAtTime(volume * 0.22, now + 0.01);
    overtoneGain.gain.exponentialRampToValueAtTime(0.0001, now + decay * 0.45);

    osc.connect(noteGain);
    overtone.connect(overtoneGain);
    noteGain.connect(this.masterGain);
    overtoneGain.connect(this.masterGain);

    osc.start(now);
    overtone.start(now);
    osc.stop(now + decay + 0.05);
    overtone.stop(now + decay + 0.05);
  }

  private scheduleNext = (): void => {
    if (!this.playing) return;

    const step = MELODY[this.stepIndex];
    this.playBellNote(step.freq, 0.42, Math.max(0.75, step.duration * 1.6));
    if (step.harmonyFreq) {
      this.playBellNote(step.harmonyFreq, 0.2, Math.max(0.9, step.duration * 1.8));
    }

    this.stepIndex = (this.stepIndex + 1) % MELODY.length;
    this.timerId = window.setTimeout(this.scheduleNext, step.duration * 1000);
  };

  start(): void {
    if (this.playing) return;
    const ctx = this.ensureContext();
    if (!ctx) return;

    this.playing = true;
    this.scheduleNext();
  }

  pause(): void {
    this.playing = false;
    if (this.timerId !== null) {
      window.clearTimeout(this.timerId);
      this.timerId = null;
    }
  }

  dispose(): void {
    this.pause();
    if (this.ctx) {
      void this.ctx.close();
      this.ctx = null;
      this.masterGain = null;
    }
  }
}
