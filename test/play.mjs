// Plays the game by script, without a picture, and checks that the rules hold. Run: npm test
// Each section is its own job and they all run at once; `node test/play.mjs 4` runs only section 4, `node test/play.mjs honey` only the honey.
import { spawn } from 'child_process';
import { availableParallelism } from 'os';
import { Sim, seeded } from '../src/sim.js';
import { BODY_H, T } from '../src/config.js';
import { HONEY, SAND, RAINBOW, PITS, POOL, HOUSE, CAVE, AIMS, HUES, PLAIN, PURPLE, PINK, ORANGE, YELLOW, BLUE, MIDDLE, PLAY_R, SPAWN, FIELD, edge, pitAt, poolInside, groundHeight } from '../src/world.js';
import { Garden, SUNFLOWER, grows } from '../src/garden.js';
import { PART, SHOULDER, RGB } from '../src/body.js';

let bad = 0; const ok = (c, m) => { console.log((c ? '  ok   ' : '  FAIL ') + m); if (!c) bad++; };
const f = (v, n = 2) => v.toFixed(n);

class Bot {
  constructor(o = {}) { this.s = new Sim(o.seed || 7); this.dt = o.dt || 1 / 60; this.seen = {}; this.dyes = []; if (o.at) Object.assign(this.s.p, o.at); }
  step(inp = {}) { for (const e of this.s.step(this.dt, inp)) { this.seen[e.type] = (this.seen[e.type] || 0) + 1; } }
  // go: [x, z] to walk to; tap: seconds between taps; until: stop when true; returns the time it took, or null if it never happened
  run(sec, { go, tap, held, until } = {}) {
    let t = 0, next = 0; const p = this.s.p;
    while (t < sec) {
      const i = { held }; if (go) { const dx = go[0] - p.x, dz = go[1] - p.z, l = Math.hypot(dx, dz); if (l > 0.12) { i.x = dx / l; i.z = dz / l; } }
      if (tap && t >= next) { i.jump = true; next += tap; }
      this.step(i); t += this.dt; if (until && until(this.s)) return t;
    }
    return until ? null : t;
  }
  count(e) { return this.seen[e] || 0; }
}
// sunk to the bottom without a jump: spat out on the bank, or (painted look) down into the cave. This finds all the stars and comes back up, as a player would in the end.
const through = (b, sec = 20) => { let t = 0; const n = b.count('burp'); while (t < sec && b.count('burp') === n) { b.step({}); t += b.dt; if (b.s.trip && b.s.trip.phase === 'in') { if (!b.s.trip.open) for (let i = 0; i < 5; i++) b.s.take(i); Object.assign(b.s.p, { x: 0.2, z: 0.2, y: CAVE.ground(0.2, 0.2), grounded: true }); } } while (t < sec && !onLand(b.s)) { b.step({}); t += b.dt; } return onLand(b.s) ? t : null; };
const onLand = s => !s.trip && s.p.grounded && !pitAt(s.p.x, s.p.z) && poolInside(s.p.x, s.p.z) < 0;
// a place on dry ground, a few steps from a pool
const bank = pit => { for (let a = 0; a < 6.28; a += 0.1) { const x = pit.x + Math.sin(a) * (pit.r + 1.4), z = pit.z + Math.cos(a) * (pit.r + 1.4); if (!pitAt(x, z) && poolInside(x, z) < -0.5 && groundHeight(x, z) === 0 && Math.hypot(x - MIDDLE.x, z - MIDDLE.z) < PLAY_R - 1) return { x, z }; } };
// put her into a pool, d deep, dx and dz from its middle
const sunk = (pit, d, dx = 0, dz = 0) => ({ x: pit.x + dx, z: pit.z + dz, y: pit.level(pit.x + dx, pit.z + dz) - d, grounded: false });

const JOBS = {};
JOBS['1'] = () => {
console.log('1. Standing about');
{ const b = new Bot(); b.run(3); ok(onLand(b.s) && b.s.p.y === 0, 'she stands on the grass'); ok(b.s.coat.coverage() === 0, 'and she is clean'); }
};

for (const pit of PITS) {
const K = pit.kind, what = pit.grain ? 'sand' : 'honey', both = pit.grain ? 'sandy' : 'honeyed', cov = (c, f) => c.coverage(f, what);
JOBS['2.' + K] = () => {
console.log(`2. Walking into the ${K} and standing still`);
  const b = new Bot({ at: bank(pit) }); const tIn = b.run(9, { go: [pit.x, pit.z], until: s => pit.inside(s.p.x, s.p.z) > 1 && s.p.goo > 0.1 }); ok(tIn !== null && b.s.p.kind === K, `she reaches it (${f(tIn ?? -1)} s)`);
  const marks = []; let prev = b.s.p.goo, back = false;
  for (const d of [0.3, 0.6, 0.9, 1.2, 1.5, BODY_H]) marks.push(b.run(30, { until: s => { if (s.p.goo < prev - 0.002) back = true; prev = s.p.goo; return s.p.goo > d; } }));
  const all = marks.reduce((x, y) => x + (y ?? NaN), 0);
  ok(marks.every(m => m !== null), 'she sinks bit by bit: ' + marks.map(m => f(m ?? -1, 1)).join(' + ') + ` = ${f(all, 1)} s to go right under`);
  ok(all > 7 && all < 20, 'which is slow, but not boring'); ok(!back, 'and she never drifts up by herself');
};

JOBS['3.' + K] = () => {
console.log(`3. The ${K} line on her body`);
  const b = new Bot({ at: bank(pit) }); b.run(9, { go: [pit.x, pit.z], until: s => pit.inside(s.p.x, s.p.z) > 1.4 }); b.run(30, { until: s => s.p.goo > SHOULDER - 0.28 });
  const c = b.s.coat, w = c.world, surf = k => b.s.gooAt[K](w[k * 3], w[k * 3 + 2]);
  ok(cov(c, k => w[k * 3 + 1] < surf(k) - 0.06) > 0.99, `everything below the surface is ${both}`);
  ok(cov(c, k => w[k * 3 + 1] > surf(k) + 0.14) < 0.01, 'everything above it is clean');
  ok(c.coverage(null, pit.grain ? 'honey' : 'sand') === 0, 'and there is nothing of the other pool on her');
  const legs = k => [PART.legL, PART.legR, PART.shinL, PART.shinR, PART.footL, PART.footR].includes(c.part[k]) && c.world[k * 3 + 1] < surf(k) + 0.5, arms = k => [PART.armL, PART.armR, PART.foreL, PART.foreR].includes(c.part[k]);
  ok(cov(c, legs) > 0.93 && cov(c, k => c.part[k] === PART.head) === 0, `legs ${f(cov(c, legs) * 100, 0)}%, head 0%`);
  b.run(9, { until: s => s.p.goo > SHOULDER - 0.2 }); ok(cov(c, arms) < 0.06, `in to ${f(b.s.p.goo)} m her arms are up out of the way (${f(cov(c, arms) * 100, 0)}% ${both})`);
};

JOBS['4.' + K] = () => {
console.log(`4. Tapping jump to get out of the ${K}`);
for (const [name, depth] of [['knee', 0.45], ['hip', 0.85], ['chest', 1.3], ['over her head', BODY_H + 0.05]]) for (const tap of [0.25, 0.45, 0.7]) {
  const b = new Bot({ at: sunk(pit, 0.1, 0.5, 0.3) }); b.run(40, { until: s => s.p.goo > depth });
  const n0 = b.count('heave'), t = b.run(60, { tap, until: () => b.count('pop') > 0 });
  ok(t !== null, `from ${name}, a tap every ${tap} s: out in ${t === null ? 'never' : f(t, 1) + ' s'}, ${b.count('heave') - n0} heaves`);
}
{ const b = new Bot({ at: sunk(pit, 0.85) }); const t = b.run(60, { held: true, until: () => b.count('pop') > 0 }); ok(t !== null, `just holding the button works too (${f(t ?? -1, 1)} s)`); }
};

JOBS['5.' + K] = () => {
console.log(`5. Getting back to the bank from the ${K}`);
let worst = 0; for (let i = 0; i < 12; i++) {
  const a = i / 12 * Math.PI * 2, b = new Bot({ at: sunk(pit, 0.9) }), t = b.run(60, { go: [pit.x + Math.sin(a) * 5.6, pit.z + Math.cos(a) * 5.6], tap: 0.4, until: onLand }); worst = Math.max(worst, t ?? 99);
}
ok(worst < 25, `12 directions tried, on the grass in ${f(worst, 1)} s at the slowest`);
{ const b = new Bot({ at: sunk(pit, 0.9, 0, 3.0) }); const t = b.run(6, { go: [pit.x, pit.z + 8], until: onLand }); ok(t === null, 'walking alone does not get her out from hip depth: she has to jump'); }
};

JOBS['6.' + K] = () => {
console.log(`6. Going right under the ${K} without jumping`);
let slow = 0, into = 0; for (let i = 0; i < 14; i++) {
  const a = i / 14 * 6.28, r = (i % 4) * (pit.r - 1.1) / 3, b = new Bot({ at: sunk(pit, 1.6, Math.sin(a) * r, Math.cos(a) * r) });
  const t = through(b); slow = Math.max(slow, t ?? 99); b.run(0.5); if (!onLand(b.s)) into++;
  if (i === 0) { ok(cov(b.s.coat) > 0.97, `she comes out ${both} all over (${f(cov(b.s.coat) * 100, 0)}%)`); ok(b.count('bubble') > 3, `with ${b.count('bubble')} bubbles first`); }
}
ok(slow < (CAVE ? 16 : 12), `14 starting places: back on the bank after ${f(slow, 1)} s at the slowest`); ok(into === 0, 'and never into the other pool or the water');
};
}

for (const pit of PITS) JOBS['7.' + pit.kind] = () => {
console.log(`7. ${pit.kind} stays on until it is washed off`);
  const K = pit.grain ? 'sand' : 'honey', b = new Bot({ at: sunk(pit, 1.75) }), c = b.s.coat; through(b);
  const c0 = c.coverage(null, K); b.run(30); ok(Math.abs(c.coverage(null, K) - c0) < 0.02, `30 s on the grass: still on ${f(c.coverage(null, K) * 100, 0)}% of her`);
  if (K === 'sand') { let wet = 0; for (const w of c.wet) wet += w; ok(wet / c.n < 0.01, 'and the sand has dried'); ok(b.count('drip') === 0, 'sand does not drip'); }
  else { ok(b.count('drip') > 15, `honey drips off her: ${b.count('drip')} drops`); const n = b.count('drip'); b.run(20); ok(b.count('drip') - n < 6, `and stops when only a film is left (${b.count('drip') - n} more in the next 20 s)`); let m = 0; c.honey.forEach(v => m = Math.max(m, v)); ok(m < 1.5, `never thicker than ${f(m)}`); }
  Object.assign(b.s.p, { x: POOL.x, z: POOL.z + 3.2, y: 0.3, vx: 0, vz: 0 }); b.run(12, { go: [POOL.x, POOL.z], until: s => s.p.water > 0.9 }); ok(b.s.p.water > 0.9, 'she wades into the pool');
  let peak = 0; const look = s => { const m = Math.max(...s.murk.h); peak = Math.max(peak, m); if (m > 0.4 && b.dyes.length < 40) { const i = s.murk.h.indexOf(m); b.dyes.push(s.dye.map(d => d.h[i] / m * 255)); } }, head = k => [PART.head, PART.hair, PART.hairBack, PART.tail, PART.tailR].includes(c.part[k]);
  const body = b.run(20, { go: [POOL.x, POOL.z], until: s => { look(s); return c.coverage(k => !head(k)) < 0.05; } });
  ok(body !== null && body < 10, `standing there, her body is clean in ${f(body ?? -1, 1)} s`); ok(c.coverage(k => c.part[k] === PART.hair && c.pos[k * 3 + 1] > 0) > 0.8, 'her hair is not: it never went under');
  const n0 = b.count('stroke'), hair = b.run(30, { tap: 0.9, until: s => { look(s); return b.count('clean') > 0; } });
  ok(hair !== null && hair < 14, `bobbing up and down gets her hair clean too, ${f(hair ?? -1, 1)} s, ${b.count('stroke') - n0} jumps`);
  ok(peak > 0.45, `the water goes cloudy (${f(peak)})`); ok(b.dyes.length > 3, `in ${b.dyes.length} places the colour of the cloud was looked at`); { const near = b.dyes.filter(rgb => (K === 'honey' ? [[214, 156, 58]] : RGB).concat(K === 'honey' ? [] : []).some(q => Math.hypot(q[0] - rgb[0], q[1] - rgb[1], q[2] - rgb[2]) < 150)); ok(near.length === b.dyes.length, 'and it was made of what came off her'); } b.run(45); ok(Math.max(...b.s.murk.h) < 0.05, 'and clears again within 45 s');
  const t = b.run(20, { go: [POOL.x + 0.5, POOL.z + 6], until: onLand }); ok(t !== null, `she can walk out of the pool without jumping (${f(t ?? -1, 1)} s)`);
};
JOBS['7.both'] = () => {
console.log('7. Honey first, then sand; sand first, then honey');
  const avg = a => a.reduce((x, y) => x + y, 0) / a.length;
  { const b = new Bot({ at: sunk(HONEY, 1.75) }), c = b.s.coat; through(b); b.run(6); const h0 = avg(c.honey); Object.assign(b.s.p, sunk(SAND, 1.75), { vx: 0, vz: 0, vy: 0, spit: false }); through(b); ok(c.coverage(null, 'sand') > 0.97 && avg(c.honey) < h0, `sand covers the honey, and soaks some of it up (${f(h0)} -> ${f(avg(c.honey))})`); const thick = avg(c.sand); const q = new Bot({ at: sunk(SAND, 1.75) }); through(q); ok(thick > avg(q.s.coat.sand) + 0.02, `and sticks thicker than on dry skin (${f(thick)} against ${f(avg(q.s.coat.sand))})`); }
  { const b = new Bot({ at: sunk(SAND, 1.75) }), c = b.s.coat; through(b); Object.assign(b.s.p, sunk(HONEY, 1.75), { vx: 0, vz: 0, vy: 0, spit: false }); through(b); ok(c.coverage(null, 'honey') > 0.97 && c.coverage(null, 'sand') > 0.9, 'honey goes over the sand, and the grains stay in it'); }
  { const b = new Bot({ at: { x: SPAWN.x + 0.2, z: SPAWN.z } }); b.run(0.5); Object.assign(b.s.p, { x: POOL.x, z: POOL.z + 4.6, y: 0 }); b.run(3, { go: [POOL.x, POOL.z], until: s => poolInside(s.p.x, s.p.z) > -0.9 }); let top = 0; b.run(2.5, { go: [POOL.x, POOL.z], tap: 9, until: s => { top = Math.max(top, s.p.water); return false; } }); ok(b.count('splash') > 0, `a running jump into the water makes a splash and takes her ${f(top)} m down`); }
};

JOBS['8'] = () => {
console.log('8. The same at any frame rate');
  for (const pit of PITS) { const r = [1 / 120, 1 / 60, 1 / 30].map(dt => { const b = new Bot({ dt, at: sunk(pit, 0.05) }); const s = b.run(40, { until: x => x.p.goo > 1.2 }); const o = b.run(60, { tap: 0.4, until: () => b.count('pop') > 0 }); const j = new Bot({ dt }); let top = 0; j.run(1.5, { tap: 9, until: x => { top = Math.max(top, x.p.y); return false; } }); return [s, o, top]; });
  for (const [i, n] of ['sinking to the chest', 'getting out again', 'jump height'].entries()) { const v = r.map(x => x[i]); ok(Math.max(...v) - Math.min(...v) < 0.16 * Math.max(...v), `${pit.kind}, ${n}: ${v.map(x => f(x)).join(' / ')} at 120 / 60 / 30 frames a second`); } }
  { const r = [1 / 120, 1 / 60, 1 / 30].map(dt => { const b = new Bot({ dt, at: sunk(HONEY, 1.75) }); through(b); b.run(8); return b.s.coat.honey.reduce((x, y) => x + y, 0) / b.s.coat.n; }); ok(Math.max(...r) - Math.min(...r) < 0.1 * Math.max(...r), `honey left on her after 8 s: ${r.map(x => f(x)).join(' / ')}`); }
};

JOBS['8.sand'] = () => {
console.log('8. Sand slides, honey levels out');
  const steepest = F => { let m = 0; for (let j = 1; j < F.n - 1; j++) for (let i = 1; i < F.n - 1; i++) { const c = j * F.n + i; if (F.mask[c] === 1) m = Math.max(m, Math.abs(F.h[c] - F.h[c + 1]) / F.dx); } return m; };
  for (const pit of PITS) { const b = new Bot({ at: { x: pit.x, z: pit.z, y: 1.3, grounded: false } }), F = b.s.goo[pit.kind]; let deep = 0; b.run(1, { until: () => { deep = Math.min(deep, Math.min(...F.h)); return false; } }); Object.assign(b.s.p, { x: SPAWN.x, z: SPAWN.z, y: 0, vy: 0 }); b.run(0.7); const s1 = steepest(F); b.run(25); const left = Math.max(...F.h.map(Math.abs)); ok(deep < -0.12, `${pit.kind}: landing in it leaves a dent (${f(deep)} m)`); if (pit.grain) ok(s1 < 0.68, `whose sides are no steeper than sand can stand (${f(s1)})`); ok(left < 0.003, `and after 25 s it is level again (${f(left, 4)} m)`); if (F.busy > 0) b.run(F.busy + 0.1); const t0 = performance.now(); b.run(2); console.log(`       quiet pool: ${f((performance.now() - t0) / 120, 2)} ms a frame`); }
};

if (HOUSE) JOBS['10'] = () => {
console.log('10. The cannon in the steam house');
  const go = [HOUSE.hatch.x, HOUSE.hatch.z], from = { x: HOUSE.hatch.x + 2, z: HOUSE.hatch.z + 1.5 }, gun = s => s.cannon && s.cannon.phase;
  for (const q of [...PITS, POOL]) {
    const b = new Bot({ at: from }), name = q.kind || 'water'; const tIn = b.run(5, { go, until: s => gun(s) === 'in' }); let t = 0, top = 0;
    while (t < 12 && !(b.count('boom') && !b.s.cannon)) { b.step({ aim: name, jump: gun(b.s) === 'aim' && b.s.cannon.t > 1 }); top = Math.max(top, b.s.p.y); t += b.dt; } b.run(1.2);
    ok(tIn !== null && b.count('boom') === 1, `${name}: in at the hatch, out of the chimney, ${f(t, 1)} s in all, ${f(top, 1)} m up`); const p = b.s.p, deep = p.goo || p.water;
    ok((q.kind ? p.kind === q.kind : p.water > 0) && q.inside(p.x, p.z) > 2, `and she lands in the ${name}, ${f(Math.hypot(p.x - q.x, p.z - q.z))} m from its middle`); if (q.kind) ok(deep > 0.8 && deep < BODY_H - 0.1, `${f(deep)} m deep: well in, but her head is out`);
    if (q.kind) ok(b.run(30, { tap: 0.4, until: () => b.count('pop') > 0 }) !== null, 'and she can get out again');
  }
  { const b = new Bot({ at: from }); b.run(5, { go, until: s => gun(s) === 'aim' }); const seen = []; for (const pick of [-1, -1, -1, -1, 1, 1, 1, 1]) { b.step({ pick }); seen.push(b.s.cannon.target.kind || 'water'); } ok(seen.slice(3).join() === AIMS.map(q => q.kind || 'water').concat(AIMS.at(-1).kind).join(), 'left and right go from pool to pool and stop at the ends: ' + seen.join(' ')); }
  { const b = new Bot({ at: from }); b.run(5, { go, until: s => gun(s) === 'aim' }); const t = b.run(20, { until: () => b.count('boom') > 0 }); ok(t !== null && t > 8 && t < 12, `if nobody presses anything it goes off by itself after ${f(t ?? -1, 1)} s`); b.run(5); ok(!b.s.cannon, 'and that is over, too, by itself'); }
  { const b = new Bot({ at: from }); let t = 0; while (t < 3) { b.step({ jump: true, held: true, x: 0, z: 0 }); t += b.dt; } Object.assign(b.s.p, { x: go[0], z: go[1], y: 0, vy: 0, grounded: true }); t = 0; let early = false; while (t < 2.2) { b.step({ jump: true, held: true }); if (b.count('boom') && t < 1.9) early = true; t += b.dt; } ok(!early, 'hammering on the button does not fire it before she has looked out'); }
  { let hit = 0; for (let i = 0; i < 24; i++) { const a = i / 24 * 6.283, b = new Bot({ at: { x: HOUSE.x + Math.sin(a) * 5.4, z: HOUSE.z + Math.cos(a) * 5.4 } }); if (Math.hypot(b.s.p.x - MIDDLE.x, b.s.p.z - MIDDLE.z) > PLAY_R) continue; b.run(4, { go: [HOUSE.x, HOUSE.z], until: s => !!s.cannon }); if (!b.s.cannon && HOUSE.walls.some(w => Math.hypot(b.s.p.x - w.x, b.s.p.z - w.z) < w.r)) hit++; } ok(hit === 0, 'she cannot walk into the house from any side'); }
};

JOBS['11'] = () => {
console.log('11. Colours');
  const name = h => ['plain', 'purple', 'pink', 'orange', 'yellow', 'blue'][h], share = (c, h, f) => { let a = 0, b = 0; for (let k = 0; k < c.n; k++) if (c.sand[k] > 0.25 && (!f || f(k))) { b++; if (c.hue[k] === h) a++; } return b ? a / b : 0; };
  const spot = want => { for (let r = 1.4; r < 2.6; r += 0.2) for (let a = 0; a < 6.28; a += 0.1) { const x = Math.cos(a) * r, z = Math.sin(a) * r; if ([[0, 0], [0.7, 0], [-0.7, 0], [0, 0.7], [0, -0.7]].every(([i, j]) => SAND.hue(SAND.x + x + i, SAND.z + z + j) === want)) return [x, z]; } };
  for (const h of [PURPLE, PLAIN]) { const b = new Bot({ at: sunk(SAND, 0.1, ...spot(h)) }); b.run(20, { until: s => s.p.goo > 0.9 }); ok(share(b.s.coat, h) > 0.99, `the ${name(h)} half of the quicksand makes her ${name(h)}`); }
  { let at = null; for (let a = 0; a < 6.28 && !at; a += 0.02) { const x = Math.cos(a) * 2, z = Math.sin(a) * 2; if (Math.abs(SAND.side(SAND.x + x, SAND.z + z)) < 0.01) at = [x, z]; } const b = new Bot({ at: sunk(SAND, 0.1, ...at) }); b.run(20, { until: s => s.p.goo > 0.9 }); const p = share(b.s.coat, PURPLE); ok(p > 0.25 && p < 0.75, `on the line between them she is both at once (${f(p * 100, 0)}% purple)`);
    const [x, z] = spot(PLAIN); Object.assign(b.s.p, { x: SAND.x + x, z: SAND.z + z }); b.run(1.5); ok(share(b.s.coat, PLAIN, k => b.s.coat.world[k * 3 + 1] < -0.6) > 0.99, 'and what is still under turns with the sand it is in'); }
  if (!RAINBOW) return;
  const bands = c => { const m = {}; for (let k = 0; k < c.n; k++) if (c.sand[k] > 0.25 && ![PART.armL, PART.armR, PART.foreL, PART.foreR].includes(c.part[k])) { const y = Math.floor((c.world[k * 3 + 1] - c.y0) / 0.12); (m[y] ||= {})[c.hue[k]] = (m[y][c.hue[k]] || 0) + 1; } return Object.keys(m).map(Number).sort((a, b) => a - b).map(y => +Object.entries(m[y]).sort((a, b) => b[1] - a[1])[0][0]); };
  const out = (b, go) => { const t = b.run(90, { go, tap: 0.4, until: onLand }); b.run(1.5); b.s.coat.y0 = 0; return t; }, land = [RAINBOW.x + 1.7, RAINBOW.z + 5.3];
  const order = RAINBOW.layers, sorted = l => l.every((h, i) => !i || order.indexOf(h) <= order.indexOf(l[i - 1]));
  for (const [d, want] of [[0.6, 2], [1.25, 4]]) { const b = new Bot({ at: sunk(RAINBOW, 0.1) }); b.run(30, { until: s => s.p.goo > d }); out(b, land); const l = bands(b.s.coat), n = new Set(l).size; ok(sorted(l) && n >= want - 1 && n <= want + 1, `${f(d)} m deep and out again: from the feet up ${[...new Set(l)].map(name).join(', ')}`); ok(l.at(-1) === PINK, 'and always pink at the top'); }
  { const b = new Bot({ at: sunk(RAINBOW, 1.7) }), c = b.s.coat; through(b); b.run(0.6); c.y0 = 0; const l = bands(c); ok(sorted(l) && new Set(l).size === 5, 'right under: all five, in order from the feet up: ' + [...new Set(l)].map(name).join(', '));
    const before = share(c, PURPLE); Object.assign(b.s.p, sunk(RAINBOW, 0.05), { vx: 0, vz: 0, vy: 0 }); b.run(20, { until: s => s.p.goo > 0.5 }); out(b, land); const feet = k => c.world[k * 3 + 1] < 0.25; ok(share(c, PURPLE, feet) < 0.02 && share(c, PINK, feet) + share(c, ORANGE, feet) > 0.95, `a second, shallow dip paints her feet over (${[PLAIN, PURPLE, PINK, ORANGE, YELLOW, BLUE].map(h => name(h) + ' ' + f(share(c, h, feet) * 100, 0)).join(', ')})`); ok(share(c, YELLOW) + share(c, BLUE) > 0.2, 'and leaves the rest as it was');
    const n0 = b.count('print'); b.run(8, { go: [RAINBOW.x + 4.6, RAINBOW.z + 13] }); ok(b.count('print') - n0 > 5 && b.count('print') < 40, `she leaves footprints (${b.count('print') - n0})`);
    Object.assign(b.s.p, { x: POOL.x, z: POOL.z, y: -1, vx: 0, vz: 0 }); const seen = new Set(); b.run(25, { tap: 0.9, until: s => { for (let a = 0; a < 6; a++) { const q = s.cloudAt(s.p.x + Math.cos(a) * 0.6, s.p.z + Math.sin(a) * 0.6); if (q.much > 0.15) seen.add(RGB.map((r, h) => [Math.hypot(r[0] - q.rgb[0], r[1] - q.rgb[1], r[2] - q.rgb[2]), h]).sort((x, y) => x[0] - y[0])[0][1]); } return b.count('clean') > 0; } }); ok(b.count('clean') > 0 && c.hue.filter((h, k) => h && c.sand[k] > 0.25).length < c.n * 0.005, 'the water takes all of it off'); ok(seen.size >= 3, 'and is clouded by more than one colour at a time: ' + [...seen].map(name).join(', ')); }
  { let worst = 0; for (const tap of [0.25, 0.4, 0.7]) { const b = new Bot({ at: sunk(RAINBOW, 1.4) }); out(b, land); const l = bands(b.s.coat); if (!sorted(l)) worst++; if (!l.includes(BLUE)) worst++; } ok(worst === 0, 'struggling and hopping on the way out does not smudge the stripes'); }
};

if (CAVE) JOBS['12'] = () => {
console.log('12. The cave');
  const inn = s => s.trip && s.trip.phase === 'in', near = i => s => s.trip.got[i];
  for (const pit of PITS) { const b = new Bot({ at: sunk(pit, 1.7) }), t = b.run(20, { until: inn }); ok(t !== null && t < 11, `${pit.kind}: sinking to the bottom takes her down into the cave (${f(t ?? -1, 1)} s)`); ok(Math.hypot(b.s.p.x - CAVE.holes[pit.kind].x, b.s.p.z - CAVE.holes[pit.kind].z) < 0.1, 'and she lands on the heap under its hole'); }
  { const b = new Bot({ at: sunk(SAND, 1.7) }); const t = b.run(8, { tap: 0.5, until: () => b.count('pop') > 0 }); b.run(1); ok(b.count('slip') === 0, 'if she keeps jumping she stays up here'); }
  { const b = new Bot({ at: sunk(RAINBOW, 1.7) }), S = CAVE.stars, C = CAVE.caps; b.run(20, { until: inn }); const before = b.s.coat.coverage(), hues = b.s.coat.hue.slice(), log = [], t0 = b.s.time, go = (i, o, sec = 25) => { const t = b.run(sec, { ...o, until: near(i) }); log.push(t); return t !== null; };
    ok(go(0, { go: [S[0].x, S[0].z] }), `star 1, on the ground (${f(log.at(-1) ?? -1, 1)} s)`); ok(go(1, { go: [S[1].x, S[1].z] }), `star 2, among the crystals (${f(log.at(-1) ?? -1, 1)} s)`);
    b.run(6, { go: [-3.6, -4.6], until: s => Math.hypot(s.p.x + 3.6, s.p.z + 4.6) < 0.4 }); ok(go(2, { go: [C[0].x, C[0].z], tap: 0.9 }), `star 3, by bouncing on the mushroom (${f(log.at(-1) ?? -1, 1)} s, ${b.count('boing')} bounces)`);
    ok(go(3, { go: [S[3].x, S[3].z] }), `star 4, wading in the lake (${f(log.at(-1) ?? -1, 1)} s)`); ok(Math.max(...b.s.glow.h) > 0.3, 'whose water lights up where she walks');
    b.run(8, { go: [5.0, -3.3], until: s => Math.hypot(s.p.x - 5, s.p.z + 3.3) < 0.4 }); b.run(6, { go: [C[1].x, C[1].z], tap: 0.9, until: () => b.count('boing') > 1 && b.s.p.y > 2 }); ok(go(4, { go: [C[2].x, C[2].z], tap: 0.9 }, 30), `star 5, from mushroom to mushroom (${f(log.at(-1) ?? -1, 1)} s)`);
    ok(b.s.trip.open && b.count('bloom') === 1, 'with all five the lotus opens'); const t = b.run(25, { go: [0, 0], until: () => b.count('burp') > 0 }); ok(t !== null, `and lifts her back up (${f(t ?? -1, 1)} s)`); b.run(4, { until: onLand }); ok(onLand(b.s) && Math.hypot(b.s.p.x - RAINBOW.x, b.s.p.z - RAINBOW.z) < 7, `she comes out where she went in, after ${f(b.s.time - t0, 0)} s below`);
    ok(b.s.coat.coverage() > before - 0.02 && b.s.coat.hue.every((h, k) => h === hues[k] || b.s.coat.sand[k] < 0.3), 'with all her colours still on'); ok(b.s.orbit > 60, 'and the stars go with her'); }
  { const b = new Bot({ at: sunk(HONEY, 1.7) }); b.run(20, { until: inn }); const t = b.run(130, { until: s => s.trip.open }); ok(t !== null, `if she finds none of them they come to her in the end (${f(t ?? -1, 0)} s)`); }
  { let tight = 99, cam = 99; for (const s of CAVE.stars) tight = Math.min(tight, CAVE.reach(Math.atan2(s.z, s.x), s.y) - Math.hypot(s.x, s.z)); for (const k in CAVE.holes) { const h = CAVE.holes[k], yaw = Math.atan2(-h.x, -h.z); let best = 0; for (const off of [0.85, -0.85, 0]) { let d = 1; while (d < 6.4 && !CAVE.shut(h.x - Math.sin(yaw + off) * d, CAVE.ground(h.x, h.z) + 1.12 + 0.13 * d, h.z - Math.cos(yaw + off) * d)) d += 0.2; best = Math.max(best, d); } cam = Math.min(cam, best); } ok(tight > 6, `every star is well in front of the stone (${f(tight, 1)} m at the nearest)`); ok(cam > 6, `there is room for the camera wherever she lands (${f(cam, 1)} m)`); }
  { let out = 0; for (let i = 0; i < 24; i++) { const a = i / 24 * 6.283, b = new Bot({ at: sunk(SAND, 1.7) }); b.run(20, { until: inn }); b.run(9, { go: [Math.cos(a) * 30, Math.sin(a) * 30], tap: 1.1 }); if (CAVE.inside(b.s.p.x, b.s.p.z) < 0.4) out++; } ok(out === 0, 'she cannot get out through the walls'); }
};

if (PART.footL) JOBS['13'] = () => {
console.log('13. How she moves');
  const flat = { x: SPAWN.x, z: SPAWN.z + 1.5 }, sole = (s, n) => { const c = s.coat, [a, e] = c.range[PART[n]]; let k0 = a; for (let k = a; k < e; k++) if (c.world[k * 3 + 1] < c.world[k0 * 3 + 1]) k0 = k; return { k: k0, y: c.world[k0 * 3 + 1], at: k => [c.world[k * 3], c.world[k * 3 + 2]] }; };
  for (const push of [0.3, 0.6, 1]) { const b = new Bot({ at: flat }), slip = [], air = []; let deep = 0, was = null, both = 0, n = 0; for (let i = 0; i < 200; i++) { b.step({ x: Math.sin(i / 90) * push, z: Math.cos(i / 90) * push }); if (i < 40) continue; const now = ['footL', 'footR'].map(k => sole(b.s, k)), v = Math.hypot(b.s.p.vx, b.s.p.vz); now.forEach((f, k) => { deep = Math.min(deep, f.y); if (f.y < 0.012) { const q = f.at(f.k); if (was && was[k].low === f.k || was && was[k].y < 0.012) { const o = was[k].all(f.k); slip.push(Math.hypot(q[0] - o[0], q[1] - o[1]) / b.dt / v); } } }); n++; if (now.every(f => f.y > 0.03)) both++; { const w = b.s.coat.world.slice(); was = now.map(f => ({ low: f.k, y: f.y, all: k => [w[k * 3], w[k * 3 + 2]] })); } } slip.sort((x, y) => x - y); ok(slip.length > 20 && slip[slip.length >> 1] < 0.35, `at ${f(push * 100, 0)}% on the stick her feet stay where she puts them (they slip at ${f(slip[slip.length >> 1] * 100, 0)}% of her speed), both off the ground ${f(both / n * 100, 0)}% of the time`); ok(deep > -0.035, `and don't sink into it (${f(deep, 3)} m)`); }
  { const b = new Bot({ at: { x: SPAWN.x, z: SPAWN.z } }), seen = new Set(); b.run(70, { until: s => { if (s.pose.act) seen.add(s.pose.act); return false; } }); ok(seen.size >= 4, `left alone she finds things to do: ${[...seen].join(', ')}`); let still = 0; const y0 = b.s.p; ok(Math.hypot(y0.x - SPAWN.x, y0.z - SPAWN.z) < 0.01, 'without going anywhere'); b.run(0.2, { go: [y0.x + 9, y0.z] }); ok(!b.s.pose.act, 'and drops them the moment she is needed'); }
  { const b = new Bot({ at: sunk(SAND, 0.7, 0, 2.6) }); b.run(20, { go: [SAND.x, SAND.z + 7], tap: 0.4, until: onLand }); b.run(3); ok(b.count('shake') === 1 && b.count('fling') > 4, `out of the sand she shakes herself, once (${b.count('fling')} handfuls fly)`); ok(b.s.coat.coverage() > 0.2, 'and the coat stays on'); }
  { let worst = 0, where = ''; for (const [n, at] of [['sand', sunk(SAND, 0.8)], ['water', { x: POOL.x, z: POOL.z, y: -1 }], ['air', { ...flat, y: 2 }]]) { const b = new Bot({ at }); let was = null; b.run(4, { tap: 0.7, go: [at.x + 3, at.z], until: s => { const h = s.pose.mats[PART.head].elements, now = [h[12] - s.p.x, h[13] - s.p.y - s.lag, h[14] - s.p.z]; if (was) { const q = Math.hypot(now[0] - was[0], now[1] - was[1], now[2] - was[2]) / b.dt; if (q > worst) { worst = q; where = `${n} at ${f(s.time)} s, vy ${f(s.p.vy)}, goo ${f(s.p.goo)}, water ${f(s.p.water)}, crouch ${f(s.pose.crouchS[0])}, stretch ${f(s.pose.stretchS[0])}`; } } was = now; return false; } }); } ok(worst < 6, `nothing jerks: her head never moves faster than ${f(worst, 1)} m/s against her body (${where})`); }
};

// one job per game; every other child hardly ever jumps, so she gets to the bottom too
const GAMES = 8, MUST = ['drip', 'trickle', 'plunge', 'heave', 'pop', 'burp', 'splash', 'stroke', 'jump', 'land', 'step', 'wade', 'out', 'bubble', 'clean', ...(HOUSE ? ['suck', 'rumble', 'peek', 'fuse', 'boom', 'tick'] : []), ...(CAVE ? ['slip', 'arrive', 'thud', 'star', 'stir', 'boing', 'bloom', 'lift', 'back'] : []), 'print'];
for (let g = 0; g < GAMES; g++) JOBS['9.' + (g + 1)] = () => {
  console.log(`9.${g + 1} A small child mashing everything for 5 minutes${g % 2 ? ', hardly ever jumping' : ''}`);
  let worst = 0, nan = false, outside = false, under = false, stuck = 0;
  const b = new Bot({ seed: g + 1 }), r = seeded(g * 99 + 5), p = b.s.p; let dir = 0, move = 1, hold = false, lx = p.x, lz = p.z, still = 0;
  for (let i = 0; i < 60 * 300; i++) {
    if (r() < 0.02) { const to = [HONEY, SAND, POOL, ...(HOUSE ? [HOUSE.hatch] : [])][r() * (HOUSE ? 4 : 3) | 0]; dir = r() < 0.5 ? r() * 6.28 : Math.atan2(to.x - p.x, to.z - p.z); } if (r() < 0.01) move = r() < 0.3 ? 0 : 1; if (!(g % 2) && r() < 0.004) hold = !hold;
    b.step({ x: Math.sin(dir) * move, z: Math.cos(dir) * move, jump: r() < (g % 2 ? 0.002 : 0.05), held: hold, pick: r() < 0.05 ? (r() < 0.5 ? 1 : -1) : 0 });
    if (![p.x, p.y, p.z, p.vx, p.vy, p.vz, p.yaw, b.s.goo.honey.sample(p.x, p.z), b.s.goo.sand.sample(p.x, p.z), b.s.water.sample(p.x, p.z), b.s.coat.honey[7], b.s.dye[0].h[820]].every(Number.isFinite)) { nan = true; break; }
    if (b.s.cannon) { still = 0; continue; }
    if (b.s.trip) { still = 0; if (b.s.trip.phase === 'in' && (CAVE.inside(p.x, p.z) < 0.4 || p.y < CAVE.ground(p.x, p.z) - 0.03)) outside = true; continue; }
    if (edge(p.x, p.z) > 0.3) outside = true;
    if (!p.spit && p.y < groundHeight(p.x, p.z) - 0.02) { under = true; worst = Math.min(worst, p.y - groundHeight(p.x, p.z)); }
    if (Math.hypot(p.x - lx, p.z - lz) > 0.6) { lx = p.x; lz = p.z; still = 0; } else if (++still > stuck) stuck = still;
  }
  ok(!nan && !outside && !under, `numbers sane, inside the play area, never inside the ground (${f(worst)})`);
  ok(stuck / 60 < 30, `longest time in one spot: ${f(stuck / 60, 1)} s`);
  console.log('#seen ' + JSON.stringify(b.seen));
};

// The flower field, and the flowers she plants
if (FIELD) JOBS['14'] = () => {
console.log('14. Flowers');
  const grass = { x: FIELD.x, z: FIELD.z, y: 0, grounded: true, vx: 0, vy: 0, vz: 0, goo: 0, kind: null }, G = b => b.s.garden, kinds = b => new Set(G(b).list.map(q => q.kind)), dip = (at, sec) => { const b = new Bot({ at }); b.run(sec); return b; };
  { const b = new Bot(); let t = 0; for (const go of [[8.6, 8], [12.2, 6.9], [15, 5.2], [17.6, 1.9], [21.6, -0.8], [FIELD.x, FIELD.z]]) t += b.run(8, { go, until: s => Math.hypot(s.p.x - go[0], s.p.z - go[1]) < 0.4 }) || 99; ok(t < 12, `she walks from the start round the quicksand to the flower field in ${f(t, 1)} s`);
    let far = 0, out = -9; for (let i = 0; i < 16; i++) { const a = i / 16 * 6.283; Object.assign(b.s.p, grass); b.run(4, { go: [FIELD.x + Math.sin(a) * 14, FIELD.z + Math.cos(a) * 14] }); far += Math.hypot(b.s.p.x - FIELD.x, b.s.p.z - FIELD.z) / 16; out = Math.max(out, edge(b.s.p.x, b.s.p.z)); } ok(far > FIELD.r - 0.6 && out < 0.05, `and can go right to its edge (${f(far, 1)} m from the middle) but not over it`); }
  { let m = 0; for (let x = -12; x < 38; x += 0.25) for (let z = -19; z < 15; z += 0.25) if (grows(x, z)) m += 0.0625; ok(m > 550, `${f(m, 0)} square metres of grass to plant on`); }
  { const b = dip(sunk(RAINBOW, 1.75), 2.5); Object.assign(b.s.p, grass); b.run(3); const n = G(b).list.length; ok(n >= 11 && n <= 16 && kinds(b).size === 5, `a shake after the rainbow pool: ${n} flowers, in ${kinds(b).size} colours`); ok(b.count('seed') === n && b.count('sprout') === n, 'every one of them from a seed that flew off her'); b.run(4); ok(G(b).list.length === n, 'and then she is still, and nothing more comes up'); }
  { const b = dip(sunk(HONEY, 1.4), 2); Object.assign(b.s.p, grass); b.run(3); ok(kinds(b).size === 1 && kinds(b).has(SUNFLOWER), `honey makes sunflowers (${G(b).list.length})`); }
  { const b = dip(sunk(SAND, 0.9, -1.2, 1.6), 2), hue = b.s.coat.hue[b.s.coat.range[PART.footL][0]]; Object.assign(b.s.p, grass); b.run(2.4, { go: [FIELD.x + 8.6, FIELD.z] }); const n = G(b).list.length; ok(n >= 9 && kinds(b).size === 1 && kinds(b).has(hue), `running with sandy feet leaves a trail of ${n} flowers, the colour of the sand`); b.run(1.4); const m = G(b).list.length; b.run(3, { tap: 0.8 }); ok(G(b).list.length > m + 3, `and every landing from a jump a few more (${G(b).list.length - m})`); }
  { const b = new Bot({ at: grass }); b.s.soaked = true; b.run(4, { tap: 0.9 }); ok(!G(b).list.length, 'when she is clean nothing comes up'); }
  { const b = dip(sunk(RAINBOW, 1.75), 2.5); let y; for (let a = 0; a < 6.28 && !y; a += 0.2) { const x = RAINBOW.x + Math.cos(a) * (RAINBOW.r + 0.7), z = RAINBOW.z + Math.sin(a) * (RAINBOW.r + 0.7); if (!pitAt(x, z)) y = { ...grass, x, z }; } Object.assign(b.s.p, y); b.run(3); ok(G(b).list.every(q => grows(q.x, q.z)), 'and never on a bank, a path or a stone'); }
  { const b = new Bot({ at: { ...grass, x: POOL.x, z: POOL.z, y: -1.2, grounded: false } }); for (let i = 0; i < 30; i++) G(b).plant(FIELD.x + Math.cos(i * 2.4) * Math.sqrt(i) * 0.36, FIELD.z + Math.sin(i * 2.4) * Math.sqrt(i) * 0.36, i % 7, 0); b.run(2); Object.assign(b.s.p, grass); b.run(3); const big = G(b).list.filter(q => q.size > 1.2).length; ok(big >= 20 && G(b).list.length === 30 && b.count('drink') === 1, `the water she shakes off makes the flowers round her grow (${big} of 30)`); }
  { const g = new Garden(), r = seeded(5); for (let i = 0; i < 9000; i++) { const x = -12 + r() * 50, z = -19 + r() * 34; g.sow(x, z, r() * 7 | 0, { fly: 0 }); g.step(0.01, i, () => {}); } const L = g.list; let close = 9; for (const q of L) for (const o of g.near(q.x, q.z, 0.5)) if (o !== q) close = Math.min(close, Math.hypot(o.x - q.x, o.z - q.z)); ok(L.length === T.flowers && close >= 0.29, `there is room for ${L.length}; none closer than ${f(close * 100, 0)} cm; the oldest makes way`);
    const text = g.save(), h = new Garden(); h.load(text); let off = 0; h.list.forEach((q, i) => { off = Math.max(off, Math.abs(q.x - L[i].x), Math.abs(q.z - L[i].z), q.kind !== L[i].kind ? 9 : 0, Math.abs(q.size - L[i].size)); }); ok(h.list.length === L.length && off < 0.04 && h.save() === text, `all of them are there again next time (${f(text.length / 1024, 1)} KB)`);
    let sane = true; for (const junk of [null, undefined, '', '2abc', '1!!!!!', '1AAAAAAAAAA', '1' + '_'.repeat(5000), text.slice(0, 777), '{}', 7]) { const j = new Garden(); try { j.load(junk); } catch (e) { sane = false; } if (j.list.length > T.flowers || j.list.some(q => !grows(q.x, q.z) || q.kind > SUNFLOWER || !(q.size <= 1.5))) sane = false; } ok(sane, 'and a damaged note does no harm'); }
};

const only = process.argv[2];
if (only) {
  for (const k of Object.keys(JOBS)) if (k === only || k.startsWith(only + '.') || k.endsWith('.' + only)) JOBS[k]();
  process.exit(bad ? 1 : 0);
} else {
  const t0 = performance.now(), names = Object.keys(JOBS), out = {}, seen = {}; let failed = 0, next = 0;
  const worker = async () => {
    while (next < names.length) {
      const k = names[next++];
      const lost = await new Promise(done => { const c = spawn(process.execPath, [...process.execArgv, process.argv[1], k]); out[k] = ''; c.stdout.on('data', d => out[k] += d); c.stderr.on('data', d => out[k] += d); c.on('close', code => done(code ? 1 : 0)); }); failed += lost;
    }
  };
  await Promise.all(Array.from({ length: Math.max(2, Math.min(8, availableParallelism() >> 1)) }, worker));
  for (const k of names) for (const line of out[k].trimEnd().split(/\r?\n/)) { if (line.startsWith('#seen ')) { const o = JSON.parse(line.slice(6)); for (const e in o) seen[e] = (seen[e] || 0) + o[e]; } else console.log(line); }
  console.log('       in all: ' + Object.entries(seen).map(([k, v]) => k + ' ' + v).join(', '));
  const missing = MUST.filter(k => !seen[k]); if (missing.length) { failed++; console.log('  FAIL never happened: ' + missing.join(', ')); } else console.log('  ok   everything that can happen did happen');
  console.log(`\n${failed ? failed + ' job(s) FAILED' : 'all good'} in ${f((performance.now() - t0) / 1000, 1)} s`); process.exit(failed ? 1 : 0);
}
