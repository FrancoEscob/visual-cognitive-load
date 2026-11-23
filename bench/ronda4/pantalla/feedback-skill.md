# Crítica de la skill `visual-cognitive-load` (caso: pantalla Negocio)

Versión analizada: `C:\Users\Franco\Projects\visual-cognitive-load\skill\visual-cognitive-load\` (SKILL.md, 4 referencias, `audit.mjs`, `cognitive-probe.js`). Modelo: Claude Opus 5.5 en Claude Code dentro de T3, Windows.

## 1. Qué seguí y qué salteé

**Seguí el proceso completo:** mirar, preguntar, proponer, construir y verificar, en ese orden.
- **Mirar:** código, capturas a 390, 1440 y 2560 en oscuro y en claro, sonda e inventario con hallazgos por capa.
- **Preguntar:** un mensaje con 5 hallazgos y el brief de cuatro líneas.
- **Proponer:** 3 opciones.
- **Construir:** en el producto real.
- **Verificar:** nuevas capturas, sonda antes y después y comparación de alturas.

**Lectura.** Leí `SKILL.md` y las cuatro referencias enteras al principio, porque las notas de entorno lo pedían. De `cognitive-probe.js` leí la cabecera y la forma de lo que devuelve; de `audit.mjs`, la cabecera. Al final, para esta crítica, revisé cómo la sonda decide si un elemento se ve (`shown`) y cómo lee los colores (`parseRgba`).

**Salteé o cumplí a medias:**
- **`audit.mjs`, sin usar.** La página pide login y el script no tiene forma de llevar la sesión. Inyecté `cognitive-probe.js` con Playwright (`addScriptTag`), que es la vía que la skill da para ese caso.
- **Estados vacío, sobrecargado y texto largo.** No los capturé: la cuenta DEV trae datos completos y el panel no tiene fixtures para provocarlos. Los dejé anotados como «no vistos». Tampoco le pedí al dueño esas capturas, como dice el paso 1: él tampoco puede producirlas.
- **2560 en las propuestas.** Las opciones las capturé solo a 1440 y 390. Volví a 2560 en la verificación.
- **Prueba de entrecerrar los ojos.** La hice mirando, no con `filter: blur(4px)`.
- **Traspasos** (`break-ui`, `animate`…): no los usé. No hacían falta.
- **«The product builds».** No corrí `next build` ni `check:all`. Corrí lint, `check:design` y las pruebas de los archivos tocados, porque Franco pidió cortar la suite completa. La condición «Done when… builds» quedó sin comprobar del todo.

## 2. Dónde dudé

- **«What must win: the one thing».** El repo pide dos cosas en la primera pantalla: titular y cifras (`DESIGN.md`, regla 1 y comprobación 2). Escribí un «qué gana» compuesto, con un criterio medible («las 9 cifras sin bajar») que resultó imposible una vez que el dueño pidió mantener «Lo que hay que decidir» arriba. Lo descubrí al medir las propuestas y tuve que renegociar el Acuerdo. La skill no pide comprobar que el brief sea posible con las medidas reales antes de proponerlo.
- **Qué cuenta como eco (`cog/echo`).** El titular «factura 64.800 € con 18 ventas» repite cifras que también están en las tarjetas, pero eso lo exige el sistema de diseño. La palabra de estado en la tarjeta («Línea roja · meta 311») repite la alerta de arriba, pero la exige el suelo 2 de la propia skill (el estado no puede ir solo en color). La regla «State it once» no dice qué repeticiones son deliberadas. Lo resolví preguntando, y el dueño eligió dejarla.
- **Qué es «compartido».** La skill dice dejar como está «whatever is shared with other screens». Lo obvio era la barra roja del shell. Para los componentes de `components/vision/` tuve que buscar en el código si los usa otra pantalla (`Decidir` también lo usa la muestra `/sistema`).
- **¿Opciones en código real o maqueta?** «A closed layer is shown by the product itself (its own components…)» lo leí como permiso para meter un interruptor temporal `?variante=a|b|c` en el producto. La skill no dice si eso vale o si espera una maqueta.
- **Dos formatos para el mismo mensaje.** La skill pide «one message» con el brief de 4 líneas. `CLAUDE.md` pide preguntas numeradas, recomendación primero y un «Acuerdo» al final. Hice las dos cosas, y el mensaje salió largo y en parte duplicado: el brief y el Acuerdo dicen casi lo mismo.

## 3. Contradicciones

**Dentro de la skill:**
- La sonda se presenta como «bubble level» que «reports facts, and a motivated design choice outranks a warning». Pero clasifica sus hallazgos como `blocking`, y a 390 dio 65 «bloqueantes». La palabra empuja a tratarlos como obligatorios, al revés del encuadre.
- `anti-generic-maya.md` argumenta contra las plantillas y a la vez trae valores fijos (`#F6F6F4` + `#FFFFFF`, lienzo `#07070A` → `#111117` → `#191922`, `1320–1560px`), que leídos fuera de contexto son una plantilla.

**Entre la skill y su sonda:**
- La skill dice «When the token is global, report it as one finding for the whole product». La sonda listó unos 170 textos de bajo contraste uno por uno, sin agruparlos por par de colores. Tuve que escribir un script para agruparlos y ver que eran 2 o 3 tokens.
- La skill pone a la estructura como la capa más profunda que hay que diagnosticar primero. La sonda casi no la ve: dio `aboveFoldPrimaryCtas: 0` y `aboveFoldPeerChunks: 0` a todas las medidas, cuando la primera pantalla tenía siete superficies de estado compitiendo. Ese era el hallazgo principal y salió de mirar las capturas, no de la sonda. Solo `repeatedFigures` aportó a la estructura.

**Entre la skill y el repo:**
- **Contraste.** La skill mide con APCA (`Lc >= 75` bajo 14 px). El repo valida con WCAG 2 (`design-tokens.js`: «muted… min: 4.5, Etiquetas y ejes (AA)»). El gris `muted` pasa el chequeo del repo y queda en Lc ≈ 44 para la skill. Lo resolvió la regla «identity below floor is the owner's call», pero la skill no avisa que puede chocar con otro modelo de contraste.
- **Tamaños.** El suelo de la skill es «text >= 12px»; `DESIGN.md` define tokens de 10 y 11 px (`text-stamp`, `text-meta`) para usos concretos. No llegó a chocar en esta pantalla, salvo los ejes de 11,5 px de la cascada.
- **Lo que coincide.** «Reglas, no cajas», las franjas de color en el borde, los toques de 44 px y «explicar al tocar» de `DESIGN.md` van en línea con `cog/carditis`, `cog/left-stripe-slop`, `cog/small-target` y `cog/self-explaining-ui`. Ahí repo y skill se refuerzan.
- **Publicación.** `AGENTS.md` pide `pnpm check:all` antes de integrar. La skill solo pide «builds and renders». No hubo choque porque no se integra.

## 4. Herramientas

- **Sesión.** Faltaba `SESSION_SECRET` en los `.env`: el login daba 503. Lo resolví con la nota de memoria de la PC, pasando un secreto aleatorio solo al proceso del servidor.
- **Tema.** La clave de `localStorage` era `cf-theme-v2`. La saqué de `app/layout.js`.
- **Capturas de página entera, poco fiables:**
  - los gráficos salieron a medio animar, hasta que usé `reducedMotion: "reduce"` y la clave de sesión de movimiento;
  - la isla flotante quedó estampada en medio de la captura;
  - en una toma faltaba la barra roja, que carga aparte. Añadí `waitForSelector("[data-barra-roja]")`.

  Unos 15 minutos entre todo. La skill no da ninguna receta para capturar pantallas con login.
- **Sonda, otros problemas:**
  - **Contenido plegado.** Marcó «Número», «Real», «Meta» y «Rojo si» como toques chicos y texto de bajo contraste. Parecen ser las cabeceras de la tabla de «Frente al plan», que está plegada al cargar. `shown()` solo descarta `display:none`, `visibility:hidden` y opacidad 0. No lo confirmé a fondo, pero el contenido de un `<details>` cerrado parece entrar en la cuenta.
  - **Toques ampliados.** El repo agranda las zonas de toque con clases (`touch-target`, `hit-area`) que probablemente usan pseudo-elementos. La sonda mide el rectángulo del elemento, así que varios de los 65 «bloqueantes» pueden ser falsos. No lo verifiqué uno por uno.
  - **Números raros.** Dio «border |Lc|=0 / dL=9.6» en el mismo hallazgo de bordes invisibles: luminancia 0 y diferencia 9,6 a la vez. Sospecho que no lee bien algún color. `parseRgba` solo entiende `rgb()`/`rgba()`, y el sistema define sus colores en OKLCH. No confirmé qué devuelve Chrome en ese caso.
- **Entorno:**
  - `node --test` directo sobre `a-kpi.test.js` falla por `server-only`; hay que cargar `scripts/offline-test-guard.mjs` como hace el runner.
  - `check:pure` se colgó en Windows (prueba del arnés `cancelacion.test.mjs`).
  - `TaskStop` cerró mi shell pero dejó huérfanos el `pnpm` y los `node` de abajo. Había tres corridas de `check:pure` en la máquina. Para encontrar la mía seguí las cadenas de procesos padre y comparé la hora de inicio con la de creación de mi log (20:39:56). Unos 10 minutos.
- **Controles de seguridad.** Ninguno me frenó un comando. No hubo ningún falso positivo como el de `classList.remove`.

## 5. La propuesta

Metí las tres variantes en el código real, detrás de un parámetro temporal `?variante=a|b|c`: unas 45 líneas en `decidir.js` y `sections.js`. Un script de Playwright capturó hoy, A, B y C a 1440 y 390 y midió el alto del bloque y dónde terminan las 9 cifras. En total, unos 20 minutos más una ronda de servidor.

Lo que más ayudó fue la regla de mostrar la capa cerrada con el propio producto: Franco juzgó sus rayas y sus colores de verdad, no una aproximación. Además, las medidas en píxeles sacaron a la luz el problema del Acuerdo antes de construir.

No cumplí «current beside proposed, with what moved or merged marked»: mandé capturas separadas y lo que cambiaba, en palabras. Poner antes y después lado a lado y anotado necesita herramientas de imagen que la skill no da ni sugiere.

## 6. El acuerdo con el dueño

**Las cuatro líneas alcanzaron casi siempre.** La pregunta de qué se puede juntar, mover o quitar fue la más útil: Franco rechazó juntar «Lo que hay que decidir» con las cifras y eso cambió las tres opciones.

**Faltó:**
- **Comprobar que «qué gana» se puede cumplir** con las alturas reales. Lo prometí y después tuve que cambiarlo.
- **Nombrar los rasgos intocables con precisión.** «Keep the identity» es genérico. Franco tuvo que aclarar a mitad de trabajo que el relleno de líneas diagonales y sus colores tiene que quedar. Una pregunta del tipo «¿qué dos o tres rasgos visuales no se negocian?» lo habría sacado en la primera ronda.

**Sobró:**
- **«Who opens this, and to decide what?»** Ya lo respondía `DESIGN.md` («lo abren dirección, closers y setters varias veces al día»). Lo pregunté como confirmación y no aportó.
- **El brief y el Acuerdo de `CLAUDE.md` juntos.** Repiten lo mismo con otro formato.

## 7. Qué me frenó

- Windows: e2e no corre y la suite pura se cuelga.
- Máquina compartida: hubo que identificar procesos ajenos.
- Las capturas inestables (animaciones, barra asíncrona).
- El volumen de la sonda: más de 230 hallazgos a 390, casi todos del mismo token.
- Sin fixtures para ver los estados vacío y error.
- El alcance de «mejorá la pantalla» sobre cinco secciones. Me concentré en la parte de arriba, donde estaba el problema, y abajo solo toqué el ancho de las notas.

## 8. Rigidez

- **Estados de estrés del paso 1.** En un panel interno con datos en vivo terminan siempre en una lista de «no vistos». Como paso obligatorio no aportó.
- **Inventario completo con «times stated» por pieza.** Útil para el eco, pero largo. Con la sonda dando `repeated`, hacerlo a mano en todas las piezas fue en parte redundante.
- **`anti-generic-maya.md`** con el lenguaje visual cerrado. La skill dice leerla solo si se abre; las notas pedían leer todo y fue lectura sin uso.
- **`forms-and-data.md`.** Las partes 1 y 2 (formularios, incorporación) no aplicaban a este tablero. Solo la parte 3 servía.
- **`cognitive-science.md`.** Me habría servido igual en una frase por regla, sin citas. Una cita es imposible de verificar: «LLM Visual Plausibility Fallacy (2024–2026 Text-to-UI empirical studies)».
- **Reglas de un caso puntual:** «iOS zooms inputs under 16px», «help chat», «recorded meeting reads as a media/decision item (play/duration)» y «67 pending» parecen salidas de un caso concreto más que de un principio.

## 9. Qué cambiaría

1. **SKILL, paso 2, «What must win».** Donde dice «the one thing that wins when not everything fits», agregar: «Before proposing it, measure on the captures whether it can win at the agreed sizes; if a line of the brief is geometrically impossible (e.g. "X and Y in the first screen"), say so with the pixel numbers».
2. **SKILL, paso 1, Render.** Donde dice «in the states that stress it: empty, overloaded, long text», agregar: «When the product cannot produce them (live data, no fixtures), list them once as not seen and do not block; a temporary prop or query param in the real component is the cheapest way to see one».
3. **SKILL, paso 3.** Agregar: «When you have the code, a temporary switch in the real product (for example a query param) is the preferred way to show structure and form options; remove it before the build commit».
4. **SKILL, paso 2.** Agregar: «If the host or the user's rules prescribe a format for questions or agreements, write the brief in that format instead of adding a second one».
5. **`llm-traps.md`, `cog/echo`.** Agregar una excepción: «A fact the design system deliberately states twice (a data headline built from a figure; a status word the Signal floor requires next to its color) is not an echo. Echo is the same fact as a separate block».
6. **Suelos, legibilidad.** Agregar: «If the product enforces WCAG 2 ratios instead of APCA, report the APCA gap once per token pair as a product-wide finding».
7. **Sonda:**
   - agrupar `low-contrast` por (color del texto, fondo, tamaño), por ejemplo «170 textos · 3 pares»;
   - saltar el contenido de `<details>` cerrados y de `[hidden]`;
   - tener en cuenta las zonas de toque ampliadas con `::before`/`::after`, o marcarlas como «posiblemente ampliada»;
   - leer `oklch()` y `color()`, o avisar que no los entiende;
   - renombrar `blocking` como «bajo el suelo»;
   - agregar una medida de superficies llamativas en la primera pantalla: cuántas superficies con color o trama ocupan más de cierta área. Aquí la competencia de atención venía de superficies, no de botones.
8. **`audit.mjs`.** Agregar `--storage-state <archivo>` o `--cookie`, para usarlo detrás de un login sin reescribir el runner.
9. **`anti-generic-maya.md`.** Marcar los hex y los anchos fijos como «ejemplo», o sacarlos.

## 10. Qué funcionó y no tocaría

- **El modelo de cinco capas y «fix at the deepest layer».** Me llevó a ordenar la estructura (qué se dice una vez, qué va al frente, qué se pliega) en vez de recolorear, y respetó la identidad que Franco ama.
- **Mirar antes de preguntar, con capturas reales.** Franco contestó todo en un mensaje corto y concreto.
- **«Five at most», en palabras de todos los días, y el brief redactado para que «sí» lo acepte.** La respuesta fue «1 sí, 2 casi, 3 sí, 4 sí».
- **«A closed layer is shown by the product itself».** Las opciones con piezas y datos reales.
- **«Identity below a floor is the owner's call».** El gris quedó para otro cambio sin discusión.
- **`repeatedFigures` en la sonda.** La medida más útil de todas («198 ×6»). Coincidió con una regla que ya estaba en la spec del producto (POR-H103: «el mismo hecho no sale dos veces»).
- **«The brief is live».** El mensaje de Franco sobre las rayas diagonales entró sin rehacer nada.
