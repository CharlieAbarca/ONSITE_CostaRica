// Convierte el HTML de una página en inglés (con atributos data-es, ver T.astro)
// en su versión en español. Lo usa src/middleware.js para servir /es/... en
// desarrollo (npm run dev) y al generar el sitio (npm run build).
const ORIGIN = 'https://onsite-costarica.com';
const NOT_PAGES = /^\/(images|videos|_astro|es|src|node_modules|@[\w-]+)(\/|$)|^\/[^?#]*\.[a-z0-9]+([?#]|$)/i;

export const esPath = (p) => (p === '/' ? '/es' : '/es' + p);
const attr = (tag, name) => tag.match(new RegExp(`\\s${name}="([^"]*)"`))?.[1];

export function toSpanish(html) {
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

