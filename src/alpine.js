// A fixed world-space panorama. Only the sky follows the camera. The three
// distances keep the town moving against the hills on walks and cannon flights.
import * as THREE from 'three';
import { MIDDLE } from './world.js';

export function alpineView(scene) {
  const positions = [], uv = [], indices = [], tau = Math.PI * 2;

  // The WebP has three padded rows, top down. Stay inside the gutters even
  // when minifying. Cut out the silhouette so the moving sky can show through.
  function ribbon(radius, bottom, top, start, arc, repeats, row, height, segments) {
    const first = positions.length / 3;
    for (let i = 0; i <= segments; i++) {
      const t = i / segments, a = start + arc * t;
      const x = MIDDLE.x + radius * Math.sin(a), z = MIDDLE.z - radius * Math.cos(a);
      const u = repeats * t;
      positions.push(x, bottom, z, x, top(a), z);
      uv.push(u, 1 - (row + height - 7) / 896, u, 1 - (row + 7) / 896);
      if (i === segments) break;
      const k = first + 2 * i;
      indices.push(k, k + 2, k + 1, k + 1, k + 2, k + 3);
    }
  }

  // Front to back, sharing the depth buffer and one material. Only one town,
  // on the far lake shore. Vary the skyline independently of the texture tiles.
  ribbon(94, -5, () => 12, -0.65, 1.01, 1, 672, 224, 36);
  ribbon(128, -8, a => 18 + 3 * Math.sin(4 * a) + 2 * Math.cos(7 * a), -0.42, tau, 5, 448, 224, 160);
  ribbon(210, -7, a => 49 + 6 * Math.sin(3 * a + 0.35) + 2 * Math.cos(7 * a), -0.47, tau, 4, 0, 448, 160);

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  geo.setIndex(indices);
  const map = new THREE.TextureLoader().load('assets/alpine.webp', () => { mesh.visible = true; });
  map.colorSpace = THREE.SRGBColorSpace;
  map.wrapS = THREE.RepeatWrapping;
  const mat = new THREE.MeshBasicMaterial({ map, alphaTest: 0.5, toneMapped: false, fog: false });
  const mesh = new THREE.Mesh(geo, mat);
  mesh.name = 'Alpine panorama';
  mesh.visible = false;
  scene.add(mesh);
}

// Rock strata and turf share a mesh. Pin each waterfall to its own notch in
// the lip so it meets the rock when seen from above or from the meadow edge.
export function bluffs(scene, water) {
  const rock = { positions: [], uv: [], indices: [] };
  const falls = { positions: [], uv: [], indices: [] };
  const crowns = [], sections = 40;
  const bands = [ // fraction of height, radius, height on texture
    [0, 1.18, 0], [0.34, 1.07, 0.32], [0.4, 0.96, 0.38],
    [0.85, 0.91, 0.84], [0.94, 0.93, 0.93], [1, 0.83, 0.98], [1.03, 0.55, 0.99]
  ];

  function bluff(x, z, radius, height, streams) {
    const first = rock.positions.length / 3;
    const cap = first + bands.length * (sections + 1);
    // UV seam at the back, facing away from the entire playable area.
    for (let i = 0; i <= sections; i++) {
      const a = (i / sections - 0.5) * Math.PI * 2, dx = Math.sin(a), dz = Math.cos(a);
      const ridge = Math.sin(5 * a + x) * 0.08 + Math.cos(9 * a + z) * 0.055;
      const lift = Math.cos(a * 3 + x) * 0.8 + Math.sin(a * 6 + z) * 0.62;
      const gap = Math.max(...streams.map(([angle]) => Math.max(0, 1 - 8 * (1 - Math.cos(a - angle)))));
      for (let j = 0; j < bands.length; j++) {
        const [t, size, v] = bands[j], k = first + i * bands.length + j, next = k + bands.length;
        const r = radius * ((size + ridge) * (1 - gap) + gap * (0.88 + 0.04 * t));
        rock.positions.push(x + dx * r, t * height - 4 + lift * (1 - gap), z + dz * r);
        rock.uv.push(i / sections, v);
        if (i === sections) continue;
        if (j + 1 < bands.length) rock.indices.push(k, next, k + 1, k + 1, next, next + 1);
        else rock.indices.push(k, next, cap);
      }
      if (i % 2 === 0 && i < sections && gap === 0) {
        crowns.push([x + dx * radius * 0.62, height - 3.5 + lift, z + dz * radius * 0.62,
          1.2 + 4 * ridge, 1.35 + lift * 0.55, 1.2, i % 6 ? '#50834a' : '#89af44', a]);
      }
    }
    rock.positions.push(x, height - 3, z);
    rock.uv.push(0.5, 0.99);
    for (const [a, width] of streams) {
      const k = falls.positions.length / 3, dx = Math.sin(a), dz = Math.cos(a);
      for (const u of [0, 1]) {
        const side = width * (u - 0.5);
        for (const v of [0, 1]) {
          falls.positions.push(x + radius * 0.94 * dx + side * dz, v * height - 4, z + radius * 0.94 * dz - side * dx);
          falls.uv.push(u, v);
        }
      }
      falls.indices.push(k, k + 2, k + 1, k + 1, k + 2, k + 3);
    }
  }
  bluff(34, -66, 9, 19, [[-0.67, 2.6], [-0.12, 1.5]]);
  bluff(46, -56, 10, 15, [[-0.65, 2]]);
  bluff(24, -78, 8, 14, [[-0.42, 2]]);

  const stone = new THREE.MeshBasicMaterial({ color: 0x8ea995, toneMapped: false });
  new THREE.TextureLoader().load('assets/ledges.webp', map => {
    map.colorSpace = THREE.SRGBColorSpace;
    stone.color.set(0xffffff);
    stone.map = map;
    stone.needsUpdate = true;
  });
  for (const [data, material] of [[rock, stone], [falls, water]]) {
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(data.positions, 3));
    geo.setAttribute('uv', new THREE.Float32BufferAttribute(data.uv, 2));
    geo.setIndex(data.indices);
    scene.add(new THREE.Mesh(geo, material));
  }
  return crowns;
}
