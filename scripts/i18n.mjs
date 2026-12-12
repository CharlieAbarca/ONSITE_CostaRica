// Después de `astro build`: crea la versión en español de cada página en /es/...
// (texto ya traducido en el HTML, para que Google la indexe) y genera sitemap.xml.
// Las páginas usan atributos data-en / data-es (ver src/components/T.astro).
import { readdirSync, readFileSync, writeFileSync, mkdirSync, statSync } from 'node:fs';
import { join, dirname, relative } from 'node:path';

const DIST = new URL('../dist/', import.meta.url).pathname;
const ORIGIN = 'https://onsite-costarica.com';
const SKIP_DIRS = new Set(['_astro', 'images', 'videos', 'es']);
const NOT_PAGES = /^\/(images|videos|_astro|es)(\/|$)|^\/[^?#]*\.[a-z0-9]+([?#]|$)/i;

const walk = (dir) => readdirSync(dir).flatMap((f) => {
  const full = join(dir, f);
  if (statSync(full).isDirectory()) return SKIP_DIRS.has(f) && dir === DIST.replace(/\/$/, '') ? [] : walk(full);
  return f.endsWith('.html') ? [full] : [];
});

const toUrlPath = (file) => {
  const rel = relative(DIST, file).replace(/\.html$/, '');
  return rel === 'index' ? '/' : '/' + rel;
};
const esPath = (p) => (p === '/' ? '/es' : '/es' + p);
const attr = (tag, name) => tag.match(new RegExp(`\\s${name}="([^"]*)"`))?.[1];

function toSpanish(html) {
  // Título y metas
  const ogEs = html.match(/<meta property="og:title" content="[^"]*" data-content-es="([^"]*)"/)?.[1];
  if (ogEs) html = html.replace(/<title>[^<]*<\/title>/, `<title>${ogEs}</title>`);
  html = html.replace(/<html lang="en"/, '<html lang="es"');
  html = html.replace(/(<meta\b[^>]*?\scontent=")[^"]*("[^>]*?\sdata-content-es="([^"]*)")/g, (_, a, b, es) => a + es + b);
  html = html.replace(/(<link rel="canonical" href=")[^"]*(" data-href-es="([^"]*)")/, (_, a, b, es) => a + es + b);

  // Textos visibles, placeholders y aria-labels
  html = html.replace(/(<[a-zA-Z][\w-]*\b[^>]*?\sdata-es="([^"]*)"[^>]*>)([^<]*)/g, (_, tag, es) => tag + es);
  html = html.replace(/<[a-zA-Z][\w-]*\b[^>]*\sdata-ph-es="[^"]*"[^>]*>/g, (tag) => tag.replace(/\splaceholder="[^"]*"/, ` placeholder="${attr(tag, 'data-ph-es')}"`));
  html = html.replace(/<[a-zA-Z][\w-]*\b[^>]*\sdata-al-es="[^"]*"[^>]*>/g, (tag) => tag.replace(/\saria-label="[^"]*"/, ` aria-label="${attr(tag, 'data-al-es')}"`));

  // Enlaces internos a la versión en español
  html = html.replace(/(\shref=")(\/[^"]*)"/g, (m, a, href) => {
    if (href.startsWith('//') || NOT_PAGES.test(href)) return m;
    const [, pathPart, rest] = href.match(/^([^?#]*)(.*)$/);
    return `${a}${esPath(pathPart || '/')}${rest}"`;
  });
  // Migas de pan en JSON-LD
  html = html.replace(/("item":")https:\/\/onsite-costarica\.com(\/[^"]*)"/g, (_, a, p) => `${a}${ORIGIN}${esPath(p === '/' ? '/' : p)}"`);
  return html;
}

const pages = [];
for (const file of walk(DIST.replace(/\/$/, ''))) {
  const html = readFileSync(file, 'utf8');
  const p = toUrlPath(file);
  if (p === '/404' || /<meta name="robots" content="noindex"/.test(html)) continue;
  const out = join(DIST, p === '/' ? 'es.html' : `es${p}.html`);
  mkdirSync(dirname(out), { recursive: true });
  writeFileSync(out, toSpanish(html));
  pages.push(p);
}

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
console.log(`i18n: ${pages.length} Spanish pages + sitemap.xml (${pages.length * 2} URLs)`);
