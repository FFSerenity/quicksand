// Puts it together: touch and keys in, the game moved on, the picture and the sound out.
import { Vector3 } from 'three';
import { Sim } from './sim.js';
import { Look } from './look.js';
import { Painted } from './painted.js';
import { T, TUNABLE, PAINTED } from './config.js';
import { SPAWN, TREES, PITS, HOUSE, AIMS, CAVE, pitAt, sandInside, poolInside, groundHeight } from './world.js';
import * as snd from './audio.js';

const $ = id => document.getElementById(id), clamp = (v, a, b) => Math.min(b, Math.max(a, v)), store = { get: k => { try { return localStorage.getItem(k); } catch (e) { return null; } }, set: (k, v) => { try { localStorage.setItem(k, v); } catch (e) { /* private window */ } } };
const query = new URLSearchParams(location.search);
// a number by its name: 'walkSpeed', or 'honey.sinkDeep'
const knob = k => { const [a, b] = k.split('.'); return b ? [T[a], b] : [T, a]; }, SLIDERS = TUNABLE.flatMap(([, list]) => list.map(([k]) => k));
if (query.has('tune')) { try { const saved = JSON.parse(store.get('quicksandTune2') || '{}'); for (const k of SLIDERS) if (typeof saved[k] === 'number') { const [o, n] = knob(k); o[n] = saved[k]; } } catch (e) { /* start from the usual numbers */ } }

const sim = new Sim(); if (sim.garden) sim.garden.load(store.get('quicksandGarden'));      // the flowers she planted last time
const look = new (PAINTED ? Painted : Look)($('c'), sim);
const cam = { yaw: SPAWN.yaw, pitch: PAINTED ? 0.21 : 0.4, dist: 6.4, pos: new Vector3(), at: new Vector3(sim.p.x, 1.1, sim.p.z), near: 6.4, touched: 9 };

// ---- touch: the left side walks, the jump button jumps, anywhere else turns the view, two fingers zoom ----
const aim = { pick: 0, to: null, drag: 0, rest: 0, down: null }, aiming = () => !!sim.cannon && sim.cannon.phase === 'aim';
const stick = { id: null, x0: 0, y0: 0, x: 0, y: 0 }, turning = new Map(), keys = new Set(); let press = false, held = false, pinch = 0;
const R = () => clamp(Math.min(innerWidth, innerHeight) * 0.085, 44, 78);
const drawStick = () => { const s = $('stick'), k = $('knob'), r = R(); s.style.width = s.style.height = r * 2 + 'px'; if (stick.id === null) { s.classList.remove('on'); s.style.left = s.style.top = ''; k.style.transform = ''; return; } s.classList.add('on'); s.style.left = stick.x0 - r + 'px'; s.style.top = stick.y0 - r + 'px'; k.style.transform = `translate(${stick.x * r}px,${stick.y * r}px)`; };
const area = $('touch');
area.addEventListener('pointerdown', e => {
  snd.wake(); try { area.setPointerCapture(e.pointerId); } catch (err) { /* already gone */ }
  if (e.pointerType !== 'mouse' && stick.id === null && e.clientX < innerWidth * 0.45 && e.clientY > innerHeight * 0.25) { stick.id = e.pointerId; stick.x0 = clamp(e.clientX, R() + 6, innerWidth); stick.y0 = clamp(e.clientY, 0, innerHeight - R() - 6); stick.x = stick.y = 0; moveStick(e); }
  else { turning.set(e.pointerId, [e.clientX, e.clientY]); pinch = 0; }
  aim.down = [e.pointerId, e.clientX, e.clientY, performance.now()]; aim.drag = 0;
});
function moveStick(e) { const r = R(); let x = (e.clientX - stick.x0) / r, y = (e.clientY - stick.y0) / r; const l = Math.hypot(x, y); if (l > 1) { stick.x0 += (x - x / l) * r * 0.25; stick.y0 += (y - y / l) * r * 0.25; x /= l; y /= l; } stick.x = x; stick.y = y; drawStick(); }
area.addEventListener('pointermove', e => {
  if (e.pointerId === stick.id) return moveStick(e);
  const was = turning.get(e.pointerId); if (!was) return; const dx = e.clientX - was[0], dy = e.clientY - was[1]; turning.set(e.pointerId, [e.clientX, e.clientY]);
  if (turning.size >= 2) { const [a, b] = [...turning.values()], d = Math.hypot(a[0] - b[0], a[1] - b[1]); if (pinch) cam.dist = clamp(cam.dist * pinch / d, 3, 11); pinch = d; return; }
  if (aiming()) { aim.drag += dx; const s = Math.min(innerWidth, innerHeight) * 0.13; if (Math.abs(aim.drag) > s) { aim.pick = Math.sign(aim.drag); aim.drag = 0; } return; }      // up in the chimney a swipe goes to the next pool
  const k = 3.6 / Math.min(innerWidth, innerHeight); cam.yaw -= dx * k; cam.pitch = clamp(cam.pitch + dy * k * 0.7, 0.08, 1.25); cam.touched = 0;
});
// a tap on a pool points the cannon at it
const ray = new Vector3();
function tapped(e) { const d = aim.down; aim.down = null; if (!d || d[0] !== e.pointerId || !aiming() || performance.now() - d[3] > 400 || Math.hypot(e.clientX - d[1], e.clientY - d[2]) > 14) return; const r = $('c').getBoundingClientRect(); ray.set((e.clientX - r.left) / r.width * 2 - 1, 1 - (e.clientY - r.top) / r.height * 2, 0.5).unproject(look.camera).sub(look.camera.position); if (ray.y > -0.01) return; const t = -look.camera.position.y / ray.y, x = look.camera.position.x + ray.x * t, z = look.camera.position.z + ray.z * t; for (const q of AIMS) if (q.inside(x, z) > -1) aim.to = q.kind || 'water'; }
const lift = e => { if (e.type === 'pointerup') tapped(e); if (e.pointerId === stick.id) { stick.id = null; stick.x = stick.y = 0; drawStick(); } turning.delete(e.pointerId); pinch = 0; };
for (const n of ['pointerup', 'pointercancel', 'lostpointercapture']) area.addEventListener(n, lift);
area.addEventListener('wheel', e => { cam.dist = clamp(cam.dist * Math.exp(e.deltaY * 0.001), 3, 11); }, { passive: true });

const jb = $('jump'), down = new Set();
jb.addEventListener('pointerdown', e => { e.preventDefault(); snd.wake(); try { jb.setPointerCapture(e.pointerId); } catch (err) { /* already gone */ } down.add(e.pointerId); press = held = true; jb.classList.add('on'); });
const release = e => { down.delete(e.pointerId); if (!down.size) { held = false; jb.classList.remove('on'); } };
for (const n of ['pointerup', 'pointercancel', 'lostpointercapture']) jb.addEventListener(n, release);

const mb = $('sound'); let quiet = store.get('quicksandQuiet') === '1'; const showSound = () => { mb.classList.toggle('off', quiet); mb.setAttribute('aria-pressed', String(!quiet)); snd.mute(quiet); }; showSound();
mb.addEventListener('click', () => { quiet = !quiet; store.set('quicksandQuiet', quiet ? '1' : '0'); snd.wake(); showSound(); });

const GO = { KeyW: [0, -1], ArrowUp: [0, -1], KeyS: [0, 1], ArrowDown: [0, 1], KeyA: [-1, 0], ArrowLeft: [-1, 0], KeyD: [1, 0], ArrowRight: [1, 0] };
addEventListener('keydown', e => { if (e.target.tagName === 'INPUT' && e.code !== 'Space') return; snd.wake(); if (e.code === 'Space') { e.preventDefault(); if (!e.repeat) { press = held = true; jb.classList.add('on'); } } else if (GO[e.code]) { e.preventDefault(); keys.add(e.code); } });
addEventListener('keyup', e => { if (e.code === 'Space') { held = false; jb.classList.remove('on'); } keys.delete(e.code); });
const letGo = () => { keys.clear(); down.clear(); held = press = false; stick.id = null; stick.x = stick.y = 0; turning.clear(); drawStick(); jb.classList.remove('on'); };
addEventListener('blur', letGo);
// Safari: no page zoom, no text loupe, no rubber-banding
for (const n of ['gesturestart', 'gesturechange', 'dblclick', 'contextmenu', 'selectstart']) document.addEventListener(n, e => e.preventDefault());
document.addEventListener('touchmove', e => { if (!e.target.closest || !e.target.closest('#tune')) e.preventDefault(); }, { passive: false });
document.addEventListener('touchend', e => { if (!e.target.closest || !e.target.closest('#sound,#tune')) e.preventDefault(); snd.wake(); }, { passive: false });
// An iPad can tell the page it is shorter than the screen really is, above all when started from a home-screen icon, and then shows the page's
// background in the strip that is left (webkit.org/b/313800). 100lvh knows better, so the picture is made that tall; the buttons keep to the
// height the page was told.
const ruler = document.createElement('div'); ruler.style.cssText = 'position:fixed;top:0;left:0;width:0;height:100lvh;visibility:hidden;pointer-events:none'; document.body.append(ruler);
const fit = () => { const h = Math.max(innerHeight, ruler.offsetHeight); look.resize(innerWidth, h); $('c').style.height = h + 'px'; drawStick(); };
// Some versions refuse to paint there at all. Then the strip takes the colour of whatever is at the bottom of the picture, and doesn't stand out.
const under = new Vector3(); let strip = '';
function blend() {
  if (sim.below) { if (strip !== 'cave') { strip = 'cave'; document.documentElement.style.backgroundColor = document.body.style.backgroundColor = '#171143'; } return; }
  under.set(0, -1, 0.5).unproject(look.camera).sub(cam.pos); const t = -cam.pos.y / Math.min(-0.01, under.y), x = cam.pos.x + under.x * t, z = cam.pos.z + under.z * t, pit = pitAt(x, z);
  const c = pit ? { honey: '#cf8a22', sand: pit.side && pit.side(x, z) > 0 ? '#9c7bd2' : '#d9b476', rainbow: '#dba0b4' }[pit.kind] : poolInside(x, z) > 0 ? '#7cc4c8' : sandInside(x, z) > -1.2 || poolInside(x, z) > -0.6 ? '#ddcaa0' : PITS[0].inside(x, z) > -1 ? '#cf9440' : '#74ad47';
  if (c !== strip) { strip = c; document.documentElement.style.backgroundColor = document.body.style.backgroundColor = c; }
}
setInterval(blend, 250); for (const ms of [0, 150, 500, 1200]) setTimeout(() => fit(), ms);        // it can also change its mind just after starting
addEventListener('resize', fit); addEventListener('orientationchange', () => { for (const ms of [120, 400, 900]) setTimeout(fit, ms); });

// ---- the camera follows her, stays out of the hills and the trees, and never goes under the sand ----
const want = new Vector3(), from = new Vector3();
function follow(dt) {
  const p = sim.p, v = Math.hypot(p.vx, p.vz); cam.touched += dt;
  if (cam.touched > 1.4 && v > 0.7) { const side = Math.atan2(p.vx, p.vz) - cam.yaw; cam.yaw += Math.sin(side) * dt * 0.75 * Math.min(1, v / 3); }
  // the cannon: a look over her shoulder from up there, then well back to watch her fly
  const gun = sim.cannon; if (gun) { cam.gun = true; if (gun.phase !== 'in') { const tx = gun.target.x - HOUSE.mouth.x, tz = gun.target.z - HOUSE.mouth.z, a = Math.atan2(tx, tz) - cam.yaw, k = 1 - Math.exp(-3.4 * dt); cam.yaw += Math.atan2(Math.sin(a), Math.cos(a)) * k; cam.pitch += (0.16 + 0.55 * Math.atan2(HOUSE.mouth.y, Math.hypot(tx, tz)) - cam.pitch) * k; } } else if (cam.gun) { cam.gun = false; cam.touched = 0.5; }
  const trip = sim.trip, cave = sim.below; if (trip && trip.phase !== cam.trip) { cam.trip = trip.phase; if (trip.phase === 'fall') { cam.pitch = 0.13; const g = CAVE.ground(p.x, p.z) + 1.12, c = Math.cos(cam.pitch); let best = 0;      // the side with the most room for the camera
      for (const off of [0.85, -0.85, 1.25, -1.25, 0.45, -0.45, 0]) { const a = p.yaw + off; let d = 1; while (d < 6.4 && !CAVE.shut(p.x - Math.sin(a) * c * (d + 0.3), g + Math.sin(cam.pitch) * d, p.z - Math.cos(a) * c * (d + 0.3))) d += 0.2; if (d > best + 0.25) { best = d; cam.yaw = a; } } cam.near = best; } if (trip.phase === 'in') cam.settle = 2.2; } else if (!trip && cam.trip) { cam.trip = null; cam.at.set(p.x, 0.4, p.z); cam.pitch = 0.3; }
  // coming down through the roof: the camera waits below, where it will be when she lands, and looks up at her
  if (trip && trip.phase === 'fall') { const g = CAVE.ground(p.x, p.z) + 1.12, c = Math.cos(cam.pitch); cam.pos.set(p.x - Math.sin(cam.yaw) * c * cam.near, g + Math.sin(cam.pitch) * cam.near, p.z - Math.cos(cam.yaw) * c * cam.near); cam.at.set(p.x, Math.max(g, p.y + 0.9), p.z); cam.touched = 0; return; }
  // going up: it stays behind and watches her go
  if (trip && trip.phase === 'lift') { const k = 1 - Math.exp(-7 * dt), r = Math.hypot(cam.pos.x, cam.pos.z) || 1, out = Math.max(0, 5.2 - r) * dt * 1.5; cam.pos.x += cam.pos.x / r * out; cam.pos.z += cam.pos.z / r * out; cam.pos.y += (1.5 - cam.pos.y) * k * 0.3; cam.at.x += (p.x - cam.at.x) * k; cam.at.z += (p.z - cam.at.z) * k; cam.at.y += (p.y + 0.9 - cam.at.y) * k; return; }
  if (cam.settle > 0) { cam.settle -= dt; if (cam.touched > 0.3) cam.pitch += (0.17 - cam.pitch) * (1 - Math.exp(-2 * dt)); }
  const reach = trip && trip.phase !== 'in' ? 8 : gun ? { in: cam.dist, up: 9, aim: 5.6, fuse: 6.4, fly: 8.5 }[gun.phase] : cam.dist, aside = gun && (gun.phase === 'aim' || gun.phase === 'fuse') ? 1.7 : 0; cam.side = (cam.side || 0) + (aside - (cam.side || 0)) * (1 - Math.exp(-3.5 * dt));      // she stands to the left, so that she doesn't hide what she aims at
  const y = Math.max(p.y + sim.lag + 1.12, 0.42), k = 1 - Math.exp(-10 * dt); want.set(p.x - Math.cos(cam.yaw) * cam.side, y + cam.side * 0.25, p.z + Math.sin(cam.yaw) * cam.side); cam.at.x += (want.x - cam.at.x) * (1 - Math.exp(-14 * dt)); cam.at.z += (want.z - cam.at.z) * (1 - Math.exp(-14 * dt)); cam.at.y += (want.y - cam.at.y) * k;
  const c = Math.cos(cam.pitch), dx = -Math.sin(cam.yaw) * c, dy = Math.sin(cam.pitch), dz = -Math.cos(cam.yaw) * c; let d = 0.8;
  for (; d < reach && !gun; d += 0.2) { from.set(cam.at.x + dx * d, cam.at.y + dy * d, cam.at.z + dz * d); if (cave ? CAVE.shut(from.x, from.y, from.z) : from.y < Math.max(0, groundHeight(from.x, from.z)) + 0.35 || TREES.some(t => Math.abs(from.x - t.x) < 1.25 * t.s && Math.abs(from.z - t.z) < 1.25 * t.s && from.y > t.h - 1.1 * t.s && from.y < t.h + 1.7 * t.s) || (HOUSE && from.y < 7 && HOUSE.walls.some(w => Math.hypot(from.x - w.x, from.z - w.z) < w.r + 0.3))) break; }
  d = gun ? reach : Math.min(reach, d); cam.near += (d - cam.near) * (1 - Math.exp(-(d < cam.near ? 18 : 4) * dt)); cam.pos.set(cam.at.x + dx * cam.near, cam.at.y + dy * cam.near, cam.at.z + dz * cam.near);
}

function input() {
  if (aiming()) { let side = stick.x; for (const k of keys) side += GO[k][0]; aim.rest -= 1 / 60; if (Math.abs(side) < 0.3) aim.rest = 0; else if (Math.abs(side) > 0.5 && aim.rest <= 0) { aim.pick = Math.sign(side); aim.rest = 0.6; } }
  let x = stick.x, y = stick.y; const l = Math.hypot(x, y); if (l < 0.16) x = y = 0; for (const k of keys) { x += GO[k][0]; y += GO[k][1]; }
  const s = Math.sin(cam.yaw), c = Math.cos(cam.yaw), i = { x: -y * s - x * c, z: -y * c + x * s, jump: press, held, pick: aim.pick, aim: aim.to }; press = false; aim.pick = 0; aim.to = null; return i;
}

// ---- keep it smooth: if this device can't keep up, draw a little less sharply ----
const pace = { t: 0, n: 0, skip: 90, full: look.scale, first: 0, off: false };
function watch(ms) {
  if (pace.off) return; if (pace.skip > 0) { pace.skip--; return; } pace.t += ms; if (++pace.n < 75) return; const avg = pace.t / pace.n; pace.t = pace.n = 0;
  if (avg <= 21) return; const go = s => { look.scale = s; fit(); pace.skip = 40; };
  if (!pace.first) pace.first = avg;
  if (look.lighten && look.lighten()) { pace.skip = 40; return; }                 // thinner grass first: nobody misses it
  if (look.scale > 0.95) go(Math.max(0.95, look.scale * 0.82));
  else { pace.off = true; if (avg > pace.first * 0.9) go(pace.full); }          // less detail didn't help (low-power mode holds an iPad at 30): sharp again
}

// what the page itself shows of the trip below: the dark while she slips through, and the five stars at the top
const veil = $('veil'), row = $('stars');
function story(e) {
  if (e.type === 'veil') { if (e.on) { veil.classList.toggle('light', !!e.light); veil.classList.add('on'); } else veil.classList.remove('on'); }
  if (e.type === 'arrive') { row.classList.add('on'); [...row.children].forEach(s => s.classList.remove('got')); }
  if (e.type === 'star') setTimeout(() => row.children[e.i].classList.add('got'), 250);
  if (e.type === 'lift') row.classList.remove('on');
}
let last = 0, stuckFor = 0;
function frame(now) {
  requestAnimationFrame(frame); const ms = now - last; last = now; if (document.hidden) return; const dt = clamp(ms / 1000, 0.001, 0.05); if (ms < 200) watch(ms);
  advance(dt); look.draw(dt, cam);
}
function advance(dt) {
  sim.viewer = cam.pos;
  const n = dt > 1 / 45 ? 2 : 1, i = input(); for (let k = 0; k < n; k++) { for (const e of sim.step(dt / n, i)) { look.happened(e); snd.play(e); story(e); if (e.type === 'heave' || e.type === 'pop') stuckFor = 0; } i.jump = false; }
  stuckFor = sim.p.goo > 0.5 ? stuckFor + dt : 0; jb.classList.toggle('hint', stuckFor > 2.2 || !!(sim.cannon && sim.cannon.phase === 'aim' && sim.cannon.t > 0.6));
  snd.hum(dt, sim); follow(dt);
}
const keep = () => { const g = sim.garden; if (g && g.saved !== g.version) store.set('quicksandGarden', g.save()); }; setInterval(keep, 2500); addEventListener('pagehide', keep);
document.addEventListener('visibilitychange', () => { keep(); snd.sleep(document.hidden); letGo(); last = performance.now(); pace.skip = 90; });

if (query.has('tune')) tunePanel();
function tunePanel() {
  const box = $('tune'); box.hidden = false; const now = () => Object.fromEntries(SLIDERS.map(k => { const [o, n] = knob(k); return [k, o[n]]; }));
  for (const [title, list] of TUNABLE) {
    const part = document.createElement('details'), head = document.createElement('summary'); head.textContent = title; part.open = title !== '其他'; part.append(head); box.append(part);
    for (const [k, lo, hi, step, name] of list) { const [o, n] = knob(k), l = document.createElement('label'), t = document.createElement('span'), i = document.createElement('input'), b = document.createElement('b'); t.textContent = name; Object.assign(i, { type: 'range', min: lo, max: hi, step }); i.value = o[n]; b.textContent = o[n]; i.oninput = () => { o[n] = +i.value; b.textContent = i.value; store.set('quicksandTune2', JSON.stringify(now())); }; l.append(t, i, b); part.append(l); }
  }
  const c = document.createElement('button'); c.textContent = '复制这些数字'; c.onclick = async () => { const s = Object.entries(now()).map(([k, v]) => `${k}: ${v}`).join(', '); try { await navigator.clipboard.writeText(s); c.textContent = '复制好了'; } catch (e) { prompt('', s); } setTimeout(() => { c.textContent = '复制这些数字'; }, 1500); };
  const r = document.createElement('button'); r.textContent = '恢复原样'; r.onclick = () => { try { localStorage.removeItem('quicksandTune2'); } catch (e) { /* nothing saved */ } location.reload(); }; box.append(c, r);
}

$('c').addEventListener('webglcontextrestored', () => location.reload());   // an iPad can drop the picture while the game is in the background
window.game = { CAVE, sim, look, cam, advance, T };      // for testing from the browser's console
drawStick(); follow(1); if (look.cave) setTimeout(() => look.cave.warm(), 1500); requestAnimationFrame(t => { last = t; frame(t); }); document.body.classList.add('ready');
if ('serviceWorker' in navigator && location.protocol === 'https:') navigator.serviceWorker.register('sw.js').catch(() => {});
