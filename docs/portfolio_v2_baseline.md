# Portfolio V2 · Línea base del Hero antes de la Fase 2.1

Medición del Hero existente después de organizar los recursos gráficos en `redesign/portfolio-v2`. La build incluye los cambios locales de la Fase 2.0 sobre `972219c`. Se ejecutó una sola build de producción, identificada por `-w7sqJ9mYp-TUqXztVsUV`.

## Medianas

| Perfil | Muestras | LCP | FPS de la órbita | Tareas del hilo principal |
|---|---:|---:|---:|---:|
| Escritorio · CPU 1× | 5 | 72 ms | 60,01 | 719,17 ms |
| Pixel 7 emulado · CPU 4× | 5 | 336 ms | 30,22 | 1.031,06 ms |

El LCP de las diez muestras fue el `div` de HeroOrbit, mediante la imagen de fondo del pseudoelemento CSS. En escritorio fue `/projects/hero-orbit.webp` y en el perfil móvil fue `/projects/hero-orbit-mobile.webp`.

### Recursos gráficos solicitados

| Recurso | Escritorio | Pixel 7 emulado |
|---|---:|---:|
| `/projects/hero-orbit.webp` | 5/5 | — |
| `/projects/hero-orbit-mobile.webp` | — | 5/5 |
| `/_next/image?url=%2Fprojects%2Fdtf-plancha-final.webp&w=1080&q=75` | 5/5 | 5/5 |
| `/_next/image?url=%2Fprojects%2Fgifs-buscador.webp&w=1080&q=75` | — | 5/5 |
| `/favicon.ico?favicon.3zmdn1ggbs53a.ico` | 5/5 | 5/5 |

Todas las solicitudes registradas respondieron con HTTP 200. La lista cubre la navegación inicial y la ventana de observación con el Hero visible, incluidas las imágenes de la galería que el navegador pidió sin desplazamiento.

## Condiciones y reproducción

- Equipo con Windows 11 Pro y AMD Ryzen 5 7600. Node.js 24.16.0, Next.js 16.2.7, Chrome headless 158.0.8127.107 y Playwright 1.65.1.
- Escritorio de 1440 × 900 CSS px, DPR 1 y CPU 1×. Perfil Playwright `Pixel 7` con viewport ajustado a 390 × 844 CSS px, pantalla emulada de 412 × 915, DPR 2,625, tacto habilitado y CPU 4× vía CDP. Ambos perfiles en tema oscuro y con movimiento normal.
- Ejecutar `npm run build` una vez y `npm run start -- --hostname 127.0.0.1 --port 4199`. Medir `http://127.0.0.1:4199/` en un único proceso de Chrome, con los perfiles alternados en rondas `escritorio → móvil`, `móvil → escritorio`, `escritorio → móvil`, `móvil → escritorio`, `escritorio → móvil`. No hubo visitas de calentamiento. Cada muestra abre un contexto nuevo, desactiva la caché HTTP del navegador por CDP y bloquea service workers. La red usa loopback sin limitación artificial y el servidor conserva su caché entre muestras.
- Observar LCP desde antes de navegar con `PerformanceObserver` y registrar el último candidato al final de la muestra, sin scroll ni interacción. Tras `load` y la aparición de `[data-orbit-ready]`, esperar 1 s y observar 2,3 s. Las ventanas efectivas abarcaron 2.307,0–2.316,9 ms por la latencia de muestreo.
- Calcular FPS con las llamadas a `clearRect` del Canvas de la órbita divididas por el tiempo efectivo. Es la cadencia de dibujo de la órbita, distinta de la cadencia de composición de toda la página. Medir tareas con la diferencia de `TaskDuration` de `Performance.getMetrics` antes y después de la ventana y convertirla a milisegundos. Contar solicitudes gráficas desde el inicio de navegación hasta el cierre de la ventana.
- El script y los datos crudos quedaron en el directorio local ignorado por Git. Repetir con `node build/portfolio-v2-baseline.cjs` en este equipo. El script usa la instalación existente de Playwright en el repositorio vecino `DTF-Sheet-builder` y guarda el detalle en `build/portfolio-v2-baseline.json`.

## Muestras individuales

| Perfil | Ronda | LCP (ms) | FPS de la órbita | Tareas (ms) |
|---|---:|---:|---:|---:|
| Escritorio | 1 | 460 | 60,12 | 702,28 |
| Escritorio | 2 | 88 | 60,00 | 745,64 |
| Escritorio | 3 | 68 | 60,01 | 719,17 |
| Escritorio | 4 | 72 | 60,03 | 718,87 |
| Escritorio | 5 | 68 | 59,99 | 749,44 |
| Pixel 7 emulado | 1 | 228 | 29,91 | 1.093,97 |
| Pixel 7 emulado | 2 | 352 | 30,22 | 1.013,84 |
| Pixel 7 emulado | 3 | 372 | 30,22 | 1.026,69 |
| Pixel 7 emulado | 4 | 336 | 30,27 | 1.031,06 |
| Pixel 7 emulado | 5 | 224 | 29,83 | 1.053,82 |

La primera navegación de escritorio registró 460 ms de LCP y se incluyó en la mediana. La línea base corresponde a producción local y emulación. La validación en dispositivo físico queda pendiente para el cierre.
