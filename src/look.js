// Everything you see. It only reads the game (sim.js); nothing here changes the rules.
import * as THREE from 'three';
import { PIT, POOL, MIDDLE, PLAY_R, TREES, ROCKS, pitInside, poolInside, groundHeight } from './world.js';
import { SAND_Y, WATER_Y, BODY_H } from './config.js';
import { PARTS, PART, FACES, ATLAS } from './body.js';
import { seeded } from './sim.js';

const C = h => new THREE.Color(h), glsl = h => { const c = C(h); return `vec3(${c.r.toFixed(4)},${c.g.toFixed(4)},${c.b.toFixed(4)})`; };   // hex -> the linear colour shaders work in
const uTime = { value: 0 };

// One small picture of noise that every material uses. R soft blotches, G finer blotches, B single grains, A another soft layer. It tiles.
const noiseTex = (() => {
  const N = 256, d = new Uint8Array(N * N * 4), r = seeded(11);
  const layer = cells => { const g = Array.from({ length: cells * cells }, r); return (x, y) => { const fx = x / N * cells, fy = y / N * cells, i = fx | 0, j = fy | 0, u = fx - i, v = fy - j, s = u * u * (3 - 2 * u), t = v * v * (3 - 2 * v), q = (a, b) => g[(b % cells) * cells + (a % cells)]; return (q(i, j) * (1 - s) + q(i + 1, j) * s) * (1 - t) + (q(i, j + 1) * (1 - s) + q(i + 1, j + 1) * s) * t; }; };
  const a = [layer(8), layer(16), layer(32)], b = [layer(32), layer(64), layer(128)], c = [layer(6), layer(13), layer(27)], mix = (l, x, y) => l[0](x, y) * 0.55 + l[1](x, y) * 0.3 + l[2](x, y) * 0.15;
  for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) { const k = (y * N + x) * 4; d[k] = mix(a, x, y) * 255; d[k + 1] = mix(b, x, y) * 255; d[k + 2] = r() * 255; d[k + 3] = mix(c, x, y) * 255; }
  const t = new THREE.DataTexture(d, N, N); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.magFilter = THREE.LinearFilter; t.minFilter = THREE.LinearMipmapLinearFilter; t.generateMipmaps = true; t.anisotropy = 4; t.needsUpdate = true; return t;
})();
const uNoise = { value: noiseTex };

const BUMP = `
uniform sampler2D uNoise; uniform float uTime;
vec3 bumpIt(vec3 n, vec3 p, float h) {
  vec3 sx = dFdx(p), sy = dFdy(p), r1 = cross(sy, n), r2 = cross(n, sx); float det = dot(sx, r1) * (gl_FrontFacing ? 1. : -1.);
  vec3 g = sign(det) * (dFdx(h) * r1 + dFdy(h) * r2); return normalize(abs(det) * n - g);
}`;
// Adds code to one of three's own materials: pieces for the vertex shader, the colour, the roughness and the surface bumps.
function extend(mat, { uniforms = {}, vPars = '', vMain = '', fPars = '', color = '', rough = '', bump = '', key }) {
  mat.onBeforeCompile = s => {
    Object.assign(s.uniforms, { uNoise, uTime }, uniforms);
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\n' + vPars).replace('#include <begin_vertex>', '#include <begin_vertex>\n' + vMain);
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\n' + BUMP + fPars).replace('#include <color_fragment>', '#include <color_fragment>\n' + color)
      .replace('#include <roughnessmap_fragment>', '#include <roughnessmap_fragment>\n' + rough).replace('#include <normal_fragment_maps>', '#include <normal_fragment_maps>\n' + bump);
  };
  mat.customProgramCacheKey = () => key; return mat;
}

export class Look {
  constructor(canvas, sim) {
    this.sim = sim;
    const r = this.renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
    r.shadowMap.enabled = true; r.shadowMap.type = THREE.PCFShadowMap; r.toneMapping = THREE.ACESFilmicToneMapping; r.toneMappingExposure = 1.08;
    this.scale = Math.min(2, window.devicePixelRatio || 1);
    const scene = this.scene = new THREE.Scene(); scene.fog = new THREE.Fog(0xcfe6ee, 26, 62);
    this.camera = new THREE.PerspectiveCamera(50, 1, 0.1, 140);
    this.sky(); this.lights(); this.ground(); this.hills(); this.plants(); this.quicksand(); this.water(); this.girl(); this.bits();
    this.resize();
  }

  resize() {
    const w = window.innerWidth, h = window.innerHeight; this.renderer.setPixelRatio(this.scale); this.renderer.setSize(w, h, false);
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
    for (let i = 0; i < 26; i++) { const c = i % 9, a = c / 9 * 6.28 + 0.3; m.makeScale(6 + rnd() * 7, 1.1, 4 + rnd() * 5); m.setPosition(Math.cos(a) * 58 + rnd() * 9, 24 + (c % 3) * 4 + (rnd() < 0.4 ? 1 : 0), Math.sin(a) * 58 + rnd() * 9); cl.setMatrixAt(i, m); }
    this.clouds = cl; cl.frustumCulled = false; this.scene.add(cl);
  }

  lights() {
    const sun = this.sun = new THREE.DirectionalLight(0xffe9c4, 3.1); sun.position.set(MIDDLE.x - 16, 18, MIDDLE.z + 14.5); sun.target.position.set(MIDDLE.x, 0, MIDDLE.z);
    sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048); const c = sun.shadow.camera; c.left = c.bottom = -15; c.right = c.top = 15; c.near = 4; c.far = 52; sun.shadow.bias = -0.0006; sun.shadow.normalBias = 0.035; sun.shadow.radius = 3;
    this.scene.add(sun, sun.target, new THREE.HemisphereLight(0xcfe8ff, 0x8b9a55, 0.55));
  }

  ground() {
    const N = 232, half = 16.8, d = half * 2 / N, pos = [], pit = [], pool = [], idx = [];
    for (let j = 0; j <= N; j++) for (let i = 0; i <= N; i++) { let x = MIDDLE.x - half + i * d, z = MIDDLE.z - half + j * d, a = pitInside(x, z); if (Math.abs(a - 0.06) < d * 0.52) { const l = Math.hypot(x - PIT.x, z - PIT.z), k = (l + a - 0.06) / l; x = PIT.x + (x - PIT.x) * k; z = PIT.z + (z - PIT.z) * k; a = pitInside(x, z); } const b = poolInside(x, z); pos.push(x, a > 0 || b > 0 ? groundHeight(x, z) : 0, z); pit.push(a); pool.push(b); }
    for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) { const a = j * (N + 1) + i, b = a + N + 1; idx.push(a, b, a + 1, b, b + 1, a + 1); }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('aPit', new THREE.Float32BufferAttribute(pit, 1)); g.setAttribute('aPool', new THREE.Float32BufferAttribute(pool, 1)); g.setIndex(idx); g.computeVertexNormals();
    const mat = extend(new THREE.MeshStandardMaterial({ roughness: 0.95 }), { key: 'ground',
      vPars: 'attribute float aPit; attribute float aPool; varying float vPit; varying float vPool; varying vec3 vW;', vMain: 'vPit = aPit; vPool = aPool; vW = (modelMatrix * vec4(position, 1.)).xyz;',
      fPars: 'varying float vPit; varying float vPool; varying vec3 vW; float gSand; float gGrain;',
      color: `
        vec2 px = floor(vW.xz * 8.) / 8.; vec4 nA = texture2D(uNoise, px * .11), nB = texture2D(uNoise, vW.xz * .9), nC = texture2D(uNoise, px * .43 + .3);
        vec3 grass = mix(${glsl('#5f9c3c')}, ${glsl('#86bf4e')}, smoothstep(.3, .7, nA.r)); grass *= .86 + .3 * nC.g; grass = mix(grass, ${glsl('#a9c65a')}, step(.72, nC.b) * .25);
        gGrain = nB.b; vec3 dry = mix(${glsl('#e3c283')}, ${glsl('#f0d79f')}, nB.r) * (.9 + .16 * nB.b);
        float edge = (nA.a - .5) * .9 + (nC.b - .5) * .3, ring = max(smoothstep(-1.15, -.75, vPit + edge), smoothstep(-.8, -.5, vPool + edge));
        gSand = ring; vec3 c = mix(grass, dry, ring);
        c *= 1. - .45 * smoothstep(-.12, .1, vPit);                                         // damp sand at the lip of the pit
        if (vPool > -.15) { float dep = clamp(-(vW.y + ${(-WATER_Y).toFixed(2)}) / 2.2, 0., 1.); vec2 q = vW.xz * .16;
          float ca = texture2D(uNoise, q + uTime * vec2(.011, .006)).r - texture2D(uNoise, q * 1.17 - uTime * vec2(.008, .012) + .4).r; ca = pow(1. - clamp(abs(ca) * 5.5, 0., 1.), 4.);
          c = mix(c, c * vec3(.62, .93, .98), smoothstep(0., .5, dep)) + ca * .4 * smoothstep(.02, .2, dep) * vec3(.8, 1., .95); }
        diffuseColor.rgb = c;`,
      bump: 'normal = bumpIt(normal, -vViewPosition, gGrain * .003 * gSand * smoothstep(12., 3., length(vViewPosition)));' });
    const m = new THREE.Mesh(g, mat); m.receiveShadow = true; this.scene.add(m);
  }

  blockMat(key, hill) {
    return extend(new THREE.MeshStandardMaterial({ roughness: 0.95 }), { key, vPars: 'varying vec3 vW; varying vec3 vN; varying float vTop;',
      vMain: 'vec4 wp = vec4(position, 1.);\n#ifdef USE_INSTANCING\nwp = instanceMatrix * wp;\nvTop = (.5 - position.y) * length(instanceMatrix[1].xyz);\n#endif\nvW = (modelMatrix * wp).xyz; vN = normal;', fPars: 'varying vec3 vW; varying vec3 vN; varying float vTop;',
      color: `vec3 sP = floor(vW * 8. + .01) / 8.; vec4 nA = texture2D(uNoise, vec2(sP.x + sP.y * .7, sP.z + sP.y * 1.3) * .43 + .3), nL = texture2D(uNoise, sP.xz * .11);
        ${hill ? `vec3 grass = mix(${glsl('#5f9c3c')}, ${glsl('#86bf4e')}, smoothstep(.3, .7, nL.r)) * (.86 + .3 * nA.g), dirt = mix(${glsl('#8a6040')}, ${glsl('#a97a50')}, nA.g); diffuseColor.rgb = mix(dirt, grass, step(vTop, .12 + .22 * nA.b));` : 'diffuseColor.rgb *= .78 + .4 * nA.g + .1 * nA.b;'}` });
  }
  hills() {
    const cells = [], S = 1.5; for (let j = -24; j < 24; j++) for (let i = -21; i < 28; i++) { const x = (i + 0.5) * S, z = (j + 0.5) * S, d = Math.hypot(x - MIDDLE.x, z - MIDDLE.z); if (d < PLAY_R - 0.8 || d > 30) continue; const h = groundHeight(x, z); if (h > 0 || d > 16) cells.push([x, z, Math.max(0.02, h)]); }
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
    const tufts = []; let guard = 0;
    while (tufts.length < 520 && guard++ < 4000) {
      const a = rnd() * 6.28, r = Math.sqrt(rnd()) * (PLAY_R + 0.2), x = MIDDLE.x + Math.cos(a) * r, z = MIDDLE.z + Math.sin(a) * r; if (pitInside(x, z) > -1.5 || poolInside(x, z) > -1.1) continue;
      if (rnd() < 0.13) { const c = ['#fff3d6', '#ffd257', '#f28ba8', '#b99cf0'][rnd() * 4 | 0]; tufts.push([x, 0.13, z, 0.035, 0.26, 0.035, C('#5a9440'), 0], [x, 0.29, z, 0.13, 0.08, 0.13, C(c), rnd()]); }
      else for (let k = 0; k < 3; k++) { const h = 0.1 + rnd() * 0.17; tufts.push([x + (rnd() - 0.5) * 0.22, h / 2, z + (rnd() - 0.5) * 0.22, 0.045, h, 0.045, C(['#6aa843', '#7dbb50', '#93cb5e'][k]), rnd()]); }
    }
    fill(tufts, new THREE.MeshStandardMaterial({ roughness: 1 }), false);
  }

  // A sheet over a pool that follows one of the game's grids. `keep` says which squares are worth drawing.
  sheet(field, y, inside, mat) {
    const n = field.n, pos = new Float32Array(n * n * 3), nor = new Float32Array(n * n * 3), ins = new Float32Array(n * n), idx = [];
    for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) { const k = j * n + i; pos[k * 3] = field.wx(i); pos[k * 3 + 1] = y; pos[k * 3 + 2] = field.wz(j); nor[k * 3 + 1] = 1; ins[k] = inside(field.wx(i), field.wz(j)); }
    for (let j = 0; j < n - 1; j++) for (let i = 0; i < n - 1; i++) { const a = j * n + i, b = a + n; if (Math.max(ins[a], ins[a + 1], ins[b], ins[b + 1]) > -0.25) idx.push(a, b, a + 1, b, b + 1, a + 1); }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(pos, 3).setUsage(THREE.DynamicDrawUsage)); g.setAttribute('normal', new THREE.BufferAttribute(nor, 3).setUsage(THREE.DynamicDrawUsage)); g.setAttribute('aIn', new THREE.BufferAttribute(ins, 1)); g.setIndex(idx);
    const m = new THREE.Mesh(g, mat); m.frustumCulled = false; this.scene.add(m);
    m.userData.follow = () => {
      const h = field.h, q = 1 / (2 * field.dx);
      for (let j = 1; j < n - 1; j++) for (let i = 1; i < n - 1; i++) { const k = j * n + i; pos[k * 3 + 1] = y + h[k]; const nx = (h[k - 1] - h[k + 1]) * q, nz = (h[k - n] - h[k + n]) * q, l = 1 / Math.sqrt(1 + nx * nx + nz * nz); nor[k * 3] = nx * l; nor[k * 3 + 1] = l; nor[k * 3 + 2] = nz * l; }
      g.attributes.position.needsUpdate = true; g.attributes.normal.needsUpdate = true;
    };
    return m;
  }

  quicksand() {
    this.uMe = { value: new THREE.Vector3(0, 0, 0) };
    const mat = extend(new THREE.MeshStandardMaterial({ roughness: 0.8 }), { key: 'quicksand', uniforms: { uMe: this.uMe },
      vPars: 'attribute float aIn; varying float vIn; varying vec3 vW; varying float vH;', vMain: `vIn = aIn; vW = position; vH = position.y - ${SAND_Y.toFixed(3)};`,
      fPars: `uniform vec3 uMe; varying float vIn; varying vec3 vW; varying float vH; float gWet; float gBump;
        // smeared along the way it flows, so it reads as slow streaks and not as blotches
        vec4 flow(vec2 p, float ph, vec2 vel) { vec2 q = (p - vel * ph) * .26, s = normalize(vel + 1e-4) * .034; return (texture2D(uNoise, q - s * 1.5) + texture2D(uNoise, q - s * .5) + texture2D(uNoise, q + s * .5) + texture2D(uNoise, q + s * 1.5)) * .25; }`,
      color: `
        vec2 p = vW.xz - vec2(${PIT.x.toFixed(2)}, ${PIT.z.toFixed(2)}); float rr = length(p); vec2 vel = vec2(-p.y, p.x) / (1.1 + rr * .5) * 1.5 - p * .28;   // it turns, and creeps to the middle
        float a = fract(uTime * .045), b = fract(uTime * .045 + .5), w = abs(a * 2. - 1.); vec4 f = mix(flow(p, a, vel), flow(p + 3.7, b, vel), w);
        vec4 fine = texture2D(uNoise, vW.xz * 1.3), fine2 = texture2D(uNoise, vW.xz * .47 + .2);
        float streak = smoothstep(.38, .62, f.r); gWet = smoothstep(.44, .62, f.a) * .75 + .15; gBump = f.r * .10 + f.g * .02 + fine.b * .0012;
        vec3 c = mix(${glsl('#c29150')}, ${glsl('#dcb271')}, streak); c = mix(c, ${glsl('#98703c')}, gWet * .32); c *= .9 + .1 * fine.b + .1 * fine2.g;
        c *= 1. + clamp(vH, -.25, .2) * 1.6; c *= mix(.62, 1., smoothstep(.0, .55, vIn));
        float q = distance(vW.xz, uMe.xy); c *= mix(1., mix(.3, 1., smoothstep(.2, .72, q)), uMe.z); diffuseColor.rgb = c;`,
      rough: 'roughnessFactor = mix(.9, .42, gWet);', bump: 'normal = bumpIt(normal, -vViewPosition, gBump * smoothstep(22., 5., length(vViewPosition)));' });
    this.sandMesh = this.sheet(this.sim.sand, SAND_Y, pitInside, mat); this.sandMesh.receiveShadow = true;
  }

  water() {
    const F = this.sim.murk; this.murkPx = new Uint8Array(F.n * F.n * 4); const t = this.murkTex = new THREE.DataTexture(this.murkPx, F.n, F.n); t.magFilter = t.minFilter = THREE.LinearFilter;
    const mat = extend(new THREE.MeshStandardMaterial({ roughness: 0.07, transparent: true, depthWrite: false, envMapIntensity: 1.5 }), { key: 'water', uniforms: { uMurk: { value: t } },
      vPars: 'attribute float aIn; varying float vIn; varying vec3 vW;', vMain: 'vIn = aIn; vW = position;', fPars: 'uniform sampler2D uMurk; varying float vIn; varying vec3 vW; float gFoam; float gMurk;',
      color: `
        gMurk = texture2D(uMurk, (vW.xz - vec2(${(F.cx - F.half).toFixed(3)}, ${(F.cz - F.half).toFixed(3)})) / ${(F.half * 2).toFixed(3)}).r;
        vec4 n1 = texture2D(uNoise, vW.xz * .23 + uTime * vec2(.012, .007)), n2 = texture2D(uNoise, vW.xz * .31 - uTime * vec2(.009, .013));
        float murk = smoothstep(.02, .75, gMurk * (.75 + .6 * n1.r)); vec3 clear = mix(${glsl('#7fdcd6')}, ${glsl('#2aa6b8')}, smoothstep(0., 2.6, vIn));
        gFoam = smoothstep(.55, .8, n2.g + .55 * smoothstep(.38, .04, vIn) - .12) * smoothstep(.5, .1, vIn);
        float facing = clamp(dot(normalize(vNormal), normalize(vViewPosition)), 0., 1.);
        diffuseColor.rgb = mix(mix(clear, ${glsl('#b5a27c')}, murk), vec3(1.), gFoam * .8);
        diffuseColor.a = clamp(mix(.3 + .22 * smoothstep(0., 2.5, vIn), .86, murk) + .5 * pow(1. - facing, 3.) + gFoam * .5, 0., 1.);`,
      rough: 'roughnessFactor = mix(roughnessFactor, .6, gFoam);',
      bump: 'vec4 b1 = texture2D(uNoise, vW.xz * .19 + uTime * vec2(.021, .013)), b2 = texture2D(uNoise, vW.xz * .33 - uTime * vec2(.017, .024)); normal = bumpIt(normal, -vViewPosition, (b1.r + b2.r * .6 + b1.g * .1) * .11);' });
    this.waterMesh = this.sheet(this.sim.water, WATER_Y, poolInside, mat); this.waterMesh.renderOrder = 2;
  }

  // ---- the character ----
  girl() {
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
    const map = this.skinTex = new THREE.DataTexture(px, W, H); map.colorSpace = THREE.SRGBColorSpace; map.magFilter = map.minFilter = THREE.NearestFilter; map.needsUpdate = true;
    const coat = this.coatTex = new THREE.DataTexture(this.sim.coat.pixels, W, H); coat.magFilter = coat.minFilter = THREE.LinearFilter; coat.needsUpdate = true;
    const mat = extend(new THREE.MeshStandardMaterial({ map, roughness: 0.72 }), { key: 'girl', uniforms: { uCoat: { value: coat } },
      vPars: 'uniform sampler2D uCoat; uniform sampler2D uNoise; attribute vec2 aCoat; varying vec2 vCoat; varying vec3 vL;',
      vMain: `vCoat = aCoat; vL = position; { float s = texture2D(uCoat, aCoat).r; transformed += objectNormal * smoothstep(.15, .85, s) * (.008 + .03 * texture2D(uNoise, aCoat * vec2(${(W * 0.04 * 0.9).toFixed(3)}, ${(H * 0.04 * 0.9).toFixed(3)})).r); }`,
      fPars: 'uniform sampler2D uCoat; varying vec2 vCoat; varying vec3 vL; float gCov; float gWetS; float gGr;',
      color: `
        vec2 nu = vCoat * vec2(${(W * 0.04).toFixed(3)}, ${(H * 0.04).toFixed(3)}); vec4 m = texture2D(uCoat, vCoat), g1 = texture2D(uNoise, nu * .62), g2 = texture2D(uNoise, nu * 1.9);
        gGr = g2.b; gCov = smoothstep(-.05, .09, m.r - .2 - (g1.g - .5) * .55 - (g2.b - .5) * .2) * step(.5, diffuseColor.a); diffuseColor.a = 1.; gWetS = m.g;
        vec3 sandC = mix(${glsl('#eebf7c')}, ${glsl('#fbdcab')}, g2.b) * (.86 + .28 * g1.r); sandC = mix(sandC, sandC * vec3(.74, .60, .46), smoothstep(.1, .7, gWetS));
        vec3 bare = diffuseColor.rgb * mix(1., .8, gWetS); diffuseColor.rgb = mix(bare, sandC, gCov);`,
      rough: 'roughnessFactor = mix(mix(.72, .2, gWetS), mix(.98, .62, smoothstep(.2, .8, gWetS)), gCov);',
      bump: 'normal = bumpIt(normal, -vViewPosition, (gCov * .010 + gCov * gGr * .005) * smoothstep(14., 3., length(vViewPosition)));' });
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

  // ---- grains, drops, bubbles ----
  bits() {
    const N = this.bN = 700; this.b = { p: new Float32Array(N * 3), v: new Float32Array(N * 3), c: new Float32Array(N * 4), s: new Float32Array(N), life: new Float32Array(N), max: new Float32Array(N), kind: new Uint8Array(N) }; this.bi = 0;
    const g = new THREE.BufferGeometry(); for (const [n, a, k] of [['position', this.b.p, 3], ['aCol', this.b.c, 4], ['aSize', this.b.s, 1]]) g.setAttribute(n, new THREE.BufferAttribute(a, k).setUsage(THREE.DynamicDrawUsage));
    this.uPx = { value: 1 };
    const m = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: { uPx: this.uPx }, vertexShader: 'attribute vec4 aCol; attribute float aSize; uniform float uPx; varying vec4 vC; void main(){ vC = aCol; vec4 p = modelViewMatrix * vec4(position, 1.); gl_PointSize = aSize * uPx / -p.z; gl_Position = projectionMatrix * p; }',
      fragmentShader: 'varying vec4 vC; void main(){ float d = length(gl_PointCoord - .5); float a = vC.a > .36 ? vC.a * smoothstep(.5, .38, d) : vC.a * smoothstep(.5, .0, d); if (a < .01) discard;   /* the faint ones are clouds of sand in the water: soft all through */ gl_FragColor = vec4(vC.rgb * (1.12 - d * .5), a);\n#include <tonemapping_fragment>\n#include <colorspace_fragment>\n}' });
    const pts = new THREE.Points(g, m); pts.frustumCulled = false; pts.renderOrder = 3; this.scene.add(pts); this.bGeo = g;
  }
  // kind 0 sand, 1 water, 2 cloud of sand under water, 3 sparkle
  bit(kind, x, y, z, vx, vy, vz, size, life, col, alpha = 1) {
    const b = this.b, i = this.bi = (this.bi + 1) % this.bN; b.p.set([x, y, z], i * 3); b.v.set([vx, vy, vz], i * 3); b.c.set([col.r, col.g, col.b, alpha], i * 4); b.s[i] = size; b.life[i] = b.max[i] = life; b.kind[i] = kind;
  }
  spray(kind, n, x, y, z, r, out, up, size, life, cols) {
    for (let i = 0; i < n; i++) { const a = Math.random() * 6.283, q = r * Math.sqrt(Math.random()), o = out * (0.4 + Math.random() * 0.8); this.bit(kind, x + Math.cos(a) * q, y + Math.random() * 0.06, z + Math.sin(a) * q, Math.cos(a) * o, up * (0.35 + Math.random() * 0.8), Math.sin(a) * o, size * (0.6 + Math.random() * 0.8), life * (0.7 + Math.random() * 0.6), cols[Math.random() * cols.length | 0]); }
  }

  happened(e) {
    const S = this.S ||= ['#e2bb78', '#c99a55', '#f0d49b', '#b5843f'].map(C), W = this.Wc ||= ['#e9fbff', '#b5ecf2', '#ffffff'].map(C), G = this.Gc ||= ['#fff6c9', '#ffffff', '#ffe08a'].map(C), sy = SAND_Y + 0.03, wy = WATER_Y + 0.03;
    if (e.type === 'plunge' && e.speed > 2.5) this.spray(0, 14 + e.speed * 9 | 0, e.x, sy, e.z, 0.4, 0.5 + e.speed * 0.2, 1 + e.speed * 0.38, 0.055, 1.0, S);
    if (e.type === 'heave') this.spray(0, 9, e.x, sy, e.z, 0.38, 0.7, 1.7, 0.05, 0.7, S);
    if (e.type === 'pop') this.spray(0, 34, e.x, sy, e.z, 0.35, 1.3, 3.4, 0.055, 1.0, S);
    if (e.type === 'bubble') this.spray(0, 5, e.x, sy + 0.05, e.z, 0.08, 0.5, 1.3, 0.045, 0.5, S);
    if (e.type === 'burp') this.spray(0, 110, e.x, sy, e.z, 0.5, 2.0, 8, 0.07, 1.6, S);
    if (e.type === 'land' || (e.type === 'step' && this.sim.coat.sand[this.sim.coat.range[PART.legL][0]] > 0.3)) this.spray(0, e.type === 'land' ? 7 : 2, e.x, 0.03, e.z, 0.25, 0.7, 0.8, 0.035, 0.5, S);
    if (e.type === 'splash') this.spray(1, 24 + e.speed * 10 | 0, e.x, wy, e.z, 0.4, 0.8 + e.speed * 0.2, 1.4 + e.speed * 0.45, 0.06, 1.0, W);
    if (e.type === 'stroke') this.spray(1, 26, e.x, wy, e.z, 0.4, 1.1, 2.6, 0.05, 0.8, W);
    if (e.type === 'clean') for (let i = 0; i < 26; i++) { const a = i / 26 * 6.283; this.bit(3, e.x + Math.cos(a) * 0.45, Math.max(0, e.y) + 0.3 + (i % 5) * 0.35, e.z + Math.sin(a) * 0.45, Math.cos(a) * 0.5, 0.5 + (i % 3) * 0.2, Math.sin(a) * 0.5, 0.075, 1.3, G[i % 3]); }
  }

  drawBits(dt) {
    const b = this.b; for (let i = 0; i < this.bN; i++) {
      if (b.life[i] <= 0) { b.s[i] = 0; continue; } b.life[i] -= dt; const k = i * 3, kind = b.kind[i];
      if (kind < 2) { b.v[k + 1] -= 9.5 * dt; } else { const f = Math.exp(-1.6 * dt); b.v[k] *= f; b.v[k + 1] *= f; b.v[k + 2] *= f; }
      b.p[k] += b.v[k] * dt; b.p[k + 1] += b.v[k + 1] * dt; b.p[k + 2] += b.v[k + 2] * dt;
      if (kind < 2 && b.v[k + 1] < 0) { const x = b.p[k], z = b.p[k + 2], y = pitInside(x, z) > 0 ? SAND_Y : poolInside(x, z) > 0 ? WATER_Y : 0.015; if (b.p[k + 1] < y) { b.p[k + 1] = y + 0.004; b.v.fill(0, k, k + 3); b.life[i] = Math.min(b.life[i], kind ? 0.06 : 0.35); } }
      const q = Math.max(0, b.life[i] / b.max[i]); b.c[i * 4 + 3] = kind === 2 ? 0.26 * Math.min(1, q * 2) * Math.min(1, (1 - q) * 6) : Math.min(1, q * 4); if (kind === 2) b.s[i] += dt * 0.35;
    }
    for (const n of ['position', 'aCol', 'aSize']) this.bGeo.attributes[n].needsUpdate = true;
  }

  draw(dt, cam) {
    const s = this.sim, p = s.p; uTime.value = s.time;
    this.parts.forEach((m, i) => { m.matrix.copy(s.pose.mats[i]); m.matrixWorldNeedsUpdate = true; });
    s.coat.toPixels(); this.coatTex.needsUpdate = true;
    this.blink -= dt; if (this.blink < -0.12) this.blink = 1.8 + Math.random() * 3.5; this.face(this.blink < 0 && s.mood !== 'shut' ? 'shut' : s.mood);
    this.sandMesh.userData.follow(); this.waterMesh.userData.follow();
    const mk = s.murk.h; for (let i = 0; i < mk.length; i++) this.murkPx[i * 4] = mk[i] * 255; this.murkTex.needsUpdate = true;
    this.uMe.value.set(p.x, p.z, Math.min(1, p.sand * 3) * (p.sand > BODY_H ? Math.max(0.35, 1 - (p.sand - BODY_H) * 3) : 1));
    if (s.washing > 0.0004 && Math.random() < dt * 40) this.bit(2, p.x + (Math.random() - 0.5) * 0.7, WATER_Y - Math.random() * 0.9, p.z + (Math.random() - 0.5) * 0.7, (Math.random() - 0.5) * 0.6, -0.1, (Math.random() - 0.5) * 0.6, 0.26, 1.8, C('#b5a27c'));
    if (s.drip > 0 && Math.random() < dt * 14 * s.drip) this.bit(1, p.x + (Math.random() - 0.5) * 0.5, p.y + 0.3 + Math.random() * 1.1, p.z + (Math.random() - 0.5) * 0.4, 0, 0, 0, 0.035, 0.6, C('#d8f6fb'));
    this.drawBits(dt); this.clouds.position.x = Math.sin(s.time * 0.01) * 6;
    this.camera.position.copy(cam.pos); this.camera.lookAt(cam.at); this.dome.position.copy(cam.pos);
    this.uPx.value = this.renderer.domElement.height / (2 * Math.tan(this.camera.fov * Math.PI / 360));
    this.renderer.render(this.scene, this.camera);
  }
}
