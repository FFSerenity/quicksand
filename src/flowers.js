// Draws the flowers she plants (the list is in garden.js): one shape for each colour of sand, and a sunflower for honey.
// They come up out of the ground, open, sway and lean away from her like the rest of the meadow; all of that happens on the graphics chip.
import * as THREE from 'three';
import { C, extend } from './look.js';

const GREEN = ['#3f7a30', '#86b34c'].map(C);
// petals: how many, length, half width, how steeply they stand at the root and at the tip (0 flat, 1.57 upright), pointed; heart: size, colour; deep: colour at the root of a petal.
// Lengths are for a flower one unit tall; tall: how tall it really is (m);
// nod: how far the flower turns to whoever is looking. The colours are those of the sand (HUES), stronger, for they stand among a lot of green.
const KINDS = [
  { col: '#fffdf4', tall: 0.44, nod: 1, rows: [[11, 0.27, 0.060, 0.30, -0.10]], heart: [0.095, '#f6b62c'], deep: '#f3ecd2' },                                       // plain sand: a daisy
  { col: '#8f52ea', tall: 0.46, nod: 0.9, rows: [[5, 0.28, 0.120, 0.55, 0.05], [5, 0.17, 0.070, 1.0, 0.6]], heart: [0.05, '#ffe58a'], deep: '#5a36ad' },               // purple: a columbine
  { col: '#ff5f9f', tall: 0.50, nod: 0.25, rows: [[3, 0.36, 0.150, 0.95, 1.75], [3, 0.35, 0.145, 1.15, 1.65]], heart: [0.03, '#ffe9a8'], deep: '#ffc2d6' },             // pink: a tulip
  { col: '#ff7a1c', tall: 0.47, nod: 0.8, rows: [[5, 0.28, 0.150, 0.80, 0.15]], heart: [0.075, '#4a2a3a'], deep: '#c93a10' },                                          // orange: a poppy
  { col: '#ffd30f', tall: 0.42, nod: 0.8, rows: [[6, 0.23, 0.115, 0.95, 0.45]], heart: [0.075, '#f29a1f'], deep: '#f2b21c' },                                          // yellow: a buttercup
  { col: '#22a9ea', tall: 0.45, nod: 0.9, rows: [[9, 0.27, 0.062, 0.45, 0.10, 1], [7, 0.17, 0.045, 1.0, 0.7, 1]], heart: [0.05, '#5a4fc0'], deep: '#1467b0' },         // blue: a cornflower
  { col: '#ffb810', tall: 0.66, nod: 1.15, rows: [[13, 0.21, 0.055, 0.25, 0.0, 1], [13, 0.17, 0.045, 0.6, 0.3, 1]], heart: [0.125, '#6b3d1c'], deep: '#e8930f' },     // honey: a sunflower
];

function shape({ col, rows, heart, deep, nod }) {
  // every corner has two places: in the open flower, and in the bud. paint: its colour. up: 0 at the ground, 1 at the top of the stalk; the flower itself has 1 + nod
  const pos = [], bud = [], paint = [], up = [], dark = C(deep), full = C(col), white = C('#ffffff'), mid = C(heart[1]);
  const tri = (...v) => { for (const [p, b, c, t] of v) { pos.push(...p); bud.push(...(b || p)); paint.push(c.r, c.g, c.b); up.push(t); } }, quad = (a, b, c, d) => { tri(a, b, c); tri(a, c, d); };
  const stalk = (y, x, z) => [[x, y, z], null, GREEN[0].clone().lerp(GREEN[1], y), y];
  for (const a of [0.3, 1.87]) { const c = Math.cos(a) * 0.022, s = Math.sin(a) * 0.022; quad(stalk(0, -c, -s), stalk(0, c, s), stalk(0.5, c * 0.8 + 0.02, s * 0.8), stalk(0.5, -c * 0.8 + 0.02, -s * 0.8)); quad(stalk(0.5, -c * 0.8 + 0.02, -s * 0.8), stalk(0.5, c * 0.8 + 0.02, s * 0.8), stalk(1, c * 0.7, s * 0.7), stalk(1, -c * 0.7, -s * 0.7)); }
  for (const [a, l] of [[0.9, 0.40], [3.6, 0.46], [5.3, 0.32]]) {                   // leaves
    const c = Math.cos(a), s = Math.sin(a), at = (k, w, y) => [[c * k - s * w, y, s * k + c * w], null, GREEN[0].clone().lerp(GREEN[1], k / l * 0.9), y]; quad(at(0.01, -0.012, 0.03), at(0.01, 0.012, 0.03), at(l * 0.55, 0.055, 0.24), at(l * 0.55, -0.055, 0.24)); tri(at(l * 0.55, -0.055, 0.24), at(l * 0.55, 0.055, 0.24), at(l, 0, 0.27)); }
  rows.forEach(([n, len, wide, e0, e1, sharp], row) => {
    const r0 = heart[0] * 0.55, line = (from, to, r) => { const out = [[r, 0]]; let x = r, y = 0; for (let i = 0; i < 3; i++) { const e = from + (to - from) * (i + 0.5) / 3; x += Math.cos(e) * len / 3; y += Math.sin(e) * len / 3; out.push([x, y]); } return out; }, open = line(e0, e1, r0), shut = line(1.35, 1.95, r0 * 0.7);
    for (let i = 0; i < n; i++) {
      const a = (i + (row ? 0.5 : 0) + 0.12 * Math.sin(i * 5.1)) / n * 6.283, c = Math.cos(a), s = Math.sin(a), tone = [1.06, 0.86, 0.99, 0.80, 0.93][i % 5] * (row ? 1.06 : 1), lift = 1 + row * 0.02, widths = sharp ? [0.45, 0.9, 1, 0] : [0.35, 0.85, 1, 0.55];
      const at = (k, side) => { const w = wide * widths[k] * side, [x, y] = open[k], [X, Y] = shut[k], W = w * 0.55, c1 = dark.clone().lerp(full, [0, 0.55, 1, 1][k]).multiplyScalar(tone); return [[c * x - s * w, lift + y, s * x + c * w], [c * X - s * W, lift + Y, s * X + c * W], c1, 1 + nod]; };
      quad(at(0, -1), at(0, 1), at(1, 1), at(1, -1)); quad(at(1, -1), at(1, 1), at(2, 1), at(2, -1)); if (sharp) tri(at(2, -1), at(2, 1), at(3, 0)); else quad(at(2, -1), at(2, 1), at(3, 1), at(3, -1));
    }
  });
  const [r, ] = heart, seg = 7, small = p => [p[0] * 0.3, 1 + (p[1] - 1) * 0.3, p[2] * 0.3], edge = i => { const a = i / seg * 6.283, p = [Math.cos(a) * r, 1.03, Math.sin(a) * r]; return [p, small(p), mid.clone().multiplyScalar(0.72), 1 + nod]; }, top = i => { const a = i / seg * 6.283, p = [Math.cos(a) * r * 0.55, 1.03 + r * 0.5, Math.sin(a) * r * 0.55]; return [p, small(p), mid, 1 + nod]; }, tip = [[0, 1.03 + r * 0.55, 0], small([0, 1.03 + r * 0.55, 0]), mid.clone().lerp(white, 0.12), 1 + nod];
  for (let i = 0; i < seg; i++) { quad(edge(i), edge(i + 1), top(i + 1), top(i)); tri(top(i), top(i + 1), tip); }
  const g = new THREE.BufferGeometry(); for (const [name, a, k] of [['position', pos, 3], ['aBud', bud, 3], ['aPaint', paint, 3], ['aT', up, 1]]) g.setAttribute(name, new THREE.Float32BufferAttribute(a, k)); g.setAttribute('normal', new THREE.Float32BufferAttribute(up.flatMap(() => [0, 1, 0]), 3)); return g;
}

export class Flowers {
  // wind: how plants sway and lean (blow and mine, from painted.js); uWho: where she is
  constructor(scene, garden, wind, uWho) {
    this.garden = garden; this.seen = -1; const max = 1500 + 20;
    const mat = extend(new THREE.MeshLambertMaterial({ side: THREE.DoubleSide }), { key: 'planted', uniforms: { uWho }, vPars: 'attribute vec3 aBud; attribute vec3 aPaint; attribute float aT; attribute vec4 aLife; varying vec3 vPaint; varying float vUp;' + wind,
      // aLife: when it came up, how big it was before it last grew (as a share of now), when that was, a number of its own
      vMain: `vPaint = aPaint; vUp = min(1., aT); vec3 at = instanceMatrix[3].xyz; float age = uTime - aLife.x, fed = max(0., uTime - aLife.z), size = 1. - (1. - aLife.y) * exp(-fed * 5.) * cos(fed * 11.);
        float open = smoothstep(.14, .75, age); open += sin(open * 3.1416) * .12; transformed = mix(aBud, position, open);
        if (aT > 1.) { vec3 to = mine(instanceMatrix, cameraPosition - at); vec2 d = normalize(to.xz + .0001); float tip = (aT - 1.) * open * .52 * (1.5708 - atan(to.y, length(to.xz))), c = cos(tip), s = sin(tip); vec3 q = transformed - vec3(0., 1., 0.); float along = dot(q.xz, d); q.xz += d * (along * (c - 1.) + q.y * s); q.y = q.y * c - along * s; transformed = q + vec3(0., 1., 0.); }
        transformed *= age < 0. ? 0. : max(0., size);
        transformed += mine(instanceMatrix, blow(at + aLife.w, min(1., aT), .8) * .8);`,
      fPars: 'varying vec3 vPaint; varying float vUp;', bump: 'normal = normalize((viewMatrix * vec4(0., 1., 0., 0.)).xyz);', color: 'diffuseColor.rgb *= vPaint * (.72 + .36 * vUp);' });
    this.kinds = KINDS.map(k => { const g = shape(k), life = new THREE.InstancedBufferAttribute(new Float32Array(max * 4), 4).setUsage(THREE.DynamicDrawUsage); g.setAttribute('aLife', life); const m = new THREE.InstancedMesh(g, mat, max); m.count = 0; m.visible = false; m.frustumCulled = false; m.receiveShadow = true; m.setColorAt(0, C('#ffffff')); m.instanceMatrix.setUsage(THREE.DynamicDrawUsage); scene.add(m); return { tall: k.tall, m, life }; });
  }
  // the list has changed: lay them all out again
  draw() {
    const G = this.garden; if (this.seen === G.version) return; this.seen = G.version; for (const k of this.kinds) k.n = 0;
    const M = new THREE.Matrix4(), Q = new THREE.Quaternion(), P = new THREE.Vector3(), S = new THREE.Vector3(), Y = new THREE.Vector3(0, 1, 0), tint = new THREE.Color();
    for (const f of G.list) {
      const k = this.kinds[f.kind], i = k.n++, own = Math.abs(Math.sin(f.x * 12.9898 + f.z * 78.233) * 43758.5453) % 1, s = k.tall * f.size * (0.88 + 0.26 * own); k.m.setMatrixAt(i, M.compose(P.set(f.x, -0.01, f.z), Q.setFromAxisAngle(Y, own * 40), S.set(s, s, s))); k.m.setColorAt(i, tint.setRGB(1 - 0.12 * ((own * 7) % 1), 1 - 0.12 * ((own * 13) % 1), 1 - 0.12 * ((own * 29) % 1)));
      k.life.setXYZW(i, f.born, f.was, f.fed, own);
    }
    for (const k of this.kinds) { k.m.count = k.n; k.m.visible = k.n > 0; k.m.instanceMatrix.needsUpdate = k.m.instanceColor.needsUpdate = k.life.needsUpdate = true; }
  }
}
export const PETAL = KINDS.map(k => C(k.col));      // the colour of each kind, for its seeds and its sparkle
