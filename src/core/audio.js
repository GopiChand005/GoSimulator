let ctx,
  volume,
  filter,
  noise,
  last = 0,
  previous;
const oscillators = [];
export function unlock() {
  if (!ctx) {
    ctx = new AudioContext();
    volume = ctx.createGain();
    volume.gain.value = 0;
    volume.connect(ctx.destination);
    filter = ctx.createBiquadFilter();
    filter.type = "lowpass";
    filter.connect(volume);
    for (let i = 0; i < 4; i++) {
      const o = ctx.createOscillator(),
        g = ctx.createGain();
      o.connect(g).connect(filter);
      o.start();
      oscillators.push({ o, g });
    }
    const data = ctx.createBuffer(1, ctx.sampleRate, ctx.sampleRate),
      buf = data.getChannelData(0);
    for (let i = 0; i < buf.length; i++) buf[i] = Math.random() * 2 - 1;
    const source = ctx.createBufferSource();
    source.buffer = data;
    source.loop = true;
    noise = ctx.createGain();
    source.connect(noise).connect(filter);
    source.start();
  }
  if (ctx.state === "suspended") ctx.resume();
}
// Fundamental, overtone ratios, filter ceiling, texture
const voices = {
  jet: [69, 2.02, 5.06, 8.03, 3800, "sine"],
  retro: [27, 2, 3, 4, 520, "triangle"],
  f: [158, 1.5, 2.02, 3.01, 2700, "sawtooth"],
  lux: [44, 1.5, 2, 3, 450, "sine"],
  hyper: [54, 1.01, 2, 4.03, 1550, "sawtooth"],
  m5: [43, 1.49, 2.02, 3, 1170, "sawtooth"],
  bike: [95, 2.01, 3, 4.05, 2100, "triangle"],
  city: [51, 2, 3.02, 4, 840, "triangle"],
};
export function engine(v) {
  if (!ctx) return;
  const t = ctx.currentTime;
  if (!v) {
    volume.gain.setTargetAtTime(0, t, 0.055);
    previous = null;
    return;
  }
  const a = voices[Object.keys(voices).find((k) => v[k]) || "city"];
  const speed = Math.abs(v.speed),
    power = Math.min(1, speed / v.max);
  const rpm = v.jet
    ? v.throttle || power
    : power * 0.68 + ((power * 4) % 1) * 0.32;
  if (
    previous === v &&
    (v.hyper || v.m5) &&
    speed < last - 0.11 &&
    Math.random() < 0.11
  )
    sound("pop");
  previous = v;
  last = speed;
  const thump = v.retro
    ? 0.26 + 0.74 * Math.pow(0.5 + 0.5 * Math.sin(t * (29 + rpm * 42)), 4)
    : 1;
  volume.gain.setTargetAtTime((v.lux ? 0.041 : 0.068) * thump, t, 0.016);
  filter.frequency.setTargetAtTime(a[4] * (0.42 + rpm), t, 0.08);
  noise.gain.setTargetAtTime(v.jet ? 0.9 + rpm : 0.09 * power, t, 0.13);
  oscillators.forEach(({ o, g }, i) => {
    o.type = i === 0 ? a[5] : "sine";
    o.frequency.setTargetAtTime(
      a[0] * (1 + rpm * (v.jet ? 1.6 : 3.4)) * (i ? a[i] : 1),
      t,
      v.jet ? 0.32 : 0.054,
    );
    g.gain.value = [1, 0.49, 0.27, 0.17][i];
  });
}
export function sound(kind) {
  if (!ctx) return;
  const tones = {
    pop: [138, 72],
    coin: [880, 1320],
    jump: [225],
    horn: [370, 465],
  }[kind];
  tones.forEach((hz, i) => {
    const o = ctx.createOscillator(),
      g = ctx.createGain(),
      t = ctx.currentTime + (kind === "coin" || kind === "pop" ? i * 0.08 : 0);
    o.type = kind === "horn" ? "square" : kind === "pop" ? "sawtooth" : "sine";
    o.frequency.setValueAtTime(hz, t);
    if (kind === "pop" || kind === "jump")
      o.frequency.exponentialRampToValueAtTime(
        kind === "pop" ? 34 : 590,
        t + 0.14,
      );
    g.gain.setValueAtTime(kind === "horn" ? 0.043 : 0.13, t);
    g.gain.exponentialRampToValueAtTime(
      0.0001,
      t + (kind === "pop" ? 0.145 : 0.36),
    );
    o.connect(g).connect(ctx.destination);
    o.start(t);
    o.stop(t + 0.4);
  });
}
