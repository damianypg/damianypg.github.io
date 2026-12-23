// Sonidos cortos hechos con el navegador, sin archivos de audio.
// Se pueden apagar en Ajustes.

export class Sound {
  constructor(isOn) {
    this.isOn = isOn;
    this.ctx = null;
  }

  get audio() {
    if (!this.ctx) {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (!Ctx) return null;
      this.ctx = new Ctx();
    }
    if (this.ctx.state === "suspended") this.ctx.resume();
    return this.ctx;
  }

  /** Hoja de papel que se voltea: ruido filtrado que barre de agudo a grave. */
  flip() {
    const ac = this.isOn() && this.audio;
    if (!ac) return;
    const t = ac.currentTime, len = 0.34;
    const buf = ac.createBuffer(1, Math.ceil(ac.sampleRate * len), ac.sampleRate);
    const data = buf.getChannelData(0);
    for (let i = 0; i < data.length; i++) {
      const x = i / data.length;
      // dos roces: el despegue de la hoja y el final del giro
      const env = Math.exp(-((x - 0.18) ** 2) / 0.006) * 0.9 + Math.exp(-((x - 0.62) ** 2) / 0.012) * 0.55;
      data[i] = (Math.random() * 2 - 1) * env;
    }
    const src = ac.createBufferSource();
    src.buffer = buf;
    const band = ac.createBiquadFilter();
    band.type = "bandpass";
    band.Q.value = 0.9;
    band.frequency.setValueAtTime(3200, t);
    band.frequency.exponentialRampToValueAtTime(900, t + len);
    const gain = ac.createGain();
    gain.gain.value = 0.5;
    src.connect(band).connect(gain).connect(ac.destination);
    src.start(t);
  }

  /** Dos notas suaves para avisar que se cumplió la meta. */
  chime() {
    const ac = this.isOn() && this.audio;
    if (!ac) return;
    [[659.25, 0], [987.77, 0.16]].forEach(([freq, at]) => {
      const t = ac.currentTime + at;
      const osc = ac.createOscillator(), gain = ac.createGain();
      osc.type = "sine";
      osc.frequency.value = freq;
      gain.gain.setValueAtTime(0.0001, t);
      gain.gain.exponentialRampToValueAtTime(0.28, t + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, t + 1.1);
      osc.connect(gain).connect(ac.destination);
      osc.start(t);
      osc.stop(t + 1.2);
    });
  }
}
