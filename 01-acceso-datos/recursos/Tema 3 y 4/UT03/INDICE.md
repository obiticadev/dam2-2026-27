# UT03 · Mapeo objeto-relacional

Material de **Acceso a Datos**, organizado a partir de la [sección UT03 del aula virtual](https://aulavirtual3.educa.madrid.org/ies.alonsodeavellan.alcala/course/section.php?id=30595), consultada el **13 de diciembre de 2026**.

Dos versiones del mismo material: **originales** para conservar la fuente y **Markdown** para estudiar y preparar posteriormente una presentación. Los libros y enunciados web se conservan como HTML de lectura local; los adjuntos descargables y los archivos extraídos de los ZIP mantienen su contenido original.

<a id="indice"></a>

## Índice

- [Teoría](#teoria)
- [Prácticas y ejercicios](#ejercicios)
- [Configuración y simulador](#recursos)
- [Documentos originales](#originales)
- [Cómo está organizado](#organizacion)
- [Observaciones del material publicado](#observaciones)

---

<a id="teoria"></a>

## Teoría

| Bloque | Contenido | Lectura |
|---|---|---|
| Presentación | Descripción y planificación publicadas en la sección | [Markdown](markdown/temario/00-presentacion-unidad.md) |
| 4A · ORM | Persistencia, Hibernate/JPA, entidades, configuración, relaciones, CRUD, cascadas, identificadores, estados y excepciones. **26 capítulos**. | [Markdown con índice](markdown/temario/4A-mapeo-objeto-relacional.md) |
| 4B · Proyecto | Creación del proyecto Maven, conexión Oracle y configuración Hibernate. **2 capítulos**. | [Markdown con índice](markdown/temario/4B-proyecto-hibernate-oracle-maven.md) |
| 4C · Consultas | Sintaxis HQL y consultas por criterios. **2 capítulos**. | [Markdown con índice](markdown/temario/4C-consultas-hql-y-criterios.md) |

**Orden sugerido de lectura:** 4A → 4B y configuración → relaciones y CRUD de 4A → 4C → ejercicios.

[↑ Volver al índice](#indice)

<a id="ejercicios"></a>

## Prácticas y ejercicios

| Material | Qué contiene | Lectura |
|---|---|---|
| Entrega 1 | Enunciado de configuración y primera inserción; cinco archivos solicitados | [Enunciado](markdown/ejercicios/01-entrega-configuracion.md) |
| Entrega 2 | Enunciado de la práctica de los apartados 8.1 a 8.5 | [Enunciado](markdown/ejercicios/02-entrega-relaciones.md) |
| Actividad no evaluable | Fechas y adjuntos publicados en Moodle | [Actividad](markdown/ejercicios/03-actividad-no-evaluable.md) |
| Ejercicios ORM | PDF completo en Markdown: esquema, datos iniciales, CRUD, `merge()` y búsqueda HQL | [Enunciados y tablas](markdown/ejercicios/04-ejercicios-orm.md) |
| Soluciones publicadas | Los tres archivos Java completos, incluida su preparación común | [Soluciones](markdown/ejercicios/05-soluciones-publicadas.md) |

Los apartados **8.1–8.5** corresponden a las relaciones uno a uno unidireccionales y bidireccionales, uno a muchos desordenadas y ordenadas, y muchos a muchos, dentro del [libro 4A](markdown/temario/4A-mapeo-objeto-relacional.md#ch36552).

[↑ Volver al índice](#indice)

<a id="recursos"></a>

## Configuración y simulador

- [Configuración del proyecto en Markdown](markdown/recursos/configuracion-proyecto.md): `HibernateUtils.java`, `Main.java` y las variantes `pom.xml` / `hibernate.cfg.xml` para Oracle, MySQL y SQLite.
- [Simulador de persistencia en Markdown](markdown/recursos/simulador-persistencia.md): contenido textual y código fuente completo.
- [Abrir el simulador interactivo original](originales/recursos/simulador_hibernate_jakarta_v2.html): usar un navegador; Markdown no ejecuta sus controles.
- El simulador conserva sus dependencias externas originales de Tailwind CSS y Google Fonts; para su presentación completa necesita conexión.
- Las **17 imágenes** del temario están incluidas localmente en ambas versiones.

[↑ Volver al índice](#indice)

<a id="originales"></a>

## Documentos originales

### Libros y enunciados web en HTML

- [Presentación de UT03](originales/temario/00-presentacion-unidad.html).
- [Libro 4A · Mapeo objeto-relacional](originales/temario/4A-mapeo-objeto-relacional.html).
- [Libro 4B · Proyecto Hibernate, Oracle y Maven](originales/temario/4B-proyecto-hibernate-oracle-maven.html).
- [Libro 4C · HQL y criterios](originales/temario/4C-consultas-hql-y-criterios.html).
- [Entrega 1](originales/ejercicios/01-entrega-configuracion.html).
- [Entrega 2](originales/ejercicios/02-entrega-relaciones.html).
- [Actividad no evaluable](originales/ejercicios/03-actividad-no-evaluable.html).

Estas exportaciones conservan el contenido docente, sin menús de Moodle, formularios, estado de entregas ni scripts de la plataforma. Las imágenes y los adjuntos del aula enlazan a copias locales. Las referencias externas y vídeos se mantienen como enlaces y requieren conexión.

### Adjuntos sin modificar

- [Ejercicios ORM.pdf](originales/ejercicios/Ejercicios%20ORM.pdf).
- [Solución.zip](originales/ejercicios/Soluci%C3%B3n.zip).
- [Ficheros de configuración para proyecto.zip](originales/recursos/configuracion/ficheros%20de%20configuraci%C3%B3n%20para%20proyecto.zip).
- [Simulador HTML](originales/recursos/simulador_hibernate_jakarta_v2.html).

Los ZIP también se encuentran descomprimidos bajo `originales/ejercicios/descomprimido/` y `originales/recursos/configuracion/descomprimido/`, incluidos los ZIP internos de las tres bases de datos.

[↑ Volver al índice](#indice)

<a id="organizacion"></a>

## Cómo está organizado

```text
UT03/
├── INDICE.md
├── originales/
│   ├── temario/          Libros y presentación en HTML
│   ├── ejercicios/       Enunciados HTML, PDF, ZIP y soluciones Java
│   └── recursos/        Configuraciones, imágenes y simulador
└── markdown/
    ├── temario/          Tres libros completos y presentación
    ├── ejercicios/       Prácticas, PDF convertido y soluciones
    ├── recursos/         Configuraciones y simulador documentados
    └── imagenes/         Imágenes locales utilizadas por el temario
```

Cada documento de lectura tiene su propio índice y enlaces de retorno. Abre los `.md` con la vista previa de un lector Markdown para utilizar la navegación.

[↑ Volver al índice](#indice)

<a id="observaciones"></a>

## Observaciones del material publicado

- El capítulo **«2. proyecto completo» de 4B no contiene enlace ni adjunto**, solo una instrucción de descarga. No se ha inventado un proyecto para suplirlo.
- Las secciones **Contenidos adicionales** y **Exámenes** de esta UT03 no muestran recursos.
- La presentación general menciona Oracle/Db4o y fechas de febrero/marzo de 2027, distintas del enfoque ORM de los libros y de las fechas de las prácticas. Se conserva por fidelidad al aula.
- Los ejemplos mezclan versiones y enfoques de Hibernate/JPA. No se han modernizado ni corregido silenciosamente. Las advertencias concretas de los archivos de configuración figuran en su documento.
- Se recopila el **material docente de esta sección**: no se incluyen tus archivos entregados, calificaciones ni contenidos de otras unidades.

[↑ Volver al índice](#indice)
