# Portfolio V2 · Plan de implementación

Rama de trabajo `redesign/portfolio-v2`. La auditoría y la dirección visual se consultan en sus documentos de referencia. El estado de las fases se registra en el [progreso de Portfolio V2](portfolio_v2_progress.md).

## Catálogo y contenido

El orden del catálogo determina la numeración editorial, la secuencia de la galería y la selección de tarjetas del hero.

| Orden | Proyecto | Ruta del caso | Contenido y recursos |
|---|---|---|---|
| 01 | DTF Sheet Builder Pro | `/proyectos/dtf-sheet` | Actualizar el nombre visible y conservar la URL existente, el contenido del caso, la captura y la demo. |
| 02 | Motor Explorer 3D | `/proyectos/motor-explorer-3d` | Enciclopedia interactiva con catálogo, planos y simulación. Stack confirmado en el repositorio. [Demo](https://motor-explorer-3-d.vercel.app/) · [Código](https://github.com/Laureanorosales/Motor-Explorer-3D) |
| 03 | Mi medicación | `/proyectos/mi-medicacion` | Documentar el checklist de mañana, mediodía y noche, las franjas horarias, la persistencia en servidor, el historial por calendario mensual, el cumplimiento diario y la gestión y prueba de notificaciones por dispositivo. Usar capturas con datos ficticios. [Demo](https://calendariochecklist.vercel.app/) |
| 04 | Gifs App | `/proyectos/gifs-app` | Proyecto de curso con una captura panorámica. [Demo](https://gifs-app-laureano.vercel.app/) · [Código](https://github.com/Laureanorosales/03-gifs-app) |

Las **11 capturas PNG** recibidas correspondían a Motor Explorer 3D, Mi medicación y DTF Sheet Builder Pro. La fase 2.0 las clasificó y preparó diez WebP para el hero, la galería y los casos. El inventario, las exclusiones y las fuentes de los stacks se registran en el [progreso de Portfolio V2](portfolio_v2_progress.md).

Para Mi medicación, revisar cada archivo a resolución completa, incluidos el calendario, los paneles de notificaciones y los nombres de dispositivos. Usar únicamente material de demostración libre de información privada, nombres de dispositivos reales y registros personales. Si una captura incumple este criterio, reemplazarla por una tomada en una sesión de demostración.

## Dirección artística y componentes

- **Hero.** El nombre mantiene el primer plano. En escritorio, DTF Sheet Builder Pro aporta la captura dominante. Motor Explorer 3D y Mi medicación ocupan planos secundarios, con perspectiva CSS y proporciones originales. `HeroProjectCards` tomará los tres primeros registros y mostrará sus capturas reales aprobadas. Mientras falte una captura aprobada, su plano quedará libre. En móvil se mostrará una sola tarjeta estática de DTF Sheet Builder Pro y se evitará descargar las otras dos. `HeroOrbit` conservará su morphing adaptativo, suspensión y alternativa estática.
- **Galería y casos.** `Projects` presentará las cuatro entradas. Si alguna carece de imagen aprobada, se mostrará su título, resumen y enlace. Las capturas aparecerán en perspectiva en la portada y frontales en el caso para facilitar la lectura.
- **Identidad.** Conservar DM Sans local, papel y tinta en ambos temas, navegación flotante con indicador activo, perfil y habilidades en composición editorial y contacto con magnetismo discreto.
- **Arquitectura.** Mantener Next.js App Router, React, TypeScript y CSS Modules. `app/projects.ts` será la fuente compartida de orden, nombre, resumen, captura opcional y destinos. Portada, tarjetas y casos seguirán siendo componentes de servidor. Las nuevas islas cliente serán `ActiveSectionNav` y `GalleryControls`. Reutilizar `ThemeSelect`, `Reveal`, los controladores de movimiento y `RouteCurtain`. Las APIs nativas y la infraestructura actual cubren las cuatro entradas sin dependencias adicionales.

## Implementación incremental

| Fase | Archivos, tareas y dependencias | Riesgo y criterio de aceptación |
|---|---|---|
| **2 · Hero y navegación** | Ampliar `app/projects.ts`. Adaptar `Hero/`, `Navbar/` y sus CSS Modules. Incorporar `HeroProjectCards` y `ActiveSectionNav`. Reservar dimensiones para las imágenes y limitar el cristal al área de la barra. Depende de la medición inicial y de la aprobación individual de cada captura que se muestre. | Evitar solapamientos y competencia por la carga inicial. A 320 px se leen nombre y presentación, funcionan las acciones y se solicita una sola captura de proyecto para el hero. En escritorio aparecen hasta tres tarjetas en el orden previsto. Las anclas dejan visible el encabezado de destino y el indicador identifica la sección activa. |
| **3 · Galería inmersiva** | Adaptar `Projects/` y añadir `GalleryControls` sobre el catálogo ordenado. Desde 1024 px con puntero fino, usar desplazamiento horizontal nativo, ajuste por proximidad y controles anterior/siguiente. En pantallas menores o con puntero grueso, presentar una lista vertical. Hasta publicar cada caso, usar su demo o repositorio existente. | Los cuatro proyectos se pueden recorrer con teclado, puntero o tacto. Al enfocar una entrada, queda visible. Los controles reflejan ambos extremos y el scroll vertical de página sigue disponible. Una captura pendiente conserva un destino funcional. |
| **4 · Case studies** | Compartir `ProjectCaseLayout` entre los cuatro casos. Incorporar tecnologías principales y stack en `app/projects.ts`. Derivar el sitemap y la cortina del catálogo. | Las cuatro URLs abren directamente y desde la galería, con metadatos propios, destinos verificados y regreso a la galería. Mi medicación usa recursos preparados para demostración. |
| **5.1 · Refinamiento profesional y visual** | Actualizar la presentación profesional, las capturas pendientes y el ritmo visual de la galería. | Perfil y CTA se entienden desde la primera lectura. Las capturas son legibles y aptas para publicación. |
| **5.2 · Motion Design** | Unificar entradas, perspectiva, profundidad, sombras y transiciones. Revisar también `Skills/`, `Contact/` y los estilos compartidos. Mantener reveal, perspectiva y tilt en capas distintas. | Foco estable, órbita suspendida fuera de vista y contenido visible con movimiento reducido. |
| **6 · Optimización y validación final** | Ejecutar una validación integrada. Corregir las regresiones observadas y repetir las comprobaciones afectadas. Registrar entorno, resultados, limitaciones y recomendación de publicación en [el informe final](portfolio_v2_final_qa.md). | Verificar los cuatro recorridos desde portada hasta caso y destino externo, ambos temas, teclado, tacto, reflujo al 200 %, movimiento reducido y contenido sin JavaScript. Revisar a 320, 390, 768, 1024, 1440 y 1920 px, sin desbordamiento horizontal de página. |

## Refinamientos de la Fase 5

- **5.1.** El Hero presenta «Frontend Developer — React & Next.js» y enlaza a la galería. Perfil describe el uso de agentes de programación. La escena separa mejor sus tres planos y la galería incorpora un contador. Mi medicación usa una portada local con datos ficticios. La captura de resultados de Gifs App depende de que la demo vuelva a consultar Giphy correctamente.
- **5.2.** El ritmo del Hero coordina nombre, enlaces y tarjetas. Cada plano recibe parallax según su profundidad. `Reveal` comparte las entradas de sección, la tinta de Perfil progresa durante el scroll y `RouteCurtain` anima el cambio de ruta cliente sin demorar la navegación. La comparación de rendimiento queda en la Fase 6.

## Rendimiento y cadencia de validación

1. **Una medición inicial antes de implementar.** Obtener una referencia de producción de la rama en escritorio y en Pixel 7 emulado con CPU 4×. Registrar medianas de cinco ejecuciones comparables, distinguiendo carga fría y LCP, FPS y tiempo de tareas durante 2,3 segundos con el hero visible. Registrar también el recurso LCP y las imágenes solicitadas. Los 30,2 FPS y aproximadamente 1.005 ms de tareas móviles documentados son contexto histórico para interpretar la nueva referencia.
2. **Comprobaciones focalizadas durante la implementación.** En el hero, inspeccionar solicitudes por viewport, legibilidad y suspensión del Canvas. En la galería, comprobar foco, scroll y extremos con cuatro entradas. En los casos, comprobar rutas, contenido, privacidad y cortina. En la fase de motion, comprobar preferencias y conflictos de transformación. Reservar trazas adicionales para cambios que afecten carga o animación. Las suites completas y la build de integración se concentran en el cierre.
3. **Una validación completa final.** Ejecutar lint, TypeScript, build de producción y el recorrido funcional integrado. Repetir el protocolo inicial bajo las mismas condiciones. Investigar y corregir aumentos reproducibles de LCP superiores a 200 ms, aumentos superiores al 10 % en tiempo de tareas o caídas superiores al 10 % en FPS. Revisar primero las solicitudes de imágenes y los efectos de composición antes de reducir la calidad de la órbita. Registrar por separado la prueba sostenida en teléfono físico cuando esté disponible.

La Fase 6 cerró con recomendación GO para el portfolio. Giphy HTTP 401 y las limitaciones de cobertura quedaron consignadas en el [informe final](portfolio_v2_final_qa.md). La publicación queda sujeta a revisión y aprobación final.
