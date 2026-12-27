// The flowers she plants. Sand and honey that fly off her and land on grass come up as flowers of that colour, and they stay there.
// No drawing here: src/flowers.js draws what is in the list.
import { T } from './config.js';
import { edge, wayTo, HONEY, HOUSE, SOLIDS, sandInside, poolInside } from './world.js';

export const SUNFLOWER = 6;                     // what comes up from honey. 0 to 5: what comes up from sand, by its colour (HUES in world.js)
const SPACE = 0.3, FULL = 1.5, CELL = 1;        // no two closer than this (m); as big as they get (1 = just come up)

// Flowers need grass: not a bank, a path, a pool or somebody's doorstep.
export const grows = (x, z) => edge(x, z) < -0.1 && HONEY.inside(x, z) < -1.25 && sandInside(x, z) < -1.5 && poolInside(x, z) < -0.95 && wayTo(x, z) > 0.55 && !SOLIDS.some(s => Math.hypot(s.x - x, s.z - z) < s.r + 0.15) && !(HOUSE && Math.hypot(HOUSE.hatch.x - x, HOUSE.hatch.z - z) < HOUSE.hatch.r + 0.6);

// How a flower is written down: five letters, two for x, two for z (to 2 cm), one for its kind and size.
const ABC = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_', FROM = { x: -14, z: -24 }, STEP = 0.02, SIZES = 9, snap = (v, from) => from + Math.round((v - from) / STEP) * STEP;

export class Garden {
  constructor() { this.list = []; this.cells = new Map(); this.sown = []; this.version = 0; this.saved = 0; this.run = 0; this.since = 9; this.last = null; }
  key(x, z) { return Math.floor(x / CELL) * 1000 + Math.floor(z / CELL); }
  near(x, z, r) { const out = [], n = Math.ceil(r / CELL); for (let i = -n; i <= n; i++) for (let j = -n; j <= n; j++) for (const f of this.cells.get(this.key(x + i * CELL, z + j * CELL)) || []) if (Math.hypot(f.x - x, f.z - z) < r) out.push(f); return out; }
  put(f) { const k = this.key(f.x, f.z); (this.cells.get(k) || this.cells.set(k, []).get(k)).push(f); this.list.push(f); }
  drop(f) { const c = this.cells.get(this.key(f.x, f.z)); c.splice(c.indexOf(f), 1); this.list.splice(this.list.indexOf(f), 1); }

  // A seed for (x, z). dot: the spot on her it flies off from, go: how long until it does, fly: how long it is in the air (s). Without a dot it is simply there, and comes up after fly.
  sow(x, z, kind, { dot = -1, go = 0, fly = 0.5 } = {}) { x = snap(x, FROM.x); z = snap(z, FROM.z); if (!grows(x, z)) return false; this.sown.push({ x, z, kind, dot, go, fly }); return true; }

  // up it comes. One that is already there grows, or changes to the new colour.
  plant(x, z, kind, now) {
    let f = null, d = SPACE; for (const q of this.near(x, z, SPACE)) { const l = Math.hypot(q.x - x, q.z - z); if (l < d) { d = l; f = q; } }
    if (f && f.kind === kind) this.feed(f, 0.15, now); else if (f) { f.kind = kind; f.born = now; f.was = 0; f.fed = now; }
    else { f = { x, z, kind, size: 1, born: now, was: 0, fed: now }; this.put(f); if (this.list.length > T.flowers) this.drop(this.list[0]); }      // when the meadow is full the oldest makes room
    this.version++; return f;
  }
  feed(f, more, now) { const to = Math.min(FULL, f.size + more); if (to <= f.size) return false; f.was = f.size / to; f.size = to; f.fed = now; return true; }
  // water makes every flower round her grow
  water(x, z, r, now) { const got = this.near(x, z, r).filter(f => this.feed(f, 0.25, now)); if (got.length) this.version++; return got; }

  // emit(type, data) tells the pictures and the sound; at(dot) is where a spot on her is
  step(dt, now, emit, at) {
    this.since += dt;
    for (let i = 0; i < this.sown.length; i++) {
      const s = this.sown[i]; if (s.go > 0) { s.go -= dt; if (s.go > 0) continue; }
      if (s.dot >= 0) { const [x, y, z] = at(s.dot); emit('seed', { x, y, z, to: s, kind: s.kind, fly: s.fly }); s.dot = -1; }
      if ((s.fly -= dt) > 0) continue;
      this.sown.splice(i--, 1); const f = this.plant(s.x, s.z, s.kind, now); this.run = this.since < 1.2 ? this.run + 1 : 0; this.since = 0; this.last = { x: s.x, z: s.z, at: now }; emit('sprout', { x: s.x, y: 0, z: s.z, kind: f.kind, run: this.run });
    }
  }

  save() { this.saved = this.version; const two = v => { const n = Math.min(4095, Math.max(0, Math.round(v / STEP))); return ABC[n >> 6] + ABC[n & 63]; }; return '1' + this.list.map(f => two(f.x - FROM.x) + two(f.z - FROM.z) + ABC[f.kind * SIZES + Math.round((f.size - 1) / (FULL - 1) * (SIZES - 1))]).join(''); }
  // anything that doesn't make sense, or where nothing grows any more, is left out
  load(text) {
    if (typeof text !== 'string' || text[0] !== '1') return 0;
    for (let i = 1; i + 5 <= text.length && this.list.length < T.flowers; i += 5) {
      const n = [...text.slice(i, i + 5)].map(c => ABC.indexOf(c)); if (n.includes(-1)) continue; const x = FROM.x + (n[0] * 64 + n[1]) * STEP, z = FROM.z + (n[2] * 64 + n[3]) * STEP, kind = Math.floor(n[4] / SIZES);
      if (kind <= SUNFLOWER && grows(x, z) && !this.near(x, z, SPACE - 0.06).length) this.put({ x, z, kind, size: 1 + n[4] % SIZES / (SIZES - 1) * (FULL - 1), born: -99, was: 1, fed: -99 });
    }
    this.saved = ++this.version; return this.list.length;
  }
}
