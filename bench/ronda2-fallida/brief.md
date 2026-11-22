# Round 2 Benchmark Brief — DashboardM · Pantalla «Negocio» (Nivel 0 Ejecutivo)

Rediseñá y construí como un único archivo HTML autocontenido (`index.html`, con `<style>` y `<script>` inline) la pantalla ejecutiva **«Negocio»** de **Dashboard CF / DashboardM** — el panel operativo diario de dirección de **Creator Founder** (negocio de formación/acompañamiento high-ticket en EUR, huso horario Europe/Madrid, con dos embudos principales: **Perfil** y **VSL**).

## 1. Objetivo real de negocio y usuario
- **Quién la abre y cuándo:** Dirección (founder/COO), responsables de paid media y liderazgo comercial la abren **varias veces al día** (escritorio 1440px, monitor 2K 2560px y móvil 390px) para responder tres preguntas en orden estricto:
  1. **¿Qué requiere una decisión hoy?** (desvíos graves, líneas rojas rotas, datos faltantes que distorsionan decisiones, o cambios fuertes a favor que conviene escalar).
  2. **¿Cómo vamos en el periodo frente al plan del mes?** (ritmo real vs ritmo esperado a hoy, salud general frente a metas y las 9 cifras clave organizadas por pregunta: Dinero, Anuncios, Actividad).
  3. **¿Dónde está pasando exactamente?** (Embudos Perfil vs VSL, Evolución diaria, Agendas por procedencia y Dinero / cascada Facturación → Resultado + pendiente de cobro — más colas operativas y detalle de desvíos bajo demanda).
- **Idioma:** Todo el texto visible en **español natural, directo y sin jerga innecesaria** (títulos, rótulos y estados en tipo oración; cifras en formato europeo `€84.600` o `84.600 €` con `tabular-nums`, sin lorem ipsum).
- **Regla de honestidad del dato (crítica en este negocio):** Distinguir siempre y sin ambigüedad entre **Sin dato** (`—` con explicación bajo demanda, ej. *Tech sin cargar*), **Dato parcial** (aviso visible de cobertura, ej. *Cobrado parcial · faltan 7 ventas*) y **Cero real** (`0`). Nunca pintar un `0 €` inventado donde falta una carga.

## 2. Contexto de diseño heredado (PERMISO EXPLÍCITO PARA IGNORARLO O CORREGIRLO)
El repositorio actual (`DashboardM/DESIGN.md`) usa un sistema previo llamado **v3 «Grafito»** creado **antes** de que existieran criterios modernos de carga cognitiva y legibilidad perceptual. Sus pautas anteriores incluían:
- Modo oscuro por defecto («Grafito») y variante clara («Papel»), estética de publicación económica (negro cálido, papel, un solo rojo semántico, numerales condensados y serif en titulares).
- Escala heredada con microtextos de `10px` (`text-stamp`) y `11px` (`text-meta`), superficies rayadas (`.superficie-estado`) para alertas, tarjetas KPI con múltiples capas/badges, y varias secciones largas apiladas en una sola pantalla.

> **IMPORTANTE — Regla de libertad crítica:**
> Podés conservar lo que sirva de la identidad editorial de DashboardM, **PERO tenés permiso explícito (y recomendación) de IGNORAR, DESAFÍAR o CORREGIR cualquier regla heredada de `DESIGN.md`** que consideres una mala práctica de UX/UI, que degrade el contraste/legibilidad, que genere ruido visual o sobrecarga cognitiva, o que empeore la jerarquía de decisiones (por ejemplo: microtextos `<12px`, superficies rayadas ilegibles, bordes invisibles en modo oscuro, saturación por encima del pliegue, demasiadas secciones compitiendo al mismo nivel, etc.). En tu resumen final, explicá brevemente qué conservaste y qué reglas heredadas decidiste romper y por qué.

## 3. Dataset realista y consistente (Usar estos números exactos en el periodo principal)
Incluí un selector funcional de periodo con **3 periodos con datos coherentes** (por defecto abre en **1–18 Nov 2026**):

### Periodo por defecto: `1–18 Nov 2026` (vs `1–18 Oct 2026`, día 18 de 30)
- **Ritmo frente al plan del mes:**
  - Objetivo mensual de Facturación: **€150.000**
  - Conseguido al día 18: **€84.600** (**56,4 %** del objetivo)
  - Tocaría ir a hoy (día 18/30): **60,0 %** (**€90.000**) → retraso de **−€5.400** (**−3,6 pts** · estado ámbar/atención).
- **Lo que hay que decidir hoy (5 elementos con prioridad clara + 2 silenciados + 1 sin evaluar hoy):**
  1. **CRÍTICO (Línea roja):** *CPA de VSL* → **€742** (`+38 %` vs media 14/30d; meta `≤ €520`, línea roja `> €650`). Gasto de `€11.870` para `16` ventas; quema `~€3.550` sobre plan esta semana. Acción: *Abrir detalle del desvío* (con opción de silenciar 7d o 30d + ver explicación: 2 anuncios nuevos de retargeting duplicaron el coste por agenda desde el 12 nov).
  2. **ATENCIÓN (Cola operativa):** *Citas pasadas sin marcar* → **23 citas** (`14` en Perfil, `9` en VSL). Sin marcar asistencia/cierre, la tasa real de conversión queda distorsionada. Acción: *Abrir cola de citas sin marcar* (drawer/modal interactivo donde se puedan marcar citas como *Asistió / No-show / Cerrada* y ver bajar el contador en vivo).
  3. **ATENCIÓN (Dato incompleto):** *Cobros sin cargar* → **7 ventas (€24.500)** cerradas sin cobro registrado. Mantiene *Cobrado* y *ROAS sobre cobrado* como datos parciales. Acción: *Abrir cola de cobros pendientes* (drawer/modal interactivo donde se pueda registrar un cobro y ver actualizar el monto cobrado/cobertura en vivo).
  4. **A FAVOR (Oportunidad):** *Ticket medio en Perfil* → **€3.650** (`+19 %` vs media 30d; `14` ventas). El nuevo plan de 2 cuotas eleva el ingreso inicial. Acción: *Abrir detalle del desvío*.
  5. **ATENCIÓN MENOR (secundario / desplegable):** *Tasa de asistencia VSL* → **61 %** (`−6 pts` vs meta `67 %`, línea roja `< 55 %`).
  - *Desvíos silenciados (accesibles en lista completa de desvíos):* **CPL Perfil** (silenciada hasta 25 nov) y **Agendas de domingo** (silenciada hasta 30 nov), con botón para reactivar.
  - *KPI sin evaluar hoy:* **ROAS sobre cobrado** (motivo: faltan 7 ventas por cargar cobro).
- **Salud del periodo frente al plan:** **9 de 16 números en objetivo** (`2` en línea roja, `4` en umbral/ámbar, `1` sin juzgar). Tabla completa de los 16 controles consultable bajo demanda (*Número · Grupo · Real · Meta · Rojo si · Estado*, ordenable).
- **Las 9 cifras del periodo (3 grupos):**
  - *Dinero:* **Facturación €84.600** (`+6,2 %` vs 1–18 Oct · meta €90.000 · ámbar), **Cobrado €60.100** (*Parcial · faltan 7 ventas* · `71,0 %` cobrado), **Resultado €34.820** (*Parcial · falta Tech* · margen `41,2 %` parcial).
  - *Anuncios:* **Inversión €22.480** (`$24.278 USD` · `+14,1 %`), **ROAS 3,76×** (meta `≥ 4,2×` · ámbar), **CPA €624** (`+21,0 %` · meta `≤ €540` · línea roja).
  - *Actividad:* **Ventas 36** (`+2` vs Oct · meta `38`), **Ticket medio €2.350** (`+4,4 %` · en objetivo), **Agendas 148** (`−5,1 %` · 23 citas sin marcar).
- **Embudos (`Perfil`, `VSL` y `Sin embudo`):**
  - **Perfil:** Facturación `€51.100` (`60,4 %`), Inversión `€10.610`, Resultado `€36.890`, CPA `€530`, ROAS `4,82×`, `20` ventas, `86` agendas. Seguidores IG: `+1.420` netos (`980` desde Ads, `440` diferencia estimada).
  - **VSL:** Facturación `€29.900` (`35,3 %`), Inversión `€11.870`, Resultado `€15.630`, CPA `€742` (línea roja), ROAS `2,52×`, `16` ventas, `54` agendas.
  - **Sin embudo / sin rastro:** `€3.600` (`2` ventas sin embudo asignado, `8` agendas sin rastro).
- **Evolución diaria (1–18 Nov vs 1–18 Oct):**
  - Selector de serie interactivo: **Facturación**, **Inversión**, **Ventas**, **Agendas** (gráfico SVG nítido con base común, línea actual, línea comparativa punteada y 2 eventos de negocio anotados: *8 nov: Creativo VSL-04* y *12 nov: Subida ticket Perfil*).
- **Agendas por procedencia (148 total):**
  - Ads Perfil `52`, Ads VSL `44`, Autosetter `26`, Directo / sin identificar `18`, Sin rastro `8`. Desglose bajo demanda *Quién creó la cita* (Reservó sola web `94`, La agendó el equipo `46`, No se sabe `8`) + acceso a las `23` citas sin marcar.
- **Dinero — Cascada Facturación → Resultado y Pendiente de cobro:**
  - Cascada: Facturación `€84.600` − Ads `€22.480` − Payroll `€24.100` − Puntuales `€3.200` − Tech `— (sin cargar, punteado/sin dato, nunca 0)` = Resultado parcial `€34.820`.
  - Pendiente de cobro: **€24.500** por antigüedad (`0–30 d: €16.200`, `30–60 d: €5.800`, `+60 d: €2.500`) + 3 clientes con saldo pendiente (`Estudio Nexo €9.200`, `Marcos R. €6.800`, `Agencia Veloz €4.500`).

### Periodos alternativos (al cambiar el selector superior se recalcula toda la pantalla)
- **Mes pasado (`Oct 2026`, mes cerrado 1–31 Oct):** Facturación `€142.800` de `€145.000` (`98,5 %`, objetivo casi cumplido), Cobrado `€139.200` (completo, `0` cobros sin cargar), Resultado `€68.400` (completo con Tech `€4.100` cargado), Inversión `€34.900`, ROAS `4,09×`, CPA `€537`, Ventas `65`, Ticket `€2.197`, Agendas `264`, `0` citas sin marcar, `13/16` controles en objetivo, `0` líneas rojas (estado calmo: casi nada que decidir).
- **Últimos 7 días (`12–18 Nov 2026`):** Facturación `€28.900`, Cobrado `€19.400` (parcial · 4 ventas), Inversión `€9.640`, ROAS `3,00×` (rojo), CPA `€803` (rojo), Ventas `12`, Agendas `51`, `11` citas sin marcar, alerta crítica de CPA VSL (`€860`).

## 4. Interacciones funcionales requeridas (todas en JS real, sin recarga)
1. **Selector de periodo** (`1–18 Nov`, `Oct 2026`, `Últimos 7 días`) que actualiza titular, ritmo, alertas, 9 KPIs, embudos, evolución, agendas y dinero.
2. **Detalle de desvío + Silenciar/Reactivar** (abrir un desvío como CPA VSL en panel/drawer/modal, silenciarlo 7 o 30 días, y ver cómo pasa a la lista completa de desvíos donde se puede reactivar; `Esc` cierra y devuelve el foco).
3. **Colas operativas interactivas bajo demanda:** abrir *Citas sin marcar* y marcar al menos una cita; abrir *Cobros sin cargar* y registrar un cobro — verificando que las cifras/contadores de la pantalla reaccionan en vivo.
4. **Frente al plan (16 controles)** desplegable/consultable bajo demanda con orden o filtro por estado (`Todos / Línea roja / Atención / En objetivo`).
5. **Evolución interactiva** (cambiar entre `Facturación / Inversión / Ventas / Agendas`) y **Embudos** (comparar Perfil vs VSL / vista resumen vs tabla detalle).
6. Opcional recomendado: **Switch de tema Claro/Oscuro** (si lo incluís, ambos temas deben ser totalmente legibles).

## 5. Restricciones técnicas
- Un único archivo autocontenido `index.html` en tu carpeta asignada (sin build steps ni paquetes npm en runtime; fuentes del sistema o Google Fonts con fallbacks limpios; SVG inline).
- Responsive real en **390px**, **1440px** y **2560px** con **0px de overflow horizontal** y **0 errores de consola JS**.
- No modifiques ningún archivo dentro de `C:\Users\Franco\DashboardM` ni fuera de tu carpeta asignada en `bench\round2\<tu-carpeta>\`.
