# Negocio · ronda 3 · fable-sin

Rama `bench/negocio-fable-sin`, commit `e77d0aa3`. Sin skills de diseño: criterio propio y la documentación del repo.
Periodo de las capturas: Mes (1–22 nov 2026), cuenta DEV, tema oscuro. Las cifras son las mismas antes y después.

## Qué cambió

1. **«Frente al plan» arranca en el borde de la página.**
   Antes la flecha del plegable iba en el margen y metía el rótulo, el bloque 3/6 y su lectura 24 px hacia dentro: era lo único de la pantalla fuera de la vertical del ritmo, las alertas y las tarjetas. Ahora la flecha va junto al rótulo y el bloque ocupa todo el ancho. Un borde izquierdo en vez de dos.
   `components/vision/salud.js`, `components/ui/disclosure.js` (ranura nueva `below`), `docs/design/09-componentes.md`.

2. **La nota «Cambio frente a 1–22 oct 2026…» baja al pie de las cifras.**
   Estaba en la cabecera de «Salud del periodo», encima de la franja del plan, que no compara con octubre: se leía antes de tiempo y pegada a lo que no explica. Ahora va bajo las tarjetas, que son las que llevan la variación. La cabecera queda en una línea (título, regla y «5 avisos»); en el teléfono eran tres renglones.
   `components/vision/overview.js`.

3. **Las tres columnas de cifras miden lo mismo y sus filas quedan alineadas.**
   Con «Dinero» más ancha, a «Anuncios» y «Actividad» les faltaban 12 px para que variación, meta y enlace cupieran en un renglón: a 1440 px, ROAS salía en tres líneas y su vecina en dos. Ahora todas las filas tienen dos líneas y la misma altura. La cifra principal absorbe el alto que sobre, así ninguna tarjeta termina en un hueco.
   `components/vision/cifras.js`.

4. **La fila de Agendas ya no dice «Línea roja» dos veces.**
   Llevaba la etiqueta «Línea roja» junto al nombre y, debajo, «Línea roja · meta 297». Ahora debajo dice solo «meta 297»: una lectura menos y la fila baja de tres líneas a dos. La línea sin el estado se calcula en `lib/` (`lineaSinEstado`), no recortando el texto en el componente; lleva su prueba.
   `lib/nuevo/portada/a-kpi.js`, `lib/nuevo/portada/a-kpi.test.js`, `components/vision/cifras.js`.

5. **«Lo que hay que decidir» pesa como un título de sección.**
   Era el título más chico de la página (19 px) siendo el bloque que se viene a mirar; «Salud del periodo» y «Embudos» van a 22. Ahora los tres iguales.
   `components/vision/decidir.js`.

6. **La leyenda del ritmo («a hoy tocaría 63.000 € · faltan 1.200 €») se lee mejor.**
   Es la mitad de la respuesta a «cómo vamos frente al plan» y era el texto con menos contraste de la primera pantalla. Pasa del gris de las notas a tinta suave; mismo tamaño y sitio.
   `components/vision/ritmo.js`.

7. **Agendas: la barra de procedencias lleva los nombres.**
   La barra baja solo enseñaba «102 · 65 · 25 · 6»: para saber de quién era cada número había que abrir la lista. Ahora es la barra alta del panel, la misma de Embudos, con «Anuncios VSL 102 · 51,5 %», «Autosetter 65 · 32,8 %» dentro y lo que no cabe rotulado debajo. En el teléfono salen los cuatro nombres.
   `components/vision/agendas.js`.

8. **En teléfono y tableta, más aire entre un grupo de cifras y el siguiente.**
   El rótulo «Anuncios» quedaba a 12 px de la tarjeta de arriba y a 8 de la suya: no se sabía de cuál era. Ahora 20 arriba y 8 abajo.
   `components/vision/cifras.js`.

## Qué vi y no toqué

- **La franja roja de arriba repite la alerta principal** («Agendas 198 frente a lo esperado (297)» está en la franja, en el cartel grande y en la fila de Agendas). La franja es del shell (`components/shell/avisos/barra-roja.js`) y sale en todas las pantallas: quitarla solo en Negocio es una decisión de producto, no de esta pantalla.
- **«Ver plan del mes» en el teléfono** queda entre el titular y el bloque del 98 % y empuja 60 px la primera alerta. Va en la ranura de acciones de `PageHeader`, que es compartida.
- **Los «01 02 03» en mono sobre Agendas · Shows · Ventas** de los embudos sobran (el orden ya lo da el dibujo), pero salen de `FunnelChart`, que también usa la página de cada embudo.
- **El hueco del cartel grande** de la alerta principal y **los nueve enlaces subrayados «Ver…»** de las tarjetas: son parte del aspecto actual y del camino a los registros; bajarlos de peso cambia la identidad más de lo que ahorra.
- **«3 de 6 números en objetivo» y «3/6»** dicen lo mismo dos veces, pero uno es el rótulo y el otro la cifra del bloque (y una prueba e2e la busca).
- **Los párrafos explicativos** de Embudos («Sin colores del plan…») y Agendas («Por procedencia…»): el encargo fija el significado de los textos.
- **La isla flotante tapa «Desvíos de la semana»** en la primera pantalla a 1440×900. Es del shell.

## Comprobaciones

- `pnpm lint`: pasa (salida 0).
- `pnpm check:design`: pasa, «Sin hallazgos que bloqueen (157 avisos v3)». Los 157 avisos ya estaban. Mi primer intento de la franja (un `<details>` a mano) lo bloqueó la regla `details-nativo`; por eso el cambio va como ranura de `Disclosure`.
- Pruebas sin red de las piezas tocadas (`a-kpi`, `portada-vista`, `vista`, `salud`, `catalogo`, `roas-cobrado`, `design-lint`): 98 de 98, más las 29 de `a-kpi` con la aserción nueva.
- No corrí `check:pure` entero, ni `check:sql`, ni `next build`, ni los e2e (en esta PC no corren sin WSL). Revisé a mano que `VISION-1.spec.js` sigue encontrando lo que busca: `[data-vision-salud] summary`, el texto «3/6», `[data-semaforo]`, `[data-vision-plan]`, los tres grupos lado a lado.
- Mirado en oscuro y en claro, a 1440 y a 390, con la tabla de «Frente al plan» y «Ver 2 más» abiertos. Desborde horizontal: medido a 1440 (0 px); a 390, solo mirado en las capturas.
- `Disclosure` sin `below` pinta lo mismo que antes; los otros cuatro plegables de la pantalla se ven igual. No abrí `/sistema` (solo admin), que usa `Decidir` y hereda el título a 22.
- En consola aparece a veces el aviso de React «Each child in a list should have a unique key» en `VisionOverview`. Es intermitente y ya estaba: lo reproduje con los archivos originales.

## Archivos de esta carpeta

`antes-1440.png`, `antes-1440-full.png`, `antes-390.png`, `despues-1440.png`, `despues-1440-full.png`, `despues-390.png`, y de más `antes-390-full.png` y `despues-390-full.png`. En las capturas oculté el indicador de desarrollo de Next, que tapaba la isla.

Servidor del puerto 3104 cerrado por pid; no queda ningún proceso mío. Sin push ni PR.
