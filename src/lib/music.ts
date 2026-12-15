/**
 * Pengendali musik latar.
 * 1) Memutar file lokal (public/music/background.mp3) secara loop.
 * 2) Bila file belum tersedia / gagal diputar, memakai nada gamelan slendro
 *    sintetis (Web Audio) agar undangan tetap bernuansa Jawa.
 * Musik HANYA dimulai setelah interaksi pengguna.
 */

class GamelanSynth {
  private ctx: AudioContext | null = null;
  private master: GainNode | null = null;
  private timer: number | undefined;
  private step = 0;

  // Pola balungan sederhana (derajat slendro, 5 nada per oktaf)
  private melody = [2, 3, 2, 0, 1, 2, 3, 5, 4, 3, 2, 1, 2, 1, 0, 1, 2, 3, 4, 3, 2, 0, 1, 0];

  private freq(d: number) {
    return 196 * Math.pow(2, d * 0.2); // slendro ≈ 240 sen
  }

  private bell(freq: number, t: number, vol: number, dur: number) {
    if (!this.ctx || !this.master) return;
    const partials: [number, number][] = [
      [1, 1],
      [2.76, 0.35],
      [5.4, 0.12],
    ];
    partials.forEach(([mult, amp]) => {
      const o = this.ctx!.createOscillator();
      const g = this.ctx!.createGain();
      o.type = "sine";
      o.frequency.value = freq * mult;
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(vol * amp, t + 0.012);
      g.gain.exponentialRampToValueAtTime(0.0001, t + dur / mult ** 0.3);
      o.connect(g).connect(this.master!);
      o.start(t);
      o.stop(t + dur + 0.1);
    });
  }

  private tick = () => {
    if (!this.ctx) return;
    const t = this.ctx.currentTime + 0.05;
    const i = this.step % this.melody.length;
    this.bell(this.freq(this.melody[i]), t, 0.16, 2.4);
    if (i % 4 === 0) this.bell(this.freq(this.melody[i]) / 2, t, 0.12, 3.2); // saron rendah
    if (i % 8 === 0) this.bell(this.freq(0) / 4, t, 0.2, 5); // gong
    this.step++;
  };

  async start() {
    if (!this.ctx) {
      const AC = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      this.ctx = new AC();
      this.master = this.ctx.createGain();
      this.master.gain.value = 0.7;
      this.master.connect(this.ctx.destination);
    }
    await this.ctx.resume();
    window.clearInterval(this.timer);
    this.tick();
    this.timer = window.setInterval(this.tick, 720);
  }

  stop() {
    window.clearInterval(this.timer);
    this.ctx?.suspend();
  }
}

export class Music {
  private audio: HTMLAudioElement;
  private synth = new GamelanSynth();
  private useSynth = false;
  playing = false;

  constructor(src: string) {
    this.audio = new Audio();
    this.audio.src = src;
    this.audio.loop = true;
    this.audio.preload = "auto";
    this.audio.volume = 0.65;
  }

  async play(): Promise<boolean> {
    if (!this.useSynth) {
      try {
        await this.audio.play();
        this.playing = true;
        return true;
      } catch {
        this.useSynth = true; // file tidak ada / tidak bisa didecode
      }
    }
    try {
      await this.synth.start();
      this.playing = true;
    } catch {
      this.playing = false;
    }
    return this.playing;
  }

  pause() {
    if (this.useSynth) this.synth.stop();
    else this.audio.pause();
    this.playing = false;
  }

  async toggle() {
    if (this.playing) {
      this.pause();
      return false;
    }
    return this.play();
  }
}
