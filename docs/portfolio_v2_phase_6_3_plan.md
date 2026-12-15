# Fase 6.3 · Plan técnico — Identidad cromática dinámica e internacionalización ES/EN

Plan técnico para reemplazar el selector manual claro/oscuro por una identidad cromática vinculada al desplazamiento vertical e incorporar soporte bilingüe **ES / EN** sin degradar el rendimiento estático ni alterar la dirección editorial de Portfolio V2.

---

## 1. Arquitectura propuesta

### 1.1 Identidad cromática dinámica (Scroll-Driven)

Se elimina por completo el sistema de tema manual (`data-theme`, `portfolio-theme`, `prefers-color-scheme`, `ThemeSelect`, `app/theme.ts` y el script inline `themeBootstrap`).

#### Paradas cromáticas en portada (`/`, `/en`)

| Sección | Ancla DOM | Fondo (`--bg`) | Polaridad (`data-tone`) | Texto (`--text`) | Secundario (`--muted`) | Superficie (`--surface`) | Línea (`--line`) | Contraste texto / muted |
|---|---|---|---|---|---|---|---|---|
| **Hero** | inicio (`y = 0`) | `#EBEBEB` | `light` | `#111111` | `#4A4A4A` | `#DFDFDF` | `#BDBDBD` | 15.7:1 / 7.3:1 |
| **Proyectos** | `#proyectos` | `#AAAAAA` | `light` | `#0E0E0E` | `#262626` | `#9C9C9C` | `#666666` | 8.3:1 / 6.5:1 |
| **Perfil** | `#skills` | `#444444` | `dark` | `#F2F2F2` | `#CCCCCC` | `#383838` | `#6E6E6E` | 8.7:1 / 6.1:1 |
| **Contacto y Footer** | `#contacto` | `#0C0C0C` | `dark` | `#F2F2F2` | `#B5B5B5` | `#191919` | `#3D3D3D` | 17.5:1 / 9.5:1 |

#### Motor de interpolación (cero re-renders de React)

- **Reutilización de infraestructura:** se amplía `app/components/ScrollMotion.tsx` (junto con un módulo puro `app/chromatic.ts`) en lugar de crear un loop paralelo o estado en React.
- **Medición sin layout thrashing:** las posiciones verticales de referencia (`0`, `#proyectos`, `#skills`, `#contacto` y `maxScroll`) se cachean al montar, en `ResizeObserver` sobre `<main>` y en `resize`/cambio de ruta. Durante el `scroll` (listener `{ passive: true }`) solo se lee `window.scrollY` dentro de un único `requestAnimationFrame`.
- **Escritura mínima al DOM:** las variables CSS (`--bg`, `--surface`, `--surface-raised`, `--accent-soft`, `--line`, `--text`, `--muted`, `--accent`, `--on-accent`, `--orbit-invert`) se escriben sobre `document.documentElement.style` únicamente cuando cambia el nivel de gris cuantizado (evitando mutaciones redundantes).
- **Cruce de polaridad sin pérdida de contraste:**
  - Las superficies (`--bg`, `--surface`, `--surface-raised`, `--accent-soft`, `--line`) interpolan de forma continua y progresiva entre paradas.
  - La tinta (`--text`, `--muted`, `--accent`, `--on-accent`) **no interpola linealmente a través del gris medio** (lo que provocaría texto ilegible ~1.1:1 cerca de `#777777`). En su lugar, `:root[data-tone="light" | "dark"]` conmuta en el umbral perceptual de igual contraste (`rgb ≈ 116–118`, `#767676`, donde tanto `#0E0E0E` como `#F2F2F2` mantienen `> 4.15:1` y las curvas de `--muted` refuerzan contraste en los bordes). Una transición breve (`160ms`) limitada a tinta y bordes bajo `prefers-reduced-motion: no-preference` suaviza el cruce sin parpadeos.
- **Adaptación de componentes clave:**
  - **Navbar:** sigue usando `color-mix(in srgb, var(--bg) 88%, transparent)` + `backdrop-filter: blur(10px)` en escritorio y `var(--surface)` en móvil; se adapta automáticamente a cualquier punto del scroll.
  - **HeroOrbit:** reemplaza las reglas `data-theme` y `prefers-color-scheme` en `HeroOrbit.module.css` por `filter: invert(var(--orbit-invert, .94))`. En Hero (`#EBEBEB`) y su salida hacia Proyectos (`#AAAAAA`) conserva partículas oscuras de alto contraste sin alterar geometría ni Canvas.
  - **Global Spotlight y RouteCurtain:** `.global-spotlight` conmuta vía `:root[data-tone="dark"]`; `RouteCurtain` ya usa `var(--text)` / `var(--bg)` y hereda contraste máximo automáticamente; `color-scheme` sigue a `data-tone` (`light` / `dark`).
- **`prefers-reduced-motion: reduce`:** se desactiva la interpolación continua cuadro a cuadro y las transiciones CSS de color; se aplica la parada cromática discreta de la sección visible (vía `IntersectionObserver` o estado inicial) sin barridos continuos.
- **SSR / sin JS:** `:root` inicializa en la paleta del Hero (`#EBEBEB` / `#111111`, `data-tone="light"`), logrando cero parpadeo en el primer pintado.

#### Identidad cromática en páginas individuales de proyectos (`/proyectos/*`)

- **Propuesta:** superficie editorial fija en papel claro (`#EBEBEB`, tinta `#111111`, muted `#4A4A4A`, superficie `#DFDFDF`, línea `#BDBDBD`, `data-tone="light"`), coherente con la entrada del Hero.
- **Motivo:** prioriza la lectura técnica prolongada, evita fatiga visual y ofrece marco uniforme tanto para capturas oscuras (`Motor Explorer 3D`) como claras (`Mi medicación`, `DTF Sheet`). Al entrar desde `#proyectos` (`#AAAAAA`), `RouteCurtain` enmascara limpiamente el cambio hacia el caso y al volver a `/#proyectos`, `ScrollMotion` sincroniza de inmediato la paleta correspondiente a la posición de destino.

---

### 1.2 Internacionalización ES / EN

#### Evaluación de dependencias

- **Decisión: cero dependencias nuevas.** El proyecto maneja únicamente 2 idiomas (`es`, `en`), sin pluralización compleja ni ICU, y hoy mantiene solo `next`, `react` y `react-dom` en `dependencies`. TypeScript estricto (`satisfies` + tipos compartidos) garantiza paridad de claves en tiempo de compilación sin sumar peso al bundle ni riesgo de compatibilidad con Next.js 16.2.7 / React 19.2.4.

#### Estrategia de enrutamiento, SEO y cero parpadeo

Se adopta el patrón nativo de Next.js 16 App Router con segmento `[lang]` estático + `proxy.ts` (reemplazo vigente de `middleware.ts` en Next.js 16):

```
/                         ──(rewrite interno)──▶ /es
/proyectos/<slug>         ──(rewrite interno)──▶ /es/proyectos/<slug>
/en                       ─────────────────────▶ /en
/en/proyectos/<slug>      ─────────────────────▶ /en/proyectos/<slug>
```

- **Español predeterminado y URLs intactas:** `/` y `/proyectos/*` siguen siendo las URLs canónicas en español (no se rompe ningún enlace existente ni anclas `#proyectos`, `#skills`, `#contacto`, `#proceso`).
- **Inglés indexable y compartible:** `/en` y `/en/proyectos/*` se prerrenderizan estáticamente con `generateStaticParams` (`[{ lang: 'es' }, { lang: 'en' }]`), conservando el rendimiento estático y el LCP medido en Fase 6.
- **Persistencia sin parpadeo ni errores de hidratación:**
  - Cookie `portfolio-locale` (`es` | `en`, `Path=/; Max-Age=31536000; SameSite=Lax`).
  - `proxy.ts` solo intercepta rutas de página (excluyendo `_next/*`, `/projects/*`, `favicon.ico`, `robots.txt`, `sitemap.xml` y archivos con extensión).
  - Si un usuario con cookie `portfolio-locale=en` visita una ruta sin prefijo (`/` o `/proyectos/*`), `proxy.ts` redirige (307) a `/en...` antes de renderizar: **cero flash ES→EN y cero mismatch de hidratación**.
  - Si un usuario visita `/es` o `/es/...`, `proxy.ts` fija la cookie `es` y redirige a la ruta canónica sin prefijo (también garantiza funcionamiento sin JS).
- **SEO, `lang` y accesibilidad:**
  - `app/[lang]/layout.tsx` emite `<html lang="es-AR">` o `<html lang="en">` desde servidor.
  - `generateMetadata()` en layout y en cada caso genera `title`, `description`, `openGraph.locale` (`es_AR` / `en_US`), `alternates.canonical` y `alternates.languages` (`'es-AR'`, `'en'`, `'x-default'`).
  - `app/sitemap.ts` publica ambas variantes con `alternates.languages`.
  - Se conservan los IDs de anclas (`#contenido`, `#proyectos`, `#skills`, `#contacto`, `#proceso`) para no romper navegación ni historial al alternar idioma.
- **Selector ES/EN en la Navbar (`LanguageSelect.tsx`):**
  - Reemplaza a `ThemeSelect.tsx` en la tercera columna (`var(--nav-control)` = `44 × 44 px`), manteniendo una sola fila desde `320 px` sin comprimir los enlaces centrales.
  - Muestra el indicador tipográfico editorial del idioma (`ES` / `EN`), escribe la cookie al interactuar y navega a la ruta equivalente conservando el caso o ancla actual (`scroll={false}`), con `aria-label` dinámico y tooltip debajo de la barra.
- **Diccionarios estrictamente tipados (`app/i18n/`):**
  - `types.ts`: define `Locale = 'es' | 'en'` y la interfaz exacta del diccionario (`Dictionary`) + tipos localizados para `projects` y los 4 casos.
  - `es.ts` y `en.ts`: implementan `Dictionary` con `satisfies Dictionary`; cualquier clave faltante o divergente falla en `tsc --noEmit`.
  - Los diccionarios se consumen en **Server Components**; solo las cadenas mínimas necesarias (`ActiveSectionNav`, `GalleryControls`, `HomeLink`, `RouteCurtain`) pasan como props tipadas a las islas cliente.
  - `RouteCurtain` normaliza rutas sin prefijo `/en` para **no disparar la cortina** al cambiar de idioma en la misma página, conservándola intacta al entrar o salir de un caso.

---

## 2. Archivos afectados

### Nuevos

| Archivo | Propósito |
|---|---|
| `proxy.ts` | Rewrite `/`→`/es`, redirección por cookie `portfolio-locale=en`, normalización `/es`→`/` y exclusión estricta de assets estáticos. |
| `app/chromatic.ts` | Paleta de 4 paradas, cálculo puro de interpolación cromática, umbral de polaridad y paleta fija de casos. |
| `app/i18n/config.ts` | Constantes `locales`, `defaultLocale`, `localeCookieName`, `htmlLang` y `ogLocale`. |
| `app/i18n/routing.ts` | Helpers `isLocale`, `stripLocale`, `localizePath`, `isHomePath`, `switchLocalePath`. |
| `app/i18n/types.ts` | Tipos estrictos del diccionario general, proyectos y casos de estudio. |
| `app/i18n/es.ts` | Diccionario completo en español (portada, nav, UI, 4 proyectos y 4 casos). |
| `app/i18n/en.ts` | Diccionario completo en inglés (traducción fiel sin contenido inventado). |
| `app/i18n/index.ts` | `getDictionary(locale)` y `getProjects(locale)` tipados. |
| `app/components/Navbar/LanguageSelect.tsx` | Control `ES / EN` accesible con persistencia en cookie y navegación sin parpadeo. |

### Modificados / reubicados

| Archivo | Cambio |
|---|---|
| `app/layout.tsx` → `app/[lang]/layout.tsx` | Layout raíz parametrizado por `lang` con `generateStaticParams`, `generateMetadata` localizado, `<html lang>`, sin `themeBootstrap` ni `suppressHydrationWarning`. |
| `app/page.tsx` → `app/[lang]/page.tsx` | Pasa `locale` y diccionario a `Hero`, `Projects`, `Skills`, `Contact`. |
| `app/proyectos/*` → `app/[lang]/proyectos/*` | `ProjectCaseLayout.tsx`, `Case.module.css` y las 4 páginas (`dtf-sheet`, `motor-explorer-3d`, `mi-medicacion`, `gifs-app`) alimentados por diccionario + `generateMetadata` localizado. |
| `app/globals.css` | Eliminar `[data-theme="dark"]`, `@media (prefers-color-scheme: dark)` y `[data-theme-transition]`. Declarar base Hero (`#EBEBEB`), estados `:root[data-tone="light" \| "dark"]`, spotlight por `data-tone` y transición suave de tinta. |
| `app/components/ScrollMotion.tsx` | Integrar el motor cromático por scroll (`rAF`, caché de anclas con `ResizeObserver`, soporte `prefers-reduced-motion` discreto y paleta fija en `/proyectos/*`). |
| `app/components/Hero/HeroOrbit.module.css` | Quitar reglas de `data-theme`/`prefers-color-scheme`; usar `filter: invert(var(--orbit-invert, .94))`. |
| `app/components/Navbar/Navbar.tsx` y `Navbar.module.css` | Reemplazar `ThemeSelect` por `LanguageSelect`; adaptar estilos del botón derecho para `ES/EN` manteniendo 44×44 px y fila única desde 320 px. |
| `app/components/Navbar/ActiveSectionNav.tsx` | Recibir etiquetas y `locale` desde servidor; detección de portada/caso consciente de `[lang]`. |
| `app/components/Navbar/HomeLink.tsx` | Conservar comportamiento exacto de `LR.` en `/` y `/en`, más `aria-label` localizado. |
| `app/components/RouteCurtain.tsx` | Normalizar rutas con `stripLocale`, omitir cortina en cambio de idioma y mostrar título del proyecto en el idioma activo. |
| `app/components/Hero/Hero.tsx`, `HeroProjectCards.tsx` | Consumir textos desde diccionario (`HeroProjectCards` conserva su estructura y media queries). |
| `app/components/Projects/Projects.tsx`, `GalleryControls.tsx` | Consumir catálogo y etiquetas localizadas sin alterar carrusel sin peek ni ocultamiento de scrollbar. |
| `app/components/Skills/Skills.tsx`, `Contact/Contact.tsx`, `Footer/Footer.tsx`, `TechnologyTags.tsx` | Consumir textos y rutas localizadas desde diccionario. |
| `app/projects.ts` y `app/profile.ts` | Conservar datos estructurados compartidos (IDs, imágenes, URLs, tecnologías) desacoplados del copy localizado o exportados vía `app/i18n/`. |
| `app/sitemap.ts` | Incluir rutas ES y EN con `alternates.languages`. |
| `docs/portfolio_v2_design.md` y `docs/portfolio_v2_progress.md` | Actualizar documentación del sistema cromático, selector ES/EN y avance de Fase 6.3 al finalizar. |

### Eliminados

| Archivo | Motivo |
|---|---|
| `app/theme.ts` | Reemplazado por `app/chromatic.ts`. |
| `app/components/Navbar/ThemeSelect.tsx` | Reemplazado por `app/components/Navbar/LanguageSelect.tsx`. |

---

## 3. Riesgos y mitigaciones

| Riesgo | Impacto | Mitigación |
|---|---|---|
| **Caída de contraste en la transición `#AAAAAA` → `#444444`** | Texto ilegible si `--text` interpolara a gris medio. | Desacoplar polaridad de tinta (`data-tone`) del fondo; conmutar en el punto perceptual `#767676` y ajustar `--muted` en `#AAAAAA` (`#262626`) y `#444444` (`#CCCCCC`) para sostener WCAG AA. |
| **Desfase color/sección entre escritorio y móvil** | Proyectos ocupa ~1 viewport en escritorio horizontal y 4–5 en móvil vertical. | Anclar paradas a posiciones DOM medidas con `ResizeObserver` y recalcular en `resize`, nunca a porcentajes fijos del documento. |
| **Sobrecosto de estilo por evento de scroll** | Caída de FPS en móvil (CPU 4×). | Cuantizar el nivel de gris (entero 0–255), omitir escrituras sin cambio, leer solo `scrollY` en `rAF`, cero `setState` en React. |
| **Regresión en `RouteCurtain` o `HomeLink` al añadir `/en`** | Cortina disparándose al cambiar idioma o `LR.` fallando desde `/en/proyectos/*`. | Usar `stripLocale()` en ambos componentes; omitir cortina cuando cambia solo el locale. |
| **Interferencia de `proxy.ts` con assets estáticos o CV** | Bloqueo de imágenes WebP, descarga de PDF o `sitemap.xml`. | `matcher` negativo explícito excluyendo `_next`, `projects/`, `favicon.ico`, `robots.txt`, `sitemap.xml` y rutas con extensión. |
| **Compresión de la Navbar a 320 px** | Solapamiento de enlaces si el selector ES/EN supera 44 px. | Conservar el control dentro del slot `var(--nav-control)` (`44 × 44 px`) con tipografía compacta y tooltip inferior. |

---

## 4. Estrategia de implementación incremental

1. **Bloque 1 — Infraestructura cromática:** crear `app/chromatic.ts`, limpiar `globals.css` y `HeroOrbit.module.css` de `data-theme`/`prefers-color-scheme`, integrar el controlador en `ScrollMotion.tsx` (portada interpolada + casos en `#EBEBEB` + modo discreto con `prefers-reduced-motion`) y eliminar `app/theme.ts`.
2. **Bloque 2 — Núcleo i18n y enrutamiento:** crear `app/i18n/*` (`config`, `routing`, `types`, `es`, `en`, `index`) con traducción completa de portada, interfaz y los cuatro casos; crear `proxy.ts`; mover rutas a `app/[lang]/` con `generateStaticParams` y `generateMetadata`; actualizar `sitemap.ts`.
3. **Bloque 3 — Adaptación de navegación y componentes:** reemplazar `ThemeSelect.tsx` por `LanguageSelect.tsx`; conectar `Navbar`, `HomeLink`, `ActiveSectionNav`, `RouteCurtain`, `Hero`, `Projects`, `GalleryControls`, `Skills`, `Contact`, `Footer`, `TechnologyTags` y `ProjectCaseLayout` a los diccionarios y helpers de ruta.
4. **Bloque 4 — Validación y documentación:** ejecutar `npx tsc --noEmit`, `npm run lint` y `npm run build`; comprobar con Chrome/Playwright contraste y transiciones cromáticas en las 4 secciones + casos, `prefers-reduced-motion`, cambio ES/EN con persistencia al recargar, ausencia de errores de hidratación/consola, 320/390/1024/1440 px, no-peek del carrusel, `LR.`, `RouteCurtain` y SEO (`lang`, `canonical`, `hreflang`, OG); actualizar `docs/portfolio_v2_design.md` y `docs/portfolio_v2_progress.md` y guardar capturas de revisión en `build/screenshots/fase-6.3/`.

---

## 5. Decisiones para confirmar antes de implementar

1. **Páginas de casos (`/proyectos/*`):** superficie editorial fija en `#EBEBEB` (recomendada por legibilidad y contraste de capturas claras/oscuras) frente a oscurecimiento progresivo durante el scroll.
2. **Enrutamiento ES/EN:** rutas estáticas `/` (ES) + `/en` (EN) con cookie y `proxy.ts` (recomendada por SEO, `hreflang`, enlaces compartibles en inglés y 100% SSG) frente a SSR dinámico solo por cookie en las mismas URLs.
3. **Nombre de «Mi medicación» en inglés:** mantener el nombre propio de la app desplegada (`Mi medicación`, con todo el texto descriptivo en inglés) o traducir el título visible a `My Medication`.
4. **Etiqueta del CV en inglés:** el PDF actual está en español (`Laureano_Rosales_CV.pdf`); usar `Download CV` o `Download CV (ES)` sin crear un PDF ficticio.

---

## 6. Criterios de aceptación

- **Fondo dinámico:** la portada interpola suavemente `#EBEBEB` (Hero) → `#AAAAAA` (Proyectos) → `#444444` (Perfil) → `#0C0C0C` (Contacto/Footer) sin re-renders de React en scroll; texto, bordes, botones, iconos, Navbar, spotlight y `HeroOrbit` mantienen contraste WCAG AA en todo el recorrido; no existen restos de `ThemeSelect`, `data-theme` ni `prefers-color-scheme`; los casos muestran una identidad cromática coherente (`#EBEBEB`); `prefers-reduced-motion: reduce` evita barridos continuos.
- **Internacionalización ES/EN:** el selector `ES/EN` ocupa el lugar del antiguo selector de tema sin romper la barra a 320 px; español es el idioma predeterminado; la preferencia persiste entre recargas y visitas sin parpadeos ni warnings de hidratación; toda la portada, navegación, controles accesibles y los 4 casos están traducidos con diccionarios estrictamente tipados y sin dependencias externas; `<html lang>`, `<title>`, `<meta description>`, `canonical`, `hreflang`, Open Graph y `sitemap.xml` reflejan cada idioma.
- **No regresiones:** se conservan el diseño editorial, `HeroOrbit`, `RouteCurtain` (sin dispararse al cambiar idioma), galería sin peek ni scrollbar visible, comportamiento del logo `LR.`, contenido profesional verificado y build de producción limpio (`tsc`, `lint`, `next build`).
