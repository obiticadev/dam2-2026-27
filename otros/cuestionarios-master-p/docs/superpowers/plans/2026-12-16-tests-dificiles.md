# Tests difíciles y verdadero/falso — Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans for inline execution or superpowers:subagent-driven-development if the user chooses delegation. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Añadir 14 test difíciles (280 preguntas) fundamentados en los siete PDF, con explicación por alternativa.

**Architecture:** Bancos JSON nuevos separados de los originales; generación MDX
reutilizando feedback por opción del plugin. Cambios de presentación limitados a
una clase de los nuevos Quiz; integración con portada, navegación y verificador.

**Tech Stack:** Astro/Starlight, plugin local starlight-quiz, Node 24, node:test.

**Spec:** `docs/superpowers/specs/2026-12-16-tests-dificiles-design.md`.

## Global Constraints

- Siete PDF, veinte preguntas por test: 7 de elección y 7 verdadero/falso.
- Conservar los 26 test y las 722 preguntas actuales, sus rutas e identificadores.
- Resultado previsto: 40 test y 1002 preguntas.
- Sin etiquetas visibles de «Correcta/Incorrecta» en los nuevos test.
- La respuesta válida no debe identificarse por ser la más larga: opciones
  de extensión y precisión comparables, sin relleno en distractores.
- Mantener colores existentes y estados textuales accesibles para lectores de pantalla.
- Los PDF originales no se copian ni publican.
- Sin nuevas dependencias salvo bloqueo demostrado y aprobación.
- Ejecución inline en proyecto actual/main aprobada posteriormente; commit y
  push expresamente solicitados al finalizar. Sin despliegue manual.

## Review Focus

1. Feedback oculto antes de enviar, también al navegar entre preguntas.
2. Todas las alternativas explicadas tras corregir, incluso si se responde bien.
3. Recarga, reinicio y navegación conservan/restablecen la visibilidad correcta.
4. Verdadero/falso no depende de adivinar absolutos ni reproduce el otro test.
5. Feedback con fórmulas, acentos o caracteres MDX no altera opciones ni claves.

## Archivos e interfaces

- Crear `sources/dificiles/{t1,t2,t3,t411,t412,t42,t5}.json`: contenido editorial.
- Crear `scripts/dificiles.mjs`: carga, validación y renderizado de bancos.
- Crear `scripts/dificiles.test.mjs`: contratos y regresiones.
- Modificar `scripts/generar-cuestionarios.mjs`: integrar generación y portada.
- Modificar `scripts/verificar-cuestionarios.mjs`: contraste compilado completo.
- Modificar `astro.config.mjs`, `package.json`, `README.md`: navegación y comandos.
- Modificar `packages/starlight-quiz/styles.css`: estado textual solo accesible,
  limitado a `.mp-quiz-dificil`; no ocultar el feedback ni modificar otros Quiz.
- Generar `src/content/docs/investigacion/dificil/<tema>.mdx` y
  `src/content/docs/investigacion/verdadero-falso/<tema>.mdx`.
- Crear `docs/cobertura-dificiles.md`: objetivos, ítems y referencias.

Cada banco tiene `{id,title,pdf,pageCount,tests}`; cada test tiene
`{id,title,route,mode,questions}`, con mode `eleccion` o `vf`.
Cada pregunta tiene `{id,type:"0",question,answers,key,answerExplanations,pages,topic}`.
`answers` y `answerExplanations` son arrays paralelos de 4 o 2 strings no vacíos.
`key` usa el convenio existente: un `2`, el resto `1`.
IDs de pregunta: `mp-hard-<tema>-<01..20>` y `mp-vf-<tema>-<01..20>`.
IDs de test: `mp-hard-<tema>` y `mp-vf-<tema>`.
Rutas según los dos directorios anteriores; ningún identificador existente cambia.

### Task 1: Contrato de banco y renderizado

**Files:** `scripts/dificiles.mjs`, `scripts/dificiles.test.mjs`, `package.json`.

**Interfaces:** Exportar `validateDificilTheme(theme, source): void`,
`loadDificiles(): Theme[]`, `renderDificilTest(theme,test,order): string`.
`source` es la entrada correspondiente de fuentes.json; la carga usa sus siete IDs.

- [x] Escribir pruebas con fixtures: rechazar 19/21 preguntas, opciones sin
  justificación, clave de longitud incorrecta, dos claves válidas, páginas fuera
  del PDF, rutas/IDs repetidos y modo no permitido. Exigir 10 verdaderas/10 falsas
  y cinco respuestas válidas por posición en cada test de elección.
- [x] Añadir prueba de renderizado: 20 Quiz con clase `mp-quiz-dificil`, sin
  título ordinal fijo; cada opción contiene su explicación en un blockquote
  indentado; referencias tras el separador global; escape de `<`, `{`, `&`, `[]`.
- [x] Ejecutar `node --test scripts/dificiles.test.mjs`; confirmar fallo por
  exportaciones ausentes, no por errores de sintaxis o fixtures inválidas.
- [x] Implementar contrato y renderizador reutilizando `escapeMdx`. Mantener
  `renderQuiz` original intacto. Usar `shuffle={false}`, `showCorrect={true}`.
- [x] Repetir pruebas hasta PASS; añadir el archivo nuevo al comando `npm test`.

### Task 2: Autoría y revisión de los siete bancos

**Files:** `sources/dificiles/*.json`, `docs/cobertura-dificiles.md`,
`scripts/dificiles.test.mjs`.

**Interfaces:** Consumir el esquema y `validateDificilTheme` de Task 1;
producir siete bancos completos, 14 test y 280 preguntas.

- [x] Comprobar hashes y páginas de los PDF originales frente a fuentes.json;
  revisar fuentes íntegras, imágenes/fórmulas relevantes y bancos previos.
  Si no están disponibles, pedirlos, no improvisar teoría.
- [x] Añadir prueba que exige siete bancos, dos test por banco, 20 ítems por test,
  280 IDs únicos y ningún enunciado normalizado idéntico a bancos anteriores.
  Ejecutarla y observar FAIL por bancos ausentes.
- [x] Preparar matriz de objetivos por tema antes de redactar: discriminar
  conceptos cercanos, aplicar límites y diagnosticar errores. Repartir ambos
  formatos sin duplicar la misma operación intelectual.
- [x] Redactar cada banco con 20 preguntas de elección y 20 afirmaciones V/F,
  todas las alternativas justificadas, con referencias precisas.
- [x] Revisar los 280 ítems contra PDF: solución única, alternativas plausibles,
  páginas justificadas, ausencia de pistas de longitud o vocabulario.
  En V/F comprobar proposición única y corrección concreta de las falsas.
  Revisión por otra persona/agente solo si el usuario autoriza delegación;
  de otro modo realizar una segunda pasada separada de la redacción.
- [x] Auditar longitud de opciones (sin explicaciones) por test de elección:
  registrar cuántas veces la válida es la más corta/intermedia/más larga.
  Revisar cada caso de válida marcadamente más detallada y cualquier tendencia
  sistemática a que la más larga sea válida. Corregir redacción sin quitar
  condiciones necesarias ni añadir relleno; comprobar también pistas de
  precisión, matices y concordancia gramatical, no solo contar caracteres.
- [x] Recalcular ejercicios numéricos con operaciones independientes y añadir
  assertions por ID/datos/valor esperado en `dificiles.test.mjs`.
- [x] Ejecutar `npm test`; exigir PASS y documentar alcance de revisión.

### Task 3: Integración y feedback accesible

**Files:** generador, configuración, CSS, MDX nuevos, README y pruebas de Task 1.

**Interfaces:** Consumir `loadDificiles` y `renderDificilTest`; no cambiar las
interfaces ni el contenido de Daypo/refuerzo.

- [x] Añadir pruebas que exigen 14 rutas nuevas enlazadas, totales 40/1002,
  orden de temas docente y dos grupos separados en navegación.
  Observar FAIL antes de integrar.
- [x] Integrar carga/generación y portada; mantener exactamente los MDX de los
  26 test existentes. Actualizar README y mapa editorial.
- [x] Aplicar a `.mp-quiz-dificil .sl-quiz-answer-status` la técnica `sr-only`
  existente, conservando el atributo hidden previo y aria-describedby.
  No usar display:none para el estado accesible; no alterar colores ni feedback.
- [x] Probar en navegador: antes de enviar no hay explicaciones; tras enviar
  aparecen las 4 o 2 explicaciones. Comprobar acierto/error, teclado, recarga,
  navegación a otra pregunta y reinicio; estado textual no visible pero accesible.
  Comprobar un test antiguo de elección, múltiple y huecos como regresión.
- [x] Si no hay navegador disponible, registrar prueba pendiente; no declarar
  verificada la interacción mediante simples búsquedas en HTML.
- [x] Ejecutar `npm test` y `npm run build`; exigir PASS.

### Task 4: Verificación integral y entrega

**Files:** verificador, pruebas y documentación.

**Interfaces:** Consumir los bancos nuevos y `extractQuizzesFromHtml` existente.

- [x] Extender verificador con assertions de 40 tests, 1002 preguntas,
  41 MDX y 42 HTML incluida 404. Exigir cada explicación de alternativa en el
  HTML compilado asociada a su opción, no agregada al texto de respuesta.
- [x] Comparar texto, opciones, claves y referencias de los nuevos ítems con
  HTML/manifiesto, comprobando 14 canonical, sitemap y enlaces de portada.
  Confirmar en `lib/manifest.ts` cómo expone feedback antes de usar sus campos.
- [x] Ejecutar `npm test`, `npm run build`, `npm run test:cuestionarios`;
  exigir exit 0. No resolver un fallo bajando conteos o quitando assertions.
- [x] Regenerar dos veces y comparar hashes de todos los archivos generados;
  comprobar hashes previos de sources/daypo.json, sources/refuerzo y los
  26 MDX originales. Excluir portada de la comparación de contenido antiguo.
- [x] Revisar diff para confirmar ausencia de PDF, dependencias generadas,
  secretos y cambios ajenos. Registrar limitaciones reales.
- [x] Entregar resumen y resultados; solicitar autorización de commit/push si
  no se ha concedido para esta nueva ampliación. No desplegar Cloudflare.

## Autorrevisión del plan

Alcance y conteos contrastados: 722 + 280 = 1002; 26 + 14 = 40.
Explicación por opción aprovecha soporte actual del plugin sin otro motor.
Pruebas de contrato/editoriales cubren Review Focus 4 y 5; comprobaciones de
navegador en Task 3 cubren 1, 2 y 3. No se presupone que una compilación
demuestre el comportamiento interactivo o la corrección académica.
