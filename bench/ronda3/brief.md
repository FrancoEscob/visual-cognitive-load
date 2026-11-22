# Ronda 3: mejorar la pantalla Negocio real de DashboardM

Estás en un worktree propio de DashboardM (Next.js), sacado de `main`. Tu trabajo: **mejorar la pantalla Negocio que ya existe** (ruta `/`, código en `components/vision/*` y `lib/nuevo/portada/*`). No es un rediseño desde cero ni un HTML aparte: es cirugía sobre el código real.

{{BRAZO}}

## Qué se busca
Mantener la identidad del panel, bajar la carga cognitiva y mejorar el diseño. Al dueño le encanta cómo se ve hoy. Míralo antes de tocar nada:
- `C:\Users\Franco\.t3\scratch\2026-11-22-c-users-franco-t3-scratch-3e864361\bench\round3\original-1.png`
- `C:\Users\Franco\.t3\scratch\2026-11-22-c-users-franco-t3-scratch-3e864361\bench\round3\original-2.png` (con la franja roja de alerta arriba)

Quien la abre (dirección, paid media, comercial) quiere responder rápido: qué hay que decidir hoy, cómo vamos frente al plan del mes y dónde está pasando.

## Fijo (no se toca)
- La identidad: negro cálido, serif en titulares con cifra en cursiva, rayados de `.superficie-estado`, un solo rojo semántico, tokens de `DESIGN.md`. El resultado tiene que verse como el mismo panel, no como otra app. No cambies a tema claro.
- El orden general de las secciones, los cálculos, las métricas, las consultas y el significado de los textos. Las cifras deben ser las mismas que en producción.
- Otras pantallas. Si tocás un componente compartido, comprobá que no rompe otras rutas.

## Libre
Espaciado, agrupación, contraste, tamaños de texto, qué se repite y qué se quita, qué se pliega, cómo se alinean rótulo y cifra, solapes. Cada cambio tiene que tener un motivo concreto que se vea en la pantalla.

## Cómo trabajar
1. Leé `AGENTS.md`, `DESIGN.md` y `docs/design/` (sobre todo 07, 08b y 09). Antes de tocar una métrica, `CONTEXT.md`.
2. Si faltan `.env*` o `node_modules`, corré `bash ~/Projects/skills/pedro-ops/scripts/worktree-setup.sh` desde la raíz del worktree.
3. Levantá el servidor en **tu puerto**: `pnpm exec next dev --webpack --port {{PUERTO}}`. Anotá el pid. No uses el 3000.
4. Iniciá sesión con la cuenta DEV según `docs/runbooks/cuenta-dev.md` (credenciales en `.dev.vars.dashboard-dev` del checkout principal `C:\Users\Franco\DashboardM` si tu worktree no lo tiene; nunca las imprimas). Para mirar la pantalla podés usar las herramientas `preview_*` de T3 o Playwright (ya está en el repo).
5. Capturá la pantalla **antes** de tocar nada, a 1440 px de ancho y a 390 px (primer pantallazo y página completa).
6. Hacé los cambios. Comprobá en el navegador cada uno.
7. Capturá **después**, con los mismos anchos y periodo (Mes, el de hoy).
8. `pnpm lint` y `pnpm check:design` deben pasar (si `check:design` ya fallaba antes de tus cambios, decilo).
9. Commit en tu rama local `{{RAMA}}`. **No hagas push ni abras PR.**
10. Cerrá tu servidor por pid y comprobá que no dejaste procesos tuyos.

## Entrega
En `C:\Users\Franco\.t3\scratch\2026-11-22-c-users-franco-t3-scratch-3e864361\bench\round3\{{SLUG}}\` dejá:
- `antes-1440.png`, `antes-1440-full.png`, `antes-390.png`, `despues-1440.png`, `despues-1440-full.png`, `despues-390.png`
- `NOTAS.md`: en español claro, lista corta de cada cambio (qué se ve distinto, por qué baja la carga, archivo tocado), qué problemas viste y decidiste no tocar, y el resultado de lint y check:design.

Tu respuesta final: ruta del worktree, rama, hash del commit y 5 líneas de resumen.

Prohibido: escribir en la base de datos, correr ingest/sync/cron/backfill, tocar `main`, publicar nada.
