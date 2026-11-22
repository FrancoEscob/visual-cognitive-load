# Screen Contract — DashboardM · «Negocio» (Nivel 0 ejecutivo)

Branch A · Gear 0 (objetivo, datos y jerarquía ya fijados por el brief). Este contrato se escribió antes del código y es la fuente de verdad del E2E (`e2e.mjs`): cada fila `C#` tiene un bloque de pruebas con el mismo identificador.

---

## 1. Objetivo en 1,5 s

Al abrir, Dirección lee **una frase** que dice si hoy hay que decidir algo y por qué (ritmo frente al plan + la línea roja más grave), y justo debajo la **cola de decisiones ordenada por gravedad** con una sola acción dominante.

## 2. MAYA (4 líneas)

```text
Dominio:      parte diario de dirección de un negocio high-ticket — el plan del mes como regla de 30 días,
              la línea roja de cada número, el libro de caja (de facturación a resultado) y las colas que
              el equipo comercial deja abiertas (citas sin marcar, cobros sin cargar).
Mundo color:  papel cálido #F4F2EC y grafito #0F1013, cada uno en 3 planos escalonados; tinta casi negra /
              marfil #F0EFEA; un único rojo reservado a «línea roja», ámbar para atención, verde apagado
              para «en objetivo». Sin degradados, sin rayados.
Firma:        «la regla»: cada número se lee sobre una regla con su marca de meta y su línea roja, y el mes
              entero es una regla de 30 días con la marca «hoy tocaría»; más la gramática de honestidad del
              dato (sólido = real · «Parcial» con cobertura · contorno punteado + «—» = sin dato · «0» = cero real).
Rechazo:      (1) fila de 4 tarjetas KPI con sparkline arriba → veredicto en una frase + cola de decisiones;
              (2) alertas con superficie rayada y badges apilados → filas de decisión con borde completo,
                  etiqueta de gravedad con texto + forma y una sola acción por fila;
              (3) «€0» o barra vacía cuando falta una carga → «—» con contorno punteado y motivo a un toque.
              (+ sidebar + rejilla de tarjetas clonadas → parte editorial en una columna con bandas de forma propia.)
```

Litmus: sin el nombre de marca, la regla de 30 días con «hoy tocaría», las líneas rojas y la cascada de caja siguen diciendo «panel de dirección de un negocio que vende contra un plan mensual».

---

## 3. Mapa de divulgación progresiva (3 capas)

| Capa | Qué vive aquí | Presupuesto |
|---|---|---|
| **Above-fold** (decidir / orientarse) | Cabecera (selector de periodo + tema, cromo) · **Veredicto** (foco) · **Cola de decisiones** (4 visibles + aviso menor plegado) · **Ritmo del mes** (regla) · **Frente al plan** (tira de 16 controles) | 4 bloques pares · 1 CTA primario |
| **Below-fold** (profundidad al hacer scroll) | Las 9 cifras (Dinero / Anuncios / Actividad) · Embudos Perfil vs VSL · Evolución diaria · Agendas por procedencia · Dinero (cascada + pendiente de cobro) | 1 foco por banda, forma distinta por banda |
| **On-demand** (clic con olor claro) | Detalle de desvío (+ silenciar 7/30 d) · Todos los desvíos (activos / silenciados / sin evaluar) · Cola de citas sin marcar · Cola de cobros sin cargar · Tabla de 16 controles (orden + filtro) · Tabla de embudos · «Quién creó la cita» · Explicación de «sin dato» · Aviso menor | Cajones `<dialog>` modales, Esc + foco de vuelta |

Recortado / redundante: subtítulos explicativos bajo cada título, kickers en mayúsculas, badges apilados por KPI, leyendas lejanas (sustituidas por rótulos directos).

---

## 4. Screen Contract Table

Formato de historia: *Actor → objetivo → beneficio*. «Resultado observable» es lo que comprueba el E2E con datos por defecto (1–18 nov 2026) salvo que se indique otro periodo.

| # | Historia | Capa | Forma visual | Entrada (< 1,5 s o *olor*) | Resultado observable (E2E) | Estados error / vacío / parcial |
|---|---|---|---|---|---|---|
| C1 | Dirección → saber si hoy pide acción → no leer 9 tarjetas para enterarse | Foco | Frase-titular serif (h1, mayor escala de la página) + línea de contexto (día, comparación, hora) | Arriba a la izquierda, tipografía mayor | `h1` contiene «€5.400» y «CPA de VSL»; su tamaño de letra es el máximo de la página; el `h1` entero cabe en el primer viewport a 390/1440/2560 | Oct: «Octubre cerró al 98,5 %…» sin decisiones; si se silencia la línea roja, la frase deja de citarla |
| C2 | Dirección → ver qué pide decisión, por gravedad → actuar primero en lo crítico | Above-fold | Lista ordenada de filas de decisión: etiqueta de gravedad (texto + forma), cifra, contexto, consecuencia y **una** acción; la crítica es un bloque con tinte rojo y borde completo | Primer bloque bajo el veredicto | Exactamente 4 filas visibles en orden: CPA de VSL → Citas pasadas sin marcar → Cobros sin cargar → Ticket medio en Perfil; «Tasa de asistencia VSL» oculta tras «1 aviso menor» (`aria-expanded` false→true la muestra); cada fila tiene 1 botón; 1 solo botón relleno (primario) en el primer viewport | Vacío (Oct): «Nada que decidir hoy» + acción «Ver los 3 números en atención» que abre la tabla filtrada |
| C3 | Dirección / paid media → entender por qué se rompió una línea → decidir con contexto | On-demand | Cajón lateral (pantalla completa a 390): cifra, hechos (meta, rojo, gasto, ventas, impacto), «Qué ha pasado», mini-serie con línea roja, siguiente paso, silenciar | Botón «Abrir detalle del desvío» de la fila | Diálogo abierto con «€742», «€11.870», «16», «~€3.550», «retargeting», «12 nov»; `Esc` lo cierra y el foco vuelve al botón que lo abrió | — |
| C4 | Dirección → apartar 7 o 30 días un desvío ya gestionado → que la cola muestre solo lo nuevo sin perderlo | On-demand → cola | Botones «Silenciar 7 días / 30 días» + aviso con «Deshacer» | Sección «Silenciar este desvío» del detalle | Tras «Silenciar 7 días»: la fila sale de la cola, aparece aviso «…hasta el 25 nov» con «Deshacer», el enlace pasa a «3 silenciados», en «Todos los desvíos» figura en Silenciados «hasta el 25 nov»; «Reactivar» la devuelve a la 1.ª posición. «Deshacer» revierte | — |
| C5 | Dirección → ver activos, silenciados y sin evaluar en un sitio | On-demand | Cajón con 3 grupos titulados con conteo | Botón «Todos los desvíos · 2 silenciados» en la cabecera de la cola | Grupos «Activos (5)», «Silenciados (2)» con «CPL Perfil» (hasta el 25 nov) y «Agendas de domingo» (hasta el 30 nov), cada uno con «Reactivar»; «Sin evaluar hoy (1)» con «ROAS sobre cobrado» y «faltan 7 ventas». Reactivar «CPL Perfil» lo añade a la cola sin pasar de 4 filas visibles (el resto en «N avisos más») | Activos (0) muestra «No hay desvíos activos» |
| C6 | Equipo / Dirección → marcar asistencia de citas pasadas → que la conversión real deje de estar distorsionada | On-demand | Cola de filas marcables (persona, fecha, embudo, closer) con 3 acciones: Asistió / No-show / Cerrada | Botón «Abrir cola de citas sin marcar» (fila 2), «23 citas sin marcar» en Agendas y en la cifra Agendas | Cabecera «23 citas · 14 en Perfil · 9 en VSL»; marcar una como «Asistió» → 22 en el cajón, en la fila de decisión, en la cifra Agendas y en la banda Agendas; «Deshacer» devuelve 23 | Vacío: «No quedan citas pasadas sin marcar.»; Oct: «0 citas sin marcar» como cero real (sin botón) |
| C7 | Administración → registrar un cobro → que Cobrado y la cobertura pasen de parcial a real | On-demand | Cola de ventas con formulario en línea (etiquetas visibles, ayuda fuera del campo, validación al salir del campo) | Botón «Abrir cola de cobros pendientes» (fila 3) y «Registrar cobros (7)» en Dinero | Cabecera «7 ventas · €24.500»; enviar importe vacío → error en línea con `aria-invalid=true` y el texto escrito se conserva; registrar €9.200 → Cobrado «€69.300», «faltan 6 ventas», fila de decisión «6 ventas · €15.300», pendiente de cobro «€15.300»; registrar las 7 → Cobrado sin «Parcial», «ROAS sobre cobrado» evaluado y salud «10 de 16» | Error en línea (vacío, no numérico, > pendiente); vacío: «Todos los cobros están cargados.» |
| C8 | Dirección → saber si vamos por delante o detrás del plan a hoy | Above-fold | **Regla del mes** (SVG): pista 0 → objetivo con 30 marcas de día, tramo conseguido, hueco hasta «hoy tocaría» y marca de hoy | Bloque derecho (debajo a 390) | Textos «€84.600», «€150.000», «56,4 %», «€90.000», «60,0 %», «−€5.400», «−3,6 pts» y estado «Atención» | Oct: «Mes cerrado» al «98,5 %»; 7 días: «€28.900 de €35.000» en «Línea roja» |
| C9 | Dirección → cuántos números van en objetivo sin leer 16 filas | Above-fold | Tira de 16 celdas (una por control), ordenada rojo → ámbar → sin juzgar (punteada) → en objetivo, + recuento | Bajo la regla | «9 de 16»; 16 celdas: 2 `roja`, 4 `atencion`, 1 `nd`, 9 `ok`; botón «Ver los 16 controles» | Sin juzgar dibujado con contorno punteado |
| C10 | Dirección → revisar cada control, filtrar y ordenar por estado | On-demand | Cajón con filtro segmentado (Todos / Línea roja / Atención / En objetivo) + tabla ordenable (Número · Grupo · Real · Meta · Rojo si · Estado) | «Ver los 16 controles» | 16 filas; «Línea roja» → 2 (CPA, CPA de VSL); «Atención» → 4; «En objetivo» → 9; clic en «Número» cambia `aria-sort` y el orden | Oct + «Línea roja» → «Ningún número en línea roja en este periodo.» |
| C11 | Dirección → leer las 9 cifras agrupadas por pregunta | Below-fold | 3 paneles (Dinero / Anuncios / Actividad); cada cifra = valor tabular + variación + mini-regla (meta y línea roja) + estado con texto | Primera banda tras el scroll | Valores €84.600, €60.100, €34.820, €22.480, 3,76×, €624, 36, €2.350, 148; «$24.278»; «+6,2 %», «+14,1 %», «+21,0 %», «+2», «+4,4 %», «−5,1 %»; estados CPA «Línea roja», ROAS «Atención», Facturación «Atención», Ticket «En objetivo» | Parcial y sin dato según C12 |
| C12 | Cualquiera → no confundir sin dato, parcial y cero | Transversal | Gramática: «—» + contorno punteado + botón «Sin dato» con motivo; etiqueta «Parcial» con cobertura; «0» explícito | Donde aparezca | Cobrado «Parcial · faltan 7 ventas» + «71,0 %»; Resultado «Parcial · falta Tech» + «41,2 %»; Tech en cascada «—» + «Sin cargar», nunca «€0»; el botón muestra el motivo; ninguna cifra «€0» en nov; en 7 días «Sin embudo» muestra «€0» y «0» como cero real; ROAS sobre cobrado «Sin evaluar hoy» | — |
| C13 | Paid media → ver qué embudo rinde → mover presupuesto | Below-fold | Barra de reparto + comparación en mariposa por métrica (Perfil ← → VSL) + conmutador Resumen / Tabla | Banda «Embudos» | Reparto «60,4 %» / «35,3 %» / «4,3 %»; CPA de VSL «€742» con «Línea roja»; IG «+1.420», «980», «440»; «Tabla» muestra tabla con columnas Perfil, VSL, Sin embudo y ≥ 8 filas; nota «suman 38» | 7 días: error de Instagram (C18) |
| C14 | Dirección → ver la tendencia y su causa | Below-fold | Gráfico de líneas SVG: actual sólida + comparación punteada, base 0 común, 2 eventos anotados, conmutador de serie, lectura por día (cursor / ← →) | Banda «Evolución diaria» | 4 botones de serie; por defecto Facturación con «€84.600» en el título; anotaciones «8 nov · Creativo VSL-04» y «12 nov · Subida ticket Perfil»; «Ventas» cambia `aria-pressed` y el título muestra «36»; las series diarias suman 84.600 / 22.480 / 36 / 148; el eje Y empieza en 0 | — |
| C15 | Comercial → ver de dónde vienen las agendas | Below-fold | Barras horizontales en escala común con rótulos directos; «Sin rastro» con contorno punteado; desplegable «Quién creó la cita» | Banda «Agendas por procedencia» | 5 barras 52 / 44 / 26 / 18 / 8 que suman 148; el desplegable muestra 94 / 46 / 8; «23 citas sin marcar» abre la cola | Oct: 0 citas sin marcar como texto |
| C16 | Dirección → entender de facturación a resultado y lo que falta cobrar | Below-fold | Cascada horizontal tipo libro de caja (barras flotantes) + barra de antigüedad + 3 clientes | Banda «Dinero» | 6 pasos: Facturación €84.600, Ads −€22.480, Payroll −€24.100, Puntuales −€3.200, Tech «—», Resultado €34.820 parcial; pendiente €24.500 con 0–30 d €16.200, 30–60 d €5.800, +60 d €2.500; clientes Estudio Nexo €9.200, Marcos R. €6.800, Agencia Veloz €4.500 | Oct: Tech −€4.100 y resultado completo; 30–60 d «€0» cero real |
| C17 | Dirección → cambiar de periodo y que todo se recalcule | Cabecera | Control segmentado (`aria-pressed`) + estado de carga (`aria-busy`) | Cabecera fija en escritorio | Oct → h1 con «98,5 %», Facturación €142.800, Cobrado €139.200 sin «Parcial», Resultado €68.400, «13 de 16», cola vacía, 0 citas; 7 días → €28.900, Cobrado €19.400 «faltan 4 ventas», ROAS 3,00× y CPA €803 en «Línea roja», 12 ventas, 51 agendas, 11 citas, fila crítica CPA de VSL €860; `aria-busy` pasa a true durante el cambio; el hash recuerda el periodo | Carga: contenido atenuado + barra de progreso < 400 ms |
| C18 | Paid media → saber cuándo un dato no se pudo leer y reintentar | Below-fold | Error en línea junto al dato + «Reintentar» | Seguidores IG en 7 días | En 7 días: «No se pudo leer Instagram» + botón «Reintentar» → estado de carga → «+410» | Error y carga en línea, nunca un «0» |
| C19 | Cualquiera → leer cómodo de día y de noche | Cabecera | Conmutador de tema (claro «Papel» / oscuro «Grafito») | Botón de la cabecera | `data-theme` pasa a `dark` y persiste al recargar; la sonda cognitiva en oscuro da 0 bloqueantes y 0 should-fix a 390/1440/2560 | — |
| C20 | Cualquiera → usarlo en móvil, portátil y monitor 2K sin roturas | Transversal | Marco 1240 px (1520 px en 2K), una columna a 390 | — | 0 px de overflow horizontal a 390/1440/2560 (también con cada cajón abierto); 0 errores de consola; marco ≤ 1560 px a 2560; todos los objetivos táctiles ≥ 44×44 a 390 (también dentro de cajones); veredicto y 1.ª fila de decisión en el primer viewport; texto de cuerpo ≥ 14 px | — |
| C21 | Usuario de teclado → llegar a todo y saber dónde está | Transversal | Anillo `:focus-visible` visible, diálogos nativos | Tab | Tab alcanza el selector de periodo; el foco visible tiene contorno > 0; todos los cajones se cierran con `Esc` y devuelven el foco al disparador | — |

---

## 5. Reglas heredadas de `DESIGN.md` (v3 «Grafito»): conservadas vs. anuladas

Basado en el resumen del brief (no se leyó `DashboardM/DESIGN.md`, por la regla de aislamiento).

| Regla heredada | Decisión | Por qué |
|---|---|---|
| Identidad editorial de publicación económica (papel, negro cálido, serif en titulares) | **Conservada** | Es la identidad que distingue a DashboardM y da el carácter MAYA sin tocar la ergonomía. El serif vive solo en veredicto y títulos de banda. |
| Un solo rojo semántico | **Conservada y endurecida** | El rojo se reserva a «línea roja» (y errores). Atención = ámbar, a favor / en objetivo = verde apagado; siempre con texto + forma, nunca solo color. |
| Variantes «Grafito» (oscuro) y «Papel» (claro) | **Conservada** | Ambas legibles: oscuro en 3 planos escalonados con bordes dL ≥ 12 y tinta marfil, nunca #FFF sobre #000. |
| Modo oscuro por defecto | **Anulada** | Ventaja de polaridad positiva para leer cifras densas (Piepenbrock). Ahora sigue la preferencia del sistema y recuerda la elección del usuario. |
| Microtexto `text-stamp` 10 px y `text-meta` 11 px | **Anulada** | Límite duro: texto legible ≥ 12 px. Rótulos 12–13 px peso 500 con Lc ≥ 60; cuerpo 15 px (16 px en 2K). |
| Superficies rayadas `.superficie-estado` para alertas | **Anulada** | El rayado añade congestión de rasgos (Rosenholtz) y baja el contraste del texto encima. Sustituido por tinte plano + borde completo + etiqueta de gravedad. |
| Bordes tenues en oscuro | **Anulada** | Bordes de 6–8 % de blanco son invisibles (< Lc 15). Ahora bordes con dL ≥ 12 y superficies con salto de luminosidad. |
| Tarjetas KPI con varias capas y badges | **Anulada** | Carditis y competencia de saliencia. Cada cifra = valor + 1 línea de variación + mini-regla + 1 estado; agrupadas por proximidad dentro de un panel por pregunta. |
| Varias secciones largas apiladas al mismo nivel | **Anulada** | Presupuesto de memoria de trabajo (4 ± 1). Tres capas: decidir arriba, profundidad abajo con forma propia por banda, colas y tablas bajo demanda. |
| Numerales condensados | **Anulada parcialmente** | Se mantienen `tabular-nums` y formato europeo (`€84.600`, `56,4 %`), pero en ancho normal: los condensados pierden legibilidad a 12–15 px. |
| Formato europeo, huso Europe/Madrid, EUR | **Conservada** | Requisito de dominio. Separador de miles siempre (también en 4 cifras: `€2.350`). |
