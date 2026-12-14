# Chuleta AD UT03: plan de implementación

> Metodología: Superpowers (brainstorming → writing-plans → TDD/executing-plans → review/verification) + Ponytail Ultra. Ninguna de las dos está instalada como skill en este entorno: se aplica la secuencia de la skill `ingestar-chuleta-html` manualmente (adaptación indicada en el registro).

**Goal:** `temario/UT03/chuleta-ad.html`, chuleta autocontenida de Hibernate/ORM (solo código) con buscador que lleva de cualquier tarea o síntoma a su receta.

**Spec:** `diseno-chuleta-ad.md` · **Registro:** `registro-chuleta-ad.md`

**Arquitectura:** fuentes en `herramientas/bloques/NN-*.html` con marcadores `@@code LANG fichero TIPO … @@end` y `@@nota tipo | título | html`; `build.py` resalta (java, xml, sql, text), escapa, numera e inserta en una copia de `plantilla/PLANTILLA.html`; `sinonimos.txt` → `SINONIMOS`.

**Pruebas:** `test_build.py` (resaltado y ensamblado) · `probar.mjs` (Node + jsdom: ejecuta el `searchSections()` real con `consultas.txt` `consulta => id`, detecta errores JS y comprueba que el código copiado no arrastra números) · `plantilla/ingestar-chuleta-html/validar_chuleta.py` (contrato).

## Restricciones globales
- Abre con `file://`, sin recursos externos. Sin navegador real (preferencia del usuario): las pruebas en Node + jsdom sustituyen a Chrome headless.
- Canon Hibernate 7 + `jakarta.persistence`; la API antigua del apunte, como equivalencia.
- Código de clase: `k-file` si está completo; en otro caso, `k-frag`. El de Claude: «Ejemplo de referencia (no viene de clase)».
- Python 3.14 en Windows: leer y escribir siempre con `encoding='utf-8'`.

## Tareas
### T1 · Herramientas
- [ ] build.py: rutas a `UT03/plantilla`, UTF-8, título, lenguaje `sql` (HQL/SQL: palabras clave sin distinguir mayúsculas, cadenas con `''`, parámetros `:x`/`?1`) y `text`. Tests RED → GREEN.
- [ ] probar.mjs + jsdom en el scratchpad; RED con la chuleta vacía (consulta con ancla esperada inexistente).

### T2–T10 · Un bloque cada uno (0 mapa · 1 proyecto · 2 entidades · 3 relaciones · 4 sesión/estados · 5 CRUD · 6 HQL · 7 errores · 8 ejercicios)
Por bloque:
- [ ] Añadir de 4 a 8 consultas (tarea, título, sin tilde, errata, literal de código y síntoma) y comprobar que fallan (RED).
- [ ] Escribir `bloques/NN-*.html`.
- [ ] `build.py && validar && probar.mjs` → 0 ERROR y todas las consultas en OK; el validador solo admite los enlaces a bloques futuros, que se anotan en el registro.

### T11 · Revisión final
- [ ] Revisión con perspectiva de lector (corrección del Java contra las fuentes, coherencia de anclas, mapa completo) y corregir.
- [ ] Verificación: suite completa, recuento de anclas, código copiable y ausencia de datos privados.

## Consultas de aceptación clave (examen)
configurar hibernate desde cero · pom mysql · hibernate.cfg.xml · insertar un objeto · leer por id · listar todos · buscar por apellido · actualizar un campo · borrar con sus hijos · uno a muchos · muchos a muchos · merge fuera de sesion · inTransaction · contar filas · consulta con parametros · paginacion · LazyInitializationException · NonUniqueObjectException · could not resolve property · unknown entity
