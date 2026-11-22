# Nota de handoff: Investigación y creación de la skill `visual-cognitive-load`

> **Objetivo para la nueva sesión:** investigar literatura científica, principios de diseño cognitivo y patrones de fracaso específicos de LLMs al generar interfaces, para construir una skill reutilizable (compatible con Claude Code, Codex y Antigravity) que permita a builders/no-diseñadores producir interfaces con **mínima carga cognitiva visual sin sacrificar identidad ni caer en plantillas genéricas**.

---

## 1. Tesis central del problema

Cuando alguien que **no es diseñador** usa IA para crear una app, portal o landing, cae en un callejón sin salida:

1. Si pide *"hacelo disruptor / épico / original"*, el LLM dispara la **carga cognitiva extrínseca**: exceso de cajas, fondos ruidosos, contrastes pobres, badges decorativos, copy redundante y jerarquía rota. El usuario entra, tarda varios segundos en entender dónde mirar y se quiere ir.
2. Si pide *"hacelo limpio / cómodo / minimalista"*, el LLM colapsa en **plantillas genéricas de AI slop** (sidebar izquierdo + topbar + tarjetas idénticas + subtítulo debajo de cada título + estética beige/slate sin alma).

Los diseñadores expertos resuelven esto de forma intuitiva porque separan dos ejes que los LLMs mezclan:
- **Carga cognitiva extrínseca → debe tender a cero** (velocidad de comprensión, saliencia del siguiente paso, claridad espacial, cero fricción).
- **Identidad y carácter de marca → vive en la atmósfera, la tipografía, la luz, el ritmo espacial y 1–2 elementos firma** que *refuerzan* la comprensión en vez de competir con ella.

En `skills.sh` (verificado en noviembre 2026) **no existe hoy una skill flagship de diseño de producto centrada en carga cognitiva visual** (las pocas que aparecen con `cognitive load` son de educación/pedagogía o checklists de accesibilidad; `pbakaus/impeccable` tiene `/distill` como comando puntual, pero no un framework completo basado en ciencia cognitiva aplicada a generación con IA).

---

## 2. Líneas de investigación (papers, libros y frameworks a buscar)

La nueva sesión debe buscar fuentes primarias (papers, estudios empíricos y obras canónicas) y destilar **reglas operativas medibles**, no teoría abstracta:

### A. Psicología cognitiva y percepción visual
- **John Sweller (1988, 2011)** — *Cognitive Load Theory*: separación estricta entre carga **intrínseca** (complejidad real de la tarea), **extrínseca** (ruido introducido por el diseño) y **germana** (construcción del modelo mental).
- **Anne Treisman (Feature Integration Theory)** & **Colin Ware (*Information Visualization*)** — *Pre-attentive Processing*: qué atributos procesa el cerebro en <250 ms antes de leer (luminancia/contraste, escala, posición espacial, color único de saliencia, movimiento) y por qué usar más de 1–2 a la vez cancela el efecto.
- **Laurent Itti & Christof Koch** — *Visual Saliency Maps*: cómo el ojo compite por atención cuando dos elementos tienen contraste similar.
- **Rolf Reber, Norbert Schwarz & Piotr Winkielman (2004)** — *Processing Fluency and Aesthetic Pleasure*: evidencia empírica de que lo que el cerebro procesa con menos esfuerzo se percibe inconscientemente como **más bello, más confiable y de mayor valor**.
- **Leyes de Gestalt aplicadas a UI** — Proximidad vs. Región Común (por qué el espacio en blanco agrupa con *menos* carga cognitiva que encerrar todo en bordes/tarjetas), Figura-Fondo, Continuidad.

### B. Toma de decisiones e interacción
- **Hick-Hyman Law** — Relación logarítmica entre opciones visibles simultáneamente y tiempo de decisión (y sus excepciones: listas ordenadas/familiares vs. decisiones nuevas).
- **George Miller (1956) & Nelson Cowan (2001)** — Capacidad real de la memoria de trabajo (*4 ± 1 chunks*, no 7±2) y cómo el **chunking** + **progressive disclosure** convierten flujos largos (ej. un onboarding de 50 preguntas) en decisiones ligeras.
- **Don Norman (*The Design of Everyday Things*)** — *Signifiers*, *Affordances*, *Mapping* y *Feedback*: cómo un elemento comunica sin palabras qué es clickeable, qué es lectura y qué pasó al interactuar.
- **Jakob Nielsen** — *Recognition rather than recall* y patrones reales de escaneo ocular (F-pattern, Layer-cake pattern, estudios de Nielsen Norman Group sobre *visual complexity* y *time to first fixation*).
- **Edward Tufte** — *Data-Ink Ratio* y eliminación de *chartjunk* (adaptado a UI de producto: *Action-to-Chrome Ratio*).

### C. Patrones específicos donde fallan los LLMs (evidencia práctica)
Catalogar los errores recurrentes que disparan la carga cognitiva en UIs generadas por IA:
- **Jerarquía plana:** 3–4 niveles de gris/contraste demasiado cercanos; botón primario sin dominancia de luminancia.
- **Carditis / Caja dentro de caja:** bordes + fondos + sombras donde bastaba proximidad espacial.
- **Ansiedad de volumen:** mostrar "51 ítems pendientes" o 6 bloques de igual peso al entrar.
- **Decoración competitiva:** fondos con estrellas/grillas/glows detrás de inputs o texto denso; badges/pills con puntitos en metadatos irrelevantes.
- **Explicación de la propia UI:** párrafos debajo de cada encabezado explicando cómo usar algo que debería ser obvio.
- **Falsa disrupción vs. disrupción cómoda:** cuándo innovar en arquitectura espacial (ej. trayectorias, canvas, dock flotante, vista enfocada) sin romper modelos mentales aprendidos.

---

## 3. Arquitectura objetivo de la skill

Usar las buenas prácticas de `~/.claude/skills/writing-great-skills` para que la skill sea **determinista y accionable**, no un ensayo largo:

1. **Dos modos de uso:**
   - **Modo Diseño (antes de codear):** presupuesto cognitivo por pantalla antes de elegir layout/componentes (definir la 1 pregunta del usuario al entrar, el 1 punto focal en <1,5 s, el límite de chunks visibles y qué va en progressive disclosure).
   - **Modo Auditoría (sobre código o screenshot):** evaluación estructurada en 5 ejes puntuables con hallazgos concretos y correcciones exactas:
     1. *Test de los 1,5 segundos* (¿se entiende qué hacer sin leer párrafos?).
     2. *Mapa de saliencia* (¿el CTA principal gana sin competencia en contraste/escala?).
     3. *Presupuesto de chunks y regiones* (máximo de grupos simultáneos + progressive disclosure).
     4. *Ratio Señal / Cromo* (cuántas cajas, bordes, etiquetas y textos sobran).
     5. *Fricción de identidad vs. claridad* (¿el branding refuerza el foco o mete ruido?).
2. **Guardrail explícito anti-genérico:** incluir una sección dedicada a **"Cómo bajar carga cognitiva SIN volverte una plantilla SaaS gris"** — demostrando cómo preservar carácter editorial/épico/disruptor en un elemento firma mientras se limpia el ruido extrínseco.
3. **Integración con el ecosistema existente:** definir exactamente en qué momento corre frente a `badesign-skill`, `impeccable` (`distill`, `critique`, `bolder`), `design.how/ui-review` y `emil-design-eng`.

---

## 4. Entregables esperados de la próxima sesión

1. Documento de síntesis de investigación con citas reales verificadas (papers + estudios de NN/g + principios destilados).
2. La skill `visual-cognitive-load/SKILL.md` (más referencias compactas si hace falta) instalada en `~/Projects/skills/visual-cognitive-load` y enlazada a `~/.claude/skills`, `~/.codex/skills` y Antigravity.
3. Una prueba A/B real aplicando la skill a una pantalla compleja para validar que mejora tanto la **velocidad de comprensión** como la **personalidad visual** (sin generar AI slop).
