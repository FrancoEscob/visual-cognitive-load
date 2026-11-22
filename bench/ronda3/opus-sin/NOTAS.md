# Negocio: notas de la ronda 3 (opus-sin)

Rama `bench/negocio-opus-sin`, commit `f7166880`. Periodo: Mes (1–22 nov 2026), cuenta DEV, tema oscuro.

## Cambios

1. **«Lo que hay que decidir» en una fila** (`components/vision/decidir.js`)
   - **Qué cambia:** a 1440 px las tres alertas van en una fila del mismo alto. La más grave sigue primero, un poco más ancha y con la cifra más grande. Antes la grande ocupaba el alto de las otras dos y tenía un hueco rayado de unos 150 px entre «Agendas» y «198».
   - **Por qué baja la carga:** el rótulo queda pegado a su cifra, como en las otras dos alertas, y las tres se leen en el mismo orden: nombre, cifra, qué pasa, qué hacer. El bloque baja de unos 284 a 202 px (82 px menos), así que «Salud del periodo» sube y entra en la primera pantalla.
   - **Entre 1024 y 1279 px:** la grande va a todo el ancho y las otras dos debajo, sin el hueco. En el teléfono, igual que antes: una debajo de otra, ahora sin el hueco interno.
2. **«Frente al plan» en un solo bloque** (`components/vision/salud.js`)
   - **Qué cambia:** antes había tres renglones: «Frente al plan · 3 de 6 números en objetivo», una barra que decía «3/6» y debajo «1 en línea roja · 1 en umbral · 1 sin juzgar». Ahora todo va dentro de la barra: el nombre y el recuento sobre lo conseguido, y lo que falta sobre su tramo rayado.
   - **Por qué baja la carga:** el mismo recuento ya no se dice dos veces y la franja pasa de unos 100 a 44 px. En el teléfono lo que falta no cabe en la barra y sigue debajo, entero.
   - Al desplegar sigue saliendo la misma tabla. El nombre accesible del bloque ahora empieza por «Frente al plan».
3. **Prueba e2e POR-H11** (`e2e/01-portada-y-embudos/VISION-1.spec.js`): buscaba el texto «3/6», que ya no existe. Ahora busca «3 de 6».

No cambian cálculos, consultas, textos ni el orden de las secciones. Siguen el rojo y el rayado de `.superficie-estado`.

## Lo que vi y no toqué

- **La franja roja de arriba** («Agendas 198 frente a lo esperado a hoy…») repite la alerta principal. Es del shell (`components/shell/avisos/barra-roja.js`) y sale en todas las pantallas, así que queda fuera de este encargo.
- **Las mismas cifras en dos sitios:** Inversión (11.545 €) y Agendas (198) salen en «Lo que hay que decidir» y otra vez en las cifras de «Salud del periodo», con el mismo texto. Quitarlas cambia qué dice cada sección.
- **El rótulo de la comparación** («Cambio frente a 1–22 oct 2026, los mismos días del mes pasado») es largo y repite lo que dice el kicker. En el teléfono ocupa dos líneas más «5 avisos». No lo toqué porque es texto con significado.
- **La leyenda del ritmo** («a hoy tocaría 63.000 € · faltan 1.200 €») queda pegada a la marca, lejos del 98 %. Funciona y no la toqué.
- **Aviso de React** en consola: `Each child in a list should have a unique "key" prop` en `VisionOverview`. Ya salía antes de mis cambios.
- **Gráficos vacíos en la página completa** (Embudos, Evolución, Dinero): se dibujan al entrar en pantalla y la foto entera no siempre los pilla. Pasa igual en el antes y en el después; no es un fallo del panel.

## Capturas

- `antes-*` y `despues-*` a 1440 × 900 y 390 × 844, primer pantallazo y página completa (las `*-390-full.png` van de extra).
- Las dos versiones usan el mismo script: espera a la franja roja (llega en streaming) y oculta el indicador de desarrollo de Next.
- Solo en la página completa se ocultan la isla flotante y su degradado: son fijos y en la foto larga tapaban «Frente al plan».
- El «antes» se sacó revirtiendo un momento los dos archivos en el mismo servidor.

## Comprobaciones

- `pnpm lint`: pasa, sin hallazgos.
- `pnpm check:design`: pasa, «Sin hallazgos que bloqueen (157 avisos v3)». Esos avisos ya estaban antes y ninguno es de estos archivos.
- No corrí `check:pure` ni el e2e: el e2e necesita la base descartable, que no está en esta PC.
