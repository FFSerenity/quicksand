// The character: her parts, how they are posed, and the coat of sand and water on her skin.
// The coat is a small picture wrapped round the body. Every dot of it knows where it is on her, so each frame it can ask
// "am I under the sand? under the water?" -- which is why the sand line on her always matches how deep she really went.
import { Matrix4, Vector3, Euler, Quaternion } from 'three';

const TEXEL = 0.04;            // one dot of the coat = 4 cm

// name, parent, pivot in the parent's space, centre of the box from the pivot, size
export const PARTS = [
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
export const PART = Object.fromEntries(PARTS.map((p, i) => [p.name, i]));

// The six sides of a box, laid out the way three's BoxGeometry does it: which axis runs along u, v and outwards, and which way.
export const FACES = [
  { n: 'px', u: 2, v: 1, w: 0, du: -1, dv: -1, out: 1 }, { n: 'nx', u: 2, v: 1, w: 0, du: 1, dv: -1, out: -1 },
  { n: 'py', u: 0, v: 2, w: 1, du: 1, dv: 1, out: 1 }, { n: 'ny', u: 0, v: 2, w: 1, du: 1, dv: -1, out: -1 },
  { n: 'pz', u: 0, v: 1, w: 2, du: 1, dv: -1, out: 1 }, { n: 'nz', u: 0, v: 1, w: 2, du: -1, dv: -1, out: -1 },
];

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
    this.world = new Float32Array(n * 3); this.vary = new Float32Array(n);
    this.sand = new Float32Array(n); this.wet = new Float32Array(n);
    this.pixels = new Uint8Array(ATLAS.w * ATLAS.h * 4);
    this.range = PARTS.map(() => [n, 0]);
    let k = 0;
    for (const t of ATLAS.tiles) {
      const p = PARTS[t.pi], f = FACES[t.fi];
      this.range[t.pi][0] = Math.min(this.range[t.pi][0], k);
      for (let j = 0; j < t.nv; j++) for (let i = 0; i < t.nu; i++, k++) {
        const q = [0, 0, 0];
        q[f.u] = (i / (t.nu - 1) - 0.5) * p.size[f.u] * f.du;
        q[f.v] = (j / (t.nv - 1) - 0.5) * p.size[f.v] * f.dv;
        q[f.w] = 0.5 * p.size[f.w] * f.out;
        this.part[k] = t.pi; this.slot[k] = ((t.y + j) * ATLAS.w + t.x + i) * 4;
        this.pos[k * 3] = q[0]; this.pos[k * 3 + 1] = q[1]; this.pos[k * 3 + 2] = q[2];
        this.vary[k] = rnd();
      }
      this.range[t.pi][1] = k;
    }
  }

  // place: { sandAt(x,z) | null, waterAt(x,z) | null }: the surface she is in, if any. Returns how much sand the water took.
  update(dt, mats, place, T, stir) {
    const { n, part, pos, world, sand, wet, vary } = this;
    const stick = 1 - Math.exp(-T.stickRate * dt), damp = 1 - Math.exp(-3 * dt), wash = T.washRate * (1 + T.washMove * stir) * dt, dry = dt / T.dryTime;
    let taken = 0, sandy = 0;
    for (let k = 0; k < n; k++) {
      if (sand[k] > 0.25) sandy++;
      const e = mats[part[k]].elements, a = k * 3, x = pos[a], y = pos[a + 1], z = pos[a + 2];
      const wx = world[a] = e[0] * x + e[4] * y + e[8] * z + e[12];
      const wy = world[a + 1] = e[1] * x + e[5] * y + e[9] * z + e[13];
      const wz = world[a + 2] = e[2] * x + e[6] * y + e[10] * z + e[14];
      if (place.sandAt && wy < 0.4 && wy < place.sandAt(wx, wz)) {
        sand[k] += (0.82 + 0.18 * wet[k] - sand[k]) * stick;
        wet[k] += (0.75 - wet[k]) * damp;
        continue;
      }
      if (place.waterAt && wy < 0.6) {
        const over = wy - place.waterAt(wx, wz);
        if (over < 0.14) {                                   // under water, or where the little waves lap
          const take = Math.min(sand[k], wash * (over < 0 ? 1 : 0.4) * (0.6 + 0.8 * vary[k]));
          sand[k] -= take; taken += take; wet[k] = 1;
          continue;
        }
      }
      if (wet[k] > 0) wet[k] = Math.max(0, wet[k] - dry * (0.6 + 0.8 * vary[k]));
    }
    this.sandy = sandy / n;                                  // how much of her is sandy, 0 to 1
    return taken / n;
  }

  // Specks thrown up on her by a splash of sand: small blobs on whatever is between y0 and y1.
  speckle(count, y0, y1) {
    for (let c = 0; c < count; c++) {
      let k = -1;
      for (let tries = 0; tries < 12 && k < 0; tries++) { const q = Math.floor(this.rnd() * this.n), y = this.world[q * 3 + 1]; if (y > y0 && y < y0 + (y1 - y0) * this.rnd()) k = q; }
      if (k < 0) continue;
      const r = 0.045 + 0.06 * this.rnd(), p = this.pos, a = k * 3, [s, e] = this.range[this.part[k]];
      for (let q = s; q < e; q++) {
        const d = Math.hypot(p[q * 3] - p[a], p[q * 3 + 1] - p[a + 1], p[q * 3 + 2] - p[a + 2]);
        if (d < r) this.sand[q] = Math.max(this.sand[q], 0.75 * (1 - (d / r) ** 3));
      }
    }
  }
  // Water thrown over her: wets, and rinses a little.
  douse(y1, amount) {
    for (let k = 0; k < this.n; k++) if (this.world[k * 3 + 1] < y1) { this.wet[k] = 1; this.sand[k] = Math.max(0, this.sand[k] - amount * this.vary[k]); }
  }

  coverage(filter) { let c = 0, m = 0; for (let k = 0; k < this.n; k++) if (!filter || filter(k)) { m++; if (this.sand[k] > 0.25) c++; } return m ? c / m : 0; }

  toPixels() {
    const { pixels, slot, sand, wet, n } = this;
    for (let k = 0; k < n; k++) { const s = slot[k]; pixels[s] = sand[k] * 255; pixels[s + 1] = wet[k] * 255; pixels[s + 3] = 255; }
    return pixels;
  }
}

// ---- posing ----
const _e = new Euler(), _q = new Quaternion(), _p = new Vector3(), _s = new Vector3(), _one = new Vector3(1, 1, 1), _m = new Matrix4();
const place = (out, parent, px, py, pz, rx, ry, rz, s) => {
  _m.compose(_p.set(px, py, pz), _q.setFromEuler(_e.set(rx, ry, rz, 'YXZ')), s || _one);
  return parent ? out.multiplyMatrices(parent, _m) : out.copy(_m);
};

export class Pose {
  constructor() {
    this.pivots = PARTS.map(() => new Matrix4()); this.mats = PARTS.map(() => new Matrix4()); this.root = new Matrix4();
    this.t = 0; this.phase = 0; this.up = 0; this.swim = 0; this.air = 0; this.deep = 0; this.stretch = 0; this.stretchV = 0; this.push = 0; this.stride = 0; this.tail = 0; this.tailV = 0;
  }
  kick(v) { this.stretchV += v; }

  // b: { x, y, z, yaw, speed, vy, sand, water, grounded, spit }
  update(dt, b) {
    this.t += dt;
    const ease = (v, to, r) => v + (to - v) * (1 - Math.exp(-r * dt)), clamp = (v, a, c) => Math.min(c, Math.max(a, v));
    const inSand = b.sand > 0.1, inWater = b.water > 0.5, t = this.t;
    this.up = ease(this.up, b.spit ? 1 : inSand ? clamp((b.sand - 0.45) / 0.35, 0, 1) : 0, 7);
    this.swim = ease(this.swim, inWater ? 1 : 0, 8);
    this.air = ease(this.air, !b.grounded && !inSand && !inWater ? 1 : 0, 12);
    this.deep = ease(this.deep, clamp((b.sand - 1.0) / 0.4, 0, 1), 6);
    this.push = ease(this.push, 0, 6);
    this.stride = ease(this.stride, clamp(b.speed / 3.2, 0, 1), 12);
    this.phase += dt * (inSand ? 2.2 + b.speed * 3 : inWater ? 5 : b.speed * 2.9);
    // a soft spring: she stretches as she heaves up and squashes when she lands
    const sub = Math.max(1, Math.ceil(dt / 0.012)), h = dt / sub;
    for (let i = 0; i < sub; i++) {
      this.stretchV += (-this.stretch * 190 - this.stretchV * 15) * h; this.stretch = clamp(this.stretch + this.stretchV * h, -0.3, 0.25);
      this.tailV += (-(this.tail - clamp(-b.vy * 0.12 + b.speed * 0.13, -1.3, 1.6)) * 90 - this.tailV * 9) * h; this.tail += this.tailV * h;
    }
    const sy = 1 + this.stretch, sx = 1 - this.stretch * 0.45, wrig = inSand ? Math.sin(t * 9) * (0.02 + 0.09 * this.push + 0.03 * this.stride) : 0;
    const s = Math.sin(this.phase), c = Math.cos(this.phase), breathe = Math.sin(t * 2.2) * 0.012;
    place(this.root, null, b.x, b.y, b.z, (inSand ? 0.03 : 0.09) * this.stride + (b.spit ? Math.sin(t * 9) * 0.3 : 0), b.yaw, wrig, _s.set(sx, sy, sx));
    const P = this.pivots, set = (name, rx, ry, rz) => { const i = PART[name], d = PARTS[i]; place(P[i], d.parent < 0 ? this.root : P[d.parent], ...d.pivot, rx, ry, rz); };
    set('torso', breathe + this.swim * 0.12 * this.stride, wrig * 1.5, 0);
    set('head', -0.3 * this.deep - this.swim * 0.1 - breathe + (this.air * clamp(-b.vy * 0.03, -0.15, 0.25)), Math.sin(t * 0.7) * 0.12 * (1 - this.stride), wrig * -1.2);
    // arms: hang and swing; up and waving when she is stuck; out to the sides in the air; paddling in water
    const land = 1 - Math.max(this.up, this.swim), wave = Math.sin(t * 6.5) * 0.22 * this.up, heave = this.push * 0.55;
    for (const side of [1, -1]) {
      const sw = side * s, rx = land * (sw * 0.85 * this.stride + breathe) - this.up * (2.85 + heave * 0.5 - wave * side) - this.swim * (0.75 + c * side * 0.5);
      const rz = side * (0.05 + land * this.air * 1.25 + this.up * (0.42 + 0.3 * this.push) + this.swim * (0.75 + 0.25 * s));
      set(side > 0 ? 'armL' : 'armR', rx, 0, rz);
      const kick = this.swim * s * side * 0.55 + (1 - this.swim) * (-sw * (inSand ? 0.16 : 0.85) * (inSand ? 0.4 + this.stride + this.push : this.stride)) + this.air * side * 0.35;
      set(side > 0 ? 'legL' : 'legR', kick, 0, side * 0.02);
    }
    set('hair', 0, 0, 0); set('hairBack', 0, 0, 0);
    set('tail', 0.12 + clamp(this.tail, -0.5, 2.2), 0, Math.sin(this.phase) * 0.18 * this.stride);
    PARTS.forEach((d, i) => { this.mats[i].copy(P[i]).multiply(_m.makeTranslation(...d.at)); });
  }
}
