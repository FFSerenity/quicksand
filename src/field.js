// A square grid of numbers laid over a pool: the height of the sand, the ripples on the water, how cloudy the water is.
export class Field {
  constructor(cx, cz, half, n, inside) {
    this.cx = cx; this.cz = cz; this.half = half; this.n = n; this.dx = (half * 2) / (n - 1);
    this.h = new Float32Array(n * n);
    this.v = new Float32Array(n * n);
    this.tmp = new Float32Array(n * n);
    this.mask = new Float32Array(n * n);      // 1 well inside the edge, 0 at the edge and beyond
    for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) {
      const d = inside(this.wx(i), this.wz(j));
      this.mask[j * n + i] = Math.min(1, Math.max(0, d / 0.45));
    }
  }
  wx(i) { return this.cx - this.half + i * this.dx; }
  wz(j) { return this.cz - this.half + j * this.dx; }

  sample(x, z) {
    const n = this.n, fx = (x - this.cx + this.half) / this.dx, fz = (z - this.cz + this.half) / this.dx;
    if (!(fx >= 0 && fz >= 0 && fx < n - 1 && fz < n - 1)) return 0;
    const i = fx | 0, j = fz | 0, a = fx - i, b = fz - j, k = j * n + i, h = this.h;
    return (h[k] * (1 - a) + h[k + 1] * a) * (1 - b) + (h[k + n] * (1 - a) + h[k + n + 1] * a) * b;
  }

  // call fn(index, distance) for every cell within r of a point
  near(x, z, r, fn) {
    const n = this.n, d = this.dx;
    const i0 = Math.max(0, Math.ceil((x - r - this.cx + this.half) / d)), i1 = Math.min(n - 1, Math.floor((x + r - this.cx + this.half) / d));
    const j0 = Math.max(0, Math.ceil((z - r - this.cz + this.half) / d)), j1 = Math.min(n - 1, Math.floor((z + r - this.cz + this.half) / d));
    for (let j = j0; j <= j1; j++) for (let i = i0; i <= i1; i++) {
      const q = Math.hypot(this.wx(i) - x, this.wz(j) - z);
      if (q <= r) fn(j * n + i, q);
    }
  }
  add(x, z, r, amount) {
    this.near(x, z, r, (k, q) => { const w = 1 - (q * q) / (r * r); this.h[k] += amount * w * w * this.mask[k]; });
  }

  // Thick ooze: bumps and dents slowly spread out and settle back to flat.
  ooze(dt, spread, settle) {
    const a = spread * dt / (this.dx * this.dx), steps = Math.max(1, Math.ceil(a / 0.2)), k = a / steps;
    const n = this.n;
    for (let s = 0; s < steps; s++) {
      const h = this.h, t = this.tmp;
      for (let j = 1; j < n - 1; j++) for (let i = 1; i < n - 1; i++) {
        const c = j * n + i;
        t[c] = h[c] + k * (h[c - 1] + h[c + 1] + h[c - n] + h[c + n] - 4 * h[c]);
      }
      this.h = t; this.tmp = h;
    }
    const f = Math.exp(-settle * dt), h = this.h;
    for (let c = 0; c < h.length; c++) h[c] *= this.mask[c] > 0 ? f : 0.8;   // nothing leaks out under the bank
  }

  // Water: ripples that run outwards and die away.
  ripple(dt, speed, damp) {
    const sub = Math.max(1, Math.ceil(speed * dt / (this.dx * 0.6))), d = dt / sub, c2 = (speed * speed) / (this.dx * this.dx);
    const n = this.n, h = this.h, v = this.v, f = Math.exp(-damp * d);
    for (let s = 0; s < sub; s++) {
      for (let j = 1; j < n - 1; j++) for (let i = 1; i < n - 1; i++) {
        const c = j * n + i;
        v[c] = (v[c] + d * c2 * (h[c - 1] + h[c + 1] + h[c - n] + h[c + n] - 4 * h[c])) * f;
      }
      for (let c = 0; c < h.length; c++) h[c] = Math.max(-0.35, Math.min(0.35, (h[c] + v[c] * d))) * (this.mask[c] > 0 ? 1 : 0.9);
    }
  }
}
