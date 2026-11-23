# Ronda 4 y versión 3 de la skill (22/11/2026)

Sigue a `DISCUSION-V2.md`. Acá está la primera prueba de la skill con agentes reales trabajando sobre el panel, la crítica que hicieron y la reescritura que salió de eso.

## La prueba

Cuatro agentes (Claude Opus 5.5, esfuerzo high), cada uno en su worktree de DashboardM y con un pedido distinto sobre la pantalla Negocio. Recibieron solo el pedido y unas notas de entorno (`bench/ronda4/entorno.md`). El agente que coordinaba hizo de dueño: contestó sus preguntas, puso objeciones y eligió entre opciones. Varias de esas respuestas fueron inventadas para probar la skill; no son decisiones de Franco.

| Caso | Pedido | Qué pasó |
|---|---|---|
| Mínimo | «Esta línea casi no se lee. Subile el contraste.» | Lo resolvió en 6 minutos y medio, sin inventario ni preguntas. Dejó la línea casi blanca; ante la objeción, bajó un paso y anotó la excepción. |
| Pantalla entera | «Mejorá la pantalla Negocio.» | Diagnosticó la organización, preguntó, mostró tres opciones hechas con el panel real y construyó la elegida. El bloque de decisiones pasó de 402 a 212 px. |
| Una sección | «Replanteá la sección Lo que hay que decidir.» | Dos opciones en el panel real. Respetó la objeción de no achicar la cifra principal y sacó el hueco vacío. |
| Celular | «En el celular se me hace eterna. Arreglalo.» | La página pasó de 8,3 a 4,6 pantallas sin tocar la versión de computadora. |

Comparado con la ronda 3 (cuatro agentes, retoques casi invisibles): los tres casos abiertos cambiaron la organización, ninguno rompió el estilo y el rayado diagonal se mantuvo. Las ramas son `bench4/negocio-*`, locales en los worktrees de DashboardM en Windows, sin push.

A mitad de la prueba Franco dijo algo que no estaba en ningún documento: el relleno de tarjetas y barras con líneas diagonales, y sus colores, tiene que estar siempre. Se puede mejorar el concepto, pero no quitarlo.

## Lo que criticaron los cuatro agentes

Las críticas completas están en `bench/ronda4/<caso>/feedback-skill.md`. Lo que se repitió:

- **Dos formatos para el mismo acuerdo.** La skill pedía cuatro líneas y las instrucciones del dueño piden un «Acuerdo» con otra forma. Los agentes hicieron los dos y el mensaje salió duplicado.
- **«Lo único que tiene que ganar» era demasiado rígido.** Un agente recomendó achicar la cifra para destacar la acción, y el dueño quería las dos.
- **Promesas sin medir.** Dos agentes prometieron una meta («las 9 cifras en la primera pantalla», «3 pantallas») y tuvieron que corregirla al medir la propuesta.
- **Qué no se negocia hay que preguntarlo, no suponerlo.** Lo del rayado apareció a mitad de camino en tres casos.
- **El hallazgo principal quedó fuera del alcance sin avisar.** La repetición más fuerte estaba en la franja roja, que es de todo el panel; la regla de «no tocar lo compartido» la dejó afuera en silencio.
- **Lo que mejor funcionó no estaba escrito:** armar las opciones en el producto real, detrás de un interruptor temporal o reordenando la página en el navegador.
- **Un agente salteó la propuesta** porque el atajo para pedidos claros se lo permitía.
- **La sonda:** no servía detrás de un login; listaba cientos de avisos de contraste del mismo color sin agruparlos; contaba lo que estaba plegado; trataba como táctil cualquier ancho de teléfono; solo leía colores en un formato; no se podía limitar a una zona; y casi no veía la estructura.
- **Choque con el repo:** DashboardM valida el contraste con WCAG 2 y la skill usa APCA. Un gris que el repo da por bueno, la skill lo marca.
- **Contradicción interna:** una regla decía «subí el texto un escalón» y otra «tus cambios siempre cumplen el mínimo». En modo oscuro un escalón no alcanzaba y el agente saltó al color principal.
- **Rigidez:** tres anchos por defecto aunque el pedido nombre uno, el inventario en tabla antes y después, los casos límite que el producto no puede mostrar, preguntas que el repo ya contesta.

## El criterio de Franco

Lo dijo varias veces durante la ronda:

- El agente tiene que ser inteligente. La skill es una guía que depende del contexto, no veinte pasos al pie de la letra. Si se pide cambiar un color, no hace falta una hora de proceso.
- No convertir un caso visto en una regla. Que en una pantalla algo se repitiera tres veces no justifica una regla «que nada se repita tres veces».
- Las listas y los catálogos pueden existir cuando hacen falta. Lo que no va es el parche.

Las guías oficiales de Anthropic y OpenAI dicen lo mismo; el resumen está en `research/guias-de-prompting-2026.md`.

## Qué cambió en la versión 3

**El texto principal** se reescribió como una forma de trabajar y no como un procedimiento:

- Abre diciendo que el modelo ya sabe diseñar y que todo se ajusta al pedido según lo que costaría equivocarse.
- Explica las cuatro formas en que este trabajo sale mal, que son el motivo de todo lo demás: juzgar desde el código, arreglar en la capa equivocada, decidir lo que es del dueño y mostrar más que la decisión.
- Los cinco pasos con su «terminado cuando» pasaron a secciones con su motivo. Queda una sola lista de cómo se ve el trabajo terminado.
- El catálogo de trampas con nombre desapareció. En su lugar hay seis mecanismos generales por los que una pantalla cuesta (buscar, retener, re-comprobar, decodificar, adivinar, forzar la vista), y el modelo reconoce los casos.
- Los ejemplos de la tabla de capas ya no salen de Negocio.
- El acuerdo: «qué va primero» puede ser un par; se escribe en el formato que ya tenga el dueño; las dos preguntas que solo el dueño contesta se hacen abiertas; los números se prometen después de medir; si el hallazgo más fuerte quedó fuera de lo pedido, se dice.
- La propuesta: el camino más barato y fiel es el producto mismo reordenado. Se muestra antes de construir cuando cambia la organización o la forma de algo que la gente usa.
- Los mínimos medibles dejaron de ser absolutos. Ceden en tres casos y en los tres decide el dueño: cuando cumplirlos rompería la jerarquía, cuando el producto tiene sus propias reglas y cuando la identidad ya estaba por debajo.

**Las referencias:**

- `llm-traps.md` se eliminó.
- `anti-generic-maya.md` se reescribió más corta. Conserva la lista de «defaults que parecen generados», porque la guía de Opus 5.5 dice que nombrarlos funciona mejor que pedir «evitá el look genérico». Salieron los colores exactos y los ejemplos de un caso puntual.
- `cognitive-science.md`: se corrigió una línea que contradecía los mínimos y se quitó una cita que no se podía verificar.

**La sonda** se reescribió:

- Acepta una sesión iniciada (`--cookie`, `--storage-state`) y se puede limitar a una zona (`--scope`).
- Agrupa el contraste por par de colores: un color global sale como una línea y no como doscientas.
- Ignora lo que el lector no ve (lo plegado, lo oculto).
- Lee cualquier formato de color y avisa si no pudo leer alguno.
- Considera táctil solo lo que se emula como táctil, y avisa cuando se la corre en ancho de teléfono sin esa emulación.
- Informa hechos de la primera pantalla (botones rellenos y superficies llamativas) en vez de dictar veredictos.
- Sus avisos son de dos tipos: «por debajo de un mínimo» y «nota». Antes decía «bloqueante».
- Cada aviso trae un selector para ubicar el elemento.
- Anchos por defecto: 390 y 1440.

## Qué falta

- **La versión 3 no se probó con agentes.** Se probó la sonda en Chrome; el texto nuevo no pasó por revisores ni por una corrida real.
- **Decisiones de Franco pendientes:** qué hacer con las cuatro ramas `bench4/negocio-*` (las opciones las eligió el agente coordinador, no él) y con la franja roja que repite la alerta principal.
- **Dato a revisar, fuera del diseño:** un agente notó que la caída de agendas del −91 % aparece mientras el panel marca «Meta Ads sin dato»; puede ser un hueco de datos y no una caída real.
- **La copia instalada** de la skill en Windows sigue siendo la versión 1.
