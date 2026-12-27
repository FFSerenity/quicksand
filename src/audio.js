// Every sound is made here from noise and tones; there are no sound files.
let ac, out, hall, noise, grit, loops = {}, muted = false;
const rnd = (a, b) => a + Math.random() * (b - a);

// Call from a touch or a key: browsers only allow sound after one.
export function wake() {
  if (!ac) {
    const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return;
    try { if (navigator.audioSession) navigator.audioSession.type = 'playback'; } catch (e) { /* older iPads */ }
    ac = new AC(); const comp = ac.createDynamicsCompressor(); comp.threshold.value = -16; comp.ratio.value = 5; comp.connect(ac.destination);
    out = ac.createGain(); out.gain.value = muted ? 0 : 0.9; out.connect(comp);
    // the cave answers: everything also goes through a long soft echo, which is only opened down there
    hall = ac.createGain(); hall.gain.value = 0; const cv = ac.createConvolver(), ir = ac.createBuffer(2, ac.sampleRate * 3, ac.sampleRate); for (let c = 0; c < 2; c++) { const d = ir.getChannelData(c); let lp = 0; for (let i = 0; i < d.length; i++) { const t = i / d.length; lp += ((Math.random() * 2 - 1) - lp) * (0.55 - 0.42 * t); d[i] = lp * (1 - t) ** 2.6 * (i < ac.sampleRate * 0.02 ? i / (ac.sampleRate * 0.02) : 1); } } cv.buffer = ir; out.connect(hall).connect(cv).connect(comp);
    noise = ac.createBuffer(1, ac.sampleRate * 2, ac.sampleRate); const d = noise.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    // grit: thousands of tiny separate ticks instead of a smooth hiss, which is what makes sand sound like sand
    grit = ac.createBuffer(1, ac.sampleRate * 2, ac.sampleRate); const g = grit.getChannelData(0); for (let i = 0; i < g.length; i++) g[i] *= 0; for (let k = 0; k < 5200; k++) { const at = Math.random() * (g.length - 60) | 0, v = Math.random() ** 3 * (Math.random() < 0.5 ? -1 : 1), len = 8 + Math.random() * 40 | 0; for (let i = 0; i < len; i++) g[at + i] += v * Math.exp(-i / (len * 0.3)) * (Math.random() * 2 - 1); }
    loops.wind = loop('lowpass', 420, 0.4); loops.honey = loop('bandpass', 210, 1.6); loops.sand = loop('bandpass', 2600, 0.5, true); loops.water = loop('bandpass', 900, 0.6); loops.wind.gain.value = 0.02;
  }
  if (ac.state !== 'running') ac.resume().catch(() => {});
}
export function mute(on) { muted = on; if (out) out.gain.setTargetAtTime(on ? 0 : 0.9, ac.currentTime, 0.03); }
export function sleep(on) { if (ac) (on ? ac.suspend() : ac.resume()).catch(() => {}); }

function loop(type, freq, q, dry) {
  const s = ac.createBufferSource(), f = ac.createBiquadFilter(), g = ac.createGain(); s.buffer = dry ? grit : noise; s.loop = true; f.type = type; f.frequency.value = freq; f.Q.value = q; g.gain.value = 0; s.connect(f).connect(g).connect(out); s.start(0, Math.random()); g.filter = f; return Object.assign(g, { f });
}
const sift = (f0, f1, dur, vol, at = 0, q = 0.6) => hiss('bandpass', f0, f1, dur, vol, q, at, true);
function hiss(type, f0, f1, dur, vol, q = 1, at = 0, dry) {
  const t = ac.currentTime + at, s = ac.createBufferSource(), f = ac.createBiquadFilter(), g = ac.createGain(); s.buffer = dry ? grit : noise; f.type = type; f.Q.value = q;
  f.frequency.setValueAtTime(f0, t); f.frequency.exponentialRampToValueAtTime(f1, t + dur); g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(vol, t + Math.min(0.02, dur * 0.2)); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  s.connect(f).connect(g).connect(out); s.start(t, Math.random() * 1.5, dur + 0.05);
}
function tone(type, f0, f1, dur, vol, at = 0, bend) {
  const t = ac.currentTime + at, o = ac.createOscillator(), g = ac.createGain(); o.type = type; o.frequency.setValueAtTime(f0, t); o.frequency.exponentialRampToValueAtTime(f1, t + (bend || dur));
  g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(vol, t + 0.008); g.gain.exponentialRampToValueAtTime(0.0001, t + dur); o.connect(g).connect(out); o.start(t); o.stop(t + dur + 0.05);
}
const blip = (f, at, vol) => tone('sine', f, f * rnd(1.7, 2.3), 0.07, vol, at);

const PENTA = [0, 2, 4, 7, 9], note = n => 293.66 * 2 ** ((PENTA[((n % 5) + 5) % 5] + 12 * Math.floor(n / 5)) / 12);      // notes that always sound well together
// a small bell
const bell = (n, vol, at = 0, len = 1.3) => { const f = note(n); tone('sine', f, f * 0.999, len, vol, at); tone('sine', f * 2.76, f * 2.75, len * 0.35, vol * 0.28, at); tone('sine', f * 5.4, f * 5.38, len * 0.14, vol * 0.12, at); };
const dry = e => !!e.kind && e.kind !== 'honey';      // every pool but the honey is sand
const SOUNDS = {
  heave(e) {
    const k = 1 - 0.45 * e.deep;
    if (dry(e)) { sift(1500, 3400, 0.26, 1.5); hiss('lowpass', 700, 220, 0.16, 0.3, 1, 0.02); tone('sine', 78 * k, 130 * k, 0.15, 0.35); return; }
    hiss('bandpass', 210 * k, 640 * k, 0.24, 0.55, 6); hiss('lowpass', 420, 130, 0.2, 0.3, 1, 0.06); tone('sine', 70 * k, 150 * k, 0.24, 0.55);           // a wet suck, a low push, a few slow bubbles
    for (let n = 0; n < 3; n++) blip(rnd(170, 330) * k, 0.07 + n * rnd(0.04, 0.08), 0.12);
  },
  pop(e) {
    if (dry(e)) { tone('sine', 150, 420, 0.11, 0.55, 0, 0.07); sift(1800, 4200, 0.5, 1.4, 0.02); sift(3000, 1600, 0.5, 0.8, 0.3); return; }
    tone('sine', 150, 700, 0.15, 0.8, 0, 0.08); hiss('bandpass', 420, 1500, 0.11, 0.5, 3); for (let n = 0; n < 5; n++) tone('sine', rnd(300, 420) + n * 60, rnd(140, 200), 0.09, 0.09, 0.12 + n * 0.06);      // out with a pop, and the threads let go one by one
  },
  plunge(e) {
    const k = Math.min(1, e.speed / 7);
    if (dry(e)) { sift(3600, 1300, 0.3 + 0.4 * k, 0.5 + 1.7 * k); hiss('lowpass', 1100, 200, 0.2 + 0.15 * k, 0.12 + 0.5 * k); if (k > 0.35) { tone('sine', 120, 50, 0.2, 0.6 * k); sift(2600, 1500, 0.6, 0.6 * k, 0.3); } return; }
    hiss('lowpass', 900, 130, 0.3 + 0.35 * k, 0.2 + 0.75 * k); if (k > 0.35) { tone('sine', 115, 40, 0.38, 0.75 * k); for (let n = 0; n < 4; n++) blip(rnd(110, 230), 0.22 + n * rnd(0.07, 0.13), 0.12); }
  },
  wade(e) { if (dry(e)) { sift(1700, 2800, 0.34, 0.9); return; } hiss('bandpass', rnd(200, 280), 420, 0.26, 0.24, 4); if (Math.random() < 0.6) blip(rnd(140, 240), 0.1, 0.09); },
  bubble(e) { if (dry(e)) { sift(1400, 2600, 0.16, 0.9); tone('sine', rnd(110, 150), rnd(210, 280), 0.09, 0.25); return; } tone('sine', rnd(95, 150), rnd(260, 380), 0.14, 0.38); hiss('bandpass', 380, 800, 0.06, 0.12, 3, 0.1); },
  drip() { if (Math.random() < 0.5) blip(rnd(380, 620), 0, 0.03); },
  burp(e) {
    const t = ac.currentTime, o = ac.createOscillator(), w = ac.createOscillator(), wg = ac.createGain(), f = ac.createBiquadFilter(), g = ac.createGain();
    o.type = 'sawtooth'; o.frequency.setValueAtTime(74, t); o.frequency.linearRampToValueAtTime(118, t + 0.16); o.frequency.linearRampToValueAtTime(68, t + 0.6); w.frequency.value = 27; wg.gain.value = 16; w.connect(wg).connect(o.frequency);
    f.type = 'lowpass'; f.frequency.setValueAtTime(340, t); f.frequency.linearRampToValueAtTime(860, t + 0.2); f.frequency.linearRampToValueAtTime(260, t + 0.6); f.Q.value = 5; g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(0.5, t + 0.04); g.gain.setValueAtTime(0.5, t + 0.4); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.62);
    o.connect(f).connect(g).connect(out); o.start(t); w.start(t); o.stop(t + 0.7); w.stop(t + 0.7); SOUNDS.pop(e); tone('sine', 260, 900, 0.5, 0.16, 0.05); hiss('bandpass', 700, 2400, 0.6, 0.2, 1, 0.02);
  },
  splash(e) { const k = Math.min(1, e.speed / 7); hiss('bandpass', 2600, 700, 0.35 + 0.35 * k, 0.7 * k, 0.7); hiss('highpass', 3000, 5200, 0.6, 0.16 * k, 1, 0.08); tone('sine', 190, 70, 0.2, 0.4 * k); for (let i = 0; i < 5; i++) blip(rnd(420, 950), 0.15 + i * rnd(0.04, 0.09), 0.07); },
  stroke() { hiss('bandpass', 1300, 2600, 0.28, 0.35, 0.8); for (let i = 0; i < 3; i++) blip(rnd(500, 900), 0.1 + i * 0.06, 0.06); },
  jump(e) { tone('triangle', 230, 430, 0.12, 0.16); if (e.wet) hiss('bandpass', 1500, 2500, 0.18, 0.2, 1); },
  land(e) { tone('sine', 120, 55, 0.12, Math.min(0.5, e.speed * 0.06)); hiss('lowpass', 900, 250, 0.1, 0.22); },
  shake(e) { for (let i = 0; i < 9; i++) { hiss('bandpass', rnd(700, 1100), rnd(1300, 1900), 0.07, 0.10, 1.2, i * 0.115); if (e.sandy) sift(2400, 3600, 0.09, 0.8, i * 0.115); if (e.honey) blip(rnd(260, 420), i * 0.115, 0.03); } },
  sprout(e) { const n = 4 + e.kind % 3 + [0, 2, 1, 3, 5, 4, 6, 7][e.run % 8]; tone('sine', 300, 620, 0.07, 0.07, 0, 0.05); bell(n, 0.05, 0.05, 0.9); },
  drink() { hiss('bandpass', 2600, 4200, 0.3, 0.10, 1); [5, 7, 9, 12].forEach((n, i) => bell(n, 0.045, 0.4 + i * 0.07)); },
  slip() { hiss('lowpass', 1500, 130, 1.1, 0.5); sift(2600, 700, 1.0, 1.1); tone('sine', 320, 60, 1.0, 0.35); },
  arrive() { for (let i = 0; i < 9; i++) bell(12 - i, 0.05, 0.25 + i * 0.13); hiss('highpass', 5200, 2600, 1.6, 0.05); },
  thud() { tone('sine', 110, 48, 0.2, 0.55); sift(2400, 1200, 0.45, 1.2); bell(0, 0.10, 0.08); bell(2, 0.08, 0.16); },
  star(e) { const n = 5 + (4 - e.left) * 1; [0, 2, 4, 7].forEach((k, i) => bell(n + k, 0.15, i * 0.09)); bell(n + 9, 0.08, 0.42, 1.8); },
  boing() { tone('sine', 150, 430, 0.32, 0.6, 0, 0.14); tone('triangle', 300, 620, 0.22, 0.14, 0.02, 0.1); bell(7 + Math.random() * 4 | 0, 0.09, 0.1); },
  stir() { bell(9 + Math.random() * 6 | 0, 0.035); hiss('bandpass', rnd(900, 1500), 2300, 0.16, 0.08, 1); }, plash() { hiss('bandpass', 2200, 700, 0.45, 0.4, 0.7); for (let i = 0; i < 6; i++) bell(8 + Math.random() * 8 | 0, 0.045, i * 0.05); },
  bloom() { [0, 2, 4, 5, 7, 9, 10, 12, 14].forEach((k, i) => bell(k, 0.13, i * 0.14, 2.4)); hiss('bandpass', 400, 3200, 2.2, 0.16, 0.7); [0, 2, 4].forEach((k, i) => bell(k + 5, 0.07, 1.5 + i * 0.05, 2.2)); },
  lift() { for (let i = 0; i < 16; i++) bell(i, 0.09, i * 0.09, 1.2); hiss('bandpass', 700, 5200, 1.8, 0.22, 0.8); },
  step(e) { if (e.cave) { bell((Math.random() * 5 | 0) + (e.wet ? 6 : 1), e.wet ? 0.05 : 0.04, 0, 0.8); hiss('bandpass', e.wet ? 1500 : 700, e.wet ? 2500 : 420, 0.08, 0.10, 1); return; }  if (e.honey) { hiss('bandpass', rnd(900, 1300), 2100, 0.07, 0.12, 4, 0.04); tone('sine', 180, 320, 0.05, 0.05, 0.05); } if (e.wet) hiss('bandpass', 1400, 2300, 0.12, 0.16, 1); else if (e.sandy) { sift(2600, 1500, 0.12, 0.6); } else hiss('bandpass', rnd(700, 900), 480, 0.07, 0.13, 1); },
  suck() { hiss('bandpass', 500, 2600, 0.5, 0.5, 2); tone('sine', 170, 620, 0.5, 0.35); tone('sine', 620, 150, 0.16, 0.4, 0.5); },
  rumble() { for (let i = 0; i < 9; i++) { tone('triangle', rnd(90, 170) + i * 12, rnd(60, 90), 0.09, 0.32, i * 0.115); hiss('bandpass', rnd(700, 1500), 500, 0.05, 0.22, 3, i * 0.115); } hiss('lowpass', 160, 420, 1.1, 0.35, 1); },
  peek() { tone('sine', 220, 760, 0.12, 0.5, 0, 0.08); hiss('highpass', 1800, 4200, 0.3, 0.1); },
  tick() { tone('square', 900, 700, 0.03, 0.05); tone('sine', 1500, 1300, 0.05, 0.08); },
  fuse() { hiss('bandpass', 1400, 4200, 0.5, 0.4, 1.4); tone('triangle', 130, 300, 0.5, 0.3); },
  boom() { tone('sine', 130, 34, 0.6, 1.0); hiss('lowpass', 2600, 110, 0.55, 1.0, 0.7); hiss('bandpass', 900, 300, 0.25, 0.5, 1); tone('sine', 500, 1500, 0.55, 0.10, 0.12); tone('sine', 1500, 420, 1.35, 0.09, 0.67); },
  clean() { [784, 988, 1175, 1568].forEach((f, i) => tone('sine', f, f * 1.002, 0.55, 0.13, i * 0.085)); },
};
export function play(e) { if (ac && ac.state === 'running' && !muted && SOUNDS[e.type]) SOUNDS[e.type](e); }

let chirp = 3; const box = { drop: 1, play: 2.5 };
export function hum(dt, s) {                    // the quiet sounds that go on all the time
  if (!ac || ac.state !== 'running') return; const below = !!s.below;
  // down below: no wind and no birds; drops, and now and then a few notes as from a music box. Nothing here is held: a tone that goes on
  // (and slid from chord to chord, as it once did) sounds like a siren
  hall.gain.setTargetAtTime(below ? 0.55 : 0, ac.currentTime, 0.4); loops.wind.gain.setTargetAtTime(below ? 0 : 0.02, ac.currentTime, 0.3);
  if (below) {
    if ((box.drop -= dt) < 0) { box.drop = rnd(1.6, 5); blip(rnd(800, 1500), 0, 0.045); if (Math.random() < 0.35) blip(rnd(1100, 1800), rnd(0.12, 0.3), 0.025); }
    if ((box.play -= dt) < 0) { box.play = rnd(5, 9); let n = 6 + (Math.random() * 5 | 0), at = 0; for (let k = 3 + (Math.random() * 3 | 0); k > 0; k--) { bell(n, 0.034, at, 1.8); n = Math.max(5, Math.min(14, n + [-2, -1, 1, 1, 2, 3][Math.random() * 6 | 0])); at += [0.28, 0.42, 0.56][Math.random() * 3 | 0]; } }
  }
  if (below) { loops.honey.gain.setTargetAtTime(0, ac.currentTime, 0.1); loops.sand.gain.setTargetAtTime(0.03, ac.currentTime, 0.4); loops.water.gain.setTargetAtTime(0.012, ac.currentTime, 0.4); return; }
  if (!ac || ac.state !== 'running') return; const p = s.p, t = ac.currentTime, set = (l, v) => l.gain.setTargetAtTime(v, t, 0.12), v = Math.hypot(p.vx, p.vz);
  const busy = 0.035 + Math.min(0.1, Math.abs(p.vy) * 0.12 + v * 0.08); set(loops.honey, p.kind === 'honey' ? busy : 0); set(loops.sand, p.kind && p.kind !== 'honey' ? busy * 3.2 : Math.min(0.12, s.coat.sandy * v * 0.05)); set(loops.water, p.water > 0.1 ? 0.03 + Math.min(0.12, v * 0.04 + (s.washing || 0) * 14) : 0.006);
  if ((chirp -= dt) < 0) { chirp = rnd(4, 11); const f = rnd(2300, 3400), n = 2 + (Math.random() * 3 | 0); for (let i = 0; i < n; i++) tone('sine', f * rnd(0.94, 1.06), f * rnd(1.05, 1.3), 0.08, 0.014, i * rnd(0.1, 0.15)); }
}
