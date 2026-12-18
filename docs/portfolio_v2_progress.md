# Portfolio V2 · Progreso

| Fase | Estado | Resultado |
|---|---|---|
| **0 · Auditoría** | Completada | Se documentaron la arquitectura, el sistema visual, los componentes reutilizables y las mediciones históricas. [Auditoría](portfolio_v2_audit.md) |
| **1 · Dirección artística y planificación** | Completada | Se aprobó el plan para el catálogo de cuatro proyectos y se definieron la composición del hero, la galería, las rutas de los casos y la cadencia de validación. [Plan](portfolio_v2_plan.md) |
| **2.0 · Preparación de recursos gráficos** | Completada | Se revisaron y clasificaron las 11 capturas. Se prepararon 10 WebP, dos portadas y las rutas estáticas para la medición inicial. |
| **Medición inicial previa a la Fase 2.1** | Completada | Una build de producción y cinco muestras por perfil. [Línea base del Hero](portfolio_v2_baseline.md) |
| **2.1 · Hero cinematográfico** | Completada | Tres planos en escritorio y una captura DTF estática en móvil. Comprobaciones focalizadas en Chrome. |
| **2.2 · Navbar flotante** | Completada | Barra centrada e indicador de sección activa con navegación por anclas. |
| **3 · Galería inmersiva** | Completada | Cuatro proyectos en orden editorial, con pista horizontal nativa en escritorio y lectura vertical en táctil. |
| **4 · Casos y stack tecnológico** | Completada | Cuatro casos conectados con un layout de servidor, tecnologías verificadas, metadatos y navegación desde la galería. |
| **5.1 · Refinamiento profesional y visual** | Completada | Presentación actualizada, Hero refinado, contador de galería y portada real de Mi medicación con datos ficticios. |
| **5.2 · Motion Design** | Completada | Secuencias coordinadas, control de puntero compartido y cortina de rutas refinada. |
| **6.3.1 · Identidad cromática dinámica** | Completada | Fondo interpolado en scroll (`#EBEBEB` → `#AAAAAA` → `#444444` → `#0C0C0C`) con contraste WCAG AA (`>= 4,60:1`), casos fijos en `#EBEBEB` y eliminación del tema manual. |
| **6.3.2 · Internacionalización ES/EN** | Completada | Rutas estáticas `[lang]` (`/` y `/en`), `proxy.ts` con prioridad de URL explícita, diccionarios tipados sin dependencias, selector `ES`/`EN` en navbar y SEO bilingüe. |

## Fase 2.0 · Inventario de capturas

La entrega contenía cinco capturas de Motor Explorer 3D, dos de Mi medicación y cuatro de DTF Sheet Builder Pro. Las rutas de la tabla son relativas a `public/projects/`. Los WebP conservan los píxeles de ancho y alto de sus PNG de origen.

| Archivo | Pantalla y uso previsto | Dimensiones | Bytes |
|---|---|---:|---:|
| `motor-explorer-3d/cover.webp` | Vista panorámica del motor Volkswagen V6. Portada para hero y galería. | 1903 × 902 | 88 758 |
| `motor-explorer-3d/engine-catalog.webp` | Catálogo de motores. Caso. | 1073 × 910 | 101 578 |
| `motor-explorer-3d/technical-blueprint.webp` | Plano técnico interactivo. Caso. | 1063 × 895 | 93 988 |
| `motor-explorer-3d/dohc-engine-simulator.webp` | Vista completa del simulador DOHC. Caso. | 1057 × 907 | 63 422 |
| `motor-explorer-3d/turbocharger-close-up.webp` | Primer plano del turbocompresor en el simulador. Detalle para el caso. | 1123 × 895 | 80 886 |
| `medication-checklist/cover.webp` | Calendario mensual anonimizado. Portada para hero y galería, y referencia visual para el caso. | 561 × 513 | 5 026 |
| `dtf-sheet/multi-design-sheet-editor.webp` | Editor con una plancha de varios diseños. Candidata para el hero de escritorio y la galería. | 1895 × 907 | 208 660 |
| `dtf-sheet/single-design-editor.webp` | Editor con un solo diseño. Caso. | 1905 × 909 | 112 582 |
| `dtf-sheet/layout-comparison.webp` | Comparación de distribuciones. Caso. | 768 × 834 | 60 600 |
| `dtf-sheet/sheet-configuration.webp` | Detalle de configuración de plancha. Caso. | 312 × 732 | 32 982 |

La captura heredada `dtf-plancha-final.webp` queda como candidata para el hero móvil por su composición vertical. Gifs App mantiene `gifs-buscador.webp` como captura de galería.

### Privacidad

- Se excluyeron ambos PNG originales de Mi medicación del directorio público. La captura del checklist y las notificaciones mostraba estados de uso, datos del último chequeo e identificadores de dispositivos. Se requiere una nueva captura de demostración para mostrar esa pantalla.
- El original del calendario contenía registros de cumplimiento y fechas asociadas. La portada WebP conserva la estructura de la interfaz y cubre con máscaras opacas los periodos y celdas asociados a registros, la fecha del detalle y los estados diarios. Se revisó visualmente el WebP resultante. La portada no incorpora datos de ejemplo nuevos.
- Los 11 PNG originales se conservaron con nombres descriptivos en `build/phase20-originals/`, fuera de `public/` y en un directorio ignorado por Git.

### Recursos estáticos y referencias

- **DTF Sheet Builder Pro y Gifs App.** El catálogo y el caso de DTF apuntan a `/projects/`. Se recuperaron de Git las tres capturas heredadas de DTF y el PNG histórico de Gifs App que faltaban en la carpeta de destino. El PNG histórico se conserva como recurso sin referencias activas.
- **HeroOrbit.** Se actualizaron las precargas y las referencias CSS de los fallbacks de escritorio y móvil.
- **CV.** El enlace de descarga y la comprobación de existencia usan la nueva ubicación dentro de `public/projects/`.
- **Otros recursos.** Se conservaron los SVG trasladados, sin referencias activas en la aplicación. Se comprobaron las rutas afectadas y se verificó que los 13 recursos heredados dentro de `public/projects/` coincidan byte por byte con la versión de Git.

## Fase 2.1 · Hero cinematográfico

- `app/projects.ts` incorpora DTF Sheet Builder Pro, Motor Explorer 3D, Mi medicación y Gifs App en ese orden. El caso DTF conserva su URL. `Projects.tsx` mantiene la selección anterior de la sección de proyectos mientras el nuevo catálogo alimenta el Hero.
- `Hero.tsx` y `Hero.module.css` reservan una columna para la escena a partir de 1024 px. `HeroProjectCards.tsx` genera los `picture` en servidor con dimensiones y `sizes`. Su módulo CSS aplica perspectiva, entrada y respuesta al puntero en capas distintas. Las fuentes secundarias no se solicitan por debajo de 1024 px.
- `HeroOrbit.module.css` coloca la órbita detrás de las capturas en escritorio. La geometría, el morphing, el ciclo adaptativo, la suspensión y el fallback se conservan.
- Chrome local sobre el servidor de desarrollo verificó claro y oscuro en 1440 × 900 y 390 × 844, el ancho de 320 px y ambos lados del corte de 1024 px. Las imágenes se decodificaron sin solapamientos con el contenido ni desbordamiento horizontal. En móvil solo se cargó la variante DTF del Hero. Se comprobó la respuesta y el restablecimiento del tilt con ratón, el movimiento reducido, el contenido esencial sin JavaScript y la pausa y reanudación del Canvas en escritorio y móvil. El caso DTF abrió y el PDF del CV respondió con HTTP 200. El recorrido no registró errores de consola.
- Las capturas quedaron en `build/portfolio-v2-hero-*.png`. La comparación de rendimiento con la línea base y la revisión en un teléfono físico quedan para la validación final.

## Fase 2.2 · Navbar flotante

- `Navbar.tsx` y su módulo CSS incorporan la marca LR., la superficie de cristal en escritorio y la variante opaca en móvil. Se conserva `ThemeSelect` y se coloca su tooltip debajo del control.
- `ActiveSectionNav.tsx` usa `IntersectionObserver` para detectar secciones bajo la barra y un listener de resize para recalcular los límites. Los enlaces nativos mantienen los fragmentos y el historial. `aria-current="location"` identifica la sección activa y Proyectos como sección padre en el caso DTF.
- `globals.css` y `Hero.module.css` comparten el espacio de la barra para calcular el margen de desplazamiento de las anclas y la altura mínima del Hero. `ScrambleText.tsx` y `ScrambleMotion.tsx` limitan el scramble de navegación al puntero fino.
- Chrome en servidor de desarrollo verificó los temas claro y oscuro a 1440 y 390 px, y la variante oscura a 320 px. Se comprobaron controles de al menos 44 × 44 px, foco visible, activación por teclado, encabezados visibles al abrir anclas, Atrás y Adelante, indicador durante el scroll, movimiento reducido y persistencia del tema. Proyectos quedó activo en el caso DTF y los enlaces siguieron funcionando sin JavaScript. También se comprobó Contacto al final de un viewport alto y al redimensionar.
- Las capturas individuales y el montaje `build/portfolio-v2-navbar-review.png` quedaron en el directorio local ignorado por Git.

## Fase 3 · Galería inmersiva

- `Projects.tsx` y su CSS Module muestran los cuatro proyectos de `app/projects.ts`. DTF abre con la captura panorámica del editor, Mi medicación usa la imagen anonimizada y Gifs App conserva su identificación como proyecto de curso. Las capturas mantienen sus proporciones y cargan de forma diferida. Las imágenes y los textos enlazan al caso DTF o a los destinos externos confirmados.
- `GalleryControls.tsx` concentra las flechas, el progreso, la detección de desbordamiento y el ajuste de foco. El scroll es nativo con ajuste por proximidad desde 1024 px con puntero fino. La rueda vertical sigue moviendo la página.
- La entrada reutiliza `Reveal`. La máscara, la inclinación de `MotionInteractions` y el parallax se aplican en capas distintas. `ScrollMotion.tsx` se reserva para navegadores sin scroll timelines y conserva la alternativa de relleno tipográfico existente.
- Chrome local verificó ambos temas a 1440 y 390 px, la composición vertical a 1280 px con puntero grueso y el desplazamiento nativo sin JavaScript a 1024 px. Se verificaron decodificación y proporciones, destinos de los cuatro proyectos, apertura del caso DTF, Tab y foco visible, flechas y extremos, progreso, resize, rueda vertical y movimiento reducido. La prueba de la alternativa de scroll confirmó que se retira al reducir el movimiento. El recorrido final no registró errores de consola.
- Las capturas individuales y el montaje `build/portfolio-v2-gallery-review.png` quedaron en el directorio local ignorado por Git.

## Fase 4 · Casos y stack tecnológico

- `ProjectCaseLayout` comparte cabecera, etiquetas, figuras, stack y navegación. DTF mantiene su URL, el contenido previo y `#proceso`. Se agregaron las cuatro capturas nuevas de DTF y las cuatro vistas secundarias de Motor Explorer 3D. Mi medicación usa únicamente el calendario anonimizado. Gifs App conserva su ficha breve de formación.
- `app/projects.ts` reúne los destinos y las tecnologías. DTF Sheet y Mi medicación se verificaron contra los manifiestos y la documentación de los checkouts locales `485b110` y `b610d9c`. Sus repositorios no respondieron al acceso anónimo y sus casos muestran solo el enlace a la aplicación. Para Motor Explorer 3D y Gifs App se verificaron los repositorios y sus demos declaradas. [Motor Explorer 3D](https://github.com/Laureanorosales/Motor-Explorer-3D) · [Gifs App](https://github.com/Laureanorosales/03-gifs-app)
- La galería incorpora de tres a cuatro etiquetas y enlaces a los casos, además de los destinos externos confirmados. El sitemap y la cortina usan el catálogo. La cortina muestra el número y título al navegar entre casos y «LR.» al volver a la galería.
- En Chrome local se verificaron las cuatro rutas, destinos externos, canonical, Open Graph, sitemap, navegación por teclado e historial, carga de las 14 imágenes y cortina con y sin movimiento reducido. Se revisaron claro y oscuro a 1440 y 390 px, y el contenido inicial sin JavaScript a 320 px. Las capturas se guardaron en `build/portfolio-v2-case-*.png` y el montaje en `build/portfolio-v2-cases-review.png`.

## Fase 5.1 · Refinamiento profesional y visual

- `app/profile.ts` comparte el título profesional y la descripción actualizados entre el Hero y los metadatos. «Explorar proyectos» lleva a la galería. Perfil explica el uso de agentes de programación en proyectos propios.
- La escena de escritorio separa los planos estáticos, amplía Motor Explorer 3D y ajusta la sombra según el plano. DTF sigue en primer plano y la variante móvil usa una sola tarjeta.
- La galería alinea el inicio de la pista con el título, compacta su espaciado y añade el contador `01 / 04`. El contador sigue el punto de ajuste más próximo. El progreso sigue el desplazamiento horizontal efectivo. Las etiquetas se ampliaron a 14 px y Gifs App conserva un título de menor escala.
- Mi medicación usa `public/projects/medication-checklist/cover-demo.webp` (576 × 626 px, 23 860 bytes) en el Hero de escritorio, la galería y su caso. Se capturó la aplicación real en un checkout local aislado, sin credenciales ni conexión a una base de datos. La sesión de Chrome usó exclusivamente registros ficticios y un calendario de agosto de 2030. La portada anonimizada histórica se conserva en `public/`.
- `AGENTS.md` establece `build/screenshots/fase-<número>/` para las capturas de revisión. La regla `/build` de `.gitignore` cubre esa carpeta y Git no lista capturas versionadas allí. El inventario de imágenes situadas directamente en `build/` devolvió cero archivos. En este checkout no hay capturas antiguas en esa ubicación que se puedan borrar.
- Chrome local verificó Hero y galería a 1440 y 390 px en ambos temas y revisó los anchos de 1024 y 320 px. Se confirmaron la alineación y ausencia de desbordamiento, el CTA por teclado, los cuatro estados del contador, los extremos y progreso, el foco al volver a un proyecto, los destinos de galería y casos y la carga de la portada ficticia. Las capturas útiles se guardaron en `build/screenshots/fase-5.1/`.

### Recursos pendientes

- La demo de Gifs App responde, pero la búsqueda devuelve HTTP 401 de Giphy. Mantener la captura vigente hasta disponer de una demo con búsquedas operativas o una captura real de resultados.
- Preparar capturas adicionales del checklist y las notificaciones de Mi medicación con datos ficticios si se amplía la galería del caso.
- Confirmar URLs públicas de código para DTF Sheet y Mi medicación si se decide enlazarlas en el portfolio.

## Fase 5.2 · Motion Design

- En el Hero, las entradas del nombre y las tarjetas tenían tiempos independientes y la opacidad sobre el contenedor 3D podía aplanar la perspectiva durante la entrada. Se sincronizaron las entradas con un ritmo compartido. La sombra y el fundido viven en el marco, y el parallax se aplica a una capa por plano. En móvil se centra la única captura DTF y se atenúa HeroOrbit detrás del texto. La órbita conserva su ciclo adaptativo y la suspensión fuera de vista.
- `MotionInteractions` comparte una muestra de puntero por cuadro entre spotlight, perspectiva, parallax y magnetismo. El desplazamiento magnético se aplica a las etiquetas interiores para conservar la geometría de los enlaces. `ScrambleMotion` se aplica solo al pasar un puntero fino por los enlaces seleccionados, con restablecimiento al salir.
- `Reveal` marca cada grupo una vez. Los estilos compartidos coordinan títulos, máscara de imagen, copia y etiquetas. La galería mantiene scroll horizontal nativo y usa una capa de parallax distinta del tilt. Perfil prolonga la progresión de tinta, con `ScrollMotion` como alternativa cuando faltan scroll timelines.
- `RouteCurtain` reutiliza el catálogo y anima la traslación con Web Animations API. Las navegaciones cliente no esperan a que termine la cortina. Las cargas directas y el movimiento reducido muestran el destino de inmediato.
- En Chrome local se verificaron escritorio y móvil en ambos temas, parallax por profundidad, pausa y reanudación de la órbita, tilt y reset, foco y cajas de activación estables, entrada de galería, tinta de Perfil y movimiento reducido en vivo. Se comprobaron navegación por teclado, enlaces directos, Atrás y Adelante, duración de cortina y contenido sin JavaScript. Las capturas quedaron en `build/screenshots/fase-5.2/`.
- La comparación con la línea base, la validación integral y la revisión en un teléfono físico quedan para la Fase 6.

## Fase 6 · Optimización y validación final

- Se corrigieron un error de tipos de `ActiveSectionNav`, cinco advertencias de lint, una navegación con fragmentos duplicados desde los casos, la cabecera de descarga del CV y la imagen Open Graph ausente en portada. TypeScript, lint, build estática y recorridos de producción pasaron. El repositorio no define una suite de aplicación versionada. Se reutilizó la comprobación local de movimiento y se amplió el recorrido con Playwright y axe-core.
- El diagnóstico atribuyó el coste sostenido al Canvas de HeroOrbit. Se precalcularon las fases fijas de sus partículas y se conservaron su geometría, efectos y suspensión. Se repitieron las comparaciones con cinco muestras por perfil y se registró una referencia Lighthouse.
- Se probaron las cinco rutas HTML en seis anchos y ambos temas, además de navegación, teclado, tacto emulado, movimiento reducido, carga sin JavaScript, SEO y privacidad. Se verificaron los destinos de las demos y los enlaces públicos de GitHub. Se confirmó Giphy HTTP 401 como incidencia externa. LinkedIn restringió la verificación automatizada. Sigue pendiente la revisión en un teléfono físico.
- Resultados, correcciones y recomendación en el [informe final](portfolio_v2_final_qa.md). Evidencias en `build/screenshots/fase-6/` y `build/reports/fase-6/`. La rama queda pendiente de revisión y aprobación final.

### Correcciones de galería y navegación

- La galería usa scroll horizontal nativo y CSS Scroll Snap. Sus tarjetas de 74 %, 82 % y 88 % de ancho y los márgenes negativos de la pista dejaban ver parte del proyecto siguiente. Cada tarjeta ahora ocupa el ancho completo en escritorio y encaja con el borde del área recortada. Se ocultó la barra nativa inferior y se conservaron los divisores editoriales, el contador, las flechas y la lista vertical móvil.
- La marca LR. ahora desplaza al tope en portada con scroll suave, o de inmediato si se prefiere movimiento reducido. Desde un caso usa la navegación cliente de Next.js, conserva la cortina y coloca la portada en el tope al llegar. El enlace tiene el nombre accesible «Volver al inicio».
- Pasaron TypeScript, lint focalizado y la prueba de Chrome con Playwright. Se comprobó el encaje de los cuatro proyectos con flechas, contador, foco y redimensionado a 1440 y 1024 px. A 390 y 320 px emulados se verificó la lista vertical sin desbordamiento. LR. respondió al clic, a Enter desde un caso y al toque en móvil. Se verificaron el tope, ambos modos de movimiento y la cortina. Las capturas quedaron en `build/screenshots/fase-6-fixes/`.

## Fase 6.3.1 · Identidad cromática dinámica

### Archivos creados, modificados y eliminados

- **Creado:** `app/chromatic.ts` (paradas `#EBEBEB`, `#AAAAAA`, `#444444`, `#0C0C0C`, cálculo de luminancia relativa WCAG 2.1, resolución de contraste mínimo y aplicación de variables CSS sobre `:root`).
- **Modificados:** `app/components/ScrollMotion.tsx`, `app/globals.css`, `app/layout.tsx`, `app/components/Hero/HeroOrbit.module.css`, `app/components/Navbar/Navbar.tsx`, `app/components/Navbar/Navbar.module.css`.
- **Eliminados:** `app/theme.ts`, `app/components/Navbar/ThemeSelect.tsx`.

### Decisiones técnicas

- **Contraste WCAG AA garantizado en todo el recorrido:** la polaridad (`data-tone="light" | "dark"`) se calcula comparando el contraste real contra `#000000` y `#FFFFFF` (cruce entre `#767676` y `#757575`). Las superficies (`--surface`, `--surface-raised`, `--accent-soft`) se desplazan suavemente cerca del cruce para no bajar de la luminancia de referencia, y un solver exacto ajusta `--text` y `--muted` para sostener un mínimo de `4,60:1` sobre todas las superficies en los 224 niveles de gris (`#0C0C0C` a `#EBEBEB`), sin interpolar tintas a través de gris medio.
- **Cero re-renders de React en scroll:** `ScrollMotion.tsx` cachea las posiciones de `#proyectos`, `#skills` y `#contacto` mediante `ResizeObserver` y `resize`, lee solo `window.scrollY` en `requestAnimationFrame` y escribe variables en `:root` únicamente cuando cambia el valor cuantizado.
- **Movimiento reducido y casos individuales:** con `prefers-reduced-motion: reduce` se desactiva la interpolación continua y se aplican paradas discretas por sección vía `IntersectionObserver`. Los casos individuales (`/proyectos/*`) mantienen superficie fija `#EBEBEB` (`data-tone="light"`).
- **Eliminación del tema manual:** se quitaron `ThemeSelect`, `themeBootstrap`, `data-theme`, `portfolio-theme` y `prefers-color-scheme`. La tercera columna de `Navbar` conserva el slot vacío de `44 × 44 px` (`.localeSlot`) reservado para el selector `ES/EN`.

### Comprobaciones realizadas

- Verificación matemática de `app/chromatic.ts` sobre los 224 niveles (`12..235`): contraste mínimo `4,60:1` en `--text` y `--muted` sobre `bg`, `surface`, `surfaceRaised` y `accentSoft`, y `16,87:1` en botones primarios (`--accent` / `--on-accent`).
- `npx tsc --noEmit`, `npm run lint` y `npm run build` sin errores ni advertencias (10 rutas estáticas generadas).
- Comprobación en Chrome headless contra `next start`: paradas exactas en portada (`#ebebeb`, `#aaaaaa`, `#444444`, `#0c0c0c`), reversibilidad al volver con `LR.`, parada discreta con `prefers-reduced-motion: reduce`, fondo fijo `#ebebeb` en `/proyectos/dtf-sheet` (tope y pie), vistas móviles (`390 × 844`) y cero errores de consola. Capturas guardadas en `build/screenshots/fase-6.3.1/`.

### Pendientes

- **Fase 6.3.2:** internacionalización `ES / EN` con rutas estáticas `[lang]`, `proxy.ts`, diccionarios tipados, selector `ES/EN` en `.localeSlot`, prioridad de URLs explícitas, nombre propio «Mi medicación» y etiqueta `Download CV (ES)`.
- **Fase 6.3.3:** auditoría completa (contraste integral, accesibilidad, rendimiento, revisión visual multiviewport y actualización final de `docs/portfolio_v2_design.md`).

## Fase 6.3.2 · Internacionalización ES/EN

### Archivos creados, modificados y reubicados

- **Creados:** `proxy.ts`, `app/i18n/config.ts`, `app/i18n/routing.ts`, `app/i18n/types.ts`, `app/i18n/es.ts`, `app/i18n/en.ts`, `app/i18n/index.ts`, `app/components/Navbar/LanguageSelect.tsx`.
- **Reubicados y localizados:** `app/layout.tsx` → `app/[lang]/layout.tsx`, `app/page.tsx` → `app/[lang]/page.tsx`, `app/proyectos/*` → `app/[lang]/proyectos/*` (`ProjectCaseLayout.tsx`, `Case.module.css`, `dtf-sheet`, `motor-explorer-3d`, `mi-medicacion`, `gifs-app`).
- **Modificados:** `app/projects.ts`, `app/sitemap.ts`, `app/components/Navbar/Navbar.tsx`, `app/components/Navbar/Navbar.module.css`, `app/components/Navbar/ActiveSectionNav.tsx`, `app/components/Navbar/HomeLink.tsx`, `app/components/ScrollMotion.tsx`, `app/components/RouteCurtain.tsx`, `app/components/Hero/Hero.tsx`, `app/components/Projects/Projects.tsx`, `app/components/Projects/GalleryControls.tsx`, `app/components/Skills/Skills.tsx`, `app/components/Contact/Contact.tsx`, `app/components/Footer/Footer.tsx`, `app/components/TechnologyTags.tsx`.

### Decisiones técnicas

- **Diccionarios nativos sin dependencias externas:** `app/i18n/es.ts` y `app/i18n/en.ts` implementan `Dictionary` con `satisfies`, validados en compilación por TypeScript estricto y consumidos en Server Components; solo las etiquetas mínimas pasan a las islas cliente (`ActiveSectionNav`, `GalleryControls`, `HomeLink`, `LanguageSelect`).
- **Rutas estáticas `[lang]` y `proxy.ts`:** `generateStaticParams` prerrenderiza las 15 rutas (`es` y `en` para portada y 4 casos). `proxy.ts` reescribe `/` y `/proyectos/*` a `/es/*` internamente, redirige `/es/*` (308) a las rutas canónicas sin prefijo para evitar indexación duplicada, honra la cookie `portfolio-locale=en` únicamente en el entrypoint raíz `/` (307 a `/en`), y da prioridad siempre a las URLs explícitas (`/en`, `/en/proyectos/*`, `/proyectos/*`). El `matcher` excluye `_next/*`, `/projects/*`, `favicon.ico`, `robots.txt`, `sitemap.xml` y archivos con extensión.
- **Selector `ES / EN` y continuidad visual:** `LanguageSelect.tsx` ocupa el slot de `44 × 44 px` en la navbar mostrando el código del idioma activo (`ES` / `EN`), persiste `portfolio-locale` y navega con `scroll: false` conservando ruta, consulta y fragmento. `RouteCurtain.tsx` compara rutas normalizadas con `stripLocale` para omitir la cortina cuando solo cambia el idioma. `ScrollMotion.tsx` usa `isHomePath` para mantener intacto el motor cromático de Fase 6.3.1 en `/` y `/en`, y el fondo fijo `#EBEBEB` en los casos.
- **Criterio de traducción:** nombres propios de proyectos conservados (incluido «Mi medicación»), etiqueta `Download CV (ES)` en inglés apuntando al PDF vigente, sin contenido profesional inventado.

### Comprobaciones realizadas

- `npx next typegen`, `npx tsc --noEmit`, `npm run lint` (0 errores, 0 advertencias) y `npm run build` (15 páginas estáticas/SSG + Proxy).
- Verificación HTTP sobre `next start`: `/` (200), `/` con cookie `en` (307 → `/en`), `/proyectos/dtf-sheet` con cookie `en` (200), `/en` y `/en/proyectos/dtf-sheet` con cookie `es` (200), `/es` y `/es/proyectos/dtf-sheet` (308 a rutas canónicas), `/projects/Laureano_Rosales_CV.pdf` (200 con `Content-Disposition`), `/projects/hero-orbit.webp`, `/robots.txt` y `/sitemap.xml` (200, con ES+EN y sin URLs `/es`).
- Verificación en Chrome headless: `html lang` (`es-AR` / `en`), `canonical`, `hreflang` (`es-AR`, `en`, `x-default`), `og:locale` (`es_AR` / `en_US`), conmutación ES↔EN desde portada y desde caso con persistencia de cookie, motor cromático y `LR.` en `/en`, navbar en una fila a `320 px` (`44 × 44 px`, sin desbordamiento) y cero errores de consola/hidratación. Capturas guardadas en `build/screenshots/fase-6.3.2/`.

### Pendientes

- **Fase 6.3.3:** auditoría integral (accesibilidad con axe-core, contraste en todos los viewports, rendimiento/LCP, verificación completa de los 4 casos en ambos idiomas y actualización final de `docs/portfolio_v2_design.md`).

## Fase 6.3.3.1 · Consistencia de internacionalización

### Decisión

- La cookie `portfolio-locale=en` se respeta tanto en `/` como en `/proyectos/*`. El español conserva URLs sin prefijo y el inglés usa `/en`. Las URLs explícitas siguen teniendo prioridad: `/en/*` nunca se redirige y `/es/*` normaliza a la ruta canónica fijando la cookie `es`.

### Cambios

- **Modificado:** `proxy.ts`. La redirección 307 por cookie inglesa dejó de limitarse a `/` y ahora aplica a toda ruta sin prefijo (`/` → `/en`, `/proyectos/<slug>` → `/en/proyectos/<slug>`), conservando la query string. El hash no llega al servidor y el navegador lo mantiene en la redirección. No se duplicó lógica: es una única rama que reemplaza la condición anterior.
- **Sin cambios:** `LanguageSelect.tsx`. Ya escribe la cookie antes de navegar, por lo que el cambio EN→ES desde un caso no entra en bucle con la nueva redirección; el `href` de respaldo sin JS (`/es/...`) sigue resolviéndose por el 308 que fija la cookie `es`.
- **Creado:** `scripts/i18n-proxy-check.cjs`, prueba HTTP contra `next start` (16 escenarios de ruta/cookie/código/Location más la cookie fijada por `/es`).

### Comportamiento
- Antes: cookie `en` + `/proyectos/x` → 200 en español. Ahora: 307 a `/en/proyectos/x`.
- Sin cambios: sin cookie o con `es` → 200; `/en/*` → 200; `/es/*` → 308; assets, `robots.txt` y `sitemap.xml` fuera del `matcher`.

### Comprobaciones
- `tsc --noEmit`, `npm run lint` y `npm run build` sin errores; `node scripts/i18n-proxy-check.cjs` con todos los escenarios OK.

### Pendientes
- Un enlace compartido en español abierto por alguien con cookie `en` aterriza en inglés (consecuencia deseada de la decisión). Fase 6.3.3 general sigue abierta.

### Prueba en navegador del selector ES↔EN (Chrome, `next start`)

Script: `scripts/i18n-browser-check.cjs` (Playwright con Chrome estable, contextos limpios, cookie inicial inyectada en `localhost`). Todos los casos pasaron; cero errores de consola.

| # | Inicio (cookie previa) | Acción | Resultado (URL / cookie / `html lang`) |
|---|---|---|---|
| 1 | `/proyectos/dtf-sheet#proceso` (`es`) | clic EN | `/en/proyectos/dtf-sheet#proceso` / `en` / `en`; sin redirecciones de documento |
| 1b | idem | Atrás | `/proyectos/dtf-sheet#proceso` / `en` / `es-AR`; sin redirección |
| 1c | idem | Adelante | `/en/proyectos/dtf-sheet#proceso` / `en` / `en`; sin redirección |
| 2 | `/en/proyectos/dtf-sheet#proceso` (`en`) | recarga | misma URL con hash / `en` / `en`; sin redirección. Sin hash: `/en/proyectos/dtf-sheet`, también estable |
| 3 | `/en/proyectos/gifs-app?x=1#contacto` (`en`) | clic ES | `/proyectos/gifs-app?x=1#contacto` / `es` / `es-AR`; sin redirecciones |
| 3b-d | idem | Atrás, Adelante, recarga | `/en/…?x=1#contacto` (`en`), luego `/proyectos/…?x=1#contacto` (`es-AR`); la recarga en ES queda en ES (cookie `es`); sin redirecciones |
| 4 | `/` (`en`) → 307 a `/en` | clic ES | `/` / `es` / `es-AR`; sin bucle (la única redirección es el 307 inicial) |
| 4b-c | idem | Atrás, Adelante | `/en` (`en`) y `/` (`es-AR`), cookie `es`; sin redirecciones nuevas |
| 5 | `/en/proyectos/dtf-sheet?x=1` (`en`), JavaScript desactivado | clic en el enlace de respaldo `/es/proyectos/dtf-sheet` | 308 a `/proyectos/dtf-sheet` / cookie `es` / `es-AR`. El respaldo descarta la query (`?x=1`), porque el `href` estático no la incluye |
| 6 | entrada directa `/proyectos/dtf-sheet?x=1#proceso` (`en`) | carga | 307 a `/en/proyectos/dtf-sheet?x=1#proceso` / `en` / `en`; el navegador conserva query y hash |

Observaciones:
- En una primera ejecución el caso 3 pareció fallar porque mi script esperaba una URL con comodín que coincidía con la URL inicial. Era un error de la prueba, no de la aplicación; se corrigió el script y el caso pasó.
- Atrás tras cambiar a inglés muestra la entrada de historial española con cookie `en` sin redirigir (navegación cliente). Una recarga en esa URL activaría el 307 a `/en/…`, que es la decisión de 6.3.3.1.
- Limitación conocida del respaldo sin JS: el `href` `/es/...` pierde query y hash (el hash lo conserva el navegador solo si el `href` lo incluye). No es una regresión.

## Corrección de `docs/portfolio_v2_design.md`

- Se reemplazaron la descripción del botón de tema, `portfolio-theme`, `prefers-color-scheme` y la tabla de variables claro/oscuro por la identidad cromática por scroll (paradas, `data-tone`, umbral de contraste, `prefers-reduced-motion`, casos fijos en `#EBEBEB`) y se añadió una sección breve de internacionalización.
- Se actualizaron también las menciones dependientes del tema manual: principios, enlaces y controles (ahora selector ES/EN), iconos sol/luna, accesibilidad (`aria-pressed`, `lang`) y referencias genéricas a «tema». No se cambiaron decisiones visuales ni la estructura general.

## Fase 6.3.3 · Auditoría (en curso)

### Paso 1 · Dependencias de desarrollo

Se agregaron dos `devDependencies` (no afectan al bundle ni a producción):

- **`playwright` (^1.66.0):** pruebas de navegador reproducibles dentro del repositorio (selector ES/EN, cookies, historial, medición de contraste y, después, la auditoría). Hasta ahora los scripts de `scripts/` importaban Playwright desde `../../DTF-Sheet-builder/node_modules`, un proyecto ajeno que no existe en otra máquina ni en CI. Se usa con el Chrome instalado (`channel: 'chrome'`), por lo que no se descargan navegadores adicionales.
- **`axe-core` (^4.14.1):** motor de la auditoría de accesibilidad de 6.3.3. Ya estaba en el árbol como dependencia transitiva de `eslint-plugin-jsx-a11y` (4.12.0); declararlo explícitamente fija la versión que usamos y deduplica ambas (4.14.1).

Verificación: `package-lock.json` actualizado (solo `axe-core` 4.12.0 → 4.14.1 y `playwright`/`playwright-core` 1.66.0 nuevos) y `npm ci` desde cero en un directorio limpio, con `package.json` y lockfile solamente, instaló sin errores y ambos paquetes cargan. `npm audit` reporta 18 vulnerabilidades en dependencias transitivas ajenas a estos paquetes (p. ej. `zod`); no se tocaron.

### Paso 2 · Scripts con Playwright del repositorio

- `scripts/i18n-browser-check.cjs` ahora hace `require('playwright')` (paquete instalado en el repo) en lugar de la ruta a `DTF-Sheet-builder`. `scripts/i18n-proxy-check.cjs` no tenía dependencias.
- Se volvieron a correr ambos contra `next start` (puerto 3113): proxy, 16 escenarios y cookie `es` en `/es`, todo OK; navegador, 14 resultados idénticos a los registrados en 6.3.3.1 (URL, cookie, `lang` y redirecciones).

### Paso 3 · Medición de contraste de bordes de controles (sin cambios de color)

Script: `scripts/contrast-controls.cjs` (Chrome vía Playwright, viewport 1440 × 900, `next start`). Se posiciona el scroll exactamente en las cuatro anclas de `ScrollMotion` (los extremos de cada transición), se leen los estilos computados y se compone cada borde y relleno sobre el fondo real que tiene detrás. «Exterior» es el fondo adyacente al control. Criterio: borde frente al exterior ≥ 3:1 (WCAG 1.4.11).

| Elemento | Hero (`#EBEBEB`) | Proyectos (`#AAAAAA`) | Perfil (`#444444`) | Contacto (`#0C0C0C`) | ¿3:1? |
|---|---|---|---|---|---|
| Barra de navegación (borde) | `#9F9F9F` · 2,22:1 | `#6D6D6D` · 2,23:1 | `#828282` · 2,53:1 | `#4A4A4A` · 2,21:1 | NO |
| Botón secundario `.button` (borde) | `#9F9F9F` · 2,22:1 | `#6D6D6D` · 2,23:1 | `#828282` · 2,53:1 | `#4A4A4A` · 2,21:1 | NO |
| Flecha de galería «siguiente» (borde) | `#9F9F9F` · 2,22:1 | `#6D6D6D` · 2,23:1 | `#828282` · 2,53:1 | `#4A4A4A` · 2,21:1 | NO |
| Etiqueta tecnológica (borde) | `#9F9F9F` · 2,22:1 | `#6D6D6D` · 2,23:1 | `#828282` · 2,53:1 | `#4A4A4A` · 2,21:1 | NO |
| Marco de captura `.plane` (borde) | `#9F9F9F` · 2,22:1 | `#6D6D6D` · 2,23:1 | `#828282` · 2,53:1 | `#4A4A4A` · 2,21:1 | NO |
| Flecha «anterior» deshabilitada (borde, opacidad .5) | `#C5C5C5` · 1,45:1 | `#8C8C8C` · 1,46:1 | `#636363` · 1,62:1 | `#2B2B2B` · 1,38:1 | NO (inactiva, exenta por 1.4.11) |
| Botón primario `.button-primary` (borde = relleno) | `#111111` · 15,84:1 | `#111111` · 8,13:1 | `#F2F2F2` · 8,70:1 | `#F2F2F2` · 17,47:1 | sí |
| Selector ES/EN | sin borde; texto 15,84:1 | sin borde; texto 8,13:1 | sin borde; texto 8,70:1 | sin borde; texto 17,37:1 | n/a |

Fondo exterior de todos los controles con borde: el `--bg` de la parada (en Contacto la lectura compuesta es `#0D0D0D`, diferencia de un nivel por la capa de luz ambiental). Relleno (`--surface`) frente al exterior: 1,12 / 1,15 / 1,24 / 1,11:1, por lo que el relleno tampoco basta por sí solo para delimitar los controles.

Barrido continuo de `--line` con `resolvePalette()` en los 224 niveles de gris entre las paradas: peor contraste frente a `--bg` 2,20:1 (gris 234, cerca del Hero) y frente a `--surface` 1,90:1 (gris 159). Los 224 niveles quedan por debajo de 3:1 frente a `--bg`.

Conclusión de la medición: ningún borde de control definido por `--line` alcanza 3:1 en ninguna parada ni en el tramo intermedio; solo el botón primario (que usa `--accent`) cumple. Esto confirma la hipótesis anotada en `docs/portfolio_v2_design.md`. Los controles conservan texto con contraste ≥ 4,6:1, por lo que su contenido se lee; el incumplimiento se refiere a la identificación del límite del componente. **No se modificó ningún color.** Cualquier ajuste (variable propia para bordes de componentes o relleno con mayor diferencia) queda a la espera de aprobación.

### Paso 4 · Texto del botón secundario en el cruce de polaridad

**Problema.** `.button` declaraba `transition: background-color 180ms, border-color 180ms, color 140ms, transform 180ms`. La paleta cambia de forma instantánea en el cruce de polaridad (gris 117, `data-tone`), pero esas transiciones hacen que el botón se quede atrás unos cuadros: el texto pasaba por grises medios sobre un relleno gris medio y el borde podía caer a 1,03:1.

**Cambio.** En `app/globals.css`, la transición de `.button` queda solo en `transform 180ms` (movimiento del hover), bajo `prefers-reduced-motion: no-preference`. Se quitaron `background-color`, `border-color` y `color`. El hover sigue funcionando: subrayado y desplazamiento de 2 px sin transición de color; el cambio de relleno al pasar el puntero es nulo (`--surface` a `--surface`). El selector global `a { transition: color 140ms }` no vuelve a aplicar al botón porque la regla `.button` declara `transition` completa.

**Medición** (`scripts/contrast-crossing.cjs`, Chrome 1440 × 900, 401 pasos de scroll de 6 px sobre la portada, contraste del texto del botón secundario contra su relleno, valores computados reales):

| | Mínimo del contraste de texto en todo el recorrido |
|---|---|
| Antes | **1,04:1** (transitorio en el cruce) |
| Después | **5,09:1** (≥ 4,6:1 en los 401 pasos, incluidos los 46 de la franja de gris 100–135) |

Con `prefers-reduced-motion: reduce` el mínimo es 7,05:1 (cambio discreto). `tsc`, `lint` y `build` pasan.

### Paso 5 · Token `--control-line` (bordes de controles con piso de 3:1)

**Token.** `--control-line` es el borde de los controles, con piso de 3:1. Se calcula en `resolvePalette()` (`app/chromatic.ts`, campo `controlLine`) con el solver existente `ensureContrast`: parte del valor de `--line` y lo desplaza hasta 3,05:1 (3:1 + margen por redondeo de 8 bits y por la capa de luz ambiental, que sube un nivel el fondo en Contacto) frente al peor de `--bg` y `--surface`. Se escribe en `:root` en la misma llamada que `--text` y `data-tone` (`applyPaletteToRoot`), de modo que cambia en el mismo punto que la polaridad. `app/globals.css` fija los dos extremos como valor inicial (`:root` = `#7D7D7D`, `:root[data-tone="dark"]` = `#666666`).

| Punto | `--bg` | `data-tone` | `--line` (sin cambio) | `--control-line` | Contraste vs `--bg` / `--surface` |
|---|---|---|---|---|---|
| Hero | `#EBEBEB` | light | `#9F9F9F` | `#7D7D7D` | 3,45 / 3,09 |
| Proyectos | `#AAAAAA` | light | `#6D6D6D` | `#4F4F4F` | 3,53 / 3,06 |
| Cruce, lado claro | gris 118 | light | `#424242` | `#2C2C2C` | 3,07 / 3,63 |
| Cruce, lado oscuro | gris 117 | dark | `#B4B4B4` | `#D3D3D3` | 3,08 / 3,78 |
| Perfil | `#444444` | dark | `#828282` | `#909090` | 3,05 / 3,79 |
| Contacto | `#0C0C0C` | dark | `#4A4A4A` | `#666666` | 3,41 / 3,06 |

Barrido de los 224 niveles entre paradas: `--control-line` mínimo 3,05:1 (0 niveles bajo 3:1); `--line` decorativa mínimo 2,20:1, sin cambios. Salto máximo entre niveles contiguos de la misma polaridad: 2 niveles de gris.

**Dónde se aplica** (solo `border` de estos elementos): barra de navegación (`Navbar.module.css` `.inner`), botón secundario (`.button` en `globals.css`), flechas de la galería (`Projects.module.css` `.controls button`), etiquetas tecnológicas (`TechnologyTags.module.css`), marco de captura de la galería (`Projects.module.css` `.plane`). La captura de los casos (`Case.module.css` `.figure img`) conserva `--line`. Siguen con `--line`: divisores, bordes superiores, tarjetas decorativas del hero, tooltip del selector, botón deshabilitado. El botón primario y el selector ES/EN no se tocaron.

**Tabla antes y después** (borde contra fondo exterior, `scripts/contrast-controls.cjs`, Chrome 1440 × 900):

| Elemento | Hero antes → después | Proyectos | Perfil | Contacto |
|---|---|---|---|---|
| Barra de navegación | 2,22 → **3,45** | 2,23 → **3,53** | 2,53 → **3,05** | 2,21 → **3,41** |
| Botón secundario | 2,22 → **3,45** | 2,23 → **3,53** | 2,53 → **3,05** | 2,21 → **3,41** |
| Flecha de galería «siguiente» | 2,22 → **3,45** | 2,23 → **3,53** | 2,53 → **3,05** | 2,21 → **3,41** |
| Etiqueta tecnológica | 2,22 → **3,45** | 2,23 → **3,53** | 2,53 → **3,05** | 2,21 → **3,41** |
| Marco de captura `.plane` | 2,22 → **3,45** | 2,23 → **3,53** | 2,53 → **3,05** | 2,21 → **3,41** |
| Flecha «anterior» deshabilitada (opacidad .5) | 1,45 → 1,74 | 1,46 → 1,78 | 1,62 → 1,80 | 1,38 → 1,69 |
| Botón primario | 15,84 | 8,13 | 8,70 | 17,47 (sin cambio) |
| Selector ES/EN | sin borde | sin borde | sin borde | sin borde (sin cambio) |

Los únicos valores bajo 3:1 son los de la flecha deshabilitada, un componente inactivo exento por 1.4.11. Los divisores decorativos quedan en 2,2:1.

**Cruce de polaridad.** `scripts/contrast-crossing.cjs` recorre el scroll de 6 en 6 px (401 pasos) leyendo los valores computados reales: el tono cambia una sola vez, en gris 117 (`scrollY` ≈ 990 en 1440 × 900), y en los 46 pasos de la franja de gris 100–135 el borde de barra, botón, flecha, etiqueta y marco se mantiene ≥ 3,05:1. Con `prefers-reduced-motion: reduce` el cambio es discreto (a gris 68) y también se mantiene ≥ 3,05:1.

**Transición.** El pedido mencionaba la transición de 160 ms de la tinta, pero esa transición solo figura en el plan de la fase y nunca se implementó (la tinta conmuta sin transición). `--control-line` tampoco tiene transición, por coherencia con la tinta y para no pasar por grises medios. El parpadeo que se detectó al medir (borde y texto de `.button` quedando atrás por sus transiciones) se corrigió aparte en el Paso 4.

**Qué cambia visualmente.** Solo el borde de seis elementos: en Hero y Proyectos pasa a un gris más oscuro (de `#9F9F9F`/`#6D6D6D` a `#7D7D7D`/`#4F4F4F`), en Perfil y Contacto a un gris más claro (de `#828282`/`#4A4A4A` a `#909090`/`#666666`). Fondos, rellenos, texto, divisores, botón primario, selector ES/EN, geometría y la galería (más allá del borde) no cambian.

**Verificación.** `npx tsc --noEmit` y `npm run build` sin errores; `npm run lint` pasa tras excluir `scripts/**` en `eslint.config.mjs` (igual que `build/**`): desde que los scripts `.cjs` entraron al repo, ESLint marcaba `no-require-imports` en ellos, sin que lo hubiera detectado. Capturas (ignoradas por git) en `build/screenshots/fase-6.3.3/`: las cuatro paradas a 1440 y a 390 (hero y proyectos en claro, perfil y contacto en oscuro, porque la polaridad la fija el scroll) y el cruce de polaridad (antes/después y zoom de la barra). Scripts nuevos: `scripts/contrast-crossing.cjs` y `scripts/capture-controls.cjs`.

### Paso 6 · axe-core

Solo medición: no se modificó código, CSS ni contenido.

**Verificación previa de commits.** Con `git worktree add` en un directorio temporal, `npm ci && npm run build` terminó con código 0 en `d1e1ded` (D) y en `b36a9f3` (E), cada uno por separado. Los worktrees se borraron (`git worktree list` muestra solo el principal).

**Método.** axe-core 4.14.1 (`node_modules/axe-core/axe.min.js`, inyectado con Playwright en Chrome 1440 × 900 contra `next start`). Reglas: `wcag2a`, `wcag2aa`, `wcag21a`, `wcag21aa` y `wcag22aa`, incluida `color-contrast`. Diez rutas: `/`, `/en` y los cuatro casos en cada idioma. En `/` y `/en` se midió en las cuatro paradas con scroll a las anclas exactas (mismas fórmulas que `scripts/contrast-controls.cjs`: Hero `#EBEBEB`, Proyectos `#AAAAAA`, Perfil `#444444`, Contacto `#0C0C0C`); los casos, una sola vez (fondo fijo `#EBEBEB`). Reporte completo en `build/reports/fase-6.3.3/axe-report.json`, resumen con tablas en `build/reports/fase-6.3.3/axe-resumen.md` y capturas de los nodos con violación en `build/screenshots/fase-6.3.3/axe/` (todo ignorado por git). El script de la corrida vive fuera del repositorio; si se quiere repetir, hay que versionarlo.

**Violaciones confirmadas: 1 regla distinta, 2 nodos, en las 10 rutas** (idéntica en cada parada y en cada idioma). Ninguna es de contraste: `color-contrast` no reporta ninguna violación.

| Regla | Impacto | Nodo | Qué pasa |
|---|---|---|---|
| `label-content-name-mismatch` (WCAG 2.5.3 Etiqueta en el nombre, A) | serious | `.Navbar-module__…__brand` (`LR.`) | Texto visible «LR.»; nombre accesible «Volver al inicio» / «Back to top», que no contiene el texto visible. |
| `label-content-name-mismatch` (2.5.3) | serious | `.Navbar-module__…__localeButton` | Texto visible `ES` o `EN` (idioma activo); nombre accesible «Cambiar idioma a inglés» / «Switch language to Spanish», que no contiene el código visible. |

Totales por ruta (reglas distintas / nodos por parada): `/`: 1 / 2; `/en`: 1 / 2; los ocho casos: 1 / 2 cada uno. Total: 10 rutas con 1 violación (2 nodos) cada una. Las capturas `inicio-hero-label-content-name-mismatch-1.png` y `-2.png` (y sus equivalentes por ruta) muestran los dos controles.

**Pendientes de revisión manual (incomplete, no resueltos por axe).**

| Regla | Dónde | Motivo según axe | Qué revisar |
|---|---|---|---|
| `color-contrast` (4 nodos por parada, todas las paradas de `/` y `/en`; 1 en cada caso) | flechas ↗ ↓ → de «Explorar proyectos», «Descargar CV», indicador de scroll y flecha «Proyecto siguiente» (`span[aria-hidden]`); en los casos, la flecha del enlace al siguiente caso | «Solo caracteres no textuales» | Son símbolos decorativos ocultos a lectores de pantalla. Si se consideran gráficos de interfaz, deben cumplir 3:1; verificar a mano su color frente a cada fondo. |
| `color-contrast` (2 nodos por parada) | `#proyectos-titulo > .fill-ink` y `#perfil > .fill-ink` (títulos con relleno progresivo de tinta) | Fondo con degradado | El texto cambia de color con el scroll. Comprobar su contraste en el estado inicial, intermedio y final del relleno. |
| `color-contrast` (solo parada Proyectos) | enlace «Contacto» de la barra (scramble) y texto del selector ES/EN | El fondo contiene un nodo de imagen | La barra translúcida queda sobre las capturas del hero; medir a mano con las capturas detrás. |
| `color-contrast` (solo parada Proyectos) | `.Hero-module__…__intro` | Solapado por otro elemento | El texto de presentación del hero es cruzado por la escena/órbita decorativa; verificar su legibilidad en esa posición del scroll. |
| `label-content-name-mismatch` (2 nodos por parada) | botones «Proyecto anterior» y «Proyecto siguiente» de la galería | No se puede determinar si el texto visible forma parte del nombre | El texto visible es una flecha (símbolo). Confirmar a mano que 2.5.3 no aplica o ajustar el nombre. |

Solo hay un caso de `color-contrast` incompleto en cada página de caso (la flecha de «siguiente caso»), y la medición de contraste de texto del resto de cada página de caso no arrojó ni violación ni duda.

**No se corrigió nada.** Los dos hallazgos confirmados quedan a la espera de decisión (la corrección típica es incluir el texto visible en el nombre accesible, p. ej. «LR. · Volver al inicio» y «EN · Cambiar idioma a inglés»).

### Paso 7 · nombre accesible de la marca y del selector de idioma

Corrige las dos violaciones confirmadas del Paso 6 (`label-content-name-mismatch`, WCAG 2.5.3 «Etiqueta en el nombre»). Solo cambia texto accesible, sin cambios visuales.

- Los `aria-label` salen de los diccionarios (`nav.homeAriaLabel` y `nav.language.switchLabel`), así que se cambiaron ahí y no en `HomeLink.tsx` ni `LanguageSelect.tsx`.
  - Marca: «LR. · Volver al inicio» / «LR. · Back to top» (se conservó la redacción inglesa que ya existía).
  - Selector: «ES · Cambiar idioma a inglés» / «EN · Switch language to Spanish».
- Ajuste posterior: el `aria-label` inglés de la marca pasó a «LR. · Back to home» (el destino es la portada, no solo el tope de la página). El texto español no cambió.
- El `title` del selector (`nav.language.tooltip`: «Switch to English» / «Cambiar a español») es un texto distinto del `aria-label`; no se tocó.
- Verificación: `npx tsc --noEmit`, `npm run lint` y `npm run build` terminan con código 0.
- axe-core 4.14.1 con los mismos parámetros del Paso 6 (10 rutas, portada en las cuatro paradas, mismas etiquetas WCAG) contra `next start`: **0 violaciones en las 10 rutas**, y 0 de `label-content-name-mismatch` confirmadas.
- Incomplete sin cambios respecto del Paso 6: 35 nodos por portada (`/` y `/en`) y 1 por caso. Siguen en revisión manual: flechas decorativas, títulos con tinta, barra translúcida e intro del hero, además de las flechas «Proyecto anterior»/«siguiente» de la galería (`label-content-name-mismatch` sin determinar).
- Reportes (ignorados por git): `build/reports/fase-6.3.3/axe-report-paso-7.json` y `axe-resumen-paso-7.md`.
- El script de la corrida queda versionado como `scripts/axe-audit.cjs` (`node --no-warnings scripts/axe-audit.cjs [baseUrl] [sufijo]`). No usa rutas absolutas: resuelve el repo desde su ubicación y toma `playwright` y `axe-core` de las devDependencies.

### Paso 8 · revisión manual

Revisión de los `incomplete` de axe (Paso 6/7). **Solo medición: no se cambió código.** Criterio del proyecto para texto: 4,6:1 (el AA de WCAG exige 4,5:1 para texto normal y 3:1 para texto grande).

**Método.** Chrome (Playwright) contra `next start`, ES y EN, a 1440 × 900 y 390 × 844.
- *Títulos con tinta:* recorrido de scroll cada 10 px. En cada paso se captura el título y, por franjas horizontales (16), se toma el píxel de tinta más contrastante contra el fondo real; vale el peor valor. Se excluyen los pasos en que el título queda bajo la barra fija (en una primera corrida el borde de la barra se leyó como tinta y esos mínimos se descartaron). `progress` es el avance real de la animación por scroll. «Inicio» es el primer paso con el título visible, no el progreso 0 (con progreso 0 el título está fuera de pantalla).
- *Barra e intro:* se oculta el texto (`color: transparent`), se captura el fondo real (incluido el desenfoque de la barra y lo que pasa por detrás) y se calcula el contraste del color computado del texto contra cada píxel de sus líneas. Valor: mínimo del recorrido.
- Las muestras de la barra en EN 1440 con opacidad 0,03 de la primera corrida eran una transición a medias y se descartaron; se remidió con 700 ms de espera.
- Scripts de medición: fuera del repo (no versionados). Datos: `build/reports/fase-6.3.3/manual-paso-8-ink.json`. Capturas en `build/screenshots/fase-6.3.3/manual/` (ignoradas por git).

| Elemento | Punto de medición | Contraste | Decisión |
|---|---|---|---|
| `#proyectos-titulo` (tinta), 1440 ES/EN | inicio (p≈0,38) / medio (p≈0,50) / final (p=1) | 7,31 / 7,24 / 13,38 (EN: 7,19 / 7,24 / 13,38). Mínimo del recorrido: 4,85 (con p=1, fondo `#818181`, junto al cruce) | Cumple (≥ 4,6) |
| `#proyectos-titulo` (tinta), 390 ES/EN | inicio / medio / final | 9,45 / 12,70 / 13,68 (EN: 7,72 / 7,72 / 15,13). Mínimo: 7,08 (EN 7,05) | Cumple |
| `#perfil` (tinta), 1440 ES | inicio (p≈0,10) / medio (p≈0,49) / final (p=1) | 4,01 / 3,87 / 6,36. Mínimo: **3,80** (scrollY 990, p≈0,24, tinta `#E9E9E9` sobre `#757575`) | **FALLA el criterio de 4,6:1** durante el relleno. Cumple el 3:1 de texto grande de WCAG. Sin cambios; a decidir |
| `#perfil` (tinta), 1440 EN | ídem | 3,92 / 3,82 / 5,97. Mínimo: **3,80** | **FALLA el criterio de 4,6:1** (igual que ES). A decidir |
| `#perfil` (tinta), 390 ES/EN | inicio / medio / final | 5,17 / 5,86 / 7,55 (EN: 5,09 / 5,99 / 7,55). Mínimo 5,17 (EN 5,09) | Cumple |
| Ambos títulos con `prefers-reduced-motion: reduce` (sin degradado, texto sólido) | todo el recorrido, 1440 y 390, ES y EN | mínimo 8,13 | Cumple |
| Barra translúcida: marca `LR.`, enlaces y selector, 1440 | Hero (scrollY 0) / Proyectos (≈585) / Perfil | Hero 7,5–16,0; Proyectos 5,3–8,2; Perfil 5,1–11,5 | Cumple en las paradas |
| Barra translúcida, 1440, franja del cruce (scrollY ≈ 940–1020, fondo `#7C7C7C`→`#717171`) | peor momento, con el titular «Proyectos seleccionados» desenfocado detrás de la barra | marca 4,12 (ES y EN); ES «Perfil» 4,06 y «Contacto» 4,17; EN «Profile»/«Contact» 4,60; selector ES/EN 4,60; enlace activo «Proyectos» ≥ 5,3. Medias: 4,18–4,38 | **FALLA el criterio de 4,6:1 y el AA de 4,5:1** en una franja de ≈ 80 px de scroll, solo en ES para los enlaces y en ambos idiomas para la marca. Sin cambios; a decidir |
| Barra translúcida, 390 | recorrido de la portada hasta Perfil | mínimo 4,70 (marca y selector 5,09; enlaces 4,70–5,16) | Cumple |
| Intro del hero, 1440 | Hero (scrollY 0) / Proyectos (585) / mínimo del recorrido | 15,84 / 8,13 / 6,79 | Cumple. Lo que axe marcó como «solapado» es el `<header>` sticky de la barra (`pointer-events: none`, caja de ancho completo): su pastilla visible no cubre el texto de la intro (columna izquierda) |
| Intro del hero, 390 | Hero / recorrido | 15,84 en reposo; mínimo del recorrido 2,70 (media 8,7) en scrollY ≈ 400, cuando la intro sube por debajo de la pastilla de la barra | No es un defecto de la intro: es el desplazamiento normal del contenido bajo una barra fija. El texto de la barra sobre ese fondo se mide en la fila «Barra, 390» (≥ 4,70). Sin cambios |
| Flechas decorativas de los CTA (↗ ↓ →) | DOM de `/`, `/en` y de un caso | Todas son `<span aria-hidden>` dentro de un `<a>` con texto visible (GitHub, Descargar CV, Desplazá para explorar, Probar …, Ver código, Abrir aplicación, nombre del siguiente caso, y los CTA con `ScrambleText` de «Explorar proyectos» y Contacto). Heredan el color del enlace (mismo valor computado, opacidad 1) | No cuentan como control ni como gráfico necesario: el enlace se entiende por su texto, así que no requieren 3:1 (1.4.11). Además tienen el contraste de texto de su enlace. Sin cambios |
| Flechas «Proyecto anterior» / «Proyecto siguiente» de la galería | `<button aria-label>` cuyo único contenido visible es el glifo ← / → (`aria-hidden`) | Glifo `#111111` sobre fondo claro (control ya medido en el Paso 3/5: borde ≥ 3,05) | 2.5.3 no aplica: el contenido visible es un símbolo, no texto en lenguaje humano (el criterio excluye iconos y símbolos). Nombre accesible correcto («Proyecto anterior/siguiente»). Sí son controles: se mantiene el 3:1 de 1.4.11. El `incomplete` de axe («no se puede determinar») queda resuelto como no aplicable |

**Fallas marcadas (sin corregir; la corrección se decide aparte):**
1. Tinta de `#perfil` a 1440 px mientras se rellena, en el cruce de polaridad: 3,80–4,01:1 (el tramo «atenuado» del degradado, `--ink-strength` 75 %, queda cerca del fondo gris medio).
2. Texto de la barra en la franja del cruce a 1440 px: 4,06–4,17:1 (marca, y «Perfil» y «Contacto» en ES). El solver garantiza 4,6:1 contra `--bg`, pero el fondo real bajo la pastilla translúcida es más oscuro por el contenido desenfocado.

## Cierre de sesión · 15/12/2026

**Commits de la rama hasta K** (todos en `redesign/portfolio-v2`): I `28b94bf` (aria-label de inicio en inglés), J `2b7a4e0` (Paso 8, revisión manual) y K `73aa42e` (scripts `contrast-ink.cjs` y `contrast-bar.cjs`). Antes: G `0f387a9` y H `ee303c2` (Paso 7, nombre accesible y script de axe).

**Trabajo en curso, sin commitear** (correcciones L y M del Paso 8, guardadas como patch y sacadas del árbol):
- Patch: `build/wip-L-M-2026-12-15.patch` (y `build/wip-L-M-2026-12-15-stat.txt`). Ignorados por git. Se recupera con `git apply build/wip-L-M-2026-12-15.patch`.
- **L · pastilla de la barra:** `--bar-surface-mix` calculada en `app/chromatic.ts` (opacidad mínima ≥ 88 % que mantiene 4,55:1 contra un fondo peor-caso de contenido con 60 % de cubrimiento) y usada en `Navbar.module.css`. Medición «después» a 1440: mínimo 4,54:1 (ES) y 4,56:1 (EN), contra 4,06 y 4,12 de la línea base. A 390 la barra es opaca y no cambia (4,70). La opacidad solo sube entre los grises ≈ 142 y 62; en Hero, Proyectos y Contacto queda en 88 %.
- **M · tinta de Perfil:** `--profile-ink-strength` calculada en `chromatic.ts` (fuerza mínima ≥ 84 % para que el extremo atenuado del degradado tenga ≥ 4,62:1 contra `--bg`) y usada en `Skills.module.css`. Efecto colateral comprobado en captura: entre los grises ≈ 125 y 108 el solver llega a 100 % y el degradado desaparece (título sólido), porque el propio texto casi no tiene margen sobre el fondo ahí. **M no tiene visto bueno.**

**Pendiente:**
1. Visto bueno sobre L y M, tras revisar las capturas en `build/screenshots/fase-6.3.3/correcciones/` (antes y después, 1440 y 390; barra en el cruce y título de Perfil a mitad del degradado).
2. Decisión sobre la tinta de Perfil: revertir M, o un ajuste fino que solo toque el tramo más oscuro del cruce y conserve el degradado.
3. Mediciones «después» que quedaron incompletas: la de barra terminó (`build/reports/fase-6.3.3/despues-contraste.json`, clave `barra`); la de **tinta** y la de **axe-core** (`scripts/axe-audit.cjs`, sufijo `paso-9`) se detuvieron antes de escribir resultados y hay que repetirlas con el patch aplicado. La línea base está en `build/reports/fase-6.3.3/linea-base-contraste.json`.
4. `tsc --noEmit`, `npm run lint` y `npm run build` dieron código 0 con el patch aplicado; hay que repetirlos al retomar.

## Imágenes de DTF Sheet · capturas reales

Se dejaron de usar `dtf-plancha-final.webp`, `dtf-editor-final.webp` y `dtf-exportacion-final.webp` (capturas de la UI con diseños de muestra generados) y se pasó a capturas de `public/projects/dtf-sheet/`. Los tres archivos viejos siguen en `public/projects/`, sin referencias.

- **Tarjeta móvil del hero (< 1024 px):** nuevo `dtf-sheet/hero-movil.webp` (560 × 700, 4:5), recorte de `multi-design-sheet-editor.webp` (x 720, y 160). `dtfSheet.mobileImage` en `app/projects.ts`, consumido por `HeroProjectCards.tsx` (se mantiene el ancho de 192 px). La tarjeta pasa de 192 × 194 a 192 × 240: el hero crece 46 px. A 390 × 844 sigue entrando entero en pantalla (784 px); sin desborde horizontal ni solapes a 390 y 360 px.
- **Portada del caso y Open Graph:** `multi-design-sheet-editor.webp` (1895 × 907).
- **Galería del caso:** imagen 1 → `multi-design-sheet-editor.webp` (`dtfSheet.image`); imagen 2 → `layout-comparison.webp`.
- **Textos:** `imageAlt`, `heroImageAlt`, `cases['dtf-sheet'].cover` y `gallery[0]`/`gallery[1]` reescritos en ES y EN para describir lo que se ve.
- `ProjectCaseLayout.tsx`: la clave de las figuras de la galería pasa de `image.src` a `src-índice`, porque ahora hay `src` repetidos.
- Verificación: `tsc`, `lint` y `build` con código 0; axe-core en las 10 rutas: 0 violaciones y mismos incomplete que el Paso 7. Capturas en `build/screenshots/fase-6.3.3/imagenes-dtf/` (ignoradas por git).

**Pendientes derivados (sin resolver):**
1. En la página del caso la misma captura aparece tres veces (portada, galería 1 y galería 3) y `layout-comparison` dos (galería 2 y galería 5).
2. El texto «El ejemplo parte de tres archivos de prueba…» y el paso «Exportar el resultado» (cuadro de exportación) describen el ejemplo anterior; ya no coinciden con las imágenes.

## Corrección L · pastilla de la barra en el cruce

Corrige la falla de contraste de texto de la barra registrada en el Paso 8 (franja del cruce de polaridad, 1440 px). Sale del patch `build/wip-L-M-2026-12-15.patch` **solo en la parte de la barra**; la tinta de Perfil (M) sigue sin aplicar y sin visto bueno.

- **Qué hace:** `app/chromatic.ts` calcula `barSurfaceMix` (variable CSS `--bar-surface-mix`) con el solver: la opacidad mínima de la pastilla (piso 88 %, el valor de diseño) con la que el texto de la barra (`--text` y `--muted`) mantiene 4,55:1 contra el peor fondo plausible bajo el desenfoque (contenido tan fuerte como el color del texto cubriendo el 60 % del núcleo; el peor caso medido en el cruce fue ≈ 45 %). `Navbar.module.css` la usa en la pastilla translúcida (≥ 768 px con hover). Sin valores fijos a mano.
- **Alcance:** el blur y el borde no cambian. La opacidad solo sube entre los grises ≈ 142 y 62; en Hero, Proyectos y Contacto queda en 88 % y en el cruce llega a ≈ 98,6–99,6 %. En móvil y sin hover la barra ya era opaca (`--surface`): sin cambios.
- **Medición** (`scripts/contrast-bar.cjs` contra `next start`, texto de la barra contra el fondo real; mínimo en el recorrido completo y en la ventana del cruce ±60 px, que incluye el tramo 940–1020):

| Idioma y viewport | Antes (mín.) | Después (mín.) |
|---|---|---|
| ES 1440 | 4,06 | **4,54** |
| EN 1440 | 4,12 | **4,56** |
| ES 390 | 4,70 | 4,70 (sin cambios) |
| EN 390 | 4,70 | 4,70 (sin cambios) |

  Peor elemento a 1440 antes → después: ES «Perfil» 4,06 → 4,54, «Contacto» 4,17 → 4,56, marca LR. 4,12 → 4,56; EN marca 4,12 → 4,56.
- **Verificación:** `tsc --noEmit`, `lint` y `build` con código 0. axe-core en las 10 rutas (`scripts/axe-audit.cjs`): 0 violaciones; selectores de violaciones e incomplete idénticos a los del Paso 7/8 (16 mediciones, 0 diferencias).
- **Capturas** (ignoradas por git): `build/screenshots/fase-6.3.3/correcciones/barra-cruce-{antes,despues}-{desktop-1440,mobile-390}.png` y `barra-cruce-zoom-*`. Reportes: `build/reports/fase-6.3.3/barra-antes-hoy.json` y `barra-despues-N.json`.
- **Entorno:** el repo se retomó desde `F:\Udemy\AppsPractice\portfolio` (la copia no traía `docs/`, `public/`, `scripts/`, `referencias/` ni `node_modules/`; se restauraron desde `HEAD` con `git checkout` y `npm ci`).

El trabajo anterior al plan de Portfolio V2 está en el [historial de implementación](portfolio_v1_progress.md) y el [informe histórico de QA](portfolio_v1_final_qa.md).
