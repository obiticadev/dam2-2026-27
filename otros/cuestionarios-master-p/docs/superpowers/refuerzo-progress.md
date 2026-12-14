# SDD ledger — plan: docs/superpowers/plans/2026-12-14-refuerzo.md

Diseño aprobado con «adelante». Se mantiene la ruta solicitada y la publicación
manual del usuario; sin worktree adicional ni commits/push.

Pre-flight: Task 1 produce siete bancos JSON con el esquema acordado; Task 2
los consume para generación/navegación/verificación. Metadatos de fuentes
separados en fuentes.json para no mezclar con la instantánea Daypo.

Task 1: metadatos de siete PDF registrados (175 páginas), SHA-256 y huellas
previas de los doce MDX Daypo y sources/daypo.json guardadas en el temporal
aprobado. Lectura textual íntegra y revisión visual de fórmulas/esquemas no
extraíbles. Autoría delegada en cuatro grupos sin archivos compartidos.

Task 2 RED: `node --test scripts/refuerzo.test.mjs` falla por renderizador de
refuerzo inexistente y por banco t1 todavía ausente. Se implementa integración
reutilizando renderQuiz; no se alteran los títulos ni el contenido de Daypo.

Ruling: las preguntas nuevas no llevan títulos «Pregunta N» fijos — la plantilla
baraja y autonumera; evita el detalle visual previo sin modificar Daypo.

Ruling: referencias PDF expresadas como nombre y número físico, no enlaces a
archivos locales ni copias públicas — el usuario conserva los PDF en Descargas
y el despliegue no debe depender de ellos.

Integración parcial GREEN: prueba del renderizador de refuerzo pasa; prueba
previa del generador pasa; contraste de los 442 bloques renderizados con sus
MDX anteriores pasa. Sintaxis Node comprobada en generador y verificador.

Prueba numérica añadida: 19 claves de ejercicios de estadística, Lawshe y alfa
recalculadas mediante operaciones independientes; todas pasan.

Revisión de contenido en curso para t412, t42 y t5, en contexto independiente
de su autoría; la integración sigue siendo responsabilidad del principal.

Task 1: complete. Siete bancos con 40 preguntas cada uno; metadatos exactos
de PDF y mapa de cobertura con 280 referencias. Revisión independiente de
120/120 ítems (t412/t42/t5) y 160/160 ítems (t1/t2/t3/t411), sin errores
críticos ni importantes de claves, unicidad, fundamentación o páginas.
22 ejercicios estadísticos recalculados por el primer revisor y fórmulas
de Lawshe/alfa verificadas por el segundo, incluyendo imágenes del PDF.

Task 2: complete. Cuatro pruebas automáticas pasan; compilación estática
exit 0 con 28 páginas (incluida 404); verificador posbuild exit 0 con 722
preguntas y todas sus opciones, claves, explicaciones, referencias, sitemap
y manifiesto coherentes. Regeneración determinista de 27 MDX y mapa de
cobertura comprobada. Hashes de los doce MDX Daypo y su JSON idénticos a la
instantánea anterior; también confirmados independientemente por revisor.

Final: minor (deferred): dificultad desigual de algunos distractores, en
particular mp-ref-t412-b-17, mp-ref-t412-b-18 y mp-ref-t5-b-04; son válidos
pero algunas alternativas se descartan con facilidad.

Final: minor (deferred): cercanía conceptual al banco previo en
mp-ref-t2-a-07 (Daypo 1244850-016), mp-ref-t3-a-15 (1249424-023) y
mp-ref-t411-a-19 (1250320-030). No son duplicados literales ni fallos de
solución, pero aportarían más con situaciones menos familiares.

Final: Ruling: mantener las posiciones correctas equilibradas aunque cuatro
test compartan secuencia en el JSON — las preguntas se barajan de forma
independiente por página y las nuevas no muestran el ordinal de autoría, de
modo que no se transfiere una clave por número visible — si se desactiva el
barajado en el futuro, convendría permutar las opciones por test.

Se mantienen los avisos no bloqueantes anteriores de Astro/Starlight y
la numeración fija de Daypo, sin ampliar el alcance para corregirlos.
No se ha probado interacción real en navegador (no hay herramienta disponible).
Sin PDF publicados, recursos Cloudflare, commits ni push. Se observaron
cambios ajenos nuevos en 01-acceso-datos durante la tarea; no se han tocado.
