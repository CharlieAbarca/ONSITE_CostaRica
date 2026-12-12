# ONSITE Costa Rica · sitio web (Astro)

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # genera ./dist (lo sirve Cloudflare, ver wrangler.jsonc)
```

## Estructura
- `src/data/site.js` — contacto, servicios, planes, zonas, propiedades, opiniones (textos EN/ES).
- `src/data/posts.js` — artículos del blog.
- `src/pages/` — Home, About, Services, Areas, Plans, Blog, Contact (+ formulario "Request a Proposal").
- `src/components/` — piezas reutilizables (`T.astro` = texto bilingüe, `ProposalForm.astro`, etc.).
- `src/styles/global.css` — colores, tipografía y estilos compartidos.

## Idiomas
Cada texto lleva `data-en` / `data-es`. El botón EN/ES cambia el idioma y lo recuerda; la primera vez se usa el idioma del navegador.

## Formulario "Request a Proposal"
Sin configuración, al enviarlo se valida y se ofrece mandarlo por **WhatsApp** o **correo** con los datos ya escritos.
Para recibirlo directo en el correo, crea un formulario en un servicio como Formspree o Web3Forms y define la variable
`PUBLIC_FORM_ENDPOINT` con su URL al construir (`PUBLIC_FORM_ENDPOINT=https://formspree.io/f/xxxx npm run build`).

## Archivos fuente
`docs/originals/` guarda las fotos y el logo originales en alta resolución, y `docs/info/` los PDFs de referencia de cada servicio.
No se publican en el sitio: las versiones optimizadas (webp) están en `public/images/` y el texto de los servicios en `src/data/services.js`.
