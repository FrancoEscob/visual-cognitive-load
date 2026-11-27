# V5: Sustancia concreta + criterio de modelos frontera (27/11/2026)

## Qué problema corrige respecto de V1–V4

- **V1 (`main`):** rica en herramientas reales (grilling adaptativo, tabla contrato de features/user stories útil para E2E, framing MAYA, 6 ejes, referencias científicas, catálogo de trampas), pero escrita como receta rígida paso a paso, con `"Hard Limits (Zero Exceptions)"` que rompían identidad/jerarquía, el número inventado `"1.5 seconds"`, y Diseñar + Rediseñar mezclados en la misma rama.
- **V2 y V3 (`v2-proceso-unico`):** incorporaron las mejores ideas conceptuales (**5 Capas + arreglar en la causa raíz**, énfasis como estructura, acuerdo vivo, propuestas con piezas reales, redacción con grados de libertad según guías 2026 de Anthropic y OpenAI, y la sonda V3), pero reescribieron desde cero dos veces y vaciaron la skill de sus mecanismos concretos.
- **V4 (`4-original-corregida` en Windows):** rebotó al otro extremo pegando parches sobre V1 textual y tirando el criterio de redacción para modelos frontera.

## Qué trae la V5

1. **Un `SKILL.md` compacto (~205 líneas) que combina la sustancia concreta de V1 con el criterio y la arquitectura de V2/V3:**
   - Protocolos dinámicos escalables al costo de equivocarse (sin recetas `"skip to Step 3"` ni `"Zero Exceptions"`).
   - Calibración por superficie (`Operate / Read / Persuade / Experience`).
   - Las **5 Capas** (*Content → Structure → Form & Interaction → Visual language → Polish*) + regla anti-parche (*no bolt-ons*) + *effort per click > click count*.
   - **5 modos separados con claridad:**
     1. **Design (greenfield):** grilling adaptativo + Tabla Contrato dinámica de Features/User Stories (reutilizable en QA/E2E) + MAYA cuando se abre estilo.
     2. **Redesign (existente):** render real + sonda primero, preguntas abiertas sobre fricción e innegociables, acuerdo vivo de 4 líneas, Tabla Contrato con delta (`keep/merge/move/remove/new`), propuesta con piezas reales reordenadas, comparación antes/después.
     3. **Polish (ajuste puntual):** orden de triage en 5 pasos + clasificación de drift en 4 tipos + escalar si la causa está en una capa más profunda.
     4. **Audit / Review:** render + sonda + 6 lentes cognitivas + revisión de sobre-andamiaje para expertos + opción honesta de recomendar no tocar nada.
     5. **UI Copy & Text (`unslop` + carga cognitiva):** modo dedicado para texto de pantalla y landings.
2. **Referencias separadas por dominio (progressive disclosure de 1 nivel):**
   - `references/dashboards-and-tables.md`: **Cole Nussbaumer Knaflic (*Storytelling with Data*)** + Cleveland & McGill + Tufte + reglas clave de `anthropics/data-visualization` y `kpi-dashboard-design` (tablas limpias con whitespace y heatmaps, sorting por valor, bullet charts, excepción de eje en líneas vs. base 0 en barras, paleta CVD-safe, gris + 1 acento, frescura y fórmulas).
   - `references/interactions-and-flows.md`: NN/g 4 Principios + 5-Stage Loop + mecanismos destilados de **30 videos de Enrico Tartarotti** (Linear, Figma, Notion, Apple, Gmail: onboarding sin texto por restricciones, empty states de 5 causas, desacoplar estado de acción, recuperación con Undo/buffers en lugar de modales repetitivos, latencia calibrada por riesgo, Zero-Enter en comandos frecuentes, safe-triangle, contextual disclosure, triage de notificaciones en 3 horizontes y UX híbrida para IA *"fuzzy input, spatial control"*).
   - `references/ui-copy-unslop.md`: higiene cognitiva de microcopy + tu skill `unslop` + tells de 2.ª generación y tabla de sobre-corrección (`taste-skill`, `antislop-copywriting`, `coreyhaines31/copywriting`, `impeccable/clarify`).
   - `references/anti-generic-maya.md`: MAYA + Abduction-2 + lista explícita de defaults de IA + gramática de contenedores, sombras solo en capas flotantes, valores atómicos en una línea y auto-identificables, ornamentación en superficies seguras, un solo loop animado por viewport, prevención de smearing OLED `#000000` y anti-shrink/fold-slice (incluye las 8 piezas no duplicadas rescatadas de `badesign-skill`, por lo que V5 la reemplaza sin solapamiento).
   - `references/ai-ui-traps.md`: catálogo `cog/*` depurado por las 5 Capas (sin casos parcheados).
   - `references/cognitive-science.md`: base empírica y excepciones verificadas.
3. **Sonda V3 intacta** (`scripts/audit.mjs` + `scripts/cognitive-probe.js`).
4. **Descartes honestos registrados:**
   - Video de Kevin Cannon / Superhuman (`TWP1c_m1Wpg`): descartado por redundancia con V5.
   - Skills descartadas de `skills.sh`: documentadas en `research/skills-sh/distilled-skills-sh.md`.
