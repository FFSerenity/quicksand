// The storybook look: soft light, a painted sky, misty mountains, thick grass and flowers, fluffy trees, and a rounder girl.
// It keeps the pools, the splashes and the coat from Look and replaces the world around them.
import * as THREE from 'three';
import { Look, C, glsl, f2, extend, uTime } from './look.js';
import { HONEY, SAND, RAINBOW, POOL, HOUSE, HUES, MIDDLE, PLAY_R, TREES, ROCKS, COMBS, SPAWN, sandInside, poolInside, groundHeight } from './world.js';
import { PARTS, PART, FACES, ATLAS, skinAt } from './body.js';
import { seeded } from './sim.js';
import { SteamHouse } from './steamhouse.js';
import { Cave } from './cave.js';

const lerp = (a, b, t) => a + (b - a) * t, clamp = (v, a, b) => Math.min(b, Math.max(a, v)), step = (a, b, x) => { const t = clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
const HAZE = '#bfdcea';
// smooth noise for placing things: 0..1
const lattice = (() => { const r = seeded(404), t = Float32Array.from({ length: 4096 }, r); return (i, j) => t[((i & 63) << 6) | (j & 63)]; })();
const noise = (x, y) => { const i = Math.floor(x), j = Math.floor(y), a = step(0, 1, x - i), b = step(0, 1, y - j); return lerp(lerp(lattice(i, j), lattice(i + 1, j), a), lerp(lattice(i, j + 1), lattice(i + 1, j + 1), a), b); };
const fbm = (x, y, n = 4) => { let s = 0, w = 0.5, t = 0; for (let k = 0; k < n; k++) { s += noise(x, y) * w; t += w; w *= 0.5; x = x * 2.03 + 11.3; y = y * 2.03 + 4.7; } return s / t; };

// The trodden path from where she starts, between the pools, to the water. 1 in the middle of it.
const WAY = [[5.6, 19], [5.0, 12.5], [5.4, 7], [5.75, 2.5], [5.5, -1.5], [5.3, -5]];
const path = (x, z) => { let m = 9; for (let i = 1; i < WAY.length; i++) { const [ax, az] = WAY[i - 1], [bx, bz] = WAY[i], dx = bx - ax, dz = bz - az, t = clamp(((x - ax) * dx + (z - az) * dz) / (dx * dx + dz * dz), 0, 1); m = Math.min(m, Math.hypot(x - ax - dx * t, z - az - dz * t)); } return step(0.95, 0.35, m + (noise(x * 1.3, z * 1.3) - 0.5) * 0.55); };
const banks = (x, z) => Math.max(HONEY.inside(x, z) + 1.1, sandInside(x, z) + 1.35, poolInside(x, z) + 0.75, 1.25 - Math.hypot(x - HOUSE.hatch.x, z - HOUSE.hatch.z), ...HOUSE.walls.map(w => w.r + 0.12 - Math.hypot(x - w.x, z - w.z)));      // > 0: on somebody's bank or under the house, nothing grows
const lavender = (x, z) => step(0.56, 0.66, fbm(x * 0.13 + 3, z * 0.13 + 8, 3)) * step(-1.1, -2.2, Math.max(HONEY.inside(x, z), sandInside(x, z), poolInside(x, z))) * (1 - path(x, z));

// plants all sway in the same wind and lean away from her
const WIND = `
uniform vec3 uWho; uniform float uTime;
vec3 blow(vec3 at, float t, float stiff) {
  float g = sin(uTime * 1.5 + at.x * .45 + at.z * .3) * .5 + sin(uTime * 2.7 + at.x * 1.1 - at.z * .8) * .25 + sin(uTime * .6 + at.x * .12) * .6; vec2 o = vec2(.8, .35) * g * .10 * t * t * stiff;
  vec2 d = at.xz - uWho.xz; float l = length(d), near = smoothstep(.75, .15, l) * step(abs(uWho.y - at.y), 1.2); o += d / max(l, .05) * near * .22 * t; return vec3(o.x, -dot(o, o) * 1.2 - near * t * .07, o.y);
}
// the same push, turned into the plant's own directions
vec3 mine(mat4 m, vec3 v) { mat3 r = mat3(m); return transpose(r) * v / dot(r[0], r[0]); }`;

export class Painted extends Look {
  get lawn() { return `vec4 nA = texture2D(uNoise, vW.xz * .11), nB = texture2D(uNoise, vW.xz * .9), nC = texture2D(uNoise, vW.xz * .43 + .3);
        vec3 grass = mix(${glsl('#4c8a34')}, ${glsl('#7fb044')}, smoothstep(.3, .7, nA.r)); grass = mix(grass, ${glsl('#a5b84e')}, smoothstep(.55, .75, nA.a) * .5); grass *= .82 + .36 * nB.g;
        float way = smoothstep(.25, .75, vWay + (nB.r - .5) * .5); grass = mix(grass, mix(${glsl('#b98d5c')}, ${glsl('#dcb987')}, nB.g) * (.85 + .3 * nC.r), way);`; }
  height(x, z) { return Math.hypot(x - MIDDLE.x, z - MIDDLE.z) > PLAY_R + 0.4 ? groundHeight(x, z) : 0; }

  constructor(canvas, sim) { super(canvas, sim); this.steam = new SteamHouse(this); this.cave = new Cave(this); }
  happened(e) { if (e.type === 'arrive') this.cave.happened(e); super.happened(e); if (e.type !== 'arrive') this.cave.happened(e); this.steam.happened(e); }

  // ---- the sky ----
  sky() {
    const W = 2048, H = 640, cv = document.createElement('canvas'); cv.width = W; cv.height = H; const c = cv.getContext('2d'), r = seeded(12);
    const g = c.createLinearGradient(0, 0, 0, H); [[0, '#2f7fd0'], [0.38, '#5aa8e2'], [0.7, '#a5d5ee'], [0.88, '#dcEEF0'], [1, HAZE]].forEach(([a, k]) => g.addColorStop(a, k)); c.fillStyle = g; c.fillRect(0, 0, W, H);
    const puff = (x, y, q, col, a, squash = 0.86) => { for (const o of [0, -W, W]) if (x + o > -q && x + o < W + q) { c.save(); c.translate(x + o, y); c.scale(1, squash); const k = c.createRadialGradient(0, 0, 0, 0, 0, q); k.addColorStop(0, `rgba(${col},${a})`); k.addColorStop(0.62, `rgba(${col},${a * 0.92})`); k.addColorStop(0.86, `rgba(${col},${a * 0.32})`); k.addColorStop(1, `rgba(${col},0)`); c.fillStyle = k; c.beginPath(); c.arc(0, 0, q, 0, 7); c.fill(); c.restore(); } };
    for (let i = 0; i < 46; i++) { const x = r() * W, y = H * (0.12 + r() * 0.5), l = 60 + r() * 220; for (let k = 0; k < 9; k++) puff(x + (k / 8 - 0.5) * l, y + (r() - 0.5) * 10, 14 + r() * 26, '255,255,255', 0.10, 0.28); }      // thin high streaks
    const cloud = (cx, cy, w, tall) => {
      const n = 16 + w / 9 | 0, b = []; for (let i = 0; i < n; i++) { const t = r() * 2 - 1, top = (1 - t * t) * w * tall * (0.55 + 0.6 * r()); b.push([cx + t * w * 0.5, cy - r() * top, w * (0.055 + 0.085 * r() * (1 - Math.abs(t) * 0.55))]); }
      b.sort((p, q) => q[1] - p[1]); for (const [x, y, q] of b) puff(x, y + q * 0.06, q * 1.05, '196,215,239', 0.8); for (const [x, y, q] of b) puff(x - q * 0.06, y - q * 0.12, q * 1.0, '221,232,246', 0.92); for (const [x, y, q] of b) puff(x - q * 0.16, y - q * 0.30, q * 0.80, '255,253,247', 0.96);
      for (let i = 0; i < 7; i++) puff(cx + (i / 6 - 0.5) * w * 1.15, cy + w * 0.05, w * 0.13, '205,228,238', 0.5, 0.35);                       // the foot melts into the haze
    };
    for (let i = 0; i < 15; i++) cloud((i + r() * 0.7) / 15 * W, H * (0.70 + r() * 0.13), 110 + r() * 150, 0.30); for (let i = 0; i < 9; i++) cloud((i + 0.2 + r() * 0.6) / 9 * W, H * (0.50 + r() * 0.22), 190 + r() * 240, 0.36);
    const map = new THREE.CanvasTexture(cv); map.colorSpace = THREE.SRGBColorSpace; map.wrapS = THREE.RepeatWrapping; map.generateMipmaps = false; map.minFilter = THREE.LinearFilter;
    const mat = new THREE.ShaderMaterial({ side: THREE.BackSide, depthWrite: false, fog: false, uniforms: { map: { value: map }, uTime },
      vertexShader: 'varying vec3 d; void main(){ d = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }',
      fragmentShader: `uniform sampler2D map; uniform float uTime; varying vec3 d; void main(){ vec3 n = normalize(d); float el = asin(clamp(n.y, -1., 1.)), a = atan(n.x, -n.z) / 6.283185 + .5 + uTime * .00018; vec3 c = texture2D(map, vec2(a, clamp((el + .06) / 1.31, .002, .998))).rgb;
        c = mix(${glsl(HAZE)}, c, smoothstep(-.05, .05, n.y)); float s = max(0., dot(n, normalize(vec3(-.55, .62, .5)))); c += vec3(1., .86, .6) * (pow(s, 5.) * .16 + pow(s, 500.) * 4.); gl_FragColor = vec4(c, 1.);\n#include <colorspace_fragment>\n}` });
    const dome = this.dome = new THREE.Mesh(new THREE.SphereGeometry(260, 32, 20), mat); dome.renderOrder = -1; this.scene.add(dome);
    const s = new THREE.Scene(); s.add(new THREE.Mesh(new THREE.SphereGeometry(40, 24, 16), mat)); const f = new THREE.Mesh(new THREE.CircleGeometry(40, 24), new THREE.MeshBasicMaterial({ color: 0x9fb46a })); f.rotation.x = -Math.PI / 2; f.position.y = -3; s.add(f);
    const pm = new THREE.PMREMGenerator(this.renderer); this.scene.environment = pm.fromScene(s, 0.02).texture; this.scene.environmentIntensity = 0.62; pm.dispose();
    this.clouds = new THREE.Object3D(); this.scene.fog = new THREE.Fog(new THREE.Color(HAZE), 28, 185); this.camera.far = 320; this.uWho = { value: new THREE.Vector3() };
  }
  lights() { super.lights(); this.sun.color.set('#ffe6bd'); this.sun.intensity = 3.3; for (const o of this.scene.children) if (o.isHemisphereLight) { o.color.set('#c5dcff'); o.groundColor.set('#a9b574'); o.intensity = 0.75; } }

  // ---- the land ----
  ground() {
    this.fineness = 212; super.ground(); const g = this.groundMesh.geometry, p = g.attributes.position, way = new Float32Array(p.count); for (let i = 0; i < p.count; i++) way[i] = path(p.getX(i), p.getZ(i)); g.setAttribute('aWay', new THREE.BufferAttribute(way, 1));
    const m = g.index.array, keep = []; for (let i = 0; i < m.length; i += 3) if (Math.hypot(p.getX(m[i]) - MIDDLE.x, p.getZ(m[i]) - MIDDLE.z) < PLAY_R + 2.6) keep.push(m[i], m[i + 1], m[i + 2]); g.setIndex(keep);
  }
  get groundMore() { return ['attribute float aWay; varying float vWay;', 'vWay = aWay;', 'varying float vWay;']; }

  hills() {
    const A = 150, R = 46, pos = [], idx = []; for (let j = 0; j <= R; j++) for (let i = 0; i <= A; i++) { const d = PLAY_R + 2 + (j / R) ** 1.7 * 92, a = i / A * Math.PI * 2, x = MIDDLE.x + Math.sin(a) * d, z = MIDDLE.z + Math.cos(a) * d; pos.push(x, groundHeight(x, z) - (j < 2 ? 0.03 : 0), z); }
    for (let j = 0; j < R; j++) for (let i = 0; i < A; i++) { const a = j * (A + 1) + i, b = a + A + 1; idx.push(a, b, a + 1, b, b + 1, a + 1); }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx); g.computeVertexNormals();
    const mat = extend(new THREE.MeshLambertMaterial(), { key: 'country', vPars: 'varying vec3 vW;', vMain: 'vW = position;', fPars: 'varying vec3 vW;', color: `
        vec4 a = texture2D(uNoise, vW.xz * .021), b = texture2D(uNoise, vW.xz * .13), c = texture2D(uNoise, vW.xz * .9); vec3 g = mix(${glsl('#5c9a3c')}, ${glsl('#93bd52')}, smoothstep(.3, .7, a.r)); g = mix(g, ${glsl('#b9c464')}, smoothstep(.55, .72, b.r) * .55);
        float far = smoothstep(24., 40., length(vW.xz - vec2(${f2(MIDDLE.x)}, ${f2(MIDDLE.z)})));
        g = mix(g, ${glsl('#8d6fd0')}, smoothstep(.60, .66, a.a + (b.g - .5) * .12) * far * .8); g = mix(g, ${glsl('#e2c45c')}, smoothstep(.62, .67, a.g + (b.r - .5) * .12) * far * .75);      // fields of lavender and of corn
        diffuseColor.rgb = g * (.80 + .3 * c.g + .12 * b.g);` });
    const m = new THREE.Mesh(g, mat); m.receiveShadow = true; this.scene.add(m);
    this.mountains(); this.valley();
  }

  // Three rows of mountains, each paler and bluer than the one before it. The light on them is painted on once, here.
  mountains() {
    const sun = new THREE.Vector3(-0.55, 0.62, 0.5).normalize(), haze = C(HAZE);
    for (const L of [{ R: 118, h: 14, f: 5, base: -7, lo: '#4f8a72', hi: '#83b57c', fog: 0.20, snow: 9, s: 1 }, { R: 160, h: 34, f: 4, base: -8, lo: '#4a75a4', hi: '#86aac8', fog: 0.18, snow: 0.74, s: 5 }, { R: 215, h: 62, f: 3, base: -8, lo: '#5b88bd', hi: '#a3c0dc', fog: 0.36, snow: 0.58, s: 9 }]) {
      const N = 420, M = 16, pos = [], idx = [];
      const ring = (a, k, o) => [Math.cos(a) * k + 20 + o, Math.sin(a) * k + 20 + o * 1.7], crest = a => { const e = 1 - Math.abs(2 * noise(...ring(a, L.f * 0.72, L.s)) - 1), k = 1 - Math.abs(2 * noise(...ring(a, L.f * 2.1, L.s + 9)) - 1), m = noise(...ring(a, L.f * 5.5, L.s + 3)); return L.h * (0.22 + 0.52 * e + 0.24 * k + 0.10 * m); };
      for (let j = 0; j <= M; j++) for (let i = 0; i <= N; i++) { const a = i / N * Math.PI * 2, t = j / M, H = crest(a), [w1, w2] = ring(a, 11, L.s), rough = (fbm(w1 + t * 2.3, w2 - t * 3.1, 3) - 0.5) * (1 - t * 0.6), d = L.R - (1 - t) * H * 0.95 + rough * L.h * 0.42; pos.push(MIDDLE.x + Math.sin(a) * d, L.base + H * t ** 1.15, MIDDLE.z - Math.cos(a) * d); }
      for (let j = 0; j < M; j++) for (let i = 0; i < N; i++) { const a = j * (N + 1) + i, b = a + N + 1; idx.push(a, a + 1, b, b, a + 1, b + 1); }
      const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx); g.computeVertexNormals();
      const n = g.attributes.normal, col = [], lo = C(L.lo), hi = C(L.hi), snow = C('#ffffff'), shade = C('#5d7fae'), q = new THREE.Color(), v = new THREE.Vector3(); let flip = 1; { v.set(n.getX(N * 8), 0, n.getZ(N * 8)); const k = N * 8, inx = MIDDLE.x - pos[k * 3], inz = MIDDLE.z - pos[k * 3 + 2]; if (v.x * inx + v.z * inz < 0) flip = -1; }
      for (let k = 0; k < n.count; k++) { v.set(n.getX(k), n.getY(k), n.getZ(k)).multiplyScalar(flip); const lit = clamp(v.dot(sun) * 0.5 + 0.5, 0, 1), t = Math.floor(k / (N + 1)) / M, up = (pos[k * 3 + 1] - L.base) / L.h; q.copy(lo).lerp(hi, step(0.35, 0.85, lit)); const s = step(L.snow - 0.06, L.snow + 0.08, up + (fbm(...ring((k % (N + 1)) / N * 6.28318, 16, t * 7), 2) - 0.5) * 0.4 + (v.y - 0.5) * 0.25); q.lerp(lit > 0.5 ? snow : C('#c3d6ee'), s * 0.92); q.lerp(shade, (1 - step(0.2, 0.6, lit)) * 0.45); q.lerp(haze, clamp(L.fog + (1 - step(0, 0.6, t)) * 0.45, 0, 1)); col.push(q.r, q.g, q.b); }
      g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3)); const m = new THREE.Mesh(g, new THREE.MeshBasicMaterial({ vertexColors: true, fog: false, side: THREE.DoubleSide })); m.renderOrder = -0.5; this.scene.add(m);
    }
  }

  // What there is to see far off: a lake, a little town, waterfalls, balloons, and woods on the hills
  valley() {
    const M = new THREE.Matrix4(), Q = new THREE.Quaternion(), P = new THREE.Vector3(), S = new THREE.Vector3(), Y = new THREE.Vector3(0, 1, 0), r = seeded(31), fill = (geo, mat, list, shadow) => { const m = new THREE.InstancedMesh(geo, mat, list.length); list.forEach(([x, y, z, a, b, c, col, turn = 0], i) => { m.setMatrixAt(i, M.compose(P.set(x, y, z), Q.setFromAxisAngle(Y, turn), S.set(a, b, c))); m.setColorAt(i, C(col)); }); m.castShadow = !!shadow; this.scene.add(m); return m; };
    const lake = new THREE.Mesh(new THREE.CircleGeometry(30, 48), extend(new THREE.MeshBasicMaterial({ color: '#a9d8e6' }), { key: 'lake', vPars: 'varying vec3 vW;', vMain: 'vW = (modelMatrix * vec4(position, 1.)).xyz;', fPars: 'varying vec3 vW;', color: 'float w = texture2D(uNoise, vec2(vW.x * .05, vW.z * .22) + uTime * vec2(.004, .01)).r; diffuseColor.rgb = mix(diffuseColor.rgb, vec3(1.), smoothstep(.62, .74, w) * .6); diffuseColor.rgb = mix(diffuseColor.rgb, ' + glsl('#6fb4d4') + ', smoothstep(.5, .3, w) * .35);' })); lake.rotation.x = -Math.PI / 2; lake.scale.set(1.5, 0.75, 1); lake.position.set(-3, -2.75, -64); this.scene.add(lake);
    const walls = [], roofs = []; for (let i = 0; i < 74; i++) { const x = -52 + r() * 62, z = -88 - r() * 13, w = 1.9 + r() * 1.3, h = 2.1 + r() * 2.6, y = Math.max(-2.8, groundHeight(x, z)) - 0.2 + (z < -92 ? (-92 - z) * 0.32 : 0), t = (r() - 0.5) * 0.8; walls.push([x, y + h / 2, z, w, h, w, ['#f7e6cc', '#f3d3bf', '#efe3da', '#f6dcb0'][r() * 4 | 0], t]); roofs.push([x, y + h, z, w * 0.86, 1.2 + r() * 0.9, w * 0.86, ['#c9685a', '#d98468', '#b8596a', '#7f8fae'][r() * 4 | 0], t + Math.PI / 4]); }
    { const x = -20, z = -90; walls.push([x, 2.2, z, 2.4, 10, 2.4, '#f3e2cc']); roofs.push([x, 7.2, z, 2.0, 4.4, 2.0, '#5f86a8', Math.PI / 4]); }
    fill(new THREE.BoxGeometry(1, 1, 1), new THREE.MeshLambertMaterial(), walls); const roof = new THREE.ConeGeometry(1, 1, 4); roof.translate(0, 0.5, 0); fill(roof, new THREE.MeshLambertMaterial({ flatShading: true }), roofs);
    // cliffs, with water coming down the front
    const cliff = (x, z, w, h, seed) => { const g = new THREE.CylinderGeometry(w * 0.86, w * 1.1, h, 26, 12), p = g.attributes.position, col = []; for (let i = 0; i < p.count; i++) { const X = p.getX(i), Yy = p.getY(i), Z = p.getZ(i), a = Math.atan2(Z, X), k = 1 + (fbm(Math.cos(a) * 2.2 + seed, Math.sin(a) * 2.2 + Yy * 0.10, 3) - 0.5) * 0.7; p.setXYZ(i, X * k, Yy + (Yy > h * 0.49 ? fbm(X * 0.3 + seed, Z * 0.3, 2) * 1.6 : 0), Z * k); const c = C(Yy > h * 0.36 ? '#79a65a' : '#8fa0a0').lerp(C('#6f8f86'), fbm(a * 3 + seed, Yy * 0.5, 2) * 0.7); col.push(c.r, c.g, c.b); } g.computeVertexNormals(); g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3)); const m = new THREE.Mesh(g, new THREE.MeshLambertMaterial({ vertexColors: true })); m.position.set(x, h / 2 - 4, z); this.scene.add(m); };
    cliff(34, -66, 9, 21, 2); cliff(46, -56, 10, 15, 8); cliff(24, -78, 8, 17, 14);
    const fall = extend(new THREE.MeshBasicMaterial({ transparent: true, depthWrite: false, side: THREE.DoubleSide }), { key: 'fall', vPars: 'varying vec2 vU;', vMain: 'vU = uv;', fPars: 'varying vec2 vU;', color: 'float s = texture2D(uNoise, vec2(vU.x * .55, vU.y * .5 + uTime * .16)).g, e = smoothstep(0., .22, vU.x) * smoothstep(1., .78, vU.x); diffuseColor = vec4(mix(' + glsl('#bfe0ee') + ', vec3(1.), smoothstep(.35, .6, s)), e * (.72 + .28 * s) * smoothstep(0., .1, vU.y + s * .06));' });
    for (const [x, z, w, h, y] of [[31.5, -56.2, 2.6, 17, 5.2], [36.4, -56.6, 1.5, 16, 5], [41.5, -45.6, 2.0, 11, 1.8], [21.5, -69.6, 2.0, 13, 3]]) { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h, 1, 1), fall); m.position.set(x, y, z); m.rotation.y = -0.45; this.scene.add(m); }
    // balloons: gores in two colours, a skirt, a basket
    this.balloons = [[-19, 15, -46, '#e9604f', '#fff0d8', 1], [25, 20, -58, '#f3b13e', '#fff3dc', 1.1], [4, 27, -84, '#5fa8b8', '#fdf0da', 1.2], [-38, 23, 22, '#e988a4', '#fff0e4', 1.1]].map(([x, y, z, a, b, k], n) => {
      const pts = [[0.3, -2.6], [0.55, -2.3], [1.25, -1.35], [1.9, -0.2], [2.12, 0.7], [1.95, 1.6], [1.35, 2.4], [0.6, 2.85], [0.01, 2.95]].map(q => new THREE.Vector2(...q)), g = new THREE.LatheGeometry(new THREE.SplineCurve(pts).getPoints(22), 32).toNonIndexed(), p = g.attributes.position, col = [];
      for (let i = 0; i < p.count; i += 3) { const u = (g.attributes.uv.getX(i) + g.attributes.uv.getX(i + 1) + g.attributes.uv.getX(i + 2)) / 3, h = (p.getY(i) + p.getY(i + 1) + p.getY(i + 2)) / 3, c = C(h > 0.45 && h < 0.95 ? '#c9903a' : Math.floor(u * 16) % 2 ? a : b); for (let q = 0; q < 3; q++) col.push(c.r, c.g, c.b); }
      g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3)); const o = new THREE.Group(); o.add(new THREE.Mesh(g, new THREE.MeshLambertMaterial({ vertexColors: true }))); const bk = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.34, 0.6, 10), new THREE.MeshLambertMaterial({ color: '#8d5f38' })); bk.position.y = -3.9; o.add(bk);
      const rope = new THREE.BufferGeometry(), v = []; for (let q = 0; q < 6; q++) { const t = q / 6 * 6.283; v.push(Math.cos(t) * 0.42, -2.5, Math.sin(t) * 0.42, Math.cos(t) * 0.38, -3.6, Math.sin(t) * 0.38); } rope.setAttribute('position', new THREE.Float32BufferAttribute(v, 3)); o.add(new THREE.LineSegments(rope, new THREE.LineBasicMaterial({ color: '#6d4a30' }))); o.position.set(x, y, z); o.scale.setScalar(k); o.userData = { y, x, n }; this.scene.add(o); return o; });
    // woods: round clumps, darker below
    const wood = [], blobs = (x, z, k, col) => { const y = groundHeight(x, z); wood.push([x, y + k * 0.62, z, k, k * 0.95, k, col, r() * 6], [x + k * 0.62, y + k * 0.42, z + k * 0.25, k * 0.68, k * 0.62, k * 0.68, col, r() * 6], [x - k * 0.5, y + k * 0.4, z - k * 0.35, k * 0.7, k * 0.66, k * 0.7, col, r() * 6]); };
    for (let i = 0; i < 1500 && wood.length < 780; i++) { const a = r() * 6.283, d = 30 + r() * 68, x = MIDDLE.x + Math.sin(a) * d, z = MIDDLE.z + Math.cos(a) * d; if (Math.hypot((x + 3) / 47, (z + 64) / 25) < 1 || (x > -56 && x < 14 && z < -84) || noise(x * 0.07, z * 0.07) < 0.44) continue; blobs(x, z, 1.7 + r() * 1.8, ['#5a9446', '#6ea64c', '#4b8550', '#86b356', '#e8a3b6', '#e9c78a'][Math.min(5, r() * 6.6 | 0) % (r() < 0.8 ? 4 : 6)]); }
    const lump = detail => { const ico = new THREE.IcosahedronGeometry(1, detail), ip = ico.attributes.position; for (let i = 0; i < ip.count; i++) { const x = ip.getX(i), y = ip.getY(i), z = ip.getZ(i), k = 1 + (fbm(x * 2.4 + 5 + z, y * 2.4 + z * 2.4, 3) - 0.5) * 0.5; ip.setXYZ(i, x * k, y * k, z * k); } return ico; }, near = lump(2), far = lump(1);
    const slices = Array.from({ length: 8 }, () => []); for (const w of wood) slices[Math.floor((Math.atan2(w[0] - MIDDLE.x, w[2] - MIDDLE.z) / 6.28319 + 1) * 8) % 8].push(w);
    const woodM = extend(new THREE.MeshLambertMaterial(), { key: 'wood', vPars: 'varying vec3 vP; varying vec3 vN2;', vMain: 'vP = position; vN2 = mat3(instanceMatrix) * normal;', fPars: 'varying vec3 vP; varying vec3 vN2;', bump: 'normal = normalize((viewMatrix * vec4(normalize(vP * vec3(1., 1.3, 1.) + vec3(0., .25, 0.)), 0.)).xyz);', color: 'vec4 t = texture2D(uNoise, vec2(atan(vP.x, vP.z) * .42, vP.y * .55)), t2 = texture2D(uNoise, vP.xz * 1.1 + vP.y * .7); float lf = t.g * .55 + t2.g * .45; diffuseColor.rgb *= mix(.46, 1.24, smoothstep(-.6, .9, vP.y + (lf - .5) * 2.2)) * (.74 + .52 * lf);' }); for (const s of slices) for (const [geo, some] of [[near, s.filter(w => Math.hypot(w[0] - MIDDLE.x, w[2] - MIDDLE.z) < 60)], [far, s.filter(w => Math.hypot(w[0] - MIDDLE.x, w[2] - MIDDLE.z) >= 60)]]) if (some.length) fill(geo, woodM, some).computeBoundingSphere();
  }

  // The rainbow pool: its five colours lie on top of each other like sand in a bottle. On the surface they are stirred into one slow whirl;
  // a dent shows the layers one inside the other.
  quicksand() {
    super.quicksand(); const [a, b, c, d, e] = RAINBOW.layers.map(h => glsl(HUES[h]));
    this.rainbowMesh = this.sandPool(RAINBOW, 'rainbow', `
        vec3 L[5]; L[0] = ${a}; L[1] = ${b}; L[2] = ${c}; L[3] = ${d}; L[4] = ${e}; float dith = (gG.r - .5) * .34 + (n2.g - .5) * .5;
        float w = fract(atan(p.y, p.x) / 6.28318 + rr * .19 + (n1.r - .5) * .42 - uTime * .0035) * 5. + dith; int i = int(mod(w, 5.));
        float g = clamp((vDent - .015) / .20, 0., .999) * 5. + dith * .7; int j = int(clamp(g, 0., 4.9)); float dug = smoothstep(.012, .035, vDent + (gG.r - .5) * .012);
        c = tinted(mix(L[i], L[j], step(.5, dug)) * (.90 + .20 * n2.r));`);
  }

  // ---- close by ----
  plants() {
    this.trees(); this.meadow(); this.stones();
  }

  // Leaves are little cards with a painted sprig on them, stuck all over a few round lumps; the light on them is the light on the lump.
  sprig() {
    const N = 128, cv = document.createElement('canvas'); cv.width = cv.height = N; const c = cv.getContext('2d'), r = seeded(8); c.translate(N / 2, N / 2);
    for (let i = 0; i < 26; i++) { const ring = i < 14 ? 1 : 0.5, a = i * 2.4 + r() * 0.5, d = 38 * ring * (0.75 + 0.35 * r()), l = 15 + r() * 7, w = 7.5 + r() * 3, v = 176 + ring * -20 + r() * 74 | 0; c.save(); c.rotate(a); c.translate(d, 0); c.rotate((r() - 0.5) * 1.1); c.fillStyle = `rgb(${v},${v},${v})`; c.beginPath(); c.moveTo(-l, 0); c.quadraticCurveTo(0, -w * 1.5, l, 0); c.quadraticCurveTo(0, w * 1.5, -l, 0); c.fill(); c.restore(); }
    const t = new THREE.CanvasTexture(cv); t.anisotropy = 4; return t;
  }
  trees() {
    const r = seeded(17), M = new THREE.Matrix4(), Q = new THREE.Quaternion(), P = new THREE.Vector3(), S = new THREE.Vector3(), Y = new THREE.Vector3(0, 1, 0), map = this.sprig();
    const spots = TREES.map((t, i) => [t.x, t.z, t.h * 0.40, ['#7dbb4a', '#ef9fbc', '#67ab50', '#f0b7c9', '#8cc152'][i]]); for (const [x, z, s, c] of [[-13.5, -12, 1.5, '#6fb04a'], [-14, 3, 1.35, '#f3cf94'], [-9.5, 14, 1.5, '#74b54e'], [24, -13, 1.6, '#f0a4be'], [26, 1, 1.5, '#6cae4a'], [21, 14.5, 1.4, '#8fc255'], [2.5, 18.6, 1.4, '#efa6c0'], [13, 20, 1.5, '#6dad4c'], [-17, -5, 1.6, '#64a44c'], [30, -8, 1.7, '#78b651'], [-20, 12, 1.7, '#ee9dbb'], [31, 10, 1.7, '#6aab4b']]) spots.push([x, z, s, c]);
    const leafMat = extend(new THREE.MeshLambertMaterial({ map, alphaTest: 0.42, side: THREE.DoubleSide, alphaToCoverage: true }), { key: 'leaf', uniforms: { uWho: this.uWho }, vPars: 'attribute float aIn; varying float vAo; varying vec3 vUpN;' + WIND, vMain: 'vAo = aIn; vec3 at = (instanceMatrix * vec4(position, 1.)).xyz; float sw = sin(uTime * 1.7 + at.x * 1.3 + at.y * 2.1) * .5 + sin(uTime * 3.1 + at.z * 2.3) * .3; transformed += mine(instanceMatrix, vec3(sw, sw * .4, sw * .5) * .035);', fPars: 'varying float vAo;',
      bump: 'normal = normalize(vNormal);', color: 'diffuseColor.rgb *= mix(vec3(.42, .50, .55), vec3(1.16, 1.12, .98), vAo);' });
    const coreMat = extend(new THREE.MeshLambertMaterial(), { key: 'core', color: 'diffuseColor.rgb *= vec3(.40, .46, .46);' }), barkMat = extend(new THREE.MeshLambertMaterial({ color: '#8a6244' }), { key: 'bark', vPars: 'varying vec3 vP;', vMain: 'vP = position;', fPars: 'varying vec3 vP;', color: 'diffuseColor.rgb *= .62 + .75 * texture2D(uNoise, vec2(atan(vP.x, vP.z) * .35, vP.y * .12)).g;' });
    for (let kind = 0; kind < 3; kind++) {
      const mine = spots.filter((_, i) => i % 3 === kind), lumps = [[0, 2.75, 0, 1.0]]; for (let i = 0; i < 7; i++) { const a = i / 7 * 6.283 + r() * 0.5, d = 0.72 + r() * 0.3; lumps.push([Math.cos(a) * d, 2.15 + r() * 0.75, Math.sin(a) * d, 0.62 + r() * 0.24]); } lumps.push([0.2 - r() * 0.4, 3.45, 0.2 - r() * 0.4, 0.68]);
      const pos = [], nor = [], uv = [], ao = [], idx = [], mid = new THREE.Vector3(0, 2.55, 0), n = new THREE.Vector3(), t = new THREE.Vector3(), b = new THREE.Vector3(), o = new THREE.Vector3(), soft = new THREE.Vector3();
      for (const [lx, ly, lz, lr] of lumps) { const count = 74 * lr | 0; for (let i = 0; i < count; i++) {
        n.set(r() * 2 - 1, r() * 2 - 1, r() * 2 - 1).normalize(); o.set(lx, ly, lz).addScaledVector(n, lr * (0.80 + r() * 0.26)); if (lumps.some(([x, y, z, q]) => (x !== lx || y !== ly) && Math.hypot(o.x - x, o.y - y, o.z - z) < q * 0.74)) continue;
        soft.copy(o).sub(mid).normalize().lerp(n, 0.45).normalize(); t.set(r() - 0.5, r() - 0.5, r() - 0.5).cross(n).normalize(); b.crossVectors(n, t); const lean = (r() - 0.5) * 0.9; t.addScaledVector(n, lean).normalize(); const s = (0.25 + r() * 0.13), k = pos.length / 3, shade = clamp(step(1.5, 3.7, o.y) * 0.65 + step(-0.5, 0.9, soft.dot(this.sunDir)) * 0.5 + (r() - 0.5) * 0.22, 0, 1);
        for (const [u, v] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) { pos.push(o.x + (t.x * u + b.x * v) * s, o.y + (t.y * u + b.y * v) * s, o.z + (t.z * u + b.z * v) * s); nor.push(soft.x, soft.y, soft.z); uv.push(u * 0.5 + 0.5, v * 0.5 + 0.5); ao.push(shade); } idx.push(k, k + 1, k + 2, k, k + 2, k + 3); } }
      const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setAttribute('aIn', new THREE.Float32BufferAttribute(ao, 1)); g.setIndex(idx);
      const core = this.merge(lumps.map(([x, y, z, q]) => { const s = new THREE.IcosahedronGeometry(q * 0.80, 2); s.translate(x, y, z); return s; }));
      const trunk = new THREE.CylinderGeometry(0.13, 0.27, 2.5, 9, 7), tp = trunk.attributes.position; for (let i = 0; i < tp.count; i++) { const h = (tp.getY(i) + 1.25) / 2.5, a = Math.atan2(tp.getZ(i), tp.getX(i)), f = 1 + Math.max(0, 0.22 - h) * 2.4 * (1 + 0.5 * Math.sin(a * 4 + kind)); tp.setXYZ(i, tp.getX(i) * f + Math.sin(h * 3 + kind * 2) * 0.10, tp.getY(i) + 1.2, tp.getZ(i) * f + Math.cos(h * 2.6 + kind) * 0.07); } trunk.computeVertexNormals();
      for (const [geo, mat, cast, tint] of [[g, leafMat, false, true], [core, coreMat, true, true], [trunk, barkMat, true, false]]) { const m = new THREE.InstancedMesh(geo, mat, mine.length); mine.forEach(([x, z, s, col], i) => { m.setMatrixAt(i, M.compose(P.set(x, groundHeight(x, z), z), Q.setFromAxisAngle(Y, i * 1.9 + kind), S.set(s, s, s))); if (tint) m.setColorAt(i, C(col)); }); m.castShadow = cast; m.receiveShadow = true; this.scene.add(m); }
    }
  }
  merge(list) { const pos = [], nor = []; for (let g of list) { if (g.index) g = g.toNonIndexed(); pos.push(...g.attributes.position.array); nor.push(...g.attributes.normal.array); } const o = new THREE.BufferGeometry(); o.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); o.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3)); return o; }
  get sunDir() { return this._sd ||= new THREE.Vector3(-0.55, 0.62, 0.5).normalize(); }

  // Grass and flowers grow in square patches: patches out of sight cost nothing, and far ones are thinned out.
  meadow() {
    const r = seeded(55), up = 'normal = normalize((viewMatrix * vec4(0., 1., 0., 0.)).xyz);', M = new THREE.Matrix4(), Q = new THREE.Quaternion(), P = new THREE.Vector3(), S = new THREE.Vector3(), Y = new THREE.Vector3(0, 1, 0);
    // geometry helpers: a flat blade, given foot, lean and size; t runs from 0 at the root to 1 at the tip
    const make = build => { const pos = [], t = [], tone = [], idx = [], tri = (...v) => { for (const [x, y, z, q, c] of v) { idx.push(pos.length / 3); pos.push(x, y, z); t.push(q); tone.push(c || 0); } }; build(tri); const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(pos.map((_, i) => i % 3 === 1 ? 1 : 0), 3)); g.setAttribute('aT', new THREE.Float32BufferAttribute(t, 1)); g.setAttribute('aTone', new THREE.Float32BufferAttribute(tone, 1)); return g; };
    const blade = (tri, x, z, a, w, h, lean, tone = 0) => { const c = Math.cos(a) * w, s = Math.sin(a) * w, lx = -Math.sin(a) * lean, lz = Math.cos(a) * lean, at = (k, side, q) => [x + c * k * side + lx * q * q, h * q, z + s * k * side + lz * q * q, q, tone]; tri(at(1, -1, 0), at(1, 1, 0), at(0.82, 1, 0.5)); tri(at(1, -1, 0), at(0.82, 1, 0.5), at(0.82, -1, 0.5)); tri(at(0.82, -1, 0.5), at(0.82, 1, 0.5), at(0, 0, 1)); };
    const tuft = make(tri => { for (let i = 0; i < 7; i++) { const a = r() * 6.283, d = Math.sqrt(r()) * 0.16; blade(tri, Math.cos(a) * d, Math.sin(a) * d, r() * 6.283, 0.011 + r() * 0.007, 0.6 + r() * 0.5, (r() - 0.5) * 0.7, r()); } });
    const lav = make(tri => { for (let i = 0; i < 8; i++) { const a = r() * 6.283, d = Math.sqrt(r()) * 0.15, x = Math.cos(a) * d, z = Math.sin(a) * d, h = 0.78 + r() * 0.3, lx = (r() - 0.5) * 0.16, lz = (r() - 0.5) * 0.16; blade(tri, x, z, r() * 6.283, 0.007, h * 0.72, 0.05); for (let q = 0; q < 2; q++) { const y0 = h * (0.48 + q * 0.21), y1 = y0 + h * 0.30, w = 0.029 - q * 0.007, k0 = (y0 / h) ** 2, k1 = (y1 / h) ** 2; for (let e = 0; e < 3; e++) { const p = e / 3 * 6.283 + a, p2 = p + 2.094, ym = y0 + (y1 - y0) * 0.35; tri([x + lx * k0, y0, z + lz * k0, 0.9, 1.0], [x + lx * k1 + Math.cos(p) * w, ym, z + lz * k1 + Math.sin(p) * w, 0.95, 1.3 + q * 0.2], [x + lx * k1 + Math.cos(p2) * w, ym, z + lz * k1 + Math.sin(p2) * w, 0.95, 1.3 + q * 0.2]); tri([x + lx * k1 + Math.cos(p) * w, ym, z + lz * k1 + Math.sin(p) * w, 0.95, 1.4 + q * 0.2], [x + lx * k1, y1, z + lz * k1, 1, 2], [x + lx * k1 + Math.cos(p2) * w, ym, z + lz * k1 + Math.sin(p2) * w, 0.95, 1.4 + q * 0.2]); } } } });
    const lavFar = make(tri => { for (let i = 0; i < 5; i++) { const a = r() * 6.283, d = Math.sqrt(r()) * 0.17, x = Math.cos(a) * d, z = Math.sin(a) * d, h = 0.8 + r() * 0.3, w = 0.040, y0 = h * 0.42, ym = h * 0.62; tri([x - 0.008, 0, z, 0, 0], [x + 0.008, 0, z, 0, 0], [x, y0, z, 0.8, 0]); for (let e = 0; e < 3; e++) { const p = e / 3 * 6.283 + a, p2 = p + 2.094, A = [x + Math.cos(p) * w, ym, z + Math.sin(p) * w, 0.95, 1.5], B = [x + Math.cos(p2) * w, ym, z + Math.sin(p2) * w, 0.95, 1.5]; tri([x, y0, z, 0.9, 1], A, B); tri(A, [x, h, z, 1, 2], B); } } });
    const tuftFar = make(tri => { for (let i = 0; i < 6; i++) { const a = r() * 6.283, d = Math.sqrt(r()) * 0.17, x = Math.cos(a) * d, z = Math.sin(a) * d, t = r() * 6.283, w = 0.017, h = 0.62 + r() * 0.5, q = r(), lx = (r() - 0.5) * 0.35, lz = (r() - 0.5) * 0.35; tri([x - Math.cos(t) * w, 0, z - Math.sin(t) * w, 0, q], [x + Math.cos(t) * w, 0, z + Math.sin(t) * w, 0, q], [x + lx, h, z + lz, 1, q]); } });
    const daisy = make(tri => { blade(tri, 0, 0, 0.4, 0.008, 0.9, 0.04); blade(tri, 0.02, 0, 2, 0.02, 0.4, 0.2); for (let i = 0; i < 8; i++) { const a = i / 8 * 6.283, q = 0.26, w = 0.30, y = 0.9; tri([0, y, 0, 1, 1.05], [Math.cos(a - w) * q * 0.8, y + 0.06, Math.sin(a - w) * q * 0.8, 1, 1.5], [Math.cos(a) * q, y + 0.03, Math.sin(a) * q, 1, 1.7]); tri([0, y, 0, 1, 1.05], [Math.cos(a) * q, y + 0.03, Math.sin(a) * q, 1, 1.7], [Math.cos(a + w) * q * 0.8, y + 0.06, Math.sin(a + w) * q * 0.8, 1, 1.5]); const b = a + 0.39; tri([0, y + 0.10, 0, 1, 3], [Math.cos(a) * 0.075, y + 0.06, Math.sin(a) * 0.075, 1, 3], [Math.cos(b * 1) * 0.075, y + 0.06, Math.sin(b) * 0.075, 1, 3]); } });
    const plant = (key, color) => extend(new THREE.MeshLambertMaterial({ side: THREE.DoubleSide }), { key, uniforms: { uWho: this.uWho }, vPars: 'attribute float aT; attribute float aTone; varying float vT; varying float vTone; varying vec3 vAt;' + WIND, vMain: 'vT = aT; vTone = aTone; vec3 at = instanceMatrix[3].xyz; vAt = at; transformed += mine(instanceMatrix, blow(at, aT, ' + (key === 'lav' ? '1.3' : '1.') + '));', fPars: 'varying float vT; varying float vTone; varying vec3 vAt;', bump: up, color });
    const grassM = plant('tuft', `vec3 tip = diffuseColor.rgb; diffuseColor.rgb = mix(tip * vec3(.42, .52, .40), tip * vec3(1.18, 1.14, .95), vT) * (.86 + .28 * vTone);`);
    const lavM = plant('lav', `diffuseColor.rgb = vTone < .5 ? mix(${glsl('#4b7a3c')}, ${glsl('#7ba65a')}, vT) : mix(${glsl('#6a4bc4')}, ${glsl('#c3a8f6')}, clamp(vTone - 1., 0., 1.)) * diffuseColor.rgb;`), daisyM = plant('daisy', `vec3 petal = diffuseColor.rgb; diffuseColor.rgb = vTone < .5 ? mix(${glsl('#3f7a30')}, ${glsl('#7fae4a')}, vT) : vTone > 2.5 ? ${glsl('#f4b52e')} : petal * mix(.72, 1.05, clamp((vTone - 1.) * 1.4, 0., 1.));`);
    this.patches = []; const lay = (geo, mat, spots, cell, far) => { const cells = new Map(); for (const s of spots) { const k = Math.floor(s[0] / cell) + ',' + Math.floor(s[1] / cell); (cells.get(k) || cells.set(k, []).get(k)).push(s); } for (const list of cells.values()) { list.sort(() => r() - 0.5); const m = new THREE.InstancedMesh(geo, mat, list.length); list.forEach(([x, z, w, h, col], i) => { m.setMatrixAt(i, M.compose(P.set(x, groundHeight(x, z) - 0.01, z), Q.setFromAxisAngle(Y, r() * 6.283), S.set(w, h, w))); m.setColorAt(i, col); }); m.receiveShadow = true; m.computeBoundingSphere(); this.scene.add(m); this.patches.push({ m, all: list.length, far, at: m.boundingSphere.center.clone() }); } };
    const g1 = C('#6faa3e'), g2 = C('#a6cf56'), g3 = C('#d3d46c'), g4 = C('#4f9a4a'), tint = (x, z) => { const n = fbm(x * 0.22, z * 0.22, 3), c = g1.clone().lerp(g2, step(0.3, 0.7, n)); return c.lerp(g3, step(0.58, 0.75, noise(x * 0.35 + 9, z * 0.35)) * 0.6).lerp(g4, step(0.62, 0.8, noise(x * 0.18 + 30, z * 0.18 + 5)) * 0.6); };
    const grass = [], laven = [], flower = [], outer = [], lavOut = [];
    const E = PLAY_R + 2.4; for (let z = MIDDLE.z - E; z < MIDDLE.z + E; z += 0.235) for (let x = MIDDLE.x - E; x < MIDDLE.x + E; x += 0.235) { const X = x + (r() - 0.5) * 0.23, Z = z + (r() - 0.5) * 0.23, d = Math.hypot(X - MIDDLE.x, Z - MIDDLE.z); if (d > E || banks(X, Z) > (noise(X * 2, Z * 2) - 0.5) * 0.35 || path(X, Z) > 0.25 + r() * 0.5) continue; const l = lavender(X, Z); if (r() < l * 0.85) { if (r() < 0.55) laven.push([X, Z, 0.9 + r() * 0.35, 0.40 + r() * 0.17, C('#ffffff').multiplyScalar(0.85 + r() * 0.3)]); continue; } const h = 0.15 + r() * 0.08 + noise(X * 0.5, Z * 0.5) * 0.09; grass.push([X, Z, 0.95 + r() * 0.35, h, tint(X, Z)]); }
    for (let i = 0; i < 9000 && flower.length < 640; i++) { const a = r() * 6.283, d = Math.sqrt(r()) * E, x = MIDDLE.x + Math.cos(a) * d, z = MIDDLE.z + Math.sin(a) * d; if (banks(x, z) > -0.15 || path(x, z) > 0.2 || noise(x * 0.55 + 50, z * 0.55) < 0.56) continue; const s = 0.26 + r() * 0.12; flower.push([x, z, s, 0.26 + r() * 0.14, C(['#ffffff', '#fff6e0', '#ffe27a', '#ff9db4', '#ff8068', '#bcd0ff'][noise(x * 0.4, z * 0.4 + 70) * 7.5 % 6 | 0])]); }
    for (let i = 0; i < 9500; i++) { const a = r() * 6.283, d = PLAY_R + 2.2 + (r() ** 1.35) * 24, x = MIDDLE.x + Math.cos(a) * d, z = MIDDLE.z + Math.sin(a) * d, s = 1.5 + (d - 16) * 0.05; if (fbm(x * 0.13 + 3, z * 0.13 + 8, 3) > 0.6) lavOut.push([x, z, s * 1.1, 0.5 + r() * 0.2, C('#ffffff')]); else outer.push([x, z, s * 1.25, 0.30 + r() * 0.16, tint(x, z)]); }
    lay(tuft, grassM, grass, 6.9, 26); lay(tuftFar, grassM, outer, 21, 60); lay(lav, lavM, laven, 12, 26); lay(lavFar, lavM, lavOut, 21, 60); lay(daisy, daisyM, flower, 17, 30); this.lush = 1;
  }

  stones() {
    const all = { pos: [], nor: [], col: [] }, rock = (x, z, s, seed, flat = 0.72, paint = null) => { const g = new THREE.IcosahedronGeometry(1, s > 0.2 ? 4 : paint ? 2 : 1), p = g.attributes.position, col = [], c = new THREE.Color(); for (let i = 0; i < p.count; i++) { const X = p.getX(i), Yy = p.getY(i), Z = p.getZ(i), k = 0.86 + (fbm(X * 1.3 + seed, Yy * 1.3 + Z * 1.1 + seed, 3) - 0.4) * 0.75; p.setXYZ(i, X * k * s, Math.max(-0.3, Yy) * k * s * flat, Z * k * s); } const f = this.weld(g); const n = f.attributes.normal, q = f.attributes.position; for (let i = 0; i < q.count; i++) { const moss = step(0.55, 0.85, n.getY(i) + (fbm(q.getX(i) * 5 + seed, q.getZ(i) * 5, 2) - 0.5) * 0.7); c.set('#a7a39b').lerp(C('#7d7f86'), fbm(q.getX(i) * 3, q.getY(i) * 6 + seed, 2) * 0.8).lerp(C('#87a951'), moss * 0.85); if (paint) c.copy(paint).multiplyScalar(0.86 + 0.28 * n.getY(i)); col.push(c.r, c.g, c.b); } f.setAttribute('color', new THREE.Float32BufferAttribute(col, 3)); f.rotateY(seed); f.translate(x, 0.02, z); const o = f.toNonIndexed(); all.pos.push(...o.attributes.position.array); all.nor.push(...o.attributes.normal.array); all.col.push(...o.attributes.color.array); };
    ROCKS.forEach((r, i) => { rock(r.x, r.z, r.r * 1.25, i * 3.1 + 1, r.h / r.r * 0.72); rock(r.x + r.r * 1.15, r.z + r.r * 0.5, r.r * 0.5, i * 2.3 + 5); }); const q = seeded(91); for (let i = 0; i < 34; i++) { const a = q() * 6.283, x = SAND.x + Math.cos(a) * 5.3, z = SAND.z + Math.sin(a) * 5.3, k = SAND.inside(x, z); if (k < -0.2 && k > -1.5) rock(x, z, 0.05 + q() * 0.10, i); }
    // round the rainbow pool: painted pebbles, like sweets
    for (let i = 0; i < 46; i++) { const a = i / 46 * 6.283 + q() * 0.08, rr = RAINBOW.r + 0.52 + q() * 0.5, x = RAINBOW.x + Math.cos(a) * rr, z = RAINBOW.z + Math.sin(a) * rr, k = RAINBOW.inside(x, z); if (k < -0.25 && k > -1.3) rock(x, z, 0.10 + q() * 0.09, i + 3, 0.7, C(HUES[RAINBOW.layers[i % 5]]).lerp(C('#ffffff'), 0.18)); }
    { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(all.pos, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(all.nor, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(all.col, 3)); const m = new THREE.Mesh(g, new THREE.MeshLambertMaterial({ vertexColors: true })); m.castShadow = m.receiveShadow = true; this.scene.add(m); }
    // straw beehives on stools
    const pts = []; for (let i = 0; i <= 44; i++) { const t = i / 44, w = Math.sqrt(Math.max(0, 1 - Math.max(0, t * 1.02 - 0.02) ** 2.6)); pts.push(new THREE.Vector2(Math.max(0.001, (0.5 * w) * (1 + 0.055 * Math.abs(Math.sin(t * 22)))), t * 0.86)); } const hive = new THREE.LatheGeometry(pts, 36), straw = extend(new THREE.MeshLambertMaterial({ color: '#e2ac4c' }), { key: 'straw', vPars: 'varying vec3 vP;', vMain: 'vP = position;', fPars: 'varying vec3 vP;', color: 'float turn = atan(vP.x, vP.z); diffuseColor.rgb *= (.70 + .55 * texture2D(uNoise, vec2(turn * 1.6 + vP.y * 3., vP.y * 1.2)).g) * (.72 + .36 * abs(sin(vP.y / .86 * 22.)));' });
    const wood = new THREE.MeshLambertMaterial({ color: '#94683f' }), dark = new THREE.MeshBasicMaterial({ color: '#3a2412' });
    for (const [i, c] of COMBS.entries()) { const s = c.s * (i ? 0.95 : 1.25), o = new THREE.Group(), h = new THREE.Mesh(hive, straw), top = new THREE.Mesh(new THREE.CylinderGeometry(0.56, 0.56, 0.07, 20), wood), hole = new THREE.Mesh(new THREE.CircleGeometry(0.095, 16), dark); h.position.y = 0.42; top.position.y = 0.39; hole.position.set(0, 0.62, 0.522); o.add(h, top, hole); for (let k = 0; k < 4; k++) { const l = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.055, 0.4, 7), wood); l.position.set(Math.cos(k * 1.571 + 0.78) * 0.4, 0.19, Math.sin(k * 1.571 + 0.78) * 0.4); o.add(l); } o.traverse(m => { m.castShadow = m.receiveShadow = true; }); o.position.set(c.x, 0, c.z); o.rotation.y = 0.9 + i * 0.35; o.scale.setScalar(s); this.scene.add(o); }
  }
  weld(g) { const p = g.attributes.position, seen = new Map(), pos = [], idx = []; for (let i = 0; i < p.count; i++) { const k = [p.getX(i), p.getY(i), p.getZ(i)].map(v => Math.round(v * 1e4)).join(); if (!seen.has(k)) { seen.set(k, pos.length / 3); pos.push(p.getX(i), p.getY(i), p.getZ(i)); } idx.push(seen.get(k)); } const o = new THREE.BufferGeometry(); o.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); o.setIndex(idx); o.computeVertexNormals(); return o; }

  bees() { this.beeShape = new THREE.SphereGeometry(0.62, 12, 9); super.bees(); }

  // ---- the girl ----
  // By day she keeps a little light of her own. In the cave she is lit by what glows round her, and the sand and honey on her glow themselves.
  get herLight() { return this.her ||= { uCaveC: { value: new THREE.Color() }, uCaveD: { value: new THREE.Vector3(0, 1, 0) } }; }
  get glow() { return `float rim = pow(1. - clamp(dot(normal, normalize(vViewPosition)), 0., 1.), 3.);
        if (uBelow < .5) outgoingLight += diffuseColor.rgb * (vec3(.13, .14, .17) + vec3(1., .93, .8) * rim * .55);
        else { float w = dot(normal, uCaveD) * .5 + .5; outgoingLight = outgoingLight * .55 + diffuseColor.rgb * uCaveC * (.30 + 1.15 * w * w) + (uCaveC * .6 + vec3(.10, .22, .34)) * rim * .8;
          vec3 own = mix(vec3(.62, .40, .16) * .55, pow(ti.rgb, vec3(2.2)) * .95, ti.a); outgoingLight += own * gCov * (1. - gHon) * (.42 + .75 * smoothstep(.55, .95, gG2.b)) + vec3(1., .52, .07) * gHon * (.30 + .25 * smoothstep(.2, 1.2, gH)); }
        `; }
  // The hair is a shell; in front, below the line of her fringe, it is left out. Two waves make the strands, and at the sides it reaches down past her cheeks.
  get cut() { return ['attribute float aHair; varying vec4 vLock;', 'vLock = vec4(position, aHair);', 'varying vec4 vLock; uniform vec3 uCaveC; uniform vec3 uCaveD;', `
        if (vLock.w > .5 && vLock.z > .02) { float ax = abs(vLock.x), x = vLock.x, line = .015 + .042 * cos(x * 13. + .9) + .020 * abs(sin(x * 27. + .6)) - smoothstep(.185, .285, ax) * .36; if (vLock.y < line) discard; }`]; }
  girl() { super.girl(); this.parts[PART.hair].castShadow = false; }      // (its shadow would not have the opening, and would fall on her face)

  // Her picture is painted from the shape: every dot knows where on her it is, so a stripe is simply "between these two heights".
  skin() {
    const S = this.fine = 7, W = ATLAS.w * S, H = ATLAS.h * S, px = this.skinPx = new Uint8Array(W * H * 4), n = (x, y) => fbm(x * 9 + 3, y * 9 + 5, 2) - 0.5; this.faceTile = ATLAS.tiles.find(t => t.pi === PART.head && t.fi === 4);
    const K = { skin: '#fbd3b0', shirt: '#2fa79c', deep: '#1f8a86', cream: '#fff1da', pants: '#5a62b8', shoe: '#e9695f', sole: '#fff1da', hair: '#5b3422', shine: '#a3663c', tie: '#f0626f' }; for (const k in K) { const v = parseInt(K[k].slice(1), 16); K[k] = [v >> 16, v >> 8 & 255, v & 255]; }
    const mix = (a, b, t) => a.map((v, i) => v + (b[i] - v) * t), e = 0.006, over = (v, at) => step(at - e, at + e, v);
    this.paint = (t, f) => { for (let j = 0; j < t.nv * S; j++) for (let i = 0; i < t.nu * S; i++) { const [c, a] = f(skinAt(PARTS[t.pi], FACES[t.fi], clamp((i - S / 2 + 0.5) / ((t.nu - 1) * S), 0, 1), clamp((j - S / 2 + 0.5) / ((t.nv - 1) * S), 0, 1))), k = ((t.y * S + j) * W + t.x * S + i) * 4; px[k] = c[0]; px[k + 1] = c[1]; px[k + 2] = c[2]; px[k + 3] = a; } };
    const strands = (p, a) => mix(mix(K.hair, K.shine, clamp(0.35 + n(Math.atan2(p[0], p[2]) * 1.5, p[1] * 0.12) * 1.5, 0, 1) * 0.6), K.shine, step(0.10, 0.02, Math.abs(p[1] - a)) * 0.35);
    const coat = { torso: p => { const h = p[1] + 0.3; let c = mix(K.deep, K.shirt, step(0, 0.35, h)); c = mix(c, K.cream, over(h, 0.075) - over(h, 0.115)); c = mix(c, K.cream, over(h, 0.52)); return mix(c, K.cream, p[2] > 0 ? step(0.021, 0.015, Math.hypot(p[0], (h - 0.42) % 0.12 - 0.02)) * over(h, 0.2) : 0); },
      head: () => K.skin, arm: p => { const h = p[1] + 0.23; let c = mix(K.skin, K.shirt, over(h, 0.19)); return mix(c, K.cream, over(h, 0.165) - over(h, 0.20)); }, leg: p => { const h = p[1] + 0.25; let c = mix(K.shoe, K.pants, over(h, 0.145)); c = mix(c, K.cream, over(h, 0.13) - over(h, 0.165)); return mix(K.sole, c, over(h, 0.03)); },
      hair: p => strands(p, 0.16), hairBack: p => strands(p, 0), tai: p => { const h = 0.27 - p[1]; return mix(K.tie, strands(p, 0.03), over(h, 0.085)); } };
    for (const t of ATLAS.tiles) if (t !== this.faceTile) { const name = PARTS[t.pi].name, f = coat[name] || coat[name.slice(0, 3)]; this.paint(t, p => { const c = f(p), g = 1 + n(p[0] + p[2], p[1]) * 0.05; return [[clamp(c[0] * g, 0, 255), clamp(c[1] * g, 0, 255), clamp(c[2] * g, 0, 255)], 255]; }); }
    this.K = K; this.face('calm'); const map = this.skinTex = new THREE.DataTexture(px, W, H); map.colorSpace = THREE.SRGBColorSpace; map.magFilter = map.minFilter = THREE.LinearFilter; map.needsUpdate = true; return map;
  }
  face(mood) {
    if (this.mood === mood) return; this.mood = mood; const K = this.K, mix = (a, b, t) => a.map((v, i) => v + (b[i] - v) * t), in_ = (d, r) => step(r + 0.004, r - 0.004, d), D = [58, 34, 34], B = [126, 74, 44], L = [255, 255, 255], M = [186, 66, 72], T = [246, 134, 134], R = [246, 150, 136], big = mood === 'oh' ? 1.12 : 1;
    const arc = (x, y, cx, cy, r, w, lo, hi) => { const a = Math.atan2(y - cy, x - cx); return a > lo && a < hi ? in_(Math.abs(Math.hypot(x - cx, y - cy) - r), w) : 0; };
    this.paint(this.faceTile, ([x, y]) => {
      let c = mix(K.skin, [255, 226, 200], step(-0.2, 0.25, y) * 0.25), open = 255; const ax = Math.abs(x), s = Math.sign(x) || 1;
      c = mix(c, R, step(0.085, 0.02, Math.hypot((ax - 0.225) * 0.85, y + 0.135)) * 0.62);
      if (mood === 'shut') c = mix(c, D, arc(ax, y, 0.14, -0.045, 0.058, 0.009, 0.35, 2.8));
      else { const ex = (ax - 0.14) / (0.052 * big), ey = (y + 0.035) / (0.078 * big), q = Math.hypot(ex, ey) * 0.06, on = in_(q, 0.06); if (on > 0) { let e = mix(D, B, step(0.2, -0.9, ey)); e = mix(e, L, in_(Math.hypot((x - s * 0.14 + 0.018), y + 0.004), 0.019)); e = mix(e, L, in_(Math.hypot((x - s * 0.14 - 0.018), y + 0.068), 0.009) * 0.85); c = mix(c, e, on); if (on > 0.5) open = 0; } c = mix(c, D, arc(ax, y, 0.143, -0.04, 0.083 * big, 0.0075, 0.45, 2.45)); }
      c = mix(c, K.hair, arc(ax, y, 0.145, mood === 'oh' ? 0.055 : 0.03, 0.075, 0.006, 1.0, 2.1) * 0.75);
      if (mood === 'oh') { const q = Math.hypot(x / 0.034, (y + 0.175) / 0.042) * 0.04; c = mix(c, M, in_(q, 0.04)); c = mix(c, T, in_(q, 0.04) * step(-0.18, -0.205, y)); }
      else if (mood === 'happy') { const q = Math.hypot(x, (y + 0.135)); if (y < -0.135) { c = mix(c, M, in_(q, 0.062)); c = mix(c, T, in_(q, 0.062) * step(-0.165, -0.185, y)); } }
      else c = mix(c, M, arc(x, y, 0, -0.105, 0.058, 0.0065, -2.55, -0.6));
      return [c, open];
    });
    if (this.skinTex) this.skinTex.needsUpdate = true;
  }
  boxFor(p, pi) {
    const pos = [], nor = [], uv = [], cu = [], idx = [], S = this.fine, a3 = new THREE.Vector3(), b3 = new THREE.Vector3();
    for (const t of ATLAS.tiles) if (t.pi === pi) {
      const f = FACES[t.fi], su = Math.max(8, Math.round(t.nu * 1.3)), sv = Math.max(8, Math.round(t.nv * 1.3)), base = pos.length / 3, h = 0.004;
      for (let j = 0; j <= sv; j++) for (let i = 0; i <= su; i++) {
        const a = i / su, b = j / sv, q = skinAt(p, f, a, b), a0 = skinAt(p, f, Math.max(0, a - h), b), a1 = skinAt(p, f, Math.min(1, a + h), b), b0 = skinAt(p, f, a, Math.max(0, b - h)), b1 = skinAt(p, f, a, Math.min(1, b + h));
        a3.set(a1[0] - a0[0], a1[1] - a0[1], a1[2] - a0[2]); b3.set(b1[0] - b0[0], b1[1] - b0[1], b1[2] - b0[2]); a3.crossVectors(b3, a3).normalize(); pos.push(...q); nor.push(a3.x, a3.y, a3.z);
        uv.push((t.x + (0.5 + a * (t.nu - 1))) / ATLAS.w, (t.y + (0.5 + b * (t.nv - 1))) / ATLAS.h); cu.push((t.x + 0.5 + a * (t.nu - 1)) / ATLAS.w, (t.y + 0.5 + b * (t.nv - 1)) / ATLAS.h);
      }
      for (let j = 0; j < sv; j++) for (let i = 0; i < su; i++) { const a = base + j * (su + 1) + i, b = a + su + 1; idx.push(a, b, a + 1, b, b + 1, a + 1); }
    }
    // where two sides meet, the dots lie on top of each other: give them one direction, or a thick coat would push them apart and leave a crack
    const meet = new Map(), key = i => Math.round(pos[i] * 2000) + ',' + Math.round(pos[i + 1] * 2000) + ',' + Math.round(pos[i + 2] * 2000);
    for (let i = 0; i < pos.length; i += 3) { const k = key(i), m = meet.get(k) || meet.set(k, [0, 0, 0]).get(k); for (let q = 0; q < 3; q++) m[q] += nor[i + q]; }
    for (let i = 0; i < pos.length; i += 3) { const m = meet.get(key(i)), l = Math.hypot(...m) || 1; for (let q = 0; q < 3; q++) nor[i + q] = m[q] / l; }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setAttribute('aCoat', new THREE.Float32BufferAttribute(cu, 2)); g.setAttribute('aHair', new THREE.Float32BufferAttribute(new Float32Array(pos.length / 3).fill(p.name === 'hair' ? 1 : 0), 1)); g.setIndex(idx); return g;
  }

  lighten() { if (this.cave.on) { const on = this.cave.uMirror.value; this.cave.uMirror.value = 0; return !!on; } if (this.lush < 0.5) return false; this.lush *= 0.72; return true; }

  draw(dt, cam) {
    if (this.cave.on) { this.camera.position.copy(cam.pos); this.camera.lookAt(cam.at); this.camera.updateMatrixWorld(); for (const m of this.parts) m.visible = true; this.cave.draw(dt); return super.draw(dt, cam); }
    this.cave.setCrown(this.sim.time);
    const p = this.sim.p, t = this.sim.time; this.uWho.value.set(p.x, p.y, p.z);
    for (const q of this.patches) { const d = Math.hypot(q.at.x - cam.pos.x, q.at.z - cam.pos.z); q.m.count = Math.ceil(q.all * this.lush * clamp(1.25 - d / q.far, 0.3, 1)); }
    for (const b of this.balloons) { const { y, x, n } = b.userData; b.position.y = y + Math.sin(t * 0.25 + n * 2) * 0.7; b.position.x = x + Math.sin(t * 0.03 + n) * 5; b.rotation.y = t * 0.03 + n; }
    const hidden = this.sim.cannon && this.sim.cannon.phase === 'up'; for (const m of this.parts) m.visible = !hidden;
    if (this.sim.goo.rainbow.busy > -0.5) this.rainbowMesh.userData.follow();
    this.steam.draw(dt); super.draw(dt, cam);
  }
}
