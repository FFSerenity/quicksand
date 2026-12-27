// The steam house: a generated model made ready for the game.   node tools/build-steamhouse.mjs <the downloaded .glb> assets/steamhouse.glb
// It comes as one welded lump of 50,000 triangles with 4K maps. This takes off the big gear (stuck to the lever in front of it) and the
// armillary sphere (its rings came out broken), both of which src/steamhouse.js builds anew so that they can turn; cuts the fish weather
// vane loose as a piece of its own; and shrinks the maps. Sizes are in the model's own units (it is 1.9 high).
import { NodeIO, Accessor } from '@gltf-transform/core';
import { ALL_EXTENSIONS, EXTMeshoptCompression, EXTTextureWebP } from '@gltf-transform/extensions';
import { weld, prune, quantize, reorder, textureCompress } from '@gltf-transform/functions';
import { MeshoptEncoder } from 'meshoptimizer';
import sharp from 'sharp';

const [, , src, out] = process.argv; await MeshoptEncoder.ready;
const io = new NodeIO().registerExtensions(ALL_EXTENSIONS).registerDependencies({ 'meshopt.encoder': MeshoptEncoder });
const doc = await io.read(src), root = doc.getRoot(), node = root.listNodes().find(n => n.getMesh()), prim = node.getMesh().listPrimitives()[0];
const P = prim.getAttribute('POSITION').getArray(), I = prim.getIndices().getArray(), B = root.listBuffers()[0];
prim.getAttribute('TANGENT')?.dispose();

const nearLine = (x, y, ax, ay, bx, by) => { const dx = bx - ax, dy = by - ay, t = Math.min(1, Math.max(0, ((x - ax) * dx + (y - ay) * dy) / (dx * dx + dy * dy))); return Math.hypot(x - ax - dx * t, y - ay - dy * t); };
const GEAR = [0.205, -0.5, 0.2], ORRERY = [0.24, 0.495, -0.193, 0.185];
// (it lies against two teal posts, whose fronts are a little further back than its own back)
const isGear = (x, y, z) => { if (Math.hypot(x - 0.012, y + 0.612) < 0.066 && z > 0.503) return true;      // and the little hand wheel beside it
  if (z < (x < 0.066 ? 0.509 : x > 0.394 ? 0.496 : 0.483) || Math.hypot(x - GEAR[0], y - GEAR[1]) > GEAR[2]) return false; return !(z > 0.538 && Math.hypot(x - GEAR[0], y - GEAR[1]) > 0.08 && nearLine(x, y, 0.103, -0.72, 0.137, -0.553) < 0.0175); };
const isOrrery = (x, y, z) => y > 0.374 && Math.hypot(x - ORRERY[0], y - ORRERY[1], z - ORRERY[2]) < ORRERY[3];
const isVane = (x, y, z) => x > 0.6 && y > -0.086 && z > 0.33;
// a few of the gear's teeth are stuck to the right-hand post: they are gold and it is teal, so the map tells them apart
const map = await sharp(prim.getMaterial().getBaseColorTexture().getImage()).resize(1024, 1024).removeAlpha().raw().toBuffer(), UV = prim.getAttribute('TEXCOORD_0').getArray(), gold = t => { const q = k => Math.min(1023, Math.max(0, Math.floor((UV[I[t] * 2 + k] + UV[I[t + 1] * 2 + k] + UV[I[t + 2] * 2 + k]) / 3 * 1024))), i = (q(1) * 1024 + q(0)) * 3; return map[i] > map[i + 2] * 1.35; };
const isTooth = (x, y, z, t) => x > 0.352 && x < 0.424 && z > 0.465 && Math.hypot(x - GEAR[0], y - GEAR[1]) < 0.216 && Math.abs(y + 0.504) > 0.012 && gold(t);
const body = [], vane = []; let gone = 0;
for (let t = 0; t < I.length; t += 3) { const c = [0, 1, 2].map(q => (P[I[t] * 3 + q] + P[I[t + 1] * 3 + q] + P[I[t + 2] * 3 + q]) / 3); if (isGear(...c) || isOrrery(...c) || isTooth(...c, t)) { gone++; continue; } (isVane(...c) ? vane : body).push(I[t], I[t + 1], I[t + 2]); }

// crumbs: whatever hangs in the air on its own now
{ const at = new Map(), id = v => { const k = [0, 1, 2].map(q => Math.round(P[v * 3 + q] * 20000)).join(); if (!at.has(k)) at.set(k, at.size); return at.get(k); }, ids = body.map(id), up = Int32Array.from({ length: at.size }, (_, i) => i), find = x => { while (up[x] !== x) x = up[x] = up[up[x]]; return x; }; for (let t = 0; t < ids.length; t += 3) for (const j of [1, 2]) { const a = find(ids[t]), b = find(ids[t + j]); if (a !== b) up[b] = a; }
  const n = new Map(); for (let t = 0; t < ids.length; t += 3) { const r = find(ids[t]); n.set(r, (n.get(r) || 0) + 1); } const keep = []; for (let t = 0; t < ids.length; t += 3) if (n.get(find(ids[t])) >= 60) keep.push(body[t], body[t + 1], body[t + 2]); console.log('crumbs dropped:', (body.length - keep.length) / 3, 'triangles in', [...n.values()].filter(v => v < 60).length, 'pieces'); body.length = 0; for (const v of keep) body.push(v); }

// a primitive with only the corners it uses, moved by -at
const piece = (list, at) => { const map = new Map(), idx = new Uint32Array(list.length); list.forEach((v, i) => { if (!map.has(v)) map.set(v, map.size); idx[i] = map.get(v); }); const p = doc.createPrimitive().setMaterial(prim.getMaterial()).setIndices(doc.createAccessor().setType(Accessor.Type.SCALAR).setArray(idx).setBuffer(B)); for (const s of ['POSITION', 'NORMAL', 'TEXCOORD_0']) { const a = prim.getAttribute(s), n = a.getElementSize(), from = a.getArray(), to = new Float32Array(map.size * n); for (const [v, i] of map) for (let q = 0; q < n; q++) to[i * n + q] = from[v * n + q] - (s === 'POSITION' ? at[q] : 0); p.setAttribute(s, doc.createAccessor().setType(a.getType()).setArray(to).setBuffer(B)); } return p; };
const foot = vane.filter(v => P[v * 3 + 1] < -0.075), mid = q => (Math.min(...foot.map(v => P[v * 3 + q])) + Math.max(...foot.map(v => P[v * 3 + q]))) / 2, pivot = [mid(0), -0.086, mid(2)];
const scene = root.listScenes()[0], add = (name, list, at) => scene.addChild(doc.createNode(name).setTranslation(at).setMesh(doc.createMesh(name).addPrimitive(piece(list, at)))); add('house', body, [0, 0, 0]); add('vane', vane, pivot); node.dispose(); prim.dispose();
console.log('triangles: house', body.length / 3, 'vane', vane.length / 3, 'taken off', gone, ' vane stands at', pivot.map(v => v.toFixed(3)).join(' '));

// where the chimneys open: the middle and the size of each rim
for (const [n, x0, x1, z0, z1, y0, y1] of [['front', -0.78, -0.46, -0.6, 0.6, 0.6, 0.74], ['middle', -0.44, -0.18, -0.2, 0.3, 0.7, 1], ['back', -0.57, -0.29, -0.6, -0.15, 0.85, 1], ['small', -0.29, -0.13, -0.6, 0.6, 0.38, 0.47]]) { let top = -9; const pick = v => P[v * 3] > x0 && P[v * 3] < x1 && P[v * 3 + 2] > z0 && P[v * 3 + 2] < z1 && P[v * 3 + 1] > y0 && P[v * 3 + 1] < y1; const vs = [...new Set(body)].filter(pick); for (const v of vs) top = Math.max(top, P[v * 3 + 1]); const rim = vs.filter(v => P[v * 3 + 1] > top - 0.03), lo = q => Math.min(...rim.map(v => P[v * 3 + q])), hi = q => Math.max(...rim.map(v => P[v * 3 + q])); console.log('chimney', n, 'x', ((lo(0) + hi(0)) / 2).toFixed(3), 'y', top.toFixed(3), 'z', ((lo(2) + hi(2)) / 2).toFixed(3), 'across', (hi(0) - lo(0)).toFixed(3), (hi(2) - lo(2)).toFixed(3)); }

const m = root.listMaterials()[0]; m.setName('steamhouse').setDoubleSided(true); const size = { base: 2048, normal: 1024, orm: 1024 };
for (const [k, t] of [['base', m.getBaseColorTexture()], ['normal', m.getNormalTexture()], ['orm', m.getMetallicRoughnessTexture()]]) if (t) { t.setImage(new Uint8Array(await sharp(t.getImage()).resize(size[k], size[k], { kernel: 'lanczos3' }).webp({ quality: k === 'base' ? 86 : 80, effort: 6 }).toBuffer())).setMimeType('image/webp').setName(k); console.log(k, size[k], (t.getImage().length / 1024).toFixed(0) + ' KB'); }
doc.createExtension(EXTTextureWebP).setRequired(true); await doc.transform(weld(), prune(), reorder({ encoder: MeshoptEncoder }), quantize({ quantizePosition: 14, quantizeNormal: 10, quantizeTexcoord: 14 }));
doc.createExtension(EXTMeshoptCompression).setRequired(true).setEncoderOptions({ method: EXTMeshoptCompression.EncoderMethod.FILTER }); await io.write(out, doc);
