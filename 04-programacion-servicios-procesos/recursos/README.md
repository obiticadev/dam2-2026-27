# Recursos PSP — Procedencia y conservación

- `originales-20261028/`: copia sin modificaciones de la descarga anterior.
  `eXeLearning/UT2/index.html` permite abrir las cinco páginas del tema 2.
  Incluye también el HTML UT1 y los ZIP/RAR/PDF conservados del aula.
- `edicion-20261028/`: copia idéntica de las fuentes de estudio de Obsidian;
  imágenes, código y Markdown mantienen sus rutas y enlaces relativos.
- `inventario-20261128.json`: SHA-256 de todos esos archivos. La fecha de copia
  no se presenta como una nueva fecha de descarga.
- `aula-20261128/`: descarga autenticada del 2026-11-28. `originales/` (29
  recursos compatibles), paquetes `eXeLearning/UT1`, `UT2`, `UT3`, `estudio/`
  (enunciados de Herrería y Pizzería, programación didáctica transcrita, avisos),
  comparaciones con octubre e inventarios. El registro de peticiones no contiene
  cookies ni credenciales.
  `aula-20261128/integridad-20261128.json`: SHA-256 de sus 333 archivos.

## Jerarquía documental

1. **Principal:** HTML eXeLearning UT2, edición conservada el 2026-10-28.
2. **Extras de teoría:** FP a distancia y presentación de hilos.
3. **Práctica:** enunciados y archivos de ejemplos y soluciones del aula.

El Markdown de trabajo ya existía: no se han vuelto a extraer los PDF equivalentes.
Los originales son respaldo; para estudiar, abrir el Markdown de `../temario/`.

## Qué está y qué no está comprobado

La bóveda ya conserva los apartados del HTML UT2 y sus recursos. Su auditoría
histórica documenta el cotejo de las cinco páginas. En esta revisión se conservan
sus bytes y se verifican enlaces y cobertura del material local.

Histórico (revisión inicial del 2026-11-28): sin sesión autenticada, la consulta
pública solo devolvía el formulario de identificación y UT3 no figuraba en la
descarga antigua.

Contraste autenticado del 2026-11-28 (Playwright, sesión iniciada manualmente
por el estudiante): 32 actividades, 15 nuevas respecto al inventario anterior;
29 recursos descargados sin errores. Las 10 páginas HTML de UT1 y las 5 de UT2
**no cambian en texto docente** (`aula-20261128/comparacion-con-octubre.json`),
por lo que la teoría no se regenera. UT3 y sus cinco recursos complementarios
están descargados e inventariados, **no elaborados**. El foro anuncia RA2 para
el lunes 30 de noviembre de 2026; el formato no está confirmado. Las
ponderaciones de RA de la programación didáctica se contradicen entre resumen y
detalle: no se fija una ponderación definitiva.

Hay soluciones del profesor conservadas para Heladería y Gallinas y buitres y,
desde el 2026-11-28, cinco proyectos más: Sinc y wait, `synchronized` a nivel de
clase, Herrería y Gallinas solo semáforos y Heladería con `synchronized`. Pizzería
no tiene solución del profesor.
Las soluciones nuevas del laboratorio están etiquetadas como añadidas, nunca
como oficiales. Los límites históricos constan también en
`edicion-20261028/Auditoria/INFORME.md`.
