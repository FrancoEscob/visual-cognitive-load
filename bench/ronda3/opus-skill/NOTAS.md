# Negocio: menos carga sin cambiar de cara (opus-skill)

Brazo: skill `visual-cognitive-load`, camino B (auditar una interfaz existente). Capturas con la cuenta DEV, periodo Mes (1–22 nov 2026, vs 1–22 oct), tema oscuro, a 1440 y a 390. Las cifras son las mismas antes y después. Lo único que se movió solo es el contador de visitas, que estaba entrando en vivo.

## Qué cambié

1. **La alerta grande de «Lo que hay que decidir» se lee como las otras.** Antes el rótulo «Agendas» quedaba arriba y el «198» abajo del todo, a unos 150 px de rayado vacío, con el botón a la derecha. Ahora el rótulo, la cifra y la lectura van juntos arriba y el botón abajo, en el mismo borde izquierdo. Así la vista ya no salta de una esquina a la otra para unir el nombre con su número, y «Agendas 198» queda a la misma altura que «Inversión 11.545 €» de al lado. Archivo: `components/vision/decidir.js`.
2. **«Lo que hay que decidir» tiene el tamaño de un título de sección** (22 px, como «Salud del periodo»). Antes iba a 19 px, más chico que la sección de debajo, aunque es la primera pregunta de la pantalla. Archivo: `components/vision/decidir.js`.
3. **El bloque «Frente al plan» quedó alineado y dice el recuento una sola vez.** El chevron de la izquierda metía el bloque 24 px hacia dentro del borde de la sección, en escritorio y en móvil. Ahora el bloque arranca en el mismo borde que las cifras. Antes el recuento salía dos veces («3 de 6 números en objetivo» en el rótulo y «3/6» dentro del bloque); ahora va una sola vez, dentro: «3/6 en objetivo». Para abrir la tabla hay un «Ver los 6 números ⌄» a la derecha, que dice qué se abre; abierta, pasa a «Ocultar la tabla». Se conservan la tabla, la leyenda y el `3/6` que busca el e2e. Archivo: `components/vision/salud.js`.
4. **La línea «a hoy tocaría 63.000 € · faltan 1.200 €» se lee mejor.** Pasó de `muted` a `ink-soft`. Es la respuesta a «cómo vamos frente al plan» y en `muted` tenía un contraste APCA de unos Lc 44, por debajo de lo que pide un rótulo. Archivo: `components/vision/ritmo.js`.
5. **En el teléfono, la cabecera de «Salud del periodo» se alinea a la izquierda.** La comparación y «5 avisos» bajan bajo el título; antes «5 avisos» quedaba solo, pegado a la derecha. En escritorio no cambia. Archivo: `components/vision/overview.js`.

La identidad, el orden, los textos, los cálculos y las consultas no cambiaron. No se tocaron componentes compartidos (`Disclosure`, `Avance` y `KpiCard` siguen igual); el chevron se oculta solo en esta instancia.

## Lo que vi y decidí no tocar

- **La línea roja de Agendas sale tres veces:** en la franja roja del shell, en la alerta grande y en la fila «Agendas» de Actividad. La franja es del shell y sale en todas las pantallas, y la fila es el estado de la cifra. Quitar cualquiera cambia comportamiento fuera de esta pantalla o el significado. Lo dejo para que decida Franco.
- **Inversión 11.545 € sale dos veces** (en «Decidir» y en «Anuncios»): una es la alerta y la otra la cifra. Las dos tienen su motivo.
- **Contraste de `--muted` (unos Lc 44) en textos de 12–13 px** de todo el panel (barra lateral, periodo, pies de cifra). Es un token global (`lib/design-tokens.js`): cambiarlo toca todas las pantallas y la identidad.
- **Los ocho enlaces subrayados «Ver …» en las cifras** suman ruido. Igualarlos obliga a tocar `KpiCard`, que es compartido.
- **El hueco rayado en medio de la alerta grande** sigue ahí, aunque ya no separa el nombre de su cifra. Achicarlo pide cambiar la rejilla 1+2.
- La sonda de la skill marca a 390 «toques de menos de 44 px». Son falsos positivos: el panel agranda esos toques con `.touch-target` / `.hit-area` solo en pantallas táctiles, y el navegador sin interfaz no es táctil.
- Errores que ya estaban antes de mis cambios, en el log de `next dev`: el aviso de `key` en `VisionOverview` y «`Tooltip` must be used within `TooltipProvider`» (el «1 Issue» que se ve en las capturas).

## Comprobaciones

- `pnpm lint`: pasa, sin hallazgos.
- `pnpm check:design`: «Sin hallazgos que bloqueen (157 avisos v3)». Ninguno es de `components/vision`.
- Sonda de la skill, antes → después: sin desbordamiento horizontal a 1440 ni a 390. La relación titular/cuerpo sube de 1,46 a 1,69 en escritorio y de 1,38 a 1,54 en móvil. El resto de hallazgos no cambia.
- No miré el tema claro, que el encargo deja fijo; las clases que usé son tokens y valen para los dos.
