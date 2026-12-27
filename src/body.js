// The character: her parts, how they are posed, and the coat of sand, honey and water on her skin.
// The coat is a small picture wrapped round the body. Every dot of it knows where it is on her, so each frame it can ask
// "am I under the sand? the honey? the water?" -- which is why the line on her always matches how deep she really went.
import { Matrix4, Vector3, Euler, Quaternion } from 'three';
import { PAINTED } from './config.js';
import { HUES } from './world.js';

// red, green, blue of each sand colour, 0..255
export const RGB = HUES.map(h => h ? [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16)) : [224, 178, 110]);

const TEXEL = 0.04;            // one dot of the coat = 4 cm

// name, parent, pivot in the parent's space, centre of the box from the pivot, size
const BLOCKS = [
  { name: 'torso', parent: -1, pivot: [0, 0.72, 0], at: [0, 0.31, 0], size: [0.56, 0.62, 0.32] },
  { name: 'head', parent: 0, pivot: [0, 0.62, 0], at: [0, 0.23, 0], size: [0.5, 0.46, 0.46] },
  { name: 'armL', parent: 0, pivot: [0.385, 0.56, 0], at: [0, -0.25, 0], size: [0.2, 0.62, 0.24] },
  { name: 'armR', parent: 0, pivot: [-0.385, 0.56, 0], at: [0, -0.25, 0], size: [0.2, 0.62, 0.24] },
  { name: 'legL', parent: -1, pivot: [0.14, 0.72, 0], at: [0, -0.36, 0], size: [0.26, 0.72, 0.28] },
  { name: 'legR', parent: -1, pivot: [-0.14, 0.72, 0], at: [0, -0.36, 0], size: [0.26, 0.72, 0.28] },
  { name: 'hair', parent: 1, pivot: [0, 0, 0], at: [0, 0.4, -0.015], size: [0.55, 0.18, 0.53] },
  { name: 'hairBack', parent: 1, pivot: [0, 0, 0], at: [0, 0.23, -0.21], size: [0.55, 0.3, 0.14] },
  { name: 'tail', parent: 1, pivot: [0, 0.38, -0.29], at: [0, -0.17, -0.04], size: [0.17, 0.4, 0.15] },
];
// The painted look has a rounder girl with a big head. Same parts, so she moves and gets dirty in the same way.
// round: how round the box is (m); shape(p): pulls the rounded box into its final form, p is measured from the middle of the box
const bump01 = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
// Arms and legs come in pieces that overlap in round joints. An arm: sleeve down to a cuff that stands out, then the hand with a thumb.
const upper = p => { const k = 0.90 + 0.12 * bump01(0.1, -0.08, p[1]); p[0] *= k; p[2] *= k; };
const fore = p => { const y = p[1], sleeve = bump01(-0.004, 0.012, y), hand = 0.80 + 0.19 * bump01(0.0, -0.06, y), k = hand + (1.03 + 0.13 * bump01(0.14, 0.03, y) - hand) * sleeve, thumb = Math.exp(-(((y + 0.055) / 0.030) ** 2) - (p[0] / 0.045) ** 2) * (p[2] > 0 ? (p[2] / 0.083) ** 2 : 0); p[0] *= k * (1 - 0.12 * (1 - sleeve)); p[2] = p[2] * k + 0.036 * thumb; };
// a leg: trousers with a turned-up hem, a sock, and a shoe of its own
const thigh = p => { const k = 1.07 - 0.13 * bump01(0.14, -0.12, p[1]); p[0] *= k; p[2] *= k; };
const shin = p => { const y = p[1], hem = bump01(-0.052, -0.040, y), k = 0.80 + (0.98 + 0.12 * bump01(-0.004, -0.014, y) - 0.80) * hem; p[0] *= k; p[2] *= k; };
const shoe = p => { const toe = bump01(-0.03, 0.12, p[2]), k = 0.92 + 0.12 * toe; p[0] *= k; if (p[1] > 0) p[1] -= 0.042 * toe * (p[1] / 0.0675); if (p[1] < 0) p[1] = Math.max(p[1], -0.0675 + 0.012 * bump01(0.10, 0.15, p[2])); };
const pigtail = side => p => { const t = (0.27 - p[1]) / 0.54, k = 0.32 + 0.80 * bump01(0.08, 0.40, t) - 0.80 * bump01(0.5, 1, t); p[0] = p[0] * k + side * (0.10 * Math.sin(t * 2.2) - 0.05); p[2] *= k; };
const DOLL = [
  { name: 'torso', parent: -1, pivot: [0, 0.42, 0], at: [0, 0.29, 0], size: [0.5, 0.6, 0.38], round: 0.15, shape: p => { const t = (p[1] + 0.3) / 0.6, k = 1.08 - 0.40 * bump01(0.05, 1, t) + 0.10 * bump01(0.3, 0, t); p[0] *= k; p[2] *= k; } },      // a tunic, wider at the hem
  { name: 'head', parent: 0, pivot: [0, 0.55, 0], at: [0, 0.32, 0.01], size: [0.7, 0.64, 0.64], round: 0.29, shape: p => { const k = 1 - 0.10 * bump01(0, -0.32, p[1]); p[0] *= k; p[2] *= k; } },
  { name: 'armL', parent: 0, pivot: [0.2, 0.47, 0], at: [0.008, -0.085, 0], size: [0.17, 0.275, 0.17], round: 0.084, shape: upper },
  { name: 'armR', parent: 0, pivot: [-0.2, 0.47, 0], at: [-0.008, -0.085, 0], size: [0.17, 0.275, 0.17], round: 0.084, shape: upper },
  { name: 'legL', parent: -1, pivot: [0.115, 0.5, 0], at: [0, -0.115, 0], size: [0.19, 0.32, 0.2], round: 0.085, shape: thigh },
  { name: 'legR', parent: -1, pivot: [-0.115, 0.5, 0], at: [0, -0.115, 0], size: [0.19, 0.32, 0.2], round: 0.085, shape: thigh },
  // the hair is a bigger ball over the head, drawn down over the nape at the back; the opening for her face, with the line of the fringe, is
  // cut out when it is drawn (painted.js)
  { name: 'hair', parent: 1, pivot: [0, 0, 0], at: [0, 0.41, -0.035], size: [0.775, 0.70, 0.74], round: 0.31, shape: p => { const curl = bump01(-0.12, -0.34, p[1]), nape = bump01(0.10, -0.16, p[2]) * bump01(-0.02, -0.30, p[1]), lock = 0.012 * Math.sin(Math.atan2(p[0], -p[2]) * 9); p[0] *= 1 - 0.1 * curl - 0.05 * nape; p[2] *= 1 - 0.06 * curl; p[1] -= nape * (0.105 + lock); } },
  // two pigtails: you see her from behind most of the time, and there they show
  { name: 'tail', parent: 1, pivot: [0.33, 0.45, -0.10], at: [0.055, -0.2, 0], size: [0.27, 0.54, 0.25], round: 0.115, shape: pigtail(1) },
  { name: 'tailR', parent: 1, pivot: [-0.33, 0.45, -0.10], at: [-0.055, -0.2, 0], size: [0.27, 0.54, 0.25], round: 0.115, shape: pigtail(-1) },
  ...[['L', 2, 4, 0.015], ['R', 3, 5, -0.015]].flatMap(([n, arm, leg, x], i) => [
    { name: 'fore' + n, parent: arm, pivot: [x, -0.185, 0], at: [0, -0.105, 0], size: [0.165, 0.29, 0.165], round: 0.082, shape: fore },
    { name: 'shin' + n, parent: leg, pivot: [0, -0.235, 0], at: [0, -0.09, 0], size: [0.18, 0.27, 0.19], round: 0.085, shape: shin },
    { name: 'foot' + n, parent: 10 + i * 3, pivot: [0, -0.19, 0], at: [0, -0.008, 0.045], size: [0.2, 0.135, 0.3], round: 0.062, shape: shoe }]),
];
export const PARTS = PAINTED ? DOLL : BLOCKS;
export const SHOULDER = PARTS[0].pivot[1] + PARTS[2].pivot[1];
export const PART = Object.fromEntries(PARTS.map((p, i) => [p.name, i]));

// The six sides of a box, laid out the way three's BoxGeometry does it: which axis runs along u, v and outwards, and which way.
export const FACES = [
  { n: 'px', u: 2, v: 1, w: 0, du: -1, dv: -1, out: 1 }, { n: 'nx', u: 2, v: 1, w: 0, du: 1, dv: -1, out: -1 },
  { n: 'py', u: 0, v: 2, w: 1, du: 1, dv: 1, out: 1 }, { n: 'ny', u: 0, v: 2, w: 1, du: 1, dv: -1, out: -1 },
  { n: 'pz', u: 0, v: 1, w: 2, du: 1, dv: -1, out: 1 }, { n: 'nz', u: 0, v: 1, w: 2, du: -1, dv: -1, out: -1 },
];

// A point on the doll: part p, side f, a and b from 0 to 1 across that side.
export function skinAt(p, f, a, b) {
  const q = [0, 0, 0]; q[f.u] = (a - 0.5) * p.size[f.u] * f.du; q[f.v] = (b - 0.5) * p.size[f.v] * f.dv; q[f.w] = 0.5 * p.size[f.w] * f.out;
  const r = p.round, c = q.map((v, k) => { const h = p.size[k] / 2 - r; return Math.max(-h, Math.min(h, v)); }), l = Math.hypot(q[0] - c[0], q[1] - c[1], q[2] - c[2]);
  for (let k = 0; k < 3; k++) q[k] = c[k] + (q[k] - c[k]) * r / l; p.shape(q); return q;
}

// Lay every side of every part out on one small picture.
export const ATLAS = (() => {
  const W = 128, tiles = [];
  PARTS.forEach((p, pi) => FACES.forEach((f, fi) => tiles.push({
    pi, fi, nu: Math.max(3, Math.round(p.size[f.u] / TEXEL)), nv: Math.max(3, Math.round(p.size[f.v] / TEXEL)),
  })));
  let x = 0, y = 0, row = 0;
  for (const t of [...tiles].sort((a, b) => b.nv - a.nv)) {
    if (x + t.nu > W) { x = 0; y += row; row = 0; }
    t.x = x; t.y = y; x += t.nu; row = Math.max(row, t.nv);
  }
  return { w: W, h: Math.ceil((y + row) / 4) * 4, tiles };
})();

export class Coat {
  constructor(rnd) {
    this.rnd = rnd;
    const n = this.n = ATLAS.tiles.reduce((a, t) => a + t.nu * t.nv, 0);
    this.part = new Uint8Array(n); this.pos = new Float32Array(n * 3); this.slot = new Uint32Array(n);
    this.world = new Float32Array(n * 3); this.vary = new Float32Array(n); this.wave = new Float32Array(n);
    this.sand = new Float32Array(n); this.wet = new Float32Array(n); this.honey = new Float32Array(n); this.runT = 0; this.gather = 0; this.drops = [];
    // the colour of the sand on each dot: its number, how it looks right now (it changes over softly; the 4th value is 0 for plain sand), and how
    // deep the dot has been in the rainbow pool since she last came to it
    this.hue = new Uint8Array(n); this.tint = new Float32Array(n * 4); this.deep = new Float32Array(n); this.tints = new Uint8Array(ATLAS.w * ATLAS.h * 4); this.by = new Float32Array(HUES.length);
    this.pixels = new Uint8Array(ATLAS.w * ATLAS.h * 4);
    this.range = PARTS.map(() => [n, 0]);
    let k = 0;
    for (const t of ATLAS.tiles) {
      const p = PARTS[t.pi], f = FACES[t.fi];
      this.range[t.pi][0] = Math.min(this.range[t.pi][0], k);
      for (let j = 0; j < t.nv; j++) for (let i = 0; i < t.nu; i++, k++) {
        let q = [0, 0, 0];
        if (PAINTED) q = skinAt(p, f, i / (t.nu - 1), j / (t.nv - 1));
        else { q[f.u] = (i / (t.nu - 1) - 0.5) * p.size[f.u] * f.du; q[f.v] = (j / (t.nv - 1) - 0.5) * p.size[f.v] * f.dv; q[f.w] = 0.5 * p.size[f.w] * f.out; }
        this.part[k] = t.pi; this.slot[k] = ((t.y + j) * ATLAS.w + t.x + i) * 4;
        this.pos[k * 3] = q[0]; this.pos[k * 3 + 1] = q[1]; this.pos[k * 3 + 2] = q[2];
        this.vary[k] = rnd(); this.wave[k] = 0.035 * Math.sin(q[0] * 13 + t.pi * 2) + 0.03 * Math.sin(q[2] * 16 + q[0] * 5 + 1);      // so that the edges of the layers are not ruler-straight
      }
      this.range[t.pi][1] = k;
    }
  }

  // give dot k sand of colour h; quick: 1 at once, less = part of the way there
  colour(k, h, quick) { this.hue[k] = h; const t = this.tint, a = k * 4, c = RGB[h]; if (h) { if (t[a + 3] < 0.02) { t[a] = c[0]; t[a + 1] = c[1]; t[a + 2] = c[2]; } else for (let q = 0; q < 3; q++) t[a + q] += (c[q] - t[a + q]) * quick; } t[a + 3] += ((h ? 1 : 0) - t[a + 3]) * quick; }
  forget() { this.deep.fill(0); }                            // she has left: the next dip starts from the top again

  // place: { pit, gooAt(x,z), waterAt(x,z) }: what she is in, if anything. Returns how much the water took off, sand also by colour.
  update(dt, mats, place, T, stir) {
    const { n, part, pos, world, sand, wet, honey, vary } = this, pit = place.pit, inHoney = !!pit && !pit.grain, soon = 1 - Math.exp(-7 * dt), by = this.by.fill(0);
    const stick = 1 - Math.exp(-T.stickRate * dt), damp = 1 - Math.exp(-3 * dt), soak = 1 - Math.exp(-1.6 * dt), move = (1 + T.washMove * stir) * dt, wash = T.washRate * move, washH = T.washHoney * move, dry = dt / T.dryTime;
    let takenS = 0, takenH = 0, sandy = 0, sticky = 0;
    for (let k = 0; k < n; k++) {
      if (sand[k] > 0.25) sandy++; if (honey[k] > 0.15) sticky++;
      const e = mats[part[k]].elements, a = k * 3, x = pos[a], y = pos[a + 1], z = pos[a + 2];
      const wx = world[a] = e[0] * x + e[4] * y + e[8] * z + e[12];
      const wy = world[a + 1] = e[1] * x + e[5] * y + e[9] * z + e[13];
      const wz = world[a + 2] = e[2] * x + e[6] * y + e[10] * z + e[14];
      if (place.gooAt && wy < 0.4 && wy < place.gooAt(wx, wz)) {
        if (inHoney) { honey[k] += (1 - honey[k]) * stick; if (sand[k] > 0.5) sand[k] += (0.5 - sand[k]) * soak; wet[k] -= wet[k] * damp; }       // honey goes over whatever is there
        else {
          const fresh = sand[k] < 0.06; let h;
          if (pit.layers) { const d = pit.level(wx, wz) - wy; if (d > this.deep[k]) this.deep[k] = d; const at = this.deep[k] + this.wave[k]; let i = 0; while (i < pit.floors.length && at > pit.floors[i]) i++; h = pit.layers[i]; } else h = pit.hue(wx, wz);
          this.colour(k, h, fresh ? 1 : soon); sand[k] += (0.8 + 0.2 * Math.max(wet[k], Math.min(1, honey[k] * 3)) - sand[k]) * stick; if (honey[k] > 0.3) honey[k] += (0.3 - honey[k]) * soak; wet[k] += (0.28 - wet[k]) * damp;   // sand sticks best to honey or water
        }
        continue;
      }
      if (place.waterAt && wy < 0.6) {
        const over = wy - place.waterAt(wx, wz);
        if (over < 0.14) {                                   // under water, or where the little waves lap
          const w = (over < 0 ? 1 : 0.4) * (0.6 + 0.8 * vary[k]), a1 = Math.min(sand[k], wash * w), a2 = Math.min(honey[k], washH * w);
          sand[k] -= a1; takenS += a1; by[this.hue[k]] += a1; if (sand[k] < 0.04 && this.hue[k]) { this.hue[k] = 0; this.tint[k * 4 + 3] = 0; } honey[k] -= a2; takenH += a2; wet[k] = 1;
          continue;
        }
      }
      if (wet[k] > 0) wet[k] = Math.max(0, wet[k] - dry * (0.6 + 0.8 * vary[k]));
    }
    this.sandy = sandy / n; this.sticky = sticky / n;        // how much of her is sandy, and how much is honeyed, 0 to 1
    for (let h = 0; h < by.length; h++) by[h] /= n; this.took = { sand: takenS / n, honey: takenH / n, by };
    if (this.sticky > 0) this.run(dt, T, place);
    return this.took;
  }

  // Honey runs down her in fingers, gathers at the lowest edge and drips off, until only a thin film is left.
  run(dt, T, place) {
    this.runT += dt; if (this.runT < 0.05) return; const step = Math.min(0.1, this.runT) * T.honeyRun; this.runT = 0;
    const { honey, world, vary } = this; let k0 = 0;
    for (const t of ATLAS.tiles) {
      const size = t.nu * t.nv, base = k0; k0 += size;
      if (t.fi === 2 || t.fi === 3) {                          // tops and undersides have no 'down' of their own; on the round girl they thin out along with the sides
        if (PAINTED) for (let k = base; k < k0; k++) if (honey[k] > T.honeyFilm) honey[k] -= (honey[k] - T.honeyFilm) * Math.min(1, step * 1.1);
        continue;
      }
      const top = world[base * 3 + 1], low = world[(base + size - t.nu) * 3 + 1], fall = top - low; if (Math.abs(fall) < 0.08) continue;
      const down = fall > 0 ? t.nu : -t.nu, steep = Math.min(1, Math.abs(fall) / (t.nv * 0.034));
      for (let i = 0; i < t.nu; i++) {
        const lane = 0.15 + 1.7 * vary[t.pi * 97 + t.fi * 31 + (i >> 1)] ** 2;                      // some lanes run fast and make the fingers
        let k = fall > 0 ? base + (t.nv - 1) * t.nu + i : base + i;                                   // from the lowest dot upwards, so nothing runs twice in one go
        const over = honey[k] - 1.12; if (over > 0 && !(place.gooAt && world[k * 3 + 1] < 0)) { honey[k] -= over; if ((this.gather += over) > 26) { this.gather = 0; this.drops.push([world[k * 3], world[k * 3 + 1], world[k * 3 + 2]]); } }
        for (let j = 1; j < t.nv; j++) { const up = k - down, thick = honey[up] - T.honeyFilm; if (thick > 0) { const m = Math.min(thick, step * 9 * lane * steep * thick * (0.4 + thick)); honey[up] -= m; honey[k] += m; } k = up; }
      }
    }
  }

  // Specks thrown up on her by a splash: small blobs on whatever is between y0 and y1.
  speckle(count, y0, y1, kind, hues) {
    const to = kind === 'honey' ? this.honey : this.sand;
    for (let c = 0; c < count; c++) {
      let k = -1;
      for (let tries = 0; tries < 12 && k < 0; tries++) { const q = Math.floor(this.rnd() * this.n), y = this.world[q * 3 + 1]; if (y > y0 && y < y0 + (y1 - y0) * this.rnd()) k = q; }
      if (k < 0) continue;
      const r = 0.045 + 0.06 * this.rnd(), p = this.pos, a = k * 3, [s, e] = this.range[this.part[k]], h = hues ? hues[Math.floor(this.rnd() * hues.length)] : 0;
      for (let q = s; q < e; q++) {
        const d = Math.hypot(p[q * 3] - p[a], p[q * 3 + 1] - p[a + 1], p[q * 3 + 2] - p[a + 2]);
        if (d < r) { const v = 0.8 * (1 - (d / r) ** 3); if (kind !== 'honey' && v > to[q]) this.colour(q, h, 1); to[q] = Math.max(to[q], v); }
      }
    }
  }
  // Water thrown over her: wets, and rinses a little.
  douse(y1, amount) {
    for (let k = 0; k < this.n; k++) if (this.world[k * 3 + 1] < y1) { this.wet[k] = 1; this.sand[k] = Math.max(0, this.sand[k] - amount * this.vary[k]); this.honey[k] = Math.max(0, this.honey[k] - amount * 0.6 * this.vary[k]); }
  }

  // the share of the dots that are coated; filter picks which dots to look at, what is 'sand', 'honey' or both
  coverage(filter, what) { let c = 0, m = 0; for (let k = 0; k < this.n; k++) if (!filter || filter(k)) { m++; if ((what !== 'honey' && this.sand[k] > 0.25) || (what !== 'sand' && this.honey[k] > 0.15)) c++; } return m ? c / m : 0; }

  toPixels() {
    const { pixels, slot, sand, wet, honey, n, tint, tints } = this;
    for (let k = 0; k < n; k++) { const s = slot[k]; pixels[s] = sand[k] * 255; pixels[s + 1] = wet[k] * 255; pixels[s + 2] = Math.min(255, honey[k] * 170); pixels[s + 3] = 255; const a = k * 4; tints[s] = tint[a]; tints[s + 1] = tint[a + 1]; tints[s + 2] = tint[a + 2]; tints[s + 3] = tint[a + 3] * 255; }
    return pixels;
  }
}

// ---- posing ----
const _e = new Euler(), _q = new Quaternion(), _p = new Vector3(), _s = new Vector3(), _one = new Vector3(1, 1, 1), _m = new Matrix4();
export const place = (out, parent, px, py, pz, rx, ry, rz, s) => {
  _m.compose(_p.set(px, py, pz), _q.setFromEuler(_e.set(rx, ry, rz, 'YXZ')), s || _one);
  return parent ? out.multiplyMatrices(parent, _m) : out.copy(_m);
};

export class Pose {
  constructor() {
    this.pivots = PARTS.map(() => new Matrix4()); this.mats = PARTS.map(() => new Matrix4()); this.root = new Matrix4();
    this.t = 0; this.phase = 0; this.up = 0; this.swim = 0; this.air = 0; this.deep = 0; this.stretch = 0; this.stretchV = 0; this.push = 0; this.stride = 0; this.tail = 0; this.tailV = 0;
  }
  kick(v) { this.stretchV += v; }

  // b: { x, y, z, yaw, speed, vy, goo, water, grounded, spit }   goo and water: how deep she is in it
  update(dt, b) {
    this.t += dt;
    const ease = (v, to, r) => v + (to - v) * (1 - Math.exp(-r * dt)), clamp = (v, a, c) => Math.min(c, Math.max(a, v));
    const stuck = b.goo > 0.1, inWater = b.water > 0.5, t = this.t;
    this.up = ease(this.up, b.spit ? 1 : stuck ? clamp((b.goo - (PAINTED ? 0.2 : 0.45)) / (PAINTED ? 0.25 : 0.35), 0, 1) : 0, 7);
    this.swim = ease(this.swim, inWater ? 1 : 0, 8);
    this.air = ease(this.air, !b.grounded && !stuck && !inWater ? 1 : 0, 12);
    this.deep = ease(this.deep, clamp((b.goo - 1.0) / 0.4, 0, 1), 6);
    this.push = ease(this.push, 0, 6);
    this.stride = ease(this.stride, clamp(b.speed / 3.2, 0, 1), 12);
    this.phase += dt * (stuck ? 2.2 + b.speed * 3 : inWater ? 5 : b.speed * 2.9);
    // a soft spring: she stretches as she heaves up and squashes when she lands
    const sub = Math.max(1, Math.ceil(dt / 0.012)), h = dt / sub;
    for (let i = 0; i < sub; i++) {
      this.stretchV += (-this.stretch * 190 - this.stretchV * 15) * h; this.stretch = clamp(this.stretch + this.stretchV * h, -0.3, 0.25);
      this.tailV += (-(this.tail - clamp(-b.vy * 0.12 + b.speed * 0.13, -1.3, 1.6)) * 90 - this.tailV * 9) * h; this.tail += this.tailV * h;
    }
    const sy = 1 + this.stretch, sx = 1 - this.stretch * 0.45, wrig = stuck ? Math.sin(t * 9) * (0.02 + 0.09 * this.push + 0.03 * this.stride) : 0;
    const s = Math.sin(this.phase), c = Math.cos(this.phase), breathe = Math.sin(t * 2.2) * 0.012;
    const tilt = b.tilt || 0, back = Math.sin(tilt) * 0.9;      // flying: she turns about her middle, not her feet
    place(this.root, null, b.x - Math.sin(b.yaw) * back, b.y + 0.9 * (1 - Math.cos(tilt)), b.z - Math.cos(b.yaw) * back, tilt + (stuck ? 0.03 : 0.09) * this.stride + (b.spit ? Math.sin(t * 9) * (tilt ? 0.08 : 0.3) : 0), b.yaw, wrig, _s.set(sx, sy, sx));
    const P = this.pivots, set = (name, rx, ry, rz) => { const i = PART[name], d = PARTS[i]; place(P[i], d.parent < 0 ? this.root : P[d.parent], ...d.pivot, rx, ry, rz); };
    set('torso', breathe + this.swim * 0.12 * this.stride, wrig * 1.5, 0);
    set('head', -0.3 * this.deep - this.swim * 0.1 - breathe + (this.air * clamp(-b.vy * 0.03, -0.15, 0.25)), Math.sin(t * 0.7) * 0.12 * (1 - this.stride), wrig * -1.2);
    // arms: hang and swing; up and waving when she is stuck; out to the sides in the air; paddling in water
    const land = 1 - Math.max(this.up, this.swim), wave = Math.sin(t * 6.5) * 0.22 * this.up, heave = this.push * 0.55;
    for (const side of [1, -1]) {
      const sw = side * s, rx = land * (sw * 0.85 * this.stride + breathe) - this.up * (2.85 + heave * 0.5 - wave * side) - this.swim * (0.75 + c * side * 0.5);
      const rz = side * ((PAINTED ? 0.2 : 0.05) + land * this.air * 1.25 + this.up * (PAINTED ? 0.66 + 0.25 * this.push : 0.42 + 0.3 * this.push) + this.swim * (0.75 + 0.25 * s));
      set(side > 0 ? 'armL' : 'armR', rx, 0, rz);
      const kick = this.swim * s * side * 0.55 + (1 - this.swim) * (-sw * (stuck ? 0.16 : 0.85) * (stuck ? 0.4 + this.stride + this.push : this.stride)) + this.air * side * 0.35;
      set(side > 0 ? 'legL' : 'legR', kick, 0, side * 0.02);
    }
    set('hair', 0, 0, 0); set('hairBack', 0, 0, 0);
    if (PAINTED) for (const side of [1, -1]) set(side > 0 ? 'tail' : 'tailR', clamp(this.tail, -0.5, 1.4) * 0.7, 0, side * (0.22 + clamp(this.tail, -0.4, 1.5) * 0.55 + Math.sin(this.phase * 2 + side) * 0.07 * this.stride));
    else set('tail', 0.12 + clamp(this.tail, -0.5, 2.2), 0, Math.sin(this.phase) * 0.18 * this.stride);
    PARTS.forEach((d, i) => { this.mats[i].copy(P[i]).multiply(_m.makeTranslation(...d.at)); });
  }
}
