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

**Fuera de alcance:** OCR de las imágenes de código de los PDF; NoSQL en la nube (pendiente en el aula).
