# Verificación local · 15 de diciembre de 2026

## Evidencia

- Node.js 24.20.0 en Windows; Slidev 53.4.0; Vue 3.5.47.
- Instalación reproducida con `npm ci --ignore-scripts`: 687 paquetes. npm se invocó con su `npm-cli.js` existente en el almacén local de pnpm porque no estaba en el PATH; no se instaló un gestor global.
- `npm run build` / CLI equivalente con `--without-notes`: **correcto**.
- `npm run check`: **correcto**. Test de contenido y test de navegador completos.
- Navegador: Microsoft Edge instalado, controlado por Playwright, headless.
- **30 pantallas comprobadas**: diez diapositivas en 1600×900, 1280×720 y 844×390.
- **0 hallazgos** de desbordamiento, solapamiento textual, texto apagado por opacidad o contraste calculado insuficiente en el contenido comprobado.
- **0 errores JavaScript, 0 avisos de consola registrados, 0 respuestas HTTP fallidas y 0 solicitudes remotas de recursos** durante el recorrido.
- Fuentes locales Bebas Neue y Manrope cargadas.
- Navegación con flechas en ambos sentidos: 3→4→3 y 6→7→6.
- Enlaces del cierre al anexo y vuelta: 9→10→9. Enlace accesible por foco con contorno visible.
- Movimiento reducido: sin animaciones activas en las diez pantallas.
- Movimiento normal en 1, 2, 4 y 7: animaciones finitas verificadas, duración total <=2.2 s, sin bucles.
- Build sin documentos de preparación, directorio de guiones ni bloques completos del discurso; comprobadas además tres frases privadas distintivas.
- Capturas de las diez pantallas revisadas visualmente; nueva inspección de portada, pantalla 3, pantalla 4 y móvil tras las correcciones.

Las evidencias generadas están en `.qa/`: `report.json`, capturas `desktop-*`, `laptop-*`, `mobile-*`, `motion-*`, registro de build y `audit.json`. La carpeta está ignorada por Git.

## Correcciones demostradas por las pruebas

El test estático falló primero por ausencia de la presentación y después pasó con diez pantallas y reparto 3/3/3. Los guiones contienen 175, 183 y 191 palabras inglesas, respectivamente.

El test visual falló antes de corregir las distancias al pie, la separación de fecha y mes, la opacidad del subtítulo y la referencia de película, y el tamaño de titular de portada impuesto por el tema. Se corrigieron los estilos de origen, sin desactivar las aserciones; el recorrido completo pasó después.

## Revisión independiente de cierre

Sin incidencias críticas. La revisión encontró una fecha incorrecta en el guion de Rubén: su incorporación al complot fue en **1604**, no 1605. Se contrastó con la biografía institucional de UK Parliament y se corrigió. Se añadió una comprobación de regresión, observada primero en rojo con la fecha anterior; no cambia el número de palabras ni las diapositivas.

**Mejora menor aplazada:** la aserción genérica de privacidad solo exige que falte al menos una frase larga por bloque, por lo que no detectaría todas las filtraciones parciales posibles. Las tres frases privadas designadas se comprueban por separado. La revisión independiente comparó además 35 frases largas con el build normalizando puntuación, sin encontrar coincidencias ni documentos privados publicados. No hay una filtración detectada en la entrega actual; conviene reforzar ese test antes de futuros cambios en la forma de incluir guiones.

La revisión valida el uso local en clase tras corregir la fecha; no es una aprobación para producción online ni sustituye las comprobaciones humanas indicadas abajo.

Tras la corrección: regresión estática y `npm run check` completos **correctos de nuevo**, con 30 pantallas sin hallazgos. El revisor no pudo reabrir Britannica por una respuesta 403; durante la implementación sí se había recuperado y leído el artículo completo. No se afirma una segunda verificación independiente de esa página.

## Auditoría de dependencias

La configuración heredada inicialmente produjo ocho avisos. Actualizar Slidev 53.0.0→53.4.0, Vue 3.5.44→3.5.47 y DOMPurify 3.4.17→3.5.1 eliminó los avisos asociados a DOMPurify/Monaco de esa instalación.

La auditoría final conserva **cinco avisos altos, cero moderados y cero críticos**: `image-size`, `pptxgenjs`, `@slidev/client`, `@slidev/export` y `@slidev/cli`. Los avisos agregados se remontan al análisis de imágenes de la dependencia de exportación PPTX. La corrección automática propuesta suponía bajar a otra versión mayor de Slidev; no se ha aplicado. No se ofrece PPTX, no se importan imágenes de terceros y los servidores se limitan a localhost. No es una certificación de ausencia de riesgos: revisar antes de publicar o procesar contenido no confiable.

## Alcance y límites

- Las fuentes se han leído y la cobertura del README se ha revisado manualmente en `FUENTES.md`; los tests no verifican la verdad histórica.
- No se ha ensayado con los ponentes ni en el proyector del aula. Cada persona debe validar sus opiniones y medir 90–120 segundos con pausas.
- No se ha probado Safari, Firefox, un lector de pantalla ni un teléfono físico. Móvil horizontal se ha comprobado con viewport de Chromium, no mediante emulación táctil completa.
- Contraste calculado sobre los fondos del contenido; no equivale a una auditoría WCAG integral ni garantiza legibilidad desde la última fila.
- Guiones fuera del sitio generado; siguen siendo archivos accesibles para quien tenga acceso al repositorio o a la carpeta completa.
- Impeccable: instrucciones y guías upstream consultadas; motor, hook y detector no ejecutados. Ilustraciones SVG originales, sin imágenes raster ni activos generados por IA.
- No se ha modificado Halloween ni el README de la tarea. No se ha publicado, hecho commit ni push.
