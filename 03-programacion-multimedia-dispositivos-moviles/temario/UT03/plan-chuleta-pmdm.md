# Chuleta PMDM UT03 Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: superpowers:executing-plans (la skill de ingesta fija ejecución en línea). Steps use `- [ ]`.

**Goal:** `temario/UT03/chuleta-pmdm.html`, chuleta autocontenida de Android/Java UT03 con código coloreado y numerado.

**Registro:** `temario/UT03/registro-chuleta-pmdm.md` (avance por bloque y decisiones).

**Architecture:** los bloques se escriben como fuentes HTML en `temario/UT03/herramientas/bloques/NN-*.html` (ver `herramientas/LEEME.md`) con marcadores de código en crudo; `build.py` los resalta, escapa, numera e inserta entre los marcadores de una copia de PLANTILLA.html. `probar.py` abre una copia de prueba en chrome-headless-shell (`--dump-dom`) y comprueba consultas reales de `searchSections()`.

**Tech Stack:** Python 3 stdlib, chrome-headless-shell de ~/.cache/ms-playwright, `validar_chuleta.py`.

**Spec:** `temario/UT03/diseno-chuleta-pmdm.md`

## Global Constraints
- Destino: `/home/alumnot/Documentos/DAM2/dam2-2026-27/03-programacion-multimedia-dispositivos-moviles/temario/UT03/chuleta-pmdm.html`
- `<title>`: `Chuleta PMDM · UT03 Android`
- Sin recursos externos; abre con `file://`.
- Código de clase → `k-file` (si completo) o `k-frag`; código escrito por Claude → `k-frag` y frase «Ejemplo de referencia (no viene de clase)» en el párrafo previo.
- Java/XML; APIs actuales de AndroidX (ActivityResultLauncher en vez de startActivityForResult; `apply()` en preferencias).

## Review Focus
1. Copiar código no debe incluir los números de línea → probar `innerText` del `pre` en headless.
2. Comentarios `/* */` multilínea y cadenas con `//` dentro deben colorearse bien → self-check en build.py.
3. `<`, `&` en código Java (genéricos `List<String>`, `&&`) deben escaparse → self-check.
4. Búsqueda sin tilde / errata («fragmento», «sharedpreferense») debe encontrar el apartado → probar.py.
5. Búsqueda de un literal de código (`putExtra`) debe caer en el apartado correcto, no en el padre.

---

### Task 1: build.py (resaltado + numeración + ensamblado)
**Files:** Create `scratchpad/build/build.py`
**Interfaces:** Produces marcador de fuente:
```
@@code LANG FNAME KIND
...código crudo...
@@end
```
LANG ∈ java|xml|gradle|sh|json; KIND ∈ file|frag|pseudo|ref. Genera `figure.snippet(.is-file)` > figcaption(.lang .programacion|.marcado, .fname, .kind.k-*) + `pre > code` con cada línea en `<span class="ln">…</span>`.
- [ ] Self-check (asserts al ejecutar con `--test`): `List<String> a && b` sale escapado; `"http://x" // c` → string + comentario; comentario `/*\n*/` abre y cierra por línea; nº de `.ln` == nº de líneas.
- [ ] Implementar `highlight(lang, src) -> list[str]` (HTML por línea, estado de comentario multilínea) y `build()`; añadir CSS de `.ln` (counter, `::before`, `user-select:none`) al `<style>` de la plantilla y título.
- [ ] `python3 build.py --test` pasa.

### Task 2: probar.py (pruebas reales en navegador)
**Files:** Create `scratchpad/build/probar.py`, `scratchpad/build/consultas.txt` (`consulta => id-esperado` o `consulta => -` para sin resultado)
- [ ] Copia la chuleta con script añadido que ejecuta `searchSections(q,false)`, recoge `hits[0].n.id`, errores JS (`window.onerror`) e `innerText` de un `pre`, y lo vuelca en `<pre id="__r">`; dump con `--dump-dom --virtual-time-budget=3000`.
- [ ] Imprime FALLA/OK por consulta; sale con código ≠0 si hay fallos.

### Tasks 3–11: un bloque cada uno (orden del spec: mapa, UI, actividades, listas, menús, almacenamiento, fragmentos, permisos/sensores/multimedia, web services + examen, ejercicios)
Para cada bloque:
- [ ] Añadir 3–6 consultas del bloque a consultas.txt (tarea, título, sin tilde, errata, literal de código, una sin resultado global) y comprobar que fallan.
- [ ] Escribir `bloques/NN-*.html`.
- [ ] `build.py && validar_chuleta.py && probar.py` → 0 ERROR y todas OK.

### Task 12: revisión final
- [ ] Revisión independiente (requesting-code-review) del HTML con perspectiva de lector; corregir.
- [ ] verification-before-completion: validador + probar.py + comprobación de copia sin números.

---

# Ampliación Firebase (Cloud Firestore) · plan 2026-12-18

**Goal:** bloque 9 «Firebase (Cloud Firestore)» en la chuleta: conectar con el asistente y leer/escribir datos en el plan gratuito.
**Spec:** `diseno-chuleta-pmdm.md`, sección «Ampliación 2026-12-18». Ejecución en línea (executing-plans), Ponytail ultra.

## Global Constraints
- Versiones comprobadas en firebase.google.com (2026-12-18): BoM `35.3.0`, `firebase-firestore` (27.3.0 sin BoM), plugin `com.google.gms.google-services` `4.6.0`, minSdk ≥ 24, menú *Tools > Firebase*.
- Plan gratuito Firestore (Standard): 50 000 lecturas, 20 000 escrituras y 20 000 borrados al día, 1 GiB almacenado; solo la base `(default)`.
- Código Java de Android (Tasks: `addOnSuccessListener`/`addOnFailureListener`), nunca el SDK de servidor (`ApiFuture`). Código escrito por Claude → `k-frag`/`k-file` con «Ejemplo de referencia (no viene de clase)».
- Gradle como en los proyectos de clase: `gradle/libs.versions.toml` + `build.gradle.kts`.
- Anclas existentes intactas; sin commit ni push salvo que el usuario lo pida.

## Review Focus
- Modo de prueba caducado → `PERMISSION_DENIED`: debe estar en errores y en el mapa (consulta «permission denied»).
- `toObject()` con clase sin constructor vacío → excepción: aviso junto al código.
- Listener sin quitar al salir de la actividad → fugas/lecturas gastadas: `ListenerRegistration.remove()` en `onStop`.
- Paquete distinto al registrado / sin `google-services.json` → fallo de compilación: en errores.
- Búsquedas antiguas que ahora caigan en Firebase («guardar datos», «base de datos», «leer json»): toda la suite previa debe seguir en verde.

### Task 1: renumerar Ejercicios, API y Material
**Files:** `herramientas/bloques/09-ejercicios.html` → `10-ejercicios.html`, `10-api.html` → `11-api.html`, `11-enlaces.html` → `12-enlaces.html` (cambiar su `.num` a 10, 11, 12).
- [ ] Línea base: `python3 -I build.py && python3 -I probar.py` → todo OK antes de tocar nada.
- [ ] Renombrar y cambiar `.num`; build + probar + validador → mismos resultados.

### Task 2: bloque 9 Firebase
**Files:** crear `herramientas/bloques/09-firebase.html` (`--h` propio, `h2#firebase`); modificar `00-inicio.html` (filas del mapa), `12-enlaces.html` (documentación oficial), `consultas.txt`.
**Apartados (h3):** `firebase-que-es` (SVG colección→documento→campos + cuotas), `firebase-conectar` (asistente, Gradle catálogo+kts, crear base en modo de prueba y reglas), `firestore-escribir` (add/set/update/delete), `firestore-leer` (get documento/colección, toObject, whereEqualTo, addSnapshotListener + remove), `firestore-ejemplo` (Contacto + layout + MainActivity con ListView), `firestore-errores`.
- [ ] Añadir consultas y verlas fallar: `firebase => firebase`, `firestore => firebase`, `guardar en la nube => firestore-escribir`, `leer coleccion => firestore-leer`, `permission denied => firestore-errores`, `google-services.json => firebase-conectar`, `addSnapshotListener => firestore-leer`, `tiempo real firestore => firestore-leer`.
- [ ] Escribir el bloque, mapa y enlaces.
- [ ] build + validador (0/0) + probar.py (todas OK); capturas claro/oscuro/móvil del SVG y del ejemplo.

### Task 3: compilar el ejemplo
- [ ] Copiar un proyecto de clase al scratchpad, añadir plugin/BoM/Firestore, `google-services.json` ficticio y el código del ejemplo extraído del HTML; `./gradlew assembleDebug`. Si no hay red o SDK, indicarlo.

### Task 4: revisión y registro
- [ ] Revisión con perspectiva de lector; corregir; repetir build + validador + probar.
- [ ] Anotar avance y decisiones en `registro-chuleta-pmdm.md`.
