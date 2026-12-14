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
