# Crítica de la skill `visual-cognitive-load` (caso: «Lo que hay que decidir», DashboardM)

Modelo: Claude Opus 5.5 en T3 Code / Claude Code. Caso: replantear una sección de la pantalla Negocio, con el dueño disponible en el hilo.

## 1. Qué seguí y qué salteé

**Seguí:** los cinco pasos en orden (Mirar → Preguntar → Proponer → Construir → Verificar). Hice el inventario con su columna «veces que se dice el mismo hecho», escribí los hallazgos con su capa, su evidencia y el ID de trampa, armé el brief, propuse dos opciones y verifiqué con capturas y la sonda antes y después.

**Lo que leí y cuándo:**
- `SKILL.md`, entero, antes de empezar.
- `references/llm-traps.md`, entero, antes del diagnóstico.
- `scripts/cognitive-probe.js`: solo la cabecera (líneas 1–40) y la forma de lo que devuelve (540–602). Lo justo para inyectarlo. Al final, para esta crítica, leí la detección de toque, de botones de llamada a la acción y de cifras repetidas.
- `scripts/audit.mjs`: solo la cabecera. No lo usé, porque la página está detrás de un login y el script no admite sesión.

**Lo que salteé:**
- `anti-generic-maya.md`, porque la capa de lenguaje visual estaba cerrada y la skill dice leerla solo cuando está abierta.
- `forms-and-data.md`, porque no había formularios ni gráficos en el alcance.
- `cognitive-science.md`, que la skill marca como opcional («for primary citations and edge cases»).

Esto choca con las notas de entorno, que pedían «Leela entera antes de empezar […] con sus carpetas `references\` y `scripts\`». No las cumplí del todo: hice caso al criterio de la propia skill de leer cada referencia cuando toca. El costo real fue bajo en este caso.

**También salteé:**
- **Los estados de estrés** («empty, overloaded, long text»). Existía una muestra con datos ficticios en `/sistema` (`components/showcase/decidir-section.js`) y no la usé.
- **Rellenar el inventario «después»** como tabla (paso 5.1). Escribí la verificación como notas, no como inventario nuevo.

## 2. Dónde dudé o tuve que adivinar

- **¿Qué tiene que ganar?** «What must win: the one thing that wins when not everything fits» me empujó a elegir *una* cosa. Elegí «la acción» y propuse achicar la cifra. El dueño dijo que no: el número le dice qué tan grave es y la acción le dice qué hacer, y quería los dos en la misma pieza. La regla de un solo ganador produjo una recomendación equivocada.
- **El hallazgo principal estaba fuera del área pedida.** La repetición vive sobre todo entre la barra roja (que es del armazón del panel), la sección y Salud del periodo. La skill dice qué hacer cuando un hallazgo cae en una *capa* cerrada («say so with the evidence»), pero no cuando cae en un *área* fuera de «Where». Recomendé dejar intactas la barra roja y Salud (la regla por defecto: «keep … whatever is shared with other screens»), y el dueño aceptó. Resultado: el hallazgo más fuerte quedó casi sin resolver, y la skill lo permitió sin avisar.
- **¿Es presentación o contenido?** Separar «Falta cargar» exigía tocar `alertasDeVision` en `lib/`. El dueño había dicho «solo cómo se ve». Lo tomé como presentación (las mismas alertas en el mismo orden, solo cambia dónde aparecen), pero hay dos lecturas posibles.
- **¿Opciones dibujadas o construidas?** «Plain blocks sized to their real volume» o «the real pieces rearranged». Elegí construirlas en el producto detrás de un interruptor temporal. La skill no dice si eso es adelantar el paso 4.
- **¿Hacía falta preguntar?** «Who opens this, and to decide what?» ya lo respondían `DESIGN.md` («modo operar: lo abren dirección, closers y setters») y la memoria del proyecto. Lo pregunté igual y el dueño contestó «lo que recomiendes»: sobró.

## 3. Contradicciones

- **Dos formatos de contrato.** El brief de la skill tiene cuatro líneas (Where, Free/untouchable, What must win, Deliverable). El `CLAUDE.md` del dueño pide un «Acuerdo» con otras cinco (Qué cambia, Cómo sé que está bien, Qué no se toca, Decidí yo, Al terminar) y preguntas numeradas con la recomendación primero. Los fusioné:
  - «What must win» no tiene casilla en el Acuerdo.
  - «Deliverable» de la skill (diagnóstico, opciones o cambio terminado) y «Al terminar» del dueño (full send, full stop o sin publicar) usan el mismo lugar para cosas distintas.
- **Probe contra skill, sobre el contraste.** La skill dice «When the token is global, report it as one finding for the whole product». La sonda, en cambio, devuelve 193 avisos `cog/low-contrast` sueltos a 1440, casi todos del mismo par de colores (`ink-soft` con Lc 64,5 y `muted` con Lc 44). Tuve que agruparlos a mano.
- **Probe contra el producto, en los toques.** La sonda trata como táctil cualquier ancho de 520 px o menos (`isTouch = … || vw <= 520`). El producto agranda los toques a 44 px solo con `@media (pointer: coarse)`. A 390 px en un navegador de escritorio, la sonda marcó 91 avisos «blocking» de toques chicos que en un teléfono real no existen.
- **Contra `DESIGN.md`: ninguna.** La regla de la skill de mantener cerrado el lenguaje visual coincidió con «el concepto de las rayas tiene que estar» del dueño, y la regla de un solo protagonista rojo coincidió con el botón rojo solo en la primera.

## 4. Herramientas

- **El login.** `audit.mjs` no acepta cookies ni cabeceras. La vía para páginas con login («inject `cognitive-probe.js` into your own signed-in browser session») funcionó bien con Playwright: `addScriptTag` y después `evaluate`. Lo que más costó fue el entorno, no la skill: faltaba `SESSION_SECRET` (lo sabía por la memoria del proyecto), hubo que instalar dependencias y Git Bash cambia las rutas.
- **No se puede acotar la sonda a una zona.** No hay opción `scope`, y en los avisos `element` es una descripción («`p "Agendas"`»), no un selector. Mi primer intento de filtrar por zona (`sec.querySelector(f.element…)`) no servía. Terminé filtrando por texto con expresiones regulares.
- **La sonda midió mal el teléfono, y yo también al principio.** Con la sonda y las capturas a 390 de escritorio di por bueno «767 px, menos que los 770 de antes». Al emular un toque real (`hasTouch`, `isMobile`), los botones crecen y la comparación honesta fue 828 → 821.
- **Comprobaciones que no se activaron.** `aboveFoldPeerChunks` dio 0 en todas las capturas: el selector (`:scope > section` sobre la raíz principal) no encuentra nada en este DOM, así que la comprobación de 4 ± 1 bloques no corrió.
- **Comprobaciones que sí sirvieron.** `aboveFoldPrimaryCtas` pasó de 0 a 1 y confirmó el único botón rojo. `repeatedFigures` es de toda la página y tiene un tope de 15, así que no separa la sección del resto. Aun así, sirvió como pista.
- **Ningún control de seguridad me frenó un comando.** Lo que sí costó tiempo fue `check:pure`:
  - Se cuelga en Windows.
  - `timeout` de Git Bash no mata a los procesos hijos de Windows.
  - Había tres árboles de `check-pure` de distintos agentes y tuve que seguir la cadena de padres para cortar solo el mío.

## 5. La propuesta

La construí en el producto real: un interruptor `VARIANTE = "a" | "b"` en el componente, una captura de cada opción en claro, oscuro y teléfono, y después borré la opción perdedora. Me costó una reescritura de unas 130 líneas y dos tandas de capturas, unos 10 a 15 minutos. Fue barato porque tenía el código y los datos reales.

**Lo que la skill dice ayudó:**
- «A closed layer is shown by the product itself» me evitó dibujar a mano una versión aproximada del look.
- «two or three options when the direction is open» dio el número justo.

**Lo que no cumplí:** «current beside proposed, with what moved or merged marked». Mostré el antes en un mensaje y las opciones en otro, sin marcar qué se movió.

## 6. El acuerdo con el dueño

**Las cuatro líneas alcanzaron para arrancar, pero hubo dos fallas:**
- **Faltó preguntar si se abría lo que está fuera del área** (la barra roja y Salud), donde vivía el hallazgo principal. Lo puse como «qué no se toca» sin plantearlo como decisión.
- **Faltó preguntar qué no se puede perder del look.** El dueño tuvo que aclarar a mitad de camino lo de las rayas. Una pregunta del tipo «¿qué querés conservar?» estaba en la skill y la hice, pero como suposición mía («supongo que querés conservar las rayas…»), no como pregunta abierta.

**Lo que sobró:** «who opens this» (ya estaba en el repo) y la línea de tamaños (el monitor de 2560 no aportó nada distinto que el de 1440 en esta sección).

**El criterio de aceptación sobre el teléfono** («no más alta que hoy») fue útil porque obligó a medir. Pero la skill no avisa que hay que medir con toque real, y casi lo doy por cumplido con una medición equivocada.

## 7. Qué me frenó

- El entorno de Windows: instalar dependencias, `SESSION_SECRET`, rutas de Git Bash y la suite que se cuelga. No es culpa de la skill.
- Que la sonda no se pueda acotar a una zona y que el ruido de contraste global tape lo demás.
- La regla de un solo ganador, que me hizo gastar una ronda de preguntas en una recomendación que el dueño rechazó.

## 8. Rigidez

- **Tres tamaños por defecto** (`390, 1440, 2560`) para una sección: el de 2560 no agregó nada. Bastaría: «capturá los tamaños donde la pieza cambia de forma».
- **Preguntar «who opens this»** cuando el repo ya lo dice. La skill misma dice «Ask what the request and the repo leave unanswered», pero la lista de preguntas se lee como obligatoria.
- **«Done when» en cada paso** suena burocrático, pero en la práctica sirve.
- **La regla del 4 ± 1** está escrita como regla general, pero la sonda solo la detecta con un DOM de forma determinada (`:scope > section`). En la práctica es una regla para un caso puntual.
- **La tabla de trampas** está bien como vocabulario. Algunas filas (por ejemplo `cog/theme-cosplay`) son casos puntuales que se podrían decir en una línea dentro de otra.

## 9. Qué cambiaría (frase por frase)

1. «**What must win:** the one thing that wins when not everything fits.»
   → «**What must win:** what the person reads first and what they do next. They can be two things on the same piece (a figure that says how bad, the action that fixes it); name both when they are a pair.»
2. Agregar a «Look → Render»:
   → «At phone widths, emulate touch (`hasTouch`, `pointer: coarse`): many products size targets only for touch, and a desktop browser at 390 px measures the wrong thing.»
   Y en la sonda: `isTouch` solo por `pointer: coarse`, o informar ambos escenarios.
3. Agregar a «Ask», junto a «When findings live in a layer the request keeps closed…»:
   → «When the strongest finding lives outside the named area (the shell, a neighbouring section), ask whether to open that area. Do not let the default "keep what is shared" silently swallow it.»
4. Agregar a «Ask»:
   → «If the owner or the repo has its own agreement format, map the four lines onto it instead of adding a second contract.»
5. En «Propose»:
   → «With the product's code at hand, build the options in the product behind a temporary switch, capture them, and delete the loser before Build.»
6. Sonda: `__cognitiveProbe({ scope: "<selector>" })`, avisos con selector o `data-*` del elemento, y contraste agrupado por par de colores («193 avisos → 3 pares»).
7. Sonda: si `:scope > section` no encuentra bloques, contar bloques por `h2` o `h3` visibles en la primera pantalla, en vez de devolver 0 en silencio.

## 10. Qué funcionó y no tocaría

- **La columna «times the same fact is stated» del inventario.** Fue la herramienta que encontró el hallazgo principal (Agendas 198 dicho cinco veces).
- **«Fix a problem at its cause: the deepest layer it lives in».** Me frenó de retocar colores o espacios y llevó el arreglo a la estructura (separar «Falta cargar») y a la forma (cada tarjeta con su botón).
- **Los IDs de trampa como vocabulario.** «A work queue drawn like a metric» describía exactamente el problema.
- **«The brief is live … return to the earliest step that line feeds».** Cuando el dueño dijo «no achiques el 198», volví a proponer sin rehacer el diagnóstico.
- **El orden de prioridad:** brief, mínimos, sistema de diseño del producto, valores por defecto de la skill. Resolvió solo los choques con `DESIGN.md`.
- **La vía de la sonda inyectada para páginas con login:** simple y suficiente.
- **El paso 5.6** («an after that reads like the before means the work is unfinished or the brief was wrong: say which»). Lo correcto acá es decirlo: dentro de la sección el cambio se nota, pero la repetición con la barra roja y Salud sigue, porque el brief las dejó cerradas.
