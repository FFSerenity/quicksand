// node test/alpine.mjs — check the painted horizon without a WebGL context.
import './painted.mjs';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import * as THREE from 'three';
import sharp from 'sharp';
import { alpineView, bluffs } from '../src/alpine.js';
import { MIDDLE, PLAY_R } from '../src/world.js';

const scene = new THREE.Scene(), loads = [];
const load = THREE.TextureLoader.prototype.load;
try {
  THREE.TextureLoader.prototype.load = (url, done) => {
    const map = new THREE.Texture();
    loads.push({ url, done, map });
    return map;
  };
  alpineView(scene);
  bluffs(scene, new THREE.MeshBasicMaterial());
} finally {
  THREE.TextureLoader.prototype.load = load;
}

const [view, rock, water] = scene.children;
assert.equal(view.visible, false);
const sw = readFileSync('sw.js', 'utf8');
for (const { url, done, map } of loads) {
  assert.ok(sw.includes('./' + url), url + ' missing from offline precache');
  const { data, info } = await sharp(url).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  map.image = { data, width: info.width, height: info.height };
  done(map);
}
assert.equal(view.visible, true);
assert.ok(rock.material.map);
assert.equal(water.geometry.index.count, 4 * 6);
assert.equal(scene.children.length, 3);
assert.ok(view.geometry.index.count / 3 < 1000);

const { width, height, data } = view.material.map.image;
assert.equal(height, 896);
// Sample through both closed ribbons, including the actual cutout texels.
// A 27.4 m offset allows the full zoom distance beyond the walking boundary.
const ray = new THREE.Raycaster();
const edge = PLAY_R + 11;
for (const [x, z] of [[0, 0], [edge, 0], [-edge, 0], [0, edge], [0, -edge]]) {
  ray.ray.origin.set(MIDDLE.x + x, 2, MIDDLE.z + z);
  for (let degree = 0; degree < 360; degree++) {
    const a = degree * Math.PI / 180;
    ray.ray.direction.set(Math.sin(a), 0, -Math.cos(a));
    const hits = ray.intersectObject(view).filter(hit => {
      const x = Math.floor((hit.uv.x % 1) * width), y = Math.floor((1 - hit.uv.y) * height);
      return data[(y * width + x) * 4 + 3] >= 128;
    });
    assert.ok(hits.length >= 2, `gap at ${degree} degrees from (${x}, ${z})`);
  }
}
console.log('Alpine panorama, offline textures and four falls OK');
