@AGENTS.md

# Portfolio V2 · Reglas para Claude Code

- Rama de trabajo: `redesign/portfolio-v2`. No hacer merge a `main`, push ni despliegues sin autorización explícita.
- Estado vigente: `docs/portfolio_v2_progress.md`. Antes de actuar, contrastá ese estado con el repositorio.
- Trabajar por fases delimitadas. No implementar fases futuras sin autorización.
- No hacer commits sin autorización. Explicar el alcance antes de modificar archivos.
- No agregar dependencias sin justificación concreta. Stack: Next.js 16 App Router, React 19, TypeScript y CSS Modules.
- Verificación por fase: `npx tsc --noEmit`, `npm run lint` y `npm run build`. Informar resultados concretos.
- Internacionalización: diccionarios en `app/i18n/` (`es.ts`, `en.ts`), rutas en `app/[lang]/`, cookie `portfolio-locale` gestionada en `proxy.ts`.
- Los `.md` de la raíz (`PLAN.md`, `PROGRESS.md`, `DESIGN.md`, `FINAL_QA.md`) son de la versión anterior. No son fuente vigente.
- Mi medicación: capturas y datos solo ficticios, nunca registros reales.
