// Plays the game by script, without a picture, and checks that the rules hold. Run: npm test
// Each section is its own job and they all run at once; `node test/play.mjs 4` runs only section 4.
import { spawn } from 'child_process';
import { availableParallelism } from 'os';
import { Sim, seeded } from '../src/sim.js';
import { T, SAND_Y, WATER_Y, BODY_H } from '../src/config.js';
import { PIT, POOL, MIDDLE, PLAY_R, pitInside, poolInside, groundHeight } from '../src/world.js';
import { PART } from '../src/body.js';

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
const onLand = s => s.p.grounded && pitInside(s.p.x, s.p.z) < 0 && poolInside(s.p.x, s.p.z) < 0;

const JOBS = {};
JOBS['1'] = () => {
console.log('1. Standing about');
{ const b = new Bot(); b.run(3); ok(onLand(b.s) && b.s.p.y === 0, 'she stands on the grass'); ok(b.s.coat.coverage() === 0, 'and she is clean'); }
};

JOBS['2'] = () => {
console.log('2. Walking into the quicksand and standing still');
let sinkTime;
{
  const b = new Bot(); const tIn = b.run(6, { go: [0, 0], until: s => s.p.sand > 0.1 && pitInside(s.p.x, s.p.z) > 1 }); ok(tIn !== null, `she reaches it (${f(tIn ?? -1)} s)`);
  const marks = []; let prev = b.s.p.sand, back = false;
  for (const d of [0.3, 0.6, 0.9, 1.2, 1.5, BODY_H]) marks.push(b.run(30, { until: s => { if (s.p.sand < prev - 0.002) back = true; prev = s.p.sand; return s.p.sand > d; } }));
  sinkTime = marks.reduce((a, x) => a + (x ?? NaN), 0);
  ok(marks.every(m => m !== null), 'she sinks bit by bit: ' + marks.map(m => f(m ?? -1, 1)).join(' + ') + ` = ${f(sinkTime, 1)} s to go right under`);
  ok(sinkTime > 7 && sinkTime < 20, 'which is slow, but not boring'); ok(!back, 'and she never drifts up by herself');
}
};

JOBS['3'] = () => {
console.log('3. The sand line on her body');
{
  const b = new Bot(); b.run(6, { go: [0, 0], until: s => pitInside(s.p.x, s.p.z) > 1.2 }); b.run(30, { until: s => s.p.sand > 0.8 });
  const c = b.s.coat, w = c.world, surf = k => b.s.sandAt(w[k * 3], w[k * 3 + 2]);
  ok(c.coverage(k => w[k * 3 + 1] < surf(k) - 0.06) > 0.99, 'everything below the surface is sandy');
  ok(c.coverage(k => w[k * 3 + 1] > surf(k) + 0.12) < 0.01, 'everything above it is clean');
  const legs = k => c.part[k] === PART.legL || c.part[k] === PART.legR, arms = k => c.part[k] === PART.armL || c.part[k] === PART.armR;
  ok(c.coverage(legs) > 0.95 && c.coverage(k => c.part[k] === PART.head) === 0, `legs ${f(c.coverage(legs) * 100, 0)}%, head 0%`);
  b.run(1.8); ok(c.coverage(arms) < 0.05, `in to ${f(b.s.p.sand)} m her arms are up out of the way (${f(c.coverage(arms) * 100, 0)}% sandy)`);
}
};

JOBS['4'] = () => {
console.log('4. Tapping jump to get out');
for (const [name, depth] of [['knee', 0.45], ['hip', 0.85], ['chest', 1.3], ['over her head', BODY_H + 0.05]]) for (const tap of [0.25, 0.45, 0.7]) {
  const b = new Bot(); b.run(6, { go: [0, 0], until: s => pitInside(s.p.x, s.p.z) > 1.2 }); b.run(40, { until: s => s.p.sand > depth });
  const n0 = b.count('heave'), t = b.run(60, { tap, until: () => b.count('pop') > 0 });
  ok(t !== null, `from ${name}, a tap every ${tap} s: out in ${t === null ? 'never' : f(t, 1) + ' s'}, ${b.count('heave') - n0} heaves`);
}
{ const b = new Bot(); b.run(6, { go: [0, 0], until: s => pitInside(s.p.x, s.p.z) > 1.2 }); b.run(40, { until: s => s.p.sand > 0.85 }); const t = b.run(60, { held: true, until: () => b.count('pop') > 0 }); ok(t !== null, `just holding the button works too (${f(t ?? -1, 1)} s)`); }
};

JOBS['5'] = () => {
console.log('5. Getting back to the bank');
for (let i = 0; i < 12; i++) {
  const a = i / 12 * Math.PI * 2, b = new Bot({ at: { x: 0, z: 0, y: SAND_Y - 0.9, grounded: false } }), to = [Math.sin(a) * 6.3, Math.cos(a) * 6.3];
  const t = b.run(60, { go: to, tap: 0.4, until: onLand }); if (t === null || t > 25 || i === 0) ok(t !== null && t <= 25, `heading ${f(a * 57.3, 0)} deg: on the grass in ${f(t ?? -1, 1)} s`); if (i === 11) ok(true, 'all 12 directions tried');
}
{ // no jumping: pushing at the edge alone must not carry her out once she is deep
  const b = new Bot({ at: { x: 3.2, z: 0, y: SAND_Y - 0.9, grounded: false } }); const t = b.run(8, { go: [7, 0], until: onLand }); ok(t === null, 'walking alone does not get her out from hip depth: she has to jump');
}
};

JOBS['6'] = () => {
console.log('6. Going right under without jumping');
for (let i = 0; i < 10; i++) {
  const a = i / 10 * 6.28, r = (i % 4) * 1.1, b = new Bot({ at: { x: Math.sin(a) * r, z: Math.cos(a) * r, y: SAND_Y - 1.7, grounded: false, yaw: a } });
  const t = b.run(20, { until: s => b.count('burp') && onLand(s) }); if (t === null || i === 0) ok(t !== null, `the sand spits her out on the bank after ${f(t ?? -1, 1)} s`);
  if (i === 0) { ok(b.s.coat.coverage() > 0.97, `and she is sandy all over (${f(b.s.coat.coverage() * 100, 0)}%)`); ok(b.count('bubble') > 3, `with ${b.count('bubble')} bubbles first`); }
  if (i === 9) ok(true, '10 starting places tried');
}
};

JOBS['7'] = () => {
console.log('7. Sand stays on until it is washed off');
{
  const b = new Bot({ at: { x: 0, z: 0, y: SAND_Y - 1.8, grounded: false } }); b.run(20, { until: s => b.count('burp') && onLand(s) });
  const c0 = b.s.coat.coverage(); b.run(3, { go: [4.7, 4.5] }); b.run(30); ok(Math.abs(b.s.coat.coverage() - c0) < 0.001, `30 s on the grass: still ${f(b.s.coat.coverage() * 100, 0)}% sandy`);
  let wet = 0; for (const w of b.s.coat.wet) wet += w; ok(wet / b.s.coat.n < 0.01, 'and the sand on her has dried');
  b.run(12, { go: [POOL.x, POOL.z], until: s => s.p.water > 1 }); ok(b.s.p.water > 1, 'she wades into the pool');
  const m0 = Math.max(...b.s.murk.h); let peak = 0;
  const head = k => [PART.head, PART.hair, PART.hairBack, PART.tail].includes(b.s.coat.part[k]);
  const body = b.run(20, { go: [POOL.x, POOL.z], until: s => { peak = Math.max(peak, Math.max(...s.murk.h)); return s.coat.coverage(k => !head(k)) < 0.05; } });
  ok(body !== null && body < 10, `standing there, her body is clean in ${f(body ?? -1, 1)} s`); ok(b.s.coat.coverage(k => b.s.coat.part[k] === PART.hair) > 0.8, 'her hair is not: it never went under');
  let low = 0; const hair = b.run(30, { tap: 0.9, until: s => { low = Math.max(low, s.p.water); peak = Math.max(peak, Math.max(...s.murk.h)); return s.coat.coverage() < 0.005; } });
  ok(hair !== null && hair < 12, `bobbing up and down gets her hair clean too, ${f(hair ?? -1, 1)} s, ${b.count('stroke')} jumps, down to ${f(low)} m`);
  ok(peak > 0.45, `the water goes cloudy (${f(m0)} as she wades in, ${f(peak)} at its worst)`); { const left = {}; b.s.coat.sand.forEach((v, k) => { if (v > 0.25) left[b.s.coat.part[k]] = (left[b.s.coat.part[k]] || 0) + 1; }); if (Object.keys(left).length) console.log('       still sandy, dots per part: ' + JSON.stringify(left)); } b.run(45); ok(Math.max(...b.s.murk.h) < 0.05, `and clears again (${f(Math.max(...b.s.murk.h), 3)} after 45 s)`);
  const t = b.run(20, { go: [4.6, 3.2], until: onLand }); ok(t !== null, `she can walk out of the pool without jumping (${f(t ?? -1, 1)} s)`);
}
{ const b = new Bot({ at: { x: 6.2, z: 5.0 } }); b.run(0.4, { go: [8.2, 3.2] }); b.run(3, { go: [9.3, 1.8], tap: 9, until: s => s.p.water > 0.5 }); let top = 0; b.run(1.5, { until: s => { top = Math.max(top, s.p.water); return false; } }); ok(b.count('splash') > 0, `a running jump makes a splash and takes her ${f(top)} m down`); }
};

JOBS['8'] = () => {
console.log('8. The same at any frame rate');
{
  const r = [1 / 120, 1 / 60, 1 / 30].map(dt => { const b = new Bot({ dt, at: { x: 0, z: 0, y: SAND_Y - 0.05, grounded: false } }); const s = b.run(40, { until: x => x.p.sand > 1.2 }); const o = b.run(60, { tap: 0.4, until: () => b.count('pop') > 0 }); const j = new Bot({ dt }); let top = 0; j.run(1.5, { tap: 9, until: x => { top = Math.max(top, x.p.y); return false; } }); return [s, o, top]; });
  for (const [i, n] of ['sinking to the chest', 'getting out again', 'jump height'].entries()) { const v = r.map(x => x[i]); ok(Math.max(...v) - Math.min(...v) < 0.16 * Math.max(...v), `${n}: ${v.map(x => f(x)).join(' / ')} at 120 / 60 / 30 frames a second`); }
}
};

// one job per game; every other child hardly ever jumps, so she gets to the bottom too
const GAMES = 8, MUST = ['plunge', 'heave', 'pop', 'burp', 'splash', 'stroke', 'jump', 'land', 'step', 'wade', 'out', 'bubble', 'clean'];
for (let g = 0; g < GAMES; g++) JOBS['9.' + (g + 1)] = () => {
  console.log(`9.${g + 1} A small child mashing everything for 5 minutes${g % 2 ? ', hardly ever jumping' : ''}`);
  let worst = 0, nan = false, outside = false, under = false, stuck = 0;
  const b = new Bot({ seed: g + 1 }), r = seeded(g * 99 + 5), p = b.s.p; let dir = 0, move = 1, hold = false, lx = p.x, lz = p.z, still = 0;
  for (let i = 0; i < 60 * 300; i++) {
    if (r() < 0.02) dir = r() * 6.28; if (r() < 0.01) move = r() < 0.3 ? 0 : 1; if (!(g % 2) && r() < 0.004) hold = !hold;
    b.step({ x: Math.sin(dir) * move, z: Math.cos(dir) * move, jump: r() < (g % 2 ? 0.002 : 0.05), held: hold });
    if (![p.x, p.y, p.z, p.vx, p.vy, p.vz, p.yaw, b.s.sand.sample(p.x, p.z), b.s.water.sample(p.x, p.z)].every(Number.isFinite)) { nan = true; break; }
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
  for (const k of Object.keys(JOBS)) if (k === only || k.startsWith(only + '.')) JOBS[k]();
  process.exit(bad ? 1 : 0);
} else {
  const t0 = performance.now(), names = Object.keys(JOBS), out = {}, seen = {}; let failed = 0, next = 0;
  const worker = async () => {
    while (next < names.length) {
      const k = names[next++];
      const lost = await new Promise(done => { const c = spawn(process.execPath, [process.argv[1], k]); out[k] = ''; c.stdout.on('data', d => out[k] += d); c.stderr.on('data', d => out[k] += d); c.on('close', code => done(code ? 1 : 0)); }); failed += lost;
    }
  };
  await Promise.all(Array.from({ length: Math.max(2, Math.min(8, availableParallelism() >> 1)) }, worker));
  for (const k of names) for (const line of out[k].trimEnd().split(/\r?\n/)) { if (line.startsWith('#seen ')) { const o = JSON.parse(line.slice(6)); for (const e in o) seen[e] = (seen[e] || 0) + o[e]; } else console.log(line); }
  console.log('       in all: ' + Object.entries(seen).map(([k, v]) => k + ' ' + v).join(', '));
  const missing = MUST.filter(k => !seen[k]); if (missing.length) { failed++; console.log('  FAIL never happened: ' + missing.join(', ')); } else console.log('  ok   everything that can happen did happen');
  console.log(`\n${failed ? failed + ' job(s) FAILED' : 'all good'} in ${f((performance.now() - t0) / 1000, 1)} s`); process.exit(failed ? 1 : 0);
}
