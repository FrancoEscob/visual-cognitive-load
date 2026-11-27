# visual-cognitive-load (V5)

Skill de diseño de interfaces y microcopy para agentes de código (Claude Code, Codex, Antigravity, Cursor) enfocada en reducir **carga cognitiva extrínseca** sin empujar a plantillas genéricas de IA.

Combina criterio operativo y medición real en navegador:
- **5 modos dinámicos:** `Design`, `Redesign`, `Polish`, `Audit / Review` y `UI Copy` (escalados al riesgo del cambio, sin ceremonias rígidas).
- **5 capas de causa raíz:** `Content` → `Structure` → `Form & Interaction` → `Visual language` → `Polish`, respetando la identidad visual cerrada de productos existentes.
- **6 mecanismos cognitivos + ciencia con excepciones reales:** Hunting, Holding, Re-checking, Decoding, Guessing, Straining — con límites reales (Sweller, Cowan, Seow en tablas expertas, Piepenbrock en modo oscuro, MAYA, APCA).
- **Dashboards y tablas (Knaflic / Tufte / Cleveland & McGill):** títulos con conclusión, leyendas integradas, gris + 1 acento y reducción de carditis.
- **Microcopy sin slop (`unslop`):** elimina frases genéricas de IA y copy redundante sin aplanar la voz del producto.
- **Sonda DOM cero dependencias (`scripts/audit.mjs` + `scripts/cognitive-probe.js`):** corre sobre Chrome/Chromium local por CDP en varios anchos (emulando touch en móvil) y mide contraste perceptual APCA (`Lc`), áreas táctiles reales (`elementFromPoint`), desbordes, bordes fantasma, anidamiento de contenedores, cifras repetidas y competencia en la primera pantalla.

## Estructura

| Ruta | Qué contiene |
|---|---|
| `skill/visual-cognitive-load/SKILL.md` | Protocolo principal (5 modos, 5 capas, Surface Intent, pisos medibles y sonda). |
| `skill/visual-cognitive-load/references/` | Referencias por dominio: `dashboards-and-tables.md`, `interactions-and-flows.md`, `ui-copy-unslop.md`, `anti-generic-maya.md`, `ai-ui-traps.md`, `cognitive-science.md`. |
| `skill/visual-cognitive-load/scripts/` | Sonda DOM cero dependencias (`audit.mjs` + `cognitive-probe.js`). |
| `historial/` | Evolución de V1 a V5 (`V5-DISENO.md`, `HISTORIA.md`, `DISCUSION-V2.md`, `RONDA-4.md`). |
| `research/` | Síntesis de fuentes (`enrico-tartarotti/distilled-insights.md`, `skills-sh/distilled-skills-sh.md`, guías y dossier original). |

## Instalación

```bash
git clone https://github.com/FrancoEscob/visual-cognitive-load.git ~/Projects/visual-cognitive-load

# Claude Code
ln -s ~/Projects/visual-cognitive-load/skill/visual-cognitive-load ~/.claude/skills/visual-cognitive-load

# Codex / Antigravity / otros agentes que leen .agents/skills
ln -s ~/Projects/visual-cognitive-load/skill/visual-cognitive-load ~/.codex/skills/visual-cognitive-load
```

### Uso de la sonda DOM

Requiere Node 22+ y Chrome/Chromium/Edge local (sin instalar dependencias):

```bash
node skill/visual-cognitive-load/scripts/audit.mjs <url-o-archivo> \
  --widths 390,1440,2560 \
  --screenshots ./audit-shots \
  --json
```

Para páginas detrás de login, pasá `--cookie name=value` o `--storage-state <playwright-state.json>`.
