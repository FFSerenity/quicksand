// What happens in the game, with no drawing and no sound: test/play.mjs plays this same code in Node.
// step(dt, input) moves everything on; what happened comes back in this.events for the pictures and the sound to follow.
import { T, BODY_H, BODY_R, PAINTED } from './config.js';
import { PITS, POOL, HOUSE, AIMS, CAVE, beeAt, edge, SPAWN, SOLIDS, pitAt, sandInside, poolInside, groundHeight } from './world.js';
import { Field } from './field.js';
import { Coat, PART, RGB } from './body.js';
import { Pose } from './pose.js';
import { Garden, SUNFLOWER } from './garden.js';

const clamp = (v, a, b) => Math.min(b, Math.max(a, v)), lerp = (a, b, t) => a + (b - a) * t;
export function seeded(a) { return () => { a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }

// The two places she can be in. out(x, z): how far outside of it a point is.
const MEADOW = { pitAt, poolInside, ground: groundHeight, solids: SOLIDS, out: edge };
const BELOW = CAVE && { pitAt: () => null, poolInside: () => -9, ground: CAVE.ground, solids: CAVE.solids, out: (x, z) => 0.5 - CAVE.inside(x, z) };

export class Sim {
  constructor(seed = 7) {
    this.place = MEADOW; this.trip = null; this.orbit = 0;      // trip: what is going on in the cave, or on the way there and back
    if (CAVE) { this.lake = new Field(0, 0, CAVE.lake.r, 72, CAVE.lake.inside); this.glow = new Field(0, 0, CAVE.lake.r, 72, CAVE.lake.inside); }      // its water: the ripples, and the light she stirs up in it
    this.rnd = seeded(seed);
    this.goo = Object.fromEntries(PITS.map(p => [p.kind, new Field(p.x, p.z, 5.2, 100, p.inside)]));      // the surface of the honey and of the sands
    this.water = new Field(POOL.x, POOL.z, 4.6, 72, poolInside);
    this.murk = new Field(POOL.x, POOL.z, 4.6, 40, poolInside); this.dye = [0, 1, 2].map(() => new Field(POOL.x, POOL.z, 4.6, 40, poolInside));      // how cloudy the water is, and with what colour
    this.coat = new Coat(this.rnd); this.pose = new Pose();
    this.events = []; this.time = 0; this.garden = PAINTED ? new Garden() : null;
    this.p = { x: SPAWN.x, y: 0, z: SPAWN.z, vx: 0, vy: 0, vz: 0, yaw: SPAWN.yaw, grounded: true, goo: 0, kind: null, water: 0, spit: false };   // goo: how deep she is in honey or sand, kind: which
    this.lag = 0; this.tapT = 9; this.coyote = 0; this.want = 0; this.heldT = 0; this.underT = 0; this.bubbleT = 0; this.stepD = 0; this.air = 0; this.stirred = 0; this.happy = 0; this.drip = 0; this.duck = 0; this.dirty = false; this.washing = 0; this.away = 0; this.tracks = 0; this.trackD = 0; this.foot = 1; this.trickle = 0; this.stood = 0; this.soaked = false; this.fling = 0; this.gazeAt = null; this.viewer = null; this.cannon = null; this.hatchT = 0;
    this.gooAt = Object.fromEntries(PITS.map(p => [p.kind, (x, z) => p.level(x, z) + this.goo[p.kind].sample(x, z)]));
    this.waterAt = (x, z) => POOL.y + this.water.sample(x, z);
    this.pose.update(1 / 60, this.body()); this.coat.update(0, this.pose.mats, {}, T, 0);
  }
  get below() { return this.place === BELOW; }
  // what catches her eye: a star in the cave, a bee, the arrow over the hatch, the pool the cannon points at; and whoever is playing, when she is stuck
  interest() {
    const p = this.p, c = this.trip, near = (x, z) => Math.hypot(x - p.x, z - p.z); let best = null, d = 99; const see = (x, y, z, far) => { const q = near(x, z); if (q < far && q < d) { d = q; best = { x, y, z }; } };
    if (this.cannon) return this.cannon.phase === 'aim' ? { x: this.cannon.target.x, y: 0, z: this.cannon.target.z } : null;
    if (p.goo > 0.45) return this.viewer || null;
    if (this.below) { if (!c) return null; if (c.open) return { x: 0, y: 0.9, z: 0 }; CAVE.stars.forEach((s, i) => { if (!c.got[i]) see(s.x, s.y, s.z, 7.5); }); return best; }
    if (PAINTED) for (let b = 0; b < 3; b++) see(...beeAt(b, this.time), 4.6); const g = this.garden && this.garden.last; if (g && this.time - g.at < 1.5) see(g.x, 0.2, g.z, 3.2); if (HOUSE && !best) see(HOUSE.hatch.x, 1.9, HOUSE.hatch.z, 4.5); return best;
  }
  body() { const p = this.p; return { x: p.x, y: p.y + this.lag, z: p.z, yaw: p.yaw, speed: Math.hypot(p.vx, p.vz), vy: p.vy, goo: p.goo, water: p.water, grounded: p.grounded, spit: p.spit || !!this.cannon || !!this.trip && this.trip.phase !== 'in', tilt: this.tilt || 0, perch: !!this.cannon && this.cannon.phase === 'aim', gaze: this.gazeAt, viewer: this.viewer, calm: this.mood === 'calm' || this.mood === 'happy' }; }
  emit(type, data) { this.events.push({ type, x: this.p.x, y: this.p.y, z: this.p.z, ...data }); }

  // Can she stand at (x, z), coming from height y? Looks a body's width ahead, so she stops at a wall instead of in it.
  blocked(x, z, dx, dz, up) {
    const p = this.p, l = Math.hypot(dx, dz) || 1, ax = x + dx / l * BODY_R, az = z + dz / l * BODY_R;
    const out = this.place.out(x, z); if (out > 0) return out > this.place.out(p.x, p.z);
    if (Math.max(this.place.ground(x, z), this.place.ground(ax, az)) > p.y + up) return true;
    for (const s of this.place.solids) {
      const q = Math.hypot(x - s.x, z - s.z), was = Math.hypot(p.x - s.x, p.z - s.z);
      if (q < s.r + BODY_R && q < was && p.y < s.h - 0.02) return true;
    }
    return false;
  }
  walk(dx, dz, up) {
    if (!dx && !dz) return true;
    const p = this.p;
    // straight on, or failing that slide along whatever is in the way
    for (const a of [0, 0.5, -0.5, 1.0, -1.0, 1.4, -1.4]) {
      const c = Math.cos(a), s = Math.sin(a), k = a ? c * 0.9 : 1, nx = (dx * c - dz * s) * k, nz = (dx * s + dz * c) * k;
      if (!this.blocked(p.x + nx, p.z + nz, nx, nz, up)) { p.x += nx; p.z += nz; return a === 0; }
    }
    return false;
  }

  // input: { x, z: which way to go in the world, length up to 1; jump: true on the frame it is pressed; held: still down }
  step(dt, input) {
    this.events.length = 0;
    this.time += dt; this.hatchT = Math.max(0, this.hatchT - dt);
    this.orbit = Math.max(0, this.orbit - dt);
    if (this.garden) this.garden.step(dt, this.time, (type, data) => this.emit(type, data), i => this.coat.world.slice(i * 3, i * 3 + 3));
    if (this.cannon) return this.ride(dt, input);
    if (this.trip && this.trip.phase !== 'in') return this.travel(dt);
    const { pitAt, poolInside, ground: groundHeight } = this.place, p = this.p, pit = pitAt(p.x, p.z), inPool = poolInside(p.x, p.z) > 0, wasY = p.y, G = pit ? T[pit.kind] : null;
    const wasGoo = p.goo, wasKind = p.kind, wasWater = p.water, wasVy = p.vy, wasGround = p.grounded;
    p.goo = pit && !p.spit ? Math.max(0, pit.level(p.x, p.z) - p.y) : 0; p.kind = p.goo > 0 ? pit.kind : null;
    p.water = inPool ? Math.max(0, POOL.y - p.y) : 0;
    const goo = p.goo, water = p.water;

    // jump: a press is remembered for a moment; holding the button counts as slow tapping
    this.want = input.jump ? 0.13 : Math.max(0, this.want - dt);
    this.heldT = input.held ? this.heldT + dt : 0;
    if (this.heldT > 0.5) { this.heldT = 0; this.want = 0.13; }
    this.tapT += dt; this.coyote = p.grounded ? 0.1 : Math.max(0, this.coyote - dt);

    // which way she is going
    let mx = input.x || 0, mz = input.z || 0; const ml = Math.hypot(mx, mz); if (ml > 1) { mx /= ml; mz /= ml; }
    const top = goo > 0 ? T.walkSpeed / (1 + (1 / G.speed - 1) / 0.85 * goo) : water > 0.2 ? lerp(T.walkSpeed, T.swimSpeed, clamp(water / 0.9, 0, 1)) : T.walkSpeed;
    if (!p.spit) {
      const grip = 1 - Math.exp(-(goo > 0 ? 9 : water > 0.6 ? 4.5 : p.grounded ? 14 : 5) * dt);
      p.vx += (mx * top - p.vx) * grip; p.vz += (mz * top - p.vz) * grip;
      if (ml > 0.05) { let d = Math.atan2(mx, mz) - p.yaw; d = Math.atan2(Math.sin(d), Math.cos(d)); p.yaw += d * (1 - Math.exp(-(goo > 0.4 ? 5 : 12) * dt)); }
    }
    const up = goo > 0 || water > 0 || p.grounded ? 0.36 : 0.12;
    const free = p.spit ? (p.x += p.vx * dt, p.z += p.vz * dt, true) : this.walk(p.vx * dt, p.vz * dt, up);
    const atRim = goo > 0 && ml > 0.3 && pit.inside(p.x + mx * 0.6, p.z + mz * 0.6) < 0;
    if (!free && !goo && !water) { p.vx *= 0.8; p.vz *= 0.8; }

    // jumping
    if (this.want > 0 && !p.spit) {
      if (goo > 0 && goo > G.popDepth && !p.grounded) {
        if (this.tapT >= T.tapGap) {                       // stuck: each tap heaves her up a little
          const deep = clamp(goo / BODY_H, 0, 1), lift = lerp(G.tapLift, G.tapLiftDeep, deep) * (atRim ? T.rimHelp : 1);
          p.vy = Math.max(p.vy, lift * G.drag); this.tapT = 0; this.want = 0; this.underT = 0;
          this.pose.kick(1.5); this.pose.push = 1;
          this.goo[pit.kind].add(p.x, p.z, 0.95, 0.07); this.churn(pit, 0.8, 0.5);
          this.emit('heave', { deep, pit, kind: pit.kind });
        }
      } else if (goo > 0) {                                // shallow enough: out she comes
        p.vy = T.jumpSpeed * G.popJump; this.want = 0; this.tapT = 0; p.grounded = false; this.coyote = 0;
        p.y = Math.max(p.y, pit.level(p.x, p.z) - 0.02); this.pose.kick(2.4); this.pose.push = 1; this.happy = 1.2;
        this.goo[pit.kind].add(p.x, p.z, 0.8, 0.1); this.churn(pit, 0.8, 1); this.emit('pop', { depth: goo, pit, kind: pit.kind });
      } else if (water > 0.35 && !(p.grounded && water < 0.6)) {
        if (this.duck <= 0 && water < 1.65) {                // mashing the button can't keep her from going under in between
          p.vy = 5.1; this.want = 0; this.tapT = 0; this.duck = 1.7; this.pose.kick(1.4); this.emit('stroke', {}); this.water.add(p.x, p.z, 0.8, -0.1); }
      } else if (p.grounded || this.coyote > 0) {
        p.vy = T.jumpSpeed; this.want = 0; this.tapT = 0; p.grounded = false; this.coyote = 0; this.pose.kick(1.8); this.emit('jump', { wet: water > 0 });
      }
    }

    // up and down
    const floor = groundHeight(p.x, p.z);
    if (p.spit) { p.vy -= T.gravity * dt; if (p.vy < 0 && !pitAt(p.x, p.z) && p.y <= floor + 0.02) p.spit = false; if (p.vy < 0 && p.y < -0.45) p.spit = false; }
    else if (goo > 0 && p.y > floor) {
      const sink = lerp(G.sinkShallow, G.sinkDeep, clamp(goo / BODY_H, 0, 1)) * Math.min(1, this.tapT / Math.max(0.01, G.tapHold)) * clamp((2.0 - goo) / 0.12, 0, 1);      // once she is right under she hangs there
      p.vy += (-sink - p.vy) * (1 - Math.exp(-G.drag * dt));
    } else if (water > 0) {
      this.duck = water > T.duckDepth ? 0 : Math.max(0, this.duck - dt);
      const hold = this.duck > 0 && p.vy < 0.5 ? 0.45 : 1;
      p.vy += (-T.gravity + T.gravity * Math.min(1.6, water / T.floatDepth) * hold) * dt; p.vy *= Math.exp(-2.3 * dt);
    } else p.vy -= T.gravity * dt;
    p.y += p.vy * dt;
    const above = groundHeight(p.x, p.z);
    p.grounded = false;
    if (p.y <= above + 0.001 || (wasGround && p.vy <= 0 && goo === 0 && water === 0 && p.y - above < 0.12 && !pitAt(p.x, p.z))) {
      if (above > p.y + 0.03) this.lag += p.y - above;       // a step up: the feet are there at once, the picture catches up
      p.y = above; if (p.vy < 0) p.vy = 0; p.grounded = true;
      if (!wasGround && wasVy < -3 && !wasGoo && !wasWater) { this.pose.kick(wasVy * 0.35); this.emit('land', { speed: -wasVy }); this.scatter(3, 0.35, 0.95, 0.1); }
    }
    this.lag *= Math.exp(-13 * dt);
    this.air = p.grounded || goo || water ? 0 : this.air + dt;

    // going in
    const at = pitAt(p.x, p.z), nowGoo = at && !p.spit ? Math.max(0, at.level(p.x, p.z) - p.y) : 0, nowWater = poolInside(p.x, p.z) > 0 ? Math.max(0, POOL.y - p.y) : 0;
    if (nowGoo > 0 && wasGoo === 0) {
      const v = Math.max(0, -p.vy);
      if (v > 3) {                                         // a real jump, not a step off the edge
        const k = clamp(v / 7, 0, 1.4), F = this.goo[at.kind];
        F.add(p.x, p.z, 0.8, -0.3 * k); this.churn(at, 1.3, k);
        F.near(p.x, p.z, 1.5, (i, q) => { F.h[i] += 0.11 * k * Math.exp(-(((q - 1.0) / 0.25) ** 2)) * F.mask[i]; });
        this.pose.kick(-1.6 * k); this.splats = { n: Math.round((at.kind === 'honey' ? 11 : 20) * k), at: 0.12, kind: at.kind, y: at.y, hues: at.layers ? at.layers.slice(0, 3) : at.hue ? [at.hue(p.x, p.z)] : null };
      }
      this.emit('plunge', { speed: v, pit: at, kind: at.kind });
    }
    if (this.splats && (this.splats.at -= dt) <= 0) { this.coat.speckle(this.splats.n, this.splats.y, 1.5, this.splats.kind, this.splats.hues); this.splats = null; }
    if (nowWater > 0 && wasWater === 0 && p.vy < -1.5) {
      const k = clamp(-p.vy / 7, 0, 1.4); this.water.add(p.x, p.z, 0.9, -0.3 * k); this.coat.douse(POOL.y + 0.3 + 0.9 * k, 0.25 * k); this.emit('splash', { speed: -p.vy });
    }
    if (nowWater === 0 && wasWater > 0) this.drip = 2.5;
    if (nowGoo === 0 && wasGoo > 0) this.emit('out', { depth: wasGoo, kind: wasKind });
    p.goo = nowGoo; p.kind = nowGoo > 0 ? at.kind : null; p.water = nowWater;

    // completely under: bubbles, and if she doesn't jump it spits her out on the bank
    const under = p.goo > BODY_H;
    if (under) {
      this.underT += dt; this.bubbleT -= dt;
      if (this.bubbleT <= 0) {
        this.bubbleT = 0.35 + this.rnd() * 0.45; const a = this.rnd() * 6.28, r = this.rnd() * 0.3, bx = p.x + Math.cos(a) * r, bz = p.z + Math.sin(a) * r;
        this.goo[p.kind].add(bx, bz, 0.34, 0.16); this.emit('bubble', { x: bx, z: bz, y: at.level(bx, bz), pit: at, kind: p.kind });
      }
      if (this.underT > T.burpAfter) CAVE ? this.descend(at) : this.burp();
    } else this.underT = 0;

    // the surface round her: it sags as she sinks, bulges as she heaves, and slowly closes up again
    if (p.goo > 0 && !p.spit) {
      const F = this.goo[p.kind], pull = clamp(p.vy * 0.07, -0.24, 0.1) - (under ? 0.02 : 0.06), k = 1 - Math.exp(-8 * dt);
      if (at.grain) this.churn(at, 0.62, dt * (0.6 + 5 * Math.hypot(p.vx, p.vz)));
      F.near(p.x, p.z, 1.1, (i, q) => {
        const w = q < 0.55 ? 1 : (1 - ((q - 0.55) / 0.55) ** 2) ** 2, to = q < 0.42 ? pull : pull + (0.05 - pull) * Math.min(1, (q - 0.42) / 0.25);
        F.h[i] += (to - F.h[i]) * w * k * F.mask[i];
      });
    }

    // the water round her
    const moving = Math.hypot(p.vx, p.vz);
    if (p.water > 0.1 && p.water < BODY_H + 0.3) {
      this.stirred += dt * (moving * 1.6 + Math.abs(p.vy) * 1.5 + 0.25);
      if (this.stirred > 0.35) { this.stirred = 0; this.water.add(p.x + (this.rnd() - 0.5) * 0.3, p.z + (this.rnd() - 0.5) * 0.3, 0.55, -0.035 - 0.02 * Math.min(2, moving)); }
    }

    // steps
    const fell = this.pose.fell, foot = fell ? this.pose.mats[PART[fell > 0 ? 'footL' : 'footR']].elements : null;      // the painted girl's feet say themselves when they touch the ground
    if (p.grounded && moving > 0.6) { this.stepD += moving * dt; if (fell === undefined ? this.stepD > 1.05 : fell) { this.stepD = 0; this.emit('step', { ...(foot && { x: foot[12], z: foot[14] }), wet: p.water > 0.02 || !!this.trip && CAVE.lake.inside(p.x, p.z) > 0.1, cave: !!this.trip, sandy: sandInside(p.x, p.z) > -1.1 || poolInside(p.x, p.z) > -0.6, honey: this.coat.sticky > 0.03 }); } }
    if (p.goo > 0.15 && moving > 0.15) { this.stepD += dt; if (this.stepD > 0.55) { this.stepD = 0; this.emit('wade', { deep: clamp(p.goo / BODY_H, 0, 1), pit: at, kind: p.kind }); } }
    // coloured footprints: her first steps on dry ground after a dip
    if (p.goo > 0) this.tracks = 18; else if (p.water > 0.1) this.tracks = 0;
    if (this.trip) this.tracks = 0; if (this.tracks > 0 && p.grounded && !at && (fell === undefined ? (this.trackD += moving * dt) > 0.42 : fell)) { this.trackD = 0; this.print(fell, foot); }
    // when she has been in something and then stands still on dry ground, she shakes herself: loose grains and drops fly, the coat stays on
    if (PAINTED) { if (p.goo > 0.4 || p.water > 0.7) this.soaked = true; this.stood = p.grounded && moving < 0.12 && p.goo === 0 && p.water < 0.05 && !p.spit ? this.stood + dt : 0; if (this.soaked && this.stood > 0.45) { this.soaked = false; this.pose.shake(); this.fling = 1.05; this.emit('shake', { sandy: this.coat.sandy > 0.05, honey: this.coat.sticky > 0.05 }); this.shaken(); } }
    // away from the pool for a moment: whatever she sticks in next starts from its top layer again
    if (p.goo > 0 || this.trip) this.away = 0; else if (!at && (this.away += dt) > 0.4 && this.away - dt <= 0.4) this.coat.forget();

    this.dress(dt, at, moving, under);
    // onto the hatch in front of the steam house, and in she goes
    if (this.trip) { if (this.trip.phase === 'in') this.explore(dt, wasY, moving); return this.events; }
    if (HOUSE && p.grounded && !p.spit && !this.hatchT && Math.hypot(p.x - HOUSE.hatch.x, p.z - HOUSE.hatch.z) < HOUSE.hatch.r) { this.cannon = { phase: 'in', t: 0, x: p.x, z: p.z, target: this.lastAim || PITS[0] }; this.coat.forget(); p.vx = p.vz = p.vy = 0; p.grounded = false; this.emit('suck', {}); }
    return this.events;
  }

  // what goes on whether she is about or not, then her pose and the coat on her skin
  dress(dt, at, moving, under) {
    const p = this.p;
    if ((this.goo.honey.busy -= dt) > 0) this.goo.honey.ooze(dt, 0.05, 0.36);
    for (const q of PITS) if (q.grain && (this.goo[q.kind].busy -= dt) > 0) this.goo[q.kind].slump(dt, 0.6, 0.3, 0.11);
    this.water.ripple(dt, 2.6, 0.9);
    this.happy = Math.max(0, this.happy - dt); this.drip = Math.max(0, this.drip - dt);
    this.gazeAt = this.interest(); this.pose.update(dt, this.body());
    if (this.fling > 0) { this.fling -= dt; const c = this.coat, q = Math.floor(this.rnd() * c.n), x = c.world[q * 3], y = c.world[q * 3 + 1], z = c.world[q * 3 + 2], l = Math.hypot(x - p.x, z - p.z) || 1; const what = c.honey[q] > 0.25 ? 'honey' : c.sand[q] > 0.3 ? 'sand' : c.wet[q] > 0.3 ? 'wet' : null; if (what) this.emit('fling', { what, hue: c.hue[q], x, y, z, dx: (x - p.x) / l, dz: (z - p.z) / l }); for (let i = 0; i < c.n; i++) if (c.sand[i] < 0.2) c.wet[i] *= 1 - 1.1 * dt; }
    const stir = clamp((moving + Math.abs(p.vy)) / 2.5, 0, 1);
    const kind = p.kind || (p.spit && p.y < 0 && at ? at.kind : null), took = this.coat.update(dt, this.pose.mats, { pit: kind ? at : null, gooAt: kind ? this.gooAt[kind] : null, waterAt: p.water > 0 ? this.waterAt : null }, T, stir);
    this.washing = took.sand + took.honey;
    if (this.washing > 0) { const many = took.by.filter((v, h) => h && v > this.washing * 0.08).length > 1; took.by.forEach((v, h) => this.cloud(v, RGB[h], h, many && h)); this.cloud(took.honey, [214, 156, 58], 7); }
    for (const [x, y, z] of this.coat.drops.splice(0)) this.emit('drip', { x, y, z });
    // loose grains fall off a sandy body when it moves; plenty stay on
    this.trickle += dt * this.coat.sandy * (p.kind || p.water > 0.3 ? 0 : 3 + moving * 9 + Math.abs(p.vy) * 6); if (this.trickle > 1) { this.trickle = 0; const q = Math.floor(this.rnd() * this.coat.n); if (this.coat.sand[q] > 0.4) this.emit('trickle', { hue: this.coat.hue[q], x: this.coat.world[q * 3], y: this.coat.world[q * 3 + 1], z: this.coat.world[q * 3 + 2] }); }
    this.murk.ooze(dt, 0.07, 0.10); for (const d of this.dye) d.ooze(dt, 0.07, 0.10);
    for (let i = 0; i < this.murk.h.length; i++) if (this.murk.h[i] > 1) { for (const d of this.dye) d.h[i] /= this.murk.h[i]; this.murk.h[i] = 1; }
    const messy = Math.max(this.coat.sandy, this.coat.sticky); if (messy > 0.12) this.dirty = true;           // a little ring of notes when the last of it is off
    if (this.dirty && messy < 0.004 && p.water < 1.5) { this.dirty = false; this.happy = 2; this.emit('clean', {}); }
    this.mood = under || p.water > BODY_H - 0.1 ? 'shut' : p.spit || p.goo > 0.55 || (this.air > 0.35 && p.vy < -3) ? 'oh' : this.happy > 0 || p.water > 0.4 ? 'happy' : 'calm';
    // the painted girl has more faces
    if (PAINTED && this.mood !== 'shut') this.mood = p.goo > 0.3 && this.pose.push > 0.3 ? 'strain' : p.goo > 1.15 ? 'oh' : p.goo > 0.4 ? 'worry' : p.spit || (this.air > 0.35 && p.vy < -3) ? 'wow' : this.happy > 0.7 ? 'joy' : this.happy > 0 || p.water > 0.4 ? 'happy' : 'calm';
  }

  // ---- the cave: down through the bottom of a pool, five stars to find, and up again on the light of the lotus ----
  descend(from) { if (this.trip) return; this.trip = { phase: 'slip', t: 0, from, got: CAVE.stars.map(() => false), left: CAVE.stars.length, open: false, since: 0, next: 0 }; this.underT = 0; this.emit('slip', { pit: from, kind: from.kind }); }
  travel(dt) {
    const c = this.trip, p = this.p, was = c.t; c.t += dt; p.goo = p.water = 0; p.kind = null; p.grounded = false; p.vx = p.vz = 0; const at = s => was < s && c.t >= s;
    if (c.phase === 'slip') {                             // through the floor of the pool, in the dark
      p.vy = -0.9; p.y += p.vy * dt; if (at(0.25)) this.emit('veil', { on: true }); if (c.t > 0.8) { const h = CAVE.holes[c.from.kind]; this.place = BELOW; p.x = h.x; p.z = h.z; p.y = CAVE.ceiling(h.x, h.z) - 1.2; p.yaw = Math.atan2(-h.x, -h.z); this.lag = 0; c.phase = 'fall'; c.t = 0; this.emit('arrive', { pit: c.from }); this.emit('veil', { on: false }); }
    } else if (c.phase === 'fall') {                      // down with the stream that comes through the roof, slower than a stone
      p.vy += (-4.2 - p.vy) * (1 - Math.exp(-2.5 * dt)); p.y += p.vy * dt; const g = CAVE.ground(p.x, p.z); if (p.y <= g) { p.y = g; p.vy = 0; p.grounded = true; c.phase = 'in'; c.t = 0; this.happy = 2; this.pose.kick(-1.8); this.emit('thud', { pit: c.from }); }
    } else {                                              // up the column of light, turning
      const k = 1 - Math.exp(-6 * dt); p.x += -p.x * k; p.z += -p.z * k; p.vy = Math.min(9, p.vy + 7 * dt); p.y += p.vy * dt; p.yaw += dt * Math.min(9, 2 + c.t * 5); this.happy = 1; if (at(1.35)) this.emit('veil', { on: true, light: true });
      if (c.t > 1.9) { const q = c.from; this.place = MEADOW; p.x = q.x; p.z = q.z; p.y = q.level(q.x, q.z) - BODY_H; this.trip = null; this.orbit = T.orbit; this.emit('back', { pit: q }); this.emit('veil', { on: false }); this.burp(); }
    }
    this.dress(dt, null, 0, false); this.ripples(dt); if (c.phase !== 'in') this.mood = c.phase === 'lift' ? (PAINTED ? 'joy' : 'happy') : c.phase === 'fall' ? (PAINTED ? 'wow' : 'oh') : 'shut'; return this.events;
  }
  ripples(dt) { this.lake.ripple(dt, 2.2, 0.8); this.glow.ooze(dt, 0.05, 0.75); }
  explore(dt, wasY, moving) {
    const c = this.trip, p = this.p, wet = CAVE.lake.inside(p.x, p.z) > 0.05 && p.y < 0.02; c.since += dt;
    CAVE.caps.forEach((m, i) => { if (p.vy <= 0 && wasY >= m.h - 0.03 && p.y <= m.h + 0.02 && Math.hypot(p.x - m.x, p.z - m.z) < m.r) { p.y = m.h; p.vy = m.up; p.grounded = false; this.coyote = 0; this.want = 0; this.pose.kick(2.6); this.happy = 1; this.emit('boing', { i }); } });
    if (wet && moving > 0.3) { this.glow.add(p.x, p.z, 0.75, dt * (0.6 + moving * 0.9)); for (let i = 0; i < this.glow.h.length; i++) if (this.glow.h[i] > 1) this.glow.h[i] = 1; this.stirred += dt * moving; if (this.stirred > 0.45) { this.stirred = 0; this.lake.add(p.x, p.z, 0.5, -0.045); this.emit('stir', {}); } }
    if (wet && p.grounded && wasY > p.y + 0.02 && !this.wasWet) { this.lake.add(p.x, p.z, 0.9, -0.16); this.glow.add(p.x, p.z, 1.5, 0.9); this.emit('plash', {}); } this.wasWet = wet && p.grounded;
    CAVE.stars.forEach((s, i) => { if (!c.got[i] && Math.hypot(p.x - s.x, p.y + 0.9 - s.y, p.z - s.z) < 1.25) this.take(i); });
    if (!c.open && c.since > T.caveHelp && (c.next -= dt) < 0) { c.next = 3; this.take(c.got.indexOf(false)); }
    if (c.open && (c.bloom += dt) > 1.6 && Math.hypot(p.x, p.z) < 1.15 && p.grounded) { c.phase = 'lift'; c.t = 0; p.vy = 1; p.grounded = false; this.emit('lift', {}); }
    this.ripples(dt);
  }
  take(i) { const c = this.trip; if (i < 0 || c.got[i]) return; c.got[i] = true; c.left--; this.happy = 1.6; this.emit('star', { i, left: c.left, sx: CAVE.stars[i].x, sy: CAVE.stars[i].y, sz: CAVE.stars[i].z }); if (!c.left) { c.open = true; c.bloom = 0; this.emit('bloom', {}); } }

  // ---- the cannon: in at the hatch, up the pipe, a look round from the chimney, and off ----
  // input.pick: 1 for the next pool to the right, -1 to the left; input.aim: a pool by name ('water' for the pool of water)
  ride(dt, input) {
    const c = this.cannon, p = this.p, H = HOUSE, M = H.mouth, ease = t => t * t * (3 - 2 * t); c.t += dt; p.goo = p.water = 0; p.kind = null; p.grounded = false; this.tilt = 0;
    const next = phase => { c.phase = phase; c.t = 0; };
    if (c.phase === 'in') {                               // sucked into the hatch
      const t = Math.min(1, c.t / 0.55); p.x = lerp(c.x, H.hatch.x, ease(Math.min(1, t * 2))); p.z = lerp(c.z, H.hatch.z, ease(Math.min(1, t * 2))); p.y = 0.35 * Math.sin(Math.min(1, t * 2.2) * Math.PI) - 2.4 * t * t; if (t === 1) { next('up'); this.emit('rumble', {}); }
    } else if (c.phase === 'up') {                        // rattling up inside, out of sight
      const t = Math.min(1, c.t / 1.1); p.x = lerp(H.hatch.x, M.x, ease(t)); p.z = lerp(H.hatch.z, M.z, ease(t)); p.y = lerp(-2.4, M.y - 2.4, ease(t)); if (t === 1) { next('aim'); this.want = 0; this.emit('peek', { y: M.y }); }
    } else if (c.phase === 'aim') {                       // head and shoulders out of the chimney
      const t = Math.min(1, c.t / 0.3); p.x = M.x; p.z = M.z; p.y = M.y - 2.4 + (2.4 - 0.92) * (t + 0.35 * Math.sin(t * Math.PI));
      { const i = AIMS.indexOf(c.target), to = input.aim ? AIMS.find(q => (q.kind || 'water') === input.aim) : AIMS[clamp(i + (input.pick || 0), 0, AIMS.length - 1)]; if (to && to !== c.target) { c.target = this.lastAim = to; this.emit('tick', {}); } }
      const a = Math.atan2(c.target.x - M.x, c.target.z - M.z) - p.yaw; p.yaw += Math.atan2(Math.sin(a), Math.cos(a)) * (1 - Math.exp(-9 * dt));
      if (c.t > 0.45 && (input.jump || c.t > T.aimFor)) { next('fuse'); this.emit('fuse', { y: M.y }); }
    } else if (c.phase === 'fuse') {                      // ducks down ...
      p.y = M.y - 0.92 - 0.75 * ease(Math.min(1, c.t / 0.4)); if (c.t > 0.5) { const s = this.shot(c.target); p.x = s.x; p.y = s.y; p.z = s.z; p.vx = s.vx; p.vy = s.vy; p.vz = s.vz; c.time = s.time; next('fly'); this.pose.kick(3); this.happy = 4; this.emit('boom', { x: M.x, y: M.y, z: M.z }); }
    } else {                                              // ... and flies, head first, getting her feet under her before she lands
      p.vy -= T.shotGravity * dt; p.x += p.vx * dt; p.y += p.vy * dt; p.z += p.vz * dt; p.yaw = Math.atan2(p.vx, p.vz);
      this.tilt = Math.min(1.35, Math.atan2(Math.hypot(p.vx, p.vz), Math.max(-2, p.vy) + 2)) * Math.min(1, c.t / 0.25) * clamp((c.time - c.t) / 0.45, 0, 1);
      const pit = pitAt(p.x, p.z), ground = pit ? pit.level(p.x, p.z) : poolInside(p.x, p.z) > 0 ? POOL.y : groundHeight(p.x, p.z);
      if (p.vy < 0 && p.y < ground) { p.vy = Math.max(p.vy, -T.shotLand); p.vx *= 0.25; p.vz *= 0.25; this.tilt = 0; this.cannon = null; this.hatchT = 0.8; this.want = 0; }
    }
    this.dress(dt, null, 0, false); if (c.phase === 'fly') this.mood = PAINTED ? 'wow' : 'happy'; else if (c.phase !== 'aim') this.mood = 'oh';
    return this.events;
  }
  // the flight from the chimney into the middle of a pool
  shot(to) { const M = HOUSE.mouth, g = T.shotGravity, y = M.y - 0.3, v = T.shotUp, time = (v + Math.sqrt(v * v + 2 * g * (y + 0.1))) / g; return { x: M.x, y, z: M.z, vx: (to.x - M.x) / time, vy: v, vz: (to.z - M.z) / time, time }; }

  // sand that has been dug about in: its ripples are gone for a while
  churn(pit, r, amount) { if (!pit.grain) return; const F = this.goo[pit.kind]; F.near(this.p.x, this.p.z, r, (i, q) => { F.v[i] = Math.min(1, F.v[i] + amount * (1 - q / r)); }); }

  // what the water takes off her clouds it; each colour drifts off to its own side of her
  cloud(v, rgb, n, apart) { if (v <= 0) return; const p = this.p, a = n * 1.2566 + this.time * 0.5, r = apart ? 0.95 : 0.25, x = p.x + Math.cos(a) * r, z = p.z + Math.sin(a) * r, w = r > 0.5 ? 0.8 : 1; this.murk.add(x, z, w, v * 16); for (let c = 0; c < 3; c++) this.dye[c].add(x, z, w, v * 16 * rgb[c] / 255); }      // the five colours sit round her like petals, or they would all run together into mud
  cloudAt(x, z) { const m = this.murk.sample(x, z); return { much: m, rgb: this.dye.map(d => m > 0.001 ? d.sample(x, z) / m * 255 : 0) }; }

  // one footprint, in whatever is on that foot
  print(fell, foot) {
    const c = this.coat, side = this.foot = fell || -this.foot, [s, e] = c.range[PART[(foot ? 'foot' : 'leg') + (side > 0 ? 'L' : 'R')]]; let k = s; for (let q = s; q < e; q++) if (c.world[q * 3 + 1] < c.world[k * 3 + 1]) k = q; this.tracks--;
    const what = c.sand[k] > 0.3 ? 'sand' : c.honey[k] > 0.15 ? 'honey' : null; if (what && this.garden && foot) this.garden.sow(foot[12], foot[14], what === 'honey' ? SUNFLOWER : c.hue[k], { fly: 0.2 }); if (what) this.emit('print', { what, hue: c.hue[k], x: foot ? foot[12] : this.p.x + Math.cos(this.p.yaw) * 0.12 * side, z: foot ? foot[14] : this.p.z - Math.sin(this.p.yaw) * 0.12 * side, yaw: this.p.yaw, left: this.tracks / 18 });
  }

  // what flies off her when she shakes herself or lands from a jump comes up as flowers, where it falls on grass: n seeds, r0 to r1 away from her, over so many seconds
  scatter(n, r0, r1, over) {
    if (!this.garden || this.trip) return 0; const c = this.coat, p = this.p, turn = this.rnd() * 6.283; let sown = 0;
    for (let i = 0; i < n; i++) {
      const y = p.y + (i * 7 % n + this.rnd()) / n * 1.75; let q = 0, far = 9; for (let k = 0; k < 30; k++) { const o = Math.floor(this.rnd() * c.n), d = Math.abs(c.world[o * 3 + 1] - y); if (d < far) { far = d; q = o; } }      // from head to foot, so that every colour on her gets its turn
      const kind = c.honey[q] > 0.25 ? SUNFLOWER : c.sand[q] > 0.3 ? c.hue[q] : -1; if (kind < 0) continue;      // a bare spot has nothing to give
      const a = turn + (i + this.rnd() * 0.7) / n * 6.283, r = lerp(r0, r1, Math.sqrt(this.rnd())); if (this.garden.sow(p.x + Math.cos(a) * r, p.z + Math.sin(a) * r, kind, { dot: q, go: 0.05 + over * i / n, fly: 0.3 + r * 0.16 })) sown++;
    } return sown;
  }
  // a good shake. If it is only water that flies, the flowers round her drink it.
  shaken() {
    if (!this.garden || this.trip) return; const c = this.coat, p = this.p; if (this.scatter(16, 0.6, 2.1, 0.85) > 3) this.happy = Math.max(this.happy, 1.6);
    if (c.sandy < 0.03 && c.sticky < 0.03) { let wet = 0; for (let i = 0; i < c.n; i += 7) wet += c.wet[i]; if (wet * 7 / c.n > 0.25) { const got = this.garden.water(p.x, p.z, 2.4, this.time + 0.45); if (got.length) { this.happy = Math.max(this.happy, 1.6); this.emit('drink', { list: got.map(f => [f.x, f.z]) }); } } }
  }

  burp() {
    const p = this.p, pit = pitAt(p.x, p.z); if (!pit) return; let best = null;
    for (let i = 0; i < 32; i++) {
      const a = i / 32 * Math.PI * 2, s = Math.sin(a), c = Math.cos(a);
      let d = 0; while (d < 12 && pit.inside(p.x + s * d, p.z + c * d) > -1.0) d += 0.1;
      const x = p.x + s * d, z = p.z + c * d;
      if (poolInside(x, z) > -0.4 || PITS.some(o => o !== pit && o.inside(x, z) > -0.35) || SOLIDS.some(o => Math.hypot(o.x - x, o.z - z) < o.r + 0.9) || groundHeight(x, z) !== 0 || edge(x, z) > -0.5) continue;
      if (!best || d < best.d) best = { d, s, c, a };
    }
    if (!best) return;
    const v = 11.5, g = T.gravity, t = (v + Math.sqrt(Math.max(0, v * v + 2 * g * p.y))) / g;   // how long until she is back down at ground level
    p.vy = v; p.vx = best.s * best.d / t; p.vz = best.c * best.d / t; p.yaw = best.a; p.spit = true; p.goo = 0; p.kind = null; p.grounded = false; this.underT = 0;
    this.goo[pit.kind].add(p.x, p.z, 1.3, 0.3); this.churn(pit, 1.4, 1); this.pose.kick(3); this.happy = 2.5; this.emit('burp', { pit, kind: pit.kind });
  }
}
