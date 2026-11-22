# Discusión que llevó a la V2 (22/11/2026)

Resumen de lo que Franco (dueño de la skill) y el agente acordaron después de las rondas 2 y 3. Sirve de contexto para revisar la V2 y para seguir desde otra máquina. La historia completa de las rondas está en `HISTORIA.md`.

## El problema

- **Ronda 2:** el encargo dejó todo libre. Los agentes rehicieron la pantalla Negocio desde cero, con datos inventados, y rompieron su identidad.
- **Ronda 3:** el encargo dejó casi todo fijo ("cirugía", orden de secciones fijo, textos fijos). Los 4 agentes hicieron retoques casi invisibles. Vieron los problemas de fondo (la misma alerta repetida cuatro veces, el periodo dicho tres veces) y los anotaron sin tocarlos.
- **Lo que Franco quería:** analizar la estructura actual y rediseñarla para que se vea más ordenada, sin perder el estilo.

La V1 de la skill no podía detectar ninguno de los dos errores. Sus tres ramas (A diseñar o rediseñar, B auditar, C formularios y tableros) mezclaban cosas de distinto tipo, y en ningún lado se decidía qué se puede cambiar y qué se conserva.

## Lo que pidió Franco

- **Mejorar de raíz.** Sin parches ni reglas puntuales agregadas para tapar un caso.
- **Conceptos bien separados.** Su comparación: en un negocio, el embudo (un webinar, una landing) es una cosa y las fuentes (YouTube, Instagram) son otra, y mucha gente las confunde. En la skill pasaba lo mismo con "camino": "rediseñar" es cuánto se cambia, "toda la pantalla" es dónde, y "auditar" es qué se entrega.
- **El alcance varía.** A veces quiere replantear un componente, a veces una sección, a veces todo. El agente tiene que proponer y consultarlo con el usuario.
- **El diagnóstico es un paso clave y obligatorio**, con tres fuentes: el código, la vista (capturas reales; si el agente no puede sacarlas, las pide) y el usuario (qué siente raro, qué le hace ruido, qué no le gusta). Los agentes suelen arreglarse con el código y se olvidan de mirar.
- **Primero revisar, después preguntar.** El agente revisa todo lo que pueda, siempre mirando la pantalla, y recién después le pregunta al usuario, con sugerencias y una recomendación. Nada de opciones de relleno.
- **Los bocetos no se copian tal cual.** Cuando pidió bocetos o mockups, después los implementaron al pie de la letra y quedó mal. No quiere una regla del tipo "no copies el boceto": quiere que el concepto esté bien definido y que el modelo se dé cuenta solo según el contexto.
- **Preguntas en lenguaje simple.** No entendió las preguntas escritas con términos de la skill.

## Lo que se acordó

**Un solo proceso** para cualquier pedido: mirar → preguntar → proponer → construir → comprobar.

**Lo que el agente acuerda con el usuario** son cuatro cosas. Salieron de una crítica de Gemini 4 Neon a una primera lista de tres ("dónde, qué tan profundo, hasta dónde llega"), que tenía tres fallas: la profundidad no funciona como escalera, faltaba decir qué es intocable y faltaba decir qué tiene que ganar.

1. **Dónde:** qué pieza, pantalla o recorrido, y en qué tamaños de pantalla.
2. **Qué queda libre y qué no se toca:** incluye si se puede juntar, esconder o quitar contenido.
3. **Qué tiene que ganar:** lo que manda cuando no entra todo.
4. **Hasta dónde llega:** solo el diagnóstico, opciones para elegir, o hecho.

Todo lo demás (quién usa la pantalla, qué se repite, qué tiene poco contraste, qué le molesta al usuario) son hechos del diagnóstico, no cosas a acordar.

**Capas de una pantalla** (contenido, estructura, forma, lenguaje visual, ajuste). Sirven para ubicar cada problema y para decir qué queda libre. La regla central: cada problema se arregla en la capa donde vive.

**Propuestas:** una propuesta muestra solo lo que se está decidiendo. Para elegir una organización alcanzan cajas simples con los rótulos y las cifras reales, lo actual al lado de lo propuesto. Como no tienen colores ni letras, lo único que se puede copiar es la decisión. Lo demás sale después de las piezas reales del producto.

**Sin nadie para contestar** (una corrida autónoma): el agente escribe arriba qué asumió en las cuatro cosas, hace lo que el pedido dice literalmente y adjunta como propuesta lo que arreglarían las capas más profundas.

## Qué cambió en la V2, además del proceso

- **Los límites duros pasan a llamarse pisos y son solo perceptuales.** Salieron las recetas de estilo (los colores exactos del modo oscuro, "nada de franjas de un solo lado"), que quedaron en las referencias como trampas. Si la identidad existente está por debajo de un piso, eso es un hallazgo que se le plantea al usuario, no un permiso para cambiar el estilo. En la ronda 2 esos límites se usaron como excusa para romper la identidad.
- **Una sola forma de clasificar.** Antes convivían 6 ejes, una pirámide de 4 niveles y 3 capas de despliegue. Ahora todo usa las cinco capas: el diagnóstico, el acuerdo, el catálogo de trampas y la sonda.
- **Trampas nuevas**, vistas en la ronda 3: `cog/echo` (el mismo dato dicho en varios bloques) y `cog/label-value-gap` (el rótulo lejos de su valor). `cog/recolor-redesign` se generalizó a `cog/wrong-layer-fix` (el cambio cae en una capa distinta a la del problema).
- **La sonda:**
  - Ahora informa la estructura: el esquema de títulos, cuántas pantallas de alto mide la página y qué cifras aparecen más de una vez. Antes solo medía el ajuste fino, y por eso la skill tiraba hacia retoques.
  - Mide el área real que responde al toque, no solo la caja visible, y emula una pantalla táctil en anchos de teléfono. En la ronda 3 marcaba como error botones que el panel ya agrandaba solo en pantallas táctiles.
  - Usa los mismos umbrales de contraste que el `SKILL.md` (75 / 60 / 45). Antes dejaba pasar 70 / 55, así que páginas que la V1 daba por limpias ahora muestran avisos.
  - Los avisos llevan nombres que dicen lo que pasa (`cog/low-contrast`, `cog/small-text`, `cog/small-target`); antes el contraste bajo salía como "jerarquía plana".
- **"1,5 segundos" pasó a ser "primer vistazo".** El número no tenía fuente ni se podía comprobar.
- **Las derivaciones a otras skills** quedan condicionadas a que estén instaladas.

## Revisión de la V2 con tres agentes de Gemini 4 Neon

Tres revisiones independientes sobre el primer borrador de la V2 (commit `640be54`), cada una con un enfoque distinto.

**Puntajes (de 1 a 10):**

- **Redacción**, medida contra la guía `writing-great-skills`: previsibilidad 7, claridad de conceptos 8, criterios de finalización 5, concisión 7, consistencia interna 5.
- **Fondo** (diseño y psicología cognitiva): modelo de capas 6, cobertura del diagnóstico 6, concepto de propuesta 7, pisos 6, catálogo de trampas 6.
- **Simulación de uso** (el agente usó la skill con el pedido «mejorá la pantalla Negocio»): previsibilidad 8; evitar los dos fracasos anteriores 8,5 con el dueño presente y 6 en una corrida autónoma.

**La simulación funcionó.** El agente miró el código y las capturas, ubicó el problema principal en la organización (la alerta de Agendas dicha cuatro veces, Inversión repetida 200 px más abajo, el periodo tres veces) y escribió un mensaje en lenguaje simple con sus dos preguntas y el acuerdo recomendado: dejar libre la organización y la forma, no tocar el estilo, y mostrar primero dos o tres opciones de cajas. Es lo que faltó en la ronda 3.

**Cambios que salieron de las revisiones:**

- **Destacar algo es estructura, no identidad.** «Qué gana a primera vista» estaba dentro del lenguaje visual. Con el estilo cerrado, el agente quedaba sin permiso para arreglar tres botones que compiten. Ahora el lenguaje visual es solo la identidad, y la jerarquía se decide en la estructura con los tamaños y pesos que el producto ya tiene.
- **La forma incluye el comportamiento** de cada pieza (un control que no avisa que funcionó es un problema de forma, no de ajuste).
- **La regla central se afinó:** cada problema se arregla en su causa, que es la capa más profunda donde vive.
- **La capa de contenido ya no desaparece.** Se construye primero, tiene su formato de propuesta (cada pieza marcada como queda, se junta, pasa a un clic o se quita) y tiene trampas propias: `cog/unanchored-figure`, `cog/jargon` y `cog/self-explaining-ui`.
- **Las propuestas van a escala real.** Las cajas iguales escondían cuánto ocupa cada cosa (una tabla de 12 filas y una cifra suelta se veían iguales). Ahora son las piezas reales reordenadas, o bloques con el tamaño de su volumen real.
- **El diagnóstico se completó:** se piden capturas de todo el scroll y de los casos límite (vacío, sobrecargado, texto largo); lo que solo se leyó en el código se marca y se le pide al dueño; formularios y gráficos se revisan desde el diagnóstico. Preguntas nuevas: si los botones dicen qué abren, si cada grupo sirve a una sola decisión, si cada cifra se puede juzgar y si las palabras son las del usuario.
- **Los criterios de terminado no dejan saltear al dueño.** «Asumido» vale solo en una corrida autónoma. El paso de mirar ahora exige las capturas y la sonda.
- **Corrida autónoma:** «hacer lo que el pedido dice literalmente» no servía con verbos vagos como «mejorá» o «rediseñá». Ahora vale el acuerdo que el agente recomendaría: abrir las capas donde están los hallazgos y mantener la identidad y toda la información al alcance, salvo que el pedido las nombre.
- **Pisos:** «máximo 4 ± 1 grupos» salió de los pisos y pasó a ser un criterio de estructura, con su excepción para listas ordenadas y tablas de expertos. Entró un piso nuevo: ningún estado se comunica solo con color. El texto de menos de 14 px necesita el contraste alto (75).
- **Trampas nuevas de estructura:** `cog/mystery-trigger` (un botón que no dice qué abre) y `cog/false-grouping` (agrupar por cómo entra en la grilla y no por la decisión). `cog/flat-hierarchy` y `cog/competing-salience` pasaron a estructura.
- **Consistencia:** los umbrales de bordes, de escala de títulos y de contraste ahora son los mismos en la skill, las referencias y la sonda.
- **La descripción** dejó de contar el proceso y recuperó los casos «tableros, formularios, onboarding».

**Lo que no se aplicó:**

- Un piso de separación mínima entre botones táctiles: se dejó afuera para no sumar un número más sin evidencia propia.
- La tabla completa de APCA por tamaño y peso: se simplificó a una sola regla (texto chico, contraste alto).

**Pendiente de probar:** una ronda 4 con la V2 sobre la pantalla Negocio real, con el dueño contestando el acuerdo.

## Segunda vuelta con Gemini 4 Neon

Sobre la V2 ya corregida. Tres agentes: una segunda auditoría de redacción, una búsqueda de casos que la rompen y una simulación autónoma.

**Segunda auditoría de redacción.** Veredicto: lista para probar con agentes reales. Puntajes, primera vuelta → segunda: previsibilidad 7 → 8,5; claridad de conceptos 8 → 9; criterios de finalización 5 → 8; concisión 7 → 8,5; consistencia interna 5 → 7,5. Lo que pidió y se hizo:

- La sonda ahora recorre todo el scroll y guarda dos capturas por tamaño: la primera pantalla y la página completa, con las marcas en su lugar.
- El contraste bajo permitido para títulos (45) vale solo para títulos grandes (24 px en negrita o 36 px).
- El paso de construir termina cuando el producto compila y se muestra sin errores.
- Ortografía americana en todos los nombres (`cog/color-only`).

**Casos que la rompen.** Robustez: 6 de 10. Cinco fallas de fondo, todas corregidas:

- **Un pedido mínimo disparaba el proceso entero.** Franco lo resumió así: el agente tiene que ser inteligente; la skill es una guía con pasos que dependen del contexto, no veinte pasos al pie de la letra. Si se pide cambiar un color, no hace falta una hora de capturas y revisiones. La skill ahora abre con «Cómo usar esta guía»: cada pedido ya trae parte del acuerdo, cada paso cubre solo lo que el pedido deja abierto, y cuánto proceso hace falta se juzga por lo que costaría equivocarse.
- **Los pisos se contradecían** (el acuerdo mandaba sobre ellos, pero la comprobación final los exigía sin excepción). Ahora: los cambios del agente siempre los cumplen; si la identidad existente está por debajo, el dueño decide, y si la mantiene queda anotada como excepción aceptada.
- **No servía para una pantalla que no existe.** Mirar pasó a ser «juntar la evidencia que haya».
- **El acuerdo quedaba congelado.** Ahora es vivo: una corrección del dueño, incluso después de ver el resultado, actualiza la línea que toca y el trabajo vuelve al paso que corresponde.
- **Empujaba a inventar problemas.** Ahora puede decir «no hay nada serio» y recomendar no tocar.

Además: «decidí vos» cuenta como confirmación de lo recomendado; en un recorrido, cada paso tiene que justificar su lugar; y un pedido que nombra su capa se diagnostica en esa capa y en las más profundas, donde puede estar la causa.
