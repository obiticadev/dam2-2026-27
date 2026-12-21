# Cuestionarios · Máster P

Proyecto estático de estudio del **Máster de Profesorado de Hostelería y
Turismo URJC**, preparado para `https://cuestionarios-master-p.pages.dev`.
Es una copia independiente de `otros/cuestionarios`: el original no se modifica.
Reutiliza Astro, Starlight y el plugin local `packages/starlight-quiz`.

**54 test, 1282 preguntas, 2 bloques.** Se mantienen los **12 test Daypo
(442 preguntas)** y los **14 test de refuerzo del temario (280 preguntas)**.
Se añaden **14 test difíciles de Investigación (280 preguntas)** y **14 test
difíciles de Diseño curricular (280 preguntas)**, con explicación por alternativa.
Portada con índice, navegación por
asignatura y un resultado/cronómetro independiente por test. Conserva preguntas
aleatorias, marcas de revisión y progreso local. Las opciones no se barajan,
para conservar cualquier referencia al orden de las respuestas de la fuente.
El progreso se guarda por página en el navegador, sin cuentas ni sincronización.

## Contenido

### Banco Daypo (sin modificaciones)

| Bloque | Unidad o tema | Preguntas |
| --- | --- | ---: |
| Diseño curricular | UD 1 · La FP en España | 23 |
| Diseño curricular | UD 2 · Niveles de concreción curricular | 29 |
| Diseño curricular | UD 3 · Situaciones competenciales | 25 |
| Diseño curricular | UD 4 · Criterios de evaluación y resultados de aprendizaje | 48 |
| Diseño curricular | UD 5 · Ordenación de contenidos | 39 |
| Diseño curricular | UD 5 y UD 6 · Ordenación de contenidos y ABP | 51 |
| Diseño curricular | UD 7 · Evaluaciones | 30 |
| Investigación educativa | T1 · Naturaleza de la investigación educativa | 29 |
| Investigación educativa | T2 · El proceso de investigación y fuentes | 31 |
| Investigación educativa | T3 · Modelos de investigación | 40 |
| Investigación educativa | T4 · Recogida de información y análisis de datos | 64 |
| Investigación educativa | T5 · Informe de investigación y divulgación de resultados | 33 |
| **Total** | **12 test** | **442** |

Se conservan los **dos test de UD 5**, incluido el que combina UD 5 y UD 6:
no se fusionan ni se eliminan preguntas coincidentes entre test.

### Diseño curricular · Nivel difícil

Ampliación del **21 de diciembre de 2026**, sin modificar los test Daypo de
Diseño curricular. Se analizó el material docente de los **siete módulos** de la
asignatura (apuntes, lecturas, fichas de actividad, la presentación de apoyo
jurídico, la nota del Cedefop, la guía de programación de Cantabria y el
Catálogo Nacional de Estándares). Dos test por módulo, **20 preguntas cada uno,
280 en total**: uno de elección y otro de verdadero/falso (ampliación del mismo día).

| Módulo | Elección | V/F |
| --- | ---: | ---: |
| M1 · La Formación Profesional en España | 20 | 20 |
| M2 · Niveles de concreción curricular | 20 | 20 |
| M3 · Competencias, programación y diseño de aprendizaje | 20 | 20 |
| M4 · Resultados de aprendizaje, criterios y orientaciones | 20 | 20 |
| M5 · Ordenación y secuenciación de contenidos | 20 | 20 |
| M6 · Metodologías activas: ABP, problemas y aula invertida | 20 | 20 |
| M7 · La evaluación: tipos, regulación e instrumentos | 20 | 20 |

- V/F: diez verdaderas y diez falsas por test, sin alternancia fija ni rachas
  de más de tres iguales. Las falsas cambian un matiz, un dato o una atribución;
  la explicación da la formulación correcta.
- Elección: cuatro opciones, una válida. En total **840 explicaciones por alternativa**, ocultas
  hasta corregir (mismo formato y estilo visual que los difíciles de Investigación).
- Casos, distinciones y aplicación; cálculos de calificación por RA donde el
  material los trae. Dificultad editorial, no calibrada con resultados del alumnado.
- Cinco soluciones por posición en cada test. La válida es la más larga en unas
  3–4 preguntas por test, como ocurriría al azar; el resto es más corta,
  intermedia o empata. Lo comprueba `npm test`.
- Tras corregir se indica dónde repasar: archivo y página física del PDF
  (portada = 1) o número de diapositiva en la presentación `.pptx`.

Bancos editables: `sources/curricular/m01.json`…`m07.json`; nombres, extensión y
SHA-256 del material en `sources/curricular/fuentes.json`. Mapa por pregunta:
[`docs/cobertura-curricular.md`](docs/cobertura-curricular.md). Los archivos
docentes no se copian al proyecto. Identificadores nuevos: `mp-dc-*` (elección) y `mp-dcvf-*` (V/F).

### Investigación educativa · Refuerzo del temario

Se analizaron los **siete PDF de Descargas (175 páginas físicas)** y se
contrastaron con las 197 preguntas previas de Investigación. Por cada PDF hay
dos test nuevos de 20 preguntas: **A**, conceptos y conexiones; **B**, casos,
interpretación y detección de errores. Todos tienen cuatro opciones y una sola
respuesta correcta, explicación didáctica y páginas concretas del PDF para repasar.

| Tema / PDF | Test A | Test B | Preguntas nuevas |
| --- | ---: | ---: | ---: |
| T1 · Naturaleza de la investigación educativa | 20 | 20 | 40 |
| T2 · Proceso de investigación y fuentes | 20 | 20 | 40 |
| T3 · Modelos de investigación | 20 | 20 | 40 |
| T4.1.1 · Encuesta y cuestionarios | 20 | 20 | 40 |
| T4.1.2 · Técnicas cualitativas | 20 | 20 | 40 |
| T4.2 · Análisis de datos | 20 | 20 | 40 |
| T5 · Informe y divulgación de resultados | 20 | 20 | 40 |
| **Total** | **140** | **140** | **280** |

El mapa detallado de lagunas, refuerzos y referencias de las 280 preguntas está
en [`docs/cobertura-refuerzo.md`](docs/cobertura-refuerzo.md). Se priorizan
validación de cuestionarios, decisiones metodológicas, casos, interpretación
y cálculos descriptivos, no solo el reconocimiento de definiciones.
«Lagunas» significa contenidos menos ejercitados en el banco anterior, no un
diagnóstico de los conocimientos del usuario.

Fuentes docentes: Sergio Asunción Salmeán, **Investigación educativa aplicada
a las Ciencias del Turismo**, URJC, 2026–2027. Los nombres, páginas y hashes
SHA-256 de los PDF examinados están en `sources/refuerzo/fuentes.json`.
Los siete bancos de elaboración nueva están en `sources/refuerzo/`.
No son preguntas oficiales de examen ni proceden de Daypo.

**Las referencias usan páginas físicas del PDF**: la portada es la página 1.
Abre el archivo original en Descargas y ve a la página indicada tras corregir.
Los PDF no se copian al proyecto, no se enlazan mediante rutas personales y
no se necesitan para instalar, compilar o publicar el sitio.

Se evitan equivalencias engañosas: consistencia interna no equivale por sí
sola a validez, correlación no demuestra causalidad y los umbrales de ejemplos
no son normas universales. Los cálculos de varianza que siguen el ejemplo del
temario indican expresamente el divisor `n`.

Revisión editorial: las 280 preguntas se han contrastado con sus referencias
en una revisión independiente de su redacción; no sustituye una revisión del
profesorado. Se mantienen algunas preguntas de repaso próximas a conceptos ya
ejercitados y algunos distractores básicos: la dificultad no es uniforme.
Las preguntas se barajan en cada intento; no se presentan en el orden fijo
de sus identificadores de autoría.

### Nivel difícil y Verdadero/Falso difícil

Ampliación del **16 de diciembre de 2026**, sin sustituir el banco anterior.
Cada uno de los siete PDF tiene un test de cuatro opciones (una válida) y
otro de verdadero/falso: **20 preguntas por test, 280 nuevas en total**.
T4.1.1, T4.1.2 y T4.2 permanecen separados.

- **840 explicaciones por alternativa:** tras corregir se muestra por qué encaja
  cada opción o qué la invalida. En afirmaciones falsas se precisa el enunciado
  o alcance correcto. Antes de enviar permanecen ocultas.
- Referencias a páginas físicas del PDF tras corregir, sin publicar los archivos.
- Casos, conexiones, condiciones, interpretación y cálculos; no solo definiciones.
  La dificultad es editorial, **no una calibración con resultados del alumnado**.
- Opciones de extensión y precisión comparables. Se revisó que la válida no
  destaque sistemáticamente por ser la más larga; no se añade relleno.
- Cinco soluciones por posición en cada test de elección y diez afirmaciones
  verdaderas/diez falsas en cada V/F, sin secuencia alternante fija.
- Solo en los nuevos test se ocultan visualmente las etiquetas de acierto/error;
  se conservan colores, razonamientos y estados textuales accesibles.
  No se cambian el contenido ni el progreso de los test antiguos.

Bancos editables: `sources/dificiles/*.json`, con `answerExplanations`
paralelo a `answers`. Mapa por ítem y auditoría de longitud:
[`docs/cobertura-dificiles.md`](docs/cobertura-dificiles.md).
Se ha realizado una segunda revisión propia de contenido y referencias;
no es una revisión independiente del profesorado.

Comprobación de interacción en Chrome headless, con perfil temporal aislado:
los 14 test nuevos pasan ocultación/aparición de explicaciones, envío con
acierto/error, colores, estado textual visualmente oculto, teclado sin envío
automático, navegación, recarga y reinicio. Regresión Daypo de elección,
múltiple y cuatro huecos comprobada. No se han probado lectores de pantalla
reales, dispositivos móviles ni el despliegue de Cloudflare.

## Procedencia y límites

Fuente del banco original: [Mónica Antón (monicaantondiet) en Daypo](https://www.daypo.com/autores.php?t=637939).
Instantánea del **14 de diciembre de 2026**. Se revisó toda la paginación del
autor (184 entradas devueltas por el listado) y se seleccionaron únicamente
las 12 cuya descripción es `Máster Profesorado Hostelería y Turismo URJC`.
No se incluyen los test de Nutrición ni los de otras titulaciones.

- `sources/*.xml`: datos originales públicos, con opciones, claves y explicaciones.
- `sources/daypo.json`: banco estructurado, rutas e identificadores de procedencia.
- Cada página enlaza a su test original y atribuye su autoría.
- En el banco Daypo se conservan las claves, las explicaciones y las erratas del original
  (por ejemplo, «Vedadero»). No se han inferido soluciones ni añadido
  explicaciones de elaboración propia en ese banco. El refuerzo es independiente
  y sí contiene preguntas y explicaciones nuevas basadas en los PDF.
- La pregunta de relacionar teorías con autores de Investigación T1 se adapta a
  **cuatro huecos dentro de una única pregunta**, porque la plantilla no incluye
  flechas. Se muestran los autores disponibles; se mantienen las cuatro
  asociaciones originales. Hay que completar los cuatro huecos correctamente.
- La compilación no consulta Daypo: usa las páginas MDX incluidas en Git.
  La instantánea no se actualiza automáticamente.
- Las comprobaciones garantizan fidelidad a la fuente, **no la corrección
  académica de las soluciones de Daypo**. Contrasta dudas con el temario.
- Web de estudio no oficial, sin afiliación a la URJC ni a Daypo.
  **Antes de publicar el banco, comprueba que tienes autorización para
  reproducirlo. La atribución no sustituye el permiso.**

## Instalación y comprobación local

Con **Node 24** instalado, abre una terminal en `otros/cuestionarios-master-p`:

```sh
npm ci
npm test
npm run build
npm run test:cuestionarios
```

La compilación genera `dist/`. La verificación contrasta las **1282 preguntas**
compiladas, todas sus opciones, claves, explicaciones, citas de repaso, rutas
canónicas, sitemap y manifiesto con los bancos locales. `npm test` comprueba
también la distribución de 14 test de veinte preguntas, opciones/claves,
páginas dentro de cada PDF y ausencia de enunciados idénticos entre bancos.
Comprueba también los 14 test nuevos, sus 840 explicaciones por alternativa,
el equilibrio de soluciones y los cálculos fijados en pruebas independientes.
Los identificadores anteriores `mp-daypo-*` y `mp-ref-*` se conservan;
la nueva ampliación usa `mp-hard-*` y `mp-vf-*`.

Avisos no bloqueantes de la compilación actual: Starlight advierte de una
colección `i18n` vacía y de que no existe una página 404 personalizada (genera
la predeterminada). Astro también avisa de la futura retirada de
`markdown.smartypants`; se desactiva para conservar literalmente las comillas
de la fuente. Estos avisos no impiden compilar con las versiones del lockfile.

Detalle visual pendiente del banco Daypo: tras barajar preguntas,
el título fijo «Pregunta N» conserva la numeración de la fuente y puede
diferir del número del intento mostrado por el navegador de preguntas.
No afecta a las respuestas ni a la corrección. Los nuevos test de refuerzo
usan solo la numeración automática y no presentan esa discrepancia.

Para ver la compilación local:

```sh
npm run preview
```

Para desarrollo, sigue `AGENTS.md` (servidor en segundo plano).

### Regenerar las páginas desde la instantánea

```sh
npm run generate
npm test
npm run build
npm run test:cuestionarios
```

`generate` sobrescribe la portada, los 54 MDX y los tres mapas de cobertura a partir de
`sources/daypo.json`, `sources/refuerzo/*.json`, `sources/dificiles/*.json` y `sources/curricular/*.json`;
no descarga nada ni accede a Descargas. Los 40 MDX anteriores se reproducen
sin cambios.
Si quieres modificar contenido de forma permanente, cambia
el banco correspondiente y sus pruebas, no solo el MDX generado.
`PLANTILLA.mdx` sigue disponible como referencia de autoría y no se publica.

## Publicación manual con GitHub y Cloudflare Pages

El código se mantiene en GitHub. No se ha creado ningún recurso en
Cloudflare desde este proyecto; la configuración y el despliegue inicial
los realiza el usuario siguiendo los valores de esta sección.

### 1. Subir los archivos a GitHub

El repositorio existente tiene el remoto
`git@github.com:obiticadev/dam2-2026-27.git` y la rama `main`.
Desde la raíz de ese repositorio, revisa y añade **solo este proyecto**:

```sh
git status --short
git add otros/cuestionarios-master-p
git diff --cached --stat
git commit -m "Añadir cuestionarios Máster P"
git push origin main
```

Revisa el área de preparación antes del commit: si ya había archivos de otros
trabajos preparados, no los incluyas por accidente.
Sube `package-lock.json`, `packages/starlight-quiz/`, `sources/`, `scripts/` y
el contenido de `src/`. No subas `node_modules/`, `.astro/` ni `dist/`
(están excluidos por `.gitignore`). **No crees otro repositorio Git dentro de
esta carpeta** si vas a usar la configuración siguiente.

### 2. Rellenar el formulario de Cloudflare

En **Workers & Pages → Create application → Pages → Connect to Git**
(el texto puede variar), elige **Pages con integración Git**, no Workers.
Autoriza acceso al repositorio de GitHub y rellena:

| Campo del formulario | Valor |
| --- | --- |
| Proveedor Git | `GitHub` |
| Cuenta / propietario | `obiticadev` |
| Repositorio | `dam2-2026-27` |
| Nombre del proyecto | `cuestionarios-master-p` |
| Rama de producción / Production branch | `main` |
| Framework preset | `Astro` |
| Root directory / Directorio raíz | `otros/cuestionarios-master-p` |
| Build command / Comando de compilación | `npm test && npm run build && npm run test:cuestionarios` |
| Build output directory / Directorio de salida | `dist` |
| Variable de entorno: nombre | `NODE_VERSION` |
| Variable de entorno: valor | `24` |
| Comando de despliegue / Deploy command | **No aplica en Pages**; si lo exige, revisa que no estés creando un Worker |
| Variables secretas, bindings y funciones | Ninguno |
| URL prevista | `https://cuestionarios-master-p.pages.dev` |

`dist` es relativo al directorio raíz: **no pongas
`otros/cuestionarios-master-p/dist`**. Cloudflare instala las dependencias con
el lockfile antes del comando de compilación. No necesitas adaptador
Cloudflare, Wrangler ni GitHub Actions: es un sitio completamente estático.
La URL exacta depende de que el nombre del proyecto esté disponible en tu cuenta.
Si eliges otro nombre, actualiza la URL en `astro.config.mjs` y en
`scripts/verificar-cuestionarios.mjs` antes de compilar.

### 3. Limitar los despliegues a esta carpeta y a main

En **Settings → Build** o **Builds & deployments**:

| Ajuste | Valor |
| --- | --- |
| Production deployments | `main`, automáticos activados |
| Preview deployments | `None` |
| Build watch paths → Include paths | `otros/cuestionarios-master-p/*` |
| Build watch paths → Exclude paths | Vacío |

Quita el `*` global de Include paths si aparece. El filtro se escribe desde
la raíz del repositorio, no desde Root directory. En Pages un único `*`
incluye las subcarpetas. Cloudflare puede omitir el filtro ante pushes vacíos,
con 3000 o más archivos o con 20 o más commits.

### 4. Comprobar después de publicar

Abre la portada y un test de cada bloque. Resuelve una pregunta única,
una múltiple y la de relacionar de Investigación T1; comprueba la corrección,
el cronómetro y que el progreso se conserva al recargar. Comprueba que las
otras webs del repositorio no se han vuelto a configurar.

Referencias oficiales:
- https://developers.cloudflare.com/pages/configuration/build-configuration/
- https://developers.cloudflare.com/pages/configuration/build-watch-paths/
- https://developers.cloudflare.com/pages/configuration/branch-build-controls/
