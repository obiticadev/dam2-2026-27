# Registro de la chuleta PMDM — plan: temario/UT03/plan-chuleta-pmdm.md
Ruling: sin git ni worktree (carpeta no es repo) — ledger y build en scratchpad, sin commits — si se pierde el scratchpad se regenera desde fuentes.
Ruling: usuario dijo «escribe tus fragmentos» tras el diseño; se toma como visto bueno para ejecutar sin pausa de revisión del plan — coste: reajustar si discrepa.
Pre-flight: T1 produce marcador @@code y build.py que consumen T3–T11; T2 consume HTML de build. Sin conflictos.
Ruling: plan, diseño y registro viven en temario/UT03 (petición del usuario); scripts de build/pruebas siguen en el scratchpad — coste: si se quieren regenerar más tarde, hay que guardar también los scripts.

## Avance
- Tarea 1 (build.py: resaltado, numeración, ensamblado): completa — test_build.py 8/8 OK (RED: módulo inexistente).
- Tarea 2 (probar.py en chrome-headless-shell): completa — RED observado: «pasar datos a otra actividad» sin ancla; sin errores JS en plantilla vacía.
- Marcador `@@nota` añadido a build.py — test_nota RED→GREEN, 9/9.
- Bloques 0 (Empieza aquí, mapa) y 1 (Interfaz y layouts): completos — probar.py 10/10; validador 1 ERROR intencionado temporal (#idiomas llega en bloque 4). Captura revisada: colores y numeración correctos.
Ruling: capturas con transform en lugar de scroll — chrome-headless-shell pinta en blanco las páginas desplazadas; no afecta al HTML entregado.
- Bloque 2 (Actividades e intents): completo — probar.py 25/25 tras enrutar «putExtra» y «LAUNCHER» con data-k (RED: 2 fallos de relevancia).
- Bloques 3 (Listas) y 4 (Menús, diálogos, idiomas): completos — probar.py 45/45 tras data-k en 4 apartados; «cuadrícula de imágenes» reasignada a adapter-gridview-imagenes (respuesta mejor que la esperada).
- Bloque 5 (Almacenamiento): completo — probar.py 59/59; regresión «la lista no se actualiza» → room corregida con data-k en actualizar-lista.
- Bloque 6 (Fragmentos y navegación): completo — probar.py 78/78 tras data-k en 3 apartados («pasar datos a otra actividad» se iba a argumentos de fragmento). Validador: 1 ERROR pendiente (#permisos-ejecucion, llega en bloque 7).
Ruling: el usuario pide commit + push por bloque desde ahora; el primero agrupa bloques 0–6. Solo se versiona temario/UT03 (chuleta, plan, diseño, registro); recursos/UT03 y la plantilla quedan fuera porque no son de este trabajo. Push directo a main, como el historial del repo — coste: revertir si se quería rama.
- Bloque 7 (Permisos, sensores, multimedia): completo — probar.py 89/89 a la primera; validador 0 errores, 0 avisos.
Ruling: el usuario pide subir todo el repo local en cada commit (git add -A). Revisado antes: sin .env, claves ni ficheros >5 MB (recursos/UT03 ocupa 6,7 MB) — coste: si hubiera algo privado en recursos, quedaría publicado.
- Bloque 8 (Web services + receta del examen): completo — probar.py 102/102; validador 0/0.
Ruling: la consulta «retrofit» abre «3. Cliente con URL configurable» y no «Retrofit paso a paso»: la regla RANK.CHILD de la plantilla deja que un hijo sustituya al padre y todos los pasos nombran Retrofit. No se toca RANK (global) por un caso — coste: el lector ve primero el paso 3 y tiene los demás en la lista.
- Bloque 9 (Ejercicios → receta, formulario de registro): completo — probar.py 107/107; validador 0/0. RED: 4 de 5 consultas fallaban antes.

## Revisión final (revisor independiente)
Veredicto: lista con correcciones; 0 críticos, 6 importantes, 9 menores.
- Final: corregidos los 6 importantes — pila del esqueleto del examen (popBackStack antes de secciones sin apilar); Room: «sube version» ahora exige fallbackToDestructiveMigration; orden real de onSaveInstanceState (después de onStop en targetSdk 28+); código de referencia reetiquetado de «Archivo completo» a «Fragmento» (solo quedan como archivo 8 ficheros de clase) y XML estático de fragmentos marcado como referencia; añadidos «La lista de contactos montada» y «El detalle del contacto montado»; URL por defecto única (jsonplaceholder) y ApiClient tolera «host:puerto» y URLs mal escritas.
- Final: corregidos menores — launch() es void (lo recibe el callback), finishOnTaskLaunch, comentario de bias, tvMensaje declarado, listFiles dentro de if (dir != null), XML del ListView marcado como referencia, nota de insets en el Drawer, nota de imports que confunden, aviso de json-server v1, resaltado de etiquetas XML con guion (test_xml_etiqueta_con_guion RED→GREEN).
- Pruebas: 4 consultas nuevas RED→GREEN; regresión «gestor de contactos examen» corregida con data-k. Suite: test_build 10/10, probar.py 111/111, validador 0 errores 0 avisos.
Ruling: el aviso de json-server v1 se basa en un recuerdo no verificado del revisor; se deja como «si da 404, instala 0.17.4» en vez de afirmarlo — coste: nota innecesaria si v1 funciona con ids numéricos.
- Herramientas (build.py, probar.py, test_build.py, consultas.txt, captura.sh y bloques/) movidas al repo en temario/UT03/herramientas, con rutas relativas y LEEME.md; regeneran una chuleta idéntica byte a byte; probar.py 111/111. Sustituye la decisión anterior de dejarlas en el scratchpad.

## Actualización 2026-12-18
- Aula UT03 revisada: 47 elementos, todos ya presentes en `recursos/UT03` (PDF idénticos byte a byte; XML/TXT solo cambian finales de línea; proyectos idénticos fichero a fichero; `main.zip` de MyApplication2 duplica `app/src/main`). Nada que añadir.
- Bloque 10 (Referencia de la API por tipo, nombres genéricos `tu_*`/`Tu*`/`TU_*` marcados por build.py) y bloque 11 (material del aula, enlaces externos, documentación oficial comprobada con HTTP 200). Receta `multimedia-reproductor` (tarea RA3) en el bloque 7.
- build.py: marca de nombres genéricos (test_marca_nombres_genericos) y CSS de tablas anchas `.api-table`. probar.py y captura.sh buscan la versión instalada de chrome-headless-shell. Suite: test_build 11/11, probar.py 130/130, validador 0/0.
Ruling: `putExtra`, `MutableLiveData`, `MediaPlayer` y `RadioGroup` llevan ahora a la referencia (la receta sale segunda) — coste: quien busque el código de clase baja un resultado.

## Actualización 2026-12-18 (imágenes)

- 41 figuras de developer.android.com (Android Developers, CC BY 4.0), cada una al principio de su apartado, con pie en castellano y enlace a la página de origen. Fuentes en `herramientas/img/*.webp` (convertidas a WebP, máx. 900 px, fondo blanco); `build.py` las incrusta con `@@img`, así que la chuleta sigue siendo un único HTML sin dependencias.
- La figura del Snackbar es un fotograma del vídeo oficial (la imagen fija de la página no muestra el aviso).
- Sin imagen oficial en la documentación: manifest, extras, resultado, guardar estado, SharedPreferences, ficheros, Retrofit/JSON Server y la mayoría de las tablas del bloque 10 (ya tienen la figura en su receta).
- Dos cambios para no alterar la búsqueda: el diagrama de ciclo de vida del fragmento va en «Crear un fragmento» y el del ViewModel en «Fragmentos y cambios de configuración». test_build 12/12, probar 130/130, validador 0/0.

## Actualización 2026-12-18 (portabilidad y resaltado)

- Los 47 enlaces a `recursos/` del bloque 11 apuntan ahora al repositorio público de GitHub (`blob` para ficheros, `tree` para las 7 carpetas de proyecto); comprobados con HTTP 200. La chuleta ya no depende de rutas del equipo.
- Corregido el resaltado: un `/*` dentro de una cadena (`"audio/*"` en el reproductor) abría un comentario de bloque que teñía el resto del fichero. `inicio_comentario()` ignora cadenas y `//`; prueba nueva, test_build 13/13, probar 130/130, validador 0/0.

## Ampliación Firebase (Cloud Firestore) — plan: temario/UT03/plan-chuleta-pmdm.md (sección «Ampliación Firebase»)
Ruling: ejecución en línea sin worktree ni scripts sdd; este registro es el ledger y no se hace commit (el usuario no lo ha pedido en esta sesión) — coste: sin puntos de restauración en git; copia previa en el scratchpad.
Pre-flight: T1 (renumerar) libera el número 9 que usa T2; T3 extrae el código que produce T2. Sin conflictos.
Task 1: complete (renombrados 09→10-ejercicios, 10→11-api, 11→12-enlaces y su .num; tests: build + probar.py → 130/130, validador 0/0, test_build OK)
Task 2: complete (bloque 09-firebase + mapa + enlaces + lenguajes toml/reglas en build.py; tests: test_build 14/14 (test_toml_y_reglas_firestore RED→GREEN), probar.py 145/145 (15 nuevas RED→GREEN), validador 0/0; capturas claro/oscuro/móvil revisadas)
Task 2: Ruling: «firebase» y «firebse» abren firebase-conectar, no firebase-que-es — diferencia de puntuación 5,19 frente a 5,09 por el código Gradle, que repite firebase; no se toca RANK (global) por un caso y los tres primeros resultados son del bloque — coste: quien busque la palabra suelta ve primero cómo conectar y «Qué es» segundo.
Task 2: Ruling: no se añade referencia corta en el bloque de API — el propio bloque 9 ya es referencia y el diseño decía «si encaja» — coste: quien busque solo en API no encuentra Firestore allí.
Task 3: complete (copia de Posiciones en el scratchpad con el Gradle, Contacto, layout, MainActivity y los 4 fragmentos extraídos del HTML generado; `gradlew assembleDebug` → BUILD OK con BoM 35.3.0 y google-services 4.6.0; manifiesto fusionado trae INTERNET; con paquete distinto sale «No matching client found for package name» y sin el json «File google-services.json is missing», como dice la tabla de errores)
Task 3: Ruling: compilado con un google-services.json ficticio — no hay proyecto real de Firebase (requiere la cuenta del usuario) — coste: lectura/escritura contra el servidor y el texto exacto de PERMISSION_DENIED no comprobados en ejecución.
Task 4: complete (revisión propia con perspectiva de lector; build + validador 0/0 + probar.py 145/145 + test_build 14/14)
Final review: self-review (no subagent tool: el usuario no pidió subagentes)
Final: minor (deferred): los rótulos exactos del panel Assistant («Get started with Cloud Firestore [Java]», «Add Cloud Firestore to your app») no se han visto en este Android Studio; pueden variar según versión.
Final: minor (deferred): orderBy("name") omite documentos sin campo name (p. ej. creados a mano en la consola sin ese campo).
Final: minor (deferred): en móvil (390 px) el dibujo se reduce al ancho y su texto queda pequeño; no se desplaza en horizontal.
