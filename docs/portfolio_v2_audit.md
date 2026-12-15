# Auditoría del portfolio

## Arquitectura y dependencias

Aplicación Next.js 16.2.7 con App Router, React/React DOM 19.2.4 y TypeScript 5. La portada es una composición de servidor que reúne Hero, Projects, Skills y Contact; `app/layout.tsx` aporta metadatos, tipografía local DM Sans, navegación, pie y controladores globales. Hay una ruta de caso de estudio en `app/proyectos/dtf-sheet`. Las dependencias de producción son solo Next y React; desarrollo usa TypeScript, ESLint 9 y `eslint-config-next`. No hay librería de animación ni iconos declarada. Las imágenes del portfolio viven en `public/`; hay configuración de Next y Vercel.

## Componentes y secciones

- Globales: Navbar/ThemeSelect, Footer, Reveal, RouteCurtain, MotionInteractions, ScrambleMotion y ScrollMotion.
- Portada: Hero (con HeroOrbit), Projects, Skills y Contact.
- Caso: DTF Sheet, con estilos modulares y contenido de proyecto en `app/projects.ts`.
- El directorio `app/components` separa estilos CSS Modules por componente; `app/cv.ts` y `app/theme.ts` centralizan datos auxiliares.

## Animaciones

Implementación propia con CSS, Canvas y APIs del navegador: órbita de partículas con deformación/morphing adaptativo, máscara y entrada escalonada del hero, reveal mediante IntersectionObserver, scramble tipográfico, tilt/parallax y spotlight de puntero, líneas e imágenes vinculadas al scroll, enlaces magnéticos y cortina de transición de ruta con `usePathname`. Scroll timelines CSS tienen alternativa por scroll/resize. No se instalaron GSAP, Framer Motion ni otras librerías. Se respetan `prefers-reduced-motion`; se documentan fallbacks para Canvas y compatibilidad.

## Temas

Claro y oscuro mediante variables CSS en `app/globals.css` y `data-theme`. Antes de una elección manual se sigue `prefers-color-scheme`; la selección se guarda en `localStorage` con la clave `portfolio-theme`. Un script temprano del layout establece la preferencia guardada antes de pintar. La estructura y la gráfica de la órbita se comparten; cambian tinta y superficies.

## Responsive y rendimiento

El sistema declara breakpoints alrededor de 639/767/768, 1024 y 1410 px. Navbar, perfil, proyectos y caso reordenan columnas; el hero ajusta la órbita y el tamaño tipográfico. `portfolio_v2_design.md` registra objetivos de accesibilidad y layout. `portfolio_v1_progress.md` informa revisiones emuladas en 320–430 px y escritorio, sin overflow en esas comprobaciones; no equivale a validación en dispositivos físicos. También anota una muestra local de 2,3 s: 60 FPS en escritorio sin limitación y 30,2 FPS en Pixel 7 emulado con CPU 4×, con ~1 s de tareas; señala consumo significativo bajo CPU restringida. La órbita Canvas con partículas, morphing y listeners/efectos interactivos es la zona de mayor costo probable. No se ejecutaron mediciones durante esta auditoría.

## Base reutilizable para la dirección futura

HeroOrbit y sus geometrías/animación ofrecen un punto de partida para escenas interactivas; Projects y sus capturas `next/image` sirven de base para una galería; Reveal/ScrollMotion y RouteCurtain aportan infraestructura de aparición/transición; Navbar y ThemeSelect permiten evolucionar la navegación manteniendo tema y accesibilidad; CSS Modules por sección permiten encapsular tarjetas y layouts. Las interacciones existentes de tilt, spotlight y parallax pueden adaptarse como prototipos para tarjetas flotantes. El estado actual es editorial monocromático y no incluye una galería inmersiva ni tarjetas 3D completas.

## Diferencias frente al último commit

HEAD es `a93cb4c` (`feat: adapt motion for mobile devices`). `git status --short` y `git diff --stat HEAD` no mostraron cambios locales al iniciar la auditoría: el árbol de trabajo estaba limpio. El informe nuevo es el único archivo generado por esta tarea y queda, por tanto, como cambio local posterior al commit.
