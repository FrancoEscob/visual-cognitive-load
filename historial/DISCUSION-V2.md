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
