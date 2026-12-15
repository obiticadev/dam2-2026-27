# One mask. Three meanings.

Presentación Slidev en inglés sobre **Guy Fawkes, V de V for Vendetta y Anonymous**, preparada a partir de [la actividad](../../tareas/speaking-guy-fawkes-v-anonymous/README.md).

**Nueve diapositivas principales + una de fuentes.** La presentación cubre la actividad; los guiones añaden valoraciones personales propuestas, sin sustituir los hechos. Diseño editorial cinematográfico, SVG originales, fuentes locales y animaciones breves sin sonido.

## Abrir

Node.js >=22.12 compatible y npm:

```bash
npm ci --ignore-scripts
npm run dev
```

Abrir **http://localhost:3032**. Flecha derecha / espacio: siguiente. Flecha izquierda: anterior. `O`: vista general. Usar el botón de pantalla completa de Slidev. Sin revelados intermedios: una pulsación avanza una diapositiva. Los relevos 3→4 y 6→7 llevan una transición lateral.

En este equipo Node está disponible pero npm no está en el PATH. Con las dependencias entregadas ya instaladas, también puedes abrirlo directamente, sin reinstalar ni mezclar gestores:

```bash
node node_modules/@slidev/cli/bin/slidev.mjs --port 3032
```

Para build, el equivalente es `node node_modules/@slidev/cli/bin/slidev.mjs build --without-notes`; para preview, `node node_modules/vite/bin/vite.js preview --host 127.0.0.1 --port 4175 --strictPort`. No usar otro gestor para reinstalar automáticamente sobre esta carpeta.

El build incluye fuentes e ilustraciones: una vez servido no necesita recursos externos. Los enlaces a fuentes sí requieren Internet si se abren. No abrir `dist/index.html` con doble clic; usar preview.

## Reparto y ensayo

| Ponente | Diapositivas | Guion | Palabras de discurso |
|---|---|---|---|
| Rubén | 1–3 · historia | [RUBEN.md](./guiones/RUBEN.md) | 175 |
| Dani | 4–6 · ficción | [DANI.md](./guiones/DANI.md) | 183 |
| Oliver | 7–9 · colectivo y cierre | [OLIVER.md](./guiones/OLIVER.md) | 191 |

Objetivo: **90–120 segundos por persona, 4:30–6:00 total**, incluyendo pausas y relevos. Los tiempos se ajustan ensayando: el número de palabras no garantiza la duración.

Cada guion separa discurso inglés, indicaciones españolas, pronunciación y significado. **Las opiniones son propuestas: cada uno debe cambiarlas si no le representan.** No están memorizadas ni validadas por los ponentes. Se usa la película de estreno comercial **2006**, no una mezcla de acontecimientos del cómic y la película.

La 1 incorpora la introducción; la 6 compara Fawkes y V; la 9 compara los tres y cierra. El enlace **Explore our sources** abre el anexo 10, fuera del tiempo principal, con vuelta al cierre. No hace falta leer la lista durante la exposición.

## Qué pide la actividad y dónde está

[FUENTES.md](./FUENTES.md) conserva seis fuentes consultadas, sus matices y una matriz que localiza las cinco preguntas y los siete ejes comparativos del enunciado. Se distingue historia, ficción e interpretación. No se incluyen las anécdotas no verificadas del README original.

Las torturas y la muerte se tratan sin detalles gráficos. No se afirma que Fawkes usase la máscara moderna, que fuese el líder del complot o que compartiese los objetivos de V. Anonymous se describe como colectivo descentralizado, no como una organización con portavoz único.

## Build y comprobación

```bash
npm run build
npm run preview
```

Preview: **http://127.0.0.1:4175**. Con ese servidor activo, en otra terminal:

```bash
npm run check
```

El test estático se puede ejecutar por separado con `npm run check:content`. Las pruebas de navegador comprueban diez diapositivas en 1600×900, 1280×720 y 844×390, geometría, contraste calculado, fuentes, navegación, enlaces internos, foco, movimiento reducido, animaciones finitas, recursos locales y ausencia de guiones en `dist/`. Generan capturas y `.qa/report.json`, ignorados por Git.

En Windows se usa **Microsoft Edge instalado**; no hace falta descargar Chromium. En otros sistemas, instalar Chromium de Playwright o indicar `CHROMIUM_PATH` con un navegador compatible. `SLIDEV_URL` permite probar otro puerto de preview.

Es una presentación **16:9**, no una web de lectura vertical. En móvil usar horizontal. Las pruebas no sustituyen una comprobación en el proyector real ni una revisión con lector de pantalla.

## Publicación y seguridad

**No se ha publicado.** Para alojarla se sube solo `dist/`. Nunca subir toda la carpeta: guiones, documentación, pruebas y `node_modules/` no forman parte del sitio. El build usa `--without-notes`; los guiones tampoco están en notas ni en `public/`.

### Cloudflare Pages

- Proyecto: `ingles-presentacion-2`; URL prevista `https://ingles-presentacion-2.pages.dev` (sujeta a disponibilidad).
- Repositorio: `obiticadev/dam2-2026-27`; rama de producción: `main`.
- **Root directory:** `07-ingles-profesional/practicas/guy-fawkes-v-anonymous`
- **Build command:** `npm run build`; **Build output directory:** `dist`; preset: `None`.
- Variables: `NODE_VERSION=24`, `PLAYWRIGHT_SKIP_BROWSER_DOWNLOAD=1`.
- En **Settings → Build → Build watch paths**, sustituir el include `*` por `07-ingles-profesional/practicas/guy-fawkes-v-anonymous/*`; excludes vacíos. Este filtro es relativo a la raíz del repositorio e incluye subcarpetas.

La carpeta raíz determina qué proyecto se compila; el filtro determina qué cambios disparan el despliegue. Pages seguirá teniendo acceso al repositorio, pero solo publicará el directorio de salida.

Los nombres de pila de los ponentes son visibles. La privacidad de los guiones significa que no entran en el sitio generado, no que un repositorio público o un servidor de desarrollo abierto los mantenga privados.

Se han actualizado Slidev a **53.4.0**, Vue a **3.5.47** y DOMPurify a **3.5.1** en este proyecto, dejando Halloween intacto. La auditoría conserva **cinco avisos altos transitivos** en la cadena `image-size → pptxgenjs → Slidev`. No se ofrece exportación PPTX ni se procesan imágenes de terceros; esto limita el uso de esa ruta, pero no equivale a certificar seguridad. No se ha forzado un downgrade mayor ni una sustitución incompatible. Usar los servidores solo en localhost y volver a revisar `npm audit` antes de publicar.

## Archivos principales

- `slides.md`: contenido público.
- `style.css`, `slide-bottom.vue`: diseño, transiciones y pie.
- `components/`: máscara y red SVG originales.
- `guiones/`: tres discursos privados de ensayo.
- `FUENTES.md`: trazabilidad académica.
- `DESIGN.md`, `PRODUCT.md`: decisiones visuales y de uso, no públicas en el build.
- `VERIFICACION.md`: resultados y límites de las comprobaciones.

Impeccable 4.13.16 y su motor 0.1.51 se utilizaron para revisar y mejorar las escenas 2, 5 y 7. El detector sobre los SVG modificados y `slides.md` no produjo avisos; las capturas normales y de movimiento reducido se revisaron por separado. Esto no sustituye las comprobaciones en el proyector.
