# Sistema de diseño implementado

Esta documentación describe los estilos que existen en el portfolio. Si el código cambia, actualizar los valores aquí. Toda modificación visual futura debe conservar esta dirección, salvo que una tarea pida expresamente otra cosa.

## Dirección y principios

- Diseño editorial monocromático, sobrio y de alto contraste, con DM Sans variable local.
- El nombre monumental ocupa el primer plano del hero. Una escena de capturas reales se compone sobre la órbita editorial a su derecha en escritorio.
- Jerarquía asimétrica, números de proyecto, líneas finas y espacio negativo organizan las secciones.
- DTF Sheet Builder Pro abre la galería a mayor escala. Motor Explorer 3D y Mi medicación alternan proporciones, y Gifs App cierra como proyecto de formación.
- Perfil, contacto y caso de estudio se presentan con tipografía, texto y columnas, sin indicadores de nivel.
- La identidad cromática es monocromática y cambia con el desplazamiento: el papel claro del hero se oscurece hasta el negro del contacto, y la relación entre papel y tinta se invierte en el recorrido sin alterar la estructura editorial. No existe selector manual de tema.

## Color

Los colores están declarados como variables CSS en `app/globals.css` (valores iniciales, equivalentes a la parada del hero) y se actualizan en `:root` por `app/chromatic.ts` y `app/components/ScrollMotion.tsx`. Ya no hay botón de tema, clave `portfolio-theme` ni lectura de `prefers-color-scheme`.

### Paradas de fondo en la portada (`/`, `/en`)

| Sección | Ancla | `--bg` | `data-tone` |
| --- | --- | --- | --- |
| Hero | inicio | `#EBEBEB` | `light` |
| Proyectos | `#proyectos` | `#AAAAAA` | `light` |
| Perfil | `#skills` | `#444444` | `dark` |
| Contacto y pie | `#contacto` | `#0C0C0C` | `dark` |

- El fondo es un gris interpolado de forma continua entre paradas según la posición de scroll de cada ancla. Las posiciones se miden al montar, al redimensionar y al cambiar de ruta, y no son porcentajes fijos del documento.
- Variables derivadas del gris de fondo: `--surface`, `--surface-raised`, `--accent-soft`, `--line`, `--control-line`, `--text`, `--muted`, `--accent`, `--on-accent` y `--orbit-invert`. Todas son grises neutros.
- Valores de referencia en las paradas: Hero `--text #111111`, `--muted #4A4A4A`, `--surface #DFDFDF`; Contacto `--text #F2F2F2`, `--muted #B5B5B5`, `--surface #191919`. El resto se calcula en `resolvePalette()`.
- Las superficies se desplazan de forma suave cerca del cruce de polaridad para no quedar del lado equivocado de la luminancia de referencia.

### Polaridad y umbral de contraste

- `data-tone="light" | "dark"` en `<html>` fija la polaridad de la tinta. Se elige comparando el contraste WCAG real del fondo contra negro y contra blanco: el cruce está entre `#767676` (118, `light`) y `#757575` (117, `dark`).
- La tinta nunca se interpola a través del gris medio. `--text` y `--muted` se resuelven con un solver que exige un contraste mínimo de 4,6:1 sobre la peor superficie (`bg`, `surface`, `surface-raised`, `accent-soft`); `--line` exige 2,2:1 sobre el fondo y `--control-line` 3,05:1 frente a fondo y superficie (ver «Líneas decorativas y componentes de interfaz»). El contraste de texto se verificó en los 224 niveles de gris entre `#0C0C0C` y `#EBEBEB`.
- `color-scheme` sigue a `data-tone`. La órbita usa `filter: invert(var(--orbit-invert))` (`.94` en `light`, `.04` en `dark`) y la luz ambiental también conmuta según `data-tone`.
- Las variables se escriben en `:root` solo cuando cambia el nivel de gris cuantizado, dentro de un único `requestAnimationFrame` y sin estado de React.

### Líneas decorativas y componentes de interfaz

Dos variables, dos requisitos:

- **`--line` (decorativa):** divisores finos entre secciones, reglas editoriales, bordes superiores, tarjetas decorativas del hero y bordes que solo organizan la composición. No transmiten información ni son necesarios para operar la interfaz. Su mínimo es 2,2:1 sobre el fondo y no cambia.
- **`--control-line` (componentes de interfaz):** bordes que delimitan controles y marcos necesarios para identificarlos (WCAG 2.1, criterio 1.4.11, 3:1). Se aplica a la barra de navegación, el botón secundario (`.button`), las flechas de la galería, las etiquetas tecnológicas y el marco de captura de la galería (`.plane`). La captura de los casos (`.figure img`) conserva `--line`. El botón primario usa `--accent` y el selector ES/EN no tiene borde (su texto supera 8:1), por lo que no la necesitan. Los botones deshabilitados conservan `--line` (componentes inactivos, exentos).

`--control-line` la calcula `resolvePalette()` en `app/chromatic.ts` junto con el resto de la paleta, sin valores fijos a mano: parte de `--line` y el mismo solver (`ensureContrast`) la desplaza hasta lograr 3,05:1 (3:1 más margen de redondeo y de la capa de luz ambiental) frente al peor de `--bg` y `--surface`, que son los dos colores que el borde tiene a cada lado. En los 224 niveles de gris entre las paradas el peor valor es 3,05:1. Valores: Hero `#7D7D7D`, Proyectos `#4F4F4F`, cruce `#2C2C2C` (`light`, gris 118) → `#D3D3D3` (`dark`, gris 117), Perfil `#909090`, Contacto `#666666`.

Cambia en el mismo instante que `data-tone` y que `--text`: se escribe en la misma llamada de `applyPaletteToRoot()` y no tiene transición CSS propia, de modo que no hay cuadros intermedios de gris medio contra fondo gris medio. `app/globals.css` declara los dos extremos como valor inicial (`#7D7D7D` en `:root`, `#666666` en `:root[data-tone="dark"]`).

### `prefers-reduced-motion: reduce`

- No hay interpolación continua. Se aplica la parada discreta de la sección visible, determinada con `IntersectionObserver`, sin barridos cuadro a cuadro.

### Páginas de caso (`/proyectos/*`, `/en/proyectos/*`)

- Superficie fija `#EBEBEB`, `data-tone="light"`, sin interpolación, para sostener la lectura técnica y enmarcar tanto capturas claras como oscuras.

### Estado inicial

- El HTML sale con la paleta del hero (`#EBEBEB`, `data-tone="light"`), de modo que sin JavaScript la página es legible y no hay parpadeo en el primer pintado.

## Tipografía

`DM Sans` se sirve desde `app/fonts/dm-sans-latin.woff2` con pesos variables de 400 a 700 y licencia OFL. El cuerpo usa 18 px y `line-height: 1.6`. La escala implementada usa `clamp()` para adaptarse al ancho disponible.

| Uso | Regla implementada |
| --- | --- |
| Nombre del hero | `clamp(6rem, 11vw, 12rem)` desde 1024 px, `clamp(3.15rem, 12vw, 13rem)` entre 768 y 1023 px y `clamp(3rem, 13.7vw, 6.5rem)` por debajo de 768 px. Interlineado `.78`. |
| Títulos de sección | `clamp(2.75rem, 5.5vw, 6rem)`, line-height `1` |
| Título del caso | `clamp(3rem, 6vw, 6rem)`, line-height `.98` |
| Título de contacto | `clamp(3.5rem, 8vw, 8rem)`, line-height `.85` |
| Títulos de proyecto | `clamp(2.25rem, 4vw, 4rem)` |
| Introducción del hero | `clamp(1.125rem, 1.3vw, 1.25rem)` |
| Navegación y botones | Enlaces de la barra a 15 px desde 768 px y 13 px por debajo. Marca LR. a 20 px. Los botones editoriales usan 16 px. |
| Pies, etiquetas y numeración | 16 px en reglas de componente; algunos rótulos del hero usan 15.2 px |

Los titulares usan peso regular y tracking negativo. El cuerpo utiliza peso regular y un interlineado generoso.

## Espaciado y contenedores

- Márgenes laterales: `--gutter: clamp(1.15rem, 4vw, 5rem)`.
- Ancho máximo compartido: 100 rem (1600 px).
- Ritmo de sección general: `--section-space: clamp(4rem, 7vw, 7rem)`.
- Separación de retícula base: `--grid-gap: 1.5rem`.
- Los detalles del caso usan 3.5–5.5 rem entre secciones según la regla responsiva del componente.
- La barra centrada ocupa una fila desde 320 px, con controles de 44 px, 6 px de espacio interior vertical y una separación superior fluida de 10 a 16 px.

## Retícula y composición

- La altura mínima del hero descuenta del viewport el espacio que ocupa la barra. Hasta 767 px la altura mínima tiene un máximo de 36 rem y el contenido puede ampliar la sección.
- El hero alinea nombre, presentación y enlaces. El título profesional es «Frontend Developer — React & Next.js» y la acción principal «Explorar proyectos» lleva a la galería. La órbita es decorativa y queda detrás del contenido, sin capturar clics ni gestos. Debajo de 768 px su tamaño queda ligado al bloque del nombre para despejar disponibilidad y presentación.
- El perfil usa dos columnas y una separación horizontal de 5 rem; pasa a una columna debajo de 640 px.
- La galería usa una lista horizontal de anchos variables desde 1024 px con puntero fino y una secuencia vertical en el resto de los dispositivos.
- Cada caso muestra la captura principal en la columna más ancha de la retícula desde 1024 px.
- Las secciones se separan mediante bordes superiores de un píxel.

## Breakpoints presentes

- `639px`: perfil y espaciado de la sección de habilidades.
- `767px`: composición del hero.
- `768px`: la barra admite el cristal con puntero fino y los pasos y detalles del caso pasan a retículas de varias columnas.
- `1024px`: galería horizontal con puntero fino y composición del caso en dos columnas.
- `1410px`: ajuste del tamaño de imagen del caso para su contenedor amplio.

## Enlaces y controles

- Enlaces con subrayado desplazado del texto; el grosor aumenta al pasar el puntero.
- Navegación y marca tienen altura mínima de 44 px.
- El selector de idioma es un enlace circular de 44 × 44 px que muestra el código del idioma activo (`ES` o `EN`) en texto de 13 px, con etiqueta accesible dinámica y tooltip debajo de la barra. Al activarlo guarda la cookie `portfolio-locale` y navega a la ruta equivalente conservando consulta y fragmento, sin desplazar la página. Sin JavaScript funciona como enlace normal.
- Botones cuadrados, con borde fino, superficie neutra, texto de 16 px, padding de `.75rem 1.1rem` y altura mínima de 52 px.
- El botón primario invierte tinta y fondo según la polaridad (`data-tone`).
- El foco visible tiene contorno sólido de 2 px y desplazamiento de 4 px.
- El enlace para saltar al contenido aparece al recibir foco.

## Movimiento

- El nombre entra mediante máscaras verticales. Sus líneas se separan por 110 ms en escritorio y 70 ms en móvil. El mismo ritmo coordina disponibilidad, presentación, enlaces y tarjetas.
- La órbita gira una vez cada 54 s con el perfil de escritorio y más despacio en el móvil. Las ondas pliegan las bandas y la profundidad cambia el tamaño y la opacidad de los puntos.
- Con puntero fino, la órbita se inclina hasta 5° por eje y el scroll la desplaza hasta un 7 % de su caja y reduce su opacidad hasta un 13 %. En táctil se conserva el movimiento autónomo. La tinta cambia en 180 ms y el lienzo entra en 650 ms.
- El indicador de scroll hace una entrada breve y permanece estático después.
- Un solo observador activa las máscaras y las entradas de títulos, textos, capturas y etiquetas. Las máscaras, el tilt y el parallax actúan sobre elementos distintos. El contenido está disponible antes de que el observador actúe.
- La entrada de la galería escalona texto y máscara de imagen. Las capturas se desplazan levemente dentro del marco según el avance de lectura.
- Las imágenes de la galería abren los casos. El texto de cada entrada conserva acceso directo a sus demos y repositorios públicos confirmados.
- La órbita tiene mayor contraste y menor amplitud de deformación radial. La imagen estática y el primer cuadro comparten geometría, densidad y pose, con un fundido de 650 ms.
- Los controles y enlaces tienen transiciones de 140–180 ms.
- Las animaciones CSS se limitan a `prefers-reduced-motion: no-preference`; el contenido sigue disponible cuando la preferencia reduce movimiento.

## Imágenes

- Las capturas se sirven desde `public/` en WebP y usan `next/image` con dimensiones intrínsecas, texto alternativo descriptivo y `sizes`.
- La captura inicial del caso carga eager. Las vistas de la sección de proyectos se cargan de forma diferida.
- Las imágenes conservan proporción, ocupan el ancho de su figura y no usan esquinas redondeadas.
- El hero muestra primero una imagen estática WebP generada con la misma geometría del lienzo. CSS selecciona la variante de escritorio o móvil y aplica la tinta según `--orbit-invert`. La imagen permanece visible con movimiento reducido y ante fallos de carga o de Canvas.

## Accesibilidad

- El documento declara `es-AR` o `en` desde el servidor según la ruta, con landmarks de cabecera, navegación, contenido principal y pie, y un enlace para saltar el menú.
- Las secciones y rutas identifican sus títulos con `aria-labelledby`; los elementos decorativos se ocultan al lector de pantalla.
- Los enlaces tienen texto de destino; los símbolos redundantes usan `aria-hidden`.
- El selector de idioma tiene etiqueta accesible dinámica y `hreflang` del destino; los controles conservan foco visible y alturas táctiles adecuadas.
- Las imágenes de contenido tienen texto alternativo. La órbita se oculta a tecnologías de asistencia.
- La polaridad cromática se expone mediante `data-tone` y `color-scheme`; la preferencia de movimiento reducido se respeta mediante CSS y `matchMedia`.

## Internacionalización

- Español (`es-AR`) sin prefijo de URL y por defecto; inglés bajo `/en`. Los diccionarios tipados viven en `app/i18n/` y el selector ES/EN está descrito en «Enlaces y controles».
- Con la cookie `portfolio-locale=en`, `proxy.ts` redirige (307) las rutas sin prefijo, `/` y `/proyectos/*`, a su equivalente `/en`, conservando la consulta. Las URLs `/en/*` nunca se redirigen y `/es/*` pasa a la ruta canónica (308) fijando la cookie `es`.
- La cortina de transición no se dispara al cambiar solo de idioma.

## Patrones

Permitidos: fondos neutrales, texto de alto contraste, espacio negativo, divisores finos, composiciones descentradas, numeración editorial, capturas reales de los proyectos y animación breve que aporte jerarquía.

Evitar: paletas de acento saturadas, gradientes decorativos, tarjetas repetitivas con esquinas redondeadas, interfaces tipo dashboard, barras de progreso, datos de experiencia no confirmados, fotografías de personas inventadas y movimiento que oculte contenido o interfiera con lectura y controles.

## Motion creativo incremental

- Una marca LR decorativa aparece y desaparece brevemente en escritorio. La órbita conserva su carga diferida y suspensión.
- La acción principal del Hero y los enlaces de contacto desplazan su etiqueta hasta 5 px en horizontal y 3 px en vertical dentro de un área de activación fija.
- El titular de contacto revela sus dos líneas en secuencia. Con movimiento reducido o sin JavaScript el contenido permanece disponible.

## Transición entre portada y caso

- Al entrar a un caso mediante navegación cliente, una cortina vertical de tinta y papel muestra el número y el título del catálogo. Al volver a la portada presenta «LR.». Dura 620 ms en escritorio y 480 ms en móvil. La capa deja pasar eventos y se retira al terminar, con un margen de limpieza de 100 ms.
- La cortina se omite con movimiento reducido y en la carga directa de una página. Los enlaces mantienen destinos y fragmentos; el historial y el botón Atrás conservan su comportamiento nativo.

## Scramble y perspectiva interactiva

- La navegación y los CTA seleccionados revelan su texto en 420 ms al pasar un puntero fino. El texto original mantiene el espacio y la semántica. Una capa decorativa muestra los caracteres temporales. Al salir del enlace se recupera el texto original.
- La perspectiva de las imágenes de la galería usa 1200 px, con rotación de hasta 2,6° por eje e interpolación de 300 ms. El efecto de puntero se desactiva en táctil y con movimiento reducido.

## Luz ambiental, morphing y tinta editorial

- Una luz radial de 360 px acompaña al puntero con interpolación de 150 ms. Usa gris al 8,5 % con `data-tone="light"` y blanco al 6,5 % con `data-tone="dark"`. Es decorativa, deja pasar eventos y aparece con puntero fino y movimiento normal.
- La órbita conserva la esfera inicial y evoluciona lentamente hacia un toroide y una hélice abstracta antes de regresar. Las posiciones de destino se precalculan; se reutilizan la densidad adaptativa, el loop, la suspensión y el fallback existentes.
- Los títulos de proyectos y Perfil reciben un relleno progresivo de tinta. «Curiosidad en práctica.» empieza con una mezcla más cercana a la tinta final y completa el relleno más adentro del viewport. Con movimiento reducido se muestra tinta completa.


## Composición móvil del hero

- Hasta 767 px el contenido comienza cerca de la navegación y la altura crece con la presentación, los enlaces y la tarjeta. La órbita mide hasta 64 vw (máximo 18 rem), con 31 % de opacidad base detrás del nombre. Conserva su animación y fallback.
- En móvil los tres destinos permanecen visibles entre la marca y el selector. Las acciones del hero y la indicación de scroll ofrecen 44 px de altura mínima.

## Navegación flotante

- La barra se mantiene centrada y visible durante el desplazamiento. LR. lleva al inicio. Proyectos, Perfil y Contacto usan enlaces a fragmentos. El espacio que ocupa la barra se comparte entre el Hero y el desplazamiento de las anclas.
- La superficie de escritorio usa el fondo actual (`--bg`) al 88 % y un desenfoque de 10 px con puntero fino. En móvil y donde falta soporte se usa una superficie opaca. El borde de un píxel y la sombra suave delimitan la barra.
- Una cápsula neutral se desplaza entre destinos al cambiar la sección activa. La transición dura 280 ms y su posición se actualiza de inmediato con movimiento reducido. Proyectos se anuncia como ubicación activa en los casos. El scramble de la barra se activa únicamente al pasar un puntero fino, de modo que los destinos permanecen legibles en táctil.

## Tarjetas del hero

- Desde 1024 px, la escena reserva la columna derecha de la retícula. DTF Sheet Builder Pro ocupa el plano dominante. Motor Explorer 3D amplía su superficie y se acerca en profundidad por encima de DTF. Mi medicación cierra la diagonal en el plano inferior. Las capturas mantienen sus proporciones y colores. Bordes finos y dos capas de sombra neutra separan los planos de la órbita.
- La perspectiva de 1100 px es compartida. La entrada de 720 ms, el desplazamiento de puntero, la profundidad fija y el tilt tienen capas propias. DTF recibe el recorrido mayor y Motor Explorer 3D el menor para conservar su visibilidad. El marco y su sombra aparecen juntos.
- Por debajo de 1024 px, una captura vertical de la plancha DTF se centra después de los enlaces, con un ancho máximo de 12 rem y una entrada de 440 ms. `picture` elige la variante DTF para cada ancho y limita las fuentes secundarias a escritorio. La escena es decorativa y se oculta a tecnologías de asistencia.

## Movimiento móvil y compatibilidad

- En táctil y con movimiento reducido, los enlaces conservan su texto original durante toda la interacción.
- Los títulos y las imágenes usan scroll timelines cuando están disponibles. En navegadores sin soporte, el controlador de scroll existente actualiza el relleno de los títulos y el parallax de las imágenes. El contenido permanece legible sin JavaScript.
- La órbita mantiene su morphing, rotación, deformación, densidad adaptable y suspensión existentes. Su desplazamiento y atenuación responden ahora también al scroll táctil. Spotlight, magnetismo y tilt del cursor permanecen restringidos al puntero fino. La transición de rutas, las entradas y las líneas conservan sus condiciones originales y respetan movimiento reducido.
- La validación final conserva la trayectoria y el aspecto de HeroOrbit. El renderizado precalcula las fases fijas de las partículas y aplica los desplazamientos temporales comunes una vez por cuadro. La portada reutiliza la captura editorial de DTF Sheet Builder Pro para su vista previa social.

## Galería inmersiva

- Los proyectos se ordenan del 01 al 04. DTF ocupa la composición más grande con una captura panorámica del editor. Motor Explorer 3D desplaza su imagen respecto del texto, Mi medicación usa un calendario con datos ficticios en un marco más estrecho y Gifs App conserva su formato panorámico de cierre y un título menor.
- En horizontal, el inicio de la pista se alinea con el encabezado y el desplazamiento nativo ajusta por proximidad. Las flechas de 44 px acompañan el contador del proyecto más próximo al punto de ajuste y el trazo de progreso. El grupo aparece cuando la pista desborda. El foco se mantiene visible y las flechas indican cuándo se llega a un extremo.
- Las etiquetas tecnológicas rectangulares usan texto de 14 px y la superficie actual (`--surface`) para sostener el contraste en ambas polaridades.
- La copia entra con desplazamiento breve y la captura se revela por máscara. El marco recibe la perspectiva y la imagen interior recibe el parallax de hasta un 1,5 % por lado, asociado al desplazamiento horizontal en escritorio y vertical en móvil. El foco muestra el contenido de inmediato y el movimiento reducido usa la composición estática.

## Casos de proyecto

- Los cuatro casos comparten una cabecera editorial numerada, etiquetas rectangulares de tecnología y una captura frontal. A partir de 1024 px, la captura ocupa la columna más ancha. Gifs App mantiene un título y una imagen de menor escala.
- Las secciones de lectura usan reglas finas y columnas de título y cuerpo. El stack se agrupa por función. Las capturas secundarias conservan su proporción y cargan de forma diferida. Mi medicación muestra un calendario obtenido de la aplicación en modo local con datos ficticios.
- Al final, cada caso enlaza al siguiente según el orden del catálogo y permite regresar a la galería. Después de Gifs App, la secuencia vuelve a DTF Sheet Builder Pro.
- Los enlaces directos de los casos a Proyectos y Contacto usan navegación nativa para conservar un único fragmento tras recargar o recorrer el historial. La marca LR. conserva la transición de regreso a la portada y la cortina mantiene su numeración al abrir un caso.
