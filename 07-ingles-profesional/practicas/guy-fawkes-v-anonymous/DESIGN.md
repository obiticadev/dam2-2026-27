# Identidad visual

## Direction contract

**THESIS:** Un mismo rostro atraviesa tres contextos sin convertirlos en equivalentes. Rechaza tanto el cuento infantil de Halloween como el terminal hacker verde.

**OWN-WORLD:** Cartel cinematográfico y dossier visual: carbón, marfil y rojo escarlata; máscara lineal original, cortes diagonales y estructura tipográfica fuerte. Sin tarjetas redondeadas, neón ni fotos de relleno.

**STORY:** La clase distingue persona, personaje y colectivo. La secuencia 1605 → ficción → protesta hace visible el cambio de significado; la comparación cierra el recorrido.

**FIRST VIEWPORT:** Título monumental a la izquierda; máscara marfil recortada sobre un campo rojo a la derecha; debajo, tres estaciones con nombre y naturaleza. La primera estación incluye el contexto histórico para no gastar una diapositiva solo en portada.

**FORM:** seed: none (pinned). Diseño aprobado: “estética cinematográfica”, “nueve diapositivas visuales y un anexo de fuentes”, secuencia y reparto definidos en el spec. Revisión e implementación de escenas 2, 5 y 7 con Impeccable 4.13.16 (motor 0.1.51); identidad roja de la 4 conservada.

**FINISH:** "unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance"

## Tokens y reglas

- Fondo oscuro `#191a1b`, texto marfil `#f5f0e5`, secundario oscuro `#c9c4ba`.
- Fondo claro `#f5f0e5`, texto carbón `#191a1b`, secundario `#59564f`.
- Rojo de superficie `#a92331`; acento claro sobre oscuro `#ff8b89`.
- Bebas Neue para titulares; Manrope Variable para lectura, pies y datos.
- Canvas 1100 × 618.75; margen 54 px; contenido por encima de y=548; pie a 580.
- Display 64–96 px, cuerpo 21–24 px, detalles 15–17 px, pie 11 px.
- Una jerarquía clara por pantalla: titular, figura o estructura, conclusión. Sin etiquetas superfluas encima de titulares.
- Firma de movimiento: trazado de máscara y revelado de campo rojo al entrar; cronología y conexiones se dibujan una sola vez. Entradas 0.6–1.2 s, escalonado hasta 1.5 s, sin bucles.
- Escenas 2/5/7: luz que descubre el sótano y mecha que se apaga; haz de vigilancia seguido de censura; seis participantes equivalentes que se conectan desde distintos orígenes. Secuencias finitas de hasta 1.64 s. Cada conexión normaliza su propio path y termina sin guiones.
- Movimiento reducido: sin animaciones ni transiciones; contenido completamente visible. Ninguna información exige clics de revelado.
- Foco visible y enlaces subrayados. La separación historia/ficción/colectivo se expresa con palabras, no solo colores.

## Activos

SVG originales en componentes y favicon; sin imágenes raster, stock ni imágenes generadas. Fuentes autoalojadas por el build de Fontsource; licencias en los paquetes.

`CellarArt.vue`: bóveda, tres barriles abombados con aros curvos y luz localizada. `SurveillanceArt.vue`: franja panorámica con cámara, ciudad y figura censurada; sustituye la marca de agua de la 5, cuyo titular pasa a 76 px para conservar todo el texto. `NetworkArt.vue`: seis rostros anónimos con igual peso, sin nodo central privilegiado. Las ilustraciones son decorativas; las distinciones históricas siguen expresadas en texto.

Verificación: `scripts/check-scenes.mjs` comprueba 18 vistas de las tres escenas con movimiento normal/reducido; `scripts/check-presentation.mjs` conserva las 30 vistas del conjunto, navegación, contraste y privacidad. Evidencia local en `.qa/scenes/`, incluidos fotogramas de Impeccable.
