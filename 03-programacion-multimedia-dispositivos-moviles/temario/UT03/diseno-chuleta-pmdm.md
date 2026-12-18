# Diseño · chuleta-pmdm.html (UT03 PMDM)

**Intención:** chuleta de consulta rápida (clase y examen) de Android con Java para la UT03: saber qué usar para cada tarea y cómo, con código copiable y coloreado.

**Destino:** `03-programacion-multimedia-dispositivos-moviles/temario/UT03/chuleta-pmdm.html`, copia de `otros/Plantilla html/PLANTILLA.html`, `<title>` «Chuleta PMDM · UT03 Android».

**Enfoque elegido (el usuario):** código real de los 7 proyectos de clase + fragmentos Java estándar de la API de Android escritos por Claude donde no hay código de clase. Estos se etiquetan como «Fragmento» y en el texto se indica «ejemplo de referencia, no viene de clase». Descartado: solo teoría sin código (sirve poco para el examen de Retrofit + fragmentos).

**Bloques (orden por tarea):**
0. Mapa de tareas/síntomas (`data-busqueda="mapa"`)
1. UI y layouts: View/ViewGroup, unidades, Linear/Relative/Constraint, recursos (dimens, colors, strings)
2. Actividades e intents: ciclo de vida, manifest, explícito con extras, implícito (mapa, web, email, llamada, cámara), resultado (ActivityResultLauncher), guardar estado, launchMode/flags
3. Listas y adaptadores: ListView, GridView, ArrayAdapter, adapter propio (getView + ViewHolder)
4. Menús e idiomas: opciones, contextual, popup, values-es, cambio de idioma
5. Almacenamiento: SharedPreferences, interno, externo, Room (Entity/Dao/Database)
6. Fragmentos y navegación: fragmento base, transacciones + back stack, argumentos Bundle, FragmentResult, ViewModel/LiveData, ViewPager2 + Tabs, NavigationDrawer
7. Permisos, sensores y multimedia: uses-permission, solicitud en ejecución, SensorManager, MediaPlayer/VideoView
8. Web services: Retrofit (modelo, interfaz, cliente, enqueue), json-server, receta del examen «Gestor de contactos»
9. Ejercicios: tabla ejercicio → receta

**Código:** coloreado con clases `.hljs-*` generado por script (Java/XML/Groovy-kts/shell) y numeración de líneas por contador CSS (`::before`, no se copia; el botón copiar usa `innerText`).

**Avisos de fallos de clase:** `MainActivity22` lee el intent dentro del listener de insets; comentarios desfasados en Traductor; `editor.commit()` frente a `apply()`.

**Fuera de alcance:** OCR de las imágenes de código de los PDF; NoSQL en la nube (pendiente en el aula; ver la ampliación de Firebase).

## Ampliación 2026-12-18 · Firebase (Cloud Firestore)

**Intención (usuario):** que Firebase figure en la chuleta de forma fácil: conectar la app con el asistente de Android Studio (ya facilitado en clase) y, siguiendo la guía oficial, leer y escribir datos con el plan gratuito (Spark). Nada más.

**Enfoques:** (1) bloque propio tras Web services — *elegido por el usuario*; (2) apartado dentro de Web services (sin renumerar, pero escondido en el bloque más largo); (3) dentro de Almacenamiento local (sin renumerar, pero no es local).

**Base de datos:** Cloud Firestore (decisión del usuario). Realtime Database queda fuera.

**Bloque 9 «Firebase (Cloud Firestore)»** en `herramientas/bloques/09-firebase.html`; Ejercicios, API y Material pasan a 10, 11 y 12 (se renombran sus fuentes y su `.num`; las anclas no cambian). Apartados (propuesta de Claude):
- Qué es: colecciones → documentos → campos, con un dibujo SVG; qué incluye el plan gratuito (cuotas comprobadas en la documentación oficial).
- Conectar con el asistente: *Tools → Firebase → Cloud Firestore*, qué añade al proyecto (`google-services.json`, plugin, dependencia), crear la base en la consola en modo de prueba y qué significan sus reglas.
- Escribir: `add()` (id automático), `set()` (id propio), `update()`, `delete()`.
- Leer: `get()` de un documento y de una colección, `toObject()` (constructor vacío y getters), un filtro `whereEqualTo` y `addSnapshotListener` para tener una lista siempre al día.
- Ejemplo completo: guardar y listar contactos (reutiliza `Contacto` de la receta del examen): modelo, layout, actividad y Gradle.
- Errores típicos: falta `google-services.json`, `PERMISSION_DENIED` (reglas o modo de prueba caducado), `toObject` sin constructor vacío, nombre de paquete distinto al registrado.

**Además:** filas en el mapa de «Empieza aquí», referencia corta en el bloque de API si encaja, consultas nuevas en `consultas.txt` («firebase», «firestore», «guardar en la nube», «leer colección», «permission denied»…), documentación oficial en Material.

**Fuera:** Realtime Database, autenticación, Storage, reglas a medida, Kotlin.

**Para el constructor:** versiones de la BoM y del plugin `google-services` comprobadas en la documentación oficial al implementar; compilar el ejemplo si el SDK y la red lo permiten. No se puede probar contra un proyecto real de Firebase (requiere la cuenta de Google del usuario): se dirá así.
