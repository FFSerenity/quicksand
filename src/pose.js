// How the girl moves (painted look). Nothing is played back: every frame her pose is worked out from what she is doing. Her feet are placed
// first and the hips and knees follow from that, so they don't slide; pigtails, crouch and stretch are springs. The blocky girl keeps the
// simpler pose in body.js.
import { Matrix4, Vector3 } from 'three';
import { PAINTED } from './config.js';
import { PARTS, PART, Pose as BlockPose, place } from './body.js';

const TAU = Math.PI * 2, clamp = (v, a, b) => Math.min(b, Math.max(a, v)), lerp = (a, b, t) => a + (b - a) * t, step = (a, b, x) => { const t = clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); }, turnTo = a => Math.atan2(Math.sin(a), Math.cos(a));
const THIGH = 0.235, SHIN = 0.19, SOLE = 0.0755, HIP = 0.5, TOE = 0.150, HEEL = 0.092;      // hip to knee, knee to ankle, ankle to ground, ground to hip (m)
const _m = new Matrix4(), _s = new Vector3();

// thigh and knee for an ankle that is z in front of the hip and y below it
function bend(z, y) { const d = clamp(Math.hypot(z, y), 0.13, (THIGH + SHIN) * 0.998), a = Math.atan2(z, y), A = Math.acos(clamp((THIGH * THIGH + d * d - SHIN * SHIN) / (2 * THIGH * d), -1, 1)), B = Math.acos(clamp((SHIN * SHIN + d * d - THIGH * THIGH) / (2 * SHIN * d), -1, 1)); return [-(a + A), A + B]; }
// a spring with a target: s = [value, speed]
const spring = (s, to, k, c, h) => { s[1] += ((to - s[0]) * k - s[1] * c) * h; s[0] += s[1] * h; };

// what she does when nothing is asked of her: how long, and what for. u runs from 0 to 1, e is how much of it (it fades in and out)
const IDLE = {
  look: [2.8, (P, u, e) => { P.headYaw += e * 0.85 * Math.sin(u * TAU); P.twist += e * 0.22 * Math.sin(u * TAU - 0.4); P.eyeX = e * Math.sin(u * TAU + 0.5); }],
  toes: [2.6, (P, u, e) => { const r = e * (0.5 - 0.5 * Math.cos(u * TAU * 3)); P.tip = r * 0.055; for (const k of [0, 1]) { P.arm[k][0] += e * 0.55; P.arm[k][2] += e * 0.02; P.arm[k][3] -= e * 0.5; } P.headPitch -= r * 0.10; P.headRoll += e * 0.10 * Math.sin(u * TAU * 1.5); }],      // rocks on her toes, hands behind her back
  kick: [2.4, (P, u, e) => { const s = Math.sin(u * TAU * 2 - 0.6); P.free = [1, e * 0.21 * s, e * (0.06 + 0.07 * Math.max(0, s))]; P.sway += e * 0.045; P.lean -= e * 0.05 * s; P.headPitch += e * 0.34; P.headRoll -= e * 0.08; P.arm[0][2] += e * 0.25; P.arm[1][2] += e * 0.2; P.eyeY = -e; }],      // a foot at an invisible pebble
  yawn: [3.4, (P, u, e) => { const o = step(0.12, 0.35, u) * step(0.92, 0.68, u); P.arm[0][0] -= o * 2.75; P.arm[1][0] -= o * 2.5; for (const k of [0, 1]) { P.arm[k][2] += o * 0.35; P.arm[k][3] -= o * (k ? 1.1 : 0.7); } P.lean -= o * 0.14; P.headPitch -= o * 0.22; P.tip = o * 0.02; if (o > 0.25) P.face = 'yawn'; else if (u > 0.5) P.face = 'sleepy'; }],
  dance: [2.8, (P, u, e) => { const a = u * TAU * 3; P.sway += e * 0.045 * Math.sin(a); P.roll += e * 0.07 * Math.sin(a); P.twist += e * 0.25 * Math.sin(a + 0.6); P.crouch += e * 0.025 * (1 - Math.cos(a * 2)); P.headRoll -= e * 0.16 * Math.sin(a); for (const k of [0, 1]) { P.arm[k][2] += e * 0.35; P.arm[k][3] -= e * 1.2; P.arm[k][0] += e * 0.3 * Math.sin(a * 2 + k * Math.PI); } if (e > 0.5) P.face = 'joy'; }],
  wave: [2.6, (P, u, e) => { P.arm[1][0] -= e * 2.55; P.arm[1][2] += e * 0.55; P.arm[1][3] -= e * 0.2; P.arm[1][4] = e * 0.55 * Math.sin(u * TAU * 5); P.headRoll += e * 0.14; P.lean -= e * 0.03; if (e > 0.5) P.face = 'joy'; }],
};

class DollPose {
  constructor() {
    this.pivots = PARTS.map(() => new Matrix4()); this.mats = PARTS.map(() => new Matrix4()); this.root = new Matrix4(); this.seed = 11;
    Object.assign(this, { t: 0, phase: 0, v: 0, yaw: 0, turn: 0, leanS: 0, push: 0, pushS: 0, up: 0, deep: 0, wLand: 1, wAir: 0, wSwim: 0, wMud: 0, paddle: 0, idle: 0, next: 4, act: null, actT: 0, shakeT: 0, took: 0, fell: 0, was: true, vy: 0, vyS: 0, saccade: 0, eyes: [0, 0], gaze: [0, 0, 0] });
    this.stretchS = [0, 0]; this.crouchS = [0, 0]; this.nod = [0, 0]; this.tails = [0, 1].map(() => [[0, 0], [0.2, 0]]); this.face = null; this.eyeAt = [0, 0];
  }
  rnd() { this.seed = (this.seed * 16807) % 2147483647; return this.seed / 2147483647; }
  kick(v) { this.stretchS[1] += v * 0.7; }
  get stretchV() { return this.stretchS[1]; } set stretchV(v) { this.stretchS[1] = v; }
  shake() { this.shakeT = 1; this.act = null; this.idle = 0; }

  // where one foot is in a step: q runs from 0, where it is put down, to 1. Gives how far in front of the hip, how high, and how the foot is tipped
  foot(q, duty, H, run) {
    const off = 0.80, on = -0.30, down = q < duty, s = down ? q / duty : (q - duty) / (1 - duty), tip = down ? (s < 0.22 ? on * (1 - s / 0.22) : off * step(0.55, 1, s)) : lerp(off, on, step(0.15, 0.95, s));
    // the foot rolls over its heel and its toes: whichever of them carries it stays on its spot, and the ankle goes round it
    const e = tip > 0 ? TOE : -HEEL, z = e * (1 - Math.cos(tip)) + SOLE * Math.sin(tip), y = SOLE * (Math.cos(tip) - 1) + e * Math.sin(tip);
    return down ? [lerp(H, -H, s) + z, y, tip] : [lerp(-H, H, s * s * (3 - 2 * s)) + z, y + (0.045 + 0.155 * run) * Math.sin(Math.PI * s ** 0.8), tip];
  }

  // b: { x, y, z, yaw, speed, vy, goo, water, grounded, spit, tilt, perch, gaze, viewer, calm }
  update(dt, b) {
    const ease = (v, to, r) => v + (to - v) * (1 - Math.exp(-r * dt)), h0 = Math.max(dt, 0.004); this.t += dt; const t = this.t;
    const stuck = b.goo > 0.1, inWater = b.water > 0.5, dry = b.grounded && !stuck && !inWater, tilt = b.tilt || 0;
    // ---- what is going on ----
    this.turn = ease(this.turn, clamp(turnTo(b.yaw - this.yaw) / h0, -9, 9), 9); this.yaw = b.yaw; const was = this.v; this.v = ease(this.v, b.speed, 13); const acc = clamp((this.v - was) / h0, -20, 20), v = this.v;
    this.leanS = ease(this.leanS, acc * 0.014, 9); this.push = ease(this.push, 0, 5); this.pushS = ease(this.pushS, this.push, 24); this.deep = ease(this.deep, clamp((b.goo - 1.0) / 0.4, 0, 1), 6);
    this.up = ease(this.up, b.spit && !b.perch ? 1 : stuck ? clamp((b.goo - 0.18) / 0.25, 0, 1) : 0, 7);
    this.wLand = ease(this.wLand, dry ? 1 : 0, 16); this.wAir = ease(this.wAir, !b.grounded && !stuck && !inWater ? 1 : 0, 15); this.wSwim = ease(this.wSwim, inWater ? 1 : 0, 8); this.wMud = ease(this.wMud, stuck ? 1 : 0, 9);
    if (b.grounded && !this.was && this.vy < -2) this.crouchS[1] += clamp(-this.vy * 0.34, 0, 3.1); if (!b.grounded && this.was && b.vy > 2) this.took = 1; this.was = b.grounded; this.vy = b.vy; this.took = Math.max(0, this.took - dt * 5);
    const run = step(1.0, 3.1, v), go = step(0.12, 0.7, v) * this.wLand, duty = lerp(0.60, 0.30, run), H = lerp(lerp(0.05, 0.165, step(0.1, 1.0, v)), 0.200, run), cycle = 2 * H / duty, last = this.phase;      // H: half of how far a foot is left behind while it stands; no more than her legs can reach
    if (dry) this.phase = (this.phase + v * dt / cycle) % 1; this.fell = go > 0.3 ? (this.phase < last ? 1 : last < 0.5 && this.phase >= 0.5 ? -1 : 0) : 0; this.paddle += dt * (0.75 + v * 0.35); const p = this.phase;
    const beat = Math.cos(2 * TAU * (p - duty / 2)), sL = Math.cos(TAU * p);      // beat: 1 while a foot is under her; sL: 1 when the left foot is in front

    // ---- the pose that is built up here, and then handed to the joints ----
    const P = { lean: 0, twist: 0, roll: 0, sway: 0, headYaw: 0, headPitch: 0, headRoll: 0, crouch: 0, tip: 0, free: null, face: null, eyeX: null, eyeY: null, arm: [[0, 0, 0.16, -0.22, 0], [0, 0, 0.16, -0.22, 0]] };      // arm: rx, ry, rz (outwards), elbow, elbow sideways; left, right
    const breathe = Math.sin(t * 2.1), mix = (a, to, w) => { for (let i = 0; i < 5; i++) a[i] = lerp(a[i], to[i], w); };
    P.lean = 0.012 * breathe + go * (0.03 + 0.13 * run) + clamp(this.leanS, -0.2, 0.2) * this.wLand; P.twist = go * sL * lerp(-0.10, -0.24, run); P.roll = -clamp(this.turn * v * 0.012, -0.22, 0.22) * this.wLand; P.sway = go * 0.012 * Math.sin(TAU * p) * (1 - run) + (1 - go) * this.wLand * 0.012 * Math.sin(t * 0.7); P.headYaw = clamp(this.turn * 0.09, -0.4, 0.4) * go; P.crouch = go * (HIP - SOLE - Math.sqrt(0.4225 ** 2 - H * H) - 0.006 * run) + 0.004;
    for (const k of [0, 1]) { const fwd = k ? sL : -sL, a = P.arm[k]; a[0] = -fwd * lerp(0.45, 1.0, run) * go + 0.02 * breathe + 0.10 * run * go; a[1] = (k ? 1 : -1) * 0.22 * run * go; a[2] = 0.16 + 0.12 * run * go + 0.012 * breathe; a[3] = -(0.22 + go * (0.12 + 1.05 * run) + go * 0.25 * fwd * run); }

    // left alone for a while she looks for something to do
    this.shakeT = Math.max(0, this.shakeT - dt / 1.15); const still = dry && v < 0.08 && !this.shakeT && !b.perch; this.idle = still ? this.idle + dt : 0;
    if (!still) this.act = null; else if (!this.act && this.idle > this.next && b.calm) { const seen = b.viewer && Math.abs(turnTo(Math.atan2(b.viewer.x - b.x, b.viewer.z - b.z) - b.yaw)) < 1.3, all = ['look', 'toes', 'kick', 'yawn', 'dance', ...(seen ? ['wave', 'wave'] : [])].filter(n => n !== this.lastAct && (n !== 'yawn' || this.idle > 12)); this.act = this.lastAct = all[Math.floor(this.rnd() * all.length)]; this.actT = 0; }
    if (this.act) { const [len, fn] = IDLE[this.act]; this.actT += dt; const u = this.actT / len; if (u >= 1) { this.act = null; this.next = this.idle + 1.6 + this.rnd() * 3.2; } else fn(P, u, step(0, 0.16, u) * step(1, 0.84, u)); } else if (!still) this.next = 3 + this.rnd() * 2;
    // out of the sand or the water: she shakes herself like a puppy
    if (this.shakeT > 0) { const u = 1 - this.shakeT, e = Math.sin(Math.PI * u) ** 0.6, a = u * TAU * 8.5; P.twist += e * 0.50 * Math.sin(a); P.headYaw -= e * 0.75 * Math.sin(a - 0.9); P.headRoll += e * 0.22 * Math.sin(a + 0.8); P.crouch += e * 0.05; P.lean += e * 0.16; for (const k of [0, 1]) { P.arm[k][2] += e * (0.55 + 0.25 * Math.sin(a + k * Math.PI)); P.arm[k][3] -= e * 0.35; } P.face = 'squint'; for (const s of this.tails) { s[0][1] += e * 30 * Math.cos(a) * dt * 6; s[1][1] += e * 26 * Math.cos(a) * dt * 6; } }

    // in the air: a push off, knees up at the top, then she reaches for the ground
    this.vyS = ease(this.vyS, b.vy, 20); const rise = step(0.5, 4.5, this.vyS), fall = step(-1.5, -6.0, this.vyS), top = 1 - rise - fall, A = this.wAir;
    for (const k of [0, 1]) { const f = 0.22 * Math.sin(t * 19 + k * 2.2); mix(P.arm[k], [rise * -2.1 + top * -0.35 + fall * -0.25, 0, rise * 0.45 + top * 1.2 + fall * (1.75 + f), rise * -0.35 + top * -0.45 + fall * -0.7, 0], A); } P.lean = lerp(P.lean, rise * -0.06 + top * 0.14 + fall * 0.10, A); P.headPitch += A * (rise * -0.18 + fall * 0.22);
    // in the water she paddles like a puppy
    const S = this.wSwim, mv = clamp(v / 2, 0, 1); for (const k of [0, 1]) { const a = this.paddle * TAU + k * Math.PI; mix(P.arm[k], [lerp(-0.55, -1.25, mv) + lerp(0.12, 0.55, mv) * Math.sin(a), 0, lerp(1.0, 0.45, mv) + 0.14 * Math.cos(a), lerp(-0.55, -0.95, mv) - 0.45 * mv * Math.cos(a), 0], S); } P.lean = lerp(P.lean, 0.10 + 0.10 * mv, S); P.headPitch -= S * (0.12 + 0.35 * mv); P.roll += S * 0.05 * Math.sin(this.paddle * TAU);
    // stuck: arms up out of the way, and with every tap she reaches, presses down and heaves
    const U = this.up, push = this.pushS, wild = b.spit ? 1 : 0; for (const k of [0, 1]) { const w = Math.sin(t * 3.3 + k * 2.4), f = Math.sin(t * 13 + k * 2.6); mix(P.arm[k], tilt > 0.05 ? [-2.95, 0, 0.30, -0.05, 0] : wild ? [-2.5 + 0.8 * f, 0, 0.55 + 0.35 * Math.cos(t * 13 + k), -0.4, 0] : [-2.74 + 0.16 * w + push * 0.75, 0, 0.62 + 0.10 * w + push * 0.45, -0.28 - 0.25 * push, -0.30 + 0.22 * Math.sin(t * 4.1 + k * 1.7)], U); }
    const M = this.wMud; P.twist += M * (0.14 * Math.sin(t * 1.9) + push * 0.30 * Math.sin(t * 11)); P.roll += M * (0.045 * Math.sin(t * 1.5) + push * 0.09 * Math.sin(t * 11 + 1)); P.lean = lerp(P.lean, 0.04 + 0.12 * push, M); P.headPitch -= M * (0.06 + 0.26 * this.deep) - M * push * 0.16; P.headYaw += M * (1 - push) * 0.28 * Math.sin(t * 0.8);
    if (b.perch) { for (const k of [0, 1]) mix(P.arm[k], [-1.05, 0, 0.62, -1.35, 0], 1); P.lean = 0.10; }

    // ---- springs ----
    const n = Math.max(1, Math.ceil(dt / 0.01)), h = dt / n, tr = P.twist, out = clamp(-b.vy * 0.17, -0.25, 1.75) + (v > 0.5 ? 0.05 * beat * go : 0), backw = clamp(v * 0.13 + acc * 0.035, -0.8, 0.9);
    for (let i = 0; i < n; i++) { spring(this.stretchS, 0, 190, 15, h); this.stretchS[0] = clamp(this.stretchS[0], -0.2, 0.2); spring(this.crouchS, 0, 165, 15, h); this.crouchS[0] = clamp(this.crouchS[0], -0.015, 0.2); spring(this.nod, clamp(b.vy * -0.02, -0.2, 0.2), 120, 11, h); this.tails.forEach((s, k) => { const side = k ? -1 : 1; spring(s[0], clamp(backw + side * this.turn * 0.07, -1.1, 1.3), 95, 8, h); spring(s[1], 0.20 + out + side * clamp(-this.turn * 0.06, -0.4, 0.5), 80, 7, h); s[1][0] = clamp(s[1][0], -0.12, 2.0); }); }
    const cr = P.crouch + this.crouchS[0] * this.wLand; P.lean += this.crouchS[0] * 1.5 * this.wLand; for (const k of [0, 1]) P.arm[k][2] += this.crouchS[0] * 2.2 * this.wLand;

    // ---- where she looks: head first, and the eyes the rest of the way ----
    let ty = 0, tp = 0, on = 0; if (b.gaze && !this.act && !this.shakeT) { const dx = b.gaze.x - b.x, dz = b.gaze.z - b.z, d = Math.hypot(dx, dz), a = turnTo(Math.atan2(dx, dz) - b.yaw); if (Math.abs(a) < 2.0) { on = 1; ty = a; tp = Math.atan2(b.gaze.y - (b.y + 1.28), Math.max(0.4, d)); } }
    this.gaze[2] = ease(this.gaze[2], on, 4); this.gaze[0] = ease(this.gaze[0], clamp(ty, -1.05, 1.05), 5); this.gaze[1] = ease(this.gaze[1], clamp(tp, -0.55, 0.6), 5); P.headYaw += this.gaze[0] * this.gaze[2] * 0.85 * (1 - 0.5 * run); P.headPitch -= this.gaze[1] * this.gaze[2] * 0.8;
    if ((this.saccade -= dt) < 0) { this.saccade = 0.8 + this.rnd() * 2.4; const a = this.rnd() < 0.4 ? 0 : 1; this.eyeAt = [a * (this.rnd() * 1.4 - 0.7), a * (this.rnd() * 0.8 - 0.4)]; }
    const ex = P.eyeX ?? (on ? clamp((ty - this.gaze[0] * 0.85) * 2.2, -1, 1) : this.eyeAt[0]), ey = P.eyeY ?? (on ? clamp((tp - this.gaze[1] * 0.8) * 2.2, -1, 1) : this.eyeAt[1]); this.eyes[0] = ease(this.eyes[0], ex, 18); this.eyes[1] = ease(this.eyes[1], ey, 18); this.face = P.face;

    // ---- the whole of her ----
    const st = this.stretchS[0], sy = 1 + st, sx = 1 - st * 0.45, prone = tilt + S * 0.34 * mv + (wild && !tilt ? Math.sin(t * 9) * 0.3 : 0) + (tilt ? Math.sin(t * 9) * 0.05 : 0), back = Math.sin(prone) * 0.9, bob = go * -lerp(-0.012, 0.044, run) * beat, off = this.wLand * (bob - cr + P.tip);
    place(this.root, null, b.x - Math.sin(b.yaw) * back + Math.cos(b.yaw) * P.sway, b.y + off + 0.9 * (1 - Math.cos(prone)), b.z - Math.cos(b.yaw) * back - Math.sin(b.yaw) * P.sway, prone, b.yaw, P.roll * 0.6, _s.set(sx, sy, sx));
    const Q = this.pivots, set = (name, rx, ry, rz) => { const i = PART[name], d = PARTS[i]; place(Q[i], d.parent < 0 ? this.root : Q[d.parent], ...d.pivot, rx, ry, rz); };
    set('torso', P.lean, P.twist, P.roll * 0.5);
    set('head', P.headPitch - P.lean * 0.75 - prone * 0.55 + this.nod[0] * A + 0.018 * beat * go - 0.012 * breathe, P.headYaw - P.twist * 0.85, P.headRoll - P.roll * 0.7);
    for (const k of [0, 1]) { const s = k ? -1 : 1, a = P.arm[k], T = this.tails[k]; set(k ? 'armR' : 'armL', a[0], a[1], s * a[2]); set(k ? 'foreR' : 'foreL', a[3], 0, s * a[4]); set(k ? 'tailR' : 'tail', T[0][0], 0, s * T[1][0]); }

    // ---- legs: one way for each place she can be in, blended ----
    const W = this.wLand + A + S + M + 1e-4;
    for (const k of [0, 1]) {
      const s = k ? -1 : 1, name = k ? 'R' : 'L', q = (p + (k ? 0.5 : 0)) % 1, L = [0, 0, 0, 0], add = (w, a, b1, c, d) => { L[0] += a * w; L[1] += b1 * w; L[2] += c * w; L[3] += d * w; };
      { const f = this.foot(q, duty, H, run), free = P.free && P.free[0] === k ? P.free : null, z = f[0] * go + (1 - go) * (k ? -0.012 : 0.018) + (free ? free[1] : 0), y = f[1] * go + (free ? free[2] : 0) + P.tip, pit = f[2] * go + P.tip * 7 + (free ? 0.25 : 0), [th, kn] = bend(z, HIP + off - SOLE - y); add(this.wLand / W, th, kn, pit - th - kn - prone, -P.sway * 1.8 * s + s * 0.03 * (1 - go)); }
      { const o = this.took, r2 = 1 - o, a = k ? 1 : 0, th = rise * (o * 0.30 + r2 * (a ? -0.75 : 0.25)) + top * (a ? -1.15 : -0.85) + fall * (a ? -0.45 : -0.22), kn = rise * (o * 0.08 + r2 * (a ? 1.15 : 0.45)) + top * (a ? 1.65 : 1.40) + fall * (a ? 0.60 : 0.42), ft = rise * 0.75 + top * 0.25 - fall * 0.25, fl = tilt > 0.05 || wild ? 1 : 0, w = Math.sin(t * 12 + k * Math.PI); add(A / W, lerp(th, 0.12 + 0.28 * w, fl), lerp(kn, 0.35 + 0.25 * w, fl), lerp(ft, 0.6, fl), s * 0.07); }
      { const w = Math.sin(this.paddle * TAU * 1.5 + k * Math.PI); add(S / W, lerp(-0.25, 0.22, mv) + 0.34 * w, 0.45 - 0.28 * w, 0.55, s * 0.06); }
      { const w = Math.sin(t * 2.6 + k * Math.PI); add(M / W, -0.12 + (0.22 + 0.25 * push) * w, 0.38 + 0.26 * w, 0.35, s * 0.05); }
      set('leg' + name, L[0], 0, L[3]); set('shin' + name, L[1], 0, 0); set('foot' + name, L[2], 0, 0);
    }
    set('hair', 0, 0, 0); PARTS.forEach((d, i) => { this.mats[i].copy(Q[i]).multiply(_m.makeTranslation(...d.at)); });
  }
}
export const Pose = PAINTED ? DollPose : BlockPose;
