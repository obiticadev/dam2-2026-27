# Diseño · chuleta-ad.html (UT03 Acceso a Datos: ORM con Hibernate)

**Enfoque (usuario, durante la ejecución):** la chuleta se centra en la parte práctica: ejercicios como los de clase, los problemas que puedan plantear y un ejercicio que combine todo el tema, como el del examen.

**Intención:** chuleta de consulta para el examen práctico (código) de la UT03: montar un proyecto Hibernate desde cero, mapear entidades y relaciones, escribir/leer/actualizar/borrar de todas las formas vistas y consultar con HQL, sin conocer el tema. **Solo código** (decisión del usuario): sin teoría para preguntas tipo test; los conceptos aparecen solo cuando explican qué escribir o por qué falla.

**Destino:** `01-acceso-datos/temario/UT03/chuleta-ad.html`, generada desde la copia del proyecto de plantilla en `UT03/plantilla/` (PLANTILLA.html + skill `ingestar-chuleta-html`). `<title>` «Chuleta AD · UT03 ORM Hibernate».

**Fuentes (todas en `01-acceso-datos/recursos/Tema 3 y 4/UT03/`):**

| Fuente | Versión | Uso |
|---|---|---|
| 4A Mapeo objeto-relacional (26 cap.) | Mezcla Hibernate 5 (`save`, `javax`, `@IndexColumn`) y 6+ (`persist`, `find`, estados) | Entidades, relaciones 8.1–8.5, CRUD, cascade, equals/hashCode, ids, estados, excepciones |
| 4B Proyecto Hibernate + Oracle + Maven | Hibernate 5.4.33, Java 11 | Pasos del proyecto, HibernateUtils, Main |
| 4C HQL y criterios | Hibernate 4/5 (`Query` sin tipo, `list()`, `setString`) | HQL completo, Query, paginación, named queries |
| Configuración ZIP (Oracle/MySQL/SQLite) | Hibernate 5.4.33 | pom.xml y hibernate.cfg.xml por motor |
| Ejercicios ORM (no evaluables, 09/12) + Solución.zip (11/12) | **Hibernate 7.4.15, jakarta, mysql-connector-j 9.7.0, Java 21** | Ejercicios resueltos completos: canon moderno |
| Entregas 1 y 2 | — | Qué se entrega: 5 ficheros, apartados 8.1–8.5 |
| Simulador de persistencia | JPA 3 / Hibernate 6+ | Mensajes de error y escenarios (merge, proxy, refresh, rollback, PK duplicada) |

**Decisión de versión:** el canon es el de la solución publicada más reciente (Hibernate 7, `jakarta.persistence`, `persist/find/merge/remove`, `inTransaction/fromTransaction`). Cada receta muestra el código moderno y, cuando el apunte usa la API antigua, una tabla de equivalencias (`save→persist`, `get→find`, `delete→remove`, `saveOrUpdate→merge`, `setString→setParameter`, `getNamedQuery→createNamedQuery`, `javax→jakarta`).

**Contradicciones y erratas de las fuentes (se señalan, no se reconcilian en silencio):**
1. `Main.java` del ZIP: `catch` sin `try`, no compila → versión corregida marcada.
2. 4B Paso 2 usa `hibernate-testing`; el ZIP usa `hibernate-core` → usar `hibernate-core`.
3. URL Oracle: `@localhost:1521:xe` (ZIP, SID) frente a `@localhost:1521/xe` (4B, servicio). Ambas formas existen; se explica cuál es cuál.
4. 4A 8.4 usa `@IndexColumn` (Hibernate antiguo) → en Hibernate 6+ `@OrderColumn`.
5. 4C parámetros nombrados: comillas rotas y `setParameter(1, …)` con parámetros `:nombre` → versión corregida.
6. 4C UPDATE: `"update Profesor" + "set …"` sin espacio → corregido.
7. 4C `getNamedQuery(Profesores.ByName)` sin comillas y `setString` → corregido.
8. 4A 8.2 1:1 bidireccional: el profesor pone `@OneToOne + @PrimaryKeyJoinColumn` en ambos lados (versión de clase); se añade la variante con `mappedBy` como referencia.
9. Dialectos `Oracle10gDialect`/`MySQL8Dialect` (5.4) frente a la solución 7.4 sin dialecto → en 6+ se detecta solo.
10. `hbm2ddl.auto=create` en los ZIP borra y recrea tablas; los ejercicios parten de tablas con datos → no usarlo ahí.
11. 4C afirma que `=` en texto no distingue mayúsculas: depende del motor/collation (MySQL no distingue; Oracle y SQLite sí distinguen; verificado en SQLite 3.50).

**Bloques (orden por tarea del examen):**
0. Empieza aquí: mapa de tareas/síntomas → receta, receta exprés del examen, equivalencias API antigua/moderna.
1. Montar el proyecto (SQLite primero, ver «Motor principal»): 5 ficheros, resumen SQLite, Maven y paquetes, pom (SQLite 7.4 + community-dialects; SQLite 5.4 ZIP; MySQL; Oracle), hibernate.cfg.xml (plantilla, propiedades, hbm2ddl, motores), HibernateUtils, Main (corregido, try-with-resources, inTransaction), persistence.xml (referencia).
2. Mapear entidades: requisitos, anotaciones, `@Column`, `@Transient`, fechas, `@Id` y `@GeneratedValue`, secuencia, equals/hashCode, clave compuesta (no entra).
3. Relaciones: elegir por UML, lado propietario y `mappedBy`, 1:1 uni, 1:1 bi, 1:N Set, 1:N List ordenada, N:M, métodos ayudantes, cascade y `orphanRemoval`, fetch.
4. Sesión, transacciones y estados: patrones de transacción, `inTransaction/fromTransaction`, estados, métodos del contexto (persist, find, getReference, merge, remove, detach, refresh, flush, clear, contains, lock).
5. CRUD de todas las formas: crear (simple, con hijos, N:M, merge), leer (id, referencia, todos, colección), actualizar (dirty checking, merge desde fuera, HQL masivo), borrar (remove, hijo, HQL, padre con hijos), comprobar.
6. HQL: reglas, SELECT, WHERE y literales, operadores, funciones, ORDER/GROUP, subconsultas, JOIN, parámetros, tipos de resultado, único resultado, paginación, named queries, UPDATE/DELETE/INSERT, plantilla Java.
7. Errores y síntomas: excepción → causa → arreglo.
8. Ejercicios resueltos: Ejercicios ORM 1–3 completos con salida, entregas 1 y 2 (5 ficheros; 8.1–8.5), «si te piden algo parecido».
9. **Examen tipo (petición del usuario):** ejercicio integrador inventado con todo el tema (proyecto + entidades + 1:N + N:M + CRUD + merge fuera de sesión + HQL con parámetros, agregados, join y paginación), enunciado + solución completa por ficheros + salida esperada + checklist de entrega. Marcado como ejemplo de referencia, no de clase.

**Código:** se resalta Java/XML/SQL-HQL/SQL con `.hljs-*` mediante build.py (reutilizado de PMDM, añadido el lenguaje `sql`) y se numeran las líneas con un contador CSS que no se copia. El código de clase va marcado como «Archivo completo» o «Fragmento»; el que escribe Claude lleva «Ejemplo de referencia (no viene de clase)».

**Verificación:** `validar_chuleta.py`, `test_build.py` y `probar.mjs`, que ejecuta el `searchSections()` real de la chuleta en Node + jsdom sin abrir navegador (preferencia del usuario). El Java no se puede compilar: en el equipo no hay JDK ni Maven, y se indica.

**Fuera de alcance:** teoría para preguntas tipo test (decisión del usuario), la presentación general (Oracle objeto-relacional/Db4o, sin contenido práctico) y el «proyecto completo» de 4B (sin adjunto en el aula).

## Motor principal: SQLite (decisión del usuario, durante la ejecución)

«Se tiene que montar con SQLite todo lo que sea posible.» SQLite es la configuración principal en todos los bloques: pom con `hibernate-core` 7.4.15 + `hibernate-community-dialects` 7.4.15 + `org.xerial:sqlite-jdbc` 3.42.0.0; `hibernate.cfg.xml` con `org.sqlite.JDBC`, `jdbc:sqlite:orm_profesores.db?foreign_keys=on` y `org.hibernate.community.dialect.SQLiteDialect`; tablas y datos con `hbm2ddl.auto=create` + `import.sql` (opción A) o con un script propio (opción B). MySQL (solución publicada) y Oracle (ZIP) quedan como alternativas en `cfg-motores`. Peculiaridades de SQLite documentadas: FK solo con el pragma, ruta del `.db`, `database is locked`, `no such table`, `=` sensible a mayúsculas.

## Estado final

Bloques 0–9 completos. 194 consultas de aceptación en verde, validador de la skill con 0 errores y 0 avisos, test_build 14/14. Todo el SQL y las salidas esperadas de los ejercicios 1–3 y del integrador se han verificado en SQLite 3.50. No se ha verificado: compilación y ejecución del Java (sin JDK ni Maven) ni la prueba visual en navegador (el usuario pide no abrir navegadores sin preguntar).
