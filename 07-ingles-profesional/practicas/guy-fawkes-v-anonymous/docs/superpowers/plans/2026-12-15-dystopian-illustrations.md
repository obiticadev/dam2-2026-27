# Dystopian Illustrations Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans or superpowers:subagent-driven-development to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Rehacer las escenas y el movimiento de las diapositivas 2, 5 y 7 sin alterar el contenido ni la escena roja.

**Architecture:** Dos nuevos componentes SVG declarativos y rediseño de `NetworkArt.vue`. Integración puntual en `slides.md`; estilos y animaciones acotados en `style.css`, sin librerías nuevas.

**Tech Stack:** Slidev 53.4.0, Vue 3, SVG, CSS, Node.js y Playwright/Edge existentes.

**Spec:** `docs/superpowers/specs/2026-12-15-dystopian-illustrations-design.md`

## Global Constraints
- Conservar textos, orden, reparto y diez diapositivas; no cambiar el contenido factual.
- Conservar la diapositiva roja 4 y `MaskArt.vue`.
- Mantener carbón, marfil y escarlata; sin terminal verde, audio, servicios externos ni nuevas dependencias.
- SVG locales y CSS/Vue existentes; no añadir controles ni pasos de revelado.
- Canvas 1100 × 618.75; no invadir textos, conclusión ni pie.
- Animaciones de una iteración, terminadas en un máximo de 2200 ms; estado final visible también con movimiento reducido.
- Las ilustraciones complementan el texto y no contienen información imprescindible exclusiva.

## Review Focus
- Red SVG larga: todas las conexiones terminan continuas, también con movimiento reducido.
- Pantalla pequeña: ilustraciones no cubren texto a 1280×720 ni 844×390.
- Reentrada y avance rápido: ninguna información queda oculta ni exige esperar la animación.
- Diapositiva 4: su máscara, composición y animación permanecen sin cambios.
- Discurso histórico: el efecto de mecha no culmina en una explosión ni añade afirmaciones.

## Archivos
- Crear `components/CellarArt.vue`: sótano y barriles, SVG decorativo sin props.
- Crear `components/SurveillanceArt.vue`: vigilancia y censura, SVG decorativo sin props.
- Modificar `components/NetworkArt.vue`: participantes distribuidos y conexiones normalizadas.
- Modificar `slides.md`: sustituir solo ilustraciones de 2 y 5; conservar invocación de red en 7.
- Modificar `style.css`: dimensiones y movimiento de esas escenas, sin alterar selectores de 4.
- Modificar `scripts/check-presentation.mjs`: regresiones geométricas y movimiento.
- Actualizar `DESIGN.md`: nuevas escenas y movimiento implementado.

### Task 1: Sótano coherente
**Interfaces:** `CellarArt` sin props, raíz `.cellar-art`, SVG `aria-hidden="true"`; reemplaza `.barrels` en 2.
- [ ] Añadir prueba a `scripts/check-presentation.mjs`: en 2 existe `.cellar-art`, no `.barrels`; sus límites no intersectan `.event-stack` ni `.takeaway`; revisar animaciones de 2.
- [ ] Ejecutarla contra la presentación actual y confirmar fallo por ausencia de `.cellar-art`.
- [ ] Leer el craft-floor de Impeccable antes de editar UI. Crear el componente e integrarlo: bóveda oscura, tres barriles con curvas coherentes, luz y mecha sin explosión. Mantener año, leyenda y textos.
- [ ] Ejecutar comprobación y revisar capturas inicial, intermedia y final, más movimiento reducido. Verificar que la mecha no se convierte en explosión y que la diapositiva sigue legible durante la entrada.

### Task 2: Vigilancia
**Interfaces:** `SurveillanceArt` sin props, raíz `.surveillance-art`; sustituye `.mask-seal` en 5 sin tocar `MaskArt`.
- [ ] Añadir prueba: 5 contiene `.surveillance-art`; no intersecta textos, métodos ni pregunta ética; animaciones finitas de hasta 2200 ms.
- [ ] Ejecutar y confirmar fallo por componente ausente.
- [ ] Construir SVG de figura, arquitectura y haz/franja de censura en el espacio de la tesis; ajustar únicamente layout de 5 si lo exige mantener todos sus textos.
- [ ] Comprobar capturas normal/reducida y geometría en los tres tamaños existentes. Revisar que la ilustración no introduce información esencial solo visual.

### Task 3: Colectivo y red completa
**Interfaces:** conservar `<NetworkArt />`, raíz `.network-art`; `.network-links path` normalizados individualmente y `.network-participants` para las figuras.
- [ ] Añadir prueba: existen participantes; cada conexión tiene `pathLength="1"`; al finalizar y en movimiento reducido tiene `stroke-dashoffset:0` y guiones eliminados (`stroke-dasharray:none`).
- [ ] Ejecutar y confirmar fallo en la normalización/estado final actual.
- [ ] Sustituir círculos por siluetas distribuidas con peso visual equivalente y conexiones parciales sin centro dominante. Animar conexiones desde varios orígenes, retirar guiones en estado final y en media query reducida.
- [ ] Verificar todos los paths y capturas normal/reducida; avanzar y volver por teclado sin esperar y comprobar contenido final visible.

### Task 4: Integración y revisión
**Interfaces:** conservar comandos y formato de reporte de `scripts/check-presentation.mjs`.
- [ ] Ampliar prueba de movimiento existente para incluir 5; conservar pruebas de diez diapositivas, contenido privado, foco y recursos locales.
- [ ] Ejecutar `node scripts/check-content.mjs`, compilación mediante `node node_modules/@slidev/cli/bin/slidev.mjs build --without-notes` y pruebas de navegador contra preview del build.
- [ ] Comparar captura de 4 antes/después, validar los bloques textuales de las diez diapositivas y revisar solapamientos de SVG con texto en 2/5/7.
- [ ] Ejecutar detector Impeccable sobre archivos UI cambiados y contrastar falsos positivos. No convertir avisos en cambios fuera de alcance.
- [ ] Actualizar `DESIGN.md`, revisar diff completo y comunicar pruebas realizadas y límites. No hacer commits ni cambios de dependencias como efecto lateral.

## Ejecución
Recomendación: nativa, en esta sesión; las tres escenas comparten CSS y requieren revisión visual conjunta. Usar el Node instalado directamente, sin `pnpm exec`, que en este entorno puede activar una instalación automática. No crear un worktree sin asegurar antes que los archivos actuales, no versionados, estén preservados y disponibles.
