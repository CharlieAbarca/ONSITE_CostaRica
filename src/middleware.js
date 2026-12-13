import { defineMiddleware } from 'astro:middleware';
import { toSpanish } from './lib/i18n.js';

// /es/... renderiza la página en inglés (ver src/pages/es/[...path].astro)
// y aquí se traduce el HTML usando los atributos data-es.
export const onRequest = defineMiddleware(async (context, next) => {
  const p = context.url.pathname;
  const isEs = /^\/es(\/|\.html$|$)/.test(p);
  const res = await next();
  if (!isEs || !(res.headers.get('content-type') || '').includes('text/html')) return res;
  const html = toSpanish(await res.text());
  const headers = new Headers(res.headers);
  headers.delete('content-length');
  return new Response(html, { status: res.status, headers });
});
