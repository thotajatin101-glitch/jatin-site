// node upload-videos.mjs → puts every *.mp4 under ../site into the R2 bucket at the same path (work/<set>/NN.mp4).
// Run it after docs/tools/videos.mjs adds or changes an edit, before `npm run deploy`.
import { execFileSync } from 'node:child_process';
import { readdirSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';
const ROOT = new URL('../site/', import.meta.url).pathname, B = 'jatin-site-media';
const walk = d => readdirSync(d).flatMap(f => { const p = join(d, f); return statSync(p).isDirectory() ? walk(p) : [p]; });
for (const f of walk(ROOT).filter(f => f.endsWith('.mp4'))) {
  const key = relative(ROOT, f);
  console.log('→', key, (statSync(f).size / 1e6).toFixed(1) + 'MB');
  execFileSync('npx', ['cf', 'r2', 'objects', 'put', `${B}/${key}`, '--file', f, '--content-type', 'video/mp4', '--remote'], { stdio: 'inherit' });
}
