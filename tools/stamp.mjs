// after a build: point index.html at <file>.js?v=<content hash>, so browsers fetch a new build instead of a cached one
import { readFileSync, writeFileSync } from 'fs';
import { createHash } from 'crypto';
let html = readFileSync('index.html', 'utf8');
for (const f of ['game.js', 'painted.js']) { const h = createHash('md5').update(readFileSync(f)).digest('hex').slice(0, 10), at = new RegExp(f.replace('.', '\\.') + '\\?v=[0-9a-f]+'); if (!at.test(html)) throw new Error(f + '?v= not found in index.html'); html = html.replace(at, f + '?v=' + h); }
writeFileSync('index.html', html);
