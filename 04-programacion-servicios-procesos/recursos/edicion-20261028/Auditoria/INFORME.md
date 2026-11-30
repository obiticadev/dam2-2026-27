# Informe de descarga, fidelidad y verificación — PSP

[Inicio](<../LEEME.md>)

## Descarga

- **Aula:** <https://aulavirtual3.educa.madrid.org/ies.alonsodeavellan.alcala/course/view.php?id=783>, descargada el 2026-10-28 con `descarga-aula/descargar.py` (sesión iniciada por el propietario en un navegador aislado; no se guardaron contraseñas, cookies ni perfiles). Solo peticiones GET.
- **17 actividades detectadas, 15 descargadas.** Omitidas por ser de tipo no compatible: «Foro general y avisos» y «Reunion BigBlueButton».
- **Secciones:** «Curso 2026-2027» (UT1 y UT2 en eXeLearning), «UT-1 Procesos» (ejemplos, teoría extra y ejercicios) y «PROGRAMACIÓN MULTIHILO» (teoría, presentación, carpeta de estados, enunciados y soluciones).
- **Segunda pasada:** el descargador solo guardó la portada de los paquetes eXeLearning UT1 y UT2. Se copiaron después completos y sin modificar (UT1: 73 URL; UT2: 72 URL; 0 errores) en `00_Originales/eXeLearning`.
- El índice generado por el descargador lleva el título «Desarrollo de interfaces» porque está fijo en el programa. No afecta al contenido.

## Qué contiene la edición de estudio

| Documento | Origen | Tratamiento |
|---|---|---|
| UT1/01 Apuntes del aula | eXeLearning UT1 (10 páginas HTML) | Conversión desde el HTML original; código de las 8 capturas transcrito bajo cada imagen |
| UT1/02 Teoría extra | PDF de 14 páginas (LibreOffice) | Transcripción; 13 figuras extraídas; enlaces recuperados de las anotaciones del PDF |
| UT1/03 Ejemplos | `tm01a_Procesos.zip`, `Psp.zip` | 46 `.java` y `myfile.txt` copiados; índice comentado |
| UT2/01 Apuntes del aula | eXeLearning UT2 (5 páginas HTML) | Conversión; definiciones emergentes como «[definición: …]»; código de capturas transcrito |
| UT2/02 Programación multihilo | PDF de 61 páginas (impresión web de FP a distancia) | Transcripción revisada; 22 figuras informativas |
| UT2/03 Presentación | PDF de 66 diapositivas (Keynote) | Imagen completa de cada diapositiva y transcripción de texto, código, consolas, tablas y diagramas |
| UT2/04 Ejercicios | 6 enunciados PDF (3 dentro de un ZIP) | Transcripción íntegra |
| UT2/05 Código y soluciones | 4 proyectos ZIP/RAR | 18 `.java` reproducidos completos, con resultados de ejecución |

## Correcciones de presentación, no de contenido

- Párrafos reconstruidos (el PDF parte las líneas), listas recuperadas (las viñetas eran gráficos), tablas rehechas en Markdown y bloques de código con lenguaje.
- Eliminados: cabeceras y pies de impresión («PSP02_Contenidos», URL, «N of 61», fecha), la marca de agua diagonal «© Iñaki Martín», el botón «Toggle content» y botones sin contenido («Enviar», «Mostrar Información»).
- Rótulos genéricos repetidos de eXeLearning («Texto», «Introducción», «Definición») renombrados para que los encabezados sean únicos y enlazables.
- Fotografías puramente decorativas de FP a distancia (personajes de los casos prácticos, logotipo del ministerio y fotos de stock) no se incluyen como figura. Están identificadas en el anexo de licencias de ese documento.
- **No** se han corregido erratas ni código. Ejemplos de defectos del original que se conservan: `public void synchronized`, `ArrayList<String buffer`, `getName( String nombre )` documentado como `void`, el segundo «Indeterminismo» de la diapositiva 5 y `poner()` sin `buffer.add(...)` en la diapositiva 41.

## Cotejo de texto con los originales

Comparación automática de palabras (3 letras o más) de cada original frente a su Markdown. Detalle en [VERIFICACION.json](<VERIFICACION.json>).

| Destino | Cobertura | Diferencias explicadas |
|---|---|---|
| UT1/01 | 99,8 % | Rótulos «Texto» y `&nbsp;` del HTML |
| UT2/01 | 99,9 % | «Forma2» → «Forma 2»; rótulo «Texto» |
| UT1/02 | 99,9 % | «h ttp» partido en el PDF |
| UT2/02 | 99,3 % | «plugin» de las 61 cabeceras de impresión; botón «Enviar»; cabecera «Datos del recurso» |
| UT2/03 | 99,95 % | «METODOS/DESCRIPCION» escritos con tilde en las tablas |
| UT2/04 | 100 % | — |

Además se revisaron visualmente contra la imagen de su página: las autoevaluaciones de FP a distancia, el ejercicio de relacionar `sleep()`, la tabla de licencias y las diapositivas con tablas, diagramas, consolas o código en columnas (3, 4, 10, 11, 20, 28, 37, 41, 45, 46, 50, 59, 60, 62 y 66).

**Enlaces locales:** 222 comprobados, todos existentes.

## Límites reales

- **FP a distancia (UT2/02):** la impresión no conserva las URL de los enlaces ni los adjuntos de código («Código para…», 0,01 MB). Los ejemplos de código solo aparecen como miniaturas ilegibles: se conservan como imagen y no se transcriben. Las autoevaluaciones no traen solución.
- **Presentación (UT2/03):** la tabla «Diferencias entre sleep() y wait()» de la diapositiva 66 es una imagen dentro del PDF; se transcribió a partir de una renderización a 300 ppp.
- **Código:** los 7 proyectos compilan con `javac --release 17` (JDK 25.0.5). Se ejecutaron en Linux `EstadosHilos`, `Raton`, `Heladeria2627` y `GallinasBuitre202526`. No se ejecutaron los ejemplos de procesos que lanzan programas de Windows ni el «Ejemplo base hilo», que crea hilos sin fin. Un ejemplo no impartido (`C09_procesWithInputOutpuStream`) se probó sin entrada y terminó con `NoSuchElementException`, como corresponde a un programa interactivo.
- No se descargaron ni comprobaron las páginas externas enlazadas. No se infiere ningún alcance de examen. La única indicación del profesor sobre el examen es que `Executor` «no se pedirá en el examen» (apuntes del aula, UT2).

## Originales y trazabilidad

`00_Originales` no se ha modificado. `VERIFICACION.json` registra el SHA-256 de cada original y de cada archivo de la edición de estudio.
