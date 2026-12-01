import { readFile, writeFile, mkdir, rm } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const outDir = resolve(root, 'build');
const ssrDir = resolve(root, 'build-ssr');

const PAGE_FILES = {
  home: 'src/pages/Home.tsx',
  automation: 'src/pages/Automation.tsx',
  web: 'src/pages/WebDevelopment.tsx',
  conditions: 'src/pages/Conditions.tsx',
};
const LOCALE_FILES = { en: 'src/locales/en/common.json' };

const template = await readFile(resolve(outDir, 'index.html'), 'utf-8');
const manifest = JSON.parse(await readFile(resolve(outDir, '.vite/manifest.json'), 'utf-8'));
const { render, pages } = await import(pathToFileURL(resolve(ssrDir, 'entry-server.js')).href);

const collectImports = (key, seen = new Set()) => {
  const chunk = manifest[key];
  if (!chunk || seen.has(key)) return seen;
  seen.add(key);
  (chunk.imports ?? []).forEach((child) => collectImports(child, seen));
  return seen;
};

const entryKey = Object.keys(manifest).find((key) => manifest[key].isEntry);
const entryChunks = collectImports(entryKey);

for (const { routeId, lang, path } of pages) {
  const roots = [PAGE_FILES[routeId], LOCALE_FILES[lang]].filter(Boolean);
  const chunks = new Set(roots.flatMap((file) => [...collectImports(file)]).filter((key) => !entryChunks.has(key)));
  const preload = [...chunks].map((key) => `<link rel="modulepreload" crossorigin href="/${manifest[key].file}" />`);

  const { html, head } = render(routeId, lang);
  const page = template
    .replace('<html lang="es">', `<html lang="${lang}">`)
    .replace('<!--app-head-->', [head, ...preload].join('\n    '))
    .replace('<!--app-html-->', html);

  const targets = path === '/' ? [resolve(outDir, 'index.html')] : [resolve(outDir, `.${path}`, 'index.html'), resolve(outDir, `.${path}.html`)];
  for (const target of targets) {
    await mkdir(dirname(target), { recursive: true });
    await writeFile(target, page);
  }
  console.log(`prerendered ${path}`);
}

await rm(ssrDir, { recursive: true, force: true });
