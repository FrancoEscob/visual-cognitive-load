# Dossier de Investigación y Blueprint: Skill `visual-cognitive-load`

> **Propósito:** Sintetizar la revisión de [nota-skill-carga-cognitiva.md](file:///C:/Users/Franco/.t3/scratch/2026-11-22-en-esta-pc-en-t3-cf1d4d9e/found/a46d4ea8-3e88-481e-98a5-c5686ad04dc7/nota-skill-carga-cognitiva.md), [chat-carga-cognitiva-completo.md](file:///C:/Users/Franco/.t3/scratch/2026-11-22-en-esta-pc-en-t3-cf1d4d9e/chat-carga-cognitiva-completo.md), los 5 nuevos links aportados, 10 repositorios open-source de skills auditados y la literatura científica primaria en psicología cognitiva y HCI — para diseñar una **skill flagship determinista, liviana y medible** bajo los estándares de [writing-great-skills](file:///C:/Users/Franco/.claude/skills/writing-great-skills/SKILL.md).

---

## 1. Diagnóstico del material previo (y hallazgos ocultos en el chat)

La [nota de handoff](file:///C:/Users/Franco/.t3/scratch/2026-11-22-en-esta-pc-en-t3-cf1d4d9e/found/a46d4ea8-3e88-481e-98a5-c5686ad04dc7/nota-skill-carga-cognitiva.md) plantea una tesis muy sólida: **la carga cognitiva extrínseca debe tender a cero, mientras que la identidad vive en la atmósfera, la tipografía, la luz y 1–2 elementos firma**.

Sin embargo, al analizar el [chat completo](file:///C:/Users/Franco/.t3/scratch/2026-11-22-en-esta-pc-en-t3-cf1d4d9e/chat-carga-cognitiva-completo.md) (especialmente tus críticas en los turnos `[9]`, `[11]` y `[12]`), aparecen **8 modos de fallo empíricos** que **no estaban en la nota original** y que *ninguna* de las 14 skills instaladas evitó por sí sola:

| # | Modo de fallo real observado en el chat | Por qué sube la carga cognitiva | Causa raíz en LLMs |
|---|---|---|---|
| 1 | **Sobre-corrección anti-carditis (separación invisible)** | Al quitar cajas pesadas, el LLM puso líneas al 8% sobre negro puro: los módulos se fundieron en un bloque continuo sin límites perceptibles. | Ruptura de **Figura-Fondo** y **Región Común** (Gestalt). Quitar ruido ≠ borrar estructura. |
| 2 | **Homogeneización de features (clonado visual)** | *Tareas del equipo* y *Última sesión acordada* usaron exactamente el mismo componente de lista; *Calendario* no parecía un calendario. El usuario tuvo que *leer* para distinguir objetos distintos. | Falla de **Signifiers** y **Modelos Mentales** (Don Norman): cada tipo de entidad necesita una gramática visual propia. |
| 3 | **Escala rota entre póster y monitor 2K (27")** | Las *UI References* generadas por imagen inflaron títulos a ~60px (escala tableta/póster); al pasar a código, el LLM sobre-corrigió y dejó todo diminuto en 2560×1440. | Falta de presupuesto tipográfico y de ancho por viewport (`390px` / `1440px` / `2560px`). |
| 4 | **Jerarquía tipográfica plana + sobredosis de kickers** | Títulos demasiado parecidos al cuerpo, micro-etiquetas en mayúsculas encima de cada bloque y fechas sueltas al costado rompían el escaneo vertical. | Ausencia de contraste por **peso + luminancia + escala** (se apoya solo en cambios mínimos de tamaño). |
| 5 | **Okupación de utilidad secundaria (*Widget Squatting*)** | *Pregúntanos* (soporte on-demand) ocupó un bloque completo con input e historial dentro del grid principal de *Inicio* en vez de ser un trigger flotante en *progressive disclosure*. | Violación del presupuesto de 1 tarea primaria por vista y de **Coherencia** (Mayer). |
| 6 | **Falso rediseño (solo recolor)** | En *Tu arranque*, el LLM recicló la vieja lista con colores nuevos en lugar de rediseñar el modelo mental (que luego funcionó al pasar a 3 pasos visuales claros). | Inercia de DOM existente: copiar estructura y cambiar tokens mantiene la carga extrínseca intacta. |
| 7 | **Controles invisibles en dark mode + tropos de AI slop** | Inputs perdidos contra el fondo oscuro, botón de voz despegado arriba del input (en vez de integrado estilo compositor), flechas Unicode diminutas (`→`) y callouts con barrita roja lateral. | Desconocimiento de **halación / polaridad negativa** (Piepenbrock et al.) y falta de affordance real en controles. |
| 8 | **Deriva temática (*Star Wars Cosplay*)** | Al pedir disrupción en una marca llamada *Astral*, el LLM intentó bautizar secciones *"Pre-Flight Launchpad / Mission Stage Cards"*. | Confusión entre **carácter ejecutivo** y metáfora literal infantil. |

> [!IMPORTANT]
> **Insight clave:** El problema no es solo "quitar cosas" (como hace `/distill`), sino equilibrar **4 fuerzas a la vez**: cero ruido extrínseco, separación estructural nítida, diferenciación semántica por objeto e identidad visual real sin caer en plantillas SaaS ni cosplay temático.

---

## 2. Listado completo de todas las skills mencionadas en el chat

### A. Stack activo unificado (14 skills instaladas/enlazadas en Linux — turno `[4]`)
| Capa | Skill | Origen / Rol exacto |
|---|---|---|
| **Dirección y Criterio UI** | `badesign-skill` | Estaba en `~/.codex/skills` (la que llamabas *"VAD Design"*). Límites duros medibles, lista anti-slop y diseño derivado del dominio del producto. |
| **Dirección y Criterio UI** | `interface-design` | `dammyjay93/interface-design` (incluye `/design-review`, `/design-deslop` y `.interface-design/system.md`). Exploración `Domain / Color world / Signature / Rejecting 3 defaults` + tests *Swap / Squint / Signature / Token*. |
| **Dirección y Criterio UI** | `anydesign` | Estaba en `~/.codex/skills`. Extrae tokens y arquitectura de una web/captura referente a un `design.md`. |
| **Marca y Logo** | `make-logo` | `arla6ka/design.how`. Pipeline con referencias de Are.na + medición geométrica en Python + 6 direcciones + Logo Book PDF. |
| **Mecánica y Motion** | `ui-sdk` | `https://ui-sdk.dev/` (Vercel Labs). Comportamientos atómicos *unstyled* (`createPopup`, `createRovingFocus`, `createViewport`, etc.) + puente WebMCP para agentes. |
| **Mecánica y Motion** | `vercel-react-view-transitions` | `vercel-labs/agent-skills`. Guía oficial de `<ViewTransition>` nativo de React 19 para transiciones espaciales. |
| **Mecánica y Motion** | `vercel-composition-patterns` | `vercel-labs/agent-skills`. Arquitectura de componentes compuestos en React 19. |
| **Mecánica y Motion** | `emil-design-eng` | Pulido táctil final e ingeniería de diseño (micro-interacciones, springs, detalles). |
| **Mecánica y Motion** | `animate` | Micro-feedback y animaciones sobrias. |
| **Auditoría y QA** | `web-design-guidelines` | `vercel-labs/agent-skills` (886K installs). Checklist técnico de accesibilidad, foco, formularios, touch targets y animaciones GPU-only. |
| **Auditoría y QA** | `ui-review` | `arla6ka/design.how`. Auditoría basada en capturas reales (`390px` / `1280px`), probes de teclado/foco/latencia (`<100ms`) y hallazgos con evidencia medible. |
| **Auditoría y QA** | `build-design-system` | `arla6ka/design.how`. Instalada como dependencia compartida de `ui-review` (scripts de captura y `traps.md`). *No correr antes de definir marca.* |
| **Auditoría y QA** | `break-ui` | Pruebas de estrés con datos extremos y edge cases reales. |
| **Auditoría y QA** | `mobile-native` | Sensación y ergonomía móvil real (`390px`). |

### B. Skills archivadas por solapamiento / sobredosis de motion (7 skills)
- `emil-prototype` *(duplicaba a `prototype`)*
- `animate-expo` *(solo React Native)*
- `animation-vocabulary`
- `find-animation-opportunities`
- `improve-animations`
- `review-animations`
- `animation-performance`

### C. Otras skills locales mencionadas (mantenidas aparte / otros usos)
- **De diseño / utilidades existentes en Claude / Codex / Antigravity:** `apple-design`, `prototype`, `unslop` *(solo copy/texto)*, `frontend-design` *(Codex)*, `no-ai-slop` *(Codex)*, `typebien` *(Codex)*, `tldraw-offline`, `writing-great-skills` *(referenciada en la nota de handoff; presente en tu Windows actual)*.
- **De marketing / ilustración / video (no UI de producto):** `anatomy`, `iso-glow`, `stageshow`, `cinematic-shot`, `scroll-world`, `slide-deck`, `oragon-html-artifact`.

### D. Skills y herramientas externas evaluadas en el chat (descartadas u opcionales)
| Recurso | Veredicto del chat | Motivo |
|---|---|---|
| `pbakaus/impeccable` | **Descartada para instalar** *(pero valiosa para minar)* | Binario pesado en Rust, hooks invasivos y mala experiencia previa con `/live`. Aun así, sus referencias `distill.md` y `critique-rubric.md` contienen reglas muy buenas que revisamos abajo. |
| `arla6ka/design.how` (`design-system-boss`, `migrate-design-system`, `token-mapping`, `make-font`, `make-motion`) | **Postergadas / prescindibles** | Las de design system cristalizan UI ya existente; `make-font` y `make-motion` no aplican a UI de producto. |
| `owl-listener/designer-skills@critique-information-density` | **Solo auditoría** | Útil como lente de densidad, pero no diseña ni corrige. |
| `vercel-labs/skills/find-skills` | **Meta-herramienta** | Usada solo para buscar en `skills.sh`. |
| `leonxlnx/taste-skill` | **Evitar** | Enfocada en landings/portfolios. |
| `ui-ux-pro-max-skill` | **Evitar** | Catálogo gigante de recetas precocinadas (alto riesgo de output genérico). |
| `github.com/imuratalpay/ui-diff` | **Opcional para PRs** | Excelente QA de regresión visual (Playwright + pixel-diff + `axe-core`), no resuelve diseño. |
| `open-design.ai/motion/` (`nexu-io/open-design`) | **Descartada** | Generador de videos/reels MP4, no interfaz de producto. |
| `iconsax.io` (`iconsax-reactjs`) | **Adoptada** *(librería, no skill)* | Iconografía consistente con pesos `Linear` (inactivo) y `Bulk` (activo) para diferenciación pre-atentiva de estado. |

*(Nota sobre tu PC Windows actual: hoy en `C:\Users\Franco\.claude\skills` todavía están las skills viejas —incluyendo las de motion redundantes y `writing-great-skills`— mientras que `~/.codex/skills`, `~/.agents/skills` y `~/.gemini/config/skills` solo tienen `linux-dualboot-chats`. Si luego querés, replicamos acá el stack limpio + la nueva skill).*

---

## 3. Auditoría de los 5 links nuevos que compartiste

### 1. `https://x.com/pritamux/status/2124157134627909707` → [`pritamux/gridlines`](https://github.com/pritamux/gridlines)
- **Qué es realmente:** Publicada el **21 de noviembre de 2026** por Pritam Paul (`@pritamux`), inspirada en el rediseño del sidebar de **Linear** por Karri Saarinen y en el capítulo de layout de Apple HIG. Es la skill `/gridlines`: un pase de alineación óptica.
- **Cómo funciona por dentro (lo más genial):** No es solo un prompt. Trae **`probe.js`** + **`audit.mjs`** (Playwright) que se inyectan en la página real, miden los **bordes de tinta reales** (*ink bounds* de glyphs de texto, SVGs y cajas visibles, no divs wrapper), dibujan líneas guía verticales/horizontales (`lead line`, `label line`, `box line`, `icon-column centre`, `trailing line`, `vertical-centre`) y reportan cada **`MISS >= 2px`**. Regla de oro: **arreglar el padding/inset del contenedor, nunca parchear ítems sueltos**.
- **Veredicto: APORTA MUCHÍSIMO (doble valor).**
  1. **Por ciencia cognitiva:** La desalineación multiplica los *alignment points* (métrica probada en *Miniukovich 2014/2018* y *Aalto Interface Metrics*), disparando la entropía visual y los micro-movimientos oculares (sacadas) al escanear.
  2. **Por método arquitectónico:** Demuestra el **patrón ganador** para nuestra skill: no depender de "mirar a ojo" un screenshot, sino acompañar `SKILL.md` con un **DOM Probe determinista (`cognitive-probe.js` + `audit.mjs`)** que mida hechos concretos en el navegador real.

### 2. `https://mcpmarket.com/es/tools/skills/cognitive-design-principles` → [`lyndonkl/claude` (`skills/cognitive-design`)](https://github.com/lyndonkl/claude/tree/8ad8952e280809bdb120330715e6139d07ac91a2/skills/cognitive-design)
- **Qué es realmente:** Una skill enorme de **11 archivos (~140 KB de texto)** que abarca UX, data visualization, e-learning y periodismo de datos, estructurada como un curso interactivo por menú (*"Time: 2-4 hours"*, *"Path 7: Exit"*).
- **Veredicto: NO instalar tal cual, SÍ extraer 4 piezas puntuales.**
  - **Por qué no usarla directo:** Sufre de **Sprawl** extremo (viola `writing-great-skills`), no tiene verificación en navegador, no aborda fallos de LLMs y su guía `ux-product-design.md` literalmente prescribe *"Hamburger menu for mobile, primary nav top horizontal, don't invent when standards exist"* — empujando al LLM directo al **SaaS genérico**.
  - **Qué SÍ rescatar:**
    1. El **Chequeo Rápido de 3 Preguntas** (*Attention / Memory / Clarity en <5s*).
    2. La **Pirámide de Diseño Cognitivo** (*Perceptual Efficiency → Cognitive Coherence → Emotional Engagement → Behavioral Alignment*) para priorizar fixes.
    3. La **Jerarquía de Codificación Perceptual de Cleveland & McGill** para gráficos/dashboards (*posición > longitud > ángulo > área > color*).
    4. Su lista de falacias visuales (chartjunk, color como único canal de estado, fatiga de alertas rojas).

### 3. `https://www.nngroup.com/articles/4-principles-reduce-cognitive-load/`
- **Qué es realmente:** Artículo completo de Huei-Hsin Wang (Nielsen Norman Group, 18 de julio de 2025): *"Few Guesses, More Success: 4 Principles to Reduce Cognitive Load in Forms"*.
- **Veredicto: ORO OPERATIVO para formularios, onboarding y flujos de datos.** Reglas directamente convertibles en checks verificables:
  - **Structure:** Agrupar campos relacionados (recuperación en bloque de memoria), **una sola columna** (multicolumna rompe el orden de escaneo y el Tab), *progressive disclosure* (*"one thing per page"* estilo GOV.UK / wizards con ramas condicionales) y orden conversacional (*Familiarity → Priority → Dependency → Complexity → Sensitivity*).
  - **Transparency:** Declarar antes de empezar tiempo estimado, documentos requeridos y si hay autoguardado; marcar explícitamente lo menos frecuente (`(opcional)` o `*`); mostrar progreso global desde el inicio.
  - **Clarity:** Lenguaje llano (nivel lectura 6º–8º grado, cero jerga interna sin explicar), **redacción en positivo** (sin dobles negaciones en checkboxes), cero preguntas dobles (*double-barreled*), ejemplos de formato visibles, **ancho del input proporcional al contenido esperado** y controles convencionales (no inventar mecánicas raras en radios/checkboxes).
  - **Support:** **Prohibido depender de placeholders** (desaparecen al escribir y sobrecargan la memoria de trabajo, tienen bajo contraste y parecen ya llenos), restricciones proactivas que prevengan el error, **cero validación prematura** (validar en `blur`/submit primero, y en tiempo real solo cuando ayuda en vivo como reglas de contraseña), **errores inline contiguos** con sugerencias accionables y nunca borrar lo que escribió el usuario.

### 4. `https://medium.com/@heshan.design/cognitive-load-explained-for-designers-f1e761b3a0db`
- **Estado de acceso:** Bloqueado por verificación anti-bot de Cloudflare (`403 Just a moment...`), por lo que no accedimos al texto completo ni eludimos el bloqueo. Por indexación pública trata conceptos introductorios de carga cognitiva (memoria de trabajo como "escritorio pequeño", progresive disclosure, chunking, reconocimiento vs. recuerdo) y una distinción práctica útil entre **Carga Cognitiva** (esfuerzo de *interpretar* la UI) y **Demanda Cognitiva** (esfuerzo de *decidir y actuar*).
- **Veredicto:** Útil solo por ese matiz conceptual (*interpretación vs. decisión*); el rigor operativo viene de las fuentes primarias de la Sección 4.

### 5. `https://dl.designresearchsociety.org/cgi/viewcontent.cgi?article=3426&context=drs-conference-papers` → [Paper leído completo en Descargas](file:///C:/Users/Franco/Downloads/Balancing%20cognitive%20load%20in%20design%20work_%20A%20conceptual%20and%20narrati.pdf)
- **Qué es realmente:** **Jakob Clemen Lavrsen (DTU) & Jaap Daalhuizen (TU Delft), DRS2024 Boston (`doi:10.21606/drs.2024.928`)** — *"Balancing cognitive load in design work: A conceptual and narrative review"* (18 páginas).
- **El giro clave (y por qué es una joya inesperada):** Este paper **no** habla solo de la carga cognitiva del *usuario final*, sino de la carga cognitiva **del diseñador (y de los métodos/skills de diseño) mientras diseña**. Trae **4 aportes directos** para nuestra skill:
  1. **Abduction-1 vs. Abduction-2 (Dorst, 2011, 2015) y el peligro de sobre-restringir:**
     - **Abduction-1** (marco cerrado: ya asumimos layout + solución, ej. *"dashboard = sidebar + cards"*) tiene baja carga cognitiva, pero **mata el potencial creativo** (*over-constraint*, Onarheim & Biskjaer, 2017). Es exactamente por qué los LLMs caen en plantillas.
     - **Abduction-2** (marco abierto: solo está definido el resultado deseado; reencuadramos el espacio del problema) exige más esfuerzo mental, pero produce ideas más únicas, útiles y elegantes (Sun et al., 2014; Calpin & Menold, 2023).
  2. **Nuevo concepto: *Potential Load* (Carga Potencial):** Los autores demuestran que no toda carga extra es mala. La *Potential Load* es la complejidad que un diseñador experto **agrega deliberadamente** al explorar y reencuadrar el problema para lograr algo superior. La clave no es "carga = 0", sino **eliminar carga extrínseca e inefectiva para liberar capacidad mental hacia la *Potential Load***.
  3. **Ley de Yerkes-Dodson / Flow (U invertida):** Demasiada carga genera sobrecarga y abandono; *demasiado poca* genera desinterés (explica también por qué una UI vacía y estéril aburre y se siente sin alma). El objetivo es **equilibrio**, no vacío.
  4. **Regla de Eficiencia Neta de los Métodos de Diseño (Sección 7):** Usar un método/skill es una *tarea secundaria* (*management load*). Si la skill añade burocracia o reglas excesivas (como `impeccable` o `lyndonkl/cognitive-design`), **falla en lograr una reducción neta de carga cognitiva** y termina siendo abandonada. El rol real de una skill es **externalizar/descargar (*cognitive offloading*) lo mecánico y verificable**, dejando libre la mente (y el contexto) para el reencuadre creativo.

---

## 4. Base científica verificada + auditoría de otras skills open-source

> [!NOTE]
> **Separación fundamental (Subjetividad vs. Ergonomía):** Inspirado en Clemen Lavrsen & Daalhuizen (2024) y `writing-great-skills`, la skill divide estrictamente dos capas:
> 1. **Capa creativa / dirección de arte (Abduction-2 — SIEMPRE abierta y divergente):** estética, atmósfera, metáfora, arquitectura espacial y firma visual. Nunca determinista ni rígida.
> 2. **Capa perceptual / ergonómica (higiene óptica y cognitiva — objetiva y medible):** contraste real, separación figura-fondo, límites de memoria de trabajo, *information scent*, formularios sin trampas y alineación accidental. Aquí un medidor automático actúa como un **nivel de burbuja**: señala lo que quedó torcido o ilegible sin decidir el estilo arquitectónico, y siempre permite excepción motivada.

Además de tus links, auditamos **literatura científica primaria (HCI + psicología cognitiva)** y **7 repositorios adicionales de skills de diseño** (`dammyjay93/interface-design`, `pbakaus/impeccable`, `arla6ka/design.how`, `Owl-Listener/designer-skills`, `wondelai/skills` [`refactoring-ui`, `top-design`], `human-avatar/skills-for-humanity`, `anthropics/knowledge-work-plugins`).

### A. Pilares científicos destilados en reglas medibles

| Pilar | Fuentes primarias verificadas | Traducción operativa para la skill |
|---|---|---|
| **1. Arquitectura de carga cognitiva** | **Sweller (1988); Sweller, Ayres & Kalyuga (2011, 2019)** — *Cognitive Load Theory*; **Mayer** — *CTML* | Separar carga **intrínseca** (se secuencia/chunka), **extrínseca** (se elimina a cero) y **germana** (se protege). Eliminar *Split-Attention* (labels/errores/leyendas pegados al dato), *Redundancy* (no repetir en texto lo que la UI ya muestra) y aplicar *Worked-Example* (nunca estados vacíos en blanco sin guía/ejemplo). |
| **2. Límite real de memoria de trabajo** | **Cowan (2001)** — *"The Magical Number 4 in Short-Term Memory"* (*BBS*); **Miller (1956)** | Presupuesto duro de **≤ 4 ± 1 chunks** simultáneos por zona de decisión (no 7±2). Máximo 1 acción primaria dominante + 1–2 secundarias visibles; el resto va a *progressive disclosure*. |
| **3. Fluidez de procesamiento = Belleza y Confianza** | **Reber, Schwarz & Winkielman (2004)** — *"Processing Fluency and Aesthetic Pleasure"*; **Lindgaard et al. (2006)** — *"50 milliseconds"* | El juicio visual se fija en **50 ms** y lo que el cerebro procesa con menor fricción se percibe inconscientemente como **más bello, más caro y más confiable**. Justifica por qué bajar carga extrínseca eleva la percepción de marca. |
| **4. Procesamiento pre-atentivo y saliencia** | **Treisman & Gelade (1980)** — *FIT*; **Colin Ware** — *Information Visualization*; **Itti & Koch (2001)**; **Leiva et al. (2020, *MobileHCI*)** | El *pop-out* (<250 ms) solo funciona con **1 atributo aislado** (luminancia, un único acento, escala o posición). Si 2+ elementos compiten con los mismos atributos, el ojo cae en búsqueda serial lenta. En UIs reales, el sesgo top-down (esquina superior izquierda + texto) vence a la saliencia puramente decorativa. |
| **5. Complejidad visual y *clutter* computacional** | **Rosenholtz et al. (2007)** (*Feature Congestion*, *Subband Entropy*); **Harper et al. (2009, *ACM TAP*)**; **Tuch et al. (2009, 2011, 2012)**; **Reinecke et al. (2013, *CHI*)**; **Miniukovich & De Angeli (2014, 2018, *AVI*)**; **Oulasvirta et al. (*UIST*) — Aalto Interface Metrics (AIM)** | La complejidad visual es **medible automáticamente** sobre el render en 3 ejes (Miniukovich): **Cantidad de información**, **Organización** (puntos de alineación, simetría, agrupación) y **Discriminabilidad** (contraste figura-fondo, congestión de contornos). |
| **6. Polaridad de pantalla (Dark vs. Light Mode)** | **Piepenbrock, Mayr & Buchner (2013–2014)** — *Positive Polarity Advantage* | El modo claro da mayor agudeza retinal (por contracción pupilar), especialmente en **texto pequeño**. **Regla crítica para Dark Mode:** compensar halación y menor agudeza evitando `#000`/`#FFF` puros, subiendo tamaño/interlineado en cuerpos pequeños, usando saltos reales de elevación entre superficies y marcando bordes visibles en inputs. |
| **7. Toma de decisiones, aroma e interacción** | **Hick (1952)/Hyman (1953) + Seow (2005, *HCI*)**; **Don Norman** (*Signifiers, Affordances, Mapping*); **Pirolli & Card / NN/g** (*Information Scent*); **Tufte** (*Data-Ink Ratio*); **Yablonski** (*Laws of UX*: Tesler, Jakob, Fitts, Doherty `<400ms`) | **Excepción clave de Seow:** Hick-Hyman penaliza decisiones *nuevas/desordenadas*, no listas familiares ordenadas ni categorías bien chunkadas. *Progressive disclosure* solo reduce carga si el trigger tiene **Information Scent** fuerte (nunca ocultar lo esencial tras íconos crípticos). **Tesler:** absorber complejidad en el sistema/defaults en lugar de pasársela al usuario. |
| **8. Evidencia empírica de fallos en UIs generadas por IA (2024–2026)** | Estudios comparativos Text-to-UI vs. expertos (UEQ-S + NASA-TLX + métricas de entropía/borde) | **"Visual Plausibility Fallacy":** las UIs de LLMs parecen pulidas a primera vista (*usables pero convencionales*), pero puntúan peor en carga cognitiva percibida, clutter visual, jerarquía de tarea y micro-organización espacial. |
| **9. Fórmula científica de "Disruptor pero Cómodo" (MAYA)** | **Hekkert, Snelders & van Wieringen (2003, *British Journal of Psychology*)** — *"Most Advanced, Yet Acceptable"* | La preferencia estética máxima ocurre al combinar **alta tipicidad** (modelos mentales familiares = fluidez) con **máxima novedad** (arquitectura espacial e identidad frescas). Demasiado típico = *AI slop*; demasiado nuevo = confusión / *Star Wars cosplay*. |
| **10. Contraste Perceptual en Dark Mode (APCA)** | **APCA (WCAG 3.0 draft)** — Escala `Lc` consciente de polaridad (`90 / 75 / 60 / 45 / 30 / 15`) | Corrige la ceguera de WCAG 2.1 en modo oscuro: `Lc 90/75` para lectura fluida sin halación (`#FFF` sobre `#000` quema la vista), `Lc 60` subtítulos/UI, `Lc 45` titulares grandes, `Lc 30` spot/disabled, y **`< Lc 15` = funcionalmente invisible** (explica los bordes rotos al 8% de ASTRAL). |
| **11. Manipulación Directa y Distancia Cognitiva** | **Hutchins, Hollan & Norman (1985/1986)** — *Gulf of Execution* & *Gulf of Evaluation* | Interfaces nativas al dominio (ej. trayectoria interactiva en lugar de CRM genérico) reducen la **distancia semántica y articulatoria**: el estado del sistema se evalúa de un vistazo y la acción opera directo sobre el objeto mental del usuario. |
| **12. Jerarquía de Agrupamiento Perceptual** | **Palmer (1992)** — *Common Region*; **Palmer & Rock (1994)** — *Uniform Connectedness* | Los límites cerrados y superficies uniformes **vencen** a proximidad y similitud. Explica ambos extremos: demasiadas cajas crean *carditis* (ruido); quitar todas las superficies en dark mode sin elevación tonal destruye la lectura de grupos. |
| **13. Foco Único y Escaneo Real** | **Jef Raskin (2000)** — *The Humane Interface* (*Locus of Attention*, *Modelessness*, *Monotony*); **NN/g Eyetracking** (*Layer-Cake Pattern*, Pernice/Nielsen) | Proteger un único *locus de atención* (acciones secundarias contextuales/flotantes en vez de *widget squatting* o cadenas de modales) y estructurar encabezados claros para escaneo en capas (*layer-cake*), no muros de texto. |

### B. Qué rescatar de las mejores skills open-source auditadas

| Skill open-source | Lo mejor que aporta para sintetizar | Su limitación / hueco que nuestra skill resuelve |
|---|---|---|
| **`uxKero/badesign-skill`** | **Escalera de prioridad de 6 niveles** (*Hard Limits* sin excepción vs. *Defaults con razón* superables por la idea visual) + lista quirúrgica de *Habits of generated interfaces* en solo 127 líneas. | Sin ciencia cognitiva (Sweller/Cowan/MAYA/NN/g), usa WCAG 2.1 en vez de APCA, sin presupuesto de chunks, sin formularios/data-viz ni probe DOM. |
| **`lyndonkl/cognitive-design`** *(MCP Market)* | **Pirámide de 4 niveles** (*Perceptual → Coherence → Engagement → Behavioral*), **Loop de 5 etapas** (*Perceive → Interpret → Decide → Act → Learn*), **Chequeo de 3 preguntas**, **Cleveland & McGill** + integridad de gráficos y sesgos (anchoring/framing). | **Sprawl extremo** (~140 KB / 11 archivos estilo curso de 2–4 h), cero conciencia de fallos de LLMs, sin verificación en navegador y empuja a UI SaaS genérica (*"don't invent when standards exist"*). |
| **`pritamux/gridlines`** | **Probe DOM en vivo (`probe.js` + `audit.mjs`)** que mide *ink bounds* y corrige padding en contenedores. | Solo cubre alineación horizontal/centrado; no evalúa carga cognitiva, jerarquía, chunks ni identidad. |
| **`dammyjay93/interface-design`** | Anti-defaults (`Domain / Color World / Signature / Rejecting 3 Defaults`), chequeo pre-componente obligatorio, tests *Swap / Squint / Signature / Token* y sección *"What is NOT slop"* de `design-deslop`. | No tiene framework de ciencia cognitiva (Sweller/Cowan/NN/g), ni probe cuantitativo de DOM, ni reglas de formularios/dark-mode. |
| **`pbakaus/impeccable` (`distill` + `critique-rubric`)** | Checklist de 8 puntos de carga cognitiva, taxonomía de 8 violaciones (*Wall of Options*, *Memory Bridge*, *Visual Noise Floor*, *Context Switch*...) y heurísticas puntuables. | Está enterrado dentro de una maquinaria pesada (Rust + hooks + `/live`) y carece de probe objetivo de render. |
| **`arla6ka/design.how` (`ui-review` + `traps.md`)** | Disciplina *"The render is the evidence"*, formato de hallazgo con ubicación exacta y evidencia en px, y catálogo de **IDs estables (`trap/*`)** que impiden errores sutiles (e.g. `trap/field-label`, `trap/weight-shift`, `trap/surface-double-edge`). | Enfoque de QA/accesibilidad/sistemas, no de diseño cognitivo inicial ni dirección visual. |
| **`wondelai/skills` (`refactoring-ui`)** | Flujo **grayscale-first**, *"enfatizar desenfatizando lo secundario"*, escala fija `4/8/16/24/32/48/64`, `max-w-prose` (`45–75ch`), y des-enfatizar bordes innecesarios. | Clásico Tailwind/SaaS convencional; si se sigue a ciegas produce interfaces muy estándar. |
| **`Owl-Listener/designer-skills`** (`critique-information-density` + `critique-visual-hierarchy`) | Formato de salida limpio (`Observation → Problem → Fix` + severidad) en 4 dimensiones de densidad y 4 de jerarquía. | 100% cualitativo, sin diseño proactivo ni verificación DOM. |

---

## 5. Arquitectura propuesta: `visual-cognitive-load` (sin *sprawl*, máxima potencia)

Aplicando estrictamente los principios de tu skill [writing-great-skills](file:///C:/Users/Franco/.claude/skills/writing-great-skills/SKILL.md) (**Information Hierarchy**, **Progressive Disclosure**, **Leading Words**, **Positive Framing**, **Checkable Completion Criteria**, cero **Sprawl** y cero **No-Ops**):

> [!TIP]
> **¿Una mega-skill monolítica o una skill modular con Progressive Disclosure?**
> Juntar 10 skills en un `SKILL.md` de 1.500 líneas fracasa por **Sprawl** (la atención del agente se diluye y salta reglas). La forma *pro* de juntar toda esta investigación es un **`SKILL.md` quirúrgico (~200–250 líneas)** con pasos deterministas + **4 referencias divulgadas por rama** + **1 DOM Probe ejecutable** (estilo `gridlines` + `ui-review`).

```text
visual-cognitive-load/
├── SKILL.md                         # Core (~220 líneas): 2 modos (Diseño + Auditoría),
│                                    # Presupuesto Cognitivo, Guardrail Anti-Genérico,
│                                    # Criterios de cierre verificables y Pointers por rama.
├── references/
│   ├── cognitive-rules.md           # Reglas operativas + citas verificadas (Sweller, Cowan,
│   │                                # Reber, Treisman/Ware, Piepenbrock Dark Mode, Seow/Hick,
│   │                                # Miniukovich/AIM, Tufte, Norman).
│   ├── anti-generic-craft.md        # Cómo bajar carga extrínseca SIN caer en SaaS genérico:
│   │                                # Domain/Signature/Reject-3-Defaults, Grayscale-first,
│   │                                # Diferenciación semántica por objeto, Elevación real en dark/light,
│   │                                # Tests Swap / Squint / Signature / What-is-NOT-slop.
│   ├── forms-and-flows.md           # NN/g 4 Principles (Structure, Transparency, Clarity, Support),
│   │                                # Progressive Disclosure + Information Scent, Onboarding worked-examples.
│   └── llm-failure-traps.md         # IDs estables (cog/*) con los 12 fallos empíricos de LLMs
│                                    # (carditis, separación invisible, clonado de features, escala 2K/móvil,
│                                    # widget squatting, placeholders trampa, barrita lateral, cosplay temático...).
└── scripts/
    ├── cognitive-probe.js           # Script inyectable en navegador (como gridlines/probe.js):
    │                                # mide ink alignment misses, profundidad de carditis (cajas anidadas),
    │                                # contraste figura-fondo y visibilidad de inputs/bordes,
    │                                # saltos de jerarquía tipográfica, ancho de lectura (ch),
    │                                # hit targets (<40px) y densidad de bloques/CTAs en viewport.
    └── audit.mjs                    # Runner Playwright headless multi-viewport (390px, 1440px, 2560px)
                                     # que genera reporte JSON + capturas con overlay diagnóstico.
```

### Cómo se orquesta con tu ecosistema (sin pisarse)
```mermaid
flowchart LR
    A["1. Dirección & Presupuesto<br/>visual-cognitive-load (Modo Diseño)<br/>+ interface-design / badesign-skill"] --> B["2. Identidad de Marca<br/>make-logo + Direction Boards"]
    B --> C["3. Construcción<br/>ui-sdk + react-view-transitions<br/>+ iconsax"]
    C --> D["4. Auditoría Cognitiva & Alineación<br/>visual-cognitive-load (Modo Auditoría + Probe)<br/>+ gridlines"]
    D --> E["5. QA Técnico & Pulido<br/>ui-review + web-design-guidelines<br/>+ break-ui + mobile-native + emil-design-eng"]
```

### Los 6 ejes puntuables del Modo Auditoría (evolución de la nota original)
1. **Test de los 1,5 segundos y Fluidez (50 ms – 1,5 s):** ¿se entiende la tarea primaria y dónde mirar sin leer párrafos? (*Lindgaard / Reber*).
2. **Saliencia y Jerarquía Pre-atentiva:** ¿gana 1 solo foco/CTA en escala + peso + luminancia (pasa el *Squint Test* y *Grayscale Test*)? (*Treisman / Ware / Refactoring UI*).
3. **Presupuesto de Chunks, Scent y Progressive Disclosure:** ¿≤ 4 ± 1 grupos por zona de decisión, 0 ansiedad de volumen y triggers con *information scent* claro? (*Cowan / Sweller / NN/g*).
4. **Separación Estructural y Diferenciación Semántica (Ratio Señal/Cromo):** ¿cero carditis *y* cero bordes invisibles; cada tipo de entidad (tarea, sesión, calendario, métrica) se reconoce por forma antes de leer? (*Gestalt / Tufte / Miniukovich / hallazgos ASTRAL*).
5. **Alineación Óptica, Escala Multi-Viewport y Ergonomía de Controles:** ¿edges alineados (`<2px` miss), proporciones sanas en `390px / 1440px / 2560px`, inputs con contraste real (especialmente en dark mode) y formularios NN/g? (*Gridlines / Piepenbrock / NN/g*).
6. **Identidad vs. Fricción (Anti-Slop Guardrail):** ¿la personalidad vive en atmósfera, tipografía y 1–2 elementos firma que *ayudan* a entender, sin plantilla SaaS gris ni cosplay temático? (*Swap + Signature Test*).

---

## 6. Decisiones abiertas antes de construir la skill

1. **Alcance de la skill:** ¿Querés que `visual-cognitive-load` sea una **skill todo-en-uno de diseño cognitivo + anti-slop + probe DOM** (que absorba lo mejor de `interface-design`, `refactoring-ui`, `impeccable/distill`, `gridlines` y la ciencia cognitiva para poder usarla sola en cualquier proyecto), o preferís que sea **quirúrgica y especializada en carga cognitiva** asumiendo que `interface-design` y `badesign-skill` corren al lado?
2. **Modo de invocación (`writing-great-skills`):** ¿**Model-invoked** (se dispara automáticamente cuando diseñás o auditás UI, con descripción ultra-compacta) o **User-invoked** (solo cuando escribís `/visual-cognitive-load`)?
3. **Instalación y prueba A/B:** ¿Dónde la guardamos e instalamos en esta PC Windows (`~/.claude/skills`, `~/.codex/skills`, `~/.gemini/config/skills`, y/o una carpeta de proyecto tuya como `~/Projects/skills`)? ¿Y querés que también incorporemos el PDF de `DRS article 3426` si lo descargás acá, o avanzamos directo a construir la skill y validar el `cognitive-probe.js` con una prueba A/B real?
