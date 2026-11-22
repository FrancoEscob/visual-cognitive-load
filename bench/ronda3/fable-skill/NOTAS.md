# Negocio · brazo fable-skill

Rama `bench/negocio-fable-skill`, commit `28ca1bda`. Sin push ni PR.
Seguí la skill `visual-cognitive-load` por su camino de auditar una pantalla que ya existe: mirar el render, pasar su sonda (1440, 390 y 2560 px), puntuar los seis ejes y arreglar de abajo hacia arriba. No se tocaron cálculos, métricas, consultas, textos de datos ni el orden de las secciones.

## Qué cambió

1. **La alerta grande dice qué es su cifra.** Antes «Agendas» quedaba solo arriba y el «198» abajo, a 150 px: se veía el número sin saber de qué era. Ahora el nombre va pegado encima de la cifra, y el botón sigue a su lado. `components/vision/decidir.js`
2. **«Lo que hay que decidir» tiene el tamaño de un título de sección.** Era más chico que «Salud del periodo», aunque es lo primero que se decide. `components/vision/decidir.js`
3. **La franja «Frente al plan» quedó alineada.** La flecha de abrir la empujaba 24 px a la derecha del título y de las tarjetas. Ahora va de borde a borde y la flecha está a la derecha del nombre, con lo que abre: «Ver los 6 números». `components/vision/salud.js`, `components/ui/disclosure.js`
4. **El recuento del plan se dice una vez.** Decía «3 de 6 números en objetivo» arriba y «3/6» dentro del bloque. Queda solo dentro: «3/6 números en objetivo». `components/vision/salud.js`
5. **Dinero, Anuncios y Actividad comparten renglones.** Cada tarjeta medía lo suyo y las reglas no coincidían. Ahora la cifra que manda y cada línea quedan a la misma altura en las tres, y el ojo cruza de una a otra en línea recta (desde 1024 px). `components/vision/cifras.js`
6. **El estado se dice una vez por fila.** Agendas llevaba el bloque «Línea roja» y, debajo, «Línea roja · meta 297». Queda la línea, como en las tarjetas grandes; el rayado rojo sigue marcando la fila. `components/vision/cifras.js`
7. **Menos iconos en reposo.** La ⓘ de las seis filas aparece al pasar o enfocar, igual que en la tarjeta grande (en el teléfono, siempre). El nombre ya abre su definición. `components/vision/cifras.js`, `components/ui/kpi-card.js`
8. **Lo que sirve para juzgar se lee mejor.** «meta 63.000 €», «a hoy tocaría 63.000 € · faltan 1.200 €», la entrada a los desvíos y los nombres de grupo pasan del gris de rótulo a tinta suave (contraste medido: de 43 a 65). `cifras.js`, `overview.js`, `ritmo.js`, `abrir-desvio.js`
9. **Notas largas con ancho de lectura.** Las de Embudos y Agendas corrían hasta 175 caracteres en una línea. `funnels.js`, `flujo.js`, `agendas.js`
10. **En el teléfono, toques de 44 px** en «Abrir Finanzas», «49 citas sin marcar», «Abrir Embudos», «Cargar», «Cobros» y «356 líneas» (medían 16 a 32). `money.js`, `agendas.js`, `funnels.js`

Componentes compartidos: `Disclosure` gana `chevron={false}`, opcional (por defecto, igual que antes); `KpiCard` solo exporta una constante. Ninguna otra pantalla cambia. Anotado en `docs/design/09-componentes.md`.

## Qué vi y no toqué

- **La franja roja de arriba repite la alerta grande** («Agendas 198 … Línea roja») y baja todo 60 px. Es del shell y sale en todo el panel.
- **Agendas aparece cuatro veces** (franja, alerta, caída de la semana, fila de Actividad) e Inversión dos, con la misma frase. Quitarlas sería tocar qué métricas se muestran.
- **El periodo se dice tres veces** (barra, sobre el titular, «Cambio frente a…»). Es el patrón de cabecera de todas las páginas.
- **«Resultado registrado · Parcial…» ocupa dos líneas a 1440** y su cifra queda 19 px más baja que las de al lado. Depende de la tarjeta compartida.
- **El subtítulo del titular y los rótulos siguen en gris** (contraste 44): así lo fija `DESIGN.md`.
- **Los enlaces «Ver … →» de cada fila** (nueve subrayados): son a propósito, «nada se queda sin camino».
- **Ejes de la cascada de Dinero a 11,5 px** y los enlaces chicos dentro de listas apretadas (un toque de 44 pisaría la fila vecina).
- **La isla flotante tapa lo que queda debajo**; es del shell.
- Un aviso de React en consola («unique key» en `VisionOverview`) que ya estaba.

## Comprobaciones

- `pnpm lint`: pasa, antes y después.
- `pnpm check:design`: pasa, antes y después (157 avisos v3, los mismos).
- `pnpm check:pure`: 6.784 de 6.815. Los 31 que fallan son del arnés E2E, de roles y del conector, por rutas y permisos de Windows; ninguno toca estos archivos. Un test del arnés (`cancelacion.test.mjs`) se colgó y lo cerré.
- Sonda de la skill: avisos de 128 a 120 a 1440 px y de 102 a 94 a 390. Sin desborde horizontal en 390, 820, 1024, 1440 ni 2560.
- Mirado en oscuro y en claro, con la franja abierta y cerrada. Después de las capturas cambié una línea para el caso de un solo número («Ver el número»); con los datos de hoy se ve igual.
- Capturas con la cuenta DEV (manager), periodo Mes, 1440×900 y 390×844. Oculté el indicador de Next dev. La página completa se saca agrandando la ventana al alto del documento.
- Servidor del 3103 cerrado por pid; no quedó ningún proceso mío.
