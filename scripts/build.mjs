import { cp, mkdir, rm } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const root = fileURLToPath(new URL('../', import.meta.url));
const dist = path.join(root, 'dist');
await rm(dist, { recursive: true, force: true });
await mkdir(dist, { recursive: true });
for (const filename of ['index.html', 'catalogue.html', 'src', 'retro.pdf']) await cp(path.join(root, filename), path.join(dist, filename), { recursive: true });
await cp(path.join(root, 'public'), dist, { recursive: true });
console.log('Built static website in dist/. No runtime dependencies required.');
