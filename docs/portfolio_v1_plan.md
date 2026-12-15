# Dirección del portfolio de Laureano Rosales

> La presentación aprobada está descrita en [portfolio_v2_design.md](portfolio_v2_design.md). Cualquier intervención visual debe conservar esa dirección editorial monocromática, la tipografía monumental, el arte abstracto, los proyectos y las animaciones existentes.

## Objetivo

Presentar a Laureano como desarrollador frontend en formación, con aprendizaje autodidacta y una práctica de desarrollo asistido por IA descrita con honestidad. DTF Sheet es el proyecto principal; Gifs App, el secundario. No inventar experiencia, clientes ni resultados.

## Dirección artística

La portada adopta una identidad editorial monocromática, inspirada en la referencia visual de `referencias/` sin reproducirla literalmente. El nombre en dos líneas, monumental y de peso regular, es la pieza central de un hero cercano a la altura de pantalla. Una forma abstracta difuminada, construida con capas CSS, sugiere materia digital detrás del texto. La navegación, disponibilidad, descripción y enlaces mantienen una presencia discreta.

La paleta usa negro casi puro, blanco y grises neutros; el tema claro invierte la relación manteniendo la misma jerarquía. DM Sans local se conserva por sus proporciones contemporáneas, su licencia OFL y su disponibilidad sin red; su peso regular, escala y espaciado definen el carácter editorial. Las secciones utilizan espacio negativo, divisores, asimetría y numeración de los dos proyectos, sin tarjetas repetitivas.

## Estructura y movimiento

- Mantener Next.js, React, TypeScript, CSS Modules y el sistema de tema persistente con seguimiento del sistema.
- Conservar el caso `/proyectos/dtf-sheet`, las capturas reales, los enlaces verificados, los metadatos y el estado del CV.
- Presentar DTF Sheet en una composición amplia y Gifs App en una escala secundaria. Organizar perfil y habilidades mediante columnas y divisores; cerrar con contacto tipográfico.
- Usar CSS y el observador existente para la entrada escalonada del nombre, la forma, el indicador de desplazamiento y la revelación de imágenes. No ocultar contenido esencial si falla JavaScript. Respetar movimiento reducido.
- El nombre es el principal candidato LCP de portada; las imágenes fuera del hero cargan diferidas y conservan dimensiones y `sizes` responsivos.

## Validación y continuidad

Validar lint, tipos, build, consola, accesibilidad y desbordamiento; inspeccionar ambos temas en 320, 390, 768, 1024, 1440 y 1920 px. Conservar los enlaces de ancla y la navegación por teclado. El CV está disponible en `public/Laureano_Rosales_CV.pdf`; el repositorio de DTF Sheet solo debe mostrarse cuando se confirme su acceso público. No hacer push ni desplegar sin autorización.

El título profesional es «Frontend Developer & AI Enthusiast». El CV acredita el título de Técnico Superior en Desarrollo de Software; comunicarlo junto al aprendizaje continuo, sin atribuir seniority ni especialización en IA. Para el estado de verificación y publicación, consultar `portfolio_v1_final_qa.md`.
