import { createServer } from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const root = path.resolve(fileURLToPath(new URL('../', import.meta.url)));
const built = process.argv.includes('--dist');
const siteName = 'retro-history';
const home = `/${siteName}/`;
const base = built ? path.join(root, 'dist', siteName) : root;
const port = Number(process.env.PORT || 5173);
const types = { '.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.json': 'application/json', '.svg': 'image/svg+xml', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.png': 'image/png', '.webp': 'image/webp', '.pdf': 'application/pdf', '.ico': 'image/x-icon', '.woff2': 'font/woff2', '.ttf': 'font/ttf', '.txt': 'text/plain; charset=utf-8' };
const redirects = new Map([
  ['/', home],
  ['/index.html', home],
  [`/${siteName}`, home],
  [`${home}index.html`, home],
  ['/catalogue.html', `${home}catalogue.html`],
]);

const server = createServer(async (request, response) => {
  if (!['GET', 'HEAD'].includes(request.method)) {
    response.writeHead(405, { Allow: 'GET, HEAD' }); response.end(); return;
  }
  try {
    const url = new URL(request.url, 'http://localhost');
    const pathname = decodeURIComponent(url.pathname);
    const redirect = redirects.get(pathname);
    if (redirect) {
      response.writeHead(308, { Location: redirect + url.search });
      response.end();
      return;
    }
    const relative = pathname.startsWith(home)
      ? pathname.slice(home.length) || 'index.html'
      : pathname.replace(/^\/+/, '');
    // Serve only application paths, never arbitrary workspace or hidden files.
    if (!/^(index\.html|catalogue\.html|retro\.pdf|src\/[\w/.-]+|images\/[\w/.-]+|fonts\/[\w/.-]+|favicon\.svg)$/.test(relative) || relative.split('/').some((part) => part.startsWith('.'))) {
      response.writeHead(404); response.end('Not found'); return;
    }
    const publicAsset = !built && (relative.startsWith('images/') || relative.startsWith('fonts/') || relative === 'favicon.svg');
    const filename = path.resolve(publicAsset ? path.join(base, 'public') : base, relative);
    if (!filename.startsWith(base + path.sep) || !(await stat(filename)).isFile()) throw new Error('Not found');
    const data = await readFile(filename);
    response.writeHead(200, { 'Content-Type': types[path.extname(filename)] || 'application/octet-stream', 'Cache-Control': 'no-cache', 'X-Content-Type-Options': 'nosniff' });
    response.end(request.method === 'HEAD' ? undefined : data);
  } catch {
    response.writeHead(404, { 'Content-Type': 'text/plain' }); response.end('Not found');
  }
});
server.on('error', (error) => { console.error(`Could not start preview: ${error.message}`); process.exitCode = 1; });
server.listen(port, '127.0.0.1', () => console.log(`Retro History: http://127.0.0.1:${server.address().port}${home}${built ? ' (production build)' : ''}`));
for (const signal of ['SIGINT', 'SIGTERM']) process.on(signal, () => server.close());
