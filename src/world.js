// The shape of the place: where the pools are, how high the ground is, what she bumps into.
// No drawing here, so the automatic play-test can use it in Node.
import { PAINTED } from './config.js';

const smooth = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
// A roundish pool. inside(x, z): how far inside the edge a point is -- positive inside, 0 on the edge, negative outside.
const blob = (x, z, r, waves) => ({ x, z, r, inside(px, pz) { const dx = px - x, dz = pz - z, a = Math.atan2(dz, dx); let q = r - Math.hypot(dx, dz); for (const [n, size, turn] of waves) q += size * Math.sin(n * a + turn); return q; } });

// The colours sand comes in, by number. 0 is sand as it is.
export const HUES = [null, '#9a6be0', '#f87fb2', '#fb9640', '#f9d53f', '#3fc3d8'], [PLAIN, PURPLE, PINK, ORANGE, YELLOW, BLUE] = [0, 1, 2, 3, 4, 5];

// The pools she can get stuck in. level: the resting surface; sag: how much lower it is in the middle; grain: it is sand.
export const HONEY = Object.assign(blob(0, 0, 4.3, [[3, 0.32, 1], [5, 0.16, 0.4]]), { kind: 'honey', depth: 3.2, y: -0.12, sag: 0 });
export const SAND = Object.assign(blob(10.9, 0.4, 4.4, [[2, 0.3, 0.6], [5, 0.15, 2.1]]), { kind: 'sand', grain: true, depth: 3.4, y: -0.1, sag: 0.16 });
// One half of the quicksand is purple. The two halves wind into each other like a slow whirl; > 0 is the purple side.
SAND.side = (x, z) => { const dx = x - SAND.x, dz = z - SAND.z; return Math.sin(Math.atan2(dz, dx) - 2.0 - Math.hypot(dx, dz) * 0.42) * Math.min(1, Math.hypot(dx, dz) / 0.5); };
SAND.hue = (x, z) => SAND.side(x, z) > 0 ? PURPLE : PLAIN;
// The rainbow pool (painted look only) is coloured in layers, like sand in a bottle: how deep a part of her has been decides its colour. floors: where each layer ends (m).
export const RAINBOW = PAINTED ? Object.assign(blob(14.9, -9.7, 3.7, [[3, 0.2, 2.2], [4, 0.13, 0.7]]), { kind: 'rainbow', grain: true, depth: 3.2, y: -0.1, sag: 0.12, layers: [PINK, ORANGE, YELLOW, BLUE, PURPLE], floors: [0.42, 0.80, 1.17, 1.54] }) : null;
export const PITS = RAINBOW ? [HONEY, SAND, RAINBOW] : [HONEY, SAND];
for (const p of PITS) p.level = (x, z) => p.sag ? p.y - p.sag * smooth(0.2, 3.4, p.inside(x, z)) : p.y;
export const POOL = Object.assign(blob(5.4, -8.7, 3.9, [[2, 0.26, 2], [5, 0.14, 1.7]]), { depth: 2.5, y: -0.14 });

export const MIDDLE = { x: 5.4, z: -2.4 };
export const PLAY_R = PAINTED ? 16.4 : 14.6;   // she can walk this far from the middle
export const SPAWN = { x: 5.4, z: 7.0, yaw: Math.PI };

export const pitAt = (x, z) => { for (const p of PITS) if (p.inside(x, z) > 0) return p; return null; };
// how far inside the nearest sand pool (they share their banks and everything that goes with sand)
export const sandInside = (x, z) => RAINBOW ? Math.max(SAND.inside(x, z), RAINBOW.inside(x, z)) : SAND.inside(x, z);
export const poolInside = POOL.inside;

// Rolling country all round, open towards the far end (-z), where the view is. Only the painted look uses it.
function country(x, z) {
  const dx = x - MIDDLE.x, dz = z - MIDDLE.z, d = Math.hypot(dx, dz), t = d - PLAY_R - 0.4; if (t <= 0) return 0;
  const open = smooth(0.35, 0.9, -dz / d), n = 0.5 + 0.5 * Math.sin(x * 0.13 + 1.7 * Math.sin(z * 0.09)) * Math.cos(z * 0.11 - 0.6), m = 0.5 + 0.5 * Math.sin(x * 0.045 + 2) * Math.cos(z * 0.05 + 1);
  return smooth(0, 9, t) * (0.35 + n * 1.5) * (1 - open * 0.85) + smooth(6, 34, t) * (2 + 6 * m) * (1 - open) - open * smooth(4, 30, t) * 3.4;
}
// Blocky hills all round the edge of the play area.
function hills(x, z) {
  const d = Math.hypot(x - MIDDLE.x, z - MIDDLE.z);
  if (d < PLAY_R + 0.4) return 0;
  const cx = Math.floor(x / 1.5), cz = Math.floor(z / 1.5);
  const n = Math.sin(cx * 1.7 + cz * 0.9) * 0.5 + Math.sin(cx * 0.6 - cz * 1.3 + 2) * 0.5;
  const dc = Math.hypot((cx + 0.5) * 1.5 - MIDDLE.x, (cz + 0.5) * 1.5 - MIDDLE.z);
  const step = Math.floor(Math.max(0, (dc - PLAY_R) * 0.42 + n * 0.9 + 0.5));
  return Math.min(6, step) * 0.75;
}

export function groundHeight(x, z) {
  const pit = pitAt(x, z);
  if (pit) return -pit.depth * smooth(0, 0.55, pit.inside(x, z));
  const w = poolInside(x, z);
  if (w > 0) return -POOL.depth * smooth(0, 3.0, w);
  return PAINTED ? country(x, z) : hills(x, z);
}

// The steam house (painted look only): a building with a cannon in its front chimney. Points in its own space are in the model's units.
export const HOUSE = PAINTED ? (() => {
  const x = -4.4, z = -10.6, turn = 0.42, s = 4.1, floor = 0.954, c = Math.cos(turn), n = Math.sin(turn), at = (X, Y, Z) => ({ x: x + (X * c + Z * n) * s, y: (Y + floor) * s - 0.04, z: z + (Z * c - X * n) * s });
  return { x, z, turn, s, floor, at, mouth: at(-0.614, 0.70, -0.225), hatch: { ...at(-0.30, 0, 0.90), y: 0, r: 0.62 }, chimneys: [[-0.614, 0.726, -0.225, 0.11], [-0.313, 0.841, -0.051, 0.11], [-0.432, 0.951, -0.333, 0.12], [-0.216, 0.46, -0.141, 0.07]],
    walls: [[-0.42, 0.14, 0.42], [0.30, 0.19, 0.43], [0.24, -0.24, 0.36], [-0.36, -0.14, 0.42], [0.56, 0.25, 0.26]].map(([X, Z, r]) => ({ ...at(X, 0, Z), r: r * s, h: 7 })) };
})() : null;

// What the cannon can be pointed at, from left to right as she sees it from up there
export const AIMS = HOUSE ? [...PITS, POOL].sort((a, b) => Math.atan2(b.x - HOUSE.mouth.x, b.z - HOUSE.mouth.z) - Math.atan2(a.x - HOUSE.mouth.x, a.z - HOUSE.mouth.z)) : [];

// The glowing cave under the pools (painted look only). It is a place of its own, with its own middle at 0, 0.
export const CAVE = PAINTED ? (() => {
  const wall = a => 12.6 + 0.9 * Math.sin(2 * a + 0.6) + 0.55 * Math.sin(5 * a + 2) + 0.35 * Math.sin(9 * a), inside = (x, z) => wall(Math.atan2(z, x)) - Math.hypot(x, z);
  const shore = a => 5.1 + 0.45 * Math.sin(3 * a + 1) + 0.22 * Math.sin(5 * a + 0.4), lake = { y: -0.07, r: 5.7, inside: (x, z) => shore(Math.atan2(z, x)) - Math.hypot(x, z) };
  const ceiling = (x, z) => { const q = Math.min(1, Math.hypot(x, z) / wall(Math.atan2(z, x))); return 10.8 * Math.pow(1 - q ** 4, 0.6); };
  // where each pool comes through the roof, and the heap of it underneath
  const holes = { honey: { x: -6.5, z: 4.1 }, sand: { x: 6.8, z: 3.7 }, rainbow: { x: 0.9, z: -7.7 } };
  // springy mushrooms: h how high the cap is, up how hard it throws her
  const caps = [{ x: -5.5, z: -6.2, r: 0.95, h: 0.7, up: 9.6 }, { x: 6.5, z: -4.5, r: 0.92, h: 0.7, up: 9.4 }, { x: 8.5, z: -5.9, r: 1.25, h: 1.9, up: 10.2 }];
  const stars = [{ x: 0.4, y: 1.0, z: 8.4 }, { x: -9.5, y: 1.0, z: -1.7 }, { x: -5.5, y: 3.7, z: -6.2 }, { x: 3.3, y: 0.95, z: 2.5 }, { x: 8.5, y: 5.0, z: -5.9 }];
  const crystals = [[-10.9, -3.6, 1.25], [-11.0, 0.5, 1.1], [-8.9, 8.3, 1.2], [-3.4, 10.9, 0.95], [3.9, 10.8, 1.2], [10.9, 5.6, 1.1], [11.4, -1.2, 1.35], [5.2, -10.2, 1.1], [-2.6, -10.9, 1.3], [-8.0, -9.0, 1.0]].map(([x, z, s]) => ({ x, z, s, r: 0.62 * s, h: 2 }));
  const shrooms = [[-10.4, 4.0, 3.6], [-6.2, 9.8, 4.4], [7.3, 9.0, 4.0], [11.0, 2.2, 3.2], [10.6, -5.9, 5.6], [2.6, -11.4, 4.8], [-5.6, -9.7, 4.2], [-9.4, -6.0, 3.4]].map(([x, z, h]) => ({ x, z, h, r: 0.2 }));
  const ground = (x, z) => {
    const d = Math.hypot(x, z), l = lake.inside(x, z), w = inside(x, z); let y = 0.05 * Math.sin(x * 0.9 + z * 0.4) * Math.cos(z * 0.8 - x * 0.3) + 0.9 * smooth(1.5, -0.4, w);
    if (l > 0) y = y * smooth(1, 0, l) - 0.34 * smooth(0, 1.1, l); if (d < 2) y += 0.46 * smooth(1.95, 1.25, d);
    for (const k in holes) { const q = Math.hypot(x - holes[k].x, z - holes[k].z) / 1.7; if (q < 1) y += 0.62 * (1 - q * q) ** 2; } return y;
  };
  return { inside, lake, ceiling, holes, caps, stars, crystals, shrooms, ground, wall, solids: [...crystals, ...shrooms, ...caps.map(c => ({ x: c.x, z: c.z, r: c.r * 0.82, h: c.h }))],
    // may the camera be here?
    shut: (x, y, z) => inside(x, z) < 1.75 || y < ground(x, z) + 0.4 || y > ceiling(x, z) - 1.9 || crystals.some(q => y < 2.4 * q.s && Math.hypot(x - q.x, z - q.z) < q.s) || caps.some(q => y < q.h + 0.8 && y > q.h - 0.7 && Math.hypot(x - q.x, z - q.z) < q.r + 0.3) };
})() : null;

// Things she can't walk through
export const TREES = [
  ...(PAINTED ? [{ x: -8.4, z: -3.2, h: 3.4, s: 1.15 }, { x: 1.6, z: -14.6, h: 2.8, s: 1.0 }] : [{ x: -3.9, z: -7.2, h: 3.4, s: 1.15 }, { x: 0.2, z: -12.6, h: 2.8, s: 1.0 }]), PAINTED ? { x: 9.6, z: -14.9, h: 3.2, s: 1.1 } : { x: 14.6, z: -9.6, h: 3.2, s: 1.1 },
  { x: -3.6, z: 7.4, h: 2.9, s: 1.0 }, { x: 15.4, z: 7.0, h: 3.5, s: 1.2 },
];
export const ROCKS = [
  { x: 9.6, z: -5.6, r: 0.42, h: 0.5 }, { x: PAINTED ? 17.4 : 16.6, z: -2.8, r: 0.55, h: 0.7 }, { x: 10.2, z: 6.4, r: 0.45, h: 0.45 }, { x: 9.9, z: -11.2, r: 0.5, h: 0.6 }, { x: 1.4, z: 7.6, r: 0.38, h: 0.4 },
];
// blocks of honeycomb by the honey: x, z, size, how high it is stacked
export const COMBS = [{ x: -5.5, z: -2.2, s: 1.0, n: 2 }, { x: -5.9, z: -1.1, s: 0.9, n: 1 }, { x: -4.7, z: -3.5, s: 0.85, n: 1 }];
export const SOLIDS = [
  ...TREES.map(t => ({ x: t.x, z: t.z, r: 0.34, h: t.h })),
  ...ROCKS.map(r => ({ x: r.x, z: r.z, r: r.r, h: r.h })),
  ...COMBS.map(c => ({ x: c.x, z: c.z, r: c.s * 0.56, h: c.s * c.n })),
  ...(HOUSE ? HOUSE.walls : []),
];
