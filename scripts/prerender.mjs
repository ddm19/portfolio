import { readFile, writeFile, mkdir, rm } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const outDir = resolve(root, 'build');
const ssrDir = resolve(root, 'build-ssr');

const ROUTE_FILES = {
  home: { path: '/', page: 'src/pages/Home.tsx' },
  automation: { path: '/automatizaciones', page: 'src/pages/Automation.tsx' },
  web: { path: '/desarrollo-web', page: 'src/pages/WebDevelopment.tsx' },
  conditions: { path: '/condiciones', page: 'src/pages/Conditions.tsx' },
};

const template = await readFile(resolve(outDir, 'index.html'), 'utf-8');
const manifest = JSON.parse(await readFile(resolve(outDir, '.vite/manifest.json'), 'utf-8'));
const { render, routes } = await import(pathToFileURL(resolve(ssrDir, 'entry-server.js')).href);

const collectImports = (key, seen = new Set()) => {
  const chunk = manifest[key];
  if (!chunk || seen.has(key)) return seen;
  seen.add(key);
  (chunk.imports ?? []).forEach((child) => collectImports(child, seen));
  return seen;
};

const entryKey = Object.keys(manifest).find((key) => manifest[key].isEntry);
const entryChunks = collectImports(entryKey);

for (const routeId of routes) {
  const route = ROUTE_FILES[routeId];
  if (!route) throw new Error(`Missing route file for ${routeId}`);
  const pageChunks = [...collectImports(route.page)].filter((key) => !entryChunks.has(key));
  const preload = pageChunks.map((key) => `<link rel="modulepreload" crossorigin href="/${manifest[key].file}" />`);
  const css = pageChunks.flatMap((key) => manifest[key].css ?? []).map((file) => `<link rel="stylesheet" crossorigin href="/${file}" />`);

  const { html, head } = render(routeId);
  const page = template
    .replace('<!--app-head-->', [head, ...preload, ...css].join('\n    '))
    .replace('<!--app-html-->', html);

  const targets =
    route.path === '/'
      ? [resolve(outDir, 'index.html')]
      : [resolve(outDir, `.${route.path}`, 'index.html'), resolve(outDir, `.${route.path}.html`)];
  for (const target of targets) {
    await mkdir(dirname(target), { recursive: true });
    await writeFile(target, page);
  }
  console.log(`prerendered ${route.path}`);
}

await rm(ssrDir, { recursive: true, force: true });
