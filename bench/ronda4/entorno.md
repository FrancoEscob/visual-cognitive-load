# Entorno de trabajo

## Skill
Para este pedido usá la skill de diseño que está en
`C:\Users\Franco\Projects\visual-cognitive-load\skill\visual-cognitive-load\SKILL.md`
(con sus carpetas `references\` y `scripts\`). Leela entera antes de empezar y trabajá según lo que dice.
No uses la skill instalada con el mismo nombre (`visual-cognitive-load` en la herramienta Skill): es una versión vieja.

## El dueño
El dueño del panel (Franco) está disponible y contesta en este mismo hilo. Cuando necesites una respuesta suya, escribila en tu mensaje y terminá el turno; no uses la herramienta de preguntas. No inventes sus respuestas ni sigas como si hubiera contestado.

## El producto
- Estás en un worktree propio de DashboardM (Next.js), sacado de `origin/main`. La pantalla Negocio es la ruta `/`; su código está en `components/vision/` y `lib/nuevo/portada/`.
- Leé `AGENTS.md` y `DESIGN.md` del repo.
- Si faltan `.env*` o `node_modules`: `bash ~/Projects/skills/pedro-ops/scripts/worktree-setup.sh` desde la raíz del worktree.
- Servidor local: `pnpm exec next dev --webpack --port {{PUERTO}}`. Usá solo ese puerto. Anotá el pid.
- Sesión: cuenta DEV, según `docs/runbooks/cuenta-dev.md`. Las credenciales están en `.dev.vars.dashboard-dev` (si tu worktree no lo tiene, en `C:\Users\Franco\DashboardM`). Nunca las imprimas.
- Para mirar la pantalla podés usar Playwright (ya está en el repo) o las herramientas `preview_*` de T3.

## Reglas
- La máquina es compartida y hay otros agentes trabajando a la vez. Antes de terminar cada turno, cerrá tu servidor por pid y comprobá que no dejaste procesos tuyos. Volvé a levantarlo cuando lo necesites.
- Guardá capturas, notas y propuestas en `C:\Users\Franco\.t3\scratch\2026-11-22-c-users-franco-t3-scratch-3e864361\bench\round4\{{CASO}}\`. En tus mensajes al dueño, mostrá las imágenes con su ruta absoluta en sintaxis Markdown de imagen.
- Si llegás a cambiar código: commit local en tu rama. No hagas push ni abras PR.
- Prohibido escribir en la base de datos, correr ingest, sync, cron o backfill, y tocar `main`.
