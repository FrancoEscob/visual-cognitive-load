# Crítica de la skill `visual-cognitive-load` (caso «mínimo»)

Pedido: subir el contraste de la línea «a hoy tocaría … · faltan …» bajo la barra del objetivo, en Negocio.
Resultado: primero `--muted` → `--ink`. El dueño dijo que competía con el 94 %, así que quedó en `--ink-soft`, con la excepción del mínimo en oscuro aceptada por él. Fueron dos vueltas, y la segunda se podía haber evitado.

---

## 1. Qué seguí y qué salteé

**Seguí:**
- El atajo de «How to use this guide»: *"«Raise this label's contrast» names the piece, the layer and the change: look at that piece, change it, check it."* El pedido era casi esa frase, así que fui directo a mirar, cambiar y comprobar.
- **Look (en parte):** leí el código del componente y los tokens, e hice capturas reales a 390 y 1440 px, en claro y en oscuro.
- **Floors:** medí con APCA y elegí el color con *"Your own changes always meet them"*. Cuando el dueño prefirió quedar por debajo, hice lo que dice la skill: *"record the exception when they keep it"*. Quedó anotada en el código y en el commit.
- **Verify (en parte):** volví a capturar los mismos tamaños y temas y comparé antes y después.

**Salteé:**
- **Leer las referencias y los scripts antes de empezar.** Las notas de entorno pedían leer la skill «entera … con sus carpetas». Solo leí `SKILL.md`. La propia skill manda a `cognitive-science.md` *"for … edge cases (dark mode …)"*, y este caso era justo de modo oscuro. Lo leí recién para esta crítica. Fue un error mío.
- **La sonda.** `audit.mjs` no sirve detrás de un login (ver §4). No inyecté `cognitive-probe.js` con Playwright: calculé el APCA a mano con un script propio sobre los tokens. Llegué a los mismos números, pero no usé la herramienta de la skill.
- **El 2560 px.** La skill pone `390, 1440, 2560` por defecto; hice solo dos anchos.
- **Inventario y hallazgos escritos, con su ID de trampa.** Ni el uno ni lo otro. Para un cambio de color parecía desproporcionado, y la skill lo permite: *"a change that is cheap to see and undo needs little process"*.
- **Ask y Propose.** La skill dice que, cuando el pedido fija las cuatro líneas del brief, se va directo al trabajo. Lo tomé al pie de la letra (ver §2, es el punto débil).
- **El squint de Verify** (*"What must win: it wins a squint of the first screenful"*). No lo hice. Si lo hubiera hecho, quizás habría visto que `--ink` le competía al 94 %.

## 2. Dónde dudé o había dos lecturas

- **¿El pedido fijaba las cuatro líneas del brief?** Fijaba *Where* (la línea), *Free* (solo pulido) y *Deliverable* (el cambio hecho). **No fijaba *What must win*.** Al subir el contraste de algo secundario, la jerarquía entra en juego, y el atajo de «Raise this label's contrast» invita a no preguntárselo. Fue justo lo que corrigió el dueño.
- **¿«Un escalón» o «cumplir el mínimo»?** La trampa `cog/low-contrast` dice *"Raise the text token one luminance step."* La sección Floors dice *"Your own changes always meet them."* En oscuro, un escalón (`ink-soft`, Lc 65) no llega a 75. Para cumplir había que saltar dos escalones, hasta `ink`, que es el color del texto principal. Elegí el mínimo, porque la lista de prioridades pone los floors por encima del sistema de diseño. El dueño quería el escalón.
- **¿Cuenta un mínimo heredado o uno nuevo?** *"An identity that already sits below one is the owner's call … change it only when they open it."* `--muted` a 12 px ya estaba por debajo en todo el producto, porque es identidad del sistema. Pero acá el dueño había abierto justo este elemento. Entendí que en esta línea mi cambio tenía que cumplir, y en el resto del producto no, aunque la frase deja lugar a las dos lecturas.
- **¿Es «body copy» o «label»?** El mínimo es *"Lc 75 for body copy and for any text under 14px, 60 for larger labels"*. Para esta línea de 12 px no había duda: le toca 75. Sí la hay para el subtítulo del encabezado (14 px, una frase): ¿es cuerpo, con 75, o rótulo, con 60? La skill no lo define, y la sonda lo decide con una heurística propia: `txt.length < 40`.
- **¿Contra qué fondo se mide?** En oscuro, el `body` devolvía `rgb(11,9,8)`, que es `--canvas` en oscuro y no `--stage`. Lo confirmé leyendo `globals.css`. La skill no dice que haya que medir contra el fondo real del elemento y no contra el token que uno supone. La sonda sí lo hace (`effectiveBg`).

## 3. Contradicciones

**Dentro de la skill:**
- `llm-traps.md` (`cog/low-contrast`): *"Raise the text token one luminance step"* choca con `SKILL.md` Floors: *"Your own changes always meet them"* (ver §2).
- `cognitive-science.md` §4 dice *"`Lc 30`: … subtle helper captions (never essential copy)"*. Eso sugiere que una leyenda auxiliar puede ir mucho más baja que el 75 de Floors para *"any text under 14px"*. ¿Esta línea es una «helper caption» o un texto esencial? La skill no lo resuelve.
- `anti-generic-maya.md` §2 dice *"Labels & metadata … `12–13px` at `Lc 75`: small text is quieted by size and weight"*. Es decir: en letra chica la jerarquía se hace con tamaño y peso, no con luminancia. En oscuro, con esta paleta, eso deja una sola opción que cumple, `ink`. El dueño rechazó justamente esa opción porque perdía la diferencia de luminancia. La teoría de la referencia y la preferencia real chocan, y la skill no ofrece la salida intermedia: subir a 14 px y bajar a Lc 60.
- **Orden de lectura:** `SKILL.md` remite a `anti-generic-maya.md` solo *"when the brief opens visual language"*. Pero la tabla de niveles de jerarquía (§2 de esa referencia) es justo lo que hace falta para un cambio de pulido que toca la jerarquía. Está en la referencia equivocada para este caso.

**Skill frente al repo:**
- **WCAG 2 contra APCA.** `lib/design-tokens.js` valida los pares con WCAG 2: `muted` con un mínimo de 4,5 (*"Etiquetas y ejes (AA)"*) e `ink-soft` con 7 (*"Texto secundario (AAA)"*). Según el repo, `muted` a 12 px era correcto. Según la skill (APCA 75 por debajo de 14 px), `muted` falla en los dos temas e `ink-soft` falla en oscuro. Prioridad de la skill: *"2. The floors … 3. The product's existing design system."* Esa regla me empujó a `ink`, contra el rol que el sistema le da a cada token y contra lo que el dueño quería.
- **El repo usa `muted` en piezas que la skill marcaría.** El kicker del `PageHeader` está en `text-caption text-muted` (12 px) y el subtítulo en `text-body text-muted` (14 px). Con APCA fallan los dos, en claro y en oscuro. La trampa dice *"When the token is global, report it as one finding for the whole product."* No lo reporté. Debería haber sido un comentario en mi primera respuesta.
- **Proceso.** `AGENTS.md` pide `pnpm check:all` antes de integrar. La skill solo pide *"the product builds and renders"*. No hay conflicto real: corrí `check:design` y dije que `check:all` quedaba pendiente.

## 4. Herramientas y entorno

- **`audit.mjs` no sirve detrás de un login.** Abre Chrome con un perfil temporal nuevo (`--user-data-dir=${userDataDir}`) y no acepta cookies, `storageState` ni encabezados. Negocio exige sesión, así que no podía usarlo tal cual. La alternativa que da la skill (*"inject … into your own signed-in browser session"*) no explica cómo hacerlo con Playwright, que es lo que había.
- **`cognitive-probe.js` solo entiende colores `rgb()`/`rgba()`** (`parseRgba`). Si `getComputedStyle` devuelve `oklch(…)`, `color(…)` o `oklab(…)`, por ejemplo con `color-mix` o tokens en OKLCH, pasa esto:
  - el color del texto da `null` y el elemento se saltea sin avisar;
  - una capa de fondo con ese formato se ignora y el fondo efectivo puede terminar siendo blanco (`acc = {255,255,255}`).

  En este repo no pega, porque los tokens salen en hex y `rgb(… / a)`, pero es frágil en cualquier producto con OKLCH.
- **La sonda ignora `background-image`.** No ve rayados ni degradados. Acá daba igual, porque la línea está fuera de la barra rayada.
- **Login:** salió bien gracias a la memoria «panel local en Windows», que avisa que falta `SESSION_SECRET` en los `.env` y cómo pasarlo solo al proceso. Sin esa nota habría perdido un buen rato con un 503.
- **`worktree-setup.sh` en Windows** copió los `.env*` y `.dev.vars*` en vez de enlazarlos (`ln -s` sin modo desarrollador). Funcionó, pero quedaron copias de secretos en el worktree (ignoradas por git).
- **Error mío:** el primer selector de la captura (`[aria-hidden] span`) agarró el texto de adentro del `Avance` en vez de la leyenda. Me costó una vuelta de capturas.
- **Fricciones chicas:** Playwright necesita que el script viva dentro del repo para resolver `@playwright/test`, así que hay que crearlo y borrarlo. `Get-Process` en PowerShell devuelve exit 1 cuando el proceso ya no existe.

## 5. Qué me frenó

- No tener un nivel de jerarquía documentado para «texto secundario chico en oscuro». Con los tokens del repo y el mínimo de la skill, no hay ningún gris que sea secundario y a la vez cumpla 75 en oscuro a 12 px. Esa decisión era del dueño desde el principio, y la skill no me avisó que tenía que preguntársela.
- Que la sonda no sirva con login y que en este caso no aportara nada sobre un cálculo directo de APCA. Terminé escribiendo el mío.
- No haber leído las referencias. La pista de `anti-generic-maya.md` sobre los niveles de jerarquía habría hecho visible el dilema antes de construir.

## 6. Qué cambiaría (frases concretas)

1. **En «How to use this guide»**, después de la frase de «Raise this label's contrast»:
   > Añadir: *"Before changing a text's luminance, name its rank (primary, supporting, label, whisper). If the floor for its size can only be met with the colour of a higher rank, say so to the owner with both options (keep the rank below the floor, or change size) before building."*
2. **En `llm-traps.md`, `cog/low-contrast`, columna Fix:**
   > *"Raise the text token one luminance step."* → *"Raise the text token one luminance step. If that step still misses the floor, do not jump past the next rank: offer one step up plus a size increase (to `14px`, floor `Lc 60`), or one step up as an owner exception."*
3. **En Floors, aclarar el alcance:**
   > *"Your own changes always meet them."* → *"Your own changes always meet them, unless the owner keeps one below it by name; then record the exception where the change lives."* (Hoy esa parte está en otra frase y se lee como si contradijera la primera.)
4. **Definir «body copy» frente a «label»** con una regla verificable, la misma que use la sonda. Por ejemplo: *"body copy = a sentence or more of running text; labels = names, captions and figures"*. Y que la sonda use esa regla y no `txt.length < 40`.
5. **En `cognitive-science.md` §4**, quitar o matizar *"`Lc 30`: … subtle helper captions"*. Contradice el mínimo de 75 para texto de menos de 14 px. Si se mantiene, decir: *"only for text the person never needs to read to decide"*.
6. **Mover la tabla de niveles de jerarquía** de `anti-generic-maya.md` §2 a `SKILL.md` (o a una referencia de pulido) y remitir a ella *"whenever a change touches luminance, size or weight of text"*, no solo cuando se abre visual language.
7. **En `audit.mjs`, aceptar sesión:** `--storage-state <file.json>` (formato de Playwright) o `--cookie name=value`, cargado con `Network.setCookies` antes de navegar. Y en `SKILL.md`, un ejemplo de inyección con Playwright: `await page.addScriptTag({ path: probe }); await page.evaluate(() => window.__cognitiveProbe())`.
8. **En `cognitive-probe.js`:** parsear `oklch()`, `oklab()` y `color(srgb …)`, o convertirlos pintando el color en un canvas de 1×1 y leyendo el píxel. Cuando un color no se pueda leer, emitir un aviso en vez de saltear el elemento o caer al blanco.
9. **Contraste del producto frente al de la skill:** añadir en Priority: *"When the product validates contrast with another model (e.g. WCAG 2 ratios per token role), report the gap once as a product-level finding; within a single requested change, the floor applies to the piece, the token roles to everything else."*

## 7. Qué funcionó y no tocaría

- **El atajo de «How to use this guide»** para pedidos concretos y baratos de deshacer. Evitó una ronda de preguntas y un inventario que este pedido no necesitaba. Solo le falta el aviso de jerarquía del punto 6.1.
- **Los mínimos numéricos y explícitos** (Lc 75 / 60 / 45 según tamaño). Me dieron un criterio medible para elegir y para explicarle al dueño por qué `ink-soft` no alcanzaba en oscuro. Gracias a eso, la excepción quedó como una decisión informada suya.
- **La regla de excepciones** (*"record the exception when they keep it"*). Encajó exactamente con lo que pasó.
- ***"The brief is live … return to the earliest step that line feeds."*** Describe bien la segunda vuelta: la corrección del dueño tocó *What must win*.
- **Verify con las mismas capturas antes y después**, en los mismos tamaños y temas. Simple y convincente para el dueño.
- **La sonda como «bubble level»**, que informa hechos y no impone. Su cálculo APCA coincide con el mío y su `effectiveBg` resuelve bien el fondo real cuando los colores son `rgb()`.
