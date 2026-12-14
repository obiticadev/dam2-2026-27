# SDD ledger — plan: docs/superpowers/plans/2026-12-14-master-p.md

Pre-flight: Task 1 produce sources/daypo.json; Task 2 lo consume; Task 3 documenta sus resultados.

Ruling: Trabajar únicamente en el directorio nuevo solicitado, sin worktree ni commits — el usuario pide una copia en esa ruta; evita desplazar o incluir cambios ajenos.

Task 1: complete. Copia independiente realizada. Paginación completa: 184 test revisados, 12 coinciden con la descripción URJC. XML públicos conservados y JSON derivado local.

Ruling: El total correcto es 442, no 542 — error de suma inicial comunicado al usuario; cantidades originales conservadas.

Ruling: Una pregunta de relacionar se presenta como cuatro huecos dentro de un solo Quiz — el plugin no soporta flechas; conserva las cuatro asociaciones y la cantidad original de preguntas, pero cambia el mecanismo de respuesta.

Task 2 RED: node --test scripts/generar-cuestionarios.test.mjs falla por falta de generador; node scripts/verificar-cuestionarios.mjs --fuentes falla por página UD1 ausente.

Entorno: npm no está en PATH; se localiza npm-cli.js instalado en pnpm y se ejecuta con Node 24.20.0 sin modificar el entorno global.

Task 2: complete. Prueba del generador RED→GREEN (1/1). Verificación de fuentes RED→GREEN. Compilación y verificador posbuild pasan: 442 preguntas, opciones, claves y explicaciones; manifiesto y sitemap coherentes. Contraste independiente con ElementTree: XML y JSON idénticos en los 442 registros.

Correcciones observadas: Starlight 0.42 exige `items: [{ autogenerate }]` en grupos con etiqueta; corregido tras fallo explícito de configuración. La tipografía automática cambiaba comillas en la pregunta mp-daypo-1241636-023; desactivada tras fallo del contraste literal, que ahora pasa.

Verificación final de comandos reales mediante npm-cli instalado: `npm test` PASS (1/1), `npm run build` exit 0 (14 páginas, incl. 404), `npm run test:cuestionarios` exit 0 (442 preguntas).

Task 3: tabla Pages y guía GitHub completas. Remoto obiticadev/dam2-2026-27 y rama main verificados. Original sin cambios según git status; 49 archivos del plugin copiados idénticos; artefactos generados excluidos de Git.

Final: minor (deferred): advertencias no bloqueantes de la plantilla (i18n vacío, 404 predeterminada) y opción smartypants obsoleta en Astro; documentadas en README para su mantenimiento futuro.

Límite de verificación: no se ha probado interacción en navegador ni despliegue real; sin permisos de reproducción ni disponibilidad del nombre Pages verificados.

Final review: revisión independiente completada, sin hallazgos críticos ni importantes. Recorrió independientemente 184 entradas del autor, confirmó los 12 test y contrastó los 442 registros XML→JSON; volvió a ejecutar pruebas del generador y verificador posbuild, ambos verdes. Revisó estáticamente la corrección exacta de selección múltiple y los cuatro huecos.

Final: minor (deferred): `title="Pregunta N"` conserva la numeración original al barajar, mientras el contador del intento se renumera; puede mostrar dos números distintos. Documentado en README; no altera claves ni resultados.

Task 3: complete. Entregado proyecto en ruta solicitada, README con tabla de publicación manual, límites y detalles menores. Ningún commit, push ni despliegue realizado.
