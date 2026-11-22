# Screen Contract — DashboardM · «Negocio» (Nivel 0 ejecutivo)

Branch A · Gear 0 (autónomo). Verificado fila por fila por `e2e.mjs` (cada fila `C##` es un bloque de aserciones con el mismo id).

## 1. Decisión en 1,5 s

Al aterrizar, dirección lee **una frase** (el titular) que responde «¿vamos bien y hay algo roto?», y debajo **un solo bloque focal** con la decisión más grave y **un único botón primario**. Todo lo demás es más silencioso.

## 2. Mapa de divulgación progresiva (3 capas)

| Capa | Qué vive ahí | Presupuesto |
|---|---|---|
| **1 · Sobre el pliegue** (decidir / orientarse) | Titular-veredicto · «Para decidir hoy» (1 decisión focal + hasta 4 filas compactas) · «Ritmo» (regla del mes) · «Salud frente al plan» (tira de 16) | ≤ 5 bloques, 1 CTA primario |
| **2 · Bajo el pliegue** (profundidad al hacer scroll) | Las 9 cifras en 3 preguntas (Dinero / Anuncios / Actividad) · Embudos Perfil frente a VSL · Evolución diaria · Agendas por procedencia · Cascada Facturación → Resultado · Pendiente de cobro | Cada banda con una forma propia |
| **3 · Bajo demanda** (panel lateral, `Esc` cierra) | Detalle de un desvío + silenciar/reactivar · Lista completa de desvíos (activos, silenciados, sin evaluar) · Cola de citas sin marcar · Cola de cobros sin cargar · Los 16 controles (filtro + orden) · «Quién creó la cita» · «¿Por qué no hay dato?» | Cada disparador lleva número o nombre de lo que abre |

Cortado por redundante: tarjetas KPI con capas/badges, sellos de 10–11 px, superficies rayadas, subtítulos que repiten el título, leyendas lejanas de gráficos.

## 3. MAYA (4 líneas)

- **Domain:** el parte diario de dirección — un mes de 30 días con «hoy» marcado, metas y líneas rojas, dos embudos (Perfil / VSL), caja cobrada frente a facturada, colas que alguien tiene que vaciar.
- **Color world:** papel cálido y tinta grafito (publicación económica), numerales condensados, un rojo reservado a líneas rojas rotas; ámbar y verde solo como texto + icono; «Grafito» oscuro como variante de planos escalonados.
- **Signature:** **la regla** — una misma escala graduada que sitúa el dato real frente a donde tocaría estar: regla del mes (día 18 de 30), regla de umbral (meta | umbral | línea roja) en la decisión focal y en el detalle, tira de 16 controles, tramos de antigüedad del pendiente de cobro.
- **Rejecting 3 defaults:** rejilla de 9 tarjetas KPI idénticas → **libro de 3 preguntas** con valores alineados a la derecha · pila de banners de alerta rayados → **una lista priorizada con un único foco** · barra lateral + secciones largas al mismo nivel → **parte de una columna** con titular-veredicto y paneles bajo demanda.

## 4. Screen Contract Table

Periodo por defecto `1–18 nov 2026`. «Sobre el pliegue» = visible sin scroll a 1440×900.

| # | Feature / User Story (Actor → Goal → Benefit) | Layer | Visual Form | Entry (`<1.5s` o *scent*) | Observable Outcome (E2E check) |
|---|---|---|---|---|---|
| C01 | Dirección → saber en una frase si vamos bien → decidir si sigue leyendo | Focal | Titular serif (h1) + línea de contexto | <1,5 s, primer elemento | h1 contiene `€5.400`, «por detrás del plan» y «1 línea roja rota»; contexto `1–18 nov 2026 · día 18 de 30`; h1 dentro del primer viewport a 1440 y 390; `lang="es"` |
| C02 | Dirección → ver la decisión más grave con su evidencia → actuar sin buscar | Focal | Bloque tonal con borde completo, numeral grande, regla de umbral, 1 CTA | <1,5 s | Bloque focal: «CPA de VSL», `€742`, `+38 %`, `≤ €520`, `> €650`, `€11.870`, `16 ventas`, `€3.550`; marcador de la regla en zona «Línea roja»; exactamente **1** botón primario sobre el pliegue: «Abrir detalle del desvío» |
| C03 | Dirección → ver el resto de decisiones por prioridad → vaciar colas | Above-fold | Filas-botón compactas (estado · título · cifra · acción) | Fila con número + verbo («Abrir cola…») | Orden: Citas pasadas sin marcar `23 citas` (`14 en Perfil · 9 en VSL`) → Cobros sin cargar `7 ventas` (`€24.500`) → Ticket medio en Perfil `€3.650` `+19 %` (A favor); ≤ 5 decisiones visibles; «Tasa de asistencia VSL» NO está en la lista principal |
| C04 | Dirección → saber que hay más sin verlo todo → no sentirse inundada | Above-fold | Línea de resumen + botón de texto | «Ver todos los desvíos» con recuento | Texto `1 desvío menor · 2 silenciados · 1 sin evaluar`; botón «Ver todos los desvíos» |
| C05 | Dirección → comparar ritmo real con el esperado a hoy → saber cuánto falta | Above-fold | **Regla del mes**: barra a escala del objetivo con marca «hoy» | <1,5 s | `€84.600`, `€150.000`, `56,4 %`, `60,0 %`, `€90.000`, `−€5.400`, `−3,6 pts`, estado «Atención»; relleno al 56,4 % y marca al 60 % de la regla; 30 divisiones |
| C06 | Dirección → ver la salud frente a metas de un vistazo → abrir el detalle solo si hace falta | Above-fold | Tira de 16 celdas + recuento | Botón «Ver los 16 controles» | «9 de 16»; 16 celdas = 2 línea roja + 4 atención + 1 sin juzgar + 9 en objetivo; texto `2 en línea roja · 4 en umbral · 1 sin juzgar` |
| C07 | Dirección → leer las 9 cifras por pregunta → no descifrar una rejilla | Below-fold | Libro de 3 columnas (Dinero / Anuncios / Actividad), valor a la derecha | Scroll; título «Las 9 cifras del periodo» | 3 grupos × 3 cifras con valores exactos: `€84.600` `+6,2 %` meta `€90.000` · `€60.100` · `€34.820` · `€22.480` `$24.278` `+14,1 %` · `3,76×` `≥ 4,2×` · `€624` `+21,0 %` `≤ €540` Línea roja · `36` `+2` meta `38` · `€2.350` `+4,4 %` En objetivo · `148` `−5,1 %`; valores con `tabular-nums` |
| C08 | Dirección → distinguir sin dato / parcial / cero real → no decidir sobre un número falso | Below-fold + On-demand | Etiqueta «Parcial» con motivo, `—` punteado, `€0` real | «¿Por qué no hay dato?» | Cobrado: `Parcial · faltan 7 ventas`, `71,0 %`; Resultado: `Parcial · falta Tech`, `41,2 %`; fila Tech de la cascada muestra `—` y «Sin cargar» y **no** contiene `0`; el desplegable explica Tech; en Oct «Pendiente +60 d» muestra `€0` (cero real) y Tech `€4.100` |
| C09 | Paid media → comparar Perfil y VSL métrica a métrica → ver dónde se rompe | Below-fold | Barras pareadas por métrica (posición en escala común) | Scroll; título «Embudos» | Perfil: `€51.100` `60,4 %` `€10.610` `€36.890` `€530` `4,82×` `20` `86`; VSL: `€29.900` `35,3 %` `€11.870` `€15.630` `€742` (Línea roja) `2,52×` `16` `54`; Sin embudo `€3.600` · `2 ventas` · `8 agendas`; seguidores `+1.420` (`980`, `440`) |
| C10 | Paid media → pasar de resumen a tabla exacta → copiar cifras | Below-fold | Conmutador Resumen / Tabla | Botones con `aria-pressed` | «Tabla» muestra `<table>` con columnas Perfil · VSL · Sin embudo (celdas sin dato = `—`); «Resumen» vuelve a las barras |
| C11 | Dirección → ver la evolución diaria frente al periodo anterior → situar los cambios | Below-fold | Gráfico de líneas SVG, base 0, actual sólida y comparativa punteada, etiquetas directas, 2 eventos anotados | Conmutador de serie | SVG con línea actual, línea comparativa con `stroke-dasharray`, eje desde `0`, eventos `8 nov · Creativo VSL-04` y `12 nov · Subida ticket Perfil`; cambiar a Inversión / Ventas / Agendas cambia el trazado y el total (`€22.480`, `36`, `148`); texto SVG ≥ 12 px reales |
| C12 | Comercial → ver de dónde vienen las agendas → reforzar la fuente que rinde | Below-fold + On-demand | Barras horizontales ordenadas con etiqueta directa; «Sin rastro» punteada | «Quién creó la cita» · «23 citas sin marcar» | Total `148`; `52`, `44`, `26`, `18`, `8` en ese orden; ancho de barra proporcional (52 = 100 %); desplegable muestra `94`, `46`, `8`; el botón de citas abre la cola |
| C13 | Dirección → seguir el dinero de facturación a resultado y lo que falta cobrar → saber cuánto es real | Below-fold | Cascada horizontal + tramos de antigüedad a escala común + lista de clientes | Scroll; título «Dinero» | Cascada: `€84.600`, `−€22.480`, `−€24.100`, `−€3.200`, Tech `—`, «Resultado parcial» `€34.820`; Pendiente `€24.500`; tramos `€16.200`, `€5.800`, `€2.500`; clientes Estudio Nexo `€9.200`, Marcos R. `€6.800`, Agencia Veloz `€4.500` |
| C14 | Dirección → abrir el detalle de un desvío → entender la causa antes de decidir | On-demand | Panel lateral (`<dialog>` modal) | CTA primario del bloque focal | El panel se abre con título «CPA de VSL», explicación («2 anuncios nuevos de retargeting», «12 nov»), foco dentro del panel; `Esc` lo cierra y el foco vuelve al botón que lo abrió |
| C15 | Dirección → silenciar un desvío ya gestionado → limpiar su lista sin maquillar el dato | On-demand | Botones «Silenciar 7 días» / «Silenciar 30 días» | Dentro del detalle | Silenciar 7 d: «Silenciado hasta el 25 nov»; el foco pasa a «Citas pasadas sin marcar»; titular dice «silenciada»; resumen `3 silenciados`; CPA sigue en «Línea roja» en las 9 cifras; silenciar 30 d da «18 dic» |
| C16 | Dirección → reactivar un desvío silenciado → recuperar la alerta | On-demand | Lista completa: Activos / Silenciados / Sin evaluar hoy | «Ver todos los desvíos» | Lista: 5 activos, silenciados CPL Perfil (`25 nov`) y Agendas de domingo (`30 nov`), sin evaluar «ROAS sobre cobrado» con motivo «faltan 7 ventas»; tras silenciar, CPA de VSL aparece en Silenciados; «Reactivar» lo devuelve al foco y el resumen vuelve a `2 silenciados` |
| C17 | Comercial → marcar citas pasadas → que la conversión sea real | On-demand | Cola de filas marcables (Asistió / No-show / Cerrada) + filtro por embudo | Fila «Abrir cola de citas sin marcar» | 23 filas; filtro Perfil 14 / VSL 9; marcar «Asistió» → 22 en el panel, en la fila de decisiones, en la cifra Agendas y en la sección Agendas; «No-show» y «Cerrada» → 20; «Deshacer» restaura la última |
| C18 | Comercial → vaciar la cola → ver que no queda nada | On-demand (vacío) | Estado vacío con siguiente paso | Últimos 7 días, 11 citas | Marcar las 11 → estado vacío «Cola al día»; la fila de citas desaparece de «Para decidir hoy»; Agendas dice «Todas las citas están marcadas» |
| C19 | Administración → registrar un cobro → que Cobrado deje de ser parcial | On-demand | Cola + formulario en línea (etiquetas visibles, ayuda fuera del campo) | Fila «Abrir cola de cobros pendientes» | 7 ventas, `€24.500`; registrar Estudio Nexo (`9200` precargado) → Cobrado `€69.300`, `faltan 6 ventas`, `81,9 %`; decisión `6 ventas` `€15.300`; Pendiente `€15.300`; tramo 0–30 d `€7.000`; Estudio Nexo sale de la lista de clientes |
| C20 | Administración → equivocarse en el importe → corregir sin perder lo escrito | On-demand (error) | Error en línea bajo el campo (`aria-invalid` + `aria-describedby`) | Guardar con importe inválido | Importe vacío, `0` o mayor que el pendiente → mensaje junto al campo, valor conservado, cifras sin cambios; cobro parcial válido (`4000` de Marcos R.) → Cobrado sube `€4.000`, la venta sale de la cola y Marcos R. queda con `€2.800` pendientes |
| C21 | Administración → cargar todos los cobros → desbloquear el ROAS sobre cobrado | On-demand (parcial → completo) | Cambio de «Parcial» a «Completo» | Últimos 7 días, 4 ventas | Registrar las 4 → Cobrado `€28.900` sin «Parcial», cola vacía («Cobros al día»), la fila de cobros desaparece y «ROAS sobre cobrado» deja de estar «Sin juzgar» en los 16 controles |
| C22 | Dirección → revisar los 16 controles → saber cuáles fallan | On-demand | Tabla ordenable + filtro por estado | «Ver los 16 controles» | 16 filas, columnas Número · Grupo · Real · Meta · Rojo si · Estado; filtros: Línea roja 2, Atención 4, En objetivo 9, Todos 16; ordenar por Número (A→Z, `aria-sort`) y por Estado; en Oct el filtro Línea roja muestra vacío explicado |
| C23 | Dirección → mirar el mes cerrado → comparar con un periodo sano | Above + Below | Mismo layout, estado calmo | Selector de periodo «Oct 2026» | Titular «98,5 %» y «sin líneas rojas»; `€142.800` de `€145.000`; estado vacío «Nada que decidir»; Cobrado `€139.200` sin «Parcial»; Resultado `€68.400`; `€34.900`, `4,09×`, `€537`, `65`, `€2.197`, `264`; «13 de 16»; 0 celdas rojas; gráfico con 31 días |
| C24 | Paid media → mirar la última semana → reaccionar a varios rojos a la vez | Above + Below | Mismo layout con varias líneas rojas | Selector «Últimos 7 días» | Titular «3 líneas rojas»; foco «CPA de VSL» `€860`; filas CPA `€803` y ROAS `3,00×` como Línea roja; `11 citas`; `4 ventas`; cifras `€28.900`, `€19.400`, `€9.640`, `12`, `51`; sigue habiendo 1 solo botón primario y ≤ 5 decisiones |
| C25 | Cualquiera → cambiar de periodo sin recargar → comparar rápido | Above-fold | Control segmentado con `aria-pressed` | Cabecera | Los 3 periodos recalculan la pantalla sin navegación (marcador JS en `window` sobrevive); volver a Nov restaura `€84.600`; solo un botón de periodo con `aria-pressed="true"` |
| C26 | Cualquiera → usar tema claro u oscuro → leer bien en ambos | Above-fold | Botón de tema (Papel por defecto / Grafito) | Cabecera | Cambia `data-theme`; persiste tras recargar; en ambos temas la sonda cognitiva de la skill da 0 bloqueantes y 0 «should-fix» |
| C27 | Cualquiera → usar la pantalla en móvil, portátil y 2K → mismo contenido sin romperse | Todas | Una columna a 390; 2 columnas a 1440; marco limitado a 2560 | — | A 390 / 1440 / 2560: 0 px de desbordamiento horizontal (también con panel abierto); a 390 todo control visible ≥ 44×44; a 2560 marco ≤ 1560 px y cuerpo 16 px; ningún texto visible < 12 px |
| C28 | Usuario de teclado → operar todo sin ratón → misma capacidad | Todas | Controles nativos, anillo de foco visible | Tab / Enter / Esc | Tab llega a los botones de periodo; Enter sobre el CTA abre el panel; con el panel abierto el foco no sale de él; el elemento enfocado tiene contorno visible |
| C29 | Cualquiera → esperar una carga lenta → saber que está cargando | Estado: carga | Esqueleto con `aria-busy` | `?simular=lento` | Mientras carga: `aria-busy="true"` y esqueleto visible, sin cifras falsas; al terminar aparece `€84.600` |
| C30 | Cualquiera → sufrir un fallo de carga → recuperarse sin recargar | Estado: error | Error en línea con causa y «Reintentar» | `?simular=error` | Mensaje «No se pudieron cargar los datos», ninguna cifra inventada, botón «Reintentar»; al pulsarlo carga `€84.600` |
| C31 | Dirección → fiarse de la pantalla → cero ruido técnico | Todas | — | — | 0 errores de consola y 0 excepciones JS en toda la ejecución; sin «lorem»; sin texto `undefined` / `NaN` en ningún periodo |

### Estados cubiertos (resumen)

| Estado | Dónde | Fila |
|---|---|---|
| Vacío | Sin decisiones (Oct) · cola de citas vacía · cola de cobros vacía · filtro de controles sin filas | C23, C18, C21, C22 |
| Parcial | Cobrado y Resultado parciales · Tech sin cargar · ROAS sobre cobrado sin juzgar | C08, C16, C21 |
| Cero real | Pendiente +60 d en Oct (`€0`) | C08 |
| Error | Validación en línea del cobro · fallo de carga con reintento | C20, C30 |
| Carga | Esqueleto con `aria-busy` | C29 |
| Varios rojos | Últimos 7 días (3 líneas rojas) | C24 |

## 5. Reglas heredadas de `DESIGN.md`: qué se conserva y qué se rompe

| Regla heredada (v3 «Grafito») | Decisión | Por qué |
|---|---|---|
| Estética de publicación económica: papel, negro cálido, serif en titulares | **Conservada** | Es la identidad; el titular serif pasa a hacer trabajo real (es el veredicto). |
| Numerales condensados con `tabular-nums` | **Conservada** | Las cifras alinean en columna y se comparan por posición. |
| Un solo rojo semántico | **Conservada y endurecida** | Rojo solo para línea roja rota; nunca decorativo. Siempre con icono + texto. |
| Dos temas: «Grafito» y «Papel» | **Conservada, invertido el defecto** | Se abre en **Papel**: la polaridad positiva lee mejor los numerales pequeños y densos (Piepenbrock). Grafito queda a un clic y se recuerda. |
| Microtextos de 10 px (`text-stamp`) y 11 px (`text-meta`) | **Rota** | Mínimo 12 px; cuerpo 15–16 px. Texto ilegible es carga extraña pura. |
| Superficies rayadas (`.superficie-estado`) para alertas | **Rota** | El rayado es textura que compite con el texto. Se sustituye por un plano tonal con borde completo; lo desconocido se marca con contorno punteado, no con relleno. |
| Bordes tenues en modo oscuro | **Rota** | En Grafito, 3 planos escalonados y bordes con diferencia de luminosidad ≥ 12 L*. |
| Tarjetas KPI con varias capas y badges | **Rota** | 9 tarjetas iguales obligan a leerlas todas. Se cambia por un libro de 3 preguntas, sin cajas por cifra ni píldoras. |
| Varias secciones largas apiladas al mismo nivel, todo sobre el pliegue | **Rota** | 3 capas: decidir arriba, profundidad con scroll, colas y tablas bajo demanda. |
| Todas las alertas con el mismo peso | **Rota** | Una decisión focal, el resto filas; menores y silenciados fuera de la vista con recuento. |
| Estado solo por color | **Rota** | Cada estado lleva icono de forma distinta + etiqueta en texto. |
