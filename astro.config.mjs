import { defineConfig } from 'astro/config';

// URLs limpias sin barra final (/about), servidas como about.html.
// Las redirecciones 301 viven en public/_redirects (Cloudflare).
// La versión en español (/es/...) la genera scripts/i18n.mjs después del build.
export default defineConfig({
  site: 'https://onsite-costarica.com',
  trailingSlash: 'ignore',
  build: { format: 'file' },
});
