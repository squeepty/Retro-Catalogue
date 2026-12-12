import { cp, mkdir, rm, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const root = fileURLToPath(new URL('../', import.meta.url));
const dist = path.join(root, 'dist');
const siteName = 'retro-history';
const site = path.join(dist, siteName);
await rm(dist, { recursive: true, force: true });
await mkdir(site, { recursive: true });
for (const filename of ['index.html', 'catalogue.html', 'src']) {
  await cp(path.join(root, filename), path.join(site, filename), { recursive: true });
}
await cp(path.join(root, 'public'), site, { recursive: true });
try {
  await cp(path.join(root, 'retro.pdf'), path.join(site, 'retro.pdf'));
} catch (error) {
  if (error.code !== 'ENOENT') throw error;
}

for (const [filename, target] of [
  ['index.html', `./${siteName}/`],
  ['catalogue.html', `./${siteName}/catalogue.html`],
]) {
  await writeFile(path.join(dist, filename), `<!doctype html>
<html lang="en">
  <meta charset="utf-8">
  <title>Retro History</title>
  <script>location.replace(${JSON.stringify(target)} + location.search + location.hash)</script>
  <a href="${target}">Open Retro History</a>
</html>
`);
}

console.log(`Built static website in dist/${siteName}/.`);
