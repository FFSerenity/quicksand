// The shape of the place: where the pit and the pool are, how high the ground is, what she bumps into.
// No drawing here, so the automatic play-test can use it in Node.

export const PIT = { x: 0, z: 0, r: 4.3, depth: 3.2 };
export const POOL = { x: 9.8, z: 1.2, r: 3.9, depth: 2.5 };
export const MIDDLE = { x: 4.7, z: 0.6 };
export const PLAY_R = 13.2;                    // she can walk this far from the middle
export const SPAWN = { x: 4.6, z: 5.6, yaw: Math.PI + 0.45 };

const smooth = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };

// How far inside the shape a point is: positive inside, 0 on the edge, negative outside.
export function pitInside(x, z) {
  const dx = x - PIT.x, dz = z - PIT.z, a = Math.atan2(dz, dx);
  return PIT.r + 0.32 * Math.sin(3 * a + 1) + 0.16 * Math.sin(5 * a + 0.4) - Math.hypot(dx, dz);
}
export function poolInside(x, z) {
  const dx = x - POOL.x, dz = z - POOL.z, a = Math.atan2(dz, dx);
  return POOL.r + 0.26 * Math.sin(2 * a + 2) + 0.14 * Math.sin(5 * a + 1.7) - Math.hypot(dx, dz);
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
  const p = pitInside(x, z);
  if (p > 0) return -PIT.depth * smooth(0, 0.55, p);
  const w = poolInside(x, z);
  if (w > 0) return -POOL.depth * smooth(0, 3.0, w);
  return hills(x, z);
}

// Round things she can't walk through: x, z, radius, height
export const TREES = [
  { x: -3.4, z: -6.4, h: 3.4, s: 1.15 }, { x: 4.9, z: -6.6, h: 2.8, s: 1.0 }, { x: 13.6, z: -5.6, h: 3.2, s: 1.1 },
  { x: -3.9, z: 8.4, h: 2.9, s: 1.0 }, { x: 12.4, z: 8.0, h: 3.5, s: 1.2 },
];
export const ROCKS = [
  { x: 5.1, z: -2.6, r: 0.42, h: 0.5 }, { x: -5.7, z: -1.9, r: 0.55, h: 0.7 }, { x: 9.2, z: 6.6, r: 0.45, h: 0.45 },
  { x: 14.6, z: 2.2, r: 0.5, h: 0.6 }, { x: 1.0, z: 7.4, r: 0.38, h: 0.4 },
];
export const SOLIDS = [
  ...TREES.map(t => ({ x: t.x, z: t.z, r: 0.34, h: t.h })),
  ...ROCKS.map(r => ({ x: r.x, z: r.z, r: r.r, h: r.h })),
];
