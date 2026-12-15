# Portfolio V2 · Validación final

**Recomendación GO para el portfolio**, pendiente de revisión y aprobación final. La build local de producción `kXU5FeN4cnBRKLMaw5eps` pasó las comprobaciones de entrega. La incidencia de Giphy afecta la búsqueda en una demo externa y queda documentada con la cobertura móvil pendiente.

Rama `redesign/portfolio-v2`. Validación de producción local en Windows.

## Verificación técnica y correcciones

| Comprobación | Resultado |
|---|---|
| TypeScript | `tsc --noEmit --incremental false` pasó tras corregir la detección de `IntersectionObserver`. Las builds siguientes también completaron la comprobación integrada de tipos. |
| ESLint | El pase completo y los pases focalizados posteriores quedaron limpios. Se retiraron dos directivas obsoletas y se hicieron explícitos los tres atributos `alt` para conservar los nombres accesibles de las imágenes informativas y la alternativa vacía de las decorativas. |
| Build de producción | `npm run build` completó compilación, tipos y prerenderizado de la portada, los cuatro casos, sitemap y robots. |
| Suites existentes | `package.json` no define un script `test` y el repositorio no contiene una suite versionada. Se ejecutó la comprobación local de movimiento de Fase 5.2 sobre producción y se amplió la cobertura con Playwright y axe-core. |
| Consola e hidratación | La matriz de 60 combinaciones de cinco páginas, seis anchos y dos temas terminó sin errores ni advertencias de la aplicación durante el recorrido. |
| Recursos | Las 15 rutas literales a imágenes resuelven y se comprobó la descarga del CV por separado. No aparecieron imports sin uso en lint. El inventario encontró siete archivos públicos sin referencias actuales. |

- `ActiveSectionNav.tsx` comprueba que el observador sea una función y conserva las anclas como alternativa. Se acotó el margen de observación a un valor válido cuando cambia la altura de la ventana.
- El PDF mantiene su enlace de descarga y responde con `Content-Disposition: attachment`. Se comprobó el nombre y la coincidencia de bytes entre el archivo descargado en Chromium y la respuesta HTTP. En Chrome headless del sistema esa acción no emitió el evento de descarga en Playwright. El MIME, el encabezado y la firma del PDF se verificaron por HTTP.
- La portada recibió `og:image`, su alternativa textual y una tarjeta social grande con la captura existente de DTF. Los cuatro casos mantienen su imagen propia. [Protocolo Open Graph](https://ogp.me/#metadata)
- El recorrido de vuelta a Contacto detectó que Next.js podía concatenar dos fragmentos cuando el historial conservaba `#contenido`. Desactivar la precarga no resolvió la reproducción tras recargar en ese fragmento. Los tres enlaces de caso a Proyectos y Contacto usan anclas nativas para garantizar el destino. Esas anclas cargan directamente la sección. La cortina conserva sus entradas a casos, cambios entre casos y regreso a través de la marca, cuyo enlace cliente apunta a `/`.

## Rendimiento

Se repitió el [protocolo de la línea base](portfolio_v2_baseline.md) sobre `next start` en `127.0.0.1:4199`. Equipo Windows 11 Pro con Ryzen 5 7600, Node.js 24.16.0, Next.js 16.2.7, Chrome headless 158.0.8127.107 y Playwright 1.65.1. Cinco rondas alternadas por perfil, contexto nuevo, caché HTTP del navegador desactivada, red local sin limitación, tema oscuro y movimiento normal. Escritorio a 1440 × 900, DPR 1 y CPU 1×. Pixel 7 emulado a 390 × 844, DPR 2,625 y CPU 4×. Después de `load` y de la disponibilidad de la órbita se esperó un segundo y se observaron 2,3 segundos, con el Hero visible y sin interacción.

| Métrica comparable | Escritorio inicial | Escritorio final | Pixel 7 inicial | Pixel 7 final |
|---|---:|---:|---:|---:|
| LCP | 72 ms | 100 ms (+28 ms) | 336 ms | 304 ms (−32 ms) |
| Cadencia de dibujo de HeroOrbit | 60,01 FPS | 59,98 FPS (−0,05 %) | 30,22 FPS | 30,11 FPS (−0,4 %) |
| Tareas del hilo principal en la ventana | 719,17 ms | 776,35 ms (+8,0 %) | 1.031,06 ms | 1.008,93 ms (−2,1 %) |

- El primer pase de Fase 6 dio 814,71 ms en escritorio (+13,3 %). El diagnóstico de tres rondas por perfil obtuvo una mediana de 812 ms en escritorio y 1.074 ms en móvil con la órbita activa. Con movimiento reducido el Canvas quedó en cero dibujos y el hilo principal en 0–2 ms durante la ventana. Desactivar temporalmente el filtro de la capa no dio una mejora consistente. En `orbitGeometry.ts` se precalcularon seno y coseno de las fases fijas y se aplicaron las identidades trigonométricas con los desplazamientos comunes de cada cuadro. Se conserva la trayectoria, densidad adaptativa, cadencia objetivo y aspecto. La mediana de escritorio bajó a 759,75 ms en la comprobación de la optimización y a 776,35 ms en la build de entrega. Los dos perfiles cumplen los umbrales del plan.
- HeroOrbit fue el LCP de las diez muestras finales. Escritorio usó `hero-orbit.webp` y móvil `hero-orbit-mobile.webp`. Hubo una primera muestra en frío de 508 ms en escritorio. Las cuatro restantes fueron de 100–104 ms. La mediana del percentil 95 del intervalo entre dibujos fue 18,9 ms en escritorio y 36,8 ms en móvil. En la ventana sostenida se registraron cero tareas largas. Antes de la ventana, Pixel 7 presentó dos tareas largas por ejecución, con máximos de 126–141 ms. `TaskDuration` incluye todo el hilo principal y la cadencia medida corresponde al Canvas.
- JavaScript transferido con caché HTTP deshabilitada, incluida cabecera HTTP según Resource Timing, fue 163.390 bytes hasta `load` y 165.927 bytes hasta el final de la ventana en ambos perfiles. Imágenes y favicon transfirieron 97.061 bytes en escritorio y 102.027 bytes en móvil. La línea base enumera solicitudes de imágenes y carece de pesos de transferencia, FCP, CLS, TBT e informes Lighthouse. Por ello, esas métricas finales establecen la referencia a partir de esta versión.
- En escritorio se solicitó el fallback de HeroOrbit, DTF editor (`w640` en Hero y `w750` en galería), Motor Explorer (`w384` y `w750`), la portada ficticia de Mi medicación (`w256`) y el favicon. En móvil se solicitó el fallback móvil, la única tarjeta DTF del Hero (`dtf-plancha-final.webp`, `w640`), DTF editor y Motor Explorer en galería (`w1080`) y el favicon. Las capturas secundarias del Hero no se solicitan en móvil. Frente a la línea base, la galería anticipa DTF editor y Motor en móvil y Gifs App se difiere.

Los datos individuales y el protocolo ejecutable están en `build/reports/fase-6/`, con `performance.json` para el primer pase, `performance-final.json` para la comprobación de la optimización, `performance-release.json` para la build de entrega, `orbit-diagnostic.json` y `measure.cjs`.

### Lighthouse

Cinco auditorías por perfil con Lighthouse 13.7.0 en la build que incorporó la optimización de HeroOrbit, con un proceso Chrome nuevo por muestra. Tema oscuro, CPU 1× y 4× respectivamente, red local y throttling de DevTools con latencia y límites de red en cero. Se usaron las dimensiones y DPR de los perfiles anteriores. Lighthouse toma una traza de navegación y aplica su propio cálculo de métricas. Sus tiempos se presentan por separado de los obtenidos con CDP y `PerformanceObserver`. [Metodología de puntuación de Lighthouse](https://developer.chrome.com/docs/lighthouse/performance/performance-scoring)

| Mediana Lighthouse | Escritorio | Pixel 7 emulado |
|---|---:|---:|
| Performance | 100/100 | 100/100 |
| LCP | 271 ms | 591 ms |
| FCP | 271 ms | 591 ms |
| CLS | 0 | 0 |
| TBT | 0 ms | 0 ms |

Tras ajustar metadatos y navegación, se repitió una auditoría por perfil en la build de entrega. Ambas dieron 100/100, CLS 0 y TBT 0 ms. LCP y FCP fueron 287 ms en escritorio y 557 ms en Pixel 7. Los informes y resúmenes están en `build/reports/fase-6/lighthouse-*.json`. Los resultados se obtuvieron en loopback y describen este entorno de laboratorio.

## Responsive, accesibilidad y funcionamiento

- Portada y cuatro casos a 320, 390, 768, 1024, 1440 y 1920 px, en claro y oscuro. La matriz comprobó jerarquía de títulos, tema, imágenes, alternativas textuales, área táctil del control de tema y ausencia de desbordamiento de página. Se verificó también el reflujo a 720 × 450 CSS px, equivalente al área disponible al 200 % partiendo de 1440 × 900.
- axe-core revisó reglas WCAG 2.0, 2.1 y 2.2 de nivel A y AA sin infracciones automáticas en esta muestra. Algunos fondos compuestos o elementos parcialmente visibles quedaron para revisión manual. Los pares de color de texto y superficie revisados quedaron entre 6,16:1 y 16,87:1. Se revisó el contraste de la galería con sus artículos en vista y el foco durante el recorrido por teclado.
- El recorrido con teclado cubrió el enlace de salto, CTA, foco visible, flechas de galería, contador, casos e historial Atrás y Adelante. El tacto emulado verificó el CTA, el formato vertical y la apertura del caso. Tema y preferencia persistieron tras recargar. La portada y los cuatro casos conservaron el contenido y los enlaces con JavaScript desactivado.
- La comprobación de movimiento cubrió entrada, tilt, magnetismo, movimiento reducido, vuelta a reposo, cortina y pausa y reanudación del Canvas al salir del viewport, en escritorio y móvil. Los casos abren por URL directa y la navegación padre sigue identificando Proyectos. Se comprobó la alternativa de la Navbar sin `IntersectionObserver`.
- Los cinco documentos HTML devolvieron HTTP 200, canonical, descripción y Open Graph propios. Las cinco imágenes sociales respondieron con MIME de imagen. Se comprobó `sitemap.xml`, `robots.txt`, la respuesta HTTP 404 para una ruta inexistente, el contacto y los enlaces a GitHub. Las cuatro demos y los dos repositorios públicos enlazados devolvieron HTTP 200, al igual que el perfil de GitHub.

## Privacidad e incidencias

- Mi medicación utiliza la captura de demostración ficticia de agosto de 2030. Se inspeccionó también el WebP anonimizado histórico, que sigue en `public/` sin referencias de la aplicación. Ambos WebP carecen de EXIF, XMP e IPTC. La revisión no encontró nombres de dispositivos, datos personales de medicación ni registros privados visibles. Se comprobó el estado HTTP del enlace externo sin operar la aplicación ni acceder a datos reales.
- El inventario revisó 24 archivos en `public/` y buscó nombres de archivos sensibles y patrones conocidos de credenciales en los archivos actuales que Git podría incluir. No encontró coincidencias. Quedan cinco SVG iniciales, `gifs-app-preview.png` y la portada anonimizada histórica sin referencias. Las capturas de revisión y los informes están excluidos por `/build` en `.gitignore`.

| Incidencia o límite | Gravedad | Resultado |
|---|---|---|
| Gifs App · Giphy HTTP 401 | Media, externa | La demo abre. Una búsqueda de prueba volvió a fallar en `api.giphy.com`. El caso y el repositorio siguen accesibles. La mejora de la captura queda pendiente. |
| Contacto por LinkedIn | Baja, verificación parcial | El enlace se comprobó en el portfolio. LinkedIn devolvió HTTP 999 a la petición de verificación. El perfil de GitHub sí devolvió HTTP 200. |
| Dispositivos físicos y navegador de móvil real | Cobertura pendiente | Todas las pruebas móviles, incluido el tacto y CPU 4×, son emuladas. Falta la comprobación sostenida en un teléfono físico y el muestreo de Safari/iOS. |
| Rendimiento histórico y de campo | Límite de comparación | Las métricas sin referencia previa se registran como nueva línea base. La medición local no cubre latencia real, RUM ni consumo de batería. |

Los informes de consola, navegación, contraste, enlaces y privacidad están en `build/reports/fase-6/`. Las capturas de Hero, galería, Mi medicación y cortina se guardaron en `build/screenshots/fase-6/`.
