// What is sewn onto her clothes: collar, buttons, pockets and a bee on the front, a big bee on the back, a patch on one knee, laces on the shoes.
// It is drawn once onto one picture and laid over the cloth. Lengths are metres on her, y goes up; every place starts at its own middle.
const TAU = Math.PI * 2;
export const OUTFIT = 1024;

export function drawOutfit() {
  const cv = document.createElement('canvas'); cv.width = cv.height = OUTFIT; const g = cv.getContext('2d'); g.lineCap = g.lineJoin = 'round';
  // x, y, w, h: the place on the picture; mw, mh: how many metres of her it covers
  const place = (x, y, w, h, mw, mh, fn) => { g.save(); g.beginPath(); g.rect(x, y, w, h); g.clip(); g.translate(x + w / 2, y + h / 2); g.scale(w / mw, -h / mh); fn(); g.restore(); };
  const path = (pts, closed = true) => { const p = new Path2D(), n = pts.length, at = i => closed ? pts[((i % n) + n) % n] : pts[Math.min(n - 1, Math.max(0, i))]; p.moveTo(...pts[0]); for (let i = 0; i < (closed ? n : n - 1); i++) { const a = at(i - 1), b = at(i), c = at(i + 1), d = at(i + 2); p.bezierCurveTo(b[0] + (c[0] - a[0]) / 6, b[1] + (c[1] - a[1]) / 6, c[0] - (d[0] - b[0]) / 6, c[1] - (d[1] - b[1]) / 6, c[0], c[1]); } if (closed) p.closePath(); return p; };
  const oval = (x, y, rx, ry = rx, turn = 0, a = 0, b = TAU) => { const p = new Path2D(); p.ellipse(x, y, rx, ry, turn, a, b); return p; };
  const fill = (p, c) => { g.fillStyle = c; g.fill(p); }, line = (p, c, w, dash) => { g.strokeStyle = c; g.lineWidth = w; g.setLineDash(dash || []); g.stroke(p); g.setLineDash([]); };
  const stitch = (p, c, w = 0.0045) => line(p, c, w, [0.011, 0.010]);
  // embroidery: a shape, a darker rim, and threads running across it
  const sewn = (p, c, rim, turn = 0.6) => { fill(p, c); g.save(); g.clip(p); g.globalAlpha = 0.22; g.strokeStyle = rim; g.lineWidth = 0.0022; for (let i = -40; i < 40; i++) { g.beginPath(); const x = i * 0.0062; g.moveTo(x - Math.cos(turn) * 0.3, -Math.sin(turn) * 0.3); g.lineTo(x + Math.cos(turn) * 0.3, Math.sin(turn) * 0.3); g.stroke(); } g.restore(); line(p, rim, 0.0042); };
  const bee = (x, y, s, turn) => { g.save(); g.translate(x, y); g.rotate(turn); g.scale(s, s);
    for (const [a, b, r] of [[-0.10, 0.36, 0.5], [0.16, 0.38, -0.25]]) sewn(oval(a, b, 0.15, 0.24, r), '#eefaff', '#8fc7d8', 1.5);
    const body = oval(0, 0, 0.42, 0.28); sewn(body, '#ffcb3d', '#a8641a', 1.3); g.save(); g.clip(body); for (const k of [-0.20, 0.0, 0.20]) line(path([[k, -0.3], [k + 0.05, 0], [k, 0.3]], false), '#5a3418', 0.085); g.restore(); line(body, '#8a4f16', 0.024);
    sewn(oval(0.40, 0.03, 0.19, 0.19), '#ffcb3d', '#a8641a'); fill(oval(0.45, 0.08, 0.032, 0.042), '#3a2012'); line(path([[0.39, -0.04], [0.45, -0.075], [0.51, -0.03]], false), '#3a2012', 0.022); fill(oval(0.36, -0.02, 0.035, 0.026), '#ff9d86'); for (const k of [0.36, 0.48]) { line(path([[k, 0.20], [k + 0.05, 0.33], [k + 0.12, 0.37]], false), '#5a3418', 0.024); fill(oval(k + 0.13, 0.37, 0.034), '#5a3418'); } g.restore(); };
  const button = (x, y) => { fill(oval(x, y - 0.003, 0.0165), 'rgba(10,60,56,.45)'); fill(oval(x, y, 0.0150), '#fff1da'); line(oval(x, y, 0.0112), '#d8bf98', 0.0026); for (const a of [0.8, 2.37, 3.94, 5.51]) fill(oval(x + Math.cos(a) * 0.0042, y + Math.sin(a) * 0.0042, 0.0019), '#9c7a4e'); };
  const seam = '#17756f', pale = '#bfe9df';

  place(0, 0, 512, 512, 0.64, 0.64, () => {                      // the front of the tunic
    line(path([[0, 0.20], [0, -0.215]], false), seam, 0.004); stitch(path([[-0.013, 0.19], [-0.013, -0.215]], false), pale, 0.003); for (const y of [0.115, 0.005, -0.105]) button(0, y);
    for (const k of [1, -1]) { const p = path([[k * 0.004, 0.222], [k * 0.030, 0.158], [k * 0.090, 0.150], [k * 0.148, 0.186], [k * 0.190, 0.250], [k * 0.10, 0.285], [k * 0.02, 0.27]]); g.save(); g.translate(0, -0.006); fill(p, 'rgba(8,60,56,.42)'); g.restore(); fill(p, '#fff1da'); line(p, '#dcc39a', 0.004); stitch(path([[k * 0.018, 0.212], [k * 0.040, 0.172], [k * 0.090, 0.165], [k * 0.138, 0.196], [k * 0.170, 0.245]], false), '#e9826f', 0.0035); }
    for (const k of [1, -1]) { const x = k * 0.118, y = -0.115, p = path([[x - 0.052, y + 0.042], [x + 0.052, y + 0.042], [x + 0.050, y - 0.018], [x + 0.028, y - 0.046], [x - 0.028, y - 0.046], [x - 0.050, y - 0.018]]); g.save(); g.translate(0, -0.005); fill(p, 'rgba(8,60,56,.40)'); g.restore(); fill(p, '#279489'); stitch(path([[x - 0.044, y + 0.026], [x - 0.042, y - 0.014], [x - 0.024, y - 0.037], [x + 0.024, y - 0.037], [x + 0.042, y - 0.014], [x + 0.044, y + 0.026]], false), pale); line(path([[x - 0.054, y + 0.040], [x + 0.054, y + 0.040]], false), '#fff1da', 0.016); stitch(path([[x - 0.046, y + 0.040], [x + 0.046, y + 0.040]], false), '#e9826f', 0.003); }
    stitch(path([[0.118, -0.062], [0.150, -0.03], [0.125, 0.0], [0.098, -0.02], [0.112, 0.022], [0.088, 0.046]], false), '#fff1da', 0.0038); bee(0.100, 0.072, 0.092, 0.5);
    stitch(path([[-0.27, -0.206], [-0.1, -0.212], [0.1, -0.212], [0.27, -0.206]], false), pale, 0.004);
  });
  place(512, 0, 512, 512, 0.64, 0.64, () => {                    // the back: this is what the player sees most
    const yoke = path([[-0.21, 0.150], [-0.10, 0.128], [0, 0.120], [0.10, 0.128], [0.21, 0.150]], false); line(yoke, seam, 0.0045); stitch(path([[-0.21, 0.138], [-0.10, 0.116], [0, 0.108], [0.10, 0.116], [0.21, 0.138]], false), pale, 0.004);
    stitch(path([[-0.185, -0.150], [-0.130, -0.095], [-0.165, -0.035], [-0.205, -0.075], [-0.150, -0.140], [-0.070, -0.110], [-0.055, -0.060], [-0.045, -0.035]], false), '#fff1da', 0.006); bee(0.018, 0.004, 0.175, 0.32); for (const [x, y, s] of [[0.13, -0.12, 0.020], [-0.13, 0.055, 0.017], [0.15, 0.06, 0.014]]) { const p = new Path2D(); for (let i = 0; i < 10; i++) { const a = i / 10 * TAU + 1.57, r = i % 2 ? s * 0.46 : s; p[i ? 'lineTo' : 'moveTo'](x + Math.cos(a) * r, y + Math.sin(a) * r); } p.closePath(); sewn(p, '#ffe08a', '#c98a2a'); }
    line(path([[-0.13, 0.262], [0, 0.236], [0.13, 0.262]], false), '#dcc39a', 0.005); stitch(path([[-0.27, -0.206], [-0.1, -0.212], [0.1, -0.212], [0.27, -0.206]], false), pale, 0.004);
  });
  // trousers: thigh above shin, left leg and right leg
  for (const k of [0, 1]) { place(k * 256, 512, 256, 256, 0.24, 0.34, () => { if (!k) { const x = 0, y = -0.085, s = 0.040, p = path([[x, y - s * 1.0], [x - s * 0.95, y - s * 0.1], [x - s * 1.0, y + s * 0.6], [x - s * 0.5, y + s * 0.95], [x, y + s * 0.5], [x + s * 0.5, y + s * 0.95], [x + s * 1.0, y + s * 0.6], [x + s * 0.95, y - s * 0.1]]); sewn(p, '#f28a94', '#c4505e'); stitch(p, '#fff1da', 0.005); } }); place(k * 256, 768, 256, 256, 0.24, 0.34, () => { stitch(path([[-0.12, -0.012], [0.12, -0.012]], false), '#aab0ee', 0.005); }); }
  place(512, 512, 512, 512, 0.26, 0.40, () => {                  // the shoes from above, toes up
    const cap = path([[-0.10, 0.075], [0, 0.092], [0.10, 0.075], [0.115, 0.16], [0, 0.21], [-0.115, 0.16]]); fill(cap, '#fff1da'); stitch(path([[-0.095, 0.070], [0, 0.086], [0.095, 0.070]], false), '#c4504a', 0.0045);
    line(path([[-0.034, 0.066], [-0.040, -0.05]], false), '#b9433e', 0.005); line(path([[0.034, 0.066], [0.040, -0.05]], false), '#b9433e', 0.005); for (let i = 0; i < 4; i++) { const y = 0.055 - i * 0.030; line(path([[-0.034, y], [0.036, y - 0.018]], false), '#fff8ea', 0.0105); line(path([[0.034, y], [-0.036, y - 0.018]], false), '#fff8ea', 0.0105); }
    for (const k of [1, -1]) line(path([[0, -0.052], [k * 0.030, -0.030], [k * 0.050, -0.050], [k * 0.026, -0.068], [0, -0.052]], false), '#fff8ea', 0.0095);
  });
  return cv;
}
