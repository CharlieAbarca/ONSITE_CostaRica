// Después de `astro build`: genera sitemap.xml (inglés + español con hreflang).
// Las páginas en español (/es/...) las genera Astro (src/pages/es + src/middleware.js).
import { readdirSync, writeFileSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';

const DIST = new URL('../dist/', import.meta.url).pathname.replace(/\/$/, '');
const ORIGIN = 'https://onsite-costarica.com';
const esPath = (p) => (p === '/' ? '/es' : '/es' + p);

const walk = (dir) => readdirSync(dir).flatMap((f) => {
  const full = join(dir, f);
  if (statSync(full).isDirectory()) return dir === DIST && ['_astro', 'images', 'videos', 'es'].includes(f) ? [] : walk(full);
  return f.endsWith('.html') ? [full] : [];
});
const pages = walk(DIST)
  .map((file) => relative(DIST, file).replace(/\.html$/, ''))
  .filter((rel) => rel !== '404' && rel !== 'es')
  .map((rel) => (rel === 'index' ? '/' : '/' + rel));

// sitemap.xml con alternativas hreflang
const today = new Date().toISOString().slice(0, 10);
const prio = (p) => (p === '/' ? '1.0' : /^\/(contact|services|plans)$/.test(p) ? '0.9' : p.startsWith('/services/') ? '0.8' : '0.7');
const entry = (loc, p) => `  <url>
    <loc>${loc}</loc>
    <lastmod>${today}</lastmod>
    <priority>${prio(p)}</priority>
    <xhtml:link rel="alternate" hreflang="en" href="${ORIGIN}${p}"/>
    <xhtml:link rel="alternate" hreflang="es" href="${ORIGIN}${esPath(p)}"/>
    <xhtml:link rel="alternate" hreflang="x-default" href="${ORIGIN}${p}"/>
  </url>`;
pages.sort((a, b) => (a === '/' ? -1 : b === '/' ? 1 : a.localeCompare(b)));
const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${pages.flatMap((p) => [entry(ORIGIN + p, p), entry(ORIGIN + esPath(p), p)]).join('\n')}
</urlset>
`;
writeFileSync(join(DIST, 'sitemap.xml'), xml);
console.log(`sitemap.xml: ${pages.length * 2} URLs`);
