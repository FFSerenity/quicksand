// Plays the game by script, without a picture, and checks that the rules hold. Run: npm test
// Each section is its own job and they all run at once; `node test/play.mjs 4` runs only section 4, `node test/play.mjs honey` only the honey.
import { spawn } from 'child_process';
import { availableParallelism } from 'os';
import { Sim, seeded } from '../src/sim.js';
import { BODY_H } from '../src/config.js';
import { HONEY, SAND, PITS, POOL, HOUSE, MIDDLE, PLAY_R, SPAWN, pitAt, poolInside, groundHeight } from '../src/world.js';
import { PART, SHOULDER } from '../src/body.js';

let bad = 0; const ok = (c, m) => { console.log((c ? '  ok   ' : '  FAIL ') + m); if (!c) bad++; };
const f = (v, n = 2) => v.toFixed(n);

class Bot {
  constructor(o = {}) { this.s = new Sim(o.seed || 7); this.dt = o.dt || 1 / 60; this.seen = {}; if (o.at) Object.assign(this.s.p, o.at); }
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
const onLand = s => s.p.grounded && !pitAt(s.p.x, s.p.z) && poolInside(s.p.x, s.p.z) < 0;
// put her into a pool, d deep, dx and dz from its middle
const sunk = (pit, d, dx = 0, dz = 0) => ({ x: pit.x + dx, z: pit.z + dz, y: pit.level(pit.x + dx, pit.z + dz) - d, grounded: false });

const JOBS = {};
JOBS['1'] = () => {
console.log('1. Standing about');
{ const b = new Bot(); b.run(3); ok(onLand(b.s) && b.s.p.y === 0, 'she stands on the grass'); ok(b.s.coat.coverage() === 0, 'and she is clean'); }
};

for (const pit of PITS) {
const K = pit.kind, both = K === 'honey' ? 'honeyed' : 'sandy', cov = (c, f) => c.coverage(f, K);
JOBS['2.' + K] = () => {
console.log(`2. Walking into the ${K} and standing still`);
  const b = new Bot(); const tIn = b.run(9, { go: [pit.x, pit.z], until: s => pit.inside(s.p.x, s.p.z) > 1 && s.p.goo > 0.1 }); ok(tIn !== null && b.s.p.kind === K, `she reaches it (${f(tIn ?? -1)} s)`);
  const marks = []; let prev = b.s.p.goo, back = false;
  for (const d of [0.3, 0.6, 0.9, 1.2, 1.5, BODY_H]) marks.push(b.run(30, { until: s => { if (s.p.goo < prev - 0.002) back = true; prev = s.p.goo; return s.p.goo > d; } }));
  const all = marks.reduce((x, y) => x + (y ?? NaN), 0);
  ok(marks.every(m => m !== null), 'she sinks bit by bit: ' + marks.map(m => f(m ?? -1, 1)).join(' + ') + ` = ${f(all, 1)} s to go right under`);
  ok(all > 7 && all < 20, 'which is slow, but not boring'); ok(!back, 'and she never drifts up by herself');
};

JOBS['3.' + K] = () => {
console.log(`3. The ${K} line on her body`);
  const b = new Bot(); b.run(9, { go: [pit.x, pit.z], until: s => pit.inside(s.p.x, s.p.z) > 1.4 }); b.run(30, { until: s => s.p.goo > SHOULDER - 0.28 });
  const c = b.s.coat, w = c.world, surf = k => b.s.gooAt[K](w[k * 3], w[k * 3 + 2]);
  ok(cov(c, k => w[k * 3 + 1] < surf(k) - 0.06) > 0.99, `everything below the surface is ${both}`);
  ok(cov(c, k => w[k * 3 + 1] > surf(k) + 0.14) < 0.01, 'everything above it is clean');
  ok(c.coverage(null, K === 'honey' ? 'sand' : 'honey') === 0, 'and there is nothing of the other pool on her');
  const legs = k => c.part[k] === PART.legL || c.part[k] === PART.legR, arms = k => c.part[k] === PART.armL || c.part[k] === PART.armR;
  ok(cov(c, legs) > 0.95 && cov(c, k => c.part[k] === PART.head) === 0, `legs ${f(cov(c, legs) * 100, 0)}%, head 0%`);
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
  const a = i / 14 * 6.28, r = (i % 4) * 1.15, b = new Bot({ at: sunk(pit, 1.6, Math.sin(a) * r, Math.cos(a) * r) });
  const t = b.run(20, { until: s => b.count('burp') && onLand(s) }); slow = Math.max(slow, t ?? 99); b.run(0.5); if (!onLand(b.s)) into++;
  if (i === 0) { ok(cov(b.s.coat) > 0.97, `she comes out ${both} all over (${f(cov(b.s.coat) * 100, 0)}%)`); ok(b.count('bubble') > 3, `with ${b.count('bubble')} bubbles first`); }
}
ok(slow < 12, `14 starting places: spat out on the bank after ${f(slow, 1)} s at the slowest`); ok(into === 0, 'and never into the other pool or the water');
};
}

for (const pit of PITS) JOBS['7.' + pit.kind] = () => {
console.log(`7. ${pit.kind} stays on until it is washed off`);
  const K = pit.kind, b = new Bot({ at: sunk(pit, 1.75) }), c = b.s.coat; b.run(20, { until: s => b.count('burp') && onLand(s) });
  const c0 = c.coverage(null, K); b.run(30); ok(Math.abs(c.coverage(null, K) - c0) < 0.02, `30 s on the grass: still on ${f(c.coverage(null, K) * 100, 0)}% of her`);
  if (K === 'sand') { let wet = 0; for (const w of c.wet) wet += w; ok(wet / c.n < 0.01, 'and the sand has dried'); ok(b.count('drip') === 0, 'sand does not drip'); }
  else { ok(b.count('drip') > 15, `honey drips off her: ${b.count('drip')} drops`); const n = b.count('drip'); b.run(20); ok(b.count('drip') - n < 6, `and stops when only a film is left (${b.count('drip') - n} more in the next 20 s)`); let m = 0; c.honey.forEach(v => m = Math.max(m, v)); ok(m < 1.5, `never thicker than ${f(m)}`); }
  Object.assign(b.s.p, { x: POOL.x, z: POOL.z + 3.2, y: 0.3, vx: 0, vz: 0 }); b.run(12, { go: [POOL.x, POOL.z], until: s => s.p.water > 0.9 }); ok(b.s.p.water > 0.9, 'she wades into the pool');
  let peak = 0; const look = s => { peak = Math.max(peak, Math.max(...s.murk.h)); }, head = k => [PART.head, PART.hair, PART.hairBack, PART.tail, PART.tailR].includes(c.part[k]);
  const body = b.run(20, { go: [POOL.x, POOL.z], until: s => { look(s); return c.coverage(k => !head(k)) < 0.05; } });
  ok(body !== null && body < 10, `standing there, her body is clean in ${f(body ?? -1, 1)} s`); ok(c.coverage(k => c.part[k] === PART.hair) > 0.8, 'her hair is not: it never went under');
  const n0 = b.count('stroke'), hair = b.run(30, { tap: 0.9, until: s => { look(s); return b.count('clean') > 0; } });
  ok(hair !== null && hair < 14, `bobbing up and down gets her hair clean too, ${f(hair ?? -1, 1)} s, ${b.count('stroke') - n0} jumps`);
  ok(peak > 0.45, `the water goes cloudy (${f(peak)})`); ok(K === 'honey' ? b.s.murkHoney > 0.8 : b.s.murkHoney < 0.2, `in the colour of ${K}`); b.run(45); ok(Math.max(...b.s.murk.h) < 0.05, 'and clears again within 45 s');
  const t = b.run(20, { go: [POOL.x + 0.5, POOL.z + 6], until: onLand }); ok(t !== null, `she can walk out of the pool without jumping (${f(t ?? -1, 1)} s)`);
};
JOBS['7.both'] = () => {
console.log('7. Honey first, then sand; sand first, then honey');
  const avg = a => a.reduce((x, y) => x + y, 0) / a.length;
  { const b = new Bot({ at: sunk(HONEY, 1.75) }), c = b.s.coat; b.run(20, { until: s => b.count('burp') && onLand(s) }); b.run(6); const h0 = avg(c.honey); Object.assign(b.s.p, sunk(SAND, 1.75), { vx: 0, vz: 0, vy: 0, spit: false }); b.run(20, { until: s => b.count('burp') > 1 && onLand(s) }); ok(c.coverage(null, 'sand') > 0.97 && avg(c.honey) < h0, `sand covers the honey, and soaks some of it up (${f(h0)} -> ${f(avg(c.honey))})`); const thick = avg(c.sand); const q = new Bot({ at: sunk(SAND, 1.75) }); q.run(20, { until: s => q.count('burp') && onLand(s) }); ok(thick > avg(q.s.coat.sand) + 0.02, `and sticks thicker than on dry skin (${f(thick)} against ${f(avg(q.s.coat.sand))})`); }
  { const b = new Bot({ at: sunk(SAND, 1.75) }), c = b.s.coat; b.run(20, { until: s => b.count('burp') && onLand(s) }); Object.assign(b.s.p, sunk(HONEY, 1.75), { vx: 0, vz: 0, vy: 0, spit: false }); b.run(20, { until: s => b.count('burp') > 1 && onLand(s) }); ok(c.coverage(null, 'honey') > 0.97 && c.coverage(null, 'sand') > 0.9, 'honey goes over the sand, and the grains stay in it'); }
  { const b = new Bot({ at: { x: SPAWN.x + 0.2, z: SPAWN.z } }); b.run(0.5); Object.assign(b.s.p, { x: POOL.x, z: POOL.z + 4.6, y: 0 }); b.run(3, { go: [POOL.x, POOL.z], until: s => poolInside(s.p.x, s.p.z) > -0.9 }); let top = 0; b.run(2.5, { go: [POOL.x, POOL.z], tap: 9, until: s => { top = Math.max(top, s.p.water); return false; } }); ok(b.count('splash') > 0, `a running jump into the water makes a splash and takes her ${f(top)} m down`); }
};

JOBS['8'] = () => {
console.log('8. The same at any frame rate');
  for (const pit of PITS) { const r = [1 / 120, 1 / 60, 1 / 30].map(dt => { const b = new Bot({ dt, at: sunk(pit, 0.05) }); const s = b.run(40, { until: x => x.p.goo > 1.2 }); const o = b.run(60, { tap: 0.4, until: () => b.count('pop') > 0 }); const j = new Bot({ dt }); let top = 0; j.run(1.5, { tap: 9, until: x => { top = Math.max(top, x.p.y); return false; } }); return [s, o, top]; });
  for (const [i, n] of ['sinking to the chest', 'getting out again', 'jump height'].entries()) { const v = r.map(x => x[i]); ok(Math.max(...v) - Math.min(...v) < 0.16 * Math.max(...v), `${pit.kind}, ${n}: ${v.map(x => f(x)).join(' / ')} at 120 / 60 / 30 frames a second`); } }
  { const r = [1 / 120, 1 / 60, 1 / 30].map(dt => { const b = new Bot({ dt, at: sunk(HONEY, 1.75) }); b.run(20, { until: s => b.count('burp') && onLand(s) }); b.run(8); return b.s.coat.honey.reduce((x, y) => x + y, 0) / b.s.coat.n; }); ok(Math.max(...r) - Math.min(...r) < 0.1 * Math.max(...r), `honey left on her after 8 s: ${r.map(x => f(x)).join(' / ')}`); }
};

JOBS['8.sand'] = () => {
console.log('8. Sand slides, honey levels out');
  const steepest = F => { let m = 0; for (let j = 1; j < F.n - 1; j++) for (let i = 1; i < F.n - 1; i++) { const c = j * F.n + i; if (F.mask[c] === 1) m = Math.max(m, Math.abs(F.h[c] - F.h[c + 1]) / F.dx); } return m; };
  for (const pit of PITS) { const b = new Bot({ at: { x: pit.x, z: pit.z, y: 1.3, grounded: false } }), F = b.s.goo[pit.kind]; let deep = 0; b.run(1, { until: () => { deep = Math.min(deep, Math.min(...F.h)); return false; } }); Object.assign(b.s.p, { x: SPAWN.x, z: SPAWN.z, y: 0, vy: 0 }); b.run(0.7); const s1 = steepest(F); b.run(25); const left = Math.max(...F.h.map(Math.abs)); ok(deep < -0.12, `${pit.kind}: landing in it leaves a dent (${f(deep)} m)`); if (pit.kind === 'sand') ok(s1 < 0.68, `whose sides are no steeper than sand can stand (${f(s1)})`); ok(left < 0.003, `and after 25 s it is level again (${f(left, 4)} m)`); if (F.busy > 0) b.run(F.busy + 0.1); const t0 = performance.now(); b.run(2); console.log(`       quiet pool: ${f((performance.now() - t0) / 120, 2)} ms a frame`); }
};

if (HOUSE) JOBS['10'] = () => {
console.log('10. The cannon in the steam house');
  const go = [HOUSE.hatch.x, HOUSE.hatch.z], from = { x: HOUSE.hatch.x + 2, z: HOUSE.hatch.z + 1.5 }, gun = s => s.cannon && s.cannon.phase;
  for (const q of [...PITS, POOL]) {
    const b = new Bot({ at: from }), M = HOUSE.mouth, look = Math.atan2(q.x - M.x, q.z - M.z) + 0.2, name = q.kind || 'water'; const tIn = b.run(5, { go, until: s => gun(s) === 'in' }); let t = 0, top = 0;
    while (t < 12 && !(b.count('boom') && !b.s.cannon)) { b.step({ look, jump: gun(b.s) === 'aim' && b.s.cannon.t > 1 }); top = Math.max(top, b.s.p.y); t += b.dt; } b.run(1.2);
    ok(tIn !== null && b.count('boom') === 1, `${name}: in at the hatch, out of the chimney, ${f(t, 1)} s in all, ${f(top, 1)} m up`); const p = b.s.p, deep = p.goo || p.water;
    ok((q.kind ? p.kind === q.kind : p.water > 0) && q.inside(p.x, p.z) > 2, `and she lands in the ${name}, ${f(Math.hypot(p.x - q.x, p.z - q.z))} m from its middle`); if (q.kind) ok(deep > 0.8 && deep < BODY_H - 0.1, `${f(deep)} m deep: well in, but her head is out`);
    if (q.kind) ok(b.run(30, { tap: 0.4, until: () => b.count('pop') > 0 }) !== null, 'and she can get out again');
  }
  { const b = new Bot({ at: from }); b.run(5, { go, until: s => gun(s) === 'aim' }); const t = b.run(20, { until: () => b.count('boom') > 0 }); ok(t !== null && t > 8 && t < 12, `if nobody presses anything it goes off by itself after ${f(t ?? -1, 1)} s`); b.run(5); ok(!b.s.cannon, 'and that is over, too, by itself'); }
  { const b = new Bot({ at: from }); let t = 0; while (t < 3) { b.step({ jump: true, held: true, x: 0, z: 0 }); t += b.dt; } Object.assign(b.s.p, { x: go[0], z: go[1], y: 0, vy: 0, grounded: true }); t = 0; let early = false; while (t < 2.2) { b.step({ jump: true, held: true }); if (b.count('boom') && t < 1.9) early = true; t += b.dt; } ok(!early, 'hammering on the button does not fire it before she has looked out'); }
  { let hit = 0; for (let i = 0; i < 24; i++) { const a = i / 24 * 6.283, b = new Bot({ at: { x: HOUSE.x + Math.sin(a) * 5.4, z: HOUSE.z + Math.cos(a) * 5.4 } }); if (Math.hypot(b.s.p.x - MIDDLE.x, b.s.p.z - MIDDLE.z) > PLAY_R) continue; b.run(4, { go: [HOUSE.x, HOUSE.z], until: s => !!s.cannon }); if (!b.s.cannon && HOUSE.walls.some(w => Math.hypot(b.s.p.x - w.x, b.s.p.z - w.z) < w.r)) hit++; } ok(hit === 0, 'she cannot walk into the house from any side'); }
};

// one job per game; every other child hardly ever jumps, so she gets to the bottom too
const GAMES = 8, MUST = ['drip', 'trickle', 'plunge', 'heave', 'pop', 'burp', 'splash', 'stroke', 'jump', 'land', 'step', 'wade', 'out', 'bubble', 'clean', ...(HOUSE ? ['suck', 'rumble', 'peek', 'fuse', 'boom'] : [])];
for (let g = 0; g < GAMES; g++) JOBS['9.' + (g + 1)] = () => {
  console.log(`9.${g + 1} A small child mashing everything for 5 minutes${g % 2 ? ', hardly ever jumping' : ''}`);
  let worst = 0, nan = false, outside = false, under = false, stuck = 0;
  const b = new Bot({ seed: g + 1 }), r = seeded(g * 99 + 5), p = b.s.p; let dir = 0, move = 1, hold = false, lx = p.x, lz = p.z, still = 0;
  for (let i = 0; i < 60 * 300; i++) {
    if (r() < 0.02) { const to = [HONEY, SAND, POOL, ...(HOUSE ? [HOUSE.hatch] : [])][r() * (HOUSE ? 4 : 3) | 0]; dir = r() < 0.5 ? r() * 6.28 : Math.atan2(to.x - p.x, to.z - p.z); } if (r() < 0.01) move = r() < 0.3 ? 0 : 1; if (!(g % 2) && r() < 0.004) hold = !hold;
    b.step({ x: Math.sin(dir) * move, z: Math.cos(dir) * move, jump: r() < (g % 2 ? 0.002 : 0.05), held: hold, look: dir });
    if (![p.x, p.y, p.z, p.vx, p.vy, p.vz, p.yaw, b.s.goo.honey.sample(p.x, p.z), b.s.goo.sand.sample(p.x, p.z), b.s.water.sample(p.x, p.z), b.s.coat.honey[7], b.s.murkHoney].every(Number.isFinite)) { nan = true; break; }
    if (b.s.cannon) { still = 0; continue; }
    if (Math.hypot(p.x - MIDDLE.x, p.z - MIDDLE.z) > PLAY_R + 0.3) outside = true;
    if (!p.spit && p.y < groundHeight(p.x, p.z) - 0.02) { under = true; worst = Math.min(worst, p.y - groundHeight(p.x, p.z)); }
    if (Math.hypot(p.x - lx, p.z - lz) > 0.6) { lx = p.x; lz = p.z; still = 0; } else if (++still > stuck) stuck = still;
  }
  ok(!nan && !outside && !under, `numbers sane, inside the play area, never inside the ground (${f(worst)})`);
  ok(stuck / 60 < 30, `longest time in one spot: ${f(stuck / 60, 1)} s`);
  console.log('#seen ' + JSON.stringify(b.seen));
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
