# Blueprint — Rodrigo Faure · Escáner digital de procesos

> Generado por **The Architect** (fase de planificación). No es código todavía.
> Arquetipo: *Marketing / sitio de servicios para autónomo*. Una sola página larga + páginas legales.

---

## 0. Veredicto crítico (léelo primero)

El concepto es bueno y diferenciado. La metáfora del **escáner de procesos** es vendible, sobria y conecta de forma honesta tu pasado (radiólogo: leer imágenes, detectar lo que importa) con tu presente (software) **sin** caer en lo médico. Es de lo mejor del brief.

Pero hay cinco riesgos reales que, si no se controlan, te restan en vez de sumar:

1. **Demasiado contenido para una persona que empieza a pivotar.** 6 servicios + 4 cards de problema + before/after + 10 casos de uso + proceso de 5 pasos. Eso es una agencia, no un autónomo. El mensaje "hago de todo" mata la confianza más que la falta de un servicio. **Recomendación:** liderar con **3-4 servicios núcleo** y agrupar el resto; reducir casos de uso de 10 a **6** bien elegidos.
2. **El loader "Escaneando procesos…" es el mayor peligro de UX.** Un preloader que bloquea contenido daña LCP, SEO y cabrea al visitante recurrente. **Recomendación:** que sea una **entrada del hero** (≤1.2 s), **una vez por sesión**, saltable, y que **nunca bloquee** el contenido ni el scroll. Nada de pantalla negra obligatoria cada visita.
3. **La metáfora del "scan" en TODAS las secciones se vuelve gimmick.** Si cada bloque tiene su línea de escaneo, se hace lento y repetitivo. **Recomendación:** usar el scan con fuerza en **Hero + Proceso**, y en el resto reveals sobrios (fade/translate). El lujo es la contención.
4. **El servicio "Soluciones para salud" puede reabrir la puerta médica que quieres cerrar.** **Recomendación:** mantenerlo pero reformulado como *"criterio en entornos técnicos y regulados"* — es tu diferencial, pero no debe dominar ni ocupar imagen.
5. **El punto débil real para vender es la ausencia de pruebas.** Casos hipotéticos son honestos, pero un comprador quiere ver algo hecho. **Recomendación:** convertir **esta misma web en la prueba** ("esta web es un ejemplo de lo que construyo") y, si puedes, 1-2 mini-demos/prototipos reales (un dashboard de muestra, una automatización grabada en 20s). Esto sube conversión más que cualquier animación.

Todo lo demás del brief lo respeto y lo desarrollo abajo.

---

## 1. Visión y métricas de éxito

**Visión:** un sitio premium, sobrio y técnico que en 5 segundos comunique *"identifico fricciones en procesos reales y construyo soluciones digitales proporcionadas"*, transmitiendo criterio sin humo.

**Métricas de éxito (qué debe lograr la web):**
- Lighthouse ≥ 95 en Performance / SEO / Best Practices / Accessibility (móvil incluido).
- LCP < 2.0 s, CLS < 0.05, INP < 200 ms en 4G/móvil medio.
- Tasa de contacto: visitante → solicita análisis inicial (objetivo de conversión primario).
- "Comprensión en 5 s": un desconocido debe saber qué ofreces sin hacer scroll.
- Funciona y se ve premium **sin JS** (degradación elegante).

---

## 2. Arquitectura de secciones

Orden y propósito de cada bloque del one-pager:

| # | Sección | Propósito | Intensidad de animación |
|---|---------|-----------|--------------------------|
| 0 | Intro/entrada hero | Gesto de marca, ≤1.2s, 1x/sesión | Alta (controlada) |
| 1 | Hero | Qué hago + por qué soy distinto + CTA | **Alta** (escáner) |
| 2 | Problema | Empatía: el problema no es técnico | Media (reveal) |
| 3 | Solución | "Convierto fricción en sistema" + before/after | Media |
| 4 | Servicios | 3-4 núcleo + resto agrupado | Baja-media |
| 5 | Cómo trabajo | Proceso 01→05 | **Alta** (scan vertical) |
| 6 | Diferenciador | "Tecnología útil, sin humo" (tipografía grande) | Baja (impacto tipográfico) |
| 7 | Ejemplos / casos | 6 ejemplos posibles | Baja (hover) |
| 8 | Sobre mí | Credibilidad (médico = criterio, no tema visual) | Baja |
| 9 | CTA final | Conversión | Media |
| 10 | Footer | Datos, contacto, legal | Nula |
| — | /aviso-legal, /privacidad, /cookies | Obligatorio RGPD si hay formulario | Nula |

> **Nav:** barra fija minimalista (logo-texto "Rodrigo Faure" + ancla a Servicios/Proceso/Contacto + botón "Solicitar análisis"). Se compacta al hacer scroll.

---

## 3. Stack técnico recomendado (con rationale)

| Capa | Elección | Por qué (y por qué NO la alternativa) |
|------|----------|----------------------------------------|
| Framework | **Astro 5** | Sitio de contenido casi 100% estático: Astro envía **0 JS por defecto**, mejor LCP/SEO que Next o un SPA React. Permite "islands" de JS solo donde hay animación. Next.js sería sobreingeniería (no hay app, auth ni backend). |
| Estilos | **Tailwind CSS 4** | Tokens de diseño vía `@theme`, consistencia, sin CSS muerto. Rápido de iterar y mantener. |
| Animación scroll | **GSAP 3 + ScrollTrigger** | El estándar para scroll-scrub preciso (la línea de escáner). **Framework-agnostic**: no obliga a React (Framer Motion sí). Control fino y performante. |
| Smooth scroll | **Lenis** (~3 kb), opcional | Da el "tacto" premium. Se desactiva con `prefers-reduced-motion` y en móvil si hace falta. |
| Visual del hero | **Canvas 2D vanilla** | Partículas/etiquetas/líneas desorden→orden + línea de scan. Ligero, sin dependencia 3D. (Ver §7: **NO Three.js**.) |
| Iconos | **Lucide** vía `astro-icon` | Trazo fino, sobrio, coherente con la estética técnica. |
| Tipografía | **Fontsource** (self-hosted) | Sin llamadas a Google Fonts (privacidad RGPD + rendimiento). |
| Formulario | **Web3Forms** o **Resend + API route** | Estático puro: Web3Forms/Formspree (cero backend). Si deploy en Vercel: ruta API Astro + Resend (más control, dominio propio). |
| Analítica | **Plausible** o **Umami** | Sin cookies → **sin banner intrusivo**, cumple RGPD, ligero. |
| Deploy | **Vercel** / Netlify / Cloudflare Pages | Cualquiera sirve (estático). Vercel si quieres la API route de formulario. |
| Control de versiones | Git + GitHub | CI/CD automático con el deploy. |

---

## 4. Sistema visual

**Principios:** mucho aire, una sola familia de acento, bordes sutiles (1px, baja opacidad), grid de 12 columnas con márgenes generosos, ritmo vertical amplio (secciones de 120–160px de padding en desktop).

- **Espaciado:** escala 4px (4/8/12/16/24/32/48/64/96/128).
- **Radios:** 8–12px en cards, sutil.
- **Bordes/superficies:** cards = fondo +1 nivel de luminosidad + borde `rgba(255,255,255,.08)`.
- **Sombras:** casi nulas; la profundidad la dan luminosidad y borde, no sombras dramáticas.
- **Motif:** grid de puntos muy tenue de fondo, etiquetas tipo `// dato disperso` en mono, líneas de conexión finas.

---

## 5. Paleta de colores recomendada

**Recomendación principal: OSCURA** (encaja mejor con "escáner", el acento brilla más y se ve más premium-técnico). Documento ambas; eliges tú.

### Opción A — Oscura (recomendada)
```
--bg            #0B0E12   /* charcoal azulado casi negro */
--surface       #14181E   /* cards */
--surface-2     #1B212A
--border        rgba(255,255,255,0.08)
--text          #ECEEF1   /* blanco cálido */
--text-muted    #9AA3AD
--accent        #56C7D6   /* cyan técnico apagado */
--accent-strong #7FE0EC   /* variante para la línea de scan */
--accent-soft   rgba(86,199,214,0.12)  /* fondos/halos */
```

### Opción B — Clara
```
--bg            #F7F6F3   /* off-white cálido */
--surface       #FFFFFF
--border        rgba(10,15,25,0.10)
--text          #14181E   /* grafito/azul muy oscuro */
--text-muted    #5B6470
--accent        #0E7C8B   /* cyan profundo legible sobre claro */
--accent-soft   rgba(14,124,139,0.10)
```

Regla: **un solo acento**. El cyan se usa para el haz de escáner, estados activos, foco y CTA. Nada más compite.

---

## 6. Tipografía recomendada

Pareja sobria-técnica, todas gratuitas y self-hosted:

- **Display / titulares:** `Satoshi` (Fontshare) — geométrica, premium, neutral. *Alt:* `Geist`.
- **Cuerpo:** `Inter` — legibilidad impecable. *Alt:* `Geist`.
- **Mono (etiquetas del escáner, números de paso, micro-labels):** `IBM Plex Mono` o `Geist Mono` — da el toque "dato/sistema" sin gritar.

Escala tipográfica (clamp para fluidez):
```
Display XL  clamp(2.6rem, 6vw, 5rem)     /* hero */
H2          clamp(1.8rem, 3.5vw, 3rem)
H3          1.25–1.5rem
Body        1rem–1.125rem
Label/mono  0.8125rem, letter-spacing .04em, uppercase
```

---

## 7. Estrategia de animaciones + veredicto Three.js

### Veredicto Three.js: **NO.** ❌
- Lo que pides (puntos, líneas, etiquetas que pasan de desorden a flujo) es **2D**. Three.js añadiría ~150 kb+, complejidad WebGL, peor rendimiento en móvil y riesgo de "demo 3D sin sentido" — justo lo que NO quieres.
- **Canvas 2D vanilla** logra el mismo resultado: más ligero, más controlable, degrada a SVG estático en móvil/reduced-motion. Three.js solo se justificaría con profundidad/parallax 3D real, que contradice tu brief de sobriedad.

### Capas de animación
1. **Entrada hero (loader):** texto en mono que cicla *Escaneando procesos… → Detectando fricciones… → Ordenando información… → Solución digital*. ≤1.2 s, `sessionStorage` (1x/sesión), botón "saltar", no bloquea el render del hero detrás.
2. **Hero (Canvas):** ~40–60 partículas con etiquetas (`tareas repetitivas`, `datos dispersos`, `emails`, `hojas de cálculo`…) en estado disperso; una **línea de haz** las recorre y, a su paso, se reordenan hacia un flujo limpio con destinos (`automatización`, `dashboard`, `IA aplicada`, `documentación`). Loop lento + reacción sutil al scroll.
3. **Reveals de sección (ScrollTrigger):** aparición por fade + translate Y corto; las cards entran como "escaneadas" (clip-path/opacidad de izq. a der.) **solo** en Problema y Servicios.
4. **Proceso 01→05 (firma):** línea vertical de escaneo que baja; cada paso se "activa" (acento + número mono) cuando el haz llega. Scrub ligado al scroll.
5. **Diferenciador:** sin animación de partículas; impacto por **tipografía grande** y un sutil subrayado de acento que se dibuja al entrar.
6. **Micro-interacciones (CSS):** hover en cards (borde→acento, leve lift), foco visible accesible, CTA con leve halo. Opcional: botón "magnético" discreto.

### Reglas de oro
- **`prefers-reduced-motion: reduce`** → todo se vuelve fades mínimos o estático.
- **Móvil:** Canvas se sustituye por **SVG/imagen estática** del estado "ordenado"; scrubs reducidos; sin smooth-scroll si va justo.
- Animaciones **rápidas** (200–600 ms), con `ease` sobrio (power2/expo out). Nada rebota.
- Presupuesto: el JS de animación es un *island* diferido; no bloquea LCP.

---

## 8. Componentes necesarios

```
Layout / chrome
  BaseLayout.astro        (head, SEO, fonts, theme tokens)
  Nav.astro               (sticky, compacta en scroll)
  Footer.astro
  SkipLink.astro          (accesibilidad)

Hero
  Hero.astro
  ScannerCanvas (island)  (Canvas 2D + fallback SVG)
  IntroLoader (island)    (sessionStorage, skippable)

Secciones
  ProblemSection.astro    + Card.astro
  SolutionSection.astro   + BeforeAfter.astro
  ServicesSection.astro   + ServiceCard.astro
  ProcessSection.astro    + ProcessStep.astro + ScanLine (island)
  DifferentiatorSection.astro
  UseCasesSection.astro   + UseCaseCard.astro
  AboutSection.astro
  FinalCTA.astro
  ContactForm (island)    (validación + envío)

UI compartido
  Button.astro (primary/ghost)
  SectionHeader.astro (eyebrow mono + título)
  Reveal.astro (wrapper ScrollTrigger)
  DotGrid.astro (fondo sutil)
  Label.astro (etiqueta mono)
```

Contenido desacoplado en `src/content/` (servicios, casos, proceso) para editar texto sin tocar componentes.

---

## 9. Estructura de archivos

```
rodrigo_website/
├─ astro.config.mjs
├─ tailwind.config / @theme en CSS
├─ package.json
├─ tsconfig.json
├─ public/
│  ├─ favicon, og-image.png, robots.txt
│  └─ fonts/ (self-hosted)
├─ src/
│  ├─ pages/
│  │  ├─ index.astro
│  │  ├─ aviso-legal.astro
│  │  ├─ privacidad.astro
│  │  └─ api/contact.ts        (si Resend; opcional)
│  ├─ layouts/BaseLayout.astro
│  ├─ components/  (ver §8)
│  ├─ content/
│  │  ├─ services.json
│  │  ├─ usecases.json
│  │  └─ process.json
│  ├─ scripts/
│  │  ├─ scanner.ts            (Canvas 2D)
│  │  ├─ scroll.ts             (GSAP/ScrollTrigger setup)
│  │  └─ motion.ts             (reduced-motion guard)
│  ├─ styles/global.css        (@theme, tokens, base)
│  └─ lib/seo.ts
└─ BLUEPRINT.md
```

---

## 10. Contenido inicial por sección (copy listo, depurado)

Mantengo tu copy (es bueno y cumple "sin humo"), con ajustes de concisión.

**Hero**
- Eyebrow (mono): `// escáner digital de procesos`
- H1: **Del proceso desordenado a la solución digital clara.**
- Sub: Software, automatización, datos e IA aplicada para profesionales y empresas que necesitan herramientas útiles, procesos más simples y tecnología que se pueda usar de verdad.
- CTA: **Solicitar análisis inicial** · CTA2: Ver servicios

**Problema** — *Muchos problemas digitales no empiezan en la tecnología.* + 4 cards (tareas repetitivas / datos dispersos / procesos poco claros / herramientas infrautilizadas) tal cual tu brief.

**Solución** — *Mi trabajo es convertir fricción en sistema.* + before/after (manual·repetitivo·disperso·lento·poco visible → automatizado·ordenado·medible·documentado·sostenible).

**Servicios (reordenados, núcleo primero):**
1. Automatización de procesos
2. Desarrollo de software y herramientas internas
3. Dashboards y análisis de datos
4. IA aplicada a tareas reales
*(agrupado / secundario):* Soporte digital y documentación técnica · Criterio en entornos técnicos y regulados (salud incl.)

**Cómo trabajo** — 01 Escanear · 02 Detectar · 03 Diseñar · 04 Construir · 05 Acompañar (textos del brief).

**Diferenciador** — **Tecnología útil, sin humo.** Pocas palabras, tipografía grande.

**Ejemplos (6, recortado de 10):** automatizar reportes desde hojas de cálculo · dashboard de indicadores · conectar formularios/BBDD/documentos · documentación técnica comprensible · prototipo con IA para tareas repetitivas · ordenar procesos digitales de una pyme. *(Etiquetados como "ejemplos posibles", no casos de éxito.)*

**Sobre mí** — tu texto base; médico radiólogo = criterio y credibilidad, no protagonismo visual.

**CTA final** — *¿Tienes un proceso que podría funcionar mejor?* + Solicitar análisis inicial.

**Footer** — Rodrigo Faure · Software · Automatización · Datos · IA aplicada · Málaga, España · email · LinkedIn · enlaces legales.

---

## 11. SEO, accesibilidad y legal (mínimos no negociables)

- `<title>`, meta description, Open Graph + Twitter card, JSON-LD `ProfessionalService`/`Person`.
- Sitemap (`@astrojs/sitemap`), `robots.txt`, canonical, `lang="es"`.
- Imágenes con `width/height` (CLS), `loading="lazy"`, formato AVIF/WebP, `alt` descriptivos.
- Accesibilidad: contraste AA, foco visible, navegación por teclado, `prefers-reduced-motion`, landmarks semánticos, skip-link.
- **RGPD (España):** si hay formulario → **Aviso legal, Política de privacidad y (si analítica con cookies) cookies**. Recomiendo analítica sin cookies (Plausible/Umami) para evitar banner. Checkbox de consentimiento en el formulario.

---

## 12. Plan de implementación por fases

- **Fase 0 — Setup (0.5d):** Astro + Tailwind + tokens + fuentes + layout base + deploy "hola mundo" en Vercel.
- **Fase 1 — Esqueleto estático sin animación (1–1.5d):** todas las secciones con copy real y diseño responsive. *Debe verse premium ya sin JS.*
- **Fase 2 — Sistema de scroll y reveals (0.5d):** GSAP/ScrollTrigger, Reveal wrapper, reduced-motion.
- **Fase 3 — Escáner del hero (1d):** Canvas 2D desorden→orden + línea de scan + fallback SVG móvil.
- **Fase 4 — Proceso animado + loader (0.5d):** scan vertical 01→05; intro loader saltable 1x/sesión.
- **Fase 5 — Formulario + legal + SEO (0.5d):** envío real, aviso legal/privacidad, OG, sitemap, JSON-LD.
- **Fase 6 — Pulido y QA (0.5–1d):** Lighthouse, móvil real, accesibilidad, microcopy, performance budget.

*Total estimado:* ~5–6 días de trabajo efectivo. Cada fase termina en algo desplegado y revisable.

---

## 13. Checklist de calidad final

- [ ] Lighthouse móvil ≥95 en las 4 categorías; LCP <2s, CLS <0.05.
- [ ] Se entiende qué ofreces en 5 s sin scroll.
- [ ] Funciona y se ve bien **con JS desactivado**.
- [ ] `prefers-reduced-motion` respetado en todo.
- [ ] Móvil real (no solo devtools): animaciones simplificadas, sin jank, tap targets ≥44px.
- [ ] Un solo color de acento; sin elementos "robot/neón/cripto/stock médico".
- [ ] Copy sin frases vendehúmo (lista negra del brief verificada).
- [ ] Formulario: validación, estados de error/éxito, anti-spam, consentimiento RGPD.
- [ ] Legales publicados y enlazados.
- [ ] SEO: OG image se ve bien al compartir; sitemap; JSON-LD válido.
- [ ] Sin dependencias inútiles; bundle JS de animación diferido.

---

## 14. Skills de Claude Code recomendadas para el build
- `/run` y `verify` para arrancar y comprobar la web en navegador real.
- `/code-review` antes de cerrar fases.
- `claude-in-chrome` para screenshots/QA visual en móvil y desktop.

---

## 15. Preguntas antes de construir (las críticas van en el chat)
Ver el mensaje del chat: paleta, idioma, mecanismo de contacto, ambición del hero, datos reales (email/LinkedIn), dominio/deploy, y páginas legales.
