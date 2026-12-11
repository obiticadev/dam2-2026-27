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
