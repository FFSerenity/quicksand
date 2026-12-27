// What happens in the game, with no drawing and no sound: test/play.mjs plays this same code in Node.
// step(dt, input) moves everything on; what happened comes back in this.events for the pictures and the sound to follow.
import { T, BODY_H, BODY_R } from './config.js';
import { PITS, POOL, MIDDLE, PLAY_R, SPAWN, SOLIDS, pitAt, poolInside, groundHeight } from './world.js';
import { Field } from './field.js';
import { Coat, Pose } from './body.js';

const clamp = (v, a, b) => Math.min(b, Math.max(a, v)), lerp = (a, b, t) => a + (b - a) * t;
export function seeded(a) { return () => { a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }

export class Sim {
  constructor(seed = 7) {
    this.rnd = seeded(seed);
    this.goo = Object.fromEntries(PITS.map(p => [p.kind, new Field(p.x, p.z, 5.2, 100, p.inside)]));      // the surface of the honey and of the sand
    this.water = new Field(POOL.x, POOL.z, 4.6, 72, poolInside);
    this.murk = new Field(POOL.x, POOL.z, 4.6, 40, poolInside);
    this.coat = new Coat(this.rnd); this.pose = new Pose();
    this.events = []; this.time = 0;
    this.p = { x: SPAWN.x, y: 0, z: SPAWN.z, vx: 0, vy: 0, vz: 0, yaw: SPAWN.yaw, grounded: true, goo: 0, kind: null, water: 0, spit: false };   // goo: how deep she is in honey or sand, kind: which
    this.lag = 0; this.tapT = 9; this.coyote = 0; this.want = 0; this.heldT = 0; this.underT = 0; this.bubbleT = 0; this.stepD = 0; this.air = 0; this.stirred = 0; this.happy = 0; this.drip = 0; this.duck = 0; this.dirty = false; this.murkHoney = 0; this.washing = 0; this.trickle = 0;
    this.gooAt = Object.fromEntries(PITS.map(p => [p.kind, (x, z) => p.level(x, z) + this.goo[p.kind].sample(x, z)]));
    this.waterAt = (x, z) => POOL.y + this.water.sample(x, z);
    this.pose.update(1 / 60, this.body()); this.coat.update(0, this.pose.mats, {}, T, 0);
  }
  body() { const p = this.p; return { x: p.x, y: p.y + this.lag, z: p.z, yaw: p.yaw, speed: Math.hypot(p.vx, p.vz), vy: p.vy, goo: p.goo, water: p.water, grounded: p.grounded, spit: p.spit }; }
  emit(type, data) { this.events.push({ type, x: this.p.x, y: this.p.y, z: this.p.z, ...data }); }

  // Can she stand at (x, z), coming from height y? Looks a body's width ahead, so she stops at a wall instead of in it.
  blocked(x, z, dx, dz, up) {
    const p = this.p, l = Math.hypot(dx, dz) || 1, ax = x + dx / l * BODY_R, az = z + dz / l * BODY_R;
    if (Math.hypot(x - MIDDLE.x, z - MIDDLE.z) > PLAY_R) return Math.hypot(x - MIDDLE.x, z - MIDDLE.z) > Math.hypot(p.x - MIDDLE.x, p.z - MIDDLE.z);
    if (Math.max(groundHeight(x, z), groundHeight(ax, az)) > p.y + up) return true;
    for (const s of SOLIDS) {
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
    this.time += dt;
    const p = this.p, pit = pitAt(p.x, p.z), inPool = poolInside(p.x, p.z) > 0, G = pit ? T[pit.kind] : null;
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
          this.emit('heave', { deep, kind: pit.kind });
        }
      } else if (goo > 0) {                                // shallow enough: out she comes
        p.vy = T.jumpSpeed * G.popJump; this.want = 0; this.tapT = 0; p.grounded = false; this.coyote = 0;
        p.y = Math.max(p.y, pit.level(p.x, p.z) - 0.02); this.pose.kick(2.4); this.pose.push = 1; this.happy = 1.2;
        this.goo[pit.kind].add(p.x, p.z, 0.8, 0.1); this.churn(pit, 0.8, 1); this.emit('pop', { depth: goo, kind: pit.kind });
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
      const sink = lerp(G.sinkShallow, G.sinkDeep, clamp(goo / BODY_H, 0, 1)) * Math.min(1, this.tapT / Math.max(0.01, G.tapHold));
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
      if (!wasGround && wasVy < -3 && !wasGoo && !wasWater) { this.pose.kick(wasVy * 0.35); this.emit('land', { speed: -wasVy }); }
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
        this.pose.kick(-1.6 * k); this.splats = { n: Math.round((at.kind === 'honey' ? 11 : 20) * k), at: 0.12, kind: at.kind, y: at.y };
      }
      this.emit('plunge', { speed: v, kind: at.kind });
    }
    if (this.splats && (this.splats.at -= dt) <= 0) { this.coat.speckle(this.splats.n, this.splats.y, 1.5, this.splats.kind); this.splats = null; }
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
        this.goo[p.kind].add(bx, bz, 0.34, 0.16); this.emit('bubble', { x: bx, z: bz, y: at.level(bx, bz), kind: p.kind });
      }
      if (this.underT > T.burpAfter) this.burp();
    } else this.underT = 0;

    // the surface round her: it sags as she sinks, bulges as she heaves, and slowly closes up again
    if (p.goo > 0 && !p.spit) {
      const F = this.goo[p.kind], pull = clamp(p.vy * 0.07, -0.24, 0.1) - (under ? 0.02 : 0.06), k = 1 - Math.exp(-8 * dt);
      if (p.kind === 'sand') this.churn(at, 0.62, dt * (0.6 + 5 * Math.hypot(p.vx, p.vz)));
      F.near(p.x, p.z, 1.1, (i, q) => {
        const w = q < 0.55 ? 1 : (1 - ((q - 0.55) / 0.55) ** 2) ** 2, to = q < 0.42 ? pull : pull + (0.05 - pull) * Math.min(1, (q - 0.42) / 0.25);
        F.h[i] += (to - F.h[i]) * w * k * F.mask[i];
      });
    }
    if ((this.goo.honey.busy -= dt) > 0) this.goo.honey.ooze(dt, 0.05, 0.36);
    if ((this.goo.sand.busy -= dt) > 0) this.goo.sand.slump(dt, 0.6, 0.3, 0.11);

    // the water round her
    const moving = Math.hypot(p.vx, p.vz);
    if (p.water > 0.1 && p.water < BODY_H + 0.3) {
      this.stirred += dt * (moving * 1.6 + Math.abs(p.vy) * 1.5 + 0.25);
      if (this.stirred > 0.35) { this.stirred = 0; this.water.add(p.x + (this.rnd() - 0.5) * 0.3, p.z + (this.rnd() - 0.5) * 0.3, 0.55, -0.035 - 0.02 * Math.min(2, moving)); }
    }
    this.water.ripple(dt, 2.6, 0.9);

    // steps
    if (p.grounded && moving > 0.6) { this.stepD += moving * dt; if (this.stepD > 1.05) { this.stepD = 0; this.emit('step', { wet: p.water > 0.02, sandy: PITS[1].inside(p.x, p.z) > -1.1 || poolInside(p.x, p.z) > -0.6, honey: this.coat.sticky > 0.03 }); } }
    if (p.goo > 0.15 && moving > 0.15) { this.stepD += dt; if (this.stepD > 0.55) { this.stepD = 0; this.emit('wade', { deep: clamp(p.goo / BODY_H, 0, 1), kind: p.kind }); } }

    // her pose, then the coat on her skin
    this.happy = Math.max(0, this.happy - dt); this.drip = Math.max(0, this.drip - dt);
    this.pose.update(dt, this.body());
    const stir = clamp((moving + Math.abs(p.vy)) / 2.5, 0, 1);
    const kind = p.kind || (p.spit && p.y < 0 && at ? at.kind : null), took = this.coat.update(dt, this.pose.mats, { kind, gooAt: kind ? this.gooAt[kind] : null, waterAt: p.water > 0 ? this.waterAt : null }, T, stir);
    this.washing = took.sand + took.honey;
    if (this.washing > 0) { this.murk.add(p.x, p.z, 1.0, this.washing * 7); this.murkHoney += (took.honey / this.washing - this.murkHoney) * Math.min(1, dt * 2.5); }
    for (const [x, y, z] of this.coat.drops.splice(0)) this.emit('drip', { x, y, z });
    // loose grains fall off a sandy body when it moves; plenty stay on
    this.trickle += dt * this.coat.sandy * (p.kind || p.water > 0.3 ? 0 : 3 + moving * 9 + Math.abs(p.vy) * 6); if (this.trickle > 1) { this.trickle = 0; const q = Math.floor(this.rnd() * this.coat.n); if (this.coat.sand[q] > 0.4) this.emit('trickle', { x: this.coat.world[q * 3], y: this.coat.world[q * 3 + 1], z: this.coat.world[q * 3 + 2] }); }
    this.murk.ooze(dt, 0.16, 0.09);
    for (let i = 0; i < this.murk.h.length; i++) this.murk.h[i] = Math.min(1, this.murk.h[i]);
    const messy = Math.max(this.coat.sandy, this.coat.sticky); if (messy > 0.12) this.dirty = true;           // a little ring of notes when the last of it is off
    if (this.dirty && messy < 0.004 && p.water < 1.5) { this.dirty = false; this.happy = 2; this.emit('clean', {}); }
    this.mood = under || p.water > BODY_H - 0.1 ? 'shut' : p.spit || p.goo > 0.55 || (this.air > 0.35 && p.vy < -3) ? 'oh' : this.happy > 0 || p.water > 0.4 ? 'happy' : 'calm';
    return this.events;
  }

  // sand that has been dug about in: its ripples are gone for a while
  churn(pit, r, amount) { if (pit.kind !== 'sand') return; const F = this.goo.sand; F.near(this.p.x, this.p.z, r, (i, q) => { F.v[i] = Math.min(1, F.v[i] + amount * (1 - q / r)); }); }

  burp() {
    const p = this.p, pit = pitAt(p.x, p.z); if (!pit) return; let best = null;
    for (let i = 0; i < 32; i++) {
      const a = i / 32 * Math.PI * 2, s = Math.sin(a), c = Math.cos(a);
      let d = 0; while (d < 12 && pit.inside(p.x + s * d, p.z + c * d) > -1.0) d += 0.1;
      const x = p.x + s * d, z = p.z + c * d;
      if (poolInside(x, z) > -0.4 || PITS.some(o => o !== pit && o.inside(x, z) > -0.35) || SOLIDS.some(o => Math.hypot(o.x - x, o.z - z) < o.r + 0.9) || groundHeight(x, z) !== 0 || Math.hypot(x - MIDDLE.x, z - MIDDLE.z) > PLAY_R - 0.5) continue;
      if (!best || d < best.d) best = { d, s, c, a };
    }
    if (!best) return;
    const v = 11.5, g = T.gravity, t = (v + Math.sqrt(Math.max(0, v * v + 2 * g * p.y))) / g;   // how long until she is back down at ground level
    p.vy = v; p.vx = best.s * best.d / t; p.vz = best.c * best.d / t; p.yaw = best.a; p.spit = true; p.goo = 0; p.kind = null; p.grounded = false; this.underT = 0;
    this.goo[pit.kind].add(p.x, p.z, 1.3, 0.3); this.churn(pit, 1.4, 1); this.pose.kick(3); this.happy = 2.5; this.emit('burp', { kind: pit.kind });
  }
}
