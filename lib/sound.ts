/** Efek suara game, dibuat langsung dengan Web Audio tanpa berkas suara. */
export class GameSound {
  private context: AudioContext | null = null;
  isMuted = false;

  private tone(frequency: number, duration: number, type: OscillatorType, volume: number, slideTo = frequency) {
    if (this.isMuted) return;
    this.context ??= new AudioContext();
    const { context } = this;
    const now = context.currentTime;
    const oscillator = context.createOscillator();
    const gain = context.createGain();
    oscillator.type = type;
    oscillator.frequency.setValueAtTime(frequency, now);
    oscillator.frequency.exponentialRampToValueAtTime(slideTo, now + duration);
    gain.gain.setValueAtTime(volume, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + duration);
    oscillator.connect(gain).connect(context.destination);
    oscillator.start(now);
    oscillator.stop(now + duration);
  }

  /** Nada naik mengikuti kombo. */
  correct(combo: number) {
    const scale = [523, 587, 659, 784, 880, 1047, 1175, 1319];
    this.tone(scale[Math.min(combo, scale.length - 1)], 0.16, "triangle", 0.16);
    this.tone(110, 0.09, "square", 0.05, 60);
  }

  wrong() {
    this.tone(190, 0.28, "sawtooth", 0.07, 70);
  }

  finish() {
    [523, 659, 784, 1047].forEach((note, index) => setTimeout(() => this.tone(note, 0.3, "triangle", 0.13), index * 110));
  }

  close() {
    this.context?.close();
  }
}
