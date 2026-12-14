# Refuerzo del temario — diseño aprobado

El usuario aprueba añadir dos test de veinte preguntas por cada uno de los
siete PDF de Descargas: T1, T2, T3, T4.1.1 encuesta, T4.1.2 técnicas cualitativas,
T4.2 análisis y T5. Son 14 test y 280 preguntas nuevas; total 26 test y 722 preguntas.

Todos pertenecen a Investigación educativa. Separar Refuerzo del temario del
banco Daypo y ordenar por tema, conservando los tres apartados de T4.
Test A: conceptos y distinciones menos cubiertas. Test B: aplicación, casos
y detección de errores. Cuatro opciones plausibles, una solución inequívoca,
explicación y páginas PDF específicas por pregunta. No publicar los PDF.

## Enfoque

Reutilizar el generador y el componente Quiz; banco de autoría nueva en
`sources/refuerzo/*.json`, con metadatos de fuentes y cobertura. Generar MDX
estático, sin dependencias nuevas ni acceso a Descargas durante el build.
Se descarta mezclar preguntas nuevas dentro de los test Daypo: dificultaría
identificar su procedencia y alteraría los cuestionarios existentes.

## Criterios de calidad y límites

Contrastar con las 197 preguntas actuales de Investigación. Priorizar lagunas
y aplicación, no cubrir la cuota mediante reformulaciones triviales. Citar
numeración física del PDF (página 1 = primera página). No convertir recomendaciones,
ejemplos o simplificaciones de las diapositivas en reglas universales.
No afirmar que alfa de Cronbach demuestra validez ni que correlación demuestra
causalidad. En cálculos, explicitar datos, divisor y redondeo pertinentes.

No cambiar los doce MDX Daypo ni `sources/daypo.json`, no desplegar ni hacer
commit/push. Mantener la plantilla, progreso y estructura existentes.
Actualizar portada, navegación, README y verificación al total nuevo.
