# visual-cognitive-load

Skill de diseño de interfaces para agentes (Claude Code, Codex, Antigravity) centrada en **carga cognitiva**: diseñar, rediseñar o auditar pantallas (SaaS, dashboards, landings, formularios, onboarding) para que se entiendan rápido, sin caer en plantillas genéricas.

Combina dos capas:
- **Criterio** (no determinista): dirección de arte, identidad y novedad. Se apoya en el principio MAYA y en el paper de DRS 2024 sobre equilibrar la carga cognitiva en el trabajo de diseño.
- **Medición** (determinista): un probe que corre en el navegador real y mide contraste APCA, jerarquía, longitud de línea, toques chicos, anidamiento de tarjetas y desbordes. La idea viene del método de `pritamux/gridlines`.

## Qué hay acá

| Carpeta | Qué es |
|---|---|
| `skill/visual-cognitive-load/` | La skill instalable: `SKILL.md`, `references/` y `scripts/` (`audit.mjs` + `cognitive-probe.js`). |
| `research/` | El dossier (`research-visual-cognitive-load.md`), la nota de handoff, el chat original de Linux, el paper de DRS 2024, las skills y fuentes que se estudiaron (`fuentes/`) y la prueba A/B con sus capturas. |
| `bench/ronda1/` | Benchmark 1: 3 modelos × 2 esfuerzos × con/sin skill, haciendo una pantalla desde cero. Reporte en `report.html`. |
| `bench/ronda2-fallida/` | Benchmark 2, cancelado. Se guarda como lección: ver `historial/HISTORIA.md`. |
| `bench/ronda3/` | Benchmark 3: Opus 5.5 y Fable 5.2, con/sin skill, mejorando la pantalla Negocio real de DashboardM. Brief y notas de cada corrida. |
| `bench/ronda4/` | Benchmark 4: cuatro pedidos distintos sobre Negocio con Opus 5.5 usando la skill, con un agente haciendo de dueño. Notas de entorno y la crítica de cada agente. |
| `historial/` | `HISTORIA.md` (rondas 1 a 3), `DISCUSION-V2.md` (por qué se rehízo), `RONDA-4.md` (la prueba con agentes y la versión 3) y `chat-gemini.md`. |

## Instalar la skill en Linux

```bash
git clone https://github.com/FrancoEscob/visual-cognitive-load.git ~/Projects/visual-cognitive-load
ln -s ~/Projects/visual-cognitive-load/skill/visual-cognitive-load ~/.claude/skills/visual-cognitive-load
# Codex / Antigravity: el mismo enlace en su carpeta de skills, si se usan.
```

El probe necesita Node y un Chrome o Chromium local: `node skill/visual-cognitive-load/scripts/audit.mjs <url-o-archivo> [--widths 390,1440,2560] [--screenshots <dir>] [--json]`.

## Fuente de verdad

En Windows, la skill vive en `C:\Users\Franco\Projects\skills\visual-cognitive-load`, enlazada a `~/.claude/skills`. Ese es el original, y esta copia salió de ahí el 22/11/2026. De acá en adelante conviene editar en este repo y enlazar la skill desde acá en las dos máquinas.
