export class AudioEngine {
  constructor() {
    this.ctx = null;
    this.sourceNode = null;
    this.startTime = 0;
    this.duration = 0;
    this.isPlaying = false;
    this._animFrameId = null;
    this.onProgress = null;
    this.onComplete = null;
  }

  async init() {
    if (!this.ctx) {
      this.ctx = new AudioContext({ sampleRate: 48000 });
    }
    if (this.ctx.state === "suspended") {
      await this.ctx.resume();
    }
    return this.ctx.sampleRate;
  }

  play(samples) {
    if (this.isPlaying) {
      this.stop();
    }

    const buffer = this.ctx.createBuffer(
      1,
      samples.length,
      this.ctx.sampleRate,
    );
    buffer.getChannelData(0).set(samples);

    this.sourceNode = this.ctx.createBufferSource();
    this.sourceNode.buffer = buffer;
    this.sourceNode.connect(this.ctx.destination);

    this.duration = samples.length / this.ctx.sampleRate;
    this.startTime = this.ctx.currentTime;
    this.isPlaying = true;

    this.sourceNode.onended = () => {
      this.isPlaying = false;
      cancelAnimationFrame(this._animFrameId);
      this.onComplete?.();
    };

    this.sourceNode.start();
    this._trackProgress();
  }

  stop() {
    if (this.sourceNode && this.isPlaying) {
      try {
        this.sourceNode.stop();
      } catch (e) {}
      this.isPlaying = false;
      cancelAnimationFrame(this._animFrameId);
    }
  }

  getCurrentTime() {
    if (!this.isPlaying) return 0;
    return this.ctx.currentTime - this.startTime;
  }

  _trackProgress() {
    const tick = () => {
      if (!this.isPlaying) return;
      const elapsed = this.ctx.currentTime - this.startTime;
      const progress = Math.min(elapsed / this.duration, 1);
      this.onProgress?.(progress, elapsed);
      this._animFrameId = requestAnimationFrame(tick);
    };
    this._animFrameId = requestAnimationFrame(tick);
  }
}
