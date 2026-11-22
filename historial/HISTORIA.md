# Historia: de dónde sale la skill y en qué quedó

Todo esto pasó el 22/11/2026 en un solo chat de T3 Code en Windows. La primera parte la trabajó Gemini 4 Neon y, cuando se le acabó la cuota, siguió Claude Opus 5.5.

## 1. Research
- **Punto de partida:** un chat anterior en Linux sobre carga cognitiva (`research/chat-linux-carga-cognitiva.md`) y su nota de handoff (`research/nota-skill-carga-cognitiva.md`).
- **Fuentes revisadas:**
  - NN/g, "4 principles to reduce cognitive load".
  - El post de @pritamux, que lleva a `pritamux/gridlines`: una skill con un probe que mide el DOM renderizado.
  - La skill `cognitive-design` de lyndonkl (MCP Market).
  - Unas 20 skills de diseño de otros repos (en `research/fuentes/top_skills`).
  - El paper de DRS 2024 de Clemen Lavrsen y Daalhuizen.
- **Bases científicas que se sumaron:** el principio MAYA (Hekkert y otros, 2003), el contraste APCA, la manipulación directa (Hutchins, Hollan y Norman), la región común y la conectividad uniforme (Palmer), y los límites de memoria de trabajo (unos 4 grupos).
- **Pendiente:** el artículo de Medium quedó sin leer porque Cloudflare bloqueó el acceso.
- **Dossier completo:** `research/research-visual-cognitive-load.md`.

## 2. Decisiones de diseño de la skill
- **La estética no se vuelve determinista.** Pasarla a reglas mata la creatividad y termina en diseño genérico de IA. El paper de DRS justifica dejar abierta la dirección de arte.
- **Lo perceptual sí se mide:** contraste, tamaños, jerarquía, toques chicos, longitud de línea y desbordes. Para eso están `scripts/cognitive-probe.js` y `scripts/audit.mjs`, que hablan con Chrome por CDP sin dependencias.
- **Dos caminos:**
  - **A**, crear desde cero.
  - **B**, auditar y operar sobre una interfaz que ya existe: se conserva su lenguaje y se hace cirugía donde hay carga real.
- **Para priorizar,** una pirámide de 4 niveles que se arregla de abajo hacia arriba: eficiencia perceptual → coherencia cognitiva → compromiso emocional → alineación de conducta.
- **Se invoca de las dos formas:** sola, por su descripción, o a mano.
- **Prueba A/B inicial:** `research/prueba-ab/`, una pantalla con los errores típicos contra la misma pantalla hecha con la skill, cada una con sus capturas.

## 3. Ronda 1 (`bench/ronda1/`)
- **Formato:** Gemini 4 Neon, Opus 5.5 y Fable 5.2, en esfuerzo high y xhigh, con y sin skill, en hilos aislados. Construyeron desde cero la misma landing con simulador, precios y formulario.
- **Resultado** (ver `report.html`): con skill, los hallazgos duros del probe bajaron de 162 a 0 y los "should-fix" de 1.472 a 0. Hubo un solo botón principal por pantalla y un 21 % menos de alto de página. Sin skill, los 6 terminaron en el mismo mock oscuro genérico.
- **Ojo:** la skill escribe el probe y lo corre, así que en parte se evalúa contra su propia vara.

## 4. Ronda 2: fallida (`bench/ronda2-fallida/`)
La idea era probar la skill sobre la pantalla **Negocio** real de DashboardM. El brief que armó Gemini (`brief.md`) se equivocó en tres cosas:
1. Pidió un HTML nuevo, desde cero y **prohibiendo leer DashboardM**. Nadie vio la pantalla real.
2. **Inventó los datos:** objetivo de 150.000 € (el real es 66.000 €), 36 ventas (son 18).
3. Dio permiso explícito para romper `DESIGN.md` y citó como malas prácticas los rayados y los textos chicos, que son parte de la identidad que gusta.

El resultado fueron páginas genéricas: hasta un tema claro con tarjetas blancas y una franja de color al costado. Se cancelaron las 12 corridas.

**Lección para cualquier benchmark que venga:**
- El encargo tiene que decir dónde está el código real, qué es fijo (la identidad) y qué es libre.
- Los datos tienen que ser los reales.
- Hay que pasar capturas del estado actual.
- La skill no rompe, si el encargo no la manda a romper.

## 5. Ronda 3 (`bench/ronda3/`)
- **Formato:** Opus 5.5 y Fable 5.2 en esfuerzo high, con y sin skill. Cada corrida trabajó en su worktree de DashboardM (rama `bench/negocio-*`, desde `origin/main` `75f451ad`), editando `components/vision/*` con datos reales y la cuenta DEV.
- **Resultado:** las 4 mantuvieron la identidad, ninguna cambió cifras y todas pasan `lint` y `check:design`.
  - **opus-skill** (5 cambios, la más conservadora): el 198 queda pegado a su rótulo, "Lo que hay que decidir" pasa a título de sección, "Frente al plan" queda alineado y la leyenda del ritmo tiene más contraste.
  - **opus-sin** (3 cambios, la más visible): las 3 alertas van en una sola fila. Ahorra 82 px y "Salud del periodo" entra en la primera pantalla. "Frente al plan" queda en un solo bloque.
  - **fable-skill** (10 cambios, la más completa): las cifras quedan alineadas entre columnas, sube el contraste de metas y leyendas, los íconos ⓘ solo aparecen al pasar el mouse, los toques en el teléfono miden 44 px y se agrega una opción a `Disclosure`.
  - **fable-sin** (8 cambios): la barra de Agendas muestra los nombres de cada procedencia, las cifras quedan alineadas y "Línea roja" no se repite.
- **Lectura:** con un buen encargo, la skill no marca una diferencia grande sobre una interfaz que ya es buena. Las corridas con skill fueron más metódicas (midieron, revisaron 2560 px y los toques en el teléfono), pero sin skill encontraron los mismos problemas.
- **Pendiente de decidir (Franco):**
  - Elegir una corrida o combinar lo mejor de cada una: la fila de alertas de opus-sin, los nombres en la barra de Agendas de fable-sin y la alineación y el contraste de fable-skill.
  - Qué hacer con la franja roja del shell, que repite la alerta de Agendas en las 4 versiones.

**Dónde quedó el código de la ronda 3:** las 4 ramas `bench/negocio-*` son locales, en los worktrees de DashboardM en Windows (`C:\Users\Franco\.t3\worktrees\DashboardM\bench-negocio-*`), y no están subidas. Para seguirlas desde Linux hay que hacer push de esas ramas al remoto de DashboardM. Las capturas antes/después de la ronda 3 tampoco están en este repo, porque muestran datos reales de clientes. Siguen en `C:\Users\Franco\.t3\scratch\2026-11-22-c-users-franco-t3-scratch-3e864361\bench\round3\`.

## 6. Ideas para la V2 de la skill
- **Contraste de texto secundario:** las 4 corridas de la ronda 3 lo detectaron por separado (Lc ~44 en `--muted`). Conviene que la skill sugiera revisarlo como token global, no pantalla por pantalla.
- **Falsos positivos de toques chicos:** el probe marca toques de menos de 44 px aunque el sitio los agrande solo en pantallas táctiles (`.touch-target`). Hay que enseñarle a detectarlo.
- **El camino B tiene que ser explícito en la descripción** ("mejorar una pantalla que ya existe"), para que el agente no arranque por el A.
- **Benchmark con un evaluador independiente** que no sea el probe de la propia skill.
