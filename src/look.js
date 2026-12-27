// Everything you see. It only reads the game (sim.js); nothing here changes the rules.
import * as THREE from 'three';
import { HONEY, SAND, PITS, POOL, MIDDLE, PLAY_R, FIELD, TREES, ROCKS, COMBS, HUES, beeAt, pitAt, sandInside, poolInside, groundHeight } from './world.js';
import { BODY_H } from './config.js';
import { PARTS, PART, FACES, ATLAS } from './body.js';
import { seeded } from './sim.js';

export const C = h => new THREE.Color(h), glsl = h => { const c = C(h); return `vec3(${c.r.toFixed(4)},${c.g.toFixed(4)},${c.b.toFixed(4)})`; };   // hex -> the linear colour shaders work in
export const uTime = { value: 0 };

// One small picture of noise that every material uses. R soft blotches, G finer blotches, B single grains, A another soft layer. It tiles.
const noiseTex = (() => {
  const N = 256, d = new Uint8Array(N * N * 4), r = seeded(11);
  const layer = cells => { const g = Array.from({ length: cells * cells }, r); return (x, y) => { const fx = x / N * cells, fy = y / N * cells, i = fx | 0, j = fy | 0, u = fx - i, v = fy - j, s = u * u * (3 - 2 * u), t = v * v * (3 - 2 * v), q = (a, b) => g[(b % cells) * cells + (a % cells)]; return (q(i, j) * (1 - s) + q(i + 1, j) * s) * (1 - t) + (q(i, j + 1) * (1 - s) + q(i + 1, j + 1) * s) * t; }; };
  const a = [layer(8), layer(16), layer(32)], b = [layer(32), layer(64), layer(128)], c = [layer(6), layer(13), layer(27)], mix = (l, x, y) => l[0](x, y) * 0.55 + l[1](x, y) * 0.3 + l[2](x, y) * 0.15;
  for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) { const k = (y * N + x) * 4; d[k] = mix(a, x, y) * 255; d[k + 1] = mix(b, x, y) * 255; d[k + 2] = r() * 255; d[k + 3] = mix(c, x, y) * 255; }
  const t = new THREE.DataTexture(d, N, N); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.magFilter = THREE.LinearFilter; t.minFilter = THREE.LinearMipmapLinearFilter; t.generateMipmaps = true; t.anisotropy = 4; t.needsUpdate = true; return t;
})();
export const uNoise = { value: noiseTex };
// Single grains of sand: every dot its own random numbers, hard-edged up close, melting together further off.
const GRAIN = 0.012, grainTex = (() => { const N = 256, d = new Uint8Array(N * N * 4), r = seeded(77); for (let i = 0; i < d.length; i++) d[i] = r() * 256; const t = new THREE.DataTexture(d, N, N); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.magFilter = THREE.NearestFilter; t.minFilter = THREE.LinearMipmapLinearFilter; t.generateMipmaps = true; t.anisotropy = 4; t.needsUpdate = true; return t; })();
const uGrain = { value: grainTex }, SUN = new THREE.Vector3(-16, 18, 14.5).normalize();
export const f2 = v => v.toFixed(3), v3 = v => `vec3(${f2(v.x)}, ${f2(v.y)}, ${f2(v.z)})`;
// grains(p): p in metres. gG is the dot's random numbers; sandy(): the colour of a patch of sand; glint(): the odd grain that flashes in the sun
export const SANDY = `
uniform sampler2D uGrain; vec4 gG; vec4 gG2;
void grains(vec2 p) { gG = texture2D(uGrain, p * ${f2(1 / (256 * GRAIN))}); gG2 = texture2D(uGrain, p.yx * ${f2(1 / (256 * GRAIN * 0.62))} + .37); }
vec3 sandy(vec3 base) { vec3 c = base * (.85 + .20 * gG.r + .10 * gG2.r); c = mix(c, ${glsl('#96693a')}, smoothstep(.92, .95, gG.g) * .6); c = mix(c, ${glsl('#fff0cf')}, smoothstep(.90, .93, gG.b) * .5); return mix(c, ${glsl('#cf8d4a')}, smoothstep(.93, .95, gG2.g) * .45); }
vec3 tinted(vec3 h) { vec3 c = h * (.78 + .30 * gG.r + .16 * gG2.r); c = mix(c, h * .52, smoothstep(.92, .95, gG.g) * .6); return mix(c, mix(h, vec3(1.), .62), smoothstep(.86, .91, gG.b) * .75); }      // the same for coloured sand
float glint(vec3 w) { vec3 v = cameraPosition - w; float d = length(v); vec3 h = normalize(v / d + ${v3(SUN)}), n = normalize(vec3(gG.r - .5, .42, gG2.b - .5)); return step(.80, gG2.a) * pow(max(dot(n, h), 0.), 90.) * smoothstep(13., 3., d); }`;
// What you see through honey: the deeper a thing lies in it, the more golden and then the darker it gets. Used by everything that can be in the pool.
export const uBelow = { value: 0 };             // 1 while she is in the cave
const uHoneyH = { value: null }, HB = 5.2, HGLSL = `
uniform sampler2D uHoneyH; uniform float uBelow;
vec3 throughHoney(vec3 c, vec3 w) {
  if (uBelow > .5) return c;
  vec2 q = w.xz - vec2(${f2(HONEY.x)}, ${f2(HONEY.z)}); if (max(abs(q.x), abs(q.y)) > ${f2(HB - 0.1)}) return c;
  float d = ${f2(HONEY.y)} + (texture2D(uHoneyH, q / ${f2(HB * 2)} + .5).r - .502) * .8 - w.y; if (d <= 0.) return c;
  float path = d / max(.38, normalize(cameraPosition - w).y);
  vec3 glow = mix(${glsl('#eda21c')}, ${glsl('#b8690a')}, smoothstep(0., 2.4, path)) * vec3(1.02, 1.06, 1.);
  return c * .66 * exp(-path * vec3(1.5, 2.9, 9.)) + glow * (1. - exp(-path * 2.6));
}`;

const BUMP = `
uniform sampler2D uNoise; uniform float uTime;
vec3 bumpIt(vec3 n, vec3 p, float h) {
  vec3 sx = dFdx(p), sy = dFdy(p), r1 = cross(sy, n), r2 = cross(n, sx); float det = dot(sx, r1) * (gl_FrontFacing ? 1. : -1.);
  vec3 g = sign(det) * (dFdx(h) * r1 + dFdy(h) * r2); return normalize(abs(det) * n - g);
}
// The bright windows you always see reflected in something wet and thick: one ahead of the viewer for flat surfaces, one up to the left for her
float pane(vec3 r, vec3 at, vec2 size) { vec3 x = normalize(cross(vec3(0., 1., 0.), at)), y = cross(at, x); if (dot(r, at) < 0.) return 0.; vec2 q = abs(vec2(dot(r, x), dot(r, y))) / size; float d = pow(pow(q.x, 4.) + pow(q.y, 4.), .25); return smoothstep(1., .72, d); }
float gloss(vec3 n, vec3 v) { vec3 r = reflect(-v, n); return pane(r, normalize(vec3(-.30, .60, -.74)), vec2(.34, .13)) + .55 * pane(r, normalize(vec3(.46, .50, -.74)), vec2(.10, .12)) + pane(r, normalize(vec3(-.50, .72, .48)), vec2(.30, .22)); }`;
// Adds code to one of three's own materials: pieces for the vertex shader, the colour, the roughness and the surface bumps.
export function extend(mat, { uniforms = {}, vPars = '', vMain = '', fPars = '', color = '', rough = '', bump = '', end = '', key }) {
  mat.onBeforeCompile = s => {
    Object.assign(s.uniforms, { uNoise, uTime, uGrain, uHoneyH, uBelow }, uniforms);
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\n' + vPars).replace('#include <begin_vertex>', '#include <begin_vertex>\n' + vMain);
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\n' + BUMP + fPars).replace('#include <color_fragment>', '#include <color_fragment>\n' + color)
      .replace('#include <roughnessmap_fragment>', '#include <roughnessmap_fragment>\n' + rough).replace('#include <normal_fragment_maps>', '#include <normal_fragment_maps>\n' + bump).replace('#include <opaque_fragment>', end + '\n#include <opaque_fragment>');
  };
  mat.customProgramCacheKey = () => key; return mat;
}

export class Look {
  constructor(canvas, sim) {
    this.sim = sim;
    const r = this.renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
    r.shadowMap.enabled = true; r.shadowMap.type = THREE.PCFShadowMap; r.toneMapping = THREE.ACESFilmicToneMapping; r.toneMappingExposure = 1.08;
    this.scale = Math.min(2, window.devicePixelRatio || 1);
    const scene = this.scene = new THREE.Scene(); scene.fog = new THREE.Fog(0xcfe6ee, 30, 66);
    this.camera = new THREE.PerspectiveCamera(50, 1, 0.1, 140);
    this.sky(); this.lights(); this.ground(); this.hills(); this.plants(); this.mirror(); this.honey(); this.quicksand(); this.water(); this.girl(); this.bits(); this.goop(); this.bees();
    this.resize();
  }

  resize(w = window.innerWidth, h = window.innerHeight) {
    this.renderer.setPixelRatio(this.scale); this.renderer.setSize(w, h, false);
    this.camera.aspect = w / h; this.camera.fov = w < h ? 64 : 50; this.camera.updateProjectionMatrix();
  }

  sky() {
    const mat = new THREE.ShaderMaterial({ side: THREE.BackSide, depthWrite: false, fog: false,
      vertexShader: 'varying vec3 d; void main(){ d = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }',
      fragmentShader: `varying vec3 d; void main(){ vec3 n = normalize(d); float y = n.y; vec3 c = mix(${glsl('#dcecea')}, ${glsl('#7fc0e6')}, smoothstep(-.02, .28, y)); c = mix(c, ${glsl('#3f8fd0')}, smoothstep(.22, .85, y));
        float s = max(0., dot(n, normalize(vec3(-.55, .62, .5)))); c += vec3(1., .82, .55) * (pow(s, 6.) * .12 + pow(s, 420.) * 3.); gl_FragColor = vec4(c, 1.);
#include <colorspace_fragment>
}` });
    const dome = new THREE.Mesh(new THREE.SphereGeometry(100, 24, 16), mat); dome.renderOrder = -1; this.scene.add(dome); this.dome = dome;
    // the same sky, seen in the water and lighting everything softly
    const s = new THREE.Scene(); s.add(new THREE.Mesh(new THREE.SphereGeometry(40, 24, 16), mat)); const g = new THREE.Mesh(new THREE.CircleGeometry(40, 24), new THREE.MeshBasicMaterial({ color: 0x9aa86a })); g.rotation.x = -Math.PI / 2; g.position.y = -3; s.add(g);
    const pm = new THREE.PMREMGenerator(this.renderer); this.scene.environment = pm.fromScene(s, 0.02).texture; this.scene.environmentIntensity = 0.55; pm.dispose();
    const cl = new THREE.InstancedMesh(new THREE.BoxGeometry(1, 1, 1), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.82, fog: false }), 26), rnd = seeded(5), m = new THREE.Matrix4();
    for (let i = 0; i < 26; i++) { const c = i % 9, a = c / 9 * 6.28 + 0.3; m.makeScale(6 + rnd() * 7, 1.1, 4 + rnd() * 5); m.setPosition(MIDDLE.x + Math.cos(a) * 58 + rnd() * 9, 24 + (c % 3) * 4 + (rnd() < 0.4 ? 1 : 0), Math.sin(a) * 58 + rnd() * 9); cl.setMatrixAt(i, m); }
    this.clouds = cl; cl.frustumCulled = false; this.scene.add(cl);
  }

  lights() {
    const sun = this.sun = new THREE.DirectionalLight(0xffe9c4, 3.1); sun.position.set(MIDDLE.x - 17.6, 19.8, MIDDLE.z + 15.95); sun.target.position.set(MIDDLE.x, 0, MIDDLE.z);
    sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048); const c = sun.shadow.camera; c.left = c.bottom = -PLAY_R - 2.4; c.right = c.top = PLAY_R + 2.4; c.near = 4; c.far = 58; sun.shadow.bias = -0.0006; sun.shadow.normalBias = 0.035; sun.shadow.radius = 3;
    this.scene.add(sun, sun.target, new THREE.HemisphereLight(0xcfe8ff, 0x8b9a55, 0.55));
  }

  // the colour of the grass (grass), and the noise that the edges of everything else use (nA, nB, nC)
  get lawn() { return `vec2 px = floor(vW.xz * 8.) / 8.; vec4 nA = texture2D(uNoise, px * .11), nB = texture2D(uNoise, vW.xz * .9), nC = texture2D(uNoise, px * .43 + .3);
        vec3 grass = mix(${glsl('#5f9c3c')}, ${glsl('#86bf4e')}, smoothstep(.3, .7, nA.r)); grass *= .86 + .3 * nC.g; grass = mix(grass, ${glsl('#a9c65a')}, step(.72, nC.b) * .25);`; }
  height(x, z) { return 0; }                    // the ground outside the pools
  get groundMore() { return ['', '', '']; }      // extra pieces for the ground's shader: vertex names, vertex code, fragment names

  ground() {
    // how far inside the edge of a pool the ground dips under its surface
    const shore = p => { let t = 0.1; for (let i = 0; i < 6; i++) t -= (t * t * (3 - 2 * t) + p.y / p.depth) / (6 * t - 6 * t * t); return t * 0.55; };
    const N = this.fineness || 236, half = PLAY_R + 2.8, d = half * 2 / N, pos = [], honey = [], sand = [], pool = [], idx = [], xs = [];
    for (let x = MIDDLE.x - half; x < (FIELD ? FIELD.x + FIELD.r + 2.8 : MIDDLE.x + half + d / 2); x += FIELD && x > 20.8 ? 0.5 : d) xs.push(x);      // the flower field is flat: wide columns will do there
    const X = xs.length - 1; for (let j = 0; j <= N; j++) for (let i = 0; i <= X; i++) {
      let x = xs[i], z = MIDDLE.z - half + j * d;
      // dots that lie almost on the edge of a pit are moved exactly onto it, so the bank is a curve and not a zigzag
      for (const p of PITS) { const q = p.inside(x, z) - shore(p); if (Math.abs(q) < d * 0.74) { const l = Math.hypot(x - p.x, z - p.z), k = (l + q) / l; x = p.x + (x - p.x) * k; z = p.z + (z - p.z) * k; } }
      const a = HONEY.inside(x, z), b = sandInside(x, z), c = poolInside(x, z); pos.push(x, a > 0 || b > 0 || c > 0 ? groundHeight(x, z) : this.height(x, z), z); honey.push(a); sand.push(b); pool.push(c);
    }
    for (let j = 0; j < N; j++) for (let i = 0; i < X; i++) { const a = j * (X + 1) + i, b = a + X + 1; idx.push(a, b, a + 1, b, b + 1, a + 1); }
    const g = new THREE.BufferGeometry(); for (const [n, a, k] of [['position', pos, 3], ['aHoney', honey, 1], ['aSand', sand, 1], ['aPool', pool, 1]]) g.setAttribute(n, new THREE.Float32BufferAttribute(a, k)); g.setIndex(idx); g.computeVertexNormals();
    this.finishGround?.(g, X + 1);
    const mat = this.groundMat = extend(new THREE.MeshStandardMaterial({ roughness: 0.95 }), { key: 'ground',
      vPars: 'attribute float aHoney; attribute float aSand; attribute float aPool; varying vec3 vIn; varying vec3 vW;' + this.groundMore[0], vMain: 'vIn = vec3(aHoney, aSand, aPool); vW = (modelMatrix * vec4(position, 1.)).xyz;' + this.groundMore[1],
      fPars: this.groundMore[2] + 'varying vec3 vIn; varying vec3 vW; float gSand; float gWax; float gSyrup; float gHex;' + SANDY + HGLSL + `
        float hex(vec2 p) { vec2 s = vec2(1., 1.7320508), a = mod(p, s) - s * .5, b = mod(p - s * .5, s) - s * .5, g = abs(dot(a, a) < dot(b, b) ? a : b); return .5 - max(dot(g, s * .5), g.x); }`,
      color: `
        ${this.lawn}
        float edge = (nA.a - .5) * .9 + (nC.b - .5) * .3;
        // dry sand round the quicksand and the water
        gSand = max(smoothstep(-1.55, -1.1, vIn.y + edge * 1.3), smoothstep(-.8, -.5, vIn.z + edge)); grains(vW.xz);
        vec3 dry = sandy(mix(${glsl('#efcf92')}, ${glsl('#f8e2b2')}, nB.r)) * (.92 + .12 * nA.g); vec3 c = mix(grass, dry, gSand); c *= 1. - .3 * smoothstep(-.1, .1, vIn.y);
        // honeycomb round the honey: wax walls, some cells still full
        gWax = smoothstep(-1.02, -.98, vIn.x + (nC.b - .5) * .34); gHex = hex(vW.xz * 3.1); vec2 cell = floor(vW.xz * 1.55 + .5); float full = step(.5, texture2D(uNoise, cell * .137 + .05).b);
        float wall = smoothstep(.10, .05, gHex); vec3 wax = mix(mix(${glsl('#e2a93c')}, ${glsl('#c07a10')}, full), ${glsl('#f3cd72')}, wall) * (.9 + .2 * nB.g); c = mix(c, wax, gWax);
        // honey that has slopped over the edge
        gSyrup = smoothstep(-.02, .05, vIn.x + .10 + (texture2D(uNoise, vW.xz * .23).r - .5) * 1.1) * step(0., vIn.x + 1.); c = mix(c, ${glsl('#d17c0c')}, gSyrup * .88); gSyrup = max(gSyrup, gWax * full * (1. - wall) * .8);
        if (vIn.z > -.15) { float dep = clamp(-(vW.y + ${f2(-POOL.y)}) / 2.2, 0., 1.); vec2 q = vW.xz * .16;
          float ca = texture2D(uNoise, q + uTime * vec2(.011, .006)).r - texture2D(uNoise, q * 1.17 - uTime * vec2(.008, .012) + .4).r; ca = pow(1. - clamp(abs(ca) * 5.5, 0., 1.), 4.);
          c = mix(c, c * vec3(.62, .93, .98), smoothstep(0., .5, dep)) + ca * .4 * smoothstep(.02, .2, dep) * vec3(.8, 1., .95); }
        ${this.bankPaint || ''}
        diffuseColor.rgb = c;`,
      rough: 'roughnessFactor = mix(roughnessFactor, .12, gSyrup);',
      bump: 'normal = bumpIt(normal, -vViewPosition, (gG.r * .0035 * gSand + smoothstep(.02, .12, gHex) * -.018 * gWax * (1. - gSyrup)) * smoothstep(16., 4., length(vViewPosition)));',
      end: 'outgoingLight += glint(vW) * gSand * (1. - gWax) * 2.5; outgoingLight = throughHoney(outgoingLight, vW);' });
    const m = this.groundMesh = new THREE.Mesh(g, mat); m.receiveShadow = true; this.scene.add(m);
  }

  blockMat(key, hill, comb) {
    return extend(new THREE.MeshStandardMaterial({ roughness: 0.95 }), { key, vPars: 'varying vec3 vW; varying vec3 vN; varying float vTop;',
      vMain: 'vec4 wp = vec4(position, 1.);\n#ifdef USE_INSTANCING\nwp = instanceMatrix * wp;\nvTop = (.5 - position.y) * length(instanceMatrix[1].xyz);\n#endif\nvW = (modelMatrix * wp).xyz; vN = normal;', fPars: 'varying vec3 vW; varying vec3 vN; varying float vTop;',
      color: `vec3 sP = floor(vW * 8. + .01) / 8.; vec4 nA = texture2D(uNoise, vec2(sP.x + sP.y * .7, sP.z + sP.y * 1.3) * .43 + .3), nL = texture2D(uNoise, sP.xz * .11);
        ${hill ? `vec3 grass = mix(${glsl('#5f9c3c')}, ${glsl('#86bf4e')}, smoothstep(.3, .7, nL.r)) * (.86 + .3 * nA.g), dirt = mix(${glsl('#8a6040')}, ${glsl('#a97a50')}, nA.g); diffuseColor.rgb = mix(dirt, grass, step(vTop, .12 + .22 * nA.b));` : comb ? `vec3 an = abs(vN); vec2 hp = (an.y > .5 ? vW.xz : an.x > .5 ? vW.zy : vW.xy) * 3.4; vec2 hs = vec2(1., 1.7320508), ha = mod(hp, hs) - hs * .5, hb = mod(hp - hs * .5, hs) - hs * .5, hg = abs(dot(ha, ha) < dot(hb, hb) ? ha : hb); float he = .5 - max(dot(hg, hs * .5), hg.x); diffuseColor.rgb = mix(${glsl('#c67a12')}, ${glsl('#f5cf74')}, smoothstep(.13, .07, he)) * (.86 + .24 * nA.g);` : 'diffuseColor.rgb *= .78 + .4 * nA.g + .1 * nA.b;'}` });
  }
  hills() {
    const cells = [], S = 1.5; for (let j = -23; j < 20; j++) for (let i = -18; i < 26; i++) { const x = (i + 0.5) * S, z = (j + 0.5) * S, d = Math.hypot(x - MIDDLE.x, z - MIDDLE.z); if (d < PLAY_R - 0.8 || d > 30) continue; const h = groundHeight(x, z); if (h > 0 || d > 16) cells.push([x, z, Math.max(0.02, h)]); }
    const m = new THREE.InstancedMesh(new THREE.BoxGeometry(1, 1, 1), this.blockMat('hill', true), cells.length), t = new THREE.Matrix4();
    cells.forEach(([x, z, h], i) => { t.makeScale(S, h + 1, S); t.setPosition(x, (h - 1) / 2, z); m.setMatrixAt(i, t); }); m.receiveShadow = true; m.castShadow = true; this.scene.add(m);
  }

  plants() {
    const box = [], rnd = seeded(21), add = (x, y, z, sx, sy, sz, c, ry = 0) => box.push([x, y, z, sx, sy, sz, C(c), ry]);
    for (const t of TREES) {
      add(t.x, t.h / 2, t.z, 0.46 * t.s, t.h, 0.46 * t.s, '#7a5436');
      const g = ['#4f8f3a', '#5da045', '#6cb04e'], b = (dx, dy, dz, s, i) => add(t.x + dx * t.s, t.h + dy * t.s, t.z + dz * t.s, s * t.s, s * 0.8 * t.s, s * t.s, g[i % 3]);
      b(0, 0.1, 0, 1.9, 0); b(0.55, 0.5, 0.4, 1.2, 1); b(-0.6, 0.35, -0.3, 1.25, 2); b(0.1, 0.95, -0.1, 1.25, 2); b(-0.3, -0.05, 0.65, 1.0, 1); b(0.5, 0.05, -0.6, 1.05, 2);
    }
    for (const r of ROCKS) { add(r.x, r.h * 0.42, r.z, r.r * 1.7, r.h, r.r * 1.5, '#9a9a94', rnd()); add(r.x + r.r * 0.5, r.h * 0.25, r.z + r.r * 0.4, r.r, r.h * 0.6, r.r, '#aaa9a0', rnd()); }
    const fill = (list, mat, shadow) => { const m = new THREE.InstancedMesh(new THREE.BoxGeometry(1, 1, 1), mat, list.length), t = new THREE.Matrix4(), q = new THREE.Quaternion(), up = new THREE.Vector3(0, 1, 0); list.forEach(([x, y, z, a, b, c, col, ry], i) => { t.compose(new THREE.Vector3(x, y, z), q.setFromAxisAngle(up, ry), new THREE.Vector3(a, b, c)); m.setMatrixAt(i, t); m.setColorAt(i, col); }); m.castShadow = shadow; m.receiveShadow = true; this.scene.add(m); };
    fill(box, this.blockMat('block', false), true);
    const combs = []; for (const c of COMBS) for (let k = 0; k < c.n; k++) combs.push([c.x + (k ? 0.12 : 0), c.s * (k + 0.5), c.z - (k ? 0.08 : 0), c.s, c.s, c.s, C('#ffffff'), (c.x * 7 + k) % 0.7]); const wax = this.blockMat('comb', false, true); wax.roughness = 0.5; fill(combs, wax, true);
    const tufts = []; let guard = 0;
    while (tufts.length < 520 && guard++ < 4000) {
      const a = rnd() * 6.28, r = Math.sqrt(rnd()) * (PLAY_R + 0.2), x = MIDDLE.x + Math.cos(a) * r, z = MIDDLE.z + Math.sin(a) * r; if (HONEY.inside(x, z) > -1.35 || SAND.inside(x, z) > -2.0 || poolInside(x, z) > -1.1) continue;
      if (rnd() < 0.13) { const c = ['#fff3d6', '#ffd257', '#f28ba8', '#b99cf0'][rnd() * 4 | 0]; tufts.push([x, 0.13, z, 0.035, 0.26, 0.035, C('#5a9440'), 0], [x, 0.29, z, 0.13, 0.08, 0.13, C(c), rnd()]); }
      else for (let k = 0; k < 3; k++) { const h = 0.1 + rnd() * 0.17; tufts.push([x + (rnd() - 0.5) * 0.22, h / 2, z + (rnd() - 0.5) * 0.22, 0.045, h, 0.045, C(['#6aa843', '#7dbb50', '#93cb5e'][k]), rnd()]); }
    }
    fill(tufts, new THREE.MeshStandardMaterial({ roughness: 1 }), false);
  }

  // A picture of the place itself, for the honey and the water to reflect
  mirror() {
    const pm = new THREE.PMREMGenerator(this.renderer); this.shine = pm.fromScene(this.scene, 0, 0.1, 120, { size: 256, position: new THREE.Vector3(MIDDLE.x, 1.6, MIDDLE.z) }).texture; pm.dispose();
  }

  // A sheet over a pool that follows one of the game's grids. level(x, z): its resting height; churn: also hand the second number to the shader.
  sheet(field, level, inside, mat, churn) {
    const n = field.n, pos = new Float32Array(n * n * 3), nor = new Float32Array(n * n * 3), ins = new Float32Array(n * n), base = new Float32Array(n * n), idx = [];
    for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) { const k = j * n + i, x = field.wx(i), z = field.wz(j); pos[k * 3] = x; pos[k * 3 + 1] = base[k] = level(x, z); pos[k * 3 + 2] = z; nor[k * 3 + 1] = 1; ins[k] = inside(x, z); }
    for (let j = 0; j < n - 1; j++) for (let i = 0; i < n - 1; i++) { const a = j * n + i, b = a + n; if (Math.max(ins[a], ins[a + 1], ins[b], ins[b + 1]) > -0.25) idx.push(a, b, a + 1, b, b + 1, a + 1); }
    const g = new THREE.BufferGeometry(), moving = (a, k) => new THREE.BufferAttribute(a, k).setUsage(THREE.DynamicDrawUsage); g.setAttribute('position', moving(pos, 3)); g.setAttribute('normal', moving(nor, 3)); g.setAttribute('aIn', new THREE.BufferAttribute(ins, 1)); if (churn) { g.setAttribute('aChurn', moving(field.v, 1)); g.setAttribute('aBase', new THREE.BufferAttribute(base, 1)); } g.setIndex(idx);
    const m = new THREE.Mesh(g, mat); m.frustumCulled = false; this.scene.add(m);
    m.userData.follow = () => {
      const h = field.h, q = 1 / (2 * field.dx);
      for (let k = 0; k < h.length; k++) pos[k * 3 + 1] = base[k] + h[k];
      for (let j = 1; j < n - 1; j++) for (let i = 1; i < n - 1; i++) { const k = j * n + i, nx = (pos[k * 3 - 2] - pos[k * 3 + 4]) * q, nz = (pos[(k - n) * 3 + 1] - pos[(k + n) * 3 + 1]) * q, l = 1 / Math.sqrt(1 + nx * nx + nz * nz); nor[k * 3] = nx * l; nor[k * 3 + 1] = l; nor[k * 3 + 2] = nz * l; }
      for (const a of churn ? ['position', 'normal', 'aChurn'] : ['position', 'normal']) g.attributes[a].needsUpdate = true;
    };
    m.userData.follow(); return m;
  }

  // Clear things: what they reflect must stay bright even where they themselves are see-through.
  get glassy() { return 'float shineA = clamp(max(max(totalSpecular.r, totalSpecular.g), totalSpecular.b), 0., 1.), bodyA = diffuseColor.a; diffuseColor.a = bodyA + (1. - bodyA) * shineA; outgoingLight = (totalDiffuse * bodyA + totalSpecular) / max(.001, diffuseColor.a);'; }

  honey() {
    this.uMe = { value: new THREE.Vector3(0, 0, 0) };
    const F = this.sim.goo.honey; this.honeyPx = new Uint8Array(F.n * F.n * 4).fill(128); const t = uHoneyH.value = this.honeyTex = new THREE.DataTexture(this.honeyPx, F.n, F.n); t.magFilter = t.minFilter = THREE.LinearFilter; t.needsUpdate = true;
    const mat = extend(new THREE.MeshStandardMaterial({ roughness: 0.05, transparent: true, depthWrite: false, envMap: this.shine, envMapIntensity: 1.5 }), { key: 'honey', uniforms: { uMe: this.uMe },
      vPars: 'attribute float aIn; varying float vIn; varying vec3 vW; varying vec3 vNormal2;', vMain: 'vIn = min(1., aIn); vW = position; vNormal2 = normal;',
      fPars: `uniform vec3 uMe; varying float vIn; varying vec3 vW; varying vec3 vNormal2;
        // little air bubbles hanging in it, some way under the surface: a dark rim and a bright spot
        vec2 air(vec2 p, float size) { vec2 c = floor(p), f = fract(p); vec4 r = texture2D(uNoise, c * .0371 + .013); vec2 o = .3 + .4 * vec2(fract(r.r * 37.), fract(r.g * 53.)); float s = size * (.35 + .65 * fract(r.a * 91.)), d = length(f - o) / s; float on = step(.52, fract(r.b * 17.31 + c.x * .37 + c.y * .71)); return on * vec2(smoothstep(1., .82, d) * smoothstep(.55, .95, d), smoothstep(.42, .1, length(f - o + s * vec2(.32, -.3)) / s)); }`,
      color: `
        vec3 V = normalize(cameraPosition - vW); vec2 lean = -V.xz / max(.3, V.y), p = vW.xz - vec2(${f2(HONEY.x)}, ${f2(HONEY.z)});
        vec2 slow = vec2(-p.y, p.x) * .004 * uTime * .12; vec4 st = texture2D(uNoise, vW.xz * vec2(.085, .055) + slow * .1 + lean * .02), st2 = texture2D(uNoise, vW.xz * .16 + st.rg * .22 + lean * .05);
        vec3 c = mix(${glsl('#dc9110')}, ${glsl('#ffcb45')}, smoothstep(.35, .68, st2.r)); float a = mix(.16, .44, smoothstep(.3, .7, st.a));
        vec2 b1 = air((vW.xz + lean * .16 + uTime * .006) * 2.3, .20), b2 = air((vW.xz + lean * .42 - uTime * .004) * 1.5 + 7., .13); vec2 b = b1 * smoothstep(.45, .6, st.b * .0 + st2.a) + b2 * .7;
        c = mix(c, ${glsl('#8f4a06')}, b.x * .55); c += vec3(1., .85, .5) * b.y * 1.3; a = clamp(a + b.x * .35 + b.y * .6, 0., 1.);
        a = mix(a, .72, smoothstep(.5, .0, vIn)); float q = distance(vW.xz, uMe.xy); c *= mix(1., mix(.55, 1., smoothstep(.2, .7, q)), uMe.z);
        diffuseColor = vec4(c, a);`,
      bump: 'normal = bumpIt(normal, -vViewPosition, (texture2D(uNoise, vW.xz * .045 + uTime * vec2(.0016, .0011)).r + texture2D(uNoise, vW.xz * .11 - uTime * vec2(.0012, .002)).a * .35) * .16);', end: 'totalSpecular = mix(totalSpecular * vec3(1., .80, .42), totalSpecular, smoothstep(.5, 1.6, max(totalSpecular.r, totalSpecular.g))) + vec3(1., .90, .66) * gloss(normal, normalize(vViewPosition)) * mix(.05, .75, smoothstep(.0012, .02, 1. - normalize(vNormal2).y)) * (.6 + .4 * vIn);' + this.glassy });      // soft reflections take on its colour, only the sun stays white
    this.honeyMesh = this.sheet(F, HONEY.level, HONEY.inside, mat); this.honeyMesh.receiveShadow = true; this.honeyMesh.renderOrder = 2;
  }

  // Quicksand, half of it purple. Which half is which has to agree with SAND.side in world.js.
  quicksand() {
    this.uMe2 = { value: new THREE.Vector3(0, 0, 0) };
    this.sandMesh = this.sandPool(SAND, 'quicksand', `c = sandy(mix(${glsl('#dfa95c')}, ${glsl('#f1c983')}, n2.r * .6 + n1.a * .4));
        float side = sin(atan(p.y, p.x) - 2. - rr * .42) * min(1., rr / .5), pu = smoothstep(-.07, .07, side + (n2.g - .5) * .20 + (gG.r - .5) * .16); c = mix(c, tinted(${glsl(HUES[1])} * (.86 + .28 * n2.r)), pu);`);
  }
  // paint: GLSL that sets c. It may use p (from the middle), rr (how far), n1, n2 (noise), gG, gG2 (grains), vDent (how deep a dent is, m)
  sandPool(pit, key, paint) {
    const mat = extend(new THREE.MeshStandardMaterial({ roughness: 0.96 }), { key, uniforms: { uMe: this.uMe2 },
      vPars: 'attribute float aIn; attribute float aChurn; attribute float aBase; varying float vIn; varying float vCh; varying float vDent; varying vec3 vW;', vMain: 'vIn = aIn; vCh = aChurn; vDent = aBase - position.y; vW = position;',
      fPars: 'uniform vec3 uMe; varying float vIn; varying float vCh; varying float vDent; varying vec3 vW; float gB;' + SANDY,
      color: `
        vec2 p = vW.xz - vec2(${f2(pit.x)}, ${f2(pit.z)}); float rr = length(p); grains(vW.xz); vec4 n1 = texture2D(uNoise, vW.xz * .13), n2 = texture2D(uNoise, vW.xz * .41);
        // ripples like the wind makes, wound into a slow whirl that creeps to the middle; wiped out where the sand has been dug about in
        float ph = rr * 15. + atan(p.y, p.x) * 3. + (n1.r - .5) * 15. + (n2.r - .5) * 3.5 + uTime * .32, s = fract(ph / 6.28318), rip = smoothstep(0., .72, s) * (1. - smoothstep(.74, 1., s));
        float churn = smoothstep(.05, .55, vCh + (n2.g - .5) * .25), amp = (1. - churn) * smoothstep(.12, .75, vIn) * smoothstep(.25, 1.1, rr) * (.55 + .7 * n1.a);
        float lumps = texture2D(uNoise, vW.xz * 1.1).g * .6 + texture2D(uNoise, vW.xz * 2.7).g * .4;
        gB = rip * .034 * amp + lumps * churn * .075 + gG.r * .0045 + gG2.r * .002;
        vec3 c; ${paint} c *= mix(1., .80 + .28 * rip, amp); c *= mix(1., .80 + .22 * lumps, churn);
        c *= mix(.80, 1., smoothstep(0., .5, vIn)); float q = distance(vW.xz, uMe.xy); c *= mix(1., mix(.5, 1., smoothstep(.22, .62, q)), uMe.z); diffuseColor.rgb = c;`,
      bump: 'normal = bumpIt(normal, -vViewPosition, gB * smoothstep(26., 5., length(vViewPosition)));', end: 'outgoingLight += glint(vW) * 3.2;' });
    const m = this.sheet(this.sim.goo[pit.kind], pit.level, pit.inside, mat, true); m.receiveShadow = true; return m;
  }

  water() {
    const F = this.sim.murk; this.murkPx = new Uint8Array(F.n * F.n * 4); const t = this.murkTex = new THREE.DataTexture(this.murkPx, F.n, F.n); t.magFilter = t.minFilter = THREE.LinearFilter;
    const mat = extend(new THREE.MeshStandardMaterial({ roughness: 0.07, transparent: true, depthWrite: false, envMap: this.shine, envMapIntensity: 1.3 }), { key: 'water', end: this.glassy, uniforms: { uMurk: { value: t } },
      vPars: 'attribute float aIn; varying float vIn; varying vec3 vW;', vMain: 'vIn = aIn; vW = position;', fPars: 'uniform sampler2D uMurk; varying float vIn; varying vec3 vW; float gFoam; float gMurk;',
      color: `
        vec4 mk = texture2D(uMurk, (vW.xz - vec2(${(F.cx - F.half).toFixed(3)}, ${(F.cz - F.half).toFixed(3)})) / ${(F.half * 2).toFixed(3)}); gMurk = mk.a; vec3 stain = pow(mk.rgb, vec3(2.2)); stain = max(vec3(0.), mix(vec3(dot(stain, vec3(.3, .6, .1))), stain, 1.35)) * .95 + .02;      // colours thin out in water; this keeps them clear
        vec4 n1 = texture2D(uNoise, vW.xz * .23 + uTime * vec2(.012, .007)), n2 = texture2D(uNoise, vW.xz * .31 - uTime * vec2(.009, .013));
        float murk = smoothstep(.02, .75, gMurk * (.75 + .6 * n1.r)); vec3 clear = mix(${glsl('#7fdcd6')}, ${glsl('#2aa6b8')}, smoothstep(0., 2.6, vIn));
        gFoam = smoothstep(.55, .8, n2.g + .55 * smoothstep(.38, .04, vIn) - .12) * smoothstep(.5, .1, vIn);
        ${this.shallows || ''}
        float facing = clamp(dot(normalize(vNormal), normalize(vViewPosition)), 0., 1.);
        diffuseColor.rgb = mix(mix(clear, stain, murk), vec3(1.), gFoam * .8);
        diffuseColor.a = clamp(mix(.3 + .22 * smoothstep(0., 2.5, vIn), .86, murk) + .5 * pow(1. - facing, 3.) + gFoam * .5, 0., 1.);`,
      rough: 'roughnessFactor = mix(roughnessFactor, .6, gFoam);',
      bump: 'vec4 b1 = texture2D(uNoise, vW.xz * .19 + uTime * vec2(.021, .013)), b2 = texture2D(uNoise, vW.xz * .33 - uTime * vec2(.017, .024)); normal = bumpIt(normal, -vViewPosition, (b1.r + b2.r * .6 + b1.g * .1) * .11);' });
    this.waterMesh = this.sheet(this.sim.water, () => POOL.y, poolInside, mat); this.waterMesh.renderOrder = 2;
  }

  // ---- the character ----
  get glow() { return ''; }
  get herLight() { return {}; }
  get matte() { return '.72'; }
  get weave() { return ''; }
  // blinking, and the face for her mood
  faceNow(dt) { const s = this.sim; this.blink -= dt; if (this.blink < -0.12) this.blink = 1.8 + Math.random() * 3.5; this.face(this.blink < 0 && s.mood !== 'shut' ? 'shut' : s.mood); }
  get cut() { return ['', '', '', '']; }         // pieces for the shader that cut the face out of the hair
  // the picture of her clothes and face
  skin() {
    const W = ATLAS.w, H = ATLAS.h, px = this.skinPx = new Uint8Array(W * H * 4), rnd = seeded(3);
    const col = { skin: [246, 200, 164], shirt: [38, 166, 160], stripe: [250, 243, 226], pants: [78, 84, 176], shoe: [248, 238, 232], sole: [232, 104, 120], hair: [92, 52, 34], tie: [240, 98, 112] };
    this.dot = (x, y, c, vary = 0, open = 255) => { const k = (y * W + x) * 4, v = 1 + (rnd() - 0.5) * vary; for (let i = 0; i < 3; i++) px[k + i] = Math.min(255, c[i] * v); px[k + 3] = open; };
    for (const t of ATLAS.tiles) for (let j = 0; j < t.nv; j++) for (let i = 0; i < t.nu; i++) {
      const p = PARTS[t.pi].name, side = t.fi !== 2 && t.fi !== 3, v = side ? (j + 0.5) / t.nv : t.fi === 2 ? 0 : 1; let c = col.skin, n = 0.035;
      if (p === 'torso') c = side && (j === 5 || j === 6) ? col.stripe : col.shirt; else if (p.startsWith('arm')) c = v < 0.36 ? col.shirt : v < 0.42 ? col.stripe : col.skin;
      else if (p.startsWith('leg')) c = v > 0.95 ? col.sole : v > 0.8 ? col.shoe : col.pants; else if (p.startsWith('hair')) { c = col.hair; n = 0.22; } else if (p === 'tail') { c = v < 0.16 ? col.tie : col.hair; n = 0.18; }
      this.dot(t.x + i, t.y + j, c, n);
    }
    this.faceTile = ATLAS.tiles.find(t => t.pi === PART.head && t.fi === 4); this.face('calm');
    const map = this.skinTex = new THREE.DataTexture(px, W, H); map.colorSpace = THREE.SRGBColorSpace; map.magFilter = map.minFilter = THREE.NearestFilter; map.needsUpdate = true; return map;
  }
  girl() {
    const W = ATLAS.w, H = ATLAS.h, map = this.skin(), coat = this.coatTex = new THREE.DataTexture(this.sim.coat.pixels, W, H); coat.magFilter = coat.minFilter = THREE.LinearFilter; coat.needsUpdate = true; const tints = this.tintTex = new THREE.DataTexture(this.sim.coat.tints, W, H); tints.magFilter = tints.minFilter = THREE.LinearFilter; tints.needsUpdate = true;
    const mat = extend(new THREE.MeshStandardMaterial({ map, roughness: 0.72, envMap: this.shine, envMapIntensity: 0.6 }), { key: 'girl', uniforms: { uCoat: { value: coat }, uTints: { value: tints }, ...this.herLight },
      vPars: this.cut[0] + 'uniform sampler2D uCoat; uniform sampler2D uNoise; attribute vec2 aCoat; varying vec2 vCoat; varying vec3 vW;',
      vMain: `${this.cut[1]}vCoat = aCoat; { vec4 s = texture2D(uCoat, aCoat); vec2 q = position.xy + position.zx * vec2(.83, .61); transformed += objectNormal * (smoothstep(.15, .85, s.r) * (.006 + .034 * smoothstep(.25, .8, texture2D(uNoise, q * .9).r)) + s.b * .034);      /* by place on her, not by place on the map: two sides that meet must swell alike */ } vW = (modelMatrix * vec4(transformed, 1.)).xyz;`,
      fPars: this.cut[2] + 'uniform sampler2D uCoat; uniform sampler2D uTints; varying vec2 vCoat; varying vec3 vW; float gCov; float gWetS; float gGr; float gHon; float gH;' + SANDY + HGLSL,
      color: `${this.cut[3]}
        vec2 nu = vCoat * vec2(${f2(W * 0.04)}, ${f2(H * 0.04)}); vec4 m = texture2D(uCoat, vCoat), g1 = texture2D(uNoise, nu * .62), g3 = texture2D(uNoise, nu * 1.7); grains(nu * 1.7 + .5);
        float open = step(.5, diffuseColor.a); diffuseColor.a = 1.; gWetS = m.g;                // open eyes stay clear
        gCov = smoothstep(-.03, .05, m.r - .2 - (g1.g - .5) * .55 - (gG.b - .5) * .30) * smoothstep(.04, .16, m.r) * open; gGr = gG.r * .6 + gG2.r * .4;
        vec3 sandC = sandy(mix(${glsl('#e9b368')}, ${glsl('#f7d796')}, g1.r)) * (.82 + .32 * g3.g);
        vec4 ti = texture2D(uTints, vCoat + (gG.rg - .5) * vec2(${(1.5 / W).toFixed(5)}, ${(1.5 / H).toFixed(5)})); if (ti.a > .01) sandC = mix(sandC, tinted(pow(ti.rgb, vec3(2.2))) * (.88 + .24 * g3.g), ti.a);      // single grains stray over the edge between two colours
        sandC = mix(sandC, sandC * vec3(.72, .60, .47), smoothstep(.12, .8, gWetS) * mix(1., .55, ti.a));
        vec3 bare = diffuseColor.rgb * mix(1., .8, gWetS); vec3 c = mix(bare, sandC, gCov);
        gH = m.b * 1.5; gHon = smoothstep(.05, .13, gH) * mix(.35, 1., open); float thick = smoothstep(.05, 1.15, gH);      // honey: clothes shine through where it is thin
        vec3 tint = c * mix(vec3(1., .80, .42), vec3(.95, .50, .08), thick) + vec3(.05, .02, 0.); c = mix(c, mix(tint, ${glsl('#efa31a')}, .34 + thick * .54), gHon); diffuseColor.rgb = c;`,
      rough: 'roughnessFactor = mix(mix(mix(' + this.matte + ', .2, gWetS), mix(1., .7, smoothstep(.2, .8, gWetS)), gCov), .07 + gCov * .12, gHon);',
      bump: 'normal = bumpIt(normal, -vViewPosition, (gCov * .014 + gCov * gGr * .006 * (1. - gHon * .75) + gH * .020 * gHon' + this.weave + ') * smoothstep(15., 3., length(vViewPosition)));',
      end: `${this.glow}outgoingLight += totalSpecular * gHon * 1.4 + vec3(1., .92, .72) * gloss(normal, normalize(vViewPosition)) * gHon * .6 + ${glsl('#ff9a1a')} * gHon * smoothstep(.2, 1.3, gH) * .16; outgoingLight += glint(vW) * gCov * (1. - gHon) * 2.2; outgoingLight = throughHoney(outgoingLight, vW);` });
    this.parts = PARTS.map((p, pi) => { const m = new THREE.Mesh(this.boxFor(p, pi), mat); m.castShadow = m.receiveShadow = true; m.matrixAutoUpdate = false; m.frustumCulled = false; this.scene.add(m); return m; });
    this.blink = 2;
  }
  boxFor(p, pi) {
    const pos = [], nor = [], uv = [], cu = [], idx = [], half = p.size.map(s => s / 2), r = Math.min(...half) * 0.32;
    for (const t of ATLAS.tiles) if (t.pi === pi) {
      const f = FACES[t.fi], su = Math.max(4, t.nu), sv = Math.max(4, t.nv), base = pos.length / 3;
      for (let j = 0; j <= sv; j++) for (let i = 0; i <= su; i++) {
        const q = [0, 0, 0], a = i / su, b = j / sv; q[f.u] = (a - 0.5) * p.size[f.u] * f.du; q[f.v] = (b - 0.5) * p.size[f.v] * f.dv; q[f.w] = half[f.w] * f.out;
        const n = q.map((v, k) => v - Math.max(-(half[k] - r), Math.min(half[k] - r, v))), l = Math.hypot(...n); q.forEach((v, k) => { n[k] /= l; pos.push(v - n[k] * (l - r)); }); nor.push(...n);
        uv.push((t.x + Math.min(t.nu - 0.02, Math.max(0.02, a * t.nu))) / ATLAS.w, (t.y + Math.min(t.nv - 0.02, Math.max(0.02, b * t.nv))) / ATLAS.h);
        cu.push((t.x + 0.5 + a * (t.nu - 1)) / ATLAS.w, (t.y + 0.5 + b * (t.nv - 1)) / ATLAS.h);
      }
      for (let j = 0; j < sv; j++) for (let i = 0; i < su; i++) { const a = base + j * (su + 1) + i, b = a + su + 1; idx.push(a, b, a + 1, b, b + 1, a + 1); }
    }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setAttribute('aCoat', new THREE.Float32BufferAttribute(cu, 2)); g.setIndex(idx); return g;
  }
  // Her face is 13 x 12 dots; the hair covers the top four rows.
  face(mood) {
    if (this.mood === mood) return; this.mood = mood;
    const t = this.faceTile, S = [246, 200, 164], D = [58, 36, 40], L = [255, 255, 255], M = [176, 62, 66], K = [242, 160, 144], put = (x, y, c, eye) => this.dot(t.x + x, t.y + y, c, 0, eye ? 0 : 255);   // an open eye keeps the sand off
    for (let y = 0; y < t.nv; y++) for (let x = 0; x < t.nu; x++) put(x, y, S);
    for (const x of [1, 2, 10, 11]) put(x, 8, K);
    if (mood === 'shut') for (const x of [2, 3, 4, 8, 9, 10]) put(x, 7, D);
    else for (const e of [3, 8]) { for (const y of [5, 6, 7]) { put(e, y, D, 1); put(e + 1, y, D, 1); } put(e, 5, L, 1); if (mood === 'oh') { put(e, 4, D, 1); put(e + 1, 4, D, 1); } }
    if (mood === 'oh') { for (const y of [9, 10]) for (const x of [5, 6, 7]) put(x, y, M); } else if (mood === 'happy') { for (const x of [4, 5, 6, 7, 8]) put(x, 9, M); for (const x of [5, 6, 7]) put(x, 10, M); } else { put(4, 9, M); put(8, 9, M); for (const x of [5, 6, 7]) put(x, 10, M); }
    if (this.skinTex) this.skinTex.needsUpdate = true;
  }

  // what lies under a point, wherever she is: the top of the ground, of a pool or of the water
  floorAt(x, z) { const w = this.sim.place, pit = w.pitAt(x, z); return pit ? pit.level(x, z) + (pit === HONEY ? this.sim.goo.honey.sample(x, z) : 0) : w.poolInside(x, z) > 0 ? POOL.y : uBelow.value ? w.ground(x, z) : 0; }
  dryAt(x, z) { const w = this.sim.place; return !w.pitAt(x, z) && !(w.poolInside(x, z) > 0); }

  // ---- grains, drops, bubbles ----
  bits() {
    const N = this.bN = 1200; this.b = { p: new Float32Array(N * 3), v: new Float32Array(N * 3), c: new Float32Array(N * 4), s: new Float32Array(N), life: new Float32Array(N), max: new Float32Array(N), kind: new Uint8Array(N) }; this.bi = 0;
    const g = new THREE.BufferGeometry(); for (const [n, a, k] of [['position', this.b.p, 3], ['aCol', this.b.c, 4], ['aSize', this.b.s, 1]]) g.setAttribute(n, new THREE.BufferAttribute(a, k).setUsage(THREE.DynamicDrawUsage));
    this.uPx = { value: 1 };
    const m = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: { uPx: this.uPx }, vertexShader: 'attribute vec4 aCol; attribute float aSize; uniform float uPx; varying vec4 vC; void main(){ vC = aCol; vec4 p = modelViewMatrix * vec4(position, 1.); gl_PointSize = aSize * uPx / -p.z; gl_Position = projectionMatrix * p; }',
      fragmentShader: 'varying vec4 vC; void main(){ float d = length(gl_PointCoord - .5); float a = vC.a > .36 ? vC.a * smoothstep(.5, .38, d) : vC.a * smoothstep(.5, .0, d); if (a < .01) discard;   /* the faint ones are clouds of sand in the water: soft all through */ gl_FragColor = vec4(vC.rgb * (1.12 - d * .5), a);\n#include <tonemapping_fragment>\n#include <colorspace_fragment>\n}' });
    const pts = this.bitsMesh = new THREE.Points(g, m); pts.frustumCulled = false; pts.renderOrder = 3; this.scene.add(pts); this.bGeo = g;
  }
  // kind 0 sand, 1 water, 2 cloud of sand under water, 3 sparkle, 4 a grain that stays where it is
  bit(kind, x, y, z, vx, vy, vz, size, life, col, alpha = 1) {
    const b = this.b, i = this.bi = (this.bi + 1) % this.bN; b.p.set([x, y, z], i * 3); b.v.set([vx, vy, vz], i * 3); b.c.set([col.r, col.g, col.b, alpha], i * 4); b.s[i] = size; b.life[i] = b.max[i] = life; b.kind[i] = kind;
  }
  spray(kind, n, x, y, z, r, out, up, size, life, cols) {
    for (let i = 0; i < n; i++) { const a = Math.random() * 6.283, q = r * Math.sqrt(Math.random()), o = out * (0.4 + Math.random() * 0.8); this.bit(kind, x + Math.cos(a) * q, y + Math.random() * 0.06, z + Math.sin(a) * q, Math.cos(a) * o, up * (0.35 + Math.random() * 0.8), Math.sin(a) * o, size * (0.6 + Math.random() * 0.8), life * (0.7 + Math.random() * 0.6), cols[Math.random() * cols.length | 0]); }
  }

  // Blobs of honey that fly, fall and lie about; and the threads it pulls between her and the pool
  goop() {
    const mat = this.goopMat = extend(new THREE.MeshStandardMaterial({ color: 0xf0a21c, roughness: 0.06, envMap: this.shine, envMapIntensity: 1.6, emissive: 0x9a5200, emissiveIntensity: 0.3 }), { key: 'goop', end: 'outgoingLight += vec3(1., .92, .72) * gloss(normal, normalize(vViewPosition)) * .7;' });
    const thread = this.threadMat = extend(new THREE.MeshStandardMaterial({ color: 0xf5ae2a, roughness: 0.06, envMap: this.shine, envMapIntensity: 1.6, emissive: 0x9a4a00, emissiveIntensity: 0.5 }), { key: 'thread', end: 'outgoingLight += vec3(1., .92, .72) * gloss(normal, normalize(vViewPosition)) * .5;', vMain: 'float pin = abs(position.y * 2. - 1.); transformed.xz *= .22 + .78 * pin * pin * pin;' });      // thick at both ends, thin in between
    const tube = new THREE.CylinderGeometry(1, 1, 1, 8, 14, true); tube.translate(0, 0.5, 0);
    this.blobs = new THREE.InstancedMesh(new THREE.SphereGeometry(1, 12, 9), mat, 90); this.threads = new THREE.InstancedMesh(tube, thread, 18);
    this.bl = Array.from({ length: 90 }, () => ({ on: false })); this.th = Array.from({ length: 18 }, () => ({ on: false })); this.bli = 0;
    for (const m of [this.blobs, this.threads]) { m.frustumCulled = false; m.castShadow = m === this.blobs; m.instanceMatrix.setUsage(THREE.DynamicDrawUsage); this.scene.add(m); }
  }
  blob(x, y, z, vx, vy, vz, r) { this.bli = (this.bli + 1) % this.bl.length; Object.assign(this.bl[this.bli], { on: true, x, y, z, vx, vy, vz, r, lie: 0 }); }
  // pull a thread from a honeyed dot on her, near height y0..y1, to the pool or the ground below
  thread(y0, y1) {
    const c = this.sim.coat, w = c.world, t = this.th.find(q => !q.on); if (!t) return;
    for (let i = 0; i < 40; i++) { const k = Math.random() * c.n | 0, y = w[k * 3 + 1]; if (c.honey[k] < 0.5 || y < y0 || y > y1) continue; const x = w[k * 3], z = w[k * 3 + 2]; Object.assign(t, { on: true, k, x: x + (x - this.sim.p.x) * 0.5, z: z + (z - this.sim.p.z) * 0.5, age: 0, off: 0, r: 0.02 + Math.random() * 0.03, len: 0.7 + Math.random() * 1.1 }); return; }
  }
  drawGoop(dt) {
    const m = new THREE.Matrix4(), q = new THREE.Quaternion(), a = new THREE.Vector3(), b = new THREE.Vector3(), up = new THREE.Vector3(0, 1, 0), sc = new THREE.Vector3(), top = (x, z) => this.floorAt(x, z);
    // Preserve simulation slots. Only the packed matrix prefix is submitted.
    let drops = 0, strands = 0;
    this.bl.forEach(d => {
      if (!d.on) return;
      if (!d.lie) {
        d.vy -= 9 * dt; d.x += d.vx * dt; d.y += d.vy * dt; d.z += d.vz * dt; const g = top(d.x, d.z);
        if (d.y < g && d.vy < 0) { if (!this.dryAt(d.x, d.z)) { d.on = false; if (!uBelow.value && HONEY.inside(d.x, d.z) > 0 && d.r > 0.035) this.sim.goo.honey.add(d.x, d.z, 0.3, 0.03); return; } d.y = g + 0.004; d.lie = 0.001; }
        const v = Math.hypot(d.vx, d.vy, d.vz); a.set(d.vx, d.vy, d.vz).normalize(); q.setFromUnitVectors(up, a); const l = 1 + Math.min(1.1, v * 0.16); sc.set(d.r / Math.sqrt(l), d.r * l, d.r / Math.sqrt(l));
      } else { d.lie += dt; const w = Math.min(1, d.lie * 5), f = Math.max(0, 1 - Math.max(0, d.lie - 7) / 3); if (!f) d.on = false; q.identity(); sc.set(d.r * (1 + 1.3 * w) * f, d.r * (1 - 0.72 * w) * f, d.r * (1 + 1.3 * w) * f); }      // it lies there as a little puddle, then soaks away
      if (d.on) this.blobs.setMatrixAt(drops++, m.compose(b.set(d.x, d.y, d.z), q, sc));
    });
    const w = this.sim.coat.world; this.th.forEach(t => {
      if (!t.on) return; t.age += dt; a.set(w[t.k * 3], w[t.k * 3 + 1], w[t.k * 3 + 2]); b.set(t.x, top(t.x, t.z) - 0.01, t.z); const long = a.distanceTo(b);
      if (!t.off && (long > t.len || t.age > 2.6)) { t.off = 0.001; if (long > 0.25) this.blob((a.x + b.x) / 2, (a.y + b.y) / 2, (a.z + b.z) / 2, 0, 0, 0, 0.018 + t.r * 0.35); }
      if (t.off) { t.off += dt * 4; if (t.off >= 1 || a.y < b.y) { t.on = false; return; } a.lerp(b, t.off * t.off); }                      // it has snapped: the upper end drops back
      const l = a.distanceTo(b), r = t.r / (1 + l * 1.3); if (a.y < b.y || l < 0.02) return; a.sub(b).normalize(); q.setFromUnitVectors(up, a); this.threads.setMatrixAt(strands++, m.compose(b, q, sc.set(r, l, r)));
    });
    this.blobs.count = drops;
    this.threads.count = strands;
    if (drops) this.blobs.instanceMatrix.needsUpdate = true;
    if (strands) this.threads.instanceMatrix.needsUpdate = true;
  }

  // Footprints: a smudge of whatever is on her feet, and a few grains caught in the grass. They fade after a while.
  print(e) {
    if (!this.prints) {
      const N = this.printN = 44, g = new THREE.CircleGeometry(1, 14); g.rotateX(-Math.PI / 2); g.setAttribute('aFade', this.fades = new THREE.InstancedBufferAttribute(new Float32Array(N), 1).setUsage(THREE.DynamicDrawUsage));
      const m = extend(new THREE.MeshLambertMaterial({ color: '#ffffff', polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 }), { key: 'print', vPars: 'attribute float aFade; varying float vFade; varying vec3 vP; varying vec3 vW;', vMain: 'vFade = aFade; vP = position; vW = (instanceMatrix * vec4(position, 1.)).xyz;', fPars: 'varying float vFade; varying vec3 vP; varying vec3 vW;' + SANDY, color: 'grains(vW.xz); if (gG2.b * .55 + texture2D(uNoise, vW.xz * 2.).g * .75 + dot(vP.xz, vP.xz) * .45 > vFade * 1.25) discard; diffuseColor.rgb = tinted(diffuseColor.rgb);' });
      this.prints = new THREE.InstancedMesh(g, m, N); this.prints.frustumCulled = false; this.prints.receiveShadow = true; this.scene.add(this.prints); this.pt = new Float32Array(N); this.pn = 0; for (let i = 0; i < N; i++) { this.prints.setMatrixAt(i, new THREE.Matrix4().makeScale(0, 0, 0)); this.prints.setColorAt(i, C('#ffffff')); }
    }
    const i = this.pn = (this.pn + 1) % this.printN, col = e.what === 'honey' ? C('#e09a20') : e.hue ? C(HUES[e.hue]) : C('#e6bd7c'), S = e.what === 'honey' ? [col] : this.shades(e.hue);
    this.prints.setMatrixAt(i, new THREE.Matrix4().makeRotationY(e.yaw).scale(new THREE.Vector3(0.095, 1, 0.155)).setPosition(e.x, 0.022, e.z)); this.prints.setColorAt(i, col); this.prints.instanceMatrix.needsUpdate = this.prints.instanceColor.needsUpdate = true; this.pt[i] = 14 * (0.35 + 0.65 * e.left);
    for (let k = 0; k < 9; k++) { const a = Math.random() * 6.283, r = 0.16 * Math.sqrt(Math.random()); this.bit(4, e.x + Math.cos(a) * r, 0.03 + Math.random() * 0.13, e.z + Math.sin(a) * r, 0, 0, 0, 0.026 + Math.random() * 0.016, 5 + Math.random() * 5, S[Math.random() * S.length | 0]); }
  }
  drawPrints(dt) { if (!this.prints) return; const f = this.fades.array; for (let i = 0; i < this.printN; i++) { if (this.pt[i] > 0) this.pt[i] -= dt; f[i] = Math.min(1, Math.max(0, this.pt[i]) / 5); } this.fades.needsUpdate = true; }

  // Three small bees going about their business over the honey
  bees() {
    const P = [[0, 0, 0.09, 0.15, 0.13, 0.09, '#f7c53b'], [0, 0, 0.01, 0.152, 0.132, 0.07, '#4a3222'], [0, 0, -0.06, 0.15, 0.13, 0.07, '#f7c53b'], [0, 0, -0.12, 0.13, 0.11, 0.05, '#4a3222'], [0, 0.01, 0.155, 0.11, 0.1, 0.05, '#4a3222'], [0.1, 0.09, 0, 0.17, 0.012, 0.09, '#f4fbff'], [-0.1, 0.09, 0, 0.17, 0.012, 0.09, '#f4fbff']]; this.beeP = P;
    const m = this.beeM = new THREE.InstancedMesh(this.beeShape || new THREE.BoxGeometry(1, 1, 1), new THREE.MeshStandardMaterial({ roughness: 0.8 }), P.length * 3); for (let b = 0; b < 3; b++) P.forEach((p, i) => m.setColorAt(b * P.length + i, C(p[6]))); m.castShadow = true; m.frustumCulled = false; this.scene.add(m);
  }
  drawBees(t) {
    const m = new THREE.Matrix4(), o = new THREE.Matrix4(), P = this.beeP, at = beeAt;
    for (let b = 0; b < 3; b++) { const p = at(b, t), n = at(b, t + 0.1); m.makeRotationY(Math.atan2(n[0] - p[0], n[2] - p[2])).setPosition(p[0], p[1] + Math.sin(t * 9 + b) * 0.012, p[2]); P.forEach((q, i) => { o.makeScale(q[3], q[4], q[5]); if (i > 4) o.premultiply(new THREE.Matrix4().makeRotationZ(Math.sin(t * 70 + b) * 0.6 * Math.sign(q[0]))); o.setPosition(q[0], q[1], q[2]); this.beeM.setMatrixAt(b * P.length + i, o.premultiply(m)); }); }
    this.beeM.instanceMatrix.needsUpdate = true;
  }

  // a handful of grain colours: for plain sand, for one colour, or for all of the rainbow pool
  shades(h) { return (this.sh ||= {})[h] ||= h === 'all' ? HUES.slice(1).flatMap(q => [C(q), C(q).lerp(C('#ffffff'), 0.35)]) : h ? [C(HUES[h]), C(HUES[h]).multiplyScalar(0.7), C(HUES[h]).lerp(C('#ffffff'), 0.4), C(HUES[h])] : ['#e8c284', '#cf9f5c', '#f7e0b0', '#b98a4b', '#fff0d2'].map(C); }

  happened(e) {
    const pit = e.pit, S = this.shades(pit && pit.layers ? 'all' : pit && pit.hue ? pit.hue(e.x, e.z) : e.hue || 0), W = this.Wc ||= ['#e9fbff', '#b5ecf2', '#ffffff'].map(C), G = this.Gc ||= ['#fff6c9', '#ffffff', '#ffe08a'].map(C), wy = POOL.y + 0.03;
    if (e.kind === 'honey') {
      const y = HONEY.y + 0.03, toss = (n, r, out, up, size) => { for (let i = 0; i < n; i++) { const a = Math.random() * 6.283, o = out * (0.5 + Math.random() * 0.8); this.blob(e.x + Math.cos(a) * r, y, e.z + Math.sin(a) * r, Math.cos(a) * o, up * (0.5 + Math.random() * 0.6), Math.sin(a) * o, size * (0.6 + Math.random() * 0.8)); } };
      if (e.type === 'plunge' && e.speed > 2.5) toss(4 + e.speed * 1.6 | 0, 0.42, 0.5 + e.speed * 0.13, 0.8 + e.speed * 0.27, 0.05);
      if (e.type === 'heave') { toss(2, 0.4, 0.5, 1.1, 0.035); for (let i = 0; i < 3; i++) this.thread(y - 0.05, y + 0.3); }
      if (e.type === 'pop') { toss(6, 0.36, 0.9, 2.4, 0.045); for (let i = 0; i < 11; i++) this.thread(y - 0.4, y + 0.5); }
      if (e.type === 'out') for (let i = 0; i < 4; i++) this.thread(-0.2, 0.5);
      if (e.type === 'burp') { toss(22, 0.45, 1.7, 6, 0.065); for (let i = 0; i < 8; i++) this.thread(-3, 0.3); }
      return;
    }
    if (pit) {
      const y = pit.level(e.x, e.z) + 0.03, dust = (n, up) => { for (let i = 0; i < n; i++) { const a = Math.random() * 6.283; this.bit(2, e.x + Math.cos(a) * 0.4, y + 0.1, e.z + Math.sin(a) * 0.4, Math.cos(a) * 0.9, up * Math.random(), Math.sin(a) * 0.9, 0.3, 1.1, S[2]); } };
      if (e.type === 'plunge' && e.speed > 2.5) { this.spray(0, 40 + e.speed * 22 | 0, e.x, y, e.z, 0.42, 0.5 + e.speed * 0.22, 1 + e.speed * 0.4, 0.036, 1.0, S); dust(6, 0.8); }
      if (e.type === 'heave') this.spray(0, 26, e.x, y, e.z, 0.4, 0.75, 1.7, 0.032, 0.7, S);
      if (e.type === 'pop') { this.spray(0, 95, e.x, y, e.z, 0.36, 1.3, 3.4, 0.036, 1.0, S); dust(4, 0.8); }
      if (e.type === 'wade') this.spray(0, 8, e.x, y, e.z, 0.4, 0.4, 0.7, 0.03, 0.5, S);
      if (e.type === 'bubble') this.spray(0, 14, e.x, y + 0.05, e.z, 0.08, 0.5, 1.3, 0.03, 0.5, S);
      if (e.type === 'burp') { this.spray(0, 330, e.x, y, e.z, 0.5, 2.0, 8, 0.042, 1.6, S); dust(9, 2); }
      return;
    }
    if (e.type === 'drip') this.blob(e.x, e.y, e.z, 0, -0.1, 0, 0.022 + Math.random() * 0.014);
    if (e.type === 'trickle') for (let i = 0; i < 3; i++) this.bit(0, e.x + (Math.random() - 0.5) * 0.05, e.y, e.z + (Math.random() - 0.5) * 0.05, (Math.random() - 0.5) * 0.2, 0, (Math.random() - 0.5) * 0.2, 0.024 + Math.random() * 0.014, 0.9, S[Math.random() * S.length | 0]);
    if (e.type === 'land' && this.sim.coat.sandy > 0.05) this.spray(0, 10 + this.sim.coat.sandy * 40 | 0, e.x, 0.25, e.z, 0.3, 0.6, 0.6, 0.03, 0.7, this.shades(this.sim.coat.hue[this.sim.coat.range[PART.footL || PART.legL][0]]));
    if (e.type === 'print') this.print(e);
    if (e.type === 'fling') { if (e.what === 'honey') this.blob(e.x, e.y, e.z, e.dx * 2.2, 0.8 + Math.random(), e.dz * 2.2, 0.022 + Math.random() * 0.014); else for (let i = 0; i < 4; i++) this.bit(e.what === 'wet' ? 1 : 0, e.x, e.y, e.z, e.dx * (1.2 + Math.random() * 1.8) + (Math.random() - 0.5), 0.3 + Math.random() * 1.6, e.dz * (1.2 + Math.random() * 1.8) + (Math.random() - 0.5), e.what === 'wet' ? 0.04 : 0.03, 0.8, (e.what === 'wet' ? W : this.shades(e.hue))[Math.random() * 3 | 0]); }
    if (e.type === 'step' && e.sandy) this.spray(0, 4, e.x, 0.03, e.z, 0.15, 0.4, 0.6, 0.026, 0.4, S);
    if (e.type === 'step' && this.sim.coat.sticky > 0.05) this.thread(0, 0.12);
    if (e.type === 'splash') this.spray(1, 24 + e.speed * 10 | 0, e.x, wy, e.z, 0.4, 0.8 + e.speed * 0.2, 1.4 + e.speed * 0.45, 0.06, 1.0, W);
    if (e.type === 'stroke') this.spray(1, 26, e.x, wy, e.z, 0.4, 1.1, 2.6, 0.05, 0.8, W);
    if (e.type === 'clean') for (let i = 0; i < 26; i++) { const a = i / 26 * 6.283; this.bit(3, e.x + Math.cos(a) * 0.45, Math.max(0, e.y) + 0.3 + (i % 5) * 0.35, e.z + Math.sin(a) * 0.45, Math.cos(a) * 0.5, 0.5 + (i % 3) * 0.2, Math.sin(a) * 0.5, 0.075, 1.3, G[i % 3]); }
  }

  drawBits(dt) {
    const b = this.b; for (let i = 0; i < this.bN; i++) {
      if (b.life[i] <= 0) { b.s[i] = 0; continue; } b.life[i] -= dt; const k = i * 3, kind = b.kind[i];
      if (kind < 2) { b.v[k + 1] -= 9.5 * dt; } else if (kind < 4) { const f = Math.exp(-1.6 * dt); b.v[k] *= f; b.v[k + 1] *= f; b.v[k + 2] *= f; }
      b.p[k] += b.v[k] * dt; b.p[k + 1] += b.v[k + 1] * dt; b.p[k + 2] += b.v[k + 2] * dt;
      if (kind < 2 && b.v[k + 1] < 0) { const x = b.p[k], z = b.p[k + 2], y = this.floorAt(x, z) + 0.004; if (b.p[k + 1] < y) { b.p[k + 1] = y + 0.004; b.v.fill(0, k, k + 3); b.life[i] = Math.min(b.life[i], kind ? 0.06 : 0.35); } }
      const q = Math.max(0, b.life[i] / b.max[i]); b.c[i * 4 + 3] = kind === 2 ? 0.26 * Math.min(1, q * 2) * Math.min(1, (1 - q) * 6) : Math.min(1, q * 4); if (kind === 2) b.s[i] += dt * 0.35;
    }
    for (const n of ['position', 'aCol', 'aSize']) this.bGeo.attributes[n].needsUpdate = true;
  }

  draw(dt, cam) {
    const s = this.sim, p = s.p; uTime.value = s.time;
    this.parts.forEach((m, i) => { m.matrix.copy(s.pose.mats[i]); m.matrixWorldNeedsUpdate = true; });
    s.coat.toPixels(); this.coatTex.needsUpdate = this.tintTex.needsUpdate = true;
    this.faceNow(dt);
    const hf = s.goo.honey; if (hf.busy > -0.5) { this.honeyMesh.userData.follow(); for (let i = 0; i < hf.h.length; i++) this.honeyPx[i * 4] = Math.max(0, Math.min(255, 128 + hf.h[i] * 318.75)); this.honeyTex.needsUpdate = true; }
    if (s.goo.sand.busy > -0.5) this.sandMesh.userData.follow(); this.waterMesh.userData.follow();
    const mk = s.murk.h; const [dr, dg, db] = s.dye.map(d => d.h), px = this.murkPx; for (let i = 0; i < mk.length; i++) { const a = mk[i], q = i * 4; if (a > 0.004) { px[q] = dr[i] / a * 255; px[q + 1] = dg[i] / a * 255; px[q + 2] = db[i] / a * 255; } px[q + 3] = a * 255; } this.murkTex.needsUpdate = true;
    const dark = Math.min(1, p.goo * 3) * (p.goo > BODY_H ? Math.max(0.35, 1 - (p.goo - BODY_H) * 3) : 1); this.uMe.value.set(p.x, p.z, p.kind === 'honey' ? dark : 0); this.uMe2.value.set(p.x, p.z, p.kind && p.kind !== 'honey' ? dark : 0);
    if (s.washing > 0.0004 && Math.random() < dt * 40) { const bx = p.x + (Math.random() - 0.5) * 1.1, bz = p.z + (Math.random() - 0.5) * 1.1, [cr, cg, cb] = s.cloudAt(bx, bz).rgb; this.bit(2, bx, POOL.y - Math.random() * 0.9, bz, (Math.random() - 0.5) * 0.6, -0.1, (Math.random() - 0.5) * 0.6, 0.26, 1.8, new THREE.Color().setRGB(cr / 255, cg / 255, cb / 255, THREE.SRGBColorSpace)); }
    if (s.drip > 0 && Math.random() < dt * 14 * s.drip) this.bit(1, p.x + (Math.random() - 0.5) * 0.5, p.y + 0.3 + Math.random() * 1.1, p.z + (Math.random() - 0.5) * 0.4, 0, 0, 0, 0.035, 0.6, C('#d8f6fb'));
    this.drawBits(dt); this.drawPrints(dt); this.drawGoop(dt); this.drawBees(s.time); this.clouds.position.x = Math.sin(s.time * 0.01) * 6;
    this.camera.position.copy(cam.pos); this.camera.lookAt(cam.at); this.dome.position.copy(cam.pos);
    this.uPx.value = this.renderer.domElement.height / (2 * Math.tan(this.camera.fov * Math.PI / 360));
    this.renderer.render(this.stage || this.scene, this.camera);
  }
}
