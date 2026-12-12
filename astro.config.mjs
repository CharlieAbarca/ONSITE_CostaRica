import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://onsite-costarica.com',
  redirects: {
    '/contacto': '/contact',
    '/reserva': '/contact',
  },
});
