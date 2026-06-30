# Rodrigo Faure — Escáner digital de procesos

Web profesional de servicios (software, automatización, datos e IA aplicada) para
profesionales y empresas. Sitio estático, premium y sobrio, con animaciones
contenidas y un concepto de "escáner de procesos".

- **Stack:** [Astro 5](https://astro.build) · [Tailwind CSS 4](https://tailwindcss.com) · [GSAP/ScrollTrigger](https://gsap.com) · Canvas 2D (escáner del hero)
- **Rendimiento (Lighthouse móvil):** Performance 98 · Accessibility 100 · Best Practices 100 · SEO 100
- **Sin JS / `prefers-reduced-motion`:** la web se ve completa igualmente (todas las animaciones tienen fallback).

---

## Requisitos

- Node.js **18.20+** (recomendado 20 o 22)

## Comandos

```bash
npm install      # instalar dependencias
npm run dev      # desarrollo en http://localhost:4321
npm run build    # build de producción → ./dist
npm run preview  # servir el build de producción localmente
```

## Estructura

```
src/
  pages/         index.astro · aviso-legal.astro · privacidad.astro
  layouts/       BaseLayout.astro   (SEO, Open Graph, JSON-LD, skip-link)
  components/    Hero, Problem, Solution, Services, Process, Differentiator,
                 UseCases, About, Contact, Nav, Footer, SectionHeader
  data/          site.ts            (TODO el contenido, desacoplado)
  scripts/       reveal.ts · scanner.ts · process.ts · contact.ts
  styles/        global.css         (tokens de diseño + utilidades de marca)
public/          og-image.png · favicon.svg · robots.txt
```

El contenido se edita en **`src/data/site.ts`** sin tocar los componentes.

---

## Antes de publicar (configuración pendiente)

1. **Formulario de contacto (Web3Forms).** Consigue una *access key* gratis en
   [web3forms.com](https://web3forms.com) con tu email y pégala en
   `src/data/site.ts` → `contact.web3formsKey`. Mientras sea el valor por
   defecto, el formulario mostrará un error al enviar.
2. **URL del sitio.** En `astro.config.mjs`, cambia `site` por tu dominio real
   (o la URL `*.vercel.app`). Afecta a los canonical y al sitemap.
3. **LinkedIn.** Pon tu URL real en `src/data/site.ts` → `site.linkedin`.
4. **Datos legales.** Completa NIF/domicilio en `src/pages/aviso-legal.astro` y
   el proveedor de datos en `src/pages/privacidad.astro` (RGPD).

---

## Deploy en Vercel

El proyecto es estático: Vercel detecta Astro automáticamente
(build `astro build`, salida `dist`). Incluye `vercel.json` con cabeceras de
seguridad y caché de assets.

### Opción A — Importar desde Git (recomendado)

1. Sube el repo a GitHub/GitLab/Bitbucket.
2. En [vercel.com/new](https://vercel.com/new), importa el repositorio.
3. Vercel rellena build y output solos. Pulsa **Deploy**.

### Opción B — Vercel CLI (sin Git)

```bash
npm i -g vercel
vercel          # primer deploy (preview)
vercel --prod   # deploy a producción
```

### Dominio propio

En el panel de Vercel: **Settings → Domains → Add**. Apunta el dominio según las
instrucciones (registro A/CNAME). Tras conectarlo, actualiza `site` en
`astro.config.mjs` con ese dominio y vuelve a desplegar.

---

## Notas

- **Fuentes** self-hosted (sin llamadas a Google Fonts): mejor privacidad y
  rendimiento.
- **Analítica (opcional):** si más adelante quieres métricas sin cookies,
  [Plausible](https://plausible.io) o [Umami](https://umami.is) encajan bien y
  evitan el banner de cookies.
- **Accesibilidad:** contraste AA, foco visible, navegación por teclado,
  `prefers-reduced-motion` y HTML semántico.
