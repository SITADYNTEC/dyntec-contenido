# Manual de la tarea mensual de estrategia

Corre el día 20 de cada mes. Objetivo: que el plan se renueve solo con base en datos, para crecer en seguidores, alcance y contactos con contenido innovador y de calidad.

## 1. Leer
`estrategia/metas.md`, `estrategia/aprendizajes.md`, el último `estrategia/reportes/*.md`, `estrategia/registro.md`, `estrategia/tiktok.md`, `estrategia/contactos.md`, `calendario.md`, `formatos_usados.md` y `GUIA.md`.

## 2. Datos de Metricool (blogId 8136891, America/Mexico_City)
Periodo: desde el cierre del reporte anterior hasta hoy. Con `getAnalyticsDataByMetrics`:
- **Cuenta** (Instagram evolution): IGEV01 seguidores, IGEV43 ganados, IGEV44 perdidos, IGEV05 vistas, IGEV06 alcance, IGEV30 alcance prom. por reel, IGEV19 alcance prom. por post, IGEV38 interacciones, IGEV42 cuentas que interactuaron, IGEV16–18 historias.
- **Reels uno por uno**: IGRE01 fecha, IGRE03 texto, IGRE11 alcance, IGRE23 vistas, IGRE09 interacciones, IGRE12 guardados, IGRE21 compartidos, IGRE24 tiempo prom. visto, IGRE30 abandono en 3 s.
- **Posts uno por uno**: IGPO01 fecha, IGPO03 texto, IGPO07 tipo, IGPO14 alcance, IGPO28 vistas, IGPO12 interacciones, IGPO15 guardados, IGPO27 compartidos, IGPO29 seguidores ganados.
- Si están conectadas, las mismas vistas para Facebook y LinkedIn (`getAnalyticsAvailableMetrics` para sus IDs).
- **TikTok** (conectado el 25 dic 2026; plan y registro en `estrategia/tiktok.md`). Cuenta (conector `evolution`): TKEV07 seguidores, TKEV16 ganados, TKEV17 perdidos, TKEV09 visitas al perfil, TKEV11 alcance, TKEV12 vistas. Videos uno por uno (conector `posts`): TKPO02 fecha, TKPO05 texto, TKPO06 duración, TKPO07 vistas, TKPO11 alcance, TKPO15 tiempo promedio visto, TKPO13 % que lo vio completo, TKPO10 compartidos, TKPO23 guardados, TKPO16 % desde «Para ti», TKPO21 % desde el buscador.
- `getBestTimeToPostByNetwork` (Instagram y TikTok) para las 2 semanas siguientes.
Cruza cada pieza con su fila en `calendario.md` y `formatos_usados.md` (fecha → formato, tema, fondo, voz o sin voz, gancho).

## 3. Analizar
- Avance contra cada meta de `metas.md`.
- Ranking por formato (R/P), tema, con voz vs. sin voz, fondo, tipo de gancho, duración y día/hora.
- Top 3 y bottom 3 piezas y por qué (mira el primer cuadro de los reels en `publicar/`).
- Contactos por WhatsApp desde `contactos.md`; si está vacío, pídelo en el resumen.

## 4. Escribir
- `estrategia/reportes/AAAA-MM.md` con tablas y conclusiones (mismo formato que `2026-12.md`; el reporte base inicial es `2026-12-base.md`).
- Reescribe `estrategia/aprendizajes.md`: hacer más, hacer menos, reglas vigentes y decisiones pendientes. Las reglas nuevas deben salir de los datos; si algo no tiene datos suficientes (menos de 3 piezas), márcalo como hipótesis.
- `metas.md`: actualiza la columna del mes; solo sube metas si ya se cumplieron, nunca las bajes sin avisar.

## 5. Planear (renovación automática)
- Reescribe las filas `pendiente` de `calendario.md` que todavía no se produjeron y **extiende el calendario hasta cubrir al menos 6 semanas** a partir del próximo lunes sin producir.
- Mezcla de cada semana: ~60 % formatos y temas probados que funcionan, ~25 % variaciones de lo que funciona, ~15 % experimentos nuevos (formatos o ganchos no usados). Mantén las reglas de variedad de `GUIA.md` §2b.
- Respeta 80/20 (valor vs. oferta), el reel de prueba del domingo y el espacio para video del equipo (R9) si llegan videos a `entrada/`.
- Considera fechas de México (Día de Reyes, San Valentín, Buen Fin, temporada de declaración anual, regreso a clases) cuando apliquen a PyMEs.
- Si los datos de horario son claros, ajusta las horas del calendario.
- **TikTok**: mientras dure la prueba no cambies su ritmo (2 videos por semana, `GUIA.md` §5c). En la corrida del **20 feb 2027** evalúa la prueba con los criterios de `estrategia/tiktok.md` y **propón** al equipo una de las dos salidas (contenido exclusivo para el formato que funcionó, o TikTok solo como canal de reutilización). Es un cambio de rumbo: se propone en el resumen, no se aplica. Si la cola de reels anteriores se va a acabar, rellénala con reels publicados en Instagram que hayan tenido el mejor tiempo promedio visto.

## 6. Límites
- **No cambies** la oferta, el presupuesto de ElevenLabs, ni gastes en pauta: si los datos lo justifican, propónlo en el resumen como decisión del equipo.
- Cambios grandes de rumbo (dejar un giro, cambiar el posicionamiento, dejar de publicar un formato por completo) se proponen, no se aplican.
- No publiques ni programes nada: esta tarea no crea borradores (eso lo hace la tarea semanal).

## 7. Cerrar
Commit y push a `main`. Resumen al equipo con `SendUserMessage`: avance contra metas (tabla corta), top 3 y bottom 3, aprendizajes nuevos, semanas planeadas y decisiones que necesitan del equipo (incluye pedir el número de conversaciones de WhatsApp si falta).
