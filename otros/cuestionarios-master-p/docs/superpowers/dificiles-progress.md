# SDD ledger — plan: docs/superpowers/plans/2026-12-16-tests-dificiles.md

Usuario autoriza ejecución inline, en proyecto actual/main, sin delegar.
Nueva instrucción: commit y push al terminar y verificar. Sin despliegue manual.
Baseline: siete PDF con hashes idénticos; instantánea de MDX y JSON en
AppData/Local/Temp/opencode/master-p-dificiles/before.json.

Pre-flight 1→2: esquema y validateDificilTheme compartidos sin conflicto.
Pre-flight 1→3: renderDificilTest/loadDificiles compartidos sin conflicto.
Pre-flight 2→4: answerExplanations se expone como answers[].feedback en manifiesto.
Ruling: trabajar en main por autorización expresa del usuario.
Ruling: revisión editorial y final en segunda pasada propia, sin subagentes,
por preferencia aprobada de ejecución sin delegar; menor independencia de revisión.
Ruling: ledger persistente en docs/superpowers en vez de scratch descartable,
para conservar evidencia con el commit solicitado.

Task 1: complete. Dos pruebas RED por módulo ausente → GREEN, suite 6/6.
Validador rechaza 14 mutaciones; renderizado con 80 feedbacks por 20 ítems.
Task 2: complete. Bancos 7×40, con 840 explicaciones; sin enunciados idénticos
normalizados al banco anterior. Segunda revisión propia de las fuentes y
soluciones, con cautelas de alfa/validez, correlación/causa y umbrales.
17 casos numéricos comprobados en prueba específica; fórmulas originales
verificadas en imágenes. Distribución final de válidas exclusivamente más
largas por test: T1 5, T2 8, T3 5, T411 4, T412 5, T42 2, T5 5 (34/140).
Task 2: RED observado por bancos ausentes. Redactadas 280 preguntas y 840
explicaciones. Fórmulas cotejadas visualmente con PDF p13 y p15.
Validación inicial detectó 11/9 V/F en T2 y T3; corregidas afirmaciones y
explicaciones, no sus claves a espaldas del contenido.
Ruling: auditoría automática de longitud cuenta máximos exclusivos,
no empates (opciones numéricas y etiquetas iguales no dan esa pista).
La auditoría inicial produjo un falso positivo por ocho empates de T42.
Revisión manual incluye también precisión y matices, no solo caracteres.
Task 3: complete. Pruebas RED de portada/grupos/rutas → GREEN.
40 test/1002 preguntas compiladas en 42 HTML. Feedback nativo por blockquote.
Chrome headless con perfil y origen temporales: 14/14 páginas nuevas con
ocultación previa, 4/2 explicaciones tras acierto y error, colores, anchura 1px
del estado accesible, aria-describedby, teclado, navegación, recarga, reinicio.
Regresión de elección, múltiple y cuatro huecos Daypo: PASS; sin excepciones JS.
Script de comprobación en Temp/opencode/master-p-dificiles/browser-test.mjs.
No se han usado ni modificado perfiles de navegador del usuario.
Ruling: extraer escapeMdx a scripts/mdx.mjs con reexportación compatible evita
dependencia circular entre generador y bancos nuevos sin modificar el renderizado.
Ruling: comprobación real con Chrome headless/CDP local, sin dependencias nuevas,
ante ausencia de herramientas de navegador integradas.
Task 4: complete. Verificador extendido después de observar RED por conteos
de portada antiguos. GREEN: 1002 preguntas con opciones/claves/textos/citas,
840 explicaciones por alternativa, canonical/sitemap/manifiesto coherentes.
Final review: self-review, sin subagentes por preferencia del usuario.
Revisados contrato, generador, integración, escape, asociaciones de feedback,
alcance de CSS y las cinco clases de riesgo del plan; sin errores bloqueantes.
Final: minor (deferred): dificultad editorial, no calibrada en alumnado real;
algunos distractores de T1 se pueden descartar con comprensión general del tema.
Final: minor (deferred): sin prueba con lector de pantalla real ni móvil físico;
sí se comprobaron estados textuales y asociaciones accesibles en Chrome.
Los avisos previos de Starlight/Astro se conservan sin ampliar el alcance.

Verificación final: npm test exit 0 (10/10); npm run build exit 0 (42 HTML);
npm run test:cuestionarios exit 0 (1002 preguntas y 840 explicaciones nuevas).
Segunda pasada Chrome sobre compilación final: PASS 14 páginas y regresión Daypo.
35 archivos previos (26 MDX y 9 JSON) conservan hashes; portada excluida.
Dos regeneraciones consecutivas: 41 MDX y dos informes idénticos.
La primera comparación auxiliar incluyó portada por separadores Windows;
normalizada la ruta de exclusión, los archivos originales pasan sin modificarlos.
Autorización de commit/push recibida después de iniciar la ejecución.
Remoto sincronizado antes del commit; cambios ajenos observados en Inglés,
.opencode y docs de raíz se dejan fuera del commit.
