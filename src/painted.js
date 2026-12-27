// The storybook look: soft light, a painted sky, misty mountains, thick grass and flowers, fluffy trees, and a rounder girl.
// It keeps the pools, the splashes and the coat from Look and replaces the world around them.
import * as THREE from 'three';
import { Look, C, glsl, f2, extend, uTime } from './look.js';
import { HONEY, SAND, RAINBOW, POOL, HOUSE, HUES, MIDDLE, PLAY_R, FIELD, edge, wayTo, TREES, ROCKS, COMBS, SPAWN, sandInside, poolInside, groundHeight } from './world.js';
import { PARTS, PART, FACES, ATLAS, skinAt } from './body.js';
import { seeded } from './sim.js';
import { SteamHouse } from './steamhouse.js';
import { alpineView, bluffs } from './alpine.js';
import { Cave } from './cave.js';
import { drawOutfit, OUTFIT } from './outfit.js';
import { Flowers, PETAL } from './flowers.js';
import { SUNFLOWER } from './garden.js';

const lerp = (a, b, t) => a + (b - a) * t, clamp = (v, a, b) => Math.min(b, Math.max(a, v)), step = (a, b, x) => { const t = clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
const HAZE = '#bfdcea';
// smooth noise for placing things: 0..1
const lattice = (() => { const r = seeded(404), t = Float32Array.from({ length: 4096 }, r); return (i, j) => t[((i & 63) << 6) | (j & 63)]; })();
const noise = (x, y) => { const i = Math.floor(x), j = Math.floor(y), a = step(0, 1, x - i), b = step(0, 1, y - j); return lerp(lerp(lattice(i, j), lattice(i + 1, j), a), lerp(lattice(i, j + 1), lattice(i + 1, j + 1), a), b); };
const fbm = (x, y, n = 4) => { let s = 0, w = 0.5, t = 0; for (let k = 0; k < n; k++) { s += noise(x, y) * w; t += w; w *= 0.5; x = x * 2.03 + 11.3; y = y * 2.03 + 4.7; } return s / t; };

// The trodden paths. 1 in the middle of one.
const path = (x, z) => { const m = wayTo(x, z); return m > 1.4 ? 0 : step(0.95, 0.35, m + (noise(x * 1.3, z * 1.3) - 0.5) * 0.55); };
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
        float way = smoothstep(.12, .84, vTrail.x + (nB.r - .5) * .64);
        float worn = smoothstep(.34, 1., way + .34 * (nC.r - .5));
        vec3 trail = mix(${glsl('#a67a4a')}, ${glsl('#edc893')}, worn * .76 + nA.g * .21);
        grass = mix(grass, trail * (.72 + .38 * nB.g + .17 * nC.b), way);`; }
  // Reuse the existing grain and noise samples. A dry raised lip gives way to damp sand.
  get bankPaint() { return `
        float shore = vIn.y + (nB.r - .5) * .27;
        float lip = smoothstep(-.85, -.42, shore) * (1. - smoothstep(-.42, -.18, shore));
        float damp = smoothstep(-.39, .02, shore);
        c *= 1. + (lip * vec3(.13,.10,.065) - damp * vec3(.14,.25,.33)) * gSand;
        c *= 1. + way * (1. - max(gWax, gSand)) * (.17 * (gG.r - .5) + .26 * smoothstep(.87,.99,gG2.g));
        c *= 1. - vTrail.y * vec3(.42,.39,.34);`; }
  height(x, z) { return edge(x, z) > 0.4 ? groundHeight(x, z) : 0; }

  constructor(canvas, sim) { super(canvas, sim); this.steam = new SteamHouse(this); this.cave = new Cave(this); this.flowers = new Flowers(this.scene, sim.garden, WIND, this.uWho); }
  // a seed flies from her to where its flower will come up; the flower comes up; or drinks
  planted(e) {
    const col = PETAL[e.kind];
    if (e.type === 'seed') { const t = e.fly, vx = (e.to.x - e.x) / t, vz = (e.to.z - e.z) / t, up = g => (0.02 - e.y + g * t * t / 2) / t; if (e.kind === SUNFLOWER) this.blob(e.x, e.y, e.z, vx, up(9), vz, 0.03); else for (let i = 0; i < 4; i++) this.bit(0, e.x, e.y, e.z, vx + (i ? Math.random() - 0.5 : 0) * 0.5, up(9.5), vz + (i ? Math.random() - 0.5 : 0) * 0.5, i ? 0.03 : 0.055, t + 0.15, col); }
    if (e.type === 'sprout') for (let i = 0; i < 5; i++) { const a = i * 1.257 + e.x * 9; this.bit(3, e.x + Math.cos(a) * 0.06, 0.12, e.z + Math.sin(a) * 0.06, Math.cos(a) * 0.55, 0.9 + (i % 2) * 0.4, Math.sin(a) * 0.55, 0.05, 0.8, col); }
    if (e.type === 'drink') for (const [x, z] of e.list) for (let i = 0; i < 3; i++) this.bit(3, x + (Math.random() - 0.5) * 0.2, 0.3 + Math.random() * 0.2, z + (Math.random() - 0.5) * 0.2, 0, 0.35, 0, 0.05, 1.1, (this.dew ||= ['#e9fbff', '#ffffff', '#c4f0ff'].map(C))[i]);
  }
  happened(e) { if (e.type === 'seed' || e.type === 'sprout' || e.type === 'drink') return this.planted(e); if (e.type === 'arrive') this.cave.happened(e); super.happened(e); if (e.type !== 'arrive') this.cave.happened(e); this.steam.happened(e); }

  // ---- the sky ----
  // Two broken ribbons follow the actual waterline. Reuse the drifting noise
  // already sampled by the pool and leave the player's wash colour legible.
  get shallows() { return `
        float tide = vIn + .32 * (n1.b - .5) + .14 * (n2.r - .5);
        float shoal = smoothstep(.36, 1.85, tide);
        clear = mix(${glsl('#92ebd2')}, ${glsl('#29bcb9')}, shoal);
        clear = mix(clear, ${glsl('#217faf')}, smoothstep(1.55, 3.6, tide));
        float lace = 1. - smoothstep(.018,.095,abs(tide - .52));
        float ripple = 1. - smoothstep(.008,.052,abs(tide - .78));
        float glints = smoothstep(.66,.82,n1.g + (n2.b - .5) * .52);
        gFoam = max(gFoam, (lace * .83 + ripple * .44) * smoothstep(.26,.62,n2.g));
        gFoam = max(gFoam, glints * .48) * (1. - murk);`; }

  sky() {
    const W = 2048, H = 640, cv = document.createElement('canvas'); cv.width = W; cv.height = H; const c = cv.getContext('2d'), r = seeded(12);
    const g = c.createLinearGradient(0, 0, 0, H); [[0, '#2f7fd0'], [0.38, '#509edf'], [0.7, '#95d2ef'], [0.88, '#dcEEF0'], [1, HAZE]].forEach(([a, k]) => g.addColorStop(a, k)); c.fillStyle = g; c.fillRect(0, 0, W, H);
    const puff = (x, y, q, col, a, squash = 0.86) => { for (const o of [0, -W, W]) if (x + o > -q && x + o < W + q) { c.save(); c.translate(x + o, y); c.scale(1, squash); const k = c.createRadialGradient(0, 0, 0, 0, 0, q); k.addColorStop(0, `rgba(${col},${a})`); k.addColorStop(0.62, `rgba(${col},${a * 0.92})`); k.addColorStop(0.86, `rgba(${col},${a * 0.32})`); k.addColorStop(1, `rgba(${col},0)`); c.fillStyle = k; c.beginPath(); c.arc(0, 0, q, 0, 7); c.fill(); c.restore(); } };
    for (let i = 0; i < 46; i++) { const x = r() * W, y = H * (0.12 + r() * 0.5), l = 60 + r() * 220; for (let k = 0; k < 9; k++) puff(x + (k / 8 - 0.5) * l, y + (r() - 0.5) * 10, 14 + r() * 26, '255,255,255', 0.10, 0.28); }      // thin high streaks
    const cloud = (cx, cy, w, tall) => {
      const n = 16 + w / 9 | 0, b = []; for (let i = 0; i < n; i++) { const t = r() * 2 - 1, top = (1 - t * t) * w * tall * (0.55 + 0.6 * r()); b.push([cx + t * w * 0.5, cy - r() * top, w * (0.055 + 0.085 * r() * (1 - Math.abs(t) * 0.55))]); }
      b.sort((p, q) => q[1] - p[1]); for (const [x, y, q] of b) puff(x, y + q * 0.06, q * 1.05, '165,193,226', 0.84); for (const [x, y, q] of b) puff(x - q * 0.06, y - q * 0.12, q * 1.0, '215,226,245', 0.9); for (const [x, y, q] of b) puff(x - q * 0.16, y - q * 0.30, q * 0.80, '255,249,236', 0.96);
      // Sunlit brush marks along the tops, painted once into the existing sky.
      for (const [x, y, q] of b) if (y < cy - .10 * w) {
        puff(x - q * .29, y - q * .71, q * .51, '255,254,244', .83, .60);
        puff(x - q * .57, y - q * .52, q * .30, '255,240,211', .55, .74);
      }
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
  lights() { super.lights(); this.sun.color.set('#ffe6bd'); this.sun.intensity = 3.3; for (const o of this.scene.children) if (o.isHemisphereLight) { o.color.set('#c5dcff'); o.groundColor.set('#a9b574'); o.intensity = 0.75; }
    const s = this.sun.shadow, c = s.camera; c.right = 26.2; c.top = 21.5; s.mapSize.set(2432, 2176); }      // the shadows reach over the flower field too, as sharp as before

  // ---- the land ----
  ground() { this.fineness = 212; super.ground(); }
  get groundMore() { return ['attribute vec2 aTrail; varying vec2 vTrail;', 'vTrail = aTrail;', 'varying vec2 vTrail;']; }

  finishGround(g, stride) {
    const { position: p, aHoney, aSand, aPool } = g.attributes;
    const trail = new Uint8Array(p.count * 2), outside = new Float32Array(p.count);
    const feet = [...TREES.map(t => [t.x, t.z, .83 * t.s]),
      ...ROCKS.flatMap(r => [[r.x, r.z, r.r * 2], [r.x + 1.15 * r.r, r.z + .5 * r.r, r.r]]),
      ...COMBS.map(h => [h.x, h.z, h.s * .9])];
    for (let i = 0; i < p.count; i++) {
      const x = p.getX(i), z = p.getZ(i);
      outside[i] = edge(x, z);
      trail[2 * i] = Math.round(255 * path(x, z));
      let shade = 0;
      for (const [cx, cz, r] of feet) {
        const d2 = (x - cx) ** 2 + (z - cz) ** 2;
        if (d2 < r * r) shade = Math.max(shade, step(1, .08, d2 / (r * r)));
      }
      trail[2 * i + 1] = Math.round(255 * shade);
    }
    g.setAttribute('aTrail', new THREE.Uint8BufferAttribute(trail, 2, true));

    // Only collapse level tiles. Keep every seam vertex next to a detailed tile,
    // including the irregularly spaced columns where the planting field starts.
    const n = 4, rows = p.count / stride, coarse = new Uint8Array(p.count);
    for (let z = 0; z + n < rows; z += n) for (let x = 0; x + n < stride; x += n) {
      const a = z * stride + x;
      let flat = true;
      for (let j = 0; j <= n && flat; j++) for (let i = 0; i <= n; i++) {
        const v = a + j * stride + i;
        if (p.getY(v) !== p.getY(a) || trail[2*v] || trail[2*v+1] ||
            Math.abs(aHoney.getX(v)) < 1.45 || Math.abs(aSand.getX(v)) < 1.85 ||
            Math.abs(aPool.getX(v)) < 1.1) { flat = false; break; }
      }
      coarse[a] = +flat;
    }
    const idx = [];
    for (let z = 0; z < rows - 1; z += n) for (let x = 0; x < stride - 1; x += n) {
      const a = z * stride + x;
      if (!coarse[a]) {
        for (let j = 0; j < n && z+j < rows-1; j++) for (let i = 0; i < n && x+i < stride-1; i++) {
          const v = a + j * stride + i, w = v + stride;
          if (outside[v] < 2.6) idx.push(v,w,v+1);
          if (outside[w] < 2.6) idx.push(w,w+1,v+1);
        }
        continue;
      }
      const b = a + n * stride, mid = a + n/2 * (stride + 1);
      const side = (start, delta, neighbour) => {
        const step = coarse[neighbour] ? n : 1;
        for (let k = 0; k < n; k += step) idx.push(mid, start + k*delta, start + (k+step)*delta);
      };
      side(a, stride, a-n); side(b, 1, b); side(b+n, -stride, a+n); side(a+n, -1, a-n*stride);
    }
    // Discard unused vertices before any buffers reach the GPU.
    const map = new Int32Array(p.count).fill(-1);
    let count = 0;
    for (const v of idx) if (map[v] < 0) map[v] = count++;
    for (const [name, attr] of Object.entries(g.attributes)) {
      const k = attr.itemSize, data = new attr.array.constructor(count * k);
      for (let v = 0; v < p.count; v++) if (map[v] >= 0)
        for (let j = 0; j < k; j++) data[map[v]*k+j] = attr.array[v*k+j];
      g.setAttribute(name, new THREE.BufferAttribute(data, k, attr.normalized));
    }
    g.setIndex(idx.map(v => map[v]));
  }

  hills() {
    const A = 240, R = 46, pos = [], idx = [], rim = Array.from({ length: A + 1 }, (_, i) => { const a = i / A * Math.PI * 2; let d = 45; while (edge(MIDDLE.x + Math.sin(a) * d, MIDDLE.z + Math.cos(a) * d) > 0) d -= 0.05; return d + 2; });      // rim: where the land she walks on ends, in every direction
    for (let j = 0; j <= R; j++) for (let i = 0; i <= A; i++) { const d = rim[i] + (j / R) ** 1.7 * 92, a = i / A * Math.PI * 2, x = MIDDLE.x + Math.sin(a) * d, z = MIDDLE.z + Math.cos(a) * d; pos.push(x, groundHeight(x, z) - 0.04 * step(3.4, 2.6, edge(x, z)), z); }
    for (let j = 0; j < R; j++) for (let i = 0; i < A; i++) { const a = j * (A + 1) + i, b = a + A + 1; idx.push(a, b, a + 1, b, b + 1, a + 1); }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx); g.computeVertexNormals();
    const mat = extend(new THREE.MeshLambertMaterial(), { key: 'country', vPars: 'varying vec3 vW;', vMain: 'vW = position;', fPars: 'varying vec3 vW;', color: `
        vec4 a = texture2D(uNoise, vW.xz * .021), b = texture2D(uNoise, vW.xz * .13), c = texture2D(uNoise, vW.xz * .9); vec3 g = mix(${glsl('#5c9a3c')}, ${glsl('#93bd52')}, smoothstep(.3, .7, a.r)); g = mix(g, ${glsl('#b9c464')}, smoothstep(.55, .72, b.r) * .55);
        float far = smoothstep(24., 40., min(length(vW.xz - vec2(${f2(MIDDLE.x)}, ${f2(MIDDLE.z)})), length(vW.xz - vec2(${f2(FIELD.x)}, ${f2(FIELD.z)})) + ${f2(PLAY_R - FIELD.r)}));
        g = mix(g, ${glsl('#8d6fd0')}, smoothstep(.60, .66, a.a + (b.g - .5) * .12) * far * .8); g = mix(g, ${glsl('#e2c45c')}, smoothstep(.62, .67, a.g + (b.r - .5) * .12) * far * .75);      // fields of lavender and of corn
        diffuseColor.rgb = g * (.80 + .3 * c.g + .12 * b.g);` });
    const m = new THREE.Mesh(g, mat); m.receiveShadow = true; this.scene.add(m);
    alpineView(this.scene); this.valley();
  }

  // What there is to see far off: a lake, a little town, waterfalls, balloons, and woods on the hills
  valley() {
    // Keep the original woodland layout after removing the 74 procedural houses.
    const M = new THREE.Matrix4(), Q = new THREE.Quaternion(), P = new THREE.Vector3(), S = new THREE.Vector3(), Y = new THREE.Vector3(0, 1, 0), r = seeded(3858286045), fill = (geo, mat, list, shadow) => { const m = new THREE.InstancedMesh(geo, mat, list.length); list.forEach(([x, y, z, a, b, c, col, turn = 0], i) => { m.setMatrixAt(i, M.compose(P.set(x, y, z), Q.setFromAxisAngle(Y, turn), S.set(a, b, c))); m.setColorAt(i, C(col)); }); m.castShadow = !!shadow; this.scene.add(m); return m; };
    const lake = new THREE.Mesh(new THREE.CircleGeometry(30, 48), extend(new THREE.MeshBasicMaterial({ color: '#a9d8e6' }), { key: 'lake', vPars: 'varying vec3 vW;', vMain: 'vW = (modelMatrix * vec4(position, 1.)).xyz;', fPars: 'varying vec3 vW;', color: 'float w = texture2D(uNoise, vec2(vW.x * .05, vW.z * .22) + uTime * vec2(.004, .01)).r; diffuseColor.rgb = mix(diffuseColor.rgb, vec3(1.), smoothstep(.62, .74, w) * .6); diffuseColor.rgb = mix(diffuseColor.rgb, ' + glsl('#6fb4d4') + ', smoothstep(.5, .3, w) * .35);' })); lake.rotation.x = -Math.PI / 2; lake.scale.set(1.5, 0.75, 1); lake.position.set(-3, -2.75, -64); this.scene.add(lake);
    // cliffs, with water coming down the front
    const fall = extend(new THREE.MeshBasicMaterial({ transparent: true, depthWrite: false }), { key: 'fall', vPars: 'varying vec2 vU;', vMain: 'vU = uv;', fPars: 'varying vec2 vU;', color: 'float s = texture2D(uNoise, vec2(vU.x * .55, vU.y * .5 + uTime * .16)).g, e = smoothstep(0., .22, vU.x) * smoothstep(1., .78, vU.x); diffuseColor = vec4(mix(' + glsl('#bfe0ee') + ', vec3(1.), smoothstep(.35, .6, s)), e * (.72 + .28 * s) * smoothstep(0., .1, vU.y + s * .06));' });
    // balloons: gores in two colours, a skirt, a basket
    this.balloons = [[-19, 15, -46, '#e9604f', '#fff0d8', 1], [25, 20, -58, '#f3b13e', '#fff3dc', 1.1], [4, 27, -84, '#5fa8b8', '#fdf0da', 1.2], [-38, 23, 22, '#e988a4', '#fff0e4', 1.1]].map(([x, y, z, a, b, k], n) => {
      const pts = [[0.3, -2.6], [0.55, -2.3], [1.25, -1.35], [1.9, -0.2], [2.12, 0.7], [1.95, 1.6], [1.35, 2.4], [0.6, 2.85], [0.01, 2.95]].map(q => new THREE.Vector2(...q)), g = new THREE.LatheGeometry(new THREE.SplineCurve(pts).getPoints(22), 32).toNonIndexed(), p = g.attributes.position, col = [];
      // Alternating fabric panels with recessed seams, a gold sash and a
      // scalloped hem. All detail lives in the original balloon vertices.
      const uv = g.attributes.uv;
      for (let i = 0; i < p.count; i += 3) {
        const u = (uv.getX(i) + uv.getX(i+1) + uv.getX(i+2)) / 3;
        const h = (p.getY(i) + p.getY(i+1) + p.getY(i+2)) / 3;
        const sash = h > .43 && h < .98;
        const panel = C(sash || h > 2.74 || h < -2.17 ? '#dfa343' : Math.floor(u * 16) % 2 ? a : b);
        for (let q = i; q < i+3; q++) {
          const seam = Math.round(uv.getX(q) * 32) % 2 === 0;
          const y = p.getY(q), k = seam ? .978 : 1;
          p.setXYZ(q, p.getX(q)*k, y + (seam ? .13 : -.13) * step(-1.2,.1,y) * step(2,1,y), p.getZ(q)*k);
          const c = panel.clone().multiplyScalar((seam ? .73 : 1.08) * (.66 + .36 * step(-2,1.4,y)));
          if (sash && !seam) c.lerp(C('#fff2ac'), .63);
          col.push(c.r, c.g, c.b);
        }
      }
      g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3)); const o = new THREE.Group(); o.add(new THREE.Mesh(g, new THREE.MeshLambertMaterial({ vertexColors: true }))); const bk = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.34, 0.6, 10), new THREE.MeshLambertMaterial({ color: '#8d5f38' })); bk.position.y = -3.9; o.add(bk);
      const rope = new THREE.BufferGeometry(), v = []; for (let q = 0; q < 6; q++) { const t = q / 6 * 6.283; v.push(Math.cos(t) * 0.42, -2.5, Math.sin(t) * 0.42, Math.cos(t) * 0.38, -3.6, Math.sin(t) * 0.38); } rope.setAttribute('position', new THREE.Float32BufferAttribute(v, 3)); o.add(new THREE.LineSegments(rope, new THREE.LineBasicMaterial({ color: '#6d4a30' }))); o.position.set(x, y, z); o.scale.setScalar(k); o.userData = { y, x, n }; this.scene.add(o); return o; });
    // woods: round clumps, darker below
    const wood = [], blobs = (x, z, k, col) => { const y = groundHeight(x, z); wood.push([x, y + k * 0.62, z, k, k * 0.95, k, col, r() * 6], [x + k * 0.62, y + k * 0.42, z + k * 0.25, k * 0.68, k * 0.62, k * 0.68, col, r() * 6], [x - k * 0.5, y + k * 0.4, z - k * 0.35, k * 0.7, k * 0.66, k * 0.7, col, r() * 6]); };
    for (let i = 0; i < 1500 && wood.length < 780; i++) { const a = r() * 6.283, d = 30 + r() * 68, x = MIDDLE.x + Math.sin(a) * d, z = MIDDLE.z + Math.cos(a) * d; if (edge(x, z) < 12 || Math.hypot((x + 3) / 47, (z + 64) / 25) < 1 || (x > -56 && x < 14 && z < -84) || noise(x * 0.07, z * 0.07) < 0.44) continue; blobs(x, z, 1.7 + r() * 1.8, ['#5a9446', '#6ea64c', '#4b8550', '#86b356', '#e8a3b6', '#e9c78a'][Math.min(5, r() * 6.6 | 0) % (r() < 0.8 ? 4 : 6)]); }
    wood.push(...bluffs(this.scene, fall));
    const lump = detail => { const ico = new THREE.IcosahedronGeometry(1, detail), ip = ico.attributes.position; for (let i = 0; i < ip.count; i++) { const x = ip.getX(i), y = ip.getY(i), z = ip.getZ(i), k = 1 + (fbm(x * 2.4 + 5 + z, y * 2.4 + z * 2.4, 3) - 0.5) * 0.5; ip.setXYZ(i, x * k, y * k, z * k); } return ico; }, near = lump(2), far = lump(1);
    const slices = Array.from({ length: 8 }, () => []); for (const w of wood) slices[Math.floor((Math.atan2(w[0] - MIDDLE.x, w[2] - MIDDLE.z) / 6.28319 + 1) * 8) % 8].push(w);
    const woodM = extend(new THREE.MeshLambertMaterial(), { key: 'wood', vPars: 'varying vec3 vP; varying vec3 vN2;', vMain: 'vP = position; vN2 = mat3(instanceMatrix) * normal;', fPars: 'varying vec3 vP; varying vec3 vN2;', bump: 'normal = normalize((viewMatrix * vec4(normalize(vP * vec3(1., 1.3, 1.) + vec3(0., .25, 0.)), 0.)).xyz);', color: `
        // Colour in broad clumps and catch the light on smaller leaf edges.
        vec4 clump = texture2D(uNoise, (vP.xy + vP.z * vec2(.37, .25)) * .12);
        vec4 leaf = texture2D(uNoise, (vP.xz + vP.y * vec2(.4, .72)) * .46);
        float edge = smoothstep(.36, .67, clump.g * .68 + leaf.r * .32);
        float sun = smoothstep(-.72, 1.05, vP.y + .62 * (edge - .5));
        diffuseColor.rgb *= mix(vec3(.29, .46, .51), vec3(1.32, 1.19, .87), sun) * (.80 + .34 * edge);
        diffuseColor.rgb += vec3(.075, .065, .014) * sun * smoothstep(.67, .83, leaf.g);` });
    for (const s of slices) for (const [geo, some] of [[near, s.filter(w => Math.hypot(w[0] - MIDDLE.x, w[2] - MIDDLE.z) < 45)], [far, s.filter(w => Math.hypot(w[0] - MIDDLE.x, w[2] - MIDDLE.z) >= 45)]]) if (some.length) fill(geo, woodM, some).computeBoundingSphere();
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
    const spots = TREES.map((t, i) => [t.x, t.z, t.h * 0.40, ['#7dbb4a', '#ef9fbc', '#67ab50', '#f0b7c9', '#8cc152'][i]]); for (const [x, z, s, c] of [[-13.5, -12, 1.5, '#6fb04a'], [-14, 3, 1.35, '#f3cf94'], [-9.5, 14, 1.5, '#74b54e'], [18.8, -17.6, 1.6, '#f0a4be'], [36.5, 8.5, 1.5, '#6cae4a'], [21, 14.5, 1.4, '#8fc255'], [2.5, 18.6, 1.4, '#efa6c0'], [13, 20, 1.5, '#6dad4c'], [-17, -5, 1.6, '#64a44c'], [39.8, -7, 1.7, '#78b651'], [-20, 12, 1.7, '#ee9dbb'], [31, 10, 1.7, '#6aab4b']]) spots.push([x, z, s, c]);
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
      const core = this.merge(lumps.map(([x, y, z, q]) => { const s = new THREE.IcosahedronGeometry(q * 0.82, 1); s.translate(x, y, z); return s; }));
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
    // Draw the same stems at both distances. The compact meshes retain their
    // roots, tips, tint and wind phase, without a second draw or alpha cards.
    const blades = [], spikes = [];
    for (let i = 0; i < 7; i++) {
      const a = r() * 6.283, d = Math.sqrt(r()) * 0.16;
      blades.push([Math.cos(a) * d, Math.sin(a) * d, r() * 6.283, 0.011 + r() * 0.007, 0.6 + r() * 0.5, (r() - 0.5) * 0.7, r()]);
    }
    const tuft = make(tri => { for (const args of blades) blade(tri, ...args); });
    const tuftLite = make(tri => {
      for (const [x, z, a, w, h, lean, tone] of blades) {
        const dx = Math.cos(a), dz = Math.sin(a), width = w * 1.36;
        tri([x - dx * width, 0, z - dz * width, 0, tone], [x + dx * width, 0, z + dz * width, 0, tone],
          [x - dz * lean, h, z + dx * lean, 1, tone]);
      }
    });
    for (let i = 0; i < 8; i++) {
      const a = r() * 6.283, d = Math.sqrt(r()) * 0.15;
      spikes.push([a, Math.cos(a) * d, Math.sin(a) * d, 0.78 + r() * 0.3, (r() - 0.5) * 0.16, (r() - 0.5) * 0.16, r() * 6.283]);
    }
    const lavenderMesh = (stems, detailed) => make(tri => {
      for (const [a, x, z, h, lx, lz, turn] of stems) {
        const point = (t, tone, angle = 0, width = 0) => [
          x + lx * t * t + width * Math.cos(angle), h * t,
          z + lz * t * t + width * Math.sin(angle), t, tone
        ];
        tri(point(0, 0, turn, -.01), point(0, 0, turn, .01), point(.66, .35));
        // Interlocking violet bells nearby, a pair of tapered silhouettes farther out.
        const tiers = detailed ? 3 : 1;
        for (let j = 0; j < tiers; j++) {
          const y = .43 + .165 * j, tip = detailed ? y + .25 : 1.01;
          const width = (stems.length === 5 ? .044 : .032) - j * .004;
          for (let side = 0; side < 2; side++) {
            const angle = a + side * Math.PI / 2 + j * .82;
            const edge = sign => point(y + (tip - y) * .39, 1.36 + j * .13 + sign * .08, angle, width * sign);
            const left = edge(-1), right = edge(1);
            tri(point(y, 1 + j * .11), left, right);
            tri(left, point(tip, j === tiers - 1 ? 2 : 1.72), right);
          }
        }
      }
    });
    const lav = lavenderMesh(spikes, true), lavLite = lavenderMesh(spikes, false);
    const outerSpikes = [];
    for (let i = 0; i < 5; i++) {
      const a = r() * 6.283, d = Math.sqrt(r()) * .17;
      outerSpikes.push([a, Math.cos(a) * d, Math.sin(a) * d, .8 + r() * .3, 0, 0, a]);
    }
    const lavFar = lavenderMesh(outerSpikes, false);
    const tuftFar = make(tri => { for (let i = 0; i < 6; i++) { const a = r() * 6.283, d = Math.sqrt(r()) * 0.17, x = Math.cos(a) * d, z = Math.sin(a) * d, t = r() * 6.283, w = 0.017, h = 0.62 + r() * 0.5, q = r(), lx = (r() - 0.5) * 0.35, lz = (r() - 0.5) * 0.35; tri([x - Math.cos(t) * w, 0, z - Math.sin(t) * w, 0, q], [x + Math.cos(t) * w, 0, z + Math.sin(t) * w, 0, q], [x + lx, h, z + lz, 1, q]); } });
    const daisy = make(tri => { blade(tri, 0, 0, 0.4, 0.008, 0.9, 0.04); blade(tri, 0.02, 0, 2, 0.02, 0.4, 0.2); for (let i = 0; i < 8; i++) { const a = i / 8 * 6.283, q = 0.26, w = 0.30, y = 0.9; tri([0, y, 0, 1, 1.05], [Math.cos(a - w) * q * 0.8, y + 0.06, Math.sin(a - w) * q * 0.8, 1, 1.5], [Math.cos(a) * q, y + 0.03, Math.sin(a) * q, 1, 1.7]); tri([0, y, 0, 1, 1.05], [Math.cos(a) * q, y + 0.03, Math.sin(a) * q, 1, 1.7], [Math.cos(a + w) * q * 0.8, y + 0.06, Math.sin(a + w) * q * 0.8, 1, 1.5]); const b = a + 0.39; tri([0, y + 0.10, 0, 1, 3], [Math.cos(a) * 0.075, y + 0.06, Math.sin(a) * 0.075, 1, 3], [Math.cos(b * 1) * 0.075, y + 0.06, Math.sin(b) * 0.075, 1, 3]); } });
    const plant = (key, color) => extend(new THREE.MeshLambertMaterial({ side: THREE.DoubleSide }), { key, uniforms: { uWho: this.uWho }, vPars: 'attribute float aT; attribute float aTone; varying float vT; varying float vTone; varying vec3 vAt;' + WIND, vMain: 'vT = aT; vTone = aTone; vec3 at = instanceMatrix[3].xyz; vAt = at; transformed += mine(instanceMatrix, blow(at, aT, ' + (key === 'lav' ? '1.3' : '1.') + '));', fPars: 'varying float vT; varying float vTone; varying vec3 vAt;', bump: up, color });
    const grassM = plant('tuft', `
      vec3 leaf = diffuseColor.rgb;
      vec3 sun = mix(leaf, vec3(1., .91, .42), .16 * vTone);
      diffuseColor.rgb = mix(leaf * vec3(.36, .51, .46), sun * vec3(1.13, 1.10, .96), vT) * (.88 + .24 * vTone);`);
    const lavM = plant('lav', `
      vec3 stem = mix(${glsl('#427246')}, ${glsl('#92bb5d')}, vT);
      float bud = clamp(vTone - 1., 0., 1.);
      vec3 petal = mix(${glsl('#553099')}, ${glsl('#9968df')}, bud);
      petal = mix(petal, ${glsl('#f4cef9')}, bud * bud * bud);
      diffuseColor.rgb = vTone < .5 ? stem : petal * diffuseColor.rgb;`);
    const daisyM = plant('daisy', `vec3 petal = diffuseColor.rgb; diffuseColor.rgb = vTone < .5 ? mix(${glsl('#3f7a30')}, ${glsl('#7fae4a')}, vT) : vTone > 2.5 ? ${glsl('#f4b52e')} : petal * mix(.72, 1.05, clamp((vTone - 1.) * 1.4, 0., 1.));`);
    this.patches = []; const lay = (geo, mat, spots, cell, far, lite = null) => { const cells = new Map(); for (const s of spots) { const k = Math.floor(s[0] / cell) + ',' + Math.floor(s[1] / cell); (cells.get(k) || cells.set(k, []).get(k)).push(s); } for (const list of cells.values()) { list.sort(() => r() - 0.5); const m = new THREE.InstancedMesh(geo, mat, list.length); list.forEach(([x, z, w, h, col], i) => { m.setMatrixAt(i, M.compose(P.set(x, groundHeight(x, z) - 0.01, z), Q.setFromAxisAngle(Y, r() * 6.283), S.set(w, h, w))); m.setColorAt(i, col); }); m.receiveShadow = true; m.computeBoundingSphere(); this.scene.add(m); this.patches.push({ m, geo, lite, all: list.length, far, at: m.boundingSphere.center.clone() }); } };
    const g1 = C('#6faa3e'), g2 = C('#a6cf56'), g3 = C('#d3d46c'), g4 = C('#4f9a4a'), tint = (x, z) => { const n = fbm(x * 0.22, z * 0.22, 3), c = g1.clone().lerp(g2, step(0.3, 0.7, n)); return c.lerp(g3, step(0.58, 0.75, noise(x * 0.35 + 9, z * 0.35)) * 0.6).lerp(g4, step(0.62, 0.8, noise(x * 0.18 + 30, z * 0.18 + 5)) * 0.6); };
    const grass = [], laven = [], flower = [], outer = [], lavOut = [];
    const E = PLAY_R + 2.4; for (let z = MIDDLE.z - E; z < MIDDLE.z + E; z += 0.235) for (let x = MIDDLE.x - E; x < MIDDLE.x + E; x += 0.235) { const X = x + (r() - 0.5) * 0.23, Z = z + (r() - 0.5) * 0.23, d = Math.hypot(X - MIDDLE.x, Z - MIDDLE.z); if (d > E || banks(X, Z) > (noise(X * 2, Z * 2) - 0.5) * 0.35 || path(X, Z) > 0.25 + r() * 0.5) continue; const l = lavender(X, Z); if (r() < l * 0.85) { if (r() < 0.55) laven.push([X, Z, 0.9 + r() * 0.35, 0.40 + r() * 0.17, C('#ffffff').multiplyScalar(0.85 + r() * 0.3)]); continue; } const h = 0.15 + r() * 0.08 + noise(X * 0.5, Z * 0.5) * 0.09; grass.push([X, Z, 0.95 + r() * 0.35, h, tint(X, Z)]); }
    for (let i = 0; i < 9000 && flower.length < 640; i++) { const a = r() * 6.283, d = Math.sqrt(r()) * E, x = MIDDLE.x + Math.cos(a) * d, z = MIDDLE.z + Math.sin(a) * d; if (banks(x, z) > -0.15 || path(x, z) > 0.2 || noise(x * 0.55 + 50, z * 0.55) < 0.56) continue; const s = 0.26 + r() * 0.12; flower.push([x, z, s, 0.26 + r() * 0.14, C(['#ffffff', '#fff6e0', '#ffe27a', '#ff9db4', '#ff8068', '#bcd0ff'][noise(x * 0.4, z * 0.4 + 70) * 7.5 % 6 | 0])]); }
    for (let i = 0; i < 9500; i++) { const a = r() * 6.283, d = PLAY_R + 2.2 + (r() ** 1.35) * 24, x = MIDDLE.x + Math.cos(a) * d, z = MIDDLE.z + Math.sin(a) * d, s = 1.5 + (d - 16) * 0.05; if (edge(x, z) < 2.2) continue; if (fbm(x * 0.13 + 3, z * 0.13 + 8, 3) > 0.6) lavOut.push([x, z, s * 1.1, 0.5 + r() * 0.2, C('#ffffff')]); else outer.push([x, z, s * 1.25, 0.30 + r() * 0.16, tint(x, z)]); }
    lay(tuft, grassM, grass, 6.9, 26, tuftLite); lay(tuftFar, grassM, outer, 21, 60); lay(lav, lavM, laven, 12, 26, lavLite); lay(lavFar, lavM, lavOut, 21, 60); lay(daisy, daisyM, flower, 17, 30);
    // the flower field: short grass and nothing else, so that hers show
    const q = seeded(77), lawn = [], wild = []; for (let z = FIELD.z - FIELD.r - 3; z < FIELD.z + FIELD.r + 3; z += 0.235) for (let x = MIDDLE.x; x < FIELD.x + FIELD.r + 3; x += 0.235) { const X = x + (q() - 0.5) * 0.23, Z = z + (q() - 0.5) * 0.23, e = edge(X, Z), big = 0.95 + q() * 0.35, h = q(); if (e > 2.4 || Math.hypot(X - MIDDLE.x, Z - MIDDLE.z) <= E || path(X, Z) > 0.4) continue; lawn.push([X, Z, big, 0.12 + h * 0.07 + 0.12 * step(-0.6, 1.4, e), tint(X, Z)]); }
    for (let i = 0; i < 2600; i++) { const a = q() * 6.283, d = FIELD.r + 2.2 + q() ** 1.35 * 20, x = FIELD.x + Math.cos(a) * d, z = FIELD.z + Math.sin(a) * d, s = 1.5 + d * 0.04; if (edge(x, z) > 2.2) wild.push([x, z, s * 1.25, 0.30 + q() * 0.16, tint(x, z)]); }
    lay(tuft, grassM, lawn, 6.9, 26, tuftLite); lay(tuftFar, grassM, wild, 21, 60); this.lush = 1;
  }

  stones() {
    const all = { pos: [], nor: [], col: [] }, rock = (x, z, s, seed, flat = 0.72, paint = null) => { const g = new THREE.IcosahedronGeometry(1, s > 0.2 ? 4 : paint ? 2 : 1), p = g.attributes.position, col = [], c = new THREE.Color(); for (let i = 0; i < p.count; i++) { const X = p.getX(i), Yy = p.getY(i), Z = p.getZ(i), k = 0.86 + (fbm(X * 1.3 + seed, Yy * 1.3 + Z * 1.1 + seed, 3) - 0.4) * 0.75; p.setXYZ(i, X * k * s, Math.max(-0.3, Yy) * k * s * flat, Z * k * s); } const f = this.weld(g); const n = f.attributes.normal, q = f.attributes.position; for (let i = 0; i < q.count; i++) { const moss = step(0.55, 0.85, n.getY(i) + (fbm(q.getX(i) * 5 + seed, q.getZ(i) * 5, 2) - 0.5) * 0.7); c.set('#a7a39b').lerp(C('#7d7f86'), fbm(q.getX(i) * 3, q.getY(i) * 6 + seed, 2) * 0.8).lerp(C('#87a951'), moss * 0.85); if (paint) c.copy(paint).multiplyScalar(0.86 + 0.28 * n.getY(i)); col.push(c.r, c.g, c.b); } f.setAttribute('color', new THREE.Float32BufferAttribute(col, 3)); f.rotateY(seed); f.translate(x, 0.02, z); const o = f.toNonIndexed(); all.pos.push(...o.attributes.position.array); all.nor.push(...o.attributes.normal.array); all.col.push(...o.attributes.color.array); };
    ROCKS.forEach((r, i) => { rock(r.x, r.z, r.r * 1.25, i * 3.1 + 1, r.h / r.r * 0.72); rock(r.x + r.r * 1.15, r.z + r.r * 0.5, r.r * 0.5, i * 2.3 + 5); }); const q = seeded(91); for (let i = 0; i < 34; i++) { const a = q() * 6.283, x = SAND.x + Math.cos(a) * 5.3, z = SAND.z + Math.sin(a) * 5.3, k = SAND.inside(x, z); if (k < -0.2 && k > -1.5) rock(x, z, 0.05 + q() * 0.10, i); }
    // round the rainbow pool: painted pebbles, like sweets
    for (let i = 0; i < 46; i++) { const a = i / 46 * 6.283 + q() * 0.08, rr = RAINBOW.r + 0.52 + q() * 0.5, x = RAINBOW.x + Math.cos(a) * rr, z = RAINBOW.z + Math.sin(a) * rr, k = RAINBOW.inside(x, z); if (k < -0.25 && k > -1.3) rock(x, z, 0.10 + q() * 0.09, i + 3, 0.7, C(HUES[RAINBOW.layers[i % 5]]).lerp(C('#ffffff'), 0.18)); }
    { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(all.pos, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(all.nor, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(all.col, 3)); const m = new THREE.Mesh(g, new THREE.MeshLambertMaterial({ vertexColors: true })); m.castShadow = m.receiveShadow = true; this.scene.add(m); }
    // straw beehives on stools
    const pts = [];
    for (let i = 0; i <= 28; i++) {
      const t = i / 28, w = Math.sqrt(Math.max(0, 1 - Math.max(0, t * 1.02 - .02) ** 2.6));
      pts.push(new THREE.Vector2(Math.max(.001, .5 * w * (1 + .055 * Math.abs(Math.sin(t * Math.PI * 7)))), t * .86));
    }
    const straw = extend(new THREE.MeshLambertMaterial(), {
      key: 'straw', vPars: 'varying vec3 vP;', vMain: 'vP = position;', fPars: 'varying vec3 vP;',
      color: `
        float u = atan(vP.x, vP.z) * .15915494;
        float row = vP.y * (7. / .86);
        float straw = texture2D(uNoise, vec2(u * 10., row * .16)).g;
        float ridge = abs(fract(row + .055 * (straw - .5)) - .5);
        float stitch = abs(fract(u * 12. + .024 * sin(row * 6.28)) - .5);
        vec3 coil = mix(${glsl('#ad601e')}, ${glsl('#ffca57')}, 1. - smoothstep(.21,.51,ridge));
        coil *= .78 + .41 * straw;
        coil = mix(coil, ${glsl('#784522')}, smoothstep(.407,.46,stitch));
        coil = mix(coil, ${glsl('#edb965')}, smoothstep(.446,.49,stitch));
        float lip = length(vP.xy - vec2(0.,.20));
        if (vP.z > .4) coil = mix(${glsl('#814319')}, coil, smoothstep(.106,.142,lip));
        diffuseColor.rgb = coil * (.73 + .29 * smoothstep(0.,.45,vP.y));`
    });
    const wood = new THREE.MeshLambertMaterial({ color: '#99582f' });
    const batch = (geo, mat, count = 1) => {
      const m = new THREE.InstancedMesh(geo, mat, COMBS.length * count);
      m.castShadow = m.receiveShadow = true;
      this.scene.add(m);
      return m;
    };
    const baskets = batch(new THREE.LatheGeometry(pts, 28), straw);
    const tops = batch(new THREE.CylinderGeometry(.56,.56,.07,20), wood);
    const legs = batch(new THREE.CylinderGeometry(.045,.055,.4,7), wood, 4);
    const doors = batch(new THREE.CircleGeometry(.095,16), new THREE.MeshBasicMaterial({ color: '#3a2412' }));
    for (const [i, c] of COMBS.entries()) {
      const s = c.s * (i ? .95 : 1.25);
      const base = new THREE.Matrix4().makeRotationY(.9 + i * .35).scale(new THREE.Vector3(s,s,s)).setPosition(c.x,0,c.z);
      const at = (x,y,z) => base.clone().multiply(new THREE.Matrix4().makeTranslation(x,y,z));
      baskets.setMatrixAt(i, at(0,.42,0));
      tops.setMatrixAt(i, at(0,.39,0));
      doors.setMatrixAt(i, at(0,.62,.532));
      for (let k = 0; k < 4; k++) legs.setMatrixAt(i*4+k, at(Math.cos(k*1.571+.78)*.4,.19,Math.sin(k*1.571+.78)*.4));
    }
  }
  weld(g) { const p = g.attributes.position, seen = new Map(), pos = [], idx = []; for (let i = 0; i < p.count; i++) { const k = [p.getX(i), p.getY(i), p.getZ(i)].map(v => Math.round(v * 1e4)).join(); if (!seen.has(k)) { seen.set(k, pos.length / 3); pos.push(p.getX(i), p.getY(i), p.getZ(i)); } idx.push(seen.get(k)); } const o = new THREE.BufferGeometry(); o.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); o.setIndex(idx); o.computeVertexNormals(); return o; }

  bees() { this.beeShape = new THREE.SphereGeometry(0.62, 12, 9); super.bees(); }

  // ---- the girl ----
  // By day she keeps a little light of her own. In the cave she is lit by what glows round her, and the sand and honey on her glow themselves.
  get herLight() { if (!this.outfit) { const t = this.outfit = new THREE.CanvasTexture(drawOutfit()); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; } return this.her ||= { uOutfit: { value: this.outfit }, uFaceA: { value: new THREE.Vector4(1, 0, 0, 0) }, uFaceB: { value: new THREE.Vector4(0, 0, 0.55, 1) }, uFaceC: { value: new THREE.Vector4(0.05, 0.022, 0, 0) }, uCaveC: { value: new THREE.Color() }, uCaveD: { value: new THREE.Vector3(0, 1, 0) } }; }
  get glow() { return `float rim = pow(1. - clamp(dot(normal, normalize(vViewPosition)), 0., 1.), 3.);
        // a band of light that lies across the strands, as on real hair
        if (gHair > .5) { vec3 N = normalize(normal), up = normalize((viewMatrix * vec4(0., 1., 0., 0.)).xyz), T = normalize(up - N * dot(N, up) + N * (gLine - .5) * .42), L = uBelow < .5 ? normalize((viewMatrix * vec4(-.55, .62, .5, 0.)).xyz) : uCaveD, Hv = normalize(L + normalize(vViewPosition)); float th = dot(T, Hv), k = sqrt(max(0., 1. - th * th)), lit = smoothstep(-.35, .35, dot(N, L)); outgoingLight += (pow(k, 90.) * vec3(1., .86, .66) * .34 + pow(k, 18.) * ${glsl('#c9763a')} * .16) * lit * (1. - gCov) * (uBelow < .5 ? vec3(1.) : uCaveC * 1.3); }
        if (uBelow < .5) outgoingLight += diffuseColor.rgb * (vec3(.17, .17, .19) + vec3(1., .93, .8) * rim * .55);
        else { float w = dot(normal, uCaveD) * .5 + .5; outgoingLight = outgoingLight * .55 + diffuseColor.rgb * uCaveC * (.30 + 1.15 * w * w) + (uCaveC * .6 + vec3(.10, .22, .34)) * rim * .8;
          vec3 own = mix(vec3(.62, .40, .16) * .55, pow(ti.rgb, vec3(2.2)) * .95, ti.a); outgoingLight += own * gCov * (1. - gHon) * (.42 + .75 * smoothstep(.55, .95, gG2.b)) + vec3(1., .52, .07) * gHon * (.30 + .25 * smoothstep(.2, 1.2, gH)); }
        `; }
  get matte() { return 'gMatte'; }
  get weave() { return ' + gFab * (1. - gCov) * (1. - gHon * .7)'; }
  // What each part is made of (aHair: 1 hair, 2 head, 3 tunic, 4 sleeve, 5 cuff and hand, 6 thigh, 7 shin, 8 shoe, 9 pigtail; + .5 on the right leg).
  // The hair is a shell; in front, below the line of her fringe, it is left out. Knit, denim, strands and her whole face are worked out here,
  // so they are sharp however close the camera comes, and the face can change smoothly.
  get cut() { return ['attribute float aHair; varying vec4 vLock;', 'vLock = vec4(position, aHair);', `varying vec4 vLock; uniform vec3 uCaveC; uniform vec3 uCaveD; uniform sampler2D uOutfit; uniform vec4 uFaceA; uniform vec4 uFaceB; uniform vec4 uFaceC; float gFab; float gMatte; float gHair; float gLine;
      // uFaceA: lid (0 shut, 1 open), how merry a shut eye looks, gaze x, y. uFaceB: brows up, brows tilted, blush, size of the eyes. uFaceC: mouth width, curve, open, teeth.
      vec3 herFace(vec2 p, vec3 c, float px, out float eye) {
        float ax = abs(p.x), s = p.x < 0. ? -1. : 1.; vec3 dark = ${glsl('#3a2222')}, brown = ${glsl('#7e4a2c')}, white = vec3(1.);
        c = mix(c, ${glsl('#f58f80')}, smoothstep(.090, .015, length(vec2((ax - .225) * .85, p.y + .135))) * uFaceB.z); c = mix(c, ${glsl('#e59a76')}, smoothstep(.017, .004, length((p - vec2(0., -.092)) * vec2(1., 1.5))) * .5);
        vec2 R = vec2(.052, .078) * uFaceB.w, e0 = vec2(ax - .14, p.y + .035), e = vec2(p.x - s * .14 - uFaceA.z * .015, e0.y - uFaceA.w * .011), n = e / R; float aa = px / R.y, lid = uFaceA.x;
        float curve = mix(mix(-.40, .52, uFaceA.y), 1.05, clamp(lid, 0., 1.05)), nx = e0.x / (R.x * 1.24), yl = curve * sqrt(max(0., 1. - nx * nx)), low = -1.1 + max(0., uFaceA.y - .2) * lid * .7;
        eye = smoothstep(1. + aa, 1. - aa, length(n)) * smoothstep(-aa, aa, yl - e0.y / R.y) * smoothstep(-aa, aa, e0.y / R.y - low) * smoothstep(.06, .22, lid);
        vec3 ic = mix(dark, brown, smoothstep(.15, -.95, n.y)); ic = mix(ic, ${glsl('#c98a52')}, smoothstep(.62, .1, length((n - vec2(0., -.78)) * vec2(.8, 1.)))  * .75); ic = mix(ic, dark, smoothstep(.40, .30, length(n - vec2(0., .02))) * .8);
        vec2 hl = vec2(p.x - s * .14 - uFaceA.z * .006, e0.y - uFaceA.w * .005); float big = .019 * mix(1., 1.22, smoothstep(1.02, 1.15, uFaceB.w)); ic = mix(ic, white, smoothstep(big + px, big - px, length(hl - vec2(-.018, .031)))); ic = mix(ic, white, smoothstep(.0095 + px, .0095 - px, length(hl - vec2(.018, -.033))) * .85);
        c = mix(c, ic, eye);
        // lashes along the lid, with a flick at the outer end; brows
        float ink = 0.; float lash = abs(e0.y / R.y - yl) * R.y / sqrt(1. + pow(curve * nx * 1.2, 2.) * 3.), th = .0088 * (1.12 - .55 * nx * nx); { float k = smoothstep(th + px, th - px, lash) * step(abs(nx), 1.); c = mix(c, dark, k); ink = max(ink, k); }
        vec2 f0 = vec2(R.x * 1.10, R.y * (curve * .40)), fd = normalize(vec2(1., .55 * sign(curve + .3))), fp = e0 - f0; float ft = clamp(dot(fp, fd), 0., .024); c = mix(c, dark, smoothstep(.0055 + px, .0055 - px, length(fp - fd * ft) + ft * .16));
        float bx = ax - .148, by = .066 + uFaceB.x - uFaceB.y * bx * 1.0 - 4.6 * bx * bx, bw = .0085 * (1. - .42 * abs(bx) / .05); c = mix(c, ${glsl('#5b3422')}, smoothstep(bw + px, bw - px, abs(p.y - by)) * smoothstep(.052, .046, abs(bx)) * .85);
        // mouth: two lines that part
        float mx = p.x / uFaceC.x, my = -.158 - uFaceC.z * .18 + uFaceC.y * mx * mx, half_ = uFaceC.z * .5 * sqrt(max(0., 1. - mx * mx)), d = max(my - half_ * 1.35 - p.y, p.y - my - half_ * .65), in_ = smoothstep(px, -px, d) * step(.004, uFaceC.z);
        vec3 deep = mix(${glsl('#a8323c')}, ${glsl('#f58a8a')}, smoothstep(my - half_ * .35, my - half_ * 1.0, p.y)); deep = mix(deep, mix(white, vec3(.72, .60, .60), smoothstep(.0035, .0, abs(fract(p.x * 55. + .5) - .5) / 55.)), uFaceC.w); float ml = .0068 * (1. - .30 * mx * mx);
        float ends = smoothstep(1. + px / uFaceC.x, 1. - px / uFaceC.x, abs(mx)); c = mix(c, deep, in_ * ends); { float k = smoothstep(ml + px, ml - px, abs(d)) * ends; c = mix(c, ${glsl('#a03038')}, k); ink = max(ink, max(k, in_ * ends)); } eye = max(eye, ink); return c;      // eyes, lashes and mouth: the sand leaves them free
      }`, `
        { float kd = floor(vLock.w + .01), rt = step(.25, fract(vLock.w)), an = atan(vLock.x, vLock.z), det = smoothstep(8.5, 3., length(vViewPosition)), px = max(length(fwidth(vLock.xy)) * .7, .0006); gFab = 0.; gMatte = .78; gHair = 0.; gLine = 0.;
        if (kd == 1. && vLock.z > .02) { float ax = abs(vLock.x), x = vLock.x, line = .015 + .042 * cos(x * 13. + .9) + .020 * abs(sin(x * 27. + .6)) - smoothstep(.185, .285, ax) * .36; if (vLock.y < line) discard; diffuseColor.rgb *= mix(.62, 1., smoothstep(0., .035, vLock.y - line)); }
        // strands: long streaks from the crown (or the tie) down, some lighter, some darker
        if (kd == 1. || kd == 9.) { float a = abs(an) * (kd == 1. ? 1. : .45), v = vLock.y, tie = kd == 9. ? smoothstep(.178, .188, v) : 0.; float st = texture2D(uNoise, vec2(a * .95 + v * .10, v * .13 + kd)).r, st2 = texture2D(uNoise, vec2(a * 3.8 + v * .22, v * .20 + .3)).g, st3 = texture2D(uNoise, vec2(a * 6.5, v * .16 + .7)).b; float lock = smoothstep(.36, .64, st * .55 + st2 * .45);
          vec3 h = mix(${glsl('#4d2a1a')}, ${glsl('#8a5030')}, lock); h = mix(h, ${glsl('#b9773f')}, smoothstep(.56, .78, st2 * .7 + st3 * .3) * .38); h *= .95 + .10 * st3 * det; if (kd == 1.) h *= mix(.72, 1., smoothstep(-.42, -.18, v)); else h *= mix(.75, 1.05, smoothstep(-.27, .05, v)); diffuseColor.rgb = mix(h * diffuseColor.a, diffuseColor.rgb, tie); gFab = 0.; gMatte = mix(.60, .30, tie); gHair = 1. - tie; gLine = st * .4 + st2 * .6; }
        diffuseColor.a = 1.;
        if (kd == 2. && vLock.z > .05) { float eye; diffuseColor.rgb = herFace(vLock.xy, diffuseColor.rgb, px, eye); if (eye > .5) diffuseColor.a = 0.; gMatte = mix(.72, .30, eye); }
        // knitting: columns of small Vs
        if (kd == 3. || kd == 4. || (kd == 5. && vLock.y > .012)) { float K = kd == 3. ? 52. : 20., col = an / 6.28318 * K, fx = abs(fract(col) - .5) * 2., row = fract(vLock.y * 74. + fx * .55), up = smoothstep(0., .30, row) * smoothstep(1., .62, row) * smoothstep(1., .72, fx); gFab = up * .0060 * det; diffuseColor.rgb *= mix(1., .86 + .20 * up, det); gMatte = .92; }
        // denim: a fine speckle, and a seam down each side
        if (kd == 6. || (kd == 7. && vLock.y > -.046)) { float tw = texture2D(uNoise, vec2(an * .5 + vLock.y * 3.1, vLock.y * 3.1 - an * .5) * 1.9).g, wear = texture2D(uNoise, vLock.xy * 2.3 + rt).r, sd = abs(abs(an) - 1.5708) * .09; diffuseColor.rgb *= mix(1., .80 + .40 * tw, det) * (.90 + .22 * wear); diffuseColor.rgb = mix(diffuseColor.rgb, ${glsl('#aab0ee')}, smoothstep(.0035, .0015, abs(sd - .006)) * step(.5, fract(vLock.y * 46.)) * det * .8); gFab = tw * .003 * det + smoothstep(.006, .0, sd) * .004; gMatte = .88; }
        if (kd == 8.) gMatte = vLock.y < -.030 ? .75 : .34;
        // what is sewn on
        vec2 duv = vec2(-1.); float m = 1.; if (kd == 3.) { duv = vec2(clamp((vLock.z < 0. ? -vLock.x : vLock.x) / .64 + .5, .004, .996) * .5 + (vLock.z < 0. ? .5 : 0.), .5 + clamp(vLock.y / .64 + .5, .004, .996) * .5); m = smoothstep(.02, .07, abs(vLock.z)); }
        else if (kd == 6. || kd == 7.) { duv = vec2((clamp(vLock.x / .24 + .5, .02, .98) + rt) * .25, clamp(vLock.y / .34 + .5, .02, .98) * .25 + (kd == 6. ? .25 : 0.)); m = kd == 6. ? smoothstep(.0, .04, vLock.z) : 1.; }
        else if (kd == 8.) { duv = vec2(.5 + clamp(vLock.x / .26 + .5, .01, .99) * .5, clamp(vLock.z / .40 + .5, .01, .99) * .5); m = smoothstep(-.014, .002, vLock.y); }
        if (duv.x >= 0.) { vec4 art = textureLod(uOutfit, duv, clamp(log2(px * ${(OUTFIT / 1.28).toFixed(1)}), 0., 6.)); art.a *= m; diffuseColor.rgb = mix(diffuseColor.rgb, art.rgb, art.a); gFab = mix(gFab, .004 + dot(art.rgb, vec3(.33)) * .003, art.a); } }`]; }
  girl() { super.girl(); this.parts[PART.hair].castShadow = false; }      // (its shadow would not have the opening, and would fall on her face)

  // Her picture is painted from the shape: every dot knows where on her it is, so a stripe is simply "between these two heights".
  skin() {
    const S = this.fine = 8, W = ATLAS.w * S, H = ATLAS.h * S, px = this.skinPx = new Uint8Array(W * H * 4), K = { skin: '#fbd3b0', shirt: '#2fa79c', deep: '#1f8a86', cream: '#fff1da', pants: '#5a62b8', hem: '#7d86d6', shoe: '#e9695f', sole: '#fff1da', tie: '#f0626f', white: '#ffffff' }; for (const k in K) { const v = parseInt(K[k].slice(1), 16); K[k] = [v >> 16, v >> 8 & 255, v & 255]; }
    const mix = (a, b, t) => t <= 0 ? a : t >= 1 ? b : [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t], e = 0.004, over = (v, at) => step(at - e, at + e, v);
    const coat = {
      torso: p => { const h = p[1] + 0.3; let c = mix(K.deep, K.shirt, step(0, 0.32, h)); c = mix(c, K.cream, over(h, 0.066) - over(h, 0.104)); return mix(c, K.cream, over(h, 0.545)); },
      head: p => mix(K.skin, [255, 226, 200], step(-0.2, 0.25, p[1]) * 0.25), arm: p => mix(K.deep, K.shirt, step(0.16, 0.02, p[1])), for: p => { const y = p[1]; let c = mix(K.skin, K.cream, over(y, 0.004)); c = mix(c, K.shirt, over(y, 0.036)); return y < -0.02 ? mix(c, [246, 178, 148], step(-0.09, -0.14, y) * 0.35) : c; },
      leg: p => mix([74, 82, 160], K.pants, step(0.15, 0.03, p[1])), shi: p => { const y = p[1]; let c = mix(K.cream, K.hem, over(y, -0.046)); return mix(c, K.pants, over(y, -0.014)); },
      foo: p => { const y = p[1]; let c = mix(K.sole, K.shoe, over(y, -0.034)); c = mix(c, [196, 80, 74], over(y, -0.040) - over(y, -0.032)); return p[2] < 0.02 ? mix(c, K.cream, over(y, 0.050)) : c; },
      hai: () => K.white, tai: p => p[1] > 0.183 ? K.tie : K.white };
    // the shape is worked out on the dots of the coat and read off in between, which is a great deal quicker than for every pixel
    for (const t of ATLAS.tiles) { const p = PARTS[t.pi], f = FACES[t.fi], fn = coat[p.name] || coat[p.name.slice(0, 3)], G = []; for (let j = 0; j < t.nv; j++) for (let i = 0; i < t.nu; i++) G.push(skinAt(p, f, i / (t.nu - 1), j / (t.nv - 1)));
      for (let j = 0; j < t.nv * S; j++) for (let i = 0; i < t.nu * S; i++) { const a = clamp((i - S / 2 + 0.5) / S, 0, t.nu - 1), b = clamp((j - S / 2 + 0.5) / S, 0, t.nv - 1), i0 = Math.min(t.nu - 2, Math.floor(a)), j0 = Math.min(t.nv - 2, Math.floor(b)), u = a - i0, v = b - j0, k0 = j0 * t.nu + i0, q = [0, 1, 2].map(c => (G[k0][c] * (1 - u) + G[k0 + 1][c] * u) * (1 - v) + (G[k0 + t.nu][c] * (1 - u) + G[k0 + t.nu + 1][c] * u) * v), c = fn(q), k = ((t.y * S + j) * W + t.x * S + i) * 4; px[k] = c[0]; px[k + 1] = c[1]; px[k + 2] = c[2]; px[k + 3] = 255; } }
    const map = this.skinTex = new THREE.DataTexture(px, W, H); map.colorSpace = THREE.SRGBColorSpace; map.magFilter = map.minFilter = THREE.LinearFilter; map.needsUpdate = true; return map;
  }
  // ---- her face ----
  // each mood: lid, merry, brows up, brows tilted (+: worried), blush, size of the eyes, mouth width, curve, open, teeth
  static FACES = {
    calm: [1, 0, 0, 0, 0.55, 1, 0.046, 0.017, 0, 0], happy: [1, 0.35, 0.004, 0, 0.70, 1, 0.060, 0.026, 0.050, 0], joy: [0, 1, 0.012, 0.05, 0.85, 1, 0.066, 0.030, 0.062, 0], wow: [1.05, 0, 0.022, 0.08, 0.65, 1.16, 0.046, 0.010, 0.085, 0],
    oh: [1.05, 0, 0.020, 0.30, 0.5, 1.12, 0.032, -0.004, 0.072, 0], worry: [0.96, 0, 0.012, 0.36, 0.5, 1.03, 0.036, -0.012, 0.012, 0], strain: [0, 0.75, -0.012, -0.42, 0.95, 1, 0.050, -0.006, 0.040, 1], squint: [0, 0.9, -0.006, -0.12, 0.6, 1, 0.030, -0.004, 0, 0],
    yawn: [0, 0, 0.016, 0.22, 0.6, 1, 0.044, 0.0, 0.125, 0], sleepy: [0.46, 0, 0.006, 0.12, 0.6, 1, 0.034, 0.006, 0, 0], shut: [0, 0, 0, 0, 0.55, 1, 0.034, 0.004, 0, 0] };
  faceNow(dt) {
    const s = this.sim, P = s.pose, want = Painted.FACES[s.mood === 'calm' || s.mood === 'happy' ? P.face || s.mood : s.mood === 'shut' ? 'shut' : P.face === 'squint' ? 'squint' : s.mood] || Painted.FACES.calm, f = this.faceV ||= [...want], k = 1 - Math.exp(-13 * dt);
    for (let i = 0; i < 10; i++) f[i] += (want[i] - f[i]) * k; this.blink -= dt; if (this.blink < -0.16) this.blink = Math.random() < 0.18 ? 0.10 : 1.6 + Math.random() * 3.6;      // now and then twice in a row
    const shut = this.blink < 0 ? Math.sin(Math.min(1, -this.blink / 0.16) * Math.PI) ** 0.7 : 0, U = this.her, wob = s.mood === 'strain' ? Math.sin(s.time * 40) * 0.003 : 0; U.uFaceA.value.set(f[0] * (1 - shut), f[1] * (1 - 0.8 * shut * f[0]), P.eyes[0], P.eyes[1]); U.uFaceB.value.set(f[2] - shut * 0.004, f[3], f[4], f[5]); U.uFaceC.value.set(f[6] + wob, f[7], Math.max(0, f[8] - 0.002), f[9]);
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
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setAttribute('aCoat', new THREE.Float32BufferAttribute(cu, 2)); g.setAttribute('aHair', new THREE.Float32BufferAttribute(new Float32Array(pos.length / 3).fill({ hair: 1, head: 2, torso: 3, armL: 4, armR: 4, foreL: 5, foreR: 5, legL: 6, legR: 6.5, shinL: 7, shinR: 7.5, footL: 8, footR: 8.5, tail: 9, tailR: 9 }[p.name]), 1)); g.setIndex(idx); return g;
  }

  lighten() { if (this.cave.on) { const on = this.cave.uMirror.value; this.cave.uMirror.value = 0; return !!on; } if (this.lush < 0.5) return false; this.lush *= 0.72; return true; }

  draw(dt, cam) {
    if (this.cave.on) { this.camera.position.copy(cam.pos); this.camera.lookAt(cam.at); this.camera.updateMatrixWorld(); for (const m of this.parts) m.visible = true; this.cave.draw(dt); return super.draw(dt, cam); }
    this.cave.setCrown(this.sim.time);
    const p = this.sim.p, t = this.sim.time; this.uWho.value.set(p.x, p.y, p.z);
    this.flowers.draw();
    for (const q of this.patches) {
      const d = Math.hypot(q.at.x - cam.pos.x, q.at.z - cam.pos.z);
      q.m.count = Math.ceil(q.all * this.lush * clamp(1.25 - d / q.far, 0.3, 1));
      if (q.lite) {
        // Use the nearest edge of the patch. A one-metre deadband prevents
        // the geometry flipping back and forth as the camera follows a step.
        const edge = d - q.m.boundingSphere.radius;
        if (edge > 6.5) q.m.geometry = q.lite;
        else if (edge < 5.5) q.m.geometry = q.geo;
      }
    }
    for (const b of this.balloons) { const { y, x, n } = b.userData; b.position.y = y + Math.sin(t * 0.25 + n * 2) * 0.7; b.position.x = x + Math.sin(t * 0.03 + n) * 5; b.rotation.y = t * 0.03 + n; }
    const hidden = this.sim.cannon && this.sim.cannon.phase === 'up'; for (const m of this.parts) m.visible = !hidden;
    if (this.sim.cannon && /aim|fuse/.test(this.sim.cannon.phase)) for (const n of ['leg', 'shin', 'foot']) for (const k of 'LR') this.parts[PART[n + k]].visible = false;      // they are inside the chimney, which is narrower than she is
    if (this.sim.goo.rainbow.busy > -0.5) this.rainbowMesh.userData.follow();
    this.steam.draw(dt); super.draw(dt, cam);
  }
}
