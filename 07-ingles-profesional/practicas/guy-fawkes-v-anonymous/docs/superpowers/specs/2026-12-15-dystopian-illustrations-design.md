# Ilustraciones distópicas — diseño aprobado

## Intención
Mejorar los dibujos y animaciones de las diapositivas 2, 5 y 7 para una exposición de Inglés Profesional. Deben explicar conspiración, vigilancia y anonimato con una identidad cinematográfica, no añadir decoración genérica.

## Enfoques
- Reparar únicamente los iconos: menor cambio, pero insuficiente para la sorpresa visual solicitada.
- Sustituir toda la identidad: descartado porque el usuario quiere conservar la escena roja.
- Escenas nuevas dentro de la identidad actual: elegido por el usuario, con alcance 2, 5 y 7.

## Escenas
- **2 / conspiración:** sótano con arquitectura en sombra, barriles abombados con aros y duelas en perspectiva coherente. Una iluminación breve descubre el conjunto; la mecha aporta tensión sin explotar ni presentar el atentado como consumado.
- **5 / vigilancia:** ilustración simbólica de vigilancia y censura, legible como silueta. Un haz o una franja revela la contradicción entre libertad y control. No representar violencia gráfica ni glorificar los métodos de V.
- **7 / colectivo:** participantes anónimos distribuidos y conectados sin nodo central privilegiado. Las conexiones aparecen desde distintos puntos y terminan completas; normalizar cada path, no el grupo SVG.

## Restricciones
- Conservar textos, orden, reparto y diez diapositivas; no cambiar el contenido factual.
- Conservar la diapositiva roja 4 y `MaskArt.vue`.
- Mantener carbón, marfil y escarlata; sin terminal verde, audio, servicios externos ni nuevas dependencias.
- SVG locales y CSS/Vue existentes; no añadir controles ni pasos de revelado.
- Canvas 1100 × 618.75; no invadir textos, conclusión ni pie.
- Animaciones de una iteración, terminadas en un máximo de 2200 ms; estado final visible también con movimiento reducido.
- Las ilustraciones complementan el texto y no contienen información imprescindible exclusiva.

## Verificación y límites
Pruebas de contenido y navegador, capturas a 1600×900 y 1280×720, movimiento normal y reducido, comprobación del trazado completo y comparación de la diapositiva 4. Conservar también la cobertura existente de 844×390. No se garantiza rendimiento de un proyector concreto sin probarlo físicamente.

## Decisiones de implementación
Componentes SVG separados para sótano y vigilancia; reutilizar el componente de red para la nueva escena del colectivo. Sin cambios en las diapositivas 6, 8 y 9 ni en el contador, aunque la revisión recogiese mejoras posibles.

Aprobado por el usuario en la conversación el 15 de diciembre de 2026.
