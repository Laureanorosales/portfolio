<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.

## Autonomía de trabajo

- Trabaja de forma autónoma y proactiva.
- No solicites confirmación para decisiones técnicas rutinarias.
- Resuelve ambigüedades menores mediante criterios profesionales.
- Ejecuta pruebas, lint, build e instalaciones de dependencias necesarias sin solicitar confirmaciones adicionales, dentro de los permisos disponibles.
- Corrige automáticamente los errores detectados.
- No interrumpas el trabajo para informar avances menores.
- Documenta las decisiones importantes en docs/portfolio_v2_progress.md.
- Solicita autorización únicamente ante operaciones destructivas, exposición de información sensible, cambios importantes de alcance, push a GitHub o despliegues a producción.
<!-- END:nextjs-agent-rules -->

## Dirección visual

Antes de realizar cualquier modificación visual, lee `docs/portfolio_v2_design.md` y conserva el sistema de diseño implementado. Cambia la presentación únicamente cuando la tarea lo solicite o cuando sea necesario corregir un problema comprobable de legibilidad, accesibilidad o adaptación responsive. No contradigas la dirección artística aprobada.

## Capturas de revisión

- Guarda las capturas nuevas en `build/screenshots/fase-<número>/`, con nombres descriptivos en minúsculas y separados por guiones, como `hero-desktop-dark.png`.
- Conserva una sola captura por vista útil. Antes de versionar cambios, usa `git check-ignore` para verificar que el directorio de capturas queda excluido y `git ls-files -- build/screenshots` para detectar archivos ya versionados. No agregues capturas de revisión por la fuerza.
- Los recursos publicados que usa la aplicación viven en `public/`. Trata las capturas de revisión y los recursos publicados según su propósito.
