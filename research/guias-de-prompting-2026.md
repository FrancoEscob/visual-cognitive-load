# Qué dicen las guías oficiales sobre cómo escribir instrucciones y skills (leído el 22/11/2026)

Franco pidió revisar las guías oficiales de Anthropic y OpenAI antes de seguir tocando la skill. Su criterio: las instrucciones tienen que apoyarse en la inteligencia del modelo y ser generales, sin pasos rígidos ni listas armadas a partir de un caso puntual. Las listas pueden existir cuando hacen falta; lo que no va es convertir un caso visto en una regla.

Las páginas se leyeron completas con agentes de lectura web. Lo marcado como «inferencia» es lectura nuestra, no texto de la página.

## Anthropic

**Página del lanzamiento de Fable 5.2 y Mythos 5.2.** No trae guía de escritura. Solo observaciones: el modelo entiende la intención con pedidos cortos o ambiguos, y Anthropic hizo sus pruebas propias con prompts mínimos.

**Cómo escribir skills** (la única escrita para un `SKILL.md`):
- «Default assumption: Claude is already very smart.» Agregar solo el contexto que el modelo no tiene. Para cada párrafo: ¿justifica lo que ocupa?
- **Grados de libertad.** «Match the level of specificity to the task's fragility and variability.»
  - Libertad alta (instrucciones en texto) cuando hay varios caminos válidos y las decisiones dependen del contexto.
  - Libertad baja (comandos exactos) cuando la operación es frágil o el orden importa.
  - Su imagen: un puente angosto con precipicio a los lados pide libertad baja; un campo abierto, alta.
- Dar un valor por defecto con una salida, no un menú de opciones.
- Justificar los números («voodoo constants»): decir por qué ese valor.
- Listas de control copiables solo para flujos realmente complejos.
- Probar con evaluaciones antes de escribir mucho. Un modelo escribe la skill y otro la usa en tareas reales; se mira qué leyó, qué salteó y qué ignoró.
- `SKILL.md` de menos de 500 líneas y referencias a un solo nivel de profundidad.

**Buenas prácticas generales:**
- «Prefer general instructions over prescriptive steps.» Los pasos numerados quedan para cuando el orden o la completitud importan.
- Explicar el motivo: «Claude can generalize from the explanation.» Su ejemplo cambia «NUNCA uses puntos suspensivos» por la explicación de que el texto se va a leer en voz alta.
- Decir qué hacer en vez de qué evitar.
- El lenguaje tipo «CRITICAL: You MUST» hace que los modelos nuevos se pasen de rosca; alcanza con decirlo normal.
- «Remove over-prompting»: las instrucciones que compensaban a modelos anteriores hoy sobreactúan.
- Ejemplos: 3 a 5, variados, para que el modelo no copie un patrón sin querer. Un ejemplo puede volverse el valor por defecto.

**Prompting Claude Fable 5.2:**
- «The model treats an instruction that contains "never" as absolute.» Reescribir las reglas absolutas con su alcance y su motivo.
- Una lista de acciones que piden aprobación hace que el modelo se frene de más, incluso en lo rutinario.
- Sigue las reglas de estilo muy al pie de la letra: un límite duro puede dejar el resultado rígido.
- Las precauciones se acumulan (memorias, notas, archivos de instrucciones). Borrar las que ya no tienen motivo.
- Decirle «actuá con más libertad» es demasiado vago: conviene nombrar los pasos rutinarios que puede hacer solo.

**Prompting Claude Opus 5.5:**
- Para interfaces, nombrar los patrones concretos a evitar funciona mejor que una instrucción general: «evitá el look genérico de IA» «mostly swaps one default for another». Acá una lista sí sirve.
- Explicar el motivo junto con el modo de falla, no dar la orden sola.
- Para corridas largas, una lista de tareas que el propio modelo va actualizando.

**Dónde se contradicen entre sí.** La página de skills recomienda subir el tono («MUST») cuando una regla no se cumple. Las de Opus 5.5, Fable 5.2 y buenas prácticas dicen lo contrario. Inferencia: para estos dos modelos valen las segundas; la de skills no habla de ellos.

## OpenAI

**«Rethinking skills and prompts for GPT-6 Astra»** (artículo oficial):
- Los modelos entienden mucho mejor los matices, así que «overly specific guidance can now hinder results where it previously helped».
- Las skills viejas están escritas «as elaborate itineraries or recipes» y hay que recortarlas.
- Las reglas viejas se toman demasiado en serio: el «corré los tests» de antes hoy produce tests de más; el «preguntá antes» hace que pare donde uno quería que siguiera.
- Proporción: exigir leer una pila de documentos antes de cada edición «is excessive for a typo fix».
- Antes y después: de «antes de cada edición leé estos tres documentos» a «usá este documento para tal cosa y este otro para tal otra».
- Qué sí decir: el resultado, qué cuenta como terminado, qué decisiones puede tomar solo y cuáles necesitan al usuario.
- Un cambio de modelo es «a good opportunity to clean your house». Sugiere pedirle al propio modelo que audite las instrucciones.
- Una instrucción que ayuda a un modelo menos capaz puede sobre-restringir al más capaz.

**Guía de GPT-6.2 Astra y guía práctica de la familia GPT-6:**
- Reemplazar las recetas rígidas y los «siempre preguntá» por límites claros.
- Describir cómo es una respuesta útil y qué es «terminado».
- Matiz: los prompts de ejemplo de la guía de 6.2 son bastante dirigidos, con sub-reglas. La posición no es uniforme.

**Lo que estas páginas no cubren:** el lenguaje enfático y el riesgo de que el modelo se aferre a ejemplos o listas de casos.

## Qué significa para esta skill

1. **Cada línea pasa una prueba:** ¿existiría si nunca hubiéramos visto la pantalla Negocio? ¿Sirve igual para un formulario, una landing o una app? Si no, se quita o se sube al principio del que sale.
2. **Libertad alta casi en todo.** Diseñar es «campo abierto»: la skill da el objetivo, los conceptos y el motivo. La libertad baja queda para lo frágil: cómo correr la sonda y los mínimos medibles.
3. **Los absolutos se reescriben con alcance y motivo.** El caso que ya falló: «Your own changes always meet them» llevó a un agente a pintar un dato secundario con el color principal.
4. **El catálogo de trampas se achica a lo que el modelo no deduce solo:** los principios con su motivo, y los patrones concretos del «look genérico» (ahí la guía de Opus 5.5 dice que nombrarlos funciona). Se van las entradas que describen un caso.
5. **Los ejemplos se varían** o se quitan, para que no se vuelvan el valor por defecto. Hoy todos salen de Negocio.
6. **Los criterios de terminado quedan como resultados**, no como lista de pasos cumplidos.
7. **La forma de probarla ya es la que recomiendan:** un modelo la escribe, otros la usan en tareas reales y se mira qué hicieron.

## Fuentes

- https://www.anthropic.com/claude-fable-and-mythos-5-2
- https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/prompting-claude-fable-5-2
- https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/prompting-claude-opus-5-5
- https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices
- https://platform.claude.com/docs/en/agents-and-tools/agent-skills/best-practices
- https://developers.openai.com/blog/rethinking-skills-and-prompts-for-gpt-6-astra
- https://developers.openai.com/api/docs/guides/latest-model/gpt-6.2-astra
- https://openai.com/index/practical-guide-building-gpt-6/
- https://the-decoder.com/gpt-6-astra-needs-leaner-prompts-and-fewer-guardrails-openai-recommends/ (secundaria)
