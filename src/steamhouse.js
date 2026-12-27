// The steam house in the meadow: the model, the parts of it that move, its smoke and lights, and what the cannon shows while she aims.
// The model comes from tools/build-steamhouse.mjs; the gear, the hand wheel and the armillary sphere are built here so that they can turn.
import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { MeshoptDecoder } from 'three/examples/jsm/libs/meshopt_decoder.module.js';
import { HOUSE, POOL, PITS } from './world.js';
import { C, glsl, extend } from './look.js';

const GOLD = '#d39a45';

export class SteamHouse {
  constructor(look) {
    this.look = look; this.sim = look.sim; this.scene = look.scene; this.shake = 0; this.glow = { value: 1 }; this.wind = 0; this.fast = 0;
    const g = this.group = new THREE.Group(); g.position.set(HOUSE.x, HOUSE.floor * HOUSE.s - 0.04, HOUSE.z); g.rotation.y = HOUSE.turn; g.scale.setScalar(HOUSE.s); g.visible = false; this.scene.add(g);
    this.metal = new THREE.MeshStandardMaterial({ color: GOLD, metalness: 0.45, roughness: 0.38, envMap: look.shine, envMapIntensity: 1.1 });
    this.parts(); this.smoke(); this.hatch(); this.aiming();
    const l = new GLTFLoader(); l.setMeshoptDecoder(MeshoptDecoder); l.load('assets/steamhouse.glb', m => this.arrive(m), undefined, e => console.warn('steam house', e));
  }

  arrive(gltf) {
    const g = this.group, house = gltf.scene.getObjectByName('house'), vane = gltf.scene.getObjectByName('vane'); g.add(gltf.scene); gltf.scene.updateMatrixWorld(true);
    // the fish turns about its post
    const post = this.vane = new THREE.Group(); post.position.set(0.724, -0.086, 0.459); g.add(post); post.updateMatrixWorld(true); post.attach(vane);
    const hm = house.isMesh ? house : house.getObjectByProperty('isMesh', true), vm = vane.isMesh ? vane : vane.getObjectByProperty('isMesh', true);
    // how far each corner of the flag is from its pole: the cloth moves, the pole doesn't
    const p = hm.geometry.attributes.position, flag = new Float32Array(p.count), v = new THREE.Vector3(), to = new THREE.Matrix4().copy(g.matrixWorld).invert().multiply(hm.matrixWorld), pole = [0.303, 0.297];
    for (let i = 0; i < p.count; i++) { v.fromBufferAttribute(p, i).applyMatrix4(to); if (v.y > 0.515 && v.y < 0.645 && v.x < 0.30 && v.x > 0.17 && v.z > 0.02 && v.z < 0.33) flag[i] = Math.max(0, Math.hypot(v.x - pole[0], v.z - pole[1]) - 0.018); }
    hm.geometry.setAttribute('aFlag', new THREE.BufferAttribute(flag, 1));
    const unit = new THREE.Vector3().setFromMatrixScale(to), maps = hm.material, base = { map: maps.map, normalMap: maps.normalMap, roughnessMap: maps.roughnessMap, metalnessMap: maps.metalnessMap, metalness: 0.5, roughness: 1, envMap: this.look.shine, envMapIntensity: 0.9 }; if (base.map) base.map.anisotropy = 4;
    // the map is painted dark and strong; here it is lifted towards the soft colours round it, and what is window or clock face glows
    const color = `vec3 raw = diffuseColor.rgb; float lamp = smoothstep(.24, .36, raw.b) * smoothstep(.50, .66, raw.r) * smoothstep(.02, .10, raw.r - raw.b); diffuseColor.rgb = pow(raw, vec3(.80)) * vec3(1.16, 1.12, 1.10);`;
    const mat = flagged => extend(new THREE.MeshStandardMaterial(base), { key: flagged ? 'steam' : 'vane', uniforms: { uGlow: this.glow }, vPars: flagged ? 'attribute float aFlag; uniform float uTime;' : '', vMain: flagged ? `transformed += vec3(.6, 0., .8) * sin(uTime * 5. - aFlag * 38.) * aFlag * .16 / ${unit.x.toFixed(6)}; transformed.y += sin(uTime * 3.7 - aFlag * 25.) * aFlag * .05 / ${unit.y.toFixed(6)};` : '',
      fPars: 'uniform float uGlow;', color, end: `outgoingLight += diffuseColor.rgb * vec3(.10, .11, .14) + ${glsl('#ffd98a')} * lamp * (.42 + .10 * sin(uTime * 2.3 + raw.g * 40.)) * uGlow;` });
    hm.material = mat(true); vm.material = mat(false); for (const m of [hm, vm]) { m.castShadow = m.receiveShadow = true; }
    // A position-only reduction of the hull. Keep the moving parts' own
    // shadows, and keep the original hull casting until the proxy is ready.
    new GLTFLoader().load('assets/house-shadow.glb', shadow => {
      const proxy = shadow.scene.getObjectByName('HouseShadow');
      if (!proxy?.isMesh) return;
      this.look.sun.shadow.camera.layers.enable(1);
      proxy.layers.set(1);
      proxy.castShadow = true;
      g.add(shadow.scene);
      hm.castShadow = false;
    }, undefined, e => console.warn('Using full house shadow', e));
    g.visible = true; this.t0 = this.sim.time;
  }

  // Gear and wheel stand where the model's own ones were, a little in front of the teal posts; the sphere on its dome.
  parts() {
    const add = (m, p) => { m.castShadow = true; m.receiveShadow = true; p.add(m); return m; }, G = this.metal, blue = new THREE.MeshStandardMaterial({ color: '#2b6f92', roughness: 0.45, metalness: 0.3 });
    const wheel = (r, teeth, spokes, thick, rim) => { const o = new THREE.Group(), s = new THREE.Shape(), n = teeth * 4; if (teeth) for (let i = 0; i < n; i++) { const a = (i + (i % 4 === 0 ? 0.12 : i % 4 === 1 ? -0.12 : 0)) / n * Math.PI * 2, R = i % 4 < 2 ? r : r * 0.885; s[i ? 'lineTo' : 'moveTo'](Math.cos(a) * R, Math.sin(a) * R); } else s.absarc(0, 0, r, 0, Math.PI * 2);
      s.closePath(); const h = new THREE.Path(); h.absarc(0, 0, r * rim, 0, Math.PI * 2, true); s.holes.push(h); const e = new THREE.ExtrudeGeometry(s, { depth: thick, bevelEnabled: true, bevelSize: r * 0.012, bevelThickness: r * 0.012, bevelSegments: 1, curveSegments: 28 }); e.translate(0, 0, -thick / 2); add(new THREE.Mesh(e, G), o);
      const k = new THREE.BoxGeometry(r * rim * 1.02, r * 0.075, thick * 0.62); k.translate(r * rim * 0.51, 0, 0); const im = new THREE.InstancedMesh(k, G, spokes), M = new THREE.Matrix4(); for (let i = 0; i < spokes; i++) im.setMatrixAt(i, M.makeRotationZ(i / spokes * Math.PI * 2)); add(im, o); return o; };
    const g = this.gear = wheel(0.193, 26, 12, 0.026, 0.735); g.position.set(0.205, -0.5, 0.522); this.group.add(g);
    const ring = add(new THREE.Mesh(new THREE.TorusGeometry(0.119, 0.0042, 6, 48), this.metal), g); ring.position.z = 0.006; const hub = add(new THREE.Mesh(new THREE.CylinderGeometry(0.041, 0.046, 0.046, 20), this.metal), g); hub.rotation.x = Math.PI / 2; hub.position.z = 0.006; const nut = add(new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.024, 0.03, 8), blue), g); nut.rotation.x = Math.PI / 2; nut.position.z = 0.036;
    const w = this.wheel = wheel(0.052, 0, 6, 0.012, 0.80); w.position.set(0.012, -0.612, 0.522); this.group.add(w); const wh = add(new THREE.Mesh(new THREE.SphereGeometry(0.011, 10, 8), this.metal), w); wh.scale.z = 1.4;
    // armillary sphere: rings within rings, each on its own axis, round a red sun
    const o = this.orrery = new THREE.Group(); o.position.set(0.24, 0.497, -0.193); this.group.add(o); this.rings = [0.140, 0.118, 0.098].map((r, i) => { const m = add(new THREE.Mesh(new THREE.TorusGeometry(r, 0.0048, 7, 52), this.metal), o); m.userData.a = i; for (const s of [1, -1]) { const b = add(new THREE.Mesh(new THREE.SphereGeometry(0.009, 8, 6), i === 1 ? new THREE.MeshStandardMaterial({ color: '#d8403a', roughness: 0.4 }) : this.metal), m); b.position.set(r * s, 0, 0); } return m; });
    add(new THREE.Mesh(new THREE.SphereGeometry(0.030, 18, 14), new THREE.MeshStandardMaterial({ color: '#e2402f', roughness: 0.25, envMap: this.look.shine, emissive: '#6a1208', emissiveIntensity: 0.5 })), o); const rod = add(new THREE.Mesh(new THREE.CylinderGeometry(0.0045, 0.0045, 0.30, 8), this.metal), o); rod.rotation.z = 0.41; const stem = add(new THREE.Mesh(new THREE.CylinderGeometry(0.007, 0.018, 0.075, 12), this.metal), o); stem.position.y = -0.118; const base = add(new THREE.Mesh(new THREE.SphereGeometry(0.030, 14, 10), this.metal), o); base.position.y = -0.150; base.scale.y = 0.6;
  }

  // Cotton-wool smoke: round puffs that swell, drift off with the wind and shrink away
  smoke() {
    const N = this.puffN = 60, mat = extend(new THREE.MeshLambertMaterial({ color: '#ffffff' }), { key: 'puff', vPars: 'varying vec3 vP;', vMain: 'vP = position;', fPars: 'varying vec3 vP;', color: 'diffuseColor.rgb *= mix(vec3(.62, .70, .84), vec3(.96, .95, .93), smoothstep(-.9, .7, vP.y + vP.x * -.4));', end: 'outgoingLight = outgoingLight * .62 + diffuseColor.rgb * .26;' });
    const geo = new THREE.IcosahedronGeometry(1, 2), p = geo.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), z = p.getZ(i), k = 1 + 0.09 * Math.sin(x * 5 + y * 3) + 0.08 * Math.sin(z * 6 - y * 4 + 1); p.setXYZ(i, x * k, y * k, z * k); } this.puffs = new THREE.InstancedMesh(this.look.weld(geo), mat, N); this.puffs.frustumCulled = false; this.puffs.count = 0; this.scene.add(this.puffs); this.pf = Array.from({ length: N }, () => ({ life: 0 })); this.pi = 0; this.due = HOUSE.chimneys.map((_, i) => i * 0.4); this.mouths = HOUSE.chimneys.map(([x, y, z, r]) => ({ ...HOUSE.at(x, y, z), r: r * HOUSE.s }));
  }
  puff(x, y, z, vx, vy, vz, r, life, grow = 1.5) { this.pi = (this.pi + 1) % this.puffN; Object.assign(this.pf[this.pi], { x, y, z, vx, vy, vz, r, life, max: life, grow, a: Math.random() * 6 }); }

  // The way in: a brass rim round a dark hole, with a pipe to the house, and an arrow bobbing over it
  hatch() {
    const H = HOUSE.hatch, o = new THREE.Group(); o.position.set(H.x, 0, H.z); o.rotation.y = HOUSE.turn; this.scene.add(o); const add = (g, m, x = 0, y = 0, z = 0) => { const q = new THREE.Mesh(g, m); q.position.set(x, y, z); q.castShadow = q.receiveShadow = true; o.add(q); return q; }, teal = new THREE.MeshStandardMaterial({ color: '#2f8f94', roughness: 0.5, metalness: 0.2, envMap: this.look.shine });
    const rim = add(new THREE.TorusGeometry(0.80, 0.105, 12, 40), this.metal, 0, 0.09, 0); rim.rotation.x = Math.PI / 2; const apron = add(new THREE.CylinderGeometry(0.98, 1.08, 0.10, 40), teal, 0, 0.03, 0); apron.castShadow = false; const hole = add(new THREE.CircleGeometry(0.78, 36), new THREE.MeshBasicMaterial({ color: '#171018' }), 0, 0.088, 0); hole.rotation.x = -Math.PI / 2;
    for (let i = 0; i < 10; i++) { const a = i / 10 * 6.2832; add(new THREE.SphereGeometry(0.045, 8, 6), this.metal, Math.cos(a) * 0.97, 0.10, Math.sin(a) * 0.97); }
    // the pipe: out of the back of the hatch and into the house
    const path = new THREE.CatmullRomCurve3([[0, -0.1, -0.85], [0, 0.42, -1.15], [0, 0.62, -1.55], [0, 0.62, -2.3], [0, 0.62, -3.0]].map(v => new THREE.Vector3(...v))); add(new THREE.TubeGeometry(path, 24, 0.33, 14), teal); for (const t of [0.12, 0.5, 0.8]) { const c = add(new THREE.TorusGeometry(0.345, 0.05, 9, 24), this.metal); c.position.copy(path.getPointAt(t)); c.lookAt(o.localToWorld(path.getPointAt(t).add(path.getTangentAt(t)))); }
    const s = new THREE.Shape(); [[0, -0.34], [0.36, 0.04], [0.15, 0.04], [0.15, 0.36], [-0.15, 0.36], [-0.15, 0.04], [-0.36, 0.04]].forEach(([x, y], i) => s[i ? 'lineTo' : 'moveTo'](x, y)); s.closePath(); const e = new THREE.ExtrudeGeometry(s, { depth: 0.12, bevelEnabled: true, bevelSize: 0.035, bevelThickness: 0.035, bevelSegments: 3 }); e.translate(0, 0, -0.06); this.arrow = new THREE.Mesh(e, new THREE.MeshStandardMaterial({ color: '#ffcf4a', roughness: 0.4, emissive: '#c97a10', emissiveIntensity: 0.55 })); this.arrow.castShadow = true; this.arrow.position.set(H.x, 1.9, H.z); this.scene.add(this.arrow);
  }

  // While she aims: dots along the way she will fly, and a ring on the pool she will land in
  aiming() {
    this.dots = new THREE.InstancedMesh(new THREE.SphereGeometry(1, 10, 8), new THREE.MeshBasicMaterial({ color: '#fff7dc' }), 26); this.dots.frustumCulled = false; this.dots.visible = false; this.scene.add(this.dots);
    const m = new THREE.MeshBasicMaterial({ color: '#fff3c0', transparent: true, opacity: 0.9, depthWrite: false }); this.ring = new THREE.Group(); for (const [a, b] of [[0.95, 1.18], [0.42, 0.58]]) { const q = new THREE.Mesh(new THREE.RingGeometry(a, b, 48), m); q.rotation.x = -Math.PI / 2; this.ring.add(q); } this.ring.visible = false; this.ring.renderOrder = 4; this.ring.children.forEach(c => { c.renderOrder = 4; }); this.scene.add(this.ring);
  }

  happened(e) {
    const M = HOUSE.mouth, r = () => Math.random() - 0.5;
    if (e.type === 'suck') { this.look.spray(3, 18, e.x, 0.2, e.z, 0.5, 0.5, 1.6, 0.05, 0.6, [C('#ffffff'), C('#ffe9b0')]); this.fast = 1; }
    if (e.type === 'rumble') this.shake = 0.6; if (e.type === 'peek') { this.shake = 0; for (let i = 0; i < 5; i++) this.puff(M.x + r() * 0.6, M.y + 0.1, M.z + r() * 0.6, r() * 1.6, 1 + Math.random(), r() * 1.6, 0.20, 1.0, 1.0); }
    if (e.type === 'fuse') { this.shake = 0.35; for (const m of this.mouths) for (let i = 0; i < 2; i++) this.puff(m.x, m.y, m.z, r(), 2.4, r(), m.r * 0.7, 1.4, 1.6); }
    if (e.type === 'boom') { this.shake = 1; for (let i = 0; i < 20; i++) { const a = i / 20 * 6.283, v = 2.4 + Math.random() * 1.8; this.puff(e.x, e.y + 0.1, e.z, Math.cos(a) * v, 0.7 + Math.random() * 1.8, Math.sin(a) * v, 0.34 + Math.random() * 0.2, 1.5 + Math.random() * 0.7, 1.4); } this.look.spray(3, 40, e.x, e.y + 0.3, e.z, 0.3, 3.2, 5, 0.09, 1.0, [C('#ffd257'), C('#ff9a3c'), C('#fff6d8')]); }
  }

  draw(dt) {
    const s = this.sim, t = s.time, c = s.cannon, M = new THREE.Matrix4(), g = this.group; this.shake = Math.max(0, this.shake - dt * 1.4); this.fast += ((c ? 1 : 0) - this.fast) * (1 - Math.exp(-2 * dt));
    // it settles into the meadow with a small bounce the moment it is there; it shudders when the cannon works
    const grow = g.visible ? Math.min(1, (t - this.t0) / 0.7) : 0, up = 1 - Math.pow(1 - grow, 3) * Math.cos(grow * 5), j = this.shake * 0.02; g.scale.set(HOUSE.s, HOUSE.s * Math.max(0.01, up), HOUSE.s); g.position.y = (HOUSE.floor * HOUSE.s) * Math.max(0.01, up) - 0.04; g.rotation.set(Math.sin(t * 47) * j * 0.5, HOUSE.turn, Math.sin(t * 53 + 1) * j);
    this.spin = (this.spin || 0) + dt * (0.32 + 2.6 * this.fast); this.gear.rotation.z = -this.spin; this.wheel.rotation.z = this.spin * 3.4;
    this.rings.forEach((r, i) => { r.rotation.set(1.571 + Math.sin(t * 0.21 + i) * 0.35 * i + i * 0.6, this.spin * [0.8, -1.2, 1.7][i] + i, 0); }); if (this.vane) { this.wind += (Math.sin(t * 0.23) * 1.1 + Math.sin(t * 0.61 + 2) * 0.5 - this.wind) * (1 - Math.exp(-1.2 * dt)); this.vane.rotation.y = this.wind + Math.sin(t * 2.1) * 0.05; }
    this.glow.value = 1 + 0.8 * this.fast; this.metal.emissiveIntensity = 0;
    // smoke
    if (g.visible) this.mouths.forEach((m, i) => { if (c && (i === 0 || c.phase === 'aim')) return;      // nothing in the way while she looks round
      if ((this.due[i] -= dt * (1 + 2.5 * this.fast)) < 0) { this.due[i] = [1.7, 1.3, 1.1, 1.0][i] * (0.7 + Math.random() * 0.6); this.puff(m.x, m.y - 0.05, m.z, 0.15, 0.95 + Math.random() * 0.35, -0.05, m.r * (0.42 + Math.random() * 0.2), 3.6 + Math.random() * 1.6, 1.6); } });
    let active = 0;
    this.pf.forEach(p => {
      if (p.life <= 0) return;
      p.life -= dt;
      if (p.life <= 0) return;
      const q = 1 - Math.max(0, p.life) / p.max, f = Math.exp(-1.1 * dt); p.vx = p.vx * f + 0.42 * dt; p.vz = p.vz * f - 0.10 * dt; p.vy = p.vy * f + 0.42 * dt; p.x += p.vx * dt; p.y += p.vy * dt; p.z += p.vz * dt; const k = p.r * (0.45 + p.grow * Math.sqrt(q)) * Math.min(1, q * 9) * Math.min(1, (1 - q) * 2.6); M.makeRotationY(p.a + t * 0.2).scale(new THREE.Vector3(k, k * 0.92, k)).setPosition(p.x, p.y, p.z);
      this.puffs.setMatrixAt(active++, M);
    });
    this.puffs.count = active;
    if (active) this.puffs.instanceMatrix.needsUpdate = true;
    // the arrow, the dots, the ring
    this.arrow.visible = !c && g.visible; this.arrow.position.y = 1.75 + Math.abs(Math.sin(t * 2.6)) * 0.32; this.arrow.rotation.y = t * 1.3;
    const on = !!c && c.phase === 'aim' && c.t > 0.3; this.dots.visible = this.ring.visible = on; if (c && c.phase === 'fly') this.ring.visible = true;
    if (this.ring.visible) { const q = c.target, y = (q.level ? q.level(q.x, q.z) : POOL.y) + 0.07, k = 1.15 + 0.12 * Math.sin(t * 6); this.ring.position.set(q.x, y, q.z); this.ring.scale.set(k, 1, k); this.ring.rotation.y = t * 0.6; }
    if (on) { const a = s.shot(c.target), G = -(2 * (a.vy * a.time + a.y + 0.1)) / (a.time * a.time); for (let i = 0; i < 26; i++) { const u = ((i + (t * 1.6) % 1) / 26) * a.time, k = 0.075 * Math.min(1, u * 3) * Math.min(1, (a.time - u) * 4 + 0.3); this.dots.setMatrixAt(i, M.makeScale(k, k, k).setPosition(a.x + a.vx * u, a.y + a.vy * u + 0.5 * G * u * u, a.z + a.vz * u)); } this.dots.instanceMatrix.needsUpdate = true; }
    if (c && c.phase === "fly" && c.t > 0.12 && Math.random() < dt * 24) { const p = s.p, b = 0.13; this.puff(p.x - p.vx * b + (Math.random() - 0.5) * 0.25, p.y + 0.5 - p.vy * b, p.z - p.vz * b + (Math.random() - 0.5) * 0.25, 0, 0.1, 0, 0.10, 0.8, 0.8); }
  }
}
