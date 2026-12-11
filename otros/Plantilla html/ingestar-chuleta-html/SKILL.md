---
name: ingestar-chuleta-html
description: Usa esta skill al convertir apuntes, ejercicios, proyectos, enunciados o documentación en una chuleta HTML autocontenida del estilo de CHULETA.html de Desarrollo de Interfaces, o al incorporar bloques, mapas de tareas, índices o búsquedas a una chuleta creada con PLANTILLA.html.
---

# Ingestar contenido en la plantilla de chuleta

Abre [`../PLANTILLA.html`](../PLANTILLA.html) desde la carpeta de esta skill. Para una chuleta nueva, duplica ese HTML en el destino y cambia su `<title>`; el texto de portada y la cabecera inicial usan ese título. Para ampliar una chuleta existente, trabaja sobre su copia de trabajo: conserva sus anclas y las preferencias de la ruta. Entrega un único HTML que se abra directamente con `file://`, sin servidor, dependencias, fuentes externas ni peticiones en segundo plano.

## Proceso: Superpowers y Ponytail Ultra

1. **Diseño (Superpowers: `brainstorming`).** Activa Ponytail con `/ponytail ultra` o selecciona su nivel Ultra. Revisa las fuentes, la chuleta de destino y lo que el lector necesitará localizar. Ordena el material por tareas, síntomas y conceptos, no por el orden de los archivos fuente. Haz un inventario breve: fuente y versión, tema o caso, apartado de destino y dudas. Si hay contradicciones, indica qué documento y versión respaldan cada opción; no inventes una reconciliación. Pide decisión solo si falta información que cambie el objetivo o el contenido.
2. **Plan (Superpowers: `writing-plans`).** Divide la ingesta en bloques pequeños con un objetivo, anclas previstas y consultas reales de aceptación. Decide por adelantado qué ficha, tabla, aviso o ejemplo aporta algo. En Ultra, combina lo que se repita y enlaza la receta canónica; deja el plan en la sesión o un archivo temporal salvo que se pida un documento persistente.
3. **Implementación por bloques (Superpowers: `test-driven-development` y `executing-plans`).** Antes de editar, prueba las consultas y comprueba el fallo o el hueco esperado. Integra un bloque completo, prueba su índice, sus enlaces y sus búsquedas, y pasa al siguiente. Mantén juntos una receta y su código, con contexto, requisitos y qué verificar. No dupliques en `data-k` una frase que el mapa ya enruta correctamente. Si no están disponibles las skills de Superpowers o de Ponytail, aplica esta secuencia manualmente e indica la adaptación; no instales herramientas para una ingesta rutinaria.
4. **Revisión (Superpowers: `requesting-code-review` y `verification-before-completion`).** Revisa el HTML final con perspectiva de lector, corrige el bloque que falle y ejecuta otra vez la prueba global. Usa revisión independiente cuando el entorno y la autorización lo permitan. Comunica qué quedó comprobado y qué no, incluyendo ejemplos cuyo lenguaje o entorno no se pudo ejecutar.

## Contrato del HTML

- Inserta contenido entre `INICIO DE LOS BLOQUES` y `FIN DE LOS BLOQUES`, dentro de `<article>`. Cada `section.block` tiene un único `h2` inicial; el `h3` abre un apartado y el `h4` un detalle. Los encabezados y el contenido de cada apartado deben ser hermanos directos dentro de la sección: el buscador toma los hermanos siguientes hasta el siguiente `h2`–`h4`. No metas encabezados indexables en contenedores, tablas ni `<details>`. Usa `h5` para rótulos locales si hacen falta.
- Pon un `id` único y estable a cada `h2`–`h4` que deba aparecer en el índice. Usa slugs como `revisar-valvula`. `<span class="num">` solo añade numeración visual; los atajos `1`–`9` siguen el orden real de los bloques. `style="--h:#0f766e"` fija el acento de un bloque. Usa texto y marcado en línea sencillo en los títulos (`code`, `em`); evita enlaces, botones o marcado activo dentro de ellos, porque se reutilizan en la cabecera, el índice y los resultados.
- `data-k` es opcional: pon pocas expresiones que un lector buscaría y que no estén ya en título, cuerpo o mapa. Para un mapa de tareas o síntomas, usa `table[data-busqueda="mapa"]` y enlaza las filas a anclas reales: su texto alimenta el apartado de destino en la búsqueda por relevancia. La búsqueda literal conserva la fila donde fue escrita. Marca uno o dos encabezados con `data-busqueda="entrada"` para ofrecer rutas útiles cuando una búsqueda no devuelve nada.
- Usa `.ficha` con `.ficha-t` y `dl` para una consulta rápida; `.table-scroll` para tablas con encabezados; `.note.key`, `.note.err`, `.note.ok` y `.note.go` para idea, error, comprobación y acción. En las notas sigue la estructura `aside > svg[aria-hidden="true"] + b + p`. Usa `.ilustracion` con `figcaption` para un esquema necesario. No conviertas todos los párrafos en avisos.
- Para código copiable usa `figure.snippet > figcaption + pre > code`. En `figcaption` identifica lenguaje (`.lang`, opcionalmente `.programacion` o `.marcado`), archivo (`.fname`) y tipo (`.kind.k-file`, `.k-frag`, `.k-pseudo` o `.k-ref`). En la figura, `.is-file`, `.is-pseudo` e `.is-ref` distinguen esos tipos si procede. Escapa `&`, `<` y `>` en el orden indicado; las clases `.hljs-*` son estilos para marcado en línea y no cargan ningún resaltador. Añade `.readme-template` a la figura para previsualizar y copiar Markdown simple (títulos 1–3, párrafos, listas y tablas); no es un procesador Markdown completo.

Fragmento de referencia para adaptar, no datos que deban quedarse en la base:

```html
<section class="block" style="--h:#0f766e">
  <h2 id="diagnostico"><span class="num">1</span>Diagnóstico</h2>
  <h3 id="mapa-tareas" data-busqueda="entrada">Mapa de tareas</h3>
  <div class="table-scroll">
    <table data-busqueda="mapa">
      <thead><tr><th scope="col">Si ves…</th><th scope="col">Consulta</th></tr></thead>
      <tbody><tr><td>Presión irregular</td><td><a href="#revisar-valvula">Revisar la válvula</a></td></tr></tbody>
    </table>
  </div>
  <h3 id="revisar-valvula" data-k="revisión del cierre">Revisar la válvula</h3>
  <p>Identifica el modelo y consulta los valores de referencia de su ficha.</p>
  <div class="ficha">
    <p class="ficha-t">Ficha rápida</p>
    <dl><dt>Qué registrar</dt><dd>Modelo y valor observado.</dd></dl>
  </div>
  <figure class="snippet">
    <figcaption><span class="lang">Texto</span><span class="fname">registro.txt</span><span class="kind k-frag">Fragmento</span></figcaption>
    <pre><code>Modelo:
Valor observado:</code></pre>
  </figure>
</section>
```

## Cuándo adaptar la búsqueda

**Contenido, luego vocabulario, luego algoritmo.** Por defecto, no escribas un índice manual: el árbol de encabezados construye el índice lateral; `buildMap()` y `runFind()` construyen el mapa de texto literal y sus rangos; `buildIndex()` prepara el vocabulario y los campos de los apartados para `parseQuery()` y `searchSections()`. Los tres se crean a partir del HTML de esa copia, sin exportar datos aparte.

1. Si una búsqueda por tarea o síntoma falla, corrige el título, la ubicación del cuerpo, el mapa o `data-k`. Añade un equivalente local en `data-k` si solo vale para un apartado. En `SINONIMOS` añade grupos de equivalencias globales, una línea por grupo, términos de una palabra en minúsculas y sin tildes; no hagas cadenas ni rellenes la tabla con erratas. Usa expresiones de varias palabras en el mapa o en `data-k`.
2. Si el corpus exige distinguir otra clase de símbolo o identificador, prueba primero el soporte actual. Para modificarlo, cambia la normalización o `TOKEN`/`words()` de forma compartida entre indexación y consulta. Mantén la alineación de posiciones que usa el resaltado. Si admites consultas de un solo carácter, revisa los umbrales de ejecución, contador, salto y presentación en `runFind()`, `drawCount()`, `stepMatch()` y `drawRes()`.
3. Si hace falta un índice o algoritmo distinto por una necesidad comprobada, documenta las consultas que fallaban y qué debe ocurrir. Deja `searchSections(q, typing)` como entrada de relevancia: devuelve `{ hits, fixes, concepts }`. Cada resultado aporta el encabezado `n`, la unidad indexada `u`, el tipo `tier` y las variantes `via`; `drawRes()` crea el extracto con `excerpt(u, concepts)`. Usa `buildIndex()` para preparar campos o índices adicionales y `RANK` para ajustar relevancia. Mantén independiente la búsqueda literal y el índice de navegación; verifica que escribir no mueve el texto. No añadas un segundo motor si una mejora local resuelve los casos.

## Comprobación antes de entregar

- Tras cada bloque y antes de entregar, ejecuta `python3 validar_chuleta.py RUTA/CHULETA.html` desde la carpeta de esta skill (solo biblioteca estándar). Comprueba el contrato: marcadores, `section.block` con un `h2` inicial, encabezados como hijos directos, anclas únicas, enlaces internos, filas del mapa, estructura de `figure.snippet` y `aside.note`, recursos externos y formato de `SINONIMOS`. Corrige todos los `ERROR`; revisa cada `AVISO` y deja solo los intencionados (por ejemplo, un encabezado sin `id` que no debe indexarse). No sustituye a la prueba en el navegador de los puntos siguientes.
- Cada ancla es única; los enlaces internos llegan; el bloque y sus `h3`/`h4` aparecen en el índice y la cabecera se actualiza al navegar. Prueba abrir con un fragmento, saltar desde el índice y usar Atrás/Adelante.
- Por bloque, prueba una tarea o síntoma, título o palabra clave, búsqueda sin tilde, una errata relevante, un literal de código si aplica y una consulta sin resultado. Comprueba el apartado esperado y que una búsqueda del texto de un hijo no se atribuye al padre. Si hay sinónimos, prueba un equivalente y una consulta cercana que no deba activarlo.
- Abre el resultado sin conexión en escritorio y móvil. Prueba panel fijo y flotante, modo claro y oscuro, teclado, recuento y saltos de coincidencias, copia de código (o selección cuando se deniega el portapapeles), vista Markdown e impresión si esos componentes se usan. Revisa contraste, saltos de línea, tablas y bloques de código con contenido largo. Comprueba que no hay errores de JavaScript ni enlaces rotos.
- Verifica que el contenido publicado no incluye datos privados ni presenta una inferencia como hecho. Distingue archivo completo, fragmento, pseudocódigo y referencia. No dejes consultas, datos de prueba o apartados vacíos en la entrega.
