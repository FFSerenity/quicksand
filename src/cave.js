// The glowing cave under the pools. It is drawn as a scene of its own, with its own light: nothing down here is lit by the sun. The light of
// the crystals and mushrooms is worked out once, when the place is built, and painted onto everything that doesn't move.
import * as THREE from 'three';
import { C, glsl, f2, uTime, uNoise, uBelow } from './look.js';
import { CAVE, HUES, RAINBOW } from './world.js';
import { seeded } from './sim.js';
import { drawMurals, MURAL, TONES } from './murals.js';

const lerp = (a, b, t) => a + (b - a) * t, clamp = (v, a, b) => Math.min(b, Math.max(a, v)), step = (a, b, x) => { const t = clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
const lattice = (() => { const r = seeded(909), t = Float32Array.from({ length: 4096 }, r); return (i, j) => t[((i & 63) << 6) | (j & 63)]; })();
const noise = (x, y) => { const i = Math.floor(x), j = Math.floor(y), a = step(0, 1, x - i), b = step(0, 1, y - j); return lerp(lerp(lattice(i, j), lattice(i + 1, j), a), lerp(lattice(i, j + 1), lattice(i + 1, j + 1), a), b); };
const fbm = (x, y, n = 4) => { let s = 0, w = 0.5, t = 0; for (let k = 0; k < n; k++) { s += noise(x, y) * w; t += w; w *= 0.5; x = x * 2.03 + 11.3; y = y * 2.03 + 4.7; } return s / t; };

// light in the dark: cyan, green, violet, pink, amber, blue
const GLOW = ['#46dcff', '#3dffc0', '#a870ff', '#ff6ec4', '#ffb14a', '#5a86ff'];
export const STAR = [HUES[2], HUES[3], HUES[4], HUES[5], HUES[1]];      // the five stars, and the five petals they light
const AIR = '#1a1550';

const VERT = `
varying vec3 vW; varying vec3 vN; varying vec3 vP; varying vec3 vK; uniform float uTime; uniform vec3 uHer; uniform sampler2D uNoise;
vec4 put(vec3 p, vec3 n) { mat4 m = modelMatrix;
#ifdef USE_INSTANCING
  m = m * instanceMatrix;
#endif
  vec4 w = m * vec4(p, 1.); vW = w.xyz; vN = normalize(mat3(m) * n); vP = p; vK = vec3(1.);
#ifdef USE_INSTANCING_COLOR
  vK = instanceColor;
#endif
  return projectionMatrix * viewMatrix * w; }
`;
const FRAG = `
varying vec3 vW; varying vec3 vN; varying vec3 vP; varying vec3 vK; uniform float uTime; uniform vec3 uHer; uniform float uBloom; uniform sampler2D uNoise; uniform vec4 uSteps[6]; uniform vec4 uWave; uniform float uFound;
float far(vec3 w) { return 1. - exp(-length(w - cameraPosition) * .021); }
vec3 air(vec3 c, vec3 w) { vec3 haze = mix(${glsl('#141046')}, ${glsl('#3a2a86')}, smoothstep(0., 12., w.y)) + ${glsl('#1b6f8c')} * .35 * smoothstep(3.5, -.5, w.y) + vec3(.5, .42, .8) * uBloom * .10; return mix(c, haze, far(w)); }
vec3 bumpW(vec3 n, vec3 p, float h) { vec3 sx = dFdx(p), sy = dFdy(p), r1 = cross(sy, n), r2 = cross(n, sx); float det = dot(sx, r1); return normalize(abs(det) * n - sign(det) * (dFdx(h) * r1 + dFdy(h) * r2)); }
float h21(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
// round points of light, one here and there in a grid; more is rarer
float speck(vec2 p, float more) { vec2 c = floor(p); float h = h21(c); vec2 o = fract(p) - .5 - (vec2(h21(c + 7.), h21(c + 13.)) - .5) * .5; return step(more, h) * smoothstep(.24, .06, length(o)); }
// Whatever stands between the camera and her, or right in front of the camera, opens up with a grainy edge.
void makeWay(vec3 w) { vec3 c = w - cameraPosition, d = uHer + vec3(0., .95, 0.) - cameraPosition; float g = h21(floor(gl_FragCoord.xy * .5)), L = dot(d, d), t = dot(c, d) / L; if (length(c) < 1.3 + .7 * g) discard; if (t > 0. && t < .90 && L < 200. && length(c - d * t) < 1.05 - .45 * g * g) discard; }
// the light her feet leave behind: a spot that fades and a ring that runs outwards
float trod(vec2 p) { float s = 0.; for (int i = 0; i < 6; i++) { float age = uTime - uSteps[i].z; if (age > 3.) continue; float r = distance(p, uSteps[i].xy); s += exp(-age * 1.5) * (smoothstep(.62, .05, r) + .75 * smoothstep(.16, 0., abs(r - age * 1.25))); } return s; }
`;
const OUT = '\n#include <tonemapping_fragment>\n#include <colorspace_fragment>\n}';

export class Cave {
  constructor(look) {
    this.look = look; this.sim = look.sim; this.on = false; const S = this.scene = new THREE.Scene(); S.background = C('#0d0a2c');
    this.U = { uTime, uNoise, uHer: { value: new THREE.Vector3(0, -99, 0) }, uBloom: { value: 0 }, uWave: { value: new THREE.Vector4(0, 0, -99, 0) }, uFound: { value: 0 }, uSteps: { value: Array.from({ length: 6 }, () => new THREE.Vector4(0, 0, -99, 0)) } }; this.stepN = 0;
    // the same kinds of lights as above ground, so that nothing has to be prepared anew when she gets here; only she is lit by them
    const sun = this.sun = new THREE.DirectionalLight('#9f9bff', 0.9); sun.castShadow = true; sun.shadow.mapSize.set(1024, 1024); const c = sun.shadow.camera; c.left = c.bottom = -4; c.right = c.top = 4; c.near = 1; c.far = 24; sun.shadow.bias = -0.0006; sun.shadow.normalBias = 0.03; S.add(sun, sun.target, new THREE.HemisphereLight('#6a5ce8', '#1f8a8e', 1.0)); S.environment = look.scene.environment; S.environmentIntensity = 0.10; S.fog = new THREE.Fog(AIR, 14, 60);
    this.lamps = this.places(); this.halos = [];
    // Jobs are ordered: roof uses the rock tips, and halo needs every lamp.
    this.jobs = [this.rock, this.boulders, this.floor, this.crystals, this.mushrooms,
      this.roof, this.plants, this.streams, this.lake, this.lotus, this.jellies,
      this.starlets, this.halo, this.dust];
  }
  prepare() {
    while (this.jobs.length) this.jobs.shift().call(this);
  }
  mat(vs, fs, uniforms = {}, o = {}) { return new THREE.ShaderMaterial({ uniforms: { ...this.U, ...uniforms }, vertexShader: VERT + vs, fragmentShader: FRAG + fs + OUT, ...o }); }
  add(g, m, order = 0) { const o = new THREE.Mesh(g, m); o.renderOrder = order; o.frustumCulled = false; this.scene.add(o); return o; }
  many(g, m, list, order = 0) { const o = new THREE.InstancedMesh(g, m, list.length), M = new THREE.Matrix4(); list.forEach((q, i) => { o.setMatrixAt(i, M.compose(q.p, q.q || new THREE.Quaternion(), q.s)); o.setColorAt(i, q.c || C('#ffffff')); }); o.renderOrder = order; o.frustumCulled = false; this.scene.add(o); return o; }
  geo(o) { const g = new THREE.BufferGeometry(); for (const k in o) if (k !== 'index') g.setAttribute(k, new THREE.Float32BufferAttribute(o[k][0], o[k][1])); if (o.index) g.setIndex(o.index); return g; }

  // ---- light ----
  // everything that shines: where, how far it reaches, what colour
  places() {
    const L = [], put = (x, y, z, r, c, k = 1) => L.push({ x, y, z, r, c: C(c).multiplyScalar(k), hex: c });
    CAVE.crystals.forEach((q, i) => put(q.x * 0.95, 1.2 * q.s, q.z * 0.95, 3.4 * q.s, this.crystalHue(i), 0.62)); CAVE.shrooms.forEach((q, i) => put(q.x * 0.97, q.h * 0.80, q.z * 0.97, 3.6, this.shroomHue(i), 0.58)); CAVE.far.forEach((q, i) => put(q.x * 0.96, q.big ? q.h * 0.8 : 1.6 * q.s, q.z * 0.96, 5.2, this.farHue(i), 0.5)); for (let i = 0; i < 27; i++) { const a = (i + 0.5) / 27 * Math.PI * 2, d = CAVE.rock(a) - 2.8; put(Math.cos(a) * d, 4.2, Math.sin(a) * d, 4.4, TONES[i / 3 | 0], 0.42); }      // the drawings throw some light on the stone, too
    CAVE.caps.forEach((q, i) => put(q.x, q.h * 0.7, q.z, 2.2 + q.r, ['#ffb14a', '#3dffc0', '#ff6ec4'][i], 0.62));
    put(CAVE.holes.honey.x, 4.5, CAVE.holes.honey.z, 3.6, '#ffb23c', 1.1); put(CAVE.holes.sand.x, 4.5, CAVE.holes.sand.z, 3.6, '#ffd9a0', 0.55); put(CAVE.holes.rainbow.x, 4.5, CAVE.holes.rainbow.z, 3.6, '#ff9adf', 0.5); put(0, 1.0, 0, 3.4, '#8fd8ff', 1.0); return L;
  }
  crystalHue(i) { return [GLOW[0], GLOW[2], GLOW[4], GLOW[3], GLOW[0], GLOW[5], GLOW[2], GLOW[1], GLOW[3], GLOW[0]][i]; }
  shroomHue(i) { return [GLOW[1], GLOW[3], GLOW[0], GLOW[2], GLOW[0], GLOW[1], GLOW[2], GLOW[3]][i]; }
  farHue(i) { return [GLOW[0], GLOW[2], GLOW[3], GLOW[0], GLOW[1], GLOW[4], GLOW[2], GLOW[1], GLOW[3]][i]; }
  // the light at a point, and the direction most of it comes from
  lightAt(x, y, z, nx = 0, ny = 0, nz = 0) { let r = 0, g = 0, b = 0, dx = 0, dy = 0, dz = 0; for (const l of this.lamps) { const X = l.x - x, Y = l.y - y, Z = l.z - z, d2 = X * X + Y * Y + Z * Z, d = Math.sqrt(d2) + 1e-4, w = 1 / (1 + d2 / (l.r * l.r) * 2.2) ** 2 * (nx || ny || nz ? 0.35 + 0.65 * Math.max(0, (X * nx + Y * ny + Z * nz) / d * 0.6 + 0.4) : 1); r += l.c.r * w; g += l.c.g * w; b += l.c.b * w; const k = w * (l.c.r + l.c.g + l.c.b); dx += X / d * k; dy += Y / d * k; dz += Z / d * k; } const l = Math.hypot(dx, dy, dz) || 1; return [r, g, b, dx / l, dy / l, dz / l]; }
  bake(g) { const p = g.attributes.position, n = g.attributes.normal, li = [], di = []; for (let i = 0; i < p.count; i++) { const v = this.lightAt(p.getX(i), p.getY(i), p.getZ(i), n.getX(i), n.getY(i), n.getZ(i)); li.push(v[0], v[1], v[2]); di.push(v[3], v[4], v[5]); } g.setAttribute('aLight', new THREE.Float32BufferAttribute(li, 3)); g.setAttribute('aFrom', new THREE.Float32BufferAttribute(di, 3)); return g; }

  // ---- stone ----
  rock() {
    const A = 252, T = 52, P = [], idx = [], v = new THREE.Vector3(), TAU = Math.PI * 2;
    for (let j = 0; j <= T; j++) for (let i = 0; i < A; i++) {
      const a = i / A * TAU, th = j / T * Math.PI / 2, q = Math.sqrt(Math.max(0, Math.cos(th))), R = CAVE.rock(a), y = CAVE.top * Math.sin(th) ** 1.2, ca = Math.cos(a), sa = Math.sin(a), k = [ca * 8, sa * 8], calm = step(0.7, 2.0, y) * step(9.0, 7.2, y);      // calm: the band with the drawings, where the stone is smoother
      // above it folds that hang down like curtains, with rough stone between them
      const fold = Math.abs(Math.sin(a * 22 + 5 * noise(k[0] * 0.5 + 9, y * 0.16 + sa))) ** 0.6, big = fbm(k[0] * 0.6 + 20, k[1] * 0.6 + y * 0.22 + 20, 3), fine = fbm(k[0] * 2.2 + 40, k[1] * 2.2 + y * 0.9 + 40, 3), drop = step(0.98, 0.5, q);
      const push = Math.min(1.6, 0.05 + big * 1.35 * (1 - 0.35 * calm) + fold * 0.6 * step(0.4, 3, y) * (1 - 0.93 * calm) + fine * 0.45 * (1 - 0.7 * calm)), d = Math.max(0, R * q - push * (0.35 + 0.65 * q)), hang = drop * (Math.max(0, fbm(ca * q * 13 + 60, sa * q * 13 + 60, 3) - 0.50) * 6.5);
      P.push(ca * d, Math.max(-0.4, y - push * 0.55 * (1 - q) - hang + (j === 0 ? -0.4 : 0)), sa * d);
    }
    for (let j = 0; j < T; j++) for (let i = 0; i < A; i++) { const a = j * A + i, a1 = j * A + (i + 1) % A, b = a + A, b1 = a1 + A; idx.push(a, a1, b, b, a1, b1); }
    const one = this.geo({ position: [P, 3], index: idx }); one.computeVertexNormals(); const N = one.attributes.normal, m = Math.floor(T * 0.3) * A, flip = N.getX(m) * P[m * 3] + N.getZ(m) * P[m * 3 + 2] > 0 ? -1 : 1;
    // the same skin again in three strips, one for each row of drawings: aM is how far along the strip, and which one
    const pos = [], nor = [], along = [], tri = [], S = MURAL.rows, W = A / S; for (let s = 0; s < S; s++) { const base = pos.length / 3; for (let j = 0; j <= T; j++) for (let i = 0; i <= W; i++) { const k = j * A + (s * W + i) % A; pos.push(P[k * 3], P[k * 3 + 1], P[k * 3 + 2]); nor.push(N.getX(k) * flip, N.getY(k) * flip, N.getZ(k) * flip); along.push(i / W, s); } for (let j = 0; j < T; j++) for (let i = 0; i < W; i++) { const a = base + j * (W + 1) + i, b = a + W + 1; tri.push(a, a + 1, b, b, a + 1, b + 1); } }
    const cv = drawMurals(21.4 * TAU / S), art = this.art = new THREE.CanvasTexture(cv); art.colorSpace = THREE.SRGBColorSpace; art.anisotropy = 4; art.wrapS = THREE.RepeatWrapping;
    const g = this.bake(this.geo({ position: [pos, 3], normal: [nor, 3], aM: [along, 2], index: tri })); this.rockMat = this.mat('attribute vec3 aLight; attribute vec3 aFrom; attribute vec2 aM; varying vec3 vL; varying vec3 vD; varying vec2 vM; void main() { vL = aLight; vD = aFrom; vM = aM; gl_Position = put(position, normal); }', `uniform sampler2D uArt; varying vec3 vL; varying vec3 vD; varying vec2 vM; void main() {
      vec3 n = normalize(vN), an = abs(n); an /= an.x + an.y + an.z; vec4 t1 = texture2D(uNoise, vW.zy * .13) * an.x + texture2D(uNoise, vW.xz * .13) * an.y + texture2D(uNoise, vW.xy * .13) * an.z, t2 = texture2D(uNoise, vW.zy * .5) * an.x + texture2D(uNoise, vW.xz * .5) * an.y + texture2D(uNoise, vW.xy * .5) * an.z;
      n = bumpW(n, vW, (t2.r * .11 + t2.g * .05 + t1.r * .20)); float wrap = dot(n, normalize(vD)) * .5 + .5; vec3 stone = mix(${glsl('#38306e')}, ${glsl('#7a68b4')}, t1.r * .5 + t2.g * .5);
      vec3 c = stone * (vL * (.25 + 1.05 * wrap * wrap) * 1.5 + ${glsl('#2a2378')} * (.55 + .2 * n.y));
      vec2 gp = floor((vW.xy + vW.zx * 1.7) * 18.); float gl = step(.9965, h21(gp)); c += vec3(.8, .9, 1.) * gl * pow(.5 + .5 * sin(uTime * 1.7 + h21(gp + 3.) * 40.), 6.) * smoothstep(24., 8., distance(vW, cameraPosition)) * 1.3;
      // the drawings: light on the stone, a little worn. They wake up as she comes near; each star sends a ring of light over all of them, and they stay brighter.
      float my = (vW.y - ${f2(MURAL.y0)}) / ${f2(MURAL.y1 - MURAL.y0)}; vec2 mu = vec2(vM.x, 1. - (floor(vM.y + .5) + 1. - clamp(my, .006, .994)) / ${MURAL.rows}.); float on = step(0., my) * step(my, 1.); vec3 pic = texture2D(uArt, mu).rgb * on, soft = texture2D(uArt, mu, 4.5).rgb * on;
      float worn = .74 + .42 * smoothstep(.28, .60, t2.r * .55 + t2.g * .45), near = 1. - smoothstep(6., 15., distance(vW.xz, uHer.xz)), age = uTime - uWave.z, rr = distance(vW, vec3(uWave.x, 1., uWave.y)), ring = exp(-.25 * (rr - age * 12.) * (rr - age * 12.)) * exp(-age * .25) * step(0., age);
      float run = pow(.5 + .5 * sin((vM.x + vM.y) * 34. - uTime * .9 + vW.y * .9 + t1.g * 4.), 3.), power = .60 + .42 * run + .55 * near + .40 * uFound + 1.5 * ring + .35 * uBloom;
      // A cool halo catches on mineral veins; keep the bright strokes distinct.
      c += (stone * 1.8 + vec3(.13,.18,.32)) * soft * power;
      c += soft * (.06 + .26 * near + .28 * ring) * smoothstep(.31,.66,t1.g);
      c += stone * vec3(.75, .66, 1.) * uBloom * .6 * smoothstep(20., 0., length(vW.xz));
      pic = max(vec3(0.), mix(vec3(dot(pic, vec3(.3, .59, .11))), pic, 1.45)) * worn * power * (1. - far(vW) * .30); pic *= 1.25 / (1. + .50 * max(pic.r, max(pic.g, pic.b)));      // strong light, but it keeps its colour
      gl_FragColor = vec4(air(c, vW) + pic, 1.);`, { uArt: { value: art } }, { side: THREE.DoubleSide }); this.shell = this.add(g, this.rockMat);
    // stalactites and stalagmites
    const cone = new THREE.ConeGeometry(1, 1, 8, 5, true); { const p = cone.attributes.position; for (let i = 0; i < p.count; i++) { const h = 0.5 - p.getY(i), k = (0.35 + 0.65 * h) * (1 + 0.16 * Math.sin(p.getY(i) * 21)); p.setXYZ(i, p.getX(i) * k, p.getY(i) - 0.5, p.getZ(i) * k); } cone.computeVertexNormals(); }
    const r = seeded(5), list = [], down = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(1, 0, 0), Math.PI), V = (x, y, z) => new THREE.Vector3(x, y, z); this.tips = [];
    for (let i = 0; i < 190 && list.length < 96; i++) { const a = r() * 6.283, d = Math.sqrt(r()) * 17, x = Math.cos(a) * d, z = Math.sin(a) * d; if (d < 1.6 || Object.values(CAVE.holes).some(h => Math.hypot(h.x - x, h.z - z) < 1.6) || Math.hypot(x - 8.5, z + 5.9) < 2.4 || Math.hypot(x + 5.5, z + 6.2) < 1.8) continue; const y = CAVE.ceiling(x, z) - 0.25, l = Math.min(y - 7.4, 1.2 + r() * r() * 4.6), w = 0.16 + l * 0.10; if (l < 0.5) continue; const c = this.lightAt(x, y - l * 0.6, z); list.push({ p: V(x, y, z), q: down, s: V(w, l, w), c: new THREE.Color(c[0], c[1], c[2]) }); if (r() < 0.6) this.tips.push([x, y - l, z]); }
    for (let i = 0; i < 54; i++) { const a = r() * 6.283, d = CAVE.rock(a) - 1.2 - r() * 1.1, x = Math.cos(a) * d, z = Math.sin(a) * d, l = 0.5 + r() * r() * 1.7; const c = this.lightAt(x, l * 0.5, z); list.push({ p: V(x, CAVE.ground(x, z) + l - 0.1, z), q: null, s: V(0.16 + l * 0.17, l, 0.16 + l * 0.17), c: new THREE.Color(c[0], c[1], c[2]) }); }
    this.many(cone, this.stoneMat = this.mat('void main() { gl_Position = put(position, normal); }', `void main() { makeWay(vW); vec3 n = normalize(vN), V = normalize(cameraPosition - vW); vec4 t = texture2D(uNoise, vec2(atan(vP.x, vP.z) * .4, vW.y * .5)); vec3 stone = mix(${glsl('#3c3476')}, ${glsl('#8a78c4')}, t.r); float rim = pow(1. - abs(dot(n, V)), 2.); vec3 c = stone * (vK * (.55 + .5 * t.g + .4 * n.y) * 1.3 + ${glsl('#2a2378')} * .6) + vK * rim * .30; gl_FragColor = vec4(air(c, vW), 1.);`, {}, { side: THREE.DoubleSide }), list);
  }

  // a ring of stones where the ground begins to rise: that is as far as she can go
  boulders() {
    const g0 = new THREE.IcosahedronGeometry(1, 2), p = g0.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), z = p.getZ(i), k = 0.82 + 0.36 * fbm(x * 1.2 + 5 + z, y * 1.2 + z * 1.3 + 5, 3); p.setXYZ(i, x * k, y * k * 0.78, z * k); }
    const g = this.look.weld(g0), r = seeded(19), list = [], V = (x, y, z) => new THREE.Vector3(x, y, z); for (let i = 0; i < 96; i++) { const a = (i + r() * 0.8) / 96 * 6.2832, out = i % 2 ? 0.05 + r() * 0.5 : 0.6 + r() * 2.6, d = CAVE.wall(a) + out, x = Math.cos(a) * d, z = Math.sin(a) * d, s = i % 2 ? 0.28 + r() * r() * 0.55 : 0.35 + r() * 0.75; if (CAVE.solids.some(q => Math.hypot(q.x - x, q.z - z) < q.r + s * 0.6)) continue; const c = this.lightAt(x, s + 0.8, z); list.push({ p: V(x, CAVE.ground(x, z) + s * 0.18, z), q: new THREE.Quaternion().setFromEuler(new THREE.Euler(r() - 0.5, r() * 6, r() - 0.5)), s: V(s * (0.9 + r() * 0.4), s, s * (0.9 + r() * 0.4)), c: new THREE.Color(c[0], c[1], c[2]) }); }
    this.many(g, this.stoneMat, list);
  }

  floor() {
    // rings round the middle, close together where she walks and wider apart further out
    const A = 220, rings = [0]; while (rings.at(-1) < 24.5) rings.push(rings.at(-1) + (rings.at(-1) < 15 ? 0.17 : 0.17 + (rings.at(-1) - 15) * 0.12)); const pos = [], idx = [], heap = [], shore = [], H = CAVE.holes;
    for (const d of rings) for (let i = 0; i < A; i++) { const a = i / A * Math.PI * 2, x = Math.cos(a) * d, z = Math.sin(a) * d; pos.push(x, CAVE.ground(x, z), z); heap.push(...[H.honey, H.sand, H.rainbow].map(h => step(2.1, 0.9, Math.hypot(x - h.x, z - h.z) + (noise(x * 1.7, z * 1.7) - 0.5) * 0.9))); shore.push(CAVE.lake.inside(x, z)); }
    for (let j = 0; j < rings.length - 1; j++) for (let i = 0; i < A; i++) { const a = j * A + i, a1 = j * A + (i + 1) % A, b = a + A, b1 = a1 + A; if (j) idx.push(a, a1, b); idx.push(b, a1, b1); }
    const g = this.geo({ position: [pos, 3], aHeap: [heap, 3], aShore: [shore, 1], index: idx }); g.computeVertexNormals(); this.bake(g); const L = RAINBOW.layers.map(h => glsl(HUES[h]));
    this.ground = this.add(g, this.mat('attribute vec3 aLight; attribute vec3 aFrom; attribute vec3 aHeap; attribute float aShore; varying vec3 vL; varying vec3 vD; varying vec3 vH; varying float vS; void main() { vL = aLight; vD = aFrom; vH = aHeap; vS = aShore; gl_Position = put(position, normal); }', `varying vec3 vL; varying vec3 vD; varying vec3 vH; varying float vS; void main() {
      vec4 a = texture2D(uNoise, vW.xz * .11), b = texture2D(uNoise, vW.xz * .47), g = texture2D(uNoise, vW.xz * 2.1); vec3 n = bumpW(normalize(vN), vW, b.r * .10 + g.g * .02); float wrap = dot(n, normalize(vD)) * .5 + .5; vec3 light = vL * (.35 + .9 * wrap) * 1.5 + ${glsl('#2c2684')} * .5;
      vec3 soil = mix(${glsl('#3a3168')}, ${glsl('#6f5fa0')}, b.r * .6 + g.g * .4); float dry = smoothstep(.15, -.35, vS); vec3 c = soil * light;
      // moss: hardly there until she comes near; under her feet it lights up
      float moss = smoothstep(.42, .60, a.r + (b.g - .5) * .3) * dry, near = smoothstep(2.6, .2, distance(vW.xz, uHer.xz)) * smoothstep(3., 0., uHer.y - vW.y), tread = trod(vW.xz); vec3 mc = mix(${glsl('#19e0b4')}, ${glsl('#3fa8ff')}, smoothstep(.35, .65, a.a)); vec4 g2 = texture2D(uNoise, vW.xz * .95 + .4); float tuft = .25 + 1.1 * smoothstep(.40, .72, g.g * .6 + g2.g * .4);
      c = mix(c, mc * .30 * light + mc * .035, moss * .75); c += mc * tuft * (moss * (near * .55 + tread * .9) + tread * .30 * dry); { vec2 cell = floor(vW.xz * 9.); float hh = h21(cell); vec2 o = fract(vW.xz * 9.) - .5 - (vec2(h21(cell + 7.), h21(cell + 13.)) - .5) * .6; c += mix(mc, vec3(1.), .4) * step(.90, hh) * smoothstep(.16, .02, length(o)) * (.30 + near) * dry * (.55 + .45 * sin(uTime * 1.3 + hh * 90.)); }      // scattered points of light
      // what trickles in from above lies in heaps
      vec2 q = vW.xz; float gr = g.b; vec3 gold = mix(${glsl('#e0ad62')}, ${glsl('#f7dba0')}, gr), vio = ${glsl(HUES[1])} * (.8 + .5 * gr); vec3 sand = mix(gold, vio, smoothstep(-.12, .12, sin(atan(q.y - ${f2(CAVE.holes.sand.z)}, q.x - ${f2(CAVE.holes.sand.x)}) * 1. + 1.) + (b.g - .5) * .5)); vec3 R[5]; R[0] = ${L[0]}; R[1] = ${L[1]}; R[2] = ${L[2]}; R[3] = ${L[3]}; R[4] = ${L[4]};
      int ri = int(mod(distance(q, vec2(${f2(CAVE.holes.rainbow.x)}, ${f2(CAVE.holes.rainbow.z)})) * 3.4 + (gr - .5) * .7 + (b.r - .5) * 1.6 + 5., 5.)); vec3 rain = R[ri] * (.85 + .4 * gr), hon = ${glsl('#e8960f')};
      c = mix(c, sand * (light * .75 + .16), vH.y); c = mix(c, rain * (light * .75 + .20), vH.z); { vec3 V = normalize(cameraPosition - vW); float sh = pow(max(0., dot(reflect(-V, normalize(vN + (b.rgb - .5) * .16)), normalize(vec3(-.3, .8, .5)))), 24.); c = mix(c, hon * (light * .6 + .28) + vec3(1., .85, .5) * sh * .8, vH.x); }
      float under = smoothstep(.55, .12, distance(vW.xz, uHer.xz)) * smoothstep(1.6, 0., uHer.y - vW.y); c *= 1. - .5 * under;
      c += (soil + .08) * vec3(.75, .66, 1.) * uBloom * .62 * smoothstep(9., 0., length(vW.xz)); gl_FragColor = vec4(air(c, vW), 1.);`));
  }

  // ---- crystals ----
  crystals() {
    const g = (() => { const pos = [], nor = [], ring = (r, y, k) => { const a = k / 6 * Math.PI * 2; return [Math.cos(a) * r, y, Math.sin(a) * r]; }, tri = (...p) => { const [a, b, c] = p.map(q => new THREE.Vector3(...q)), n = b.clone().sub(a).cross(c.clone().sub(a)).normalize(); for (const q of p) { pos.push(...q); nor.push(n.x, n.y, n.z); } }; for (let k = 0; k < 6; k++) { const a = ring(0.13, 0, k), b = ring(0.13, 0, k + 1), c = ring(0.185, 0.68, k), d = ring(0.185, 0.68, k + 1), t = [0.02, 1, 0.01]; tri(a, c, b); tri(b, c, d); tri(c, t, d); } return this.geo({ position: [pos, 3], normal: [nor, 3] }); })();
    const r = seeded(77), list = [], Y = new THREE.Vector3(0, 1, 0), dir = new THREE.Vector3(), cluster = (x, z, s, c, n) => { for (let i = 0; i < n; i++) { const a = r() * 6.283, lean = i ? 0.25 + r() * 0.75 : 0.08, h = (i ? 0.45 + r() * 0.75 : 1.65) * s * 1.35, off = i ? 0.12 + r() * 0.42 : 0; dir.set(Math.cos(a) * lean, 1, Math.sin(a) * lean).normalize(); const w = h * (0.52 + r() * 0.34); list.push({ p: new THREE.Vector3(x + Math.cos(a) * off * s, CAVE.ground(x, z) - 0.12, z + Math.sin(a) * off * s), q: new THREE.Quaternion().setFromUnitVectors(Y, dir).multiply(new THREE.Quaternion().setFromAxisAngle(Y, r() * 6)), s: new THREE.Vector3(w, h, w), c: C(c).offsetHSL((r() - 0.5) * 0.05, 0, (r() - 0.5) * 0.08).multiplyScalar(s > 2 ? 0.72 : 1) }); } };      // (the giants a little darker, or they would drown the pictures beside them)
    CAVE.crystals.forEach((q, i) => cluster(q.x, q.z, q.s, this.crystalHue(i), 13)); CAVE.far.forEach((q, i) => q.big ? 0 : cluster(q.x, q.z, q.s, this.farHue(i), 15)); for (let i = 0; i < 34; i++) { const a = r() * 6.283, d = CAVE.wall(a) + 3.2 - r() * 6, x = Math.cos(a) * d, z = Math.sin(a) * d; if (Object.values(CAVE.holes).some(h => Math.hypot(h.x - x, h.z - z) < 2.2) || CAVE.solids.some(q => Math.hypot(q.x - x, q.z - z) < q.r + 0.4)) continue; cluster(x, z, 0.28 + r() * 0.25, GLOW[r() * 6 | 0], 4); }
    // some grow from the roof
    for (let i = 0; i < 14; i++) { const a = i / 14 * 6.283 + r() * 0.4, d = 4 + r() * 10, x = Math.cos(a) * d, z = Math.sin(a) * d, c = GLOW[(i * 5 + 2) % 6]; if (Object.values(CAVE.holes).some(h => Math.hypot(h.x - x, h.z - z) < 2)) continue; for (let k = 0; k < 6; k++) { const b = r() * 6.283, l = 0.2 + r() * 0.6, h = 1.0 + r() * 1.4; dir.set(Math.cos(b) * l, -1, Math.sin(b) * l).normalize(); list.push({ p: new THREE.Vector3(x + Math.cos(b) * 0.3, CAVE.ceiling(x, z) - 0.5, z + Math.sin(b) * 0.3), q: new THREE.Quaternion().setFromUnitVectors(Y, dir), s: new THREE.Vector3(h * 0.7, h, h * 0.7), c: C(c) }); } this.halos.push([x, CAVE.ceiling(x, z) - 1.0, z, 2.2, c, 0.05]); }
    this.many(g, this.mat('varying vec3 vO; void main() { vO = instanceMatrix[3].xyz; gl_Position = put(position, normal); }', `varying vec3 vO; void main() { makeWay(vW);
      vec3 n = normalize(vN), V = normalize(cameraPosition - vW); if (dot(n, V) < 0.) n = -n; float h = vP.y, fr = pow(1. - max(0., dot(n, V)), 2.4), beat = .82 + .18 * sin(uTime * .8 + vO.x * 1.7 + vO.z);
      // light that wanders about inside: the same cloud seen shifted through every face
      vec3 q = vW * .9 - V * .55 + n * .35; float in1 = texture2D(uNoise, q.xy * .55 + q.z * .31).r, in2 = texture2D(uNoise, q.zy * 1.1 + uTime * .01).g; float core = smoothstep(.35, .75, in1 * .65 + in2 * .5);
      vec3 c = vK * (.13 + .52 * pow(h, 1.4) + .55 * core) * beat; c += mix(vK, vec3(1.), .30) * fr * .62; vec3 r = reflect(-V, n); float sp = smoothstep(.90, .97, dot(r, normalize(vec3(-.35, .8, .45)))) + .6 * smoothstep(.93, .985, dot(r, normalize(vec3(.6, .5, -.3)))); c += vec3(1., .98, .95) * sp * .45; c = mix(c, vec3(1.), .16 * smoothstep(.86, 1., h) * core);
      float edge = smoothstep(.02, .0, abs(fract(atan(vP.z, vP.x) / 6.28318 * 6. + .5) - .5) - .47); c += vK * edge * .25; gl_FragColor = vec4(air(c * .86, vW), 1.);`), list);
    CAVE.crystals.forEach((q, i) => this.halos.push([q.x * 0.97, 1.35 * q.s, q.z * 0.97, 3.8 * q.s, this.crystalHue(i), 0.06])); CAVE.far.forEach((q, i) => this.halos.push([q.x * 0.98, q.big ? q.h * 0.86 : 1.5 * q.s, q.z * 0.98, q.big ? 7 : 3.4 * q.s, this.farHue(i), 0.05]));
  }

  // ---- mushrooms ----
  mushrooms() {
    // a cap: a dome with a turned-in lip, gills underneath; aPart: 0 dome, 1 gills, 2 spots, 3 stem
    const cap = this.capGeo = (seg, spots, fine = true) => { const pos = [], nor = [], part = [], idx = [], prof = [], V = THREE.Vector2; for (let i = 0; i <= (fine ? 10 : 6); i++) { const a = i / (fine ? 10 : 6) * 1.62; prof.push([new V(Math.sin(a), Math.cos(a) * 0.62), 0]); } prof.push([new V(0.93, -0.09), 1], [new V(0.60, 0.05), 1], [new V(0.16, 0.10), 1]);
      const l = new THREE.LatheGeometry(prof.map(q => q[0]), seg), lp = l.attributes.position, ln = l.attributes.normal; for (let i = 0; i < lp.count; i++) { pos.push(lp.getX(i), lp.getY(i), lp.getZ(i)); nor.push(ln.getX(i), ln.getY(i), ln.getZ(i)); part.push(prof[i % prof.length][1]); } idx.push(...l.index.array);
      const r = seeded(31), taken = []; for (let k = 0, n = 0; k < 200 && n < spots; k++) { const a = r() * 6.283, t = 0.12 + r() * 1.18, w = 0.07 + r() * 0.10; const p = new THREE.Vector3(Math.sin(t) * Math.cos(a), Math.cos(t) * 0.62, Math.sin(t) * Math.sin(a)); if (taken.some(q => q[0].distanceTo(p) < q[1] + w + 0.05)) continue; taken.push([p, w]); n++; const s = new THREE.SphereGeometry(w, fine ? 9 : 5, fine ? 6 : 3), m = new THREE.Matrix4().compose(p, new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), new THREE.Vector3(p.x, p.y * 2.2, p.z).normalize()), new THREE.Vector3(1, 0.34, 1)); s.applyMatrix4(m); const o = pos.length / 3; pos.push(...s.attributes.position.array); nor.push(...s.attributes.normal.array); for (let i = 0; i < s.attributes.position.count; i++) part.push(2); for (const i of s.index.array) idx.push(o + i); }
      return this.geo({ position: [pos, 3], normal: [nor, 3], aPart: [part, 1], index: idx }); };
    const stem = (() => { const p = [[0.30, 0], [0.24, 0.06], [0.165, 0.22], [0.135, 0.5], [0.13, 0.8], [0.17, 1.0]].map(q => new THREE.Vector2(...q)), g = new THREE.LatheGeometry(new THREE.SplineCurve(p).getPoints(9), 10); g.setAttribute('aPart', new THREE.Float32BufferAttribute(new Float32Array(g.attributes.position.count).fill(3), 1)); return g; })();
    this.shroomMat = this.mat('attribute float aPart; varying float vQ; varying vec3 vO; void main() { vQ = aPart; vO = (modelMatrix * vec4(0., 0., 0., 1.)).xyz;\n#ifdef USE_INSTANCING\n vO = instanceMatrix[3].xyz;\n#endif\n vec3 p = position; float sway = sin(uTime * .7 + vO.x + vO.z) * .02; p.x += sway * (aPart > 2.5 ? p.y * p.y : 1.); gl_Position = put(p, normal); }', `varying float vQ; varying vec3 vO; void main() { makeWay(vW);
      vec3 n = normalize(vN), V = normalize(cameraPosition - vW); float beat = .86 + .14 * sin(uTime * .9 + vO.x * 2. + vO.z * 1.3), fr = pow(1. - abs(dot(n, V)), 2.), near = smoothstep(3.2, .8, distance(vW, uHer + vec3(0., .9, 0.))); vec3 c, h = vK; vec4 t = texture2D(uNoise, vP.xz * .8 + vP.y * .4);
      if (vQ < .5) { float r = length(vP.xz); c = h * mix(.16, .62, smoothstep(.25, 1., r)) * (.75 + .5 * t.r); c += h * smoothstep(.86, 1., r) * .75 * beat; c += mix(h, vec3(1.), .4) * fr * .45; vec3 R = reflect(-V, n); c += vec3(1.) * smoothstep(.92, .98, dot(R, normalize(vec3(-.3, .85, .4)))) * .35; }
      else if (vQ < 1.5) { float a = atan(vP.z, vP.x), g = .55 + .45 * sin(a * 72.), r = length(vP.xz); c = h * (.45 + 1.05 * g * smoothstep(1., .2, r)) * beat * 1.15; }
      else if (vQ < 2.5) c = mix(h, vec3(1.), .62) * (.95 + .25 * beat);
      else { float y = vP.y; c = mix(${glsl('#5a4a92')}, mix(h, vec3(1.), .35), .15 + .55 * smoothstep(.35, 1., y)) * (.35 + .55 * smoothstep(.2, 1., y)) * (.8 + .4 * texture2D(uNoise, vec2(atan(vP.z, vP.x) * .8, y * .3)).g) + h * fr * .30; }
      c *= .90 + near * .20; gl_FragColor = vec4(air(c, vW), 1.);`, {}, { side: THREE.DoubleSide });
    const V = (x, y, z) => new THREE.Vector3(x, y, z), r = seeded(12), caps = [], stems = [], Q = (a, b) => new THREE.Quaternion().setFromEuler(new THREE.Euler(a, r() * 6, b)), one = (x, z, h, w, c, lean = 0.05) => { const y = CAVE.ground(x, z) - 0.03, a = (r() - 0.5) * lean * 2, b = (r() - 0.5) * lean * 2; stems.push({ p: V(x, y, z), q: new THREE.Quaternion().setFromEuler(new THREE.Euler(a, 0, b)), s: V(w * 1.15, h * 0.86, w * 1.15), c: C(c) }); caps.push({ p: V(x - b * h * 0.86, y + h * 0.86, z + a * h * 0.86), q: Q(a, b), s: V(w, w * 0.92, w), c: C(c) }); };
    CAVE.shrooms.forEach((q, i) => { const c = this.shroomHue(i); one(q.x, q.z, q.h, q.h * 0.36, c, 0.04); this.halos.push([q.x, q.h * 0.86, q.z, q.h * 1.2, c, 0.06]); for (let k = 0; k < 4; k++) { const a = r() * 6.283, d = 0.6 + r() * 0.8, h = q.h * (0.16 + r() * 0.26); if (CAVE.inside(q.x + Math.cos(a) * d, q.z + Math.sin(a) * d) > 0.4) one(q.x + Math.cos(a) * d, q.z + Math.sin(a) * d, h, h * 0.40, c, 0.16); } });
    CAVE.far.forEach((q, i) => { if (!q.big) return; const c = this.farHue(i); one(q.x, q.z, q.h, q.h * 0.33, c, 0.04); for (let k = 0; k < 5; k++) { const a = r() * 6.283, d = 1.1 + r() * 1.4, h = q.h * (0.14 + r() * 0.26); one(q.x + Math.cos(a) * d, q.z + Math.sin(a) * d, h, h * 0.40, c, 0.14); } });
    for (let i = 0; i < 130; i++) { const a = r() * 6.283, d = CAVE.wall(a) + 4.2 - Math.sqrt(r()) * 10, x = Math.cos(a) * d, z = Math.sin(a) * d, h = 0.14 + r() * 0.36 + Math.max(0, -CAVE.inside(x, z)) * 0.12; if (CAVE.lake.inside(x, z) > -0.4 || Object.values(CAVE.holes).some(o => Math.hypot(o.x - x, o.z - z) < 1.7) || CAVE.stars.some(o => Math.hypot(o.x - x, o.z - z) < 0.8 && o.y < 2)) continue; one(x, z, h, h * 0.46, GLOW[r() * 6 | 0], 0.2); }
    const small = caps.filter(q => q.s.x < 0.42); this.many(cap(22, 14), this.shroomMat, caps.filter(q => q.s.x >= 0.42)); this.tiny = this.many(cap(12, 6, false), this.shroomMat, small); this.many(stem, this.shroomMat, stems);
    // the springy ones move, so each is a thing of its own
    this.springs = CAVE.caps.map((q, i) => { const c = ['#ffb14a', '#3dffc0', '#ff6ec4'][i], o = new THREE.Group(), y = CAVE.ground(q.x, q.z), h = q.h - y, one = (g, s, yy) => { const m = new THREE.InstancedMesh(g, this.shroomMat, 1); m.setMatrixAt(0, new THREE.Matrix4()); m.setColorAt(0, C(c)); m.scale.copy(s); m.position.y = yy; m.frustumCulled = false; o.add(m); return m; }; one(stem, V(q.r * 1.5, h - q.r * 0.38, q.r * 1.5), 0); const top = one(cap(36, 17), V(q.r * 1.06, q.r * 0.72, q.r * 1.06), h - q.r * 0.44); o.position.set(q.x, y, q.z); this.scene.add(o); this.halos.push([q.x, q.h * 0.7, q.z, q.r * 3.6, c, 0.08]); return { o, top, y0: h - q.r * 0.44, s0: q.r * 0.72, v: 0, k: 0 }; });
  }

  // ---- the roof: glow-worms like a night sky, and their threads ----
  roof() {
    const r = seeded(41), pos = [], a = [], line = [], la = []; for (let i = 0; i < 4600; i++) { const an = r() * 6.283, d = Math.sqrt(r()) * 18.5, x = Math.cos(an) * d, z = Math.sin(an) * d; if (fbm(x * 0.3 + 5, z * 0.3 + 5, 3) + r() * 0.25 < 0.56) continue; const y = CAVE.ceiling(x, z) - 0.55 - r() * 0.9; pos.push(x, y, z); a.push(r(), 0.5 + r() * r() * 1.6); if (r() < 0.34 && y > 7) { const l = 0.5 + r() * 2.4; for (let k = 0; k < 7; k++) { pos.push(x, y - l * (k + 1) / 7, z); a.push(r(), 0.32 + 0.2 * r()); } line.push(x, y, z, x, y - l, z); la.push(0.5, 0.05); } }
    for (const [x, y, z] of this.tips) { pos.push(x, y - 0.03, z); a.push(r(), 1.9); }
    const g = this.geo({ position: [pos, 3], aSeed: [a, 2] }); this.worms = new THREE.Points(g, this.mat('attribute vec2 aSeed; varying float vA; varying float vH; uniform float uPx; void main() { gl_Position = put(position, vec3(0., 1., 0.)); vA = .45 + .55 * sin(uTime * (.5 + aSeed.x) + aSeed.x * 40.); vH = aSeed.x; gl_PointSize = min(26., aSeed.y * .19 * uPx / gl_Position.w); }', `varying float vA; varying float vH; void main() { float d = length(gl_PointCoord - .5) * 2., k = pow(max(0., 1. - d), 2.2) + smoothstep(.34, .10, d) * 1.4; vec3 c = mix(${glsl('#38b6ff')}, ${glsl('#a8fff0')}, vH); if (vH > .86) c = ${glsl('#d9a8ff')}; gl_FragColor = vec4(c * k * (.45 + .75 * vA) * (1. - far(vW) * .55), 1.);`, { uPx: this.look.uPx }, { transparent: true, blending: THREE.AdditiveBlending, depthWrite: false })); this.worms.frustumCulled = false; this.worms.renderOrder = 3; this.scene.add(this.worms);
    const lg = this.geo({ position: [line, 3], aA: [la, 1] }), th = new THREE.LineSegments(lg, this.mat('attribute float aA; varying float vA; void main() { vA = aA; gl_Position = put(position, vec3(0., 1., 0.)); }', `varying float vA; void main() { gl_FragColor = vec4(${glsl('#6fd8ff')} * vA * .5 * (1. - far(vW)), 1.);`, {}, { transparent: true, blending: THREE.AdditiveBlending, depthWrite: false })); th.frustumCulled = false; th.renderOrder = 3; this.scene.add(th);
  }

  // ---- grass and lantern flowers that wake up as she passes ----
  plants() {
    const r = seeded(66), pos = [], t = [], blades = 6; for (let i = 0; i < blades; i++) { const a = r() * 6.283, d = Math.sqrt(r()) * 0.13, x = Math.cos(a) * d, z = Math.sin(a) * d, b = r() * 6.283, w = 0.014, h = 0.6 + r() * 0.5, lx = (r() - 0.5) * 0.5, lz = (r() - 0.5) * 0.5, at = (k, s) => [x + Math.cos(b) * w * s * (1 - k * k) + lx * k * k, h * k, z + Math.sin(b) * w * s * (1 - k * k) + lz * k * k, k]; for (const [p, q, s] of [[[0, -1], [0, 1], [0.45, 1]], [[0, -1], [0.45, 1], [0.45, -1]], [[0.45, -1], [0.45, 1], [0.8, 1]], [[0.45, -1], [0.8, 1], [0.8, -1]], [[0.8, -1], [0.8, 1], [1, 0]]]) for (const [k, sd] of [p, q, s]) { const v = at(k, sd); pos.push(v[0], v[1], v[2]); t.push(v[3]); } }
    const list = [], V = (x, y, z) => new THREE.Vector3(x, y, z), Y = V(0, 1, 0); for (let i = 0; i < 7000 && list.length < 1900; i++) { const a = r() * 6.283, d = 4.4 + Math.sqrt(r()) * 12, x = Math.cos(a) * d, z = Math.sin(a) * d, l = CAVE.lake.inside(x, z), w = CAVE.inside(x, z); if (l > -0.15 || w < -2.6 || Object.values(CAVE.holes).some(h => Math.hypot(h.x - x, h.z - z) < 1.7)) continue; const p = step(-1.7, -0.2, l) * 0.9 + step(0.45, 0.62, fbm(x * 0.3 + 3, z * 0.3 + 8, 3)) * 0.8 + step(2.2, 0.4, w) * 0.6; if (r() > p) continue; const h = 0.16 + r() * 0.20; list.push({ p: V(x, CAVE.ground(x, z) - 0.01, z), q: new THREE.Quaternion().setFromAxisAngle(Y, r() * 6), s: V(0.9 + r() * 0.5, h, 0.9 + r() * 0.5), c: C(fbm(x * 0.24 + 40, z * 0.24, 2) > 0.52 ? '#46ffd0' : r() < 0.2 ? '#c08bff' : '#4cc4ff') }); }
    this.grass = this.many(this.geo({ position: [pos, 3], normal: [pos.map((_, i) => i % 3 === 1 ? 1 : 0), 3], aT: [t, 1] }), this.mat('attribute float aT; varying float vT; varying float vNear; void main() { vT = aT; vec3 at = instanceMatrix[3].xyz; vec2 d = at.xz - uHer.xz; float l = length(d); vNear = smoothstep(2.4, .3, l) * smoothstep(2.4, .4, uHer.y); vec3 p = position; mat3 m = mat3(instanceMatrix); vec3 o = vec3(sin(uTime * 1.1 + at.x) * .025, 0., cos(uTime * .9 + at.z) * .02) * aT * aT; o.xz += d / max(l, .05) * smoothstep(.65, .15, l) * step(uHer.y, .8) * .2 * aT; p += transpose(m) * o / vec3(dot(m[0], m[0]), dot(m[1], m[1]), dot(m[2], m[2])); gl_Position = put(p, normal); }', `varying float vT; varying float vNear; void main() { float g = trod(vW.xz); vec3 c = vK * (.05 + .30 * vT * vT + (vNear * .95 + g * .8) * (.15 + .95 * vT * vT)); c += vec3(1.) * smoothstep(.86, 1., vT) * (.12 + .5 * vNear); gl_FragColor = vec4(air(c, vW), 1.);`, {}, { side: THREE.DoubleSide }), list);
    // lanterns: a bowed stalk with a light hanging from it
    const curve = new THREE.CatmullRomCurve3([[0, 0, 0], [0.02, 0.45, 0], [0.10, 0.82, 0], [0.24, 0.96, 0], [0.34, 0.88, 0]].map(q => V(...q))), tube = new THREE.TubeGeometry(curve, 14, 0.012, 5), bell = new THREE.LatheGeometry([[0.004, 0.10], [0.05, 0.085], [0.085, 0.03], [0.078, -0.03], [0.095, -0.07]].map(q => new THREE.Vector2(...q)), 10); bell.translate(0.34, 0.78, 0); const drop = new THREE.SphereGeometry(0.034, 8, 6); drop.translate(0.34, 0.72, 0);
    const P = [], N = [], K = [], I = []; for (const [q, k] of [[tube, 0], [bell, 1], [drop, 2]]) { const o = P.length / 3; P.push(...q.attributes.position.array); N.push(...q.attributes.normal.array); for (let i = 0; i < q.attributes.position.count; i++) K.push(k); for (const i of q.index.array) I.push(o + i); }
    const lan = []; for (let i = 0; i < 900 && lan.length < 96; i++) { const a = r() * 6.283, d = 5.2 + r() * 10, x = Math.cos(a) * d, z = Math.sin(a) * d; if (CAVE.lake.inside(x, z) > -0.25 || CAVE.inside(x, z) < -2.4 || Object.values(CAVE.holes).some(h => Math.hypot(h.x - x, h.z - z) < 1.8) || CAVE.solids.some(q => Math.hypot(q.x - x, q.z - z) < q.r + 0.3) || fbm(x * 0.4, z * 0.4 + 30, 2) < 0.47) continue; const s = 0.55 + r() * 0.65; lan.push({ p: V(x, CAVE.ground(x, z) - 0.02, z), q: new THREE.Quaternion().setFromAxisAngle(Y, r() * 6.283), s: V(s, s, s), c: C(GLOW[[0, 2, 3, 4, 1][r() * 5 | 0]]) }); }
    this.many(this.geo({ position: [P, 3], normal: [N, 3], aPart: [K, 1], index: I }), this.mat('attribute float aPart; varying float vQ; varying float vNear; void main() { vQ = aPart; vec3 at = instanceMatrix[3].xyz; vNear = smoothstep(3., .6, distance(at.xz, uHer.xz)); vec3 p = position; float k = p.y * p.y; p.x += sin(uTime * 1.2 + at.x * 2.) * .03 * k; p.z += cos(uTime + at.z * 2.) * .03 * k; gl_Position = put(p, normal); }', `varying float vQ; varying float vNear; void main() { makeWay(vW); vec3 n = normalize(vN), V = normalize(cameraPosition - vW); float fr = pow(1. - abs(dot(n, V)), 1.6), b = .55 + .8 * vNear + .1 * sin(uTime * 1.4 + vW.x * 3.); vec3 c = vQ < .5 ? ${glsl('#2f6f7a')} * (.35 + .5 * vP.y) + vK * .06 : vQ < 1.5 ? vK * (.30 + .6 * fr) * b : mix(vK, vec3(1.), .6) * b * 1.5; gl_FragColor = vec4(air(c, vW), 1.);`, {}, { side: THREE.DoubleSide }), lan); this.lanterns = lan;
    for (const q of lan) if (r() < 0.6) this.halos.push([q.p.x, q.p.y + 0.75 * q.s.y, q.p.z, 0.9 * q.s.y, '#' + q.c.getHexString(), 0.10]);
  }

  // ---- what comes through the roof from the pools ----
  streams() {
    const L = RAINBOW.layers.map(h => glsl(HUES[h])); this.scene.add(this.flow = new THREE.Group());
    // the streams are drawn solid (with holes), so that the light of what stands behind them doesn't shine over them
    this.falls = {}; for (const [k, w] of [['honey', 0.13], ['sand', 0.24], ['rainbow', 0.25]]) { const q = CAVE.holes[k], y0 = CAVE.ground(q.x, q.z) - 0.05, y1 = CAVE.ceiling(q.x, q.z), h = y1 - y0, g = new THREE.CylinderGeometry(w * 0.8, w * 1.15, h, 26, 30, true); g.translate(0, h / 2, 0);
      const body = k === 'honey' ? `float u = atan(vP.z, vP.x) / 6.28318, f = texture2D(uNoise, vec2(u * 2., vP.y * .10 + uTime * .10)).r; vec3 c = mix(${glsl('#d97a08')}, ${glsl('#ffc044')}, f) * .85; vec3 r = reflect(-V, n); c += vec3(1., .9, .6) * smoothstep(.80, .95, dot(r, normalize(vec3(-.5, .3, .6)))) * .9; float a = 1.;`
        : `float u = atan(vP.z, vP.x) / 6.28318; vec4 f = texture2D(uNoise, vec2(u * 3., vP.y * .22 + uTime * .85)), f2 = texture2D(uNoise, vec2(u * 9. + .3, vP.y * .7 + uTime * 1.6)); ${k === 'sand' ? `vec3 c = mix(mix(${glsl('#e8b86c')}, ${glsl('#ffe6b0')}, f2.g), ${glsl(HUES[1])} * (.85 + .5 * f2.g), smoothstep(-.1, .1, sin(u * 6.28318 + 1.) + (f.r - .5) * .6));` : `vec3 R[5]; R[0] = ${L[0]}; R[1] = ${L[1]}; R[2] = ${L[2]}; R[3] = ${L[3]}; R[4] = ${L[4]}; vec3 c = R[int(mod(u * 5. + (f.r - .5) * 1.4 + vP.y * .10 + uTime * .16 + 20., 5.))] * (.85 + .45 * f2.g);`} float f3 = texture2D(uNoise, vec2(u * 17., vP.y * 1.1 + uTime * 2.0)).g; c *= .45 + .85 * smoothstep(.3, .75, f3); float a = smoothstep(.34, .56, f.r * .45 + f2.g * .35 + f3 * .30 + .25 * (1. - abs(dot(n, V)) * .0) - .18 * pow(1. - abs(dot(n, V)), 2.));`;
      const m = this.add(g, this.mat(`void main() { vec3 p = position; float wob = ${k === 'honey' ? '.05' : '.02'}; p.x += sin(p.y * 1.1 + uTime * .8) * wob; p.z += cos(p.y * .9 + uTime * .6) * wob; ${k === 'honey' ? `p.xz *= 1. + .9 * exp(-p.y * 3.) + .10 * sin(p.y * 5. + uTime * 2.);` : ''} gl_Position = put(p, normal); }`, `void main() { makeWay(vW); vec3 n = normalize(vN), V = normalize(cameraPosition - vW); ${body} a *= max(smoothstep(.45, 1.1, distance(vW.xz, uHer.xz)), smoothstep(1.7, 2.3, vW.y - uHer.y));      /* it parts where she stands in it */ if (a < .10 + .8 * texture2D(uNoise, vec2(atan(vP.z, vP.x) * 1.4, vP.y * .8 + uTime * .9)).b) discard; gl_FragColor = vec4(air(c, vW), 1.);`, {}, { side: THREE.DoubleSide }), 0); m.position.set(q.x, y0, q.z); this.falls[k] = m;
      // the daylight that leaks in with it
      const s = new THREE.CylinderGeometry(0.55, 2.3, h, 28, 1, true); s.translate(0, h / 2, 0); const b = this.add(s, this.mat('void main() { gl_Position = put(position, normal); }', `void main() { vec3 n = normalize(vN), V = normalize(cameraPosition - vW); float e = pow(abs(dot(n, V)), 1.6), y = vP.y / ${f2(h)}, st = texture2D(uNoise, vec2(atan(vP.z, vP.x) * .7 + uTime * .006, y * .12)).r; vec3 c = ${glsl({ honey: '#ffb23c', sand: '#ffe2ac', rainbow: '#ffb4ea' }[k])}; gl_FragColor = vec4(c * e * (.03 + .085 * y) * smoothstep(.0, .22, y) * (.4 + 1.1 * smoothstep(.35, .7, st)), 1.);`, {}, { transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide }), 3); b.position.set(q.x, y0, q.z);
      this.halos.push([q.x, y1 - 0.7, q.z, 3.6, { honey: '#ffb23c', sand: '#ffe6b8', rainbow: '#ffc0ee' }[k], 0.18]); }
  }

  // ---- the lake: a mirror that lights up where it is stirred ----
  lake() {
    const s = this.sim, n = s.lake.n; this.lakePx = new Uint8Array(n * n * 2); const t = this.lakeTex = new THREE.DataTexture(this.lakePx, n, n, THREE.RGFormat); t.unpackAlignment = 1; t.magFilter = t.minFilter = THREE.LinearFilter; t.needsUpdate = true; this.rt = new THREE.WebGLRenderTarget(16, 16, { type: THREE.HalfFloatType, samples: 0 }); this.eye = new THREE.PerspectiveCamera(); this.uMirror = { value: 1 }; this.uRefl = { value: new THREE.Matrix4() };
    this.mirrorLevel = 2;
    this.lakeFrustum = new THREE.Frustum();
    this.lakeClip = new THREE.Matrix4();
    this.mirrorSize = new THREE.Vector2();
    this.mirrorPose = new THREE.Matrix4();
    const g = new THREE.PlaneGeometry(CAVE.lake.r * 2.1, CAVE.lake.r * 2.1, 1, 1); g.rotateX(-Math.PI / 2); const m = this.water = this.add(g, this.mat('uniform mat4 uRefl; varying vec4 vR; void main() { gl_Position = put(position, normal); vR = uRefl * vec4(vW, 1.); }', `uniform sampler2D uLake; uniform sampler2D uSky; uniform float uMirror; varying vec4 vR; void main() {
      vec2 uv = vW.xz / ${f2(CAVE.lake.r * 2)} + .5; vec4 L = texture2D(uLake, uv); float e = 1. / ${n}.; vec2 gr = vec2(texture2D(uLake, uv + vec2(e, 0.)).r - texture2D(uLake, uv - vec2(e, 0.)).r, texture2D(uLake, uv + vec2(0., e)).r - texture2D(uLake, uv - vec2(0., e)).r);
      vec4 w1 = texture2D(uNoise, vW.xz * .16 + uTime * vec2(.010, .007)), w2 = texture2D(uNoise, vW.xz * .37 - uTime * vec2(.012, .015)); vec2 sl = gr * 2.6 + (w1.rg - .5) * .10 + (w2.rg - .5) * .06; vec3 V = normalize(cameraPosition - vW); float fr = .16 + .84 * pow(1. - max(0., V.y), 3.);
      vec3 sky = mix(${glsl('#32236c')}, ${glsl('#388bb1')}, w1.r * w2.g);
      if (uMirror > .5) {
        vec2 q = vR.xy / max(vR.w, .001) + sl * vec2(.30, .55);
        sky = texture2D(uSky, clamp(q, .002, .998)).rgb;
      }
      float bed = texture2D(uNoise, vW.xz * .28 + sl * .5).r, li = 1. - abs(texture2D(uNoise, vW.xz * .13 + uTime * .006).r - texture2D(uNoise, vW.xz * .15 - uTime * .008 + .4).r) * 6.; vec3 deep = mix(${glsl('#0a1f55')}, ${glsl('#0f5f86')}, bed) * .55 + ${glsl('#2bd9e8')} * pow(clamp(li, 0., 1.), 5.) * .16;
      vec3 c = mix(deep, sky * 1.12, clamp(fr, 0., 1.)); c += vec3(.7, .9, 1.) * smoothstep(.03, .16, length(gr)) * .10;
      // blue tears: tiny lights in the water that flare up when it moves
      float glow = L.g, big = texture2D(uNoise, vW.xz * .9 + sl).g, dots = speck(vW.xz * 21. + sl * 4., .80), dots2 = speck(vW.xz * 9. + 7. + sl * 2., .86); c += ${glsl('#1e8bff')} * glow * (.55 + .6 * big) + ${glsl('#5ff2ff')} * pow(glow, 1.5) * .75 + ${glsl('#d2fbff')} * (dots * smoothstep(.12, .7, glow) * 1.1 + dots2 * smoothstep(.05, .4, glow) * .8); c += ${glsl('#54e6ff')} * dots2 * .10 * (.5 + .5 * sin(uTime * 1.5 + vW.x * 9.));
      c += vec3(.7, .85, 1.) * uBloom * .26 * smoothstep(5., .6, length(vW.xz)); gl_FragColor = vec4(mix(c, air(c, vW), .6), clamp(.62 + fr * .5 + glow * .3, 0., 1.));`, { uLake: { value: t }, uSky: { value: this.rt.texture }, uMirror: this.uMirror, uRefl: this.uRefl }, { transparent: true, depthWrite: false }), 1); m.position.y = CAVE.lake.y;
  }
  // the lake sees the cave from below the water, upside down
  lighten() {
    if (!this.mirrorLevel) return false;
    this.uMirror.value = --this.mirrorLevel ? 1 : 0;
    this.lastMirror = -Infinity;
    if (!this.mirrorLevel) this.rt.setSize(1, 1);
    return true;
  }
  reflect(cam) {
    // Reject a disk expanded past the irregular shore against the six view planes.
    const y = CAVE.lake.y, radius = CAVE.lake.r + .3;
    this.lakeFrustum.setFromProjectionMatrix(this.lakeClip.multiplyMatrices(cam.projectionMatrix, cam.matrixWorldInverse));
    for (const { normal: n, constant } of this.lakeFrustum.planes) {
      if (constant + y*n.y + radius*Math.hypot(n.x,n.z) < 0) {
        this.lastMirror = -Infinity;
        return;
      }
    }
    const R = this.look.renderer, e = this.eye, size = R.getDrawingBufferSize(this.mirrorSize);
    const full = this.mirrorLevel === 2, scale = Math.min(full ? .5 : .30, (full ? 896 : 512) / Math.max(size.x, size.y, 1));
    const w = Math.max(1, Math.round(size.x*scale)), h = Math.max(1, Math.round(size.y*scale));
    const resized = this.rt.width !== w || this.rt.height !== h;
    // Keep the old projection paired with its texture when reusing a frame.
    const now = this.sim.time, moved = !cam.matrixWorld.equals(this.mirrorPose);
    if (!resized && e.fov === cam.fov && e.aspect === cam.aspect && now >= this.lastMirror &&
        now - this.lastMirror < (full ? (moved ? 0 : 1/30) : 1/20) - .0001) return;
    if (resized) this.rt.setSize(w, h);
    this.lastMirror = now;
    this.mirrorPose.copy(cam.matrixWorld);
    e.fov = cam.fov; e.aspect = cam.aspect; e.near = 0.1; e.far = 60; e.updateProjectionMatrix(); const up = new THREE.Vector3(0, 1, 0).applyQuaternion(cam.quaternion), f = new THREE.Vector3(0, 0, -1).applyQuaternion(cam.quaternion); e.position.set(cam.position.x, 2 * y - cam.position.y, cam.position.z); e.up.set(up.x, -up.y, up.z); e.lookAt(e.position.x + f.x, e.position.y - f.y, e.position.z + f.z); e.updateMatrixWorld(); e.matrixWorldInverse.copy(e.matrixWorld).invert();
    this.uRefl.value.set(0.5, 0, 0, 0.5, 0, 0.5, 0, 0.5, 0, 0, 0.5, 0.5, 0, 0, 0, 1).multiply(e.projectionMatrix).multiply(e.matrixWorldInverse);
    const hide = [this.water, this.ground, this.grass, this.tiny];
    const visible = hide.map(o => o.visible), auto = R.shadowMap.autoUpdate, target = R.getRenderTarget();
    try {
      for (const o of hide) o.visible = false;
      R.shadowMap.autoUpdate = false;
      R.setRenderTarget(this.rt);
      R.render(this.scene, e);
    } finally {
      R.setRenderTarget(target);
      R.shadowMap.autoUpdate = auto;
      hide.forEach((o, i) => { o.visible = visible[i]; });
    }
  }

  // ---- the crystal lotus in the middle ----
  lotus() {
    const W = 9, H = 14, pos = [], idx = [], uv = []; for (let j = 0; j <= H; j++) for (let i = 0; i <= W; i++) { const u = i / W * 2 - 1, v = j / H, w = Math.sin(Math.min(1, v * 1.08 + 0.06) * Math.PI) ** 0.75 * 0.30 * (1 - 0.25 * v); pos.push(u * w, v, -(u * u) * w * 0.75 + Math.sin(v * 2.4) * 0.16); uv.push(u, v); } for (let j = 0; j < H; j++) for (let i = 0; i < W; i++) { const a = j * (W + 1) + i, b = a + W + 1; idx.push(a, a + 1, b, b, a + 1, b + 1); }
    const g = this.geo({ position: [pos, 3], uv: [uv, 2], index: idx }); g.computeVertexNormals(); this.petalG = g; this.uLit = { value: 0 };
    const m = this.mat('attribute vec3 aOwn; varying vec2 vU; varying float vLit; void main() { vU = uv; vLit = aOwn.x; gl_Position = put(position, normal); }', `varying vec2 vU; varying float vLit; void main() { vec3 n = normalize(vN), V = normalize(cameraPosition - vW); if (dot(n, V) < 0.) n = -n; float fr = pow(1. - max(0., dot(n, V)), 2.), rib = smoothstep(.10, .0, abs(fract(vU.x * 3.5 + .5) - .5)) * .4 + smoothstep(.08, 0., abs(vU.x)) * .6, tip = smoothstep(.35, 1., vU.y), t = texture2D(uNoise, vU * vec2(.3, .5) + uTime * .01).r;
      vec3 dim = ${glsl('#6d63c8')} * (.22 + .25 * tip) + ${glsl('#9fb4ff')} * fr * .45, lit = vK * (.30 + .50 * tip + .35 * t) + mix(vK, vec3(1.), .40) * (rib * .22 + fr * .38 + smoothstep(.92, 1., vU.y) * .35); vec3 c = mix(dim, lit, vLit); c *= 1. + uBloom * .12; vec3 R = reflect(-V, n); c += vec3(1.) * smoothstep(.92, .985, dot(R, normalize(vec3(-.35, .8, .45)))) * .5; gl_FragColor = vec4(air(c, vW), 1.);`, {}, { side: THREE.DoubleSide });
    const n = this.petalN = 5 + 5 + 8, own = this.own = new THREE.InstancedBufferAttribute(new Float32Array(n * 3), 3); own.setUsage(THREE.DynamicDrawUsage); const gi = g.clone(); gi.setAttribute('aOwn', own); this.petals = new THREE.InstancedMesh(gi, m, n); for (let i = 0; i < n; i++) this.petals.setColorAt(i, C(i < 10 ? STAR[i % 5] : '#46e0d0')); this.petals.frustumCulled = false; this.scene.add(this.petals); this.lit = [0, 0, 0, 0, 0]; this.open = 0;
    this.heart = this.add(new THREE.SphereGeometry(0.16, 20, 14), this.mat('void main() { gl_Position = put(position, normal); }', `void main() { vec3 n = normalize(vN), V = normalize(cameraPosition - vW); float f = max(0., dot(n, V)); gl_FragColor = vec4(mix(${glsl('#8fb4ff')}, vec3(1., .98, .9), .35 + .65 * uBloom) * (.55 + .6 * f + uBloom * .35), 1.);`)); this.heart.position.set(0, 0.42, 0); this.heart.scale.setScalar(1.25);
    // the column of light, with streaks and rings running up it
    const c = new THREE.CylinderGeometry(0.95, 1.15, 13.4, 40, 1, true); c.translate(0, 6.7, 0); this.column = this.add(c, this.mat('void main() { gl_Position = put(position, normal); }', `void main() { vec3 n = normalize(vN), V = normalize(cameraPosition - vW); float e = pow(abs(dot(n, V)), 1.3), u = atan(vP.z, vP.x) / 6.28318, s = texture2D(uNoise, vec2(u * 2. + vP.y * .05, vP.y * .06 - uTime * .55)).r, s2 = texture2D(uNoise, vec2(u * 5., vP.y * .10 - uTime * 1.1)).g, ring = smoothstep(.80, 1., sin(vP.y * 2.2 - uTime * 6.)) * .35; vec3 h = .5 + .5 * cos(6.28318 * (u + vP.y * .07 - uTime * .10 + vec3(0., .33, .67))); vec3 c = mix(vec3(.75, .85, 1.), h, .80) * (.12 + .9 * smoothstep(.5, .78, s) + .7 * smoothstep(.58, .8, s2) + ring) * e; gl_FragColor = vec4(c * uBloom * smoothstep(13.4, 9., vP.y) * .30, 1.);`, {}, { transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide }), 4); this.column.visible = false;
    const N = 260, r = seeded(9), sp = [], sd = []; for (let i = 0; i < N; i++) { sp.push(0, 0, 0); sd.push(r(), r(), r()); } this.sparks = new THREE.Points(this.geo({ position: [sp, 3], aSeed: [sd, 3] }), this.mat('attribute vec3 aSeed; varying vec3 vC; varying float vA; uniform float uPx; uniform float uBloom; void main() { float t = fract(aSeed.x + uTime * (.16 + .14 * aSeed.y)), a = aSeed.y * 6.283 + t * 9.; float R = (.35 + 1.15 * aSeed.z) * (1. + .3 * sin(t * 9.)); gl_Position = put(vec3(cos(a) * R, t * 12.6, sin(a) * R), vec3(0., 1., 0.)); vA = sin(t * 3.14159) * uBloom; vC = .6 + .4 * cos(6.283 * (aSeed.z + vec3(0., .33, .67))); gl_PointSize = min(30., (.05 + .09 * aSeed.y) * uPx / gl_Position.w); }', 'varying vec3 vC; varying float vA; void main() { float d = length(gl_PointCoord - .5) * 2.; gl_FragColor = vec4(vC * (pow(max(0., 1. - d), 2.) + smoothstep(.3, .1, d)) * vA * 1.4, 1.);', { uPx: this.look.uPx }, { transparent: true, blending: THREE.AdditiveBlending, depthWrite: false })); this.sparks.frustumCulled = false; this.sparks.visible = false; this.sparks.renderOrder = 5; this.scene.add(this.sparks);
    this.halos.push([0, 0.55, 0, 3.0, '#9fc4ff', 0.22]);
  }
  setLotus(dt) {
    const T = this.sim.trip, M = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler(), want = T && T.open ? 1 : 0; this.open += (want - this.open) * (1 - Math.exp(-1.5 * dt)); const o = this.open, breathe = Math.sin(uTime.value * 0.9) * 0.02;
    for (let i = 0; i < this.petalN; i++) { const inner = i < 5, leaf = i >= 10, k = leaf ? i - 10 : i % 5, a = leaf ? k / 8 * 6.2832 + 0.2 : k / 5 * 6.2832 + (inner ? 0 : 0.628), tilt = leaf ? 1.18 + o * 0.22 : lerp(inner ? 0.10 : 0.34, inner ? 0.78 : 1.12, o) + breathe, s = leaf ? 0.95 : inner ? 1.12 : 1.28, r = leaf ? 0.26 : 0.13; q.setFromEuler(e.set(tilt, a, 0, 'YXZ')); this.petals.setMatrixAt(i, M.compose(new THREE.Vector3(Math.sin(a) * r, 0.13, Math.cos(a) * r), q, new THREE.Vector3(s * 1.35, s, s))); this.own.array[i * 3] = leaf ? 0.25 + 0.6 * o : this.lit[k]; }
    this.petals.instanceMatrix.needsUpdate = this.own.needsUpdate = true; const b = this.U.uBloom, to = T && (T.open && T.bloom > 0.6 || T.phase === 'lift') ? 1 : 0; b.value += (to - b.value) * (1 - Math.exp(-1.3 * dt)); this.column.visible = this.sparks.visible = b.value > 0.02; this.column.scale.set(0.35 + 0.65 * b.value, 1, 0.35 + 0.65 * b.value);
  }

  // ---- jellies: they drift through the air down here ----
  jellies() {
    const g = (() => { const s = new THREE.SphereGeometry(1, 30, 14, 0, Math.PI * 2, 0, Math.PI * 0.56), pos = [...s.attributes.position.array], nor = [...s.attributes.normal.array], part = Array(s.attributes.position.count).fill(0), idx = [...s.index.array], arms = 9; for (let i = 0; i < arms; i++) { const a = i / arms * 6.2832, R = i % 3 ? 0.72 : 0.30, w = i % 3 ? 0.035 : 0.11, L = i % 3 ? 2.7 : 1.9; for (let j = 0; j <= 16; j++) for (const sd of [-1, 1]) { pos.push(Math.cos(a) * R - Math.sin(a) * w * sd, -0.05 - j / 16 * L, Math.sin(a) * R + Math.cos(a) * w * sd); nor.push(Math.cos(a), 0, Math.sin(a)); part.push(1 + i * 0.1); } const o = pos.length / 3 - 34; for (let j = 0; j < 16; j++) { const k = o + j * 2; idx.push(k, k + 1, k + 2, k + 1, k + 3, k + 2); } } return this.geo({ position: [pos, 3], normal: [nor, 3], aPart: [part, 1], index: idx }); })();
    const m = this.mat('attribute float aPart; varying float vQ; void main() { vQ = aPart; float ph = instanceMatrix[3].w * 0. + instanceColor.r * 9. + instanceColor.b * 5., t = uTime * 1.7 + ph; vec3 p = position; if (aPart < .5) { float k = 1. + .13 * sin(t - p.y * 1.6) * (1.1 - p.y); p.xz *= k; p.y *= 1. - .10 * sin(t); } else { float y = -p.y; p.x += sin(uTime * 1.3 + y * 1.8 + aPart * 40.) * .13 * y; p.z += cos(uTime * 1.1 + y * 1.6 + aPart * 60.) * .13 * y; p.xz *= 1. + .13 * sin(t) * exp(-y); p.y *= 1. + .06 * sin(t + 1.); } gl_Position = put(p, normal); }', `varying float vQ; void main() { vec3 n = normalize(vN), V = normalize(cameraPosition - vW); float fr = pow(1. - abs(dot(n, V)), 1.7); vec3 c; float a; if (vQ < .5) { float an = atan(vP.z, vP.x), rib = smoothstep(.75, 1., abs(sin(an * 8.))) * .35, spots = smoothstep(.62, .8, texture2D(uNoise, vec2(an * .6, vP.y * .7)).g); c = vK * (.22 + 1.1 * fr + rib + spots * .7) + vec3(1.) * fr * fr * .35 + mix(vK, vec3(1.), .5) * smoothstep(.12, -.12, vP.y) * .55; } else c = vK * (.55 * exp(vP.y * .75) + .10) * 1.2; gl_FragColor = vec4(c * .46 * (1. - far(vW) * .5), 1.);`, {}, { transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide });
    this.jelly = new THREE.InstancedMesh(g, m, 8); this.jellyC = ['#7fb8ff', '#ff9ae0', '#8affd8', '#c49aff', '#ffc98a', '#8fe9ff', '#ffa6b8', '#a6b4ff']; this.jellyC.forEach((c, i) => this.jelly.setColorAt(i, C(c))); this.jelly.frustumCulled = false; this.jelly.renderOrder = 4; this.scene.add(this.jelly); this.jellyAt = this.jellyC.map(() => new THREE.Vector3());
  }
  drift(t) { const p = this.sim.p, cam = this.look.camera.position, falling = this.sim.trip && this.sim.trip.phase === 'fall';      // they make way when she comes down
    const M = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler(); this.jellyAt.forEach((v, i) => { const u = t * (0.045 + i * 0.006) + i * 1.05, R = 6.4 + 4.0 * Math.sin(i * 2.1 + t * 0.03), beat = Math.max(0, Math.sin(t * 1.7 + i * 2)) * 0.10; v.set(Math.cos(u) * R, 4.7 + (i % 3) * 1.2 + Math.sin(t * 0.35 + i * 1.7) * 0.7 + beat, Math.sin(u) * R); if (falling) { const bx = cam.x - p.x, bz = cam.z - p.z, L = Math.hypot(bx, bz) || 1, along = clamp(((v.x - p.x) * bx + (v.z - p.z) * bz) / L, -4, L + 3), nx = -bz / L, nz = bx / L, off = (v.x - p.x) * nx + (v.z - p.z) * nz, want = Math.abs(off) < 3.6 ? (off < 0 ? -3.6 : 3.6) : off; if (along > -4 && along < L + 3) { v.x += nx * (want - off); v.z += nz * (want - off); } } const s = 0.40 + (i % 3) * 0.17; this.jelly.setMatrixAt(i, M.compose(v, q.setFromEuler(e.set(Math.sin(t * 0.3 + i) * 0.22, u, Math.cos(t * 0.26 + i) * 0.22)), new THREE.Vector3(s, s, s))); }); this.jelly.instanceMatrix.needsUpdate = true; }

  // ---- the five stars ----
  starlets() {
    const s = new THREE.Shape(); for (let i = 0; i < 10; i++) { const a = i / 10 * 6.2832 + Math.PI / 2, r = i % 2 ? 0.145 : 0.30; s[i ? 'lineTo' : 'moveTo'](Math.cos(a) * r, Math.sin(a) * r); } s.closePath(); const g = new THREE.ExtrudeGeometry(s, { depth: 0.05, bevelEnabled: true, bevelSize: 0.05, bevelThickness: 0.06, bevelSegments: 4 }); g.translate(0, 0, -0.025); g.computeVertexNormals(); this.starG = g;
    this.starM = this.mat('void main() { gl_Position = put(position, normal); }', `void main() { vec3 n = normalize(vN), V = normalize(cameraPosition - vW); float f = abs(dot(n, V)), fr = pow(1. - f, 1.6); vec3 c = vK * (.50 + .30 * f) + mix(vK, vec3(1.), .55) * (fr * .55 + .06); vec3 R = reflect(-V, n); c += vec3(1.) * smoothstep(.86, .97, dot(R, normalize(vec3(-.35, .7, .6)))) * .5; gl_FragColor = vec4(c, 1.);`);
    const mk = () => { const m = new THREE.InstancedMesh(g, this.starM, 5); STAR.forEach((c, i) => m.setColorAt(i, C(c))); m.frustumCulled = false; return m; }; this.stars = mk(); this.scene.add(this.stars); this.crown = mk(); this.crown.visible = false; this.look.scene.add(this.crown);      // the crown: the same stars, going round her when she is back above
    this.fly = Array.from({ length: 5 }, () => ({ t: -1 })); this.starHalo = STAR.map((c, i) => { const q = CAVE.stars[i]; this.halos.push([q.x, q.y, q.z, 2.6, c, 0.40, i]); return this.halos.length - 1; });
  }
  setStars(dt, t) {
    const T = this.sim.trip, p = this.sim.p, M = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler(), S = new THREE.Vector3(), V = new THREE.Vector3();
    CAVE.stars.forEach((s, i) => { const f = this.fly[i]; let k = 1; V.set(s.x, s.y + Math.sin(t * 1.6 + i * 1.3) * 0.12, s.z); if (f.t >= 0) { f.t += dt; const u = Math.min(1, f.t / 1.5), w = step(0, 1, u), a = i / 5 * 6.2832; V.set(lerp(f.x, Math.sin(a) * 0.35, w), lerp(f.y, 0.75, w) + Math.sin(u * Math.PI) * 2.6, lerp(f.z, Math.cos(a) * 0.35, w)); k = 1 - 0.55 * w; if (u < 1 && Math.random() < dt * 60) this.look.bit(3, V.x, V.y, V.z, (Math.random() - 0.5) * 0.5, -0.2, (Math.random() - 0.5) * 0.5, 0.09, 0.8, C(STAR[i])); if (u >= 1) { if (!f.done) { f.done = true; this.look.spray(3, 26, V.x, 0.7, V.z, 0.15, 1.3, 1.8, 0.07, 0.9, [C(STAR[i]), C('#ffffff')]); } k = 0; } } if (T && T.got[i] && f.t < 0) k = 0;
      this.lit[i] += ((f.done ? 1 : 0) - this.lit[i]) * (1 - Math.exp(-3 * dt)); this.stars.setMatrixAt(i, M.compose(V, q.setFromEuler(e.set(0, Math.atan2(this.look.camera.position.x - V.x, this.look.camera.position.z - V.z) + Math.sin(t * 1.1 + i) * 0.55, Math.sin(t * 0.8 + i) * 0.22)), S.set(k, k, k))); this.haloAt(this.starHalo[i], V, k * (2.5 + 0.35 * Math.sin(t * 3 + i))); }); this.stars.instanceMatrix.needsUpdate = true;
  }
  // called above ground, too
  setCrown(t) { if (!this.crown) return; const s = this.sim, on = s.orbit > 0 && !s.trip; this.crown.visible = on; if (!on) return; const M = new THREE.Matrix4(), q = new THREE.Quaternion(), k = 0.42 * Math.min(1, s.orbit / 4), S = new THREE.Vector3(k, k, k), p = s.p; for (let i = 0; i < 5; i++) { const a = t * 1.5 + i / 5 * 6.2832; this.crown.setMatrixAt(i, M.compose(new THREE.Vector3(p.x + Math.cos(a) * 0.9, Math.max(p.y, -0.6) + 1.45 + Math.sin(t * 2.1 + i * 1.7) * 0.16, p.z + Math.sin(a) * 0.9), q.setFromAxisAngle(new THREE.Vector3(0, 1, 0), -a + t), S)); if (Math.random() < 0.02) { const c = C(STAR[i]); this.look.bit(3, p.x + Math.cos(a) * 0.9, Math.max(p.y, -0.6) + 1.45, p.z + Math.sin(a) * 0.9, 0, -0.35, 0, 0.055, 1.1, c); } } this.crown.instanceMatrix.needsUpdate = true; }

  // ---- soft light round everything that shines: flat discs that always face the viewer ----
  halo() {
    const g = new THREE.PlaneGeometry(1, 1), n = this.halos.length, m = this.mat('varying vec2 vU; void main() { vU = uv * 2. - 1.; vec4 w = modelMatrix * instanceMatrix * vec4(0., 0., 0., 1.); float s = length(instanceMatrix[0].xyz); vW = w.xyz; vK = instanceColor; vN = vP = vec3(0.); vec4 v = viewMatrix * w; v.xy += position.xy * s; v.z += min(.6, s * .12); gl_Position = projectionMatrix * v; }', 'varying vec2 vU; void main() { float d = length(vU), k = pow(max(0., 1. - d), 2.4); gl_FragColor = vec4(vK * k * (.9 + .1 * sin(uTime * 1.1 + vW.x * 3. + vW.z)) * (1. - far(vW) * .35), 1.);', {}, { transparent: true, blending: THREE.AdditiveBlending, depthWrite: false }); this.haloM = new THREE.InstancedMesh(g, m, n); const M = new THREE.Matrix4(); this.halos.forEach(([x, y, z, s, c, k], i) => { this.haloM.setMatrixAt(i, M.makeScale(s, s, s).setPosition(x, y, z)); this.haloM.setColorAt(i, C(c).multiplyScalar(k * 0.62)); }); this.haloM.frustumCulled = false; this.haloM.renderOrder = 3; this.scene.add(this.haloM);
  }
  haloAt(i, v, s) { this.haloM.setMatrixAt(i, new THREE.Matrix4().makeScale(s, s, s).setPosition(v.x, v.y, v.z)); this.haloM.instanceMatrix.needsUpdate = true; }

  // motes that drift about; they shy away from her a little
  dust() { const r = seeded(23), pos = [], s = []; for (let i = 0; i < 620; i++) { const a = r() * 6.283, d = Math.sqrt(r()) * 16; pos.push(Math.cos(a) * d, 0.2 + r() * r() * 8, Math.sin(a) * d); s.push(r(), r(), r()); } this.motes = new THREE.Points(this.geo({ position: [pos, 3], aSeed: [s, 3] }), this.mat('attribute vec3 aSeed; varying float vA; varying float vH; uniform float uPx; void main() { float t = uTime * (.12 + .15 * aSeed.x); vec3 p = position + vec3(sin(t * 2.1 + aSeed.y * 9.) * .9, sin(t * 1.3 + aSeed.z * 9.) * .6, cos(t * 1.7 + aSeed.x * 9.) * .9); vec3 d = p - uHer - vec3(0., .9, 0.); float l = length(d); p += d / max(l, .1) * smoothstep(1.4, .2, l) * .7; gl_Position = put(p, vec3(0., 1., 0.)); vA = pow(.5 + .5 * sin(uTime * (.8 + aSeed.y * 1.6) + aSeed.z * 30.), 2.5); vH = aSeed.y; gl_PointSize = min(22., (.05 + .07 * aSeed.z) * uPx / gl_Position.w); }', `varying float vA; varying float vH; void main() { float d = length(gl_PointCoord - .5) * 2.; vec3 c = vH < .4 ? ${glsl('#8ff5ff')} : vH < .7 ? ${glsl('#ffe59a')} : ${glsl('#e7a8ff')}; gl_FragColor = vec4(c * (pow(max(0., 1. - d), 2.) + .8 * smoothstep(.32, .1, d)) * vA * (1. - far(vW) * .5), 1.);`, { uPx: this.look.uPx }, { transparent: true, blending: THREE.AdditiveBlending, depthWrite: false })); this.motes.frustumCulled = false; this.motes.renderOrder = 4; this.scene.add(this.motes); }

  // ---- coming and going ----
  enter(on) {
    if (on) { this.prepare(); this.lastMirror = -Infinity; }
    const L = this.look, to = on ? this.scene : L.scene; this.on = on; uBelow.value = on ? 1 : 0; L.stage = on ? this.scene : null; for (const o of [...L.parts, L.blobs, L.threads, L.bitsMesh]) to.add(o); L.parts[0].material.envMapIntensity = on ? 0.10 : 0.6; for (const o of [L.goopMat, L.threadMat]) if (o) o.envMapIntensity = on ? 0.3 : 1.6;
    if (on) { this.fly.forEach(f => { f.t = -1; f.done = false; }); this.lit.fill(0); this.open = 0; this.U.uBloom.value = this.U.uFound.value = 0; this.U.uWave.value.z = -99; this.guideT = 6; this.last = uTime.value; }
  }
  happened(e) {
    const s = this.sim, L = this.look; if (e.type === 'slip') this.warm(); if (e.type === 'arrive') this.enter(true); if (e.type === 'back') this.enter(false); if (!this.on) return;
    if (e.type === 'step' || e.type === 'thud' || e.type === 'land') { const v = this.U.uSteps.value[this.stepN = (this.stepN + 1) % 6]; v.set(e.x, e.z, s.time, 0); }
    if (e.type === 'thud') { const S = L.shades(e.pit.layers ? 'all' : 0); if (e.pit.grain) L.spray(0, 90, e.x, e.y + 0.05, e.z, 0.5, 1.4, 2.2, 0.036, 0.9, S); else for (let i = 0; i < 12; i++) { const a = i / 12 * 6.283; L.blob(e.x + Math.cos(a) * 0.4, e.y + 0.1, e.z + Math.sin(a) * 0.4, Math.cos(a) * 1.3, 1.5 + Math.random(), Math.sin(a) * 1.3, 0.05); } }
    if (e.type === 'stir') L.spray(3, 5, e.x, CAVE.lake.y + 0.04, e.z, 0.3, 0.5, 0.9, 0.034, 0.6, [C('#7ff4ff'), C('#4aa8ff')]); if (e.type === 'plash') L.spray(3, 40, e.x, CAVE.lake.y + 0.05, e.z, 0.35, 1.5, 2.6, 0.046, 0.9, [C('#9ff8ff'), C('#4aa8ff'), C('#ffffff')]);
    if (e.type === 'boing') { const q = CAVE.caps[e.i], c = ['#ffb14a', '#3dffc0', '#ff6ec4'][e.i]; this.springs[e.i].v = -9; L.spray(3, 26, q.x, q.h + 0.1, q.z, q.r * 0.8, 0.9, 1.6, 0.075, 1.1, [C(c), C('#ffffff')]); }
    if (e.type === 'star' || e.type === 'bloom' || e.type === 'thud') this.U.uWave.value.set(e.type === 'star' ? e.sx : e.x, e.type === 'star' ? e.sz : e.z, s.time, 0);
    if (e.type === 'star') { const f = this.fly[e.i]; f.t = 0; f.done = false; f.x = e.sx; f.y = e.sy; f.z = e.sz; this.last = uTime.value; L.spray(3, 34, e.sx, e.sy, e.sz, 0.1, 1.7, 1.6, 0.085, 1.0, [C(STAR[e.i]), C('#ffffff')]); }
    if (e.type === 'bloom') this.last = uTime.value + 999;
  }
  // now and then a little light flies from her to the nearest star she hasn't found
  guide(dt) {
    const T = this.sim.trip, p = this.sim.p; if (!T || T.phase !== 'in' || T.open) { if (T && T.open && T.phase === 'in') { this.guideT -= dt; if (this.guideT < 0) { this.guideT = 3; this.gd = { t: 0, x: p.x, y: p.y + 1.2, z: p.z, to: { x: 0, y: 0.9, z: 0 }, c: '#ffffff' }; } } } else { this.guideT -= dt; if (this.guideT < 0) { let best = null; CAVE.stars.forEach((s, i) => { if (!T.got[i]) { const d = Math.hypot(s.x - p.x, s.z - p.z) + (s.y > 2 ? 3 : 0); if (!best || d < best.d) best = { d, s, i }; } }); if (best) { this.guideT = 6.5; this.gd = { t: 0, x: p.x, y: p.y + 1.2, z: p.z, to: best.s, c: STAR[best.i] }; } } }
    const g = this.gd; if (!g) return; g.t += dt / 1.8; if (g.t >= 1) { this.gd = null; return; } const w = step(0, 1, g.t), x = lerp(g.x, g.to.x, w), y = lerp(g.y, g.to.y, w) + Math.sin(g.t * Math.PI) * 0.9 + Math.sin(g.t * 14) * 0.12, z = lerp(g.z, g.to.z, w); for (let i = 0; i < 2; i++) this.look.bit(3, x + (Math.random() - 0.5) * 0.08, y, z + (Math.random() - 0.5) * 0.08, 0, -0.15, 0, 0.10 + Math.random() * 0.05, 0.9, C(i ? '#ffffff' : g.c));
  }
  draw(dt) {
    const s = this.sim, p = s.p, t = s.time, L = this.look; this.U.uHer.value.set(p.x, p.y, p.z); this.sun.target.position.set(p.x, p.y, p.z); this.sun.position.set(p.x - 3, p.y + 9, p.z + 4);
    const h = s.lake.h, g = s.glow.h, px = this.lakePx; for (let i = 0; i < h.length; i++) { px[i * 2] = clamp(128 + h[i] * 600, 0, 255); px[i * 2 + 1] = Math.min(255, g[i] * 255); } this.lakeTex.needsUpdate = true;
    for (const q of this.springs) { const n = Math.max(1, Math.ceil(dt / 0.01)); for (let i = 0; i < n; i++) { q.v += (-q.k * 260 - q.v * 11) * dt / n; q.k += q.v * dt / n; } const k = clamp(q.k, -0.55, 0.5); q.top.position.y = q.y0 + k * 0.42; q.top.scale.y = q.s0 * (1 + k * 0.5); q.top.scale.x = q.top.scale.z = q.s0 / 0.72 * 1.06 * (1 - k * 0.12); }
    { const T = s.trip, f = this.U.uFound, to = T ? 1 - T.left / 5 : 0; f.value += (to - f.value) * (1 - Math.exp(-0.9 * dt)); } this.drift(t); this.setStars(dt, t); this.setLotus(dt); this.guide(dt);
    for (const k of ['sand', 'rainbow', 'honey']) if (Math.random() < dt * (k === 'honey' ? 1.6 : 34)) { const q = CAVE.holes[k], a = Math.random() * 6.283, r = 0.3; if (k === 'honey') L.blob(q.x + Math.cos(a) * 0.25, 1.3, q.z + Math.sin(a) * 0.25, Math.cos(a) * 0.3, 0.4, Math.sin(a) * 0.3, 0.03); else { const S = L.shades(k === 'rainbow' ? 'all' : Math.sin(a + 1) > 0 ? 1 : 0); L.bit(0, q.x + Math.cos(a) * r, 0.75, q.z + Math.sin(a) * r, Math.cos(a) * 0.9, 0.9 + Math.random(), Math.sin(a) * 0.9, 0.034, 0.9, S[Math.random() * S.length | 0]); } }
    // her own light: what falls on her from all the lamps, and from which side
    const l = this.lightAt(p.x, p.y + 0.9, p.z), H = L.her, soft = v => 0.95 * v / (0.75 + v); H.uCaveC.value.setRGB(soft(l[0]) + 0.10, soft(l[1]) + 0.10, soft(l[2]) + 0.15).addScalar(this.U.uBloom.value * 0.32 * step(6, 0, Math.hypot(p.x, p.z))); H.uCaveD.value.set(l[3], l[4], l[5]).transformDirection(L.camera.matrixWorldInverse); if (this.uMirror.value) this.reflect(L.camera);
  }
  // main calls this after the meadow appears. An early descent can safely
  // drain the remaining queue on arrival without duplicating any geometry.
  warm() {
    if (this.warming) return this.warming;
    const idle = globalThis.requestIdleCallback
      ? fn => globalThis.requestIdleCallback(fn, { timeout: 100 })
      : fn => setTimeout(fn, 16);
    this.warming = new Promise((resolve, reject) => {
      const next = () => {
        try {
          if (!this.jobs.length) return resolve();
          this.jobs.shift().call(this);
          if (this.jobs.length) return idle(next);
          const R = this.look.renderer;
          resolve(R.compileAsync?.(this.scene, this.look.camera).catch(() => {}));
        } catch (error) { reject(error); }
      };
      idle(next);
    });
    return this.warming;
  }
}
