// Every sound is made here from noise and tones; there are no sound files.
let ac, out, noise, loops = {}, muted = false;
const rnd = (a, b) => a + Math.random() * (b - a);

// Call from a touch or a key: browsers only allow sound after one.
export function wake() {
  if (!ac) {
    const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return;
    try { if (navigator.audioSession) navigator.audioSession.type = 'playback'; } catch (e) { /* older iPads */ }
    ac = new AC(); const comp = ac.createDynamicsCompressor(); comp.threshold.value = -16; comp.ratio.value = 5; comp.connect(ac.destination);
    out = ac.createGain(); out.gain.value = muted ? 0 : 0.9; out.connect(comp);
    noise = ac.createBuffer(1, ac.sampleRate * 2, ac.sampleRate); const d = noise.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    loops.wind = loop('lowpass', 420, 0.4); loops.ooze = loop('bandpass', 260, 1.2); loops.water = loop('bandpass', 900, 0.6); loops.wind.gain.value = 0.02;
  }
  if (ac.state !== 'running') ac.resume().catch(() => {});
}
export function mute(on) { muted = on; if (out) out.gain.setTargetAtTime(on ? 0 : 0.9, ac.currentTime, 0.03); }
export function sleep(on) { if (ac) (on ? ac.suspend() : ac.resume()).catch(() => {}); }

function loop(type, freq, q) {
  const s = ac.createBufferSource(), f = ac.createBiquadFilter(), g = ac.createGain(); s.buffer = noise; s.loop = true; f.type = type; f.frequency.value = freq; f.Q.value = q; g.gain.value = 0; s.connect(f).connect(g).connect(out); s.start(0, Math.random()); g.filter = f; return Object.assign(g, { f });
}
function hiss(type, f0, f1, dur, vol, q = 1, at = 0) {
  const t = ac.currentTime + at, s = ac.createBufferSource(), f = ac.createBiquadFilter(), g = ac.createGain(); s.buffer = noise; f.type = type; f.Q.value = q;
  f.frequency.setValueAtTime(f0, t); f.frequency.exponentialRampToValueAtTime(f1, t + dur); g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(vol, t + Math.min(0.02, dur * 0.2)); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  s.connect(f).connect(g).connect(out); s.start(t, Math.random() * 1.5, dur + 0.05);
}
function tone(type, f0, f1, dur, vol, at = 0, bend) {
  const t = ac.currentTime + at, o = ac.createOscillator(), g = ac.createGain(); o.type = type; o.frequency.setValueAtTime(f0, t); o.frequency.exponentialRampToValueAtTime(f1, t + (bend || dur));
  g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(vol, t + 0.008); g.gain.exponentialRampToValueAtTime(0.0001, t + dur); o.connect(g).connect(out); o.start(t); o.stop(t + dur + 0.05);
}
const blip = (f, at, vol) => tone('sine', f, f * rnd(1.7, 2.3), 0.07, vol, at);

const SOUNDS = {
  heave(e) {                                   // squelch: a wet suck, a low push, a few little bubbles; lower and duller when deep
    const k = 1 - 0.45 * e.deep; hiss('bandpass', 260 * k, 820 * k, 0.2, 0.55, 5); hiss('lowpass', 500, 160, 0.16, 0.35, 1, 0.05); tone('sine', 85 * k, 165 * k, 0.19, 0.5);
    for (let i = 0; i < 3; i++) blip(rnd(240, 460) * k, 0.06 + i * rnd(0.03, 0.06), 0.1);
  },
  pop() { tone('sine', 170, 760, 0.13, 0.8, 0, 0.07); hiss('bandpass', 500, 1900, 0.09, 0.5, 2); hiss('highpass', 2500, 5000, 0.25, 0.08, 1, 0.07); },
  plunge(e) { const k = Math.min(1, e.speed / 7); hiss('lowpass', 1400, 180, 0.25 + 0.35 * k, 0.15 + 0.6 * k); if (k > 0.35) { tone('sine', 130, 46, 0.3, 0.7 * k); for (let i = 0; i < 4; i++) blip(rnd(140, 300), 0.18 + i * rnd(0.05, 0.1), 0.1); } },
  wade() { hiss('bandpass', rnd(280, 380), 520, 0.2, 0.2, 3); if (Math.random() < 0.5) blip(rnd(200, 330), 0.08, 0.07); },
  bubble() { tone('sine', rnd(120, 190), rnd(330, 480), 0.11, 0.35); hiss('bandpass', 420, 900, 0.05, 0.12, 3, 0.08); },
  burp() {
    const t = ac.currentTime, o = ac.createOscillator(), w = ac.createOscillator(), wg = ac.createGain(), f = ac.createBiquadFilter(), g = ac.createGain();
    o.type = 'sawtooth'; o.frequency.setValueAtTime(74, t); o.frequency.linearRampToValueAtTime(118, t + 0.16); o.frequency.linearRampToValueAtTime(68, t + 0.6); w.frequency.value = 27; wg.gain.value = 16; w.connect(wg).connect(o.frequency);
    f.type = 'lowpass'; f.frequency.setValueAtTime(340, t); f.frequency.linearRampToValueAtTime(860, t + 0.2); f.frequency.linearRampToValueAtTime(260, t + 0.6); f.Q.value = 5; g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(0.5, t + 0.04); g.gain.setValueAtTime(0.5, t + 0.4); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.62);
    o.connect(f).connect(g).connect(out); o.start(t); w.start(t); o.stop(t + 0.7); w.stop(t + 0.7); SOUNDS.pop(); tone('sine', 260, 900, 0.5, 0.16, 0.05); hiss('bandpass', 700, 2400, 0.6, 0.2, 1, 0.02);
  },
  splash(e) { const k = Math.min(1, e.speed / 7); hiss('bandpass', 2600, 700, 0.35 + 0.35 * k, 0.7 * k, 0.7); hiss('highpass', 3000, 5200, 0.6, 0.16 * k, 1, 0.08); tone('sine', 190, 70, 0.2, 0.4 * k); for (let i = 0; i < 5; i++) blip(rnd(420, 950), 0.15 + i * rnd(0.04, 0.09), 0.07); },
  stroke() { hiss('bandpass', 1300, 2600, 0.28, 0.35, 0.8); for (let i = 0; i < 3; i++) blip(rnd(500, 900), 0.1 + i * 0.06, 0.06); },
  jump(e) { tone('triangle', 230, 430, 0.12, 0.16); if (e.wet) hiss('bandpass', 1500, 2500, 0.18, 0.2, 1); },
  land(e) { tone('sine', 120, 55, 0.12, Math.min(0.5, e.speed * 0.06)); hiss('lowpass', 900, 250, 0.1, 0.22); },
  step(e) { if (e.wet) hiss('bandpass', 1400, 2300, 0.12, 0.16, 1); else if (e.sandy) hiss('bandpass', rnd(1500, 1900), 900, 0.09, 0.13, 0.8); else hiss('bandpass', rnd(700, 900), 480, 0.07, 0.13, 1); },
  clean() { [784, 988, 1175, 1568].forEach((f, i) => tone('sine', f, f * 1.002, 0.55, 0.13, i * 0.085)); },
};
export function play(e) { if (ac && ac.state === 'running' && !muted && SOUNDS[e.type]) SOUNDS[e.type](e); }

let chirp = 3;
export function hum(dt, s) {                    // the quiet sounds that go on all the time
  if (!ac || ac.state !== 'running') return; const p = s.p, t = ac.currentTime, set = (l, v) => l.gain.setTargetAtTime(v, t, 0.12), v = Math.hypot(p.vx, p.vz);
  set(loops.ooze, p.sand > 0.1 ? 0.035 + Math.min(0.1, Math.abs(p.vy) * 0.12 + v * 0.08) : 0); set(loops.water, p.water > 0.1 ? 0.03 + Math.min(0.12, v * 0.04 + (s.washing || 0) * 14) : 0.006);
  if ((chirp -= dt) < 0) { chirp = rnd(4, 11); const f = rnd(2300, 3400), n = 2 + (Math.random() * 3 | 0); for (let i = 0; i < n; i++) tone('sine', f * rnd(0.94, 1.06), f * rnd(1.05, 1.3), 0.08, 0.014, i * rnd(0.1, 0.15)); }
}
