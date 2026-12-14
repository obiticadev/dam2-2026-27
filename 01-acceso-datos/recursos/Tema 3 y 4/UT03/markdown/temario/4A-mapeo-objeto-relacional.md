# 4A · Mapeo objeto-relacional (ORM)

[↑ Índice general](../../INDICE.md)

**Fuente:** [libro 4A del aula virtual](https://aulavirtual3.educa.madrid.org/ies.alonsodeavellan.alcala/mod/book/view.php?id=221730). **Capítulos:** 26.

> Contenido íntegro del libro, reorganizado para lectura. Solo se adapta la presentación: código en bloques, imágenes locales, índices y enlaces. No se actualizan versiones ni se corrigen los ejemplos del profesor silenciosamente. La numeración de líneas se elimina de los bloques de código.

<a id="indice"></a>

## Índice

- [1. Introducción](#apartado-01)
- [2. Persistencia de Objetos](#apartado-02)
- [3. Hibernate](#apartado-03)
  - [Consideraciones Generales de Funcionamiento en Hibernate](#apartado-04)
- [4. Anotaciones Java Persistence API (JPA) vs Hibernate](#apartado-05)
  - [1. JPA no es un framework, es una especificación](#apartado-06)
  - [2. Hibernate sí es real](#apartado-07)
  - [3. Las anotaciones de Hibernate son las de JPA](#apartado-08)
- [5. Clases anotadas](#apartado-09)
- [6. Mapeo de Entidades](#apartado-10)
  - [6.1. Configuración Hibernate](#apartado-11)
    - [1. Los dos modos de configuración](#apartado-12)
    - [Modo A: Hibernate nativo (hibernate.cfg.xml)](#apartado-13)
    - [Modo B: JPA estándar (persistence.xml)](#apartado-14)
    - [2. Lo que ganas y lo que pierdes con cada modo](#apartado-15)
      - [Con Hibernate nativo](#apartado-16)
      - [Con JPA estándar](#apartado-17)
    - [3. ¿Cuál es el mejor método?](#apartado-18)
- [7. Configurando](#apartado-19)
  - [7.1. Maven](#apartado-20)
    - [Introducción a Maven](#apartado-21)
  - [7.2. Configuración completa](#apartado-22)
    - [Referencias:](#apartado-23)
    - [Ficheros a configurar](#apartado-24)
    - [Configuración Resumida](#apartado-25)
- [8. Mapeo de relaciones](#apartado-26)
  - [8.1. Relaciones uno a uno (unidireccional)](#apartado-27)
  - [8.2. Relaciones uno a uno bidireccionales](#apartado-28)
    - [Código Java](#apartado-29)
  - [8.3. Relaciones uno a muchos(desordenada)](#apartado-30)
  - [8.4. Relaciones uno a muchos (ordenada)](#apartado-31)
  - [8.5. Relaciones muchos a muchos](#apartado-32)
  - [8.6. Operaciones CRUD](#apartado-33)
    - [Usando Hibernate](#apartado-34)
      - [SesionFactory](#apartado-35)
      - [Session](#apartado-36)
      - [Transacciones](#apartado-37)
      - [CRUD](#apartado-38)
      - [Guardar](#apartado-39)
      - [Leer](#apartado-40)
      - [Actualizar](#apartado-41)
      - [Borrar](#apartado-42)
      - [Guardar o actualizar (Merge)](#apartado-43)
        - [¿Qué hace merge() por dentro?](#apartado-44)
        - [Cómo usar merge() para hacer un Save or Update real](#apartado-45)
  - [8.7. Cascade](#apartado-46)
  - [8.8. Recomendaciones de uso cascadeType](#apartado-47)
    - [¿Qué significa CascadeType.ALL?](#apartado-48)
    - [Es adecuado usar CascadeType.ALL cuando:](#apartado-49)
    - [No es recomendable usar CascadeType.ALL en las siguientes situaciones:](#apartado-50)
    - [Ejemplo:](#apartado-51)
    - [Resumen](#apartado-52)
  - [8.9. Metodos equals y hashCode](#apartado-53)
    - [1. ¿Cómo funciona la caché interna de Hibernate?](#apartado-54)
    - [2. Ejemplo práctico del problema](#apartado-55)
    - [3. ¿Qué ocurre exactamente en el paso 2?](#apartado-56)
    - [4. La solución correcta](#apartado-57)
    - [Estrategias para implementar los métodos equals(Object) y  hashCode()](#apartado-58)
  - [8.10. Identificadores](#apartado-59)
    - [1. ¿Por qué son obligatorios los identificadores?](#apartado-60)
    - [2. Clave primaria física vs. Identificador lógico](#apartado-61)
    - [3. ¿Cómo se implementa en el código Java?](#apartado-62)
    - [Ejemplo práctico en código](#apartado-63)
  - [8.11. El identificador consta de un único atributo](#apartado-64)
  - [8.12. El identificador consta de varios atributos (NO ENTRA EN EL EXAMEN)](#apartado-65)
- [9. Trabajando con objetos](#apartado-66)
    - [Contexto de persistencia](#apartado-67)
    - [Estados de los objetos](#apartado-68)
  - [9.1. Contexto de persistencia](#apartado-69)
    - [Métodos de transición de estado (Ciclo de vida)](#apartado-70)
    - [persist(entidad) — Incorporar una entidad nueva](#apartado-71)
    - [find(Clase, id) — Recuperación inmediata](#apartado-72)
    - [getReference(Clase, id) — Recuperación diferida (Proxy)](#apartado-73)
    - [merge(entidad) — Reincorporar y sincronizar estado externo (INSERT o UPDATE)](#apartado-74)
    - [remove(entidad) — Programar eliminación](#apartado-75)
    - [detach(entidad) — Expulsar de la caché de primer nivel](#apartado-76)
    - [refresh(entidad) — Sobrescribir memoria con la BD](#apartado-77)
    - [Métodos de control global de la sesión y concurrencia](#apartado-78)
  - [9.2. Excepciones](#apartado-79)

---

<a id="ch36558"></a>
<a id="apartado-01"></a>

## 1\. Introducción

**El mapeo objeto-relacional** (más conocido por su nombre en inglés, Object-Relational mapping, o sus siglas O/RM, **ORM**, y O/R mapping) es una **técnica de programación** para convertir datos entre el sistema de tipos utilizado en **un lenguaje de programación orientado a objetos** y la utilización de una **base de datos relacional como motor de persistencia.**

En la práctica esto **crea una base de datos orientada a objetos virtual**, **sobre la base de datos relacional**. Esto posibilita el uso de las características propias de la orientación a objetos (básicamente herencia y polimorfismo). Hay paquetes comerciales y de uso libre disponibles que desarrollan el mapeo relacional de objetos, aunque algunos programadores prefieren crear sus propias herramientas ORM.  
  

![4A 01 orm](../imagenes/4A-01-orm.png)

Fuente: Tesis Previa a la Obtención del Título de Ingeniera en Sistemas Computacionales. Tatiana Alexandra Freire Reyes

  
Para llevar a cabo la persistencia se produce un mapeo entre tablas y clases; filas y objetos; y campos y propiedades.

![4A 02 5c511d8c 4b41 4422 a2f2 a6c26f21a456](../imagenes/4A-02-5c511d8c-4b41-4422-a2f2-a6c26f21a456.png)

Fuente: EDTeam

<a id="ch36547"></a>

[↑ Volver al índice](#indice)

<a id="apartado-02"></a>

## 2\. Persistencia de Objetos

**Introducción**

Cuando abordamos el desarrollo de una aplicación específicamente una orientada a objetos, uno de los primeros requerimientos que debemos resolver es la integración con una base de datos relacional para guardar, actualizar y recuperar la información que utiliza nuestra aplicación.

En esta unidad  se presenta los fundamentos, problema y la alternativa de solución común para la persistencia de Objetos en base de datos relacionales.

**¿Qué es Persistencia de Objetos?**

**La persistencia de objetos es la capacidad que tienen los objetos de sobrevivir al proceso que los creó; permitiendo al programador almacenar, transferir, y recuperar el estado de los objetos.**

La persistencia en Base de Datos relacionales se suele **implementar mediante frameworks que automatizan el proceso a partir de mapeos** (conocidos como Object Relational Mapping, ORM).

Estos framework ORM implementan un estándar ofrecido por Java llamado  
**JPA (Java Persistence API).**

**JPA es una especificación y no un Framework como tal ¿**Que quiere decir esto? Una especificación no es más que un documento en el cual se plasman las reglas que debe de cumplir cualquier proveedor que desee desarrollar una implementación de JPA, de tal forma que cualquier persona puede tomar la especificación y desarrollar su propia implementación de JPA.

Algunas implementaciones de JPA son:

-   Hibernate
-   EclipseLink
-   TopLink
-   OpenJPA

<a id="ch36541"></a>

[↑ Volver al índice](#indice)

<a id="apartado-03"></a>

## 3\. Hibernate

**Hibernate** es una herramienta de mapeo objeto-relacional (ORM) para la plataforma Java (y disponible también para .Net con el nombre de NHibernate) **que facilita el mapeo de atributos entre una base de datos relacional tradicional y el modelo de objetos de una aplicación, mediante archivos declarativos (XML) o anotaciones en los beans de las entidades que permiten establecer estas relaciones.**

Como todas las herramientas de su tipo, Hibernate busca solucionar el problema de la diferencia entre los dos modelos de datos coexistentes en una aplicación:

-   el usado en la memoria de la computadora (orientación a objetos) y
-   el usado en las bases de datos (modelo relacional).

Para lograr esto **permite al desarrollador detallar cómo es su modelo de datos, qué relaciones existen y qué forma tienen**. Con esta información Hibernate le permite a la aplicación manipular los datos en la base de datos operando sobre objetos, con todas las características de la [POO](https://es.wikipedia.org/wiki/Programaci%C3%B3n_orientada_a_objetos "Programación orientada a objetos").

**Hibernate convertirá los datos entre los tipos utilizados por Java y los definidos por** **[SQL](https://es.wikipedia.org/wiki/SQL "SQL"). Hibernate genera las sentencias SQL y libera al desarrollador del manejo manual de los datos que resultan de la ejecución de dichas sentencias, manteniendo la portabilidad entre todos los motores de bases de datos con un ligero incremento en el tiempo de ejecución.**

**Hibernate** está diseñado para ser flexible en cuanto al esquema de tablas utilizado, **para poder adaptarse a su uso sobre una base de datos ya existente.** También **tiene la funcionalidad de crear la base de datos a partir de la información disponible.**

**Hibernate ofrece también un lenguaje de consulta de datos llamado HQL** (*Hibernate Query Language*), al mismo tiempo que una [API](https://es.wikipedia.org/wiki/Application_Programming_Interface "Application Programming Interface") para construir las consultas.

Hibernate para Java puede ser utilizado en aplicaciones Java independientes o en aplicaciones [Java EE](https://es.wikipedia.org/wiki/Java_EE "Java EE"), mediante el componente **Hibernate Annotations** que implementa el estándar [JPA](https://es.wikipedia.org/wiki/Java_Persistence_API "Java Persistence API"), que es parte de esta plataforma.

Hibernate es software libre, distribuido bajo los términos de la licencia GNU LGPL.

Fuente: es.wikipedia.org  
  


[↑ Volver al índice](#indice)

<a id="apartado-04"></a>

### Consideraciones Generales de Funcionamiento en Hibernate

Para almacenar y recuperar objetos de la base de datos, el desarrollador interactúa con el motor de Hibernate mediante un objeto esencial llamado **Session (clase Session)**. Este concepto es uno de los más importantes dentro de Hibernate y se puede comparar de forma general al concepto de conexión en JDBC, ya que cumple un papel similar.

La Session permite:

-   **Delimitar operaciones relacionadas**: Agrupa acciones dentro de un proceso de negocio, lo que asegura que todas formen parte de un flujo coherente.
-   **Manejar transacciones**: Proporciona métodos para iniciar, confirmar o revertir transacciones, garantizando integridad en las operaciones.
-   **Servicios adicionales**: Ofrece funcionalidades como el manejo de caché, evitando interacciones innecesarias con la base de datos y mejorando el rendimiento.

Además, la clase Session incluye métodos clave como:

-   persist(Object object): Guarda un objeto en la base de datos.
-   createQuery(String queryString): Permite crear consultas dinámicas utilizando HQL (Hibernate Query Language).
-   beginTransaction(): Inicia una nueva transacción.
-   close(): Cierra la sesión y libera recursos asociados.

En resumen, el uso de la Session no solo facilita la interacción con la base de datos, sino que también permite un manejo eficiente de las operaciones relacionadas, asegurando consistencia, optimización y control en el acceso a los datos.

Hibernate **distingue entre objetos tipo transient y tipo persistent:**

-   **transient** son **objetos que sólo existen en memoria y no en un almacén de datos**, en algunos casos no serán almacenados jamás en la base de datos y en otros es un estado en el que se encuentran hasta ser almacenados en ella.
-   **Persistent se caracterizan por haber sido ya almacenados y ser por tanto objetos persistentes**.

Dicho de otra manera los objetos transient han sido instanciados por el desarrollador sin haberlos almacenado mediante una sesión, los objetos persistentes han sido creados y almacenados en una sesión o bien devueltos en una consulta realizada con la sesión.

**¿Por qué necesitamos Hibernate?**

Con Hibernate, **no es necesario preocuparse por cambios de base de datos,** como cambios manuales en los archivos de secuencia de comandos SQL que se evitan. Si alguna vez necesita cambiar la base de datos que utiliza su aplicación, puede ser fácilmente acomodado mediante la alteración de la propiedad dialect en el archivo de configuración. Hibernate te da el poder completo de SQL, algo que nunca fue ofrecido por los primeros frameworks ORM comerciales.

**Hibernate genera código JDBC basado en la base de datos subyacente elegida, por lo que le ahorra la molestia de escribir código JDBC.** También es compatible con la agrupación de conexiones. Las API que son usados por Hibernate son muy simples y fáciles de aprender. Los desarrolladores con muy poco conocimiento de SQL puede hacer uso de Hibernate, ya que disminuye la carga de la escritura de consultas SQL.

<a id="ch36557"></a>

[↑ Volver al índice](#indice)

<a id="apartado-05"></a>

## 4\. Anotaciones Java Persistence API (JPA) vs Hibernate


[↑ Volver al índice](#indice)

<a id="apartado-06"></a>

### 1\. JPA no es un framework, es una especificación

**JPA (Java Persistence API)** es solo un **documento/estándar** que define *cómo debería funcionar* la persistencia en Java EE. Es decir:

-   Define **qué** debe existir: anotaciones como `@Entity`, `@Table`, `@Id`, una interfaz `EntityManager`, etc.
    
-   Define **cómo se deben comportar** esas cosas.
    
-   Pero **no incluye código ejecutable**. No puedes "instalar JPA" y ponerte a trabajar con él.
    

Es parte de la especificación **EJB 3 (JSR 220)**, que es el documento oficial donde se describen esas reglas. Piensa en JPA como el "plano" o el "contrato".


[↑ Volver al índice](#indice)

<a id="apartado-07"></a>

### 2\. Hibernate sí es real

**Hibernate** es un **framework concreto**, con código de verdad, que **implementa** esa especificación. Es lo que realmente usas en tu aplicación para guardar/leer objetos de la base de datos.

-   Puede configurarse mediante **ficheros XML** o mediante **anotaciones**.
    
-   Cuando usas Hibernate, por debajo estás usando una implementación de JPA (Hibernate es la implementación de referencia más popular).
    

Analogía: JPA es como el "reglamento de construcción" y Hibernate es la "constructora" que realmente levanta el edificio siguiendo ese reglamento.


[↑ Volver al índice](#indice)

<a id="apartado-08"></a>

### 3\. Las anotaciones de Hibernate son las de JPA

-   Hibernate **adoptó las anotaciones del estándar JPA** (`@Entity`, `@Id`, `@Column`...). Es decir, cuando escribes esas anotaciones en tus clases, estás usando el estándar JPA, no algo propio de Hibernate.
    
-   No obstante, existe la posibilidad de configurar Hibernate mediante **ficheros XML**, en vez de anotaciones de JPA, en ese caso, ahí sí usas los **ficheros propietarios de Hibernate** (con su propio formato, sus etiquetas, etc.). Eso no es estándar JPA, es específico de Hibernate.

En la práctica, lo normal hoy es usar **Hibernate como implementación de JPA con anotaciones**, y los ficheros XML propios de Hibernate se ven más en proyectos antiguos o cuando necesitas funcionalidades que el estándar no cubre.

![4A 03 1366\_2000](../imagenes/4A-03-1366_2000.png)

 Fuente: www.genbeta.com

<a id="ch36555"></a>

[↑ Volver al índice](#indice)

<a id="apartado-09"></a>

## 5\. Clases anotadas

Las anotaciones que mas frecuentes en Hibernate  son las siguientes. Puedes consultar todas las anotaciones en la documentación de la [API jakarta.persistence](https://docs.oracle.com/javaee/7/api/javax/persistence/package-summary.html)

| **Anotación** | **Paquete / Import statement** | **Descripción** | **Enlace a Documentación (Jakarta EE 8)** |
| --- | --- | --- | --- |
| **@Entity** | jakarta.persistence.Entity | Especifica que la clase es una entidad. | [Ver doc](https://jakarta.ee/specifications/platform/8/apidocs/javax/persistence/Entity.html) |
| **@Table** | jakarta.persistence.Table | Especifica la tabla principal para la entidad anotada. | [Ver doc](https://jakarta.ee/specifications/platform/8/apidocs/javax/persistence/Table.html) |
| **@Column** | jakarta.persistence.Column | Especifica la columna mapeada para una propiedad o campo persistente. | [Ver doc](https://jakarta.ee/specifications/platform/8/apidocs/javax/persistence/Column.html) |
| **@Id** | jakarta.persistence.Id | Especifica la clave primaria de una entidad. | [Ver doc](https://jakarta.ee/specifications/platform/8/apidocs/javax/persistence/Id.html) |
| **@GeneratedValue** | jakarta.persistence.GeneratedValue | Proporciona la especificación de estrategias de generación para los valores de las claves primarias. | [Ver doc](https://jakarta.ee/specifications/platform/8/apidocs/javax/persistence/GeneratedValue.html) |
| **@Version** | jakarta.persistence.Version | Especifica el campo o propiedad de versión de una clase de entidad que sirve como su valor de bloqueo optimista. | [Ver doc](https://jakarta.ee/specifications/platform/8/apidocs/javax/persistence/Version.html) |
| **@OrderBy** | jakarta.persistence.OrderBy | Especifica el orden de los elementos de una asociación valorada en colección en el punto en que se recupera. | [Ver doc](https://jakarta.ee/specifications/platform/8/apidocs/javax/persistence/OrderBy.html) |
| **@Transient** | jakarta.persistence.Transient | Especifica que la propiedad o el campo no es persistente. | [Ver doc](https://jakarta.ee/specifications/platform/8/apidocs/javax/persistence/Transient.html) |
| **@Lob** | jakarta.persistence.Lob | Especifica que una propiedad o campo persistente debe persistirse como un objeto grande (Large Object). | [Ver doc](https://jakarta.ee/specifications/platform/8/apidocs/javax/persistence/Lob.html) |
| **Hibernate Association Mapping Annotations** |  |  |  |
| **@OneToOne** | jakarta.persistence.OneToOne | Especifica una asociación univaluada a otra entidad que tiene multiplicidad de uno a uno. | [Ver doc](https://jakarta.ee/specifications/platform/8/apidocs/javax/persistence/OneToOne.html) |
| **@ManyToOne** | jakarta.persistence.ManyToOne | Especifica una asociación univaluada a otra clase de entidad que tiene multiplicidad de muchos a uno. | [Ver doc](https://jakarta.ee/specifications/platform/8/apidocs/javax/persistence/ManyToOne.html) |
| **@OneToMany** | jakarta.persistence.OneToMany | Especifica una asociación multivaluada con multiplicidad de uno a muchos. | [Ver doc](https://jakarta.ee/specifications/platform/8/apidocs/javax/persistence/OneToMany.html) |
| **@ManyToMany** | jakarta.persistence.ManyToMany | Especifica una asociación multivaluada con multiplicidad de muchos a muchos. | [Ver doc](https://jakarta.ee/specifications/platform/8/apidocs/javax/persistence/ManyToMany.html) |
| **@PrimaryKeyJoinColumn** | jakarta.persistence.PrimaryKeyJoinColumn | Especifica una columna de clave primaria que se utiliza como clave externa para unirse a otra tabla. | [Ver doc](https://jakarta.ee/specifications/platform/8/apidocs/javax/persistence/PrimaryKeyJoinColumn.html) |
| **@JoinColumn** | jakarta.persistence.JoinColumn | Especifica una columna para unirse a una asociación de entidad o colección de elementos. | [Ver doc](https://jakarta.ee/specifications/platform/8/apidocs/javax/persistence/JoinColumn.html) |
| **@JoinTable** | jakarta.persistence.JoinTable | Especifica el mapeo de asociaciones. | [Ver doc](https://jakarta.ee/specifications/platform/8/apidocs/javax/persistence/JoinTable.html) |
| **@MapsId** | jakarta.persistence.MapsId | Designa un atributo de relación que proporciona el mapeo para una clave primaria EmbeddedId o una clave primaria simple. | [Ver doc](https://jakarta.ee/specifications/platform/8/apidocs/javax/persistence/MapsId.html) |
| **Hibernate Inheritance Mapping Annotations** |  |  |  |
| **@Inheritance** | jakarta.persistence.Inheritance | Especifica la estrategia de herencia que se utilizará para una jerarquía de clases de entidad. | [Ver doc](https://jakarta.ee/specifications/platform/8/apidocs/javax/persistence/Inheritance.html) |
| **@DiscriminatorColumn** | jakarta.persistence.DiscriminatorColumn | Especifica la columna discriminadora para las estrategias de mapeo de herencia. | [Ver doc](https://jakarta.ee/specifications/platform/8/apidocs/javax/persistence/DiscriminatorColumn.html) |
| **@DiscriminatorValue** | jakarta.persistence.DiscriminatorValue | Especifica el valor de la columna discriminadora para entidades del tipo dado. | [Ver doc](https://jakarta.ee/specifications/platform/8/apidocs/javax/persistence/DiscriminatorValue.html) |

En los siguientes subcapítulos nos centraremos en utilizar anotaciones para mapear tablas de una base de datos relacional utilizando clases con anotaciones.

**Nota sobre la documentación:** Los enlaces apuntan a la documentación de **Jakarta EE 8**. Jakarta EE es el proyecto de código abierto que continúa el desarrollo de Java EE bajo la Eclipse Foundation.

<a id="ch36544"></a>

[↑ Volver al índice](#indice)

<a id="apartado-10"></a>

## 6\. Mapeo de Entidades

**Una entidad es una clase que se desea hacer persistente, la persistencia se implementa con tablas  de bases de datos relacional., por ello, el concepto de Entidad se asocia a la de tabla.**

La tabla Profesor debe corresponder con la clase Profesor:

![uml profesor direccion](../imagenes/4A-04-uml-profe-.JPG)  

La tabla de persistencia que corresponde con esta clases:

Profesor( id, nombre, ape1, ape2)

**La clases Java deberán tener las siguientes características:**

-   **Deben tener un constructor público sin ningún tipo de argumentos.**
    
-   **Para cada propiedad que queramos persistir debe haber un método get/set asociado.**
    
-   **Implementar el interfaz [`Serializable`](http://docs.oracle.com/javase/7/docs/api/java/io/Serializable.html)  (En mi ejemplo esto no ha sido necesario)**
    

En el siguiente apartado veremos que hay varias formas de mapear entidades, veamos un ejemplo de la clase `Profesor` pero mapeada con anotaciones.

```java
@Entity
@Table(name="Profesor")
public class Profesor implements Serializable  {

    @Id
    @Column(name="Id")
    private int id;

    @Column(name="nombre")
    private String nombre;

    @Column(name="ape1")
    private String ape1;

    @Column(name="ape2")
    private String ape2;


    public Profesor(){
    }

    public Profesor(int id, String nombre, String ape1, String ape2) {
        this.id = id;
        this.nombre = nombre;
        this.ape1 = ape1;
        this.ape2 = ape2;
    }

    public int getId() {
        return id;
    }

    public void setId(int id) {
        this.id = id;
    }

    public String getNombre() {
        return nombre;
    }

    public void setNombre(String nombre) {
        this.nombre = nombre;
    }

    public String getApe1() {
        return ape1;
    }

    public void setApe1(String ape1) {
        this.ape1 = ape1;
    }

    public String getApe2() {
        return ape2;
    }

    public void setApe2(String ape2) {
        this.ape2 = ape2;
    }
}
```

Las anotaciones que se han usado son las siguientes:

-   **`@Entity`**: Se aplica a la clase e indica que esta clase Java es una entidad a persistir. Es una anotación estándar de JPA. En nuestro ejemplo estamos indicando que la clase `Profesor` es una entidad que se puede persistir.
    
-   **`@Table(name=“Profesor”)`**: Se aplica a la clase e indica el nombre de la tabla de la base de datos donde se persistirá la clase. Es opcional si el nombre de la clase coincide con el de la tabla. Es una anotación estándar de JPA. En nuestro ejemplo estamos indicando que la clase `Profesor` se persistirá en la tabla `Profesor` de la base de datos.
    
-   **`@Id`**: Se aplica a una propiedad Java e indica que este atributo es la clave primaria. Es una anotación estándar de JPA. En nuestro ejemplo estamos indicando que la propiedad Java `id` es la clave primaria.
    
-   **`@Column(name=“Id”)`**: Se aplica a una propiedad Java e indica el nombre de la columna de la base de datos en la que se persistirá la propiedad. Es opcional si el nombre de la propiedad Java coincide con el de la columna de la base de datos. Es una anotación estándar de JPA. En nuestro ejemplo estamos indicando que la propiedad Java `id` se persistirá en una columna llamada `Id`.
    
-   **`@Column(name=“nombre”)`**: Se aplica a una propiedad Java e indica el nombre de la columna de la base de datos en la que se persistirá la propiedad. Es opcional si el nombre de la propiedad Java coincide con el de la columna de la base de datos. Es una anotación estándar de JPA. En nuestro ejemplo estamos indicando que la propiedad Java `nombre` se persistirá en una columna llamada `nombre`.
    
-   **`@Column(name=“ape1”)`**: Es igual al caso anterior pero para la propiedad `ape1`.
    
-   **`@Column(name=“ape2”)`**: Es igual al caso anterior pero para la propiedad `ape2`.
    

En el ejemplo anterior se han omitido los metodos geter y seter para simplificar. Usando anotaciones se persisten todas las propiedades que tengan los métodos `get/set`. Si no queremos que un atributo persista, lo anotaremos con **`@Transient.`**  

<a id="ch36564"></a>

[↑ Volver al índice](#indice)

<a id="apartado-11"></a>

### 6.1. Configuración Hibernate

Hibernate se puede configurar de dos maneras principales, y la elección entre ellas determina no solo el archivo de configuración, sino también las clases y métodos que usarás en tu código Java. La diferencia esencial es: **¿trabajas directamente con la API propietaria de Hibernate, o a través del estándar JPA?**

* * *


[↑ Volver al índice](#indice)

<a id="apartado-12"></a>

#### 1\. Los dos modos de configuración


[↑ Volver al índice](#indice)

<a id="apartado-13"></a>

#### Modo A: Hibernate nativo (`hibernate.cfg.xml`)

Aquí usas la API original de Hibernate. El archivo `hibernate.cfg.xml` se coloca normalmente en la raíz del classpath (por ejemplo, `src/main/resources`) y contiene toda la configuración de conexión y las referencias a las entidades .

**A grandes rasgos, la configuración incluye:**

-   Propiedades de conexión JDBC (driver, URL, usuario, contraseña).
    
-   Dialecto de la base de datos.
    
-   Listado de clases entidad mediante `<mapping class="..."/>`.
    
-   Opciones específicas de Hibernate como `hbm2ddl.auto` o configuración de caché de segundo nivel .
    

En el código Java, arrancas Hibernate así:

java

```java
SessionFactory sf = new Configuration().configure().buildSessionFactory();
```

Y luego trabajas con `Session` y métodos como `session.save(entidad)`.


[↑ Volver al índice](#indice)

<a id="apartado-14"></a>

#### Modo B: JPA estándar (`persistence.xml`)

Aquí usas la especificación JPA, y Hibernate actúa simplemente como el proveedor que la implementa. El archivo **debe** llamarse `persistence.xml` y ubicarse en `META-INF/` dentro del classpath (por ejemplo, `src/main/resources/META-INF/persistence.xml`).

**A grandes rasgos, la configuración incluye:**

-   Un `<persistence-unit>` con un nombre.
    
-   El `<provider>` que indica qué implementación de JPA se usa (Hibernate, EclipseLink, etc.).
    
-   Las clases entidad (o el modo de descubrimiento automático).
    
-   Las propiedades de conexión, que en JPA suelen usar prefijos estándar como `javax.persistence.jdbc.*` o `jakarta.persistence.jdbc.*`, aunque también puedes pasar propiedades específicas de Hibernate .
    

En el código Java, arrancas JPA así:

java

```text
EntityManagerFactory emf = Persistence.createEntityManagerFactory("nombreDeLaUnidad");
```

Y luego trabajas con `EntityManager` y métodos como `em.persist(entidad)`.

> **Nota importante sobre el `pom.xml`:** El `pom.xml` de Maven no configura la persistencia. Solo declara las dependencias (Hibernate, el driver JDBC, etc.). La configuración real de la conexión va siempre en `hibernate.cfg.xml` o en `persistence.xml`, según el modo elegido.

* * *


[↑ Volver al índice](#indice)

<a id="apartado-15"></a>

#### 2\. Lo que ganas y lo que pierdes con cada modo


[↑ Volver al índice](#indice)

<a id="apartado-16"></a>

##### Con Hibernate nativo

**Lo que ganas:**

-   **Acceso a características avanzadas de Hibernate** que no están cubiertas por el estándar JPA, como ciertos detalles de la gestión de caché de segundo nivel o configuraciones muy específicas del proveedor .
    
-   **Control más directo** sobre el comportamiento del ORM en escenarios que requieren ajustes finos.
    

**Lo que pierdes:**

-   **Portabilidad.** Tu código queda atado a Hibernate. Si algún día quisieras cambiar a otro ORM (EclipseLink, por ejemplo), tendrías que reescribir toda la capa de persistencia: cambiar `Session` por `EntityManager`, `save` por `persist`, etc. .
    
-   **Estandarización.** El código no sigue un estándar de Java, lo que puede dificultar la incorporación de nuevos desarrolladores familiarizados con JPA.
    


[↑ Volver al índice](#indice)

<a id="apartado-17"></a>

##### Con JPA estándar

**Lo que ganas:**

-   **Portabilidad.** Tu código Java solo depende de `javax.persistence.*` (o `jakarta.persistence.*`). Cambiar de proveedor es, en teoría, tan simple como cambiar el `<provider>` en `persistence.xml` y ajustar dependencias, sin tocar el código de negocio .
    
-   **Estandarización y familiaridad.** JPA es el estándar de facto en el ecosistema Java (especialmente con Spring Boot), por lo que hay más documentación, más desarrolladores que lo conocen y mejor integración con frameworks modernos .
    

**Lo que pierdes:**

-   **Acceso inmediato a lo específico de Hibernate.** Si necesitas una característica que Hibernate ofrece pero JPA no expone, tendrías que salirte del estándar (usar la API nativa subyacente o configuración específica), lo que rompe parcialmente la portabilidad .
    
-   **Una capa adicional de abstracción** que, en casos muy concretos de rendimiento extremo, puede limitar el control directo sobre la implementación.
    

* * *


[↑ Volver al índice](#indice)

<a id="apartado-18"></a>

#### 3\. ¿Cuál es el mejor método?

Para la mayoría de proyectos modernos, **JPA es la opción recomendada**. La razón principal es el desacoplamiento: escribes tu lógica de persistencia contra un estándar y no contra un proveedor concreto. Esto facilita el mantenimiento, las pruebas y una eventual migración .

Hibernate nativo tiene sentido si:

-   Necesitas alguna funcionalidad muy específica de Hibernate que JPA no cubre.
    
-   Estás manteniendo un proyecto legacy que ya está construido sobre la API nativa y migrarlo no es rentable.
    

Si empiezas un proyecto nuevo, **usa JPA con `persistence.xml`** (o, mejor aún, con Spring Boot, que abstrae casi toda esa configuración XML).

No obstante en los ejemplos de este tema **utilizaremos Hibernate Nativo**

<a id="ch36556"></a>

[↑ Volver al índice](#indice)

<a id="apartado-19"></a>

## 7\. Configurando

Como con cualquier otro framework es necesario configurarlo para su correcto funcionamiento.

La instalación del plugin para Hibernate la puedes encontrar en esta unidad en un fichero aparte

 Sin embargo, aún quedan aspectos que debemos configurar como:

-   Datos de conexión a la base de datos
    
-   Ubicación de las clases a persistir.
    
-   Nivel de Log
    

La forma de configurar hibernate es usando el fichero XML de configuración llamado **hibernate.cfg.xml.** Este fichero deberemos guardarlo en el paquete raíz de nuestras clases Java, es decir fuera de cualquier paquete.Si estamos usando NetBeans deberá ser en la carpeta src de nuestro proyecto.

La información que contiene es la siguiente:

-   Propiedades de configuración.
    
-   Las clases que se quieren mapear.
    

El fichero tiene la siguiente estructura:

```xml
<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE hibernate-configuration PUBLIC "-//Hibernate/Hibernate Configuration DTD 3.0//EN" "http://www.hibernate.org/dtd/hibernate-configuration-3.0.dtd">
<hibernate-configuration>
  <session-factory>
    <property name="connection.driver_class">nombre_driver</property>
    <property name="connection.url">url_base_datos</property>
    <property name="connection.username">usuario</property>
    <property name="connection.password">contraseña</property>
    <property name="dialect">dialecto</property>
    

    <mapping resource="fichero_mapeo.hbm.xml"/>
    <mapping class="clase_anotada"/>

  </session-factory>
</hibernate-configuration>
```

El tag  `<session-factory>`  contiene la configuración de hibernate, no debe tener ninguna propiedad.  
El resto de las etiquetas son: `</property>`, para especificar las propiedades JDBC de Hibernate y `<mapping>`, con el atributo class si utilizamos clases anotadas o  resource si el mapeo se realiza con ficheros de mapeo hbm.xml  
  

<a id="ch36556-d0e1793"></a>

  
Propiedades JDBC de Hibernate

| Nombre de propiedad | Propósito |
| --- | --- |
| hibernate.connection.driver\_class | *clase del driver jdbc* |
| hibernate.connection.url | *URL de jdbc* |
| hibernate.connection.username | *usuario de base de datos* |
| hibernate.connection.password | *contraseña del usuario de base de datos* |
| hibernate.connection.pool\_size | *número máximo de conexiones manejadas por pooling* |

<a id="ch36556-d0e1793"></a>
<a id="ch36556-d0e1793"></a>

<a id="ch36563"></a>

[↑ Volver al índice](#indice)

<a id="apartado-20"></a>

### 7.1. Maven


[↑ Volver al índice](#indice)

<a id="apartado-21"></a>

#### Introducción a Maven

Una de las herramientas más útiles a la hora de utilizar librerías de terceros (como JPA e Hibernate) es Maven.

Maven es una herramienta capaz de **gestionar un proyecto software Java completo**, desde la etapa en la que se comprueba que el código es correcto, hasta que se despliega la aplicación, pasando por la ejecución de pruebas y generación de informes y documentación.

Y por otro lado, Maven es un **sistema de gestion de dependencias (o librerías)** muy potente que nos permite indicar qué librerías utiliza el software que estamos desarrollando en un **fichero de configuración POM**, sin necesidad de descargarlas manualmente gracias a su repositorio remoto (Maven central).

<a id="ch36640"></a>

[↑ Volver al índice](#indice)

<a id="apartado-22"></a>

### 7.2. Configuración completa

Vamos a ver los pasos para realizar una configuración completa de Hibernate en Eclipse con la una BBDD MySQL, con la configuración de Hibernate Nativo. (hibernate.cfg.xml)


[↑ Volver al índice](#indice)

<a id="apartado-23"></a>

#### Referencias:

[watch](https://www.youtube.com/watch?v=_F_-wNCahL0)

[watch](https://www.youtube.com/watch?v=BJY4966Z3KY&list=PLkVpKYNT_U9eTicIIaqR9YUoIZ5V4ZXpS)

-   [4B creación de un proyecto de mapeo con hibernate. Base de datos Oracle. MavenLibro](4B-proyecto-hibernate-oracle-maven.md)
    

Documentación

[https://hibernate.org/orm/documentation/](https://hibernate.org/orm/documentation/)

[https://jakarta.ee/specifications/platform/8/](https://jakarta.ee/specifications/platform/8/)

[https://jakarta.ee/specifications/platform/8/apidocs/](https://jakarta.ee/specifications/platform/8/apidocs/)

Obsoleto: [https://docs.hibernate.org/stable/orm/javadocs/](https://docs.hibernate.org/stable/orm/javadocs/)


[↑ Volver al índice](#indice)

<a id="apartado-24"></a>

#### Ficheros a configurar

Para la confuguración vamos a necesitar 5 ficheros:

pom.xml → Incluir las dependencias de Hibernate y del conector SQL  
hibernate.cfg.xml → Conexión a la base de datos y definición de las entidades  
Usuario.java → Clase que va a ser mapeada con sus anotaciones  
HibertanteUtil.java → Clase para obtener la sesión  
Pruebas.java → Clase con el main para utilizar las herramientas de hibernate para hacer operaciones CRUD con las clases


[↑ Volver al índice](#indice)

<a id="apartado-25"></a>

#### Configuración Resumida

1.  Agregar dependencias maven en el fichero pom.xml:
    -   hibernate-core
    -   Driver de base de datos: mysql, postgresql, etc, el que se quiera.
2.  Crear fichero 'hibernate.cfg.xml' en la carpeta src/main/resources y configurarlo
    -   Conexión a la BBDD
    -   Dialecto de la BBDD
    -   Mostrar y formatear el SQL generado (útil en desarrollo)
    -   Gestión automática del esquema (depende del entorno)
    -   Importante: Registro de clases entidad
3.  Crear objeto SessionFactory desde java
    -   Usuario.java → Clase que va a ser mapeada con sus anotaciones
    -   HibertanteUtil.java → Clase para obtener la sesión
    -   Pruebas.java → Clase con el main para utilizar las herramientas de hibernate para hacer operaciones CRUD con las clases

<a id="ch36545"></a>

[↑ Volver al índice](#indice)

<a id="apartado-26"></a>

## 8\. Mapeo de relaciones

Esta unidad llamada “Relaciones” explica como realizar las distintas relaciones entre entidades de Hibernate.

Se estudiaran las relaciones:

-   Uno a uno (unidireccional)
-   Uno a uno (bidireccional)
-   Uno a muchos (desordenada)
-   Uno a muchos (ordenada)
-   Muchos a mucho

  
  

<a id="ch36552"></a>

[↑ Volver al índice](#indice)

<a id="apartado-27"></a>

### 8.1. Relaciones uno a uno (unidireccional)

La relación uno a uno en Hibernate consiste simplemente en que un objeto tenga una referencia a otro objeto de forma que al persistirse el primer objeto también se persista el segundo.

En esta lección la relación va a ser unidireccional es decir que que la relación *uno a uno* va a ser en un único sentido.

En el ejemplo siguiente, cada profesor tiene un domicilio. El diagrama de clases y el esquema relacional es el siguiente:

![uml profesor dirección](../imagenes/4A-05-uml-profe-direccion.JPG)

Profesor(id, nombre, ape1, ape2)

Direccion(id, calle, numero, poblacion, provincia, Idprofesor)

fk:Direccion ------Idprofesor---------> Profesor

El código fuente de la clase `Profesor` queda de la siguiente forma:

```java
import java.io.Serializable;
import javax.persistence.*;


@Entity
@Table(name="Profesor")
public class Profesor implements Serializable  {

    @Id
    @Column(name="Id")
    private int id;

    @Column(name="nombre")
    private String nombre;

    @Column(name="ape1")
    private String ape1;

    @Column(name="ape2")
    private String ape2;

    @OneToOne(cascade=CascadeType.ALL)
    @PrimaryKeyJoinColumn
    private Direccion direccion;
}
```

<a id="ch36552-clase_profesor_anotada"></a>
Clase Profesor anotada

A la propiedad `direccion` (línea 24) se han añadido dos anotaciones para indicar la relación *uno a uno* y que ésta relación se implemente mediante la clave primaria.

-   **@OneToOne(cascade=CascadeType.ALL)**: Esta anotación indica la relación *uno a uno* de las 2 tablas. Tambien indicamos el valor de `cascade`  
    
    El significado de CascadeType.ALL es que la persistencia propagará (en cascada) todas las operaciones de EntityManager (PERSIST, REMOVE, REFRESH, MERGE, DETACH) a las entidades relacionadas.
    
-   **@PrimaryKeyJoinColumn**: Indicamos que la relación entre las dos tablas se realiza mediante la clave primaria. En caso de no incluir esta anotación `@PrimaryKeyJoinColumn` se producirá un error indicando que falta la columna `direccion_Id` en la tabla `Profesor`.
    

En código de `Direccion` no es necesario indicar nada sobre la relación, ya que es unidireccional.

-   `Profesor.Id` es **PK de Profesor** y **FK que referencia a `Direccion.id`**.
    
-   El valor de `Id` en `Profesor` debe coincidir con el `id` de la `Direccion` asociada (Hibernate lo sincroniza al persistir, ya que `@PrimaryKeyJoinColumn` sin argumentos usa la PK de la entidad propietaria).
    

```java
import java.io.Serializable;
import javax.persistence.Column;
import javax.persistence.Entity;
import javax.persistence.Id;
import javax.persistence.Table;


@Entity
@Table(name="Direccion")
public class Direccion implements Serializable  {

    @Id
    @Column(name="Id")
    private int id;

    @Column(name="calle")
    private String calle;

    @Column(name="numero")
    private int numero;

    @Column(name="poblacion")
    private String poblacion;

    @Column(name="provincia")
    private String provincia;
}
```

<a id="ch36552-codigo_java"></a>
**Código Java**

Ahora que ya tenemos preparadas las clase Java para que puedan persistirse veamos el código necesario para persistirlas.

```java
        Direccion direccion=new Direccion(1, "Plaza del ayuntamiento", 8, "Xativa", "Valencia");
        Profesor profesor=new Profesor(1, "Juan", "Perez", "García");
        profesor.setDireccion(direccion);

        Session session=sessionFactory.openSession();
        session.beginTransaction();

        session.save(profesor);

        session.getTransaction().commit();
        session.close();
```

Como podemos ver no hay **nada** nuevo en el código Java para persistir una relación *uno a uno*, simplemente creamos las 2 clases (Líneas 1 y 2) y establecemos la relación entre ambas asignando al objeto `Profesor` la referencia al objeto `Direccion` (Línea 3). Por último, simplemente persistimos la clase `Profesor` tal y como se ha explicado anteriormente.

Al ejecutar el ejemplo Hibernate vemos cómo se han creado las filas en las tablas `Profesor` y `Direccion` mientras que desde Java solo se ha persistido la clase `Profesor`.

  

<a id="ch36553"></a>

[↑ Volver al índice](#indice)

<a id="apartado-28"></a>

### 8.2. Relaciones uno a uno bidireccionales

Esta lección es muy similar a la anterior , pero en éste caso la relación entre las clases `Profesor`y `Direccion` va a ser bidireccional.

El código fuente de la clase `Profesor` queda de la siguiente forma:

```java
import java.io.Serializable;
import javax.persistence.*;


@Entity
@Table(name="Profesor")
public class Profesor implements Serializable  {

    @Id
    @Column(name="Id")
    private int id;

    @Column(name="nombre")
    private String nombre;

    @Column(name="ape1")
    private String ape1;

    @Column(name="ape2")
    private String ape2;

    @OneToOne(cascade=CascadeType.ALL)
    @PrimaryKeyJoinColumn
    private Direccion direccion;
}
```

<a id="ch36553-clase_profesor_anotada"></a>
Clase Profesor anotada

la "columna que hace la relación entre tablas" es la **columna `Id` de la tabla `Profesor`**, que hace doble función: clave primaria de `Profesor` y clave foránea hacia `Direccion`.

A la propiedad `direccion` (línea 24) se han añadido dos anotaciones para indicar la relación *uno a uno* y que esta relación se implementa mediante la clave primaria.

-   **@OneToOne(cascade=CascadeType.ALL)**: Esta anotación indica la relación *uno a uno* de las 2 tablas. También indicamos el valor de `cascade` al igual que en el fichero de hibernate.
    
-   **@PrimaryKeyJoinColumn**: Indicamos que la relación entre las dos tablas se realiza mediante la clave primaria.
    

En caso de no incluir la anotación `@PrimaryKeyJoinColumn` se producirá un error indicando que falta la columna `direccion_Id` en la tabla `Profesor`.

Notar que si utilizamos anotaciones es necesario usar `@PrimaryKeyJoinColumn` mientras que usando el fichero `.hbm.xml` no es necesario indicarlo.

Más información sobre el atributo `cascade` en [Cascade](http://cursohibernate.es/doku.php?id=unidades:03_relaciones:06_cascade "unidades:03_relaciones:06_cascade")

El código de `Direccion` es similar al anterior.

```java
import java.io.Serializable;
import javax.persistence.Column;
import javax.persistence.Entity;
import javax.persistence.Id;
import javax.persistence.Table;


@Entity
@Table(name="Direccion")
public class Direccion implements Serializable  {

    @Id
    @Column(name="Id")
    private int id;

    @Column(name="calle")
    private String calle;

    @Column(name="numero")
    private int numero;

    @Column(name="poblacion")
    private String poblacion;

    @Column(name="provincia")
    private String provincia;

    @OneToOne(cascade=CascadeType.ALL)
    @PrimaryKeyJoinColumn
    private Profesor profesor;
}
```

<a id="ch36553-clase_direccion_anotada"></a>
Clase Direccion anotada

Como en el caso anterior vemos cómo debemos incluir los tags `@OneToOne` y `@PrimaryKeyJoinColumn` (Líneas 22 y 23) para establecer la relación entre `Direccion` y `Profesor`.


[↑ Volver al índice](#indice)

<a id="apartado-29"></a>

#### 
<a id="ch36553-codigo_java"></a>
Código Java

Ahora que ya tenemos preparadas las clase Java para que puedan persistirse veamos el código necesario para persistirlas.

```java
Direccion direccion1=new Direccion(3, "Calle de la sarten", 23, "Manises", "Valencia");
Profesor profesor1=new Profesor(3, "Sergio", "Mateo", "Ramis");
profesor1.setDireccion(direccion1);
direccion1.setProfesor(profesor1);

Direccion direccion2=new Direccion(4, "Calle Luis lamarca", 45, "Torrente", "Valencia");
Profesor profesor2=new Profesor(4, "Paco", "Moreno", "Díaz");
profesor2.setDireccion(direccion2);
direccion2.setProfesor(profesor2);


Session session=sessionFactory.openSession();
session.beginTransaction();

session.save(profesor1);
session.save(direccion2);

session.getTransaction().commit();
session.close();
```

<a id="ch36553-persistiendo_la_clase_profesor"></a>
Persistiendo la clase Profesor

El ejemplo incluye dos casos:

-   Crear un objeto `direccion1` y otro `profesor1` (líneas 1 y 2), crear las relaciones (líneas 3 y 4) y finalmente en la línea 16 guardar el objeto `profesor1`.
    
-   Crear un objeto `direccion2` y otro `profesor2` (líneas 6 y 7), crear las relaciones (líneas 8 y 9) y finalmente en la línea 17 guardar el objeto `direccion2`.
    

En ambos casos el resultado aparente es el mismo , se guarda tanto el objeto `Direccion`como el objeto `Profesor` al ser la relación bidireccional aunque realmente los 2 casos **no** son iguales; veamos ahora el porqué.

En el primer caso, si persistimos un objeto `Profesor` se inserta directamente dicho objeto en la base de datos por lo que **no** puede existir ya la fila pero sí que se permite que la `Direccion` ya exista, actualizándose en dicho caso. Pero en el segundo caso si persistimos el objeto `Direccion` lo que ocurre es lo contrario, no podrá existir la fila de la dirección pero sí podrá existir la fila del `Profesor`.

<a id="ch36542"></a>

[↑ Volver al índice](#indice)

<a id="apartado-30"></a>

### 8.3. Relaciones uno a muchos(desordenada)

La relación uno a muchos consiste simplemente en que un objeto *padre* tenga una lista **sin ordenar** de otros objetos *hijo* de forma que al persistirse el objeto principal también se persista la lista de objetos *hijo*. Esta relación también suele llamarse *maestro-detalle* o *padre-hijo*.  

En el siguiente diagrama UML se ve que la relación desde `Profesor` hacía `CorreoElectronico` y viceversa, y el esquema relacional correpondiente.

  

![uml profesor correo](../imagenes/4A-06-uml-profe-correos.png)  

**Las tablas de la base de datos:**

```text
Profesor(id, nombre, ape1,ape2)
CorreoElectronico( idCorreo, direccionCorreo, Idprofesor)
```

```text
                         IdProfesor
fk CorreoElectronico-----------------------------> Profesor
```

  

Podemos ver cómo la tabla `CorreoElectronico` contiene como clave ajena la clave primaria de la tabla `Profesor` y de esa forma se establece la relación uno a muchos.  

El código fuente de la clase `Profesor` queda de la siguiente forma:

```java
@Entity
@Table(name="Profesor")
public class Profesor implements Serializable  {

    @Id
    @Column(name="Id")
    private int id;

    @Column(name="nombre")
    private String nombre;

    @Column(name="ape1")
    private String ape1;

    @Column(name="ape2")
    private String ape2;

    @OneToMany(mappedBy="profesor",cascade= CascadeType.ALL)
    private Set<CorreoElectronico> correosElectronicos;


    public Profesor(){
    }

    public Profesor(int id, String nombre, String ape1, String ape2) {
        this.id = id;
        this.nombre = nombre;
        this.ape1 = ape1;
        this.ape2 = ape2;
    }
}
```

<a id="ch36542-clase_profesor_anotada"></a>
Clase Profesor anotada

A la propiedad `correosElectronicos` se ha añadido una anotación para indicar la relación *uno a muchos*.

-   **OneToMany**:Como su nombre indica le dice a Hibernate que esta propiedad contendrá la lista de *hijos*.
    
    -   **mappedBy**: Este atributo contendrá el nombre de la propiedad Java de la clase *hija* que enlaza con la clase *padre*. En nuestro ejemplo es el nombre de la propiedad `profesor` que se encuentra en la clase `CorreoElectronico`.
        
    -   **cascade**: Este atributo tiene el mismo significado que el del fichero de mapeo de Hibernate. Mas información en Cascade.
        

El código de la clase CorreoElectronico es el siguiente:

```java
@Entity
@Table(name="CorreoElectronico")
public class CorreoElectronico implements Serializable {

    @Id
    @Column(name="IdCorreo")
    private int idCorreo;

    @Column(name="DireccionCorreo")
    private String direccionCorreo;

    @ManyToOne
    @JoinColumn(name="IdProfesor")
    private Profesor profesor;

    public CorreoElectronico() {

    }

    public CorreoElectronico(int idCorreo,String direccionCorreo,Profesor profesor) {
        this.idCorreo=idCorreo;
        this.direccionCorreo=direccionCorreo;
        this.profesor=profesor;
    }
}
```

<a id="ch36542-clase_correoelectronico_anotada"></a>
Clase CorreoElectronico anotada

A la propiedad `profesor` se han añadido dos anotaciones para indicar la relación:

-   **ManyToOne**:Al ser el otro lado de la relación indicamos que desde este lado es una relación *muchos a uno*.
    
-   **JoinColumn**: Indicaremos el nombre de la columna que en la tabla *hija* contiene la clave ajena a la tabla *padre*. En nuestro ejemplo es la columna de la base de datos `IdProfesor` que se encuentra en la tabla `CorreoElectronico` la cual enlaza con la tabla `Profesor`.
    

<a id="ch36542-codigo_java"></a>
**Código Java**

Ahora que ya tenemos preparadas las clase Java para que puedan persistirse veamos el código necesario para persistirlas.

```java
Profesor profesor=new Profesor(7, "Sara", "Barrrera", "Salas");
Set<CorreoElectronico> correosElectronicos=new HashSet<>();
correosElectronicos.add(new CorreoElectronico(3, "sara@yahoo.com",profesor));
correosElectronicos.add(new CorreoElectronico(2, "sara@hotmail.com",profesor));
correosElectronicos.add(new CorreoElectronico(1, "sara@gmail.com",profesor));

profesor.setCorreosElectronicos(correosElectronicos);

Session session=sessionFactory.openSession();
session.beginTransaction();

session.save(profesor);


session.getTransaction().commit();
session.close();
```

<a id="ch36542-persistiendo_la_clase_profesor"></a>
Persistiendo la clase Profesor

La explicación del código es la siguiente:

-   En la línea 1 se crea el objeto `Profesor`
    
-   En la segunda línea se crea el objeto `HashSet` que implementa el interfaz [`Set`](http://docs.oracle.com/javase/7/docs/api/java/util/Set.html) el cual contendrá la lista de hijos.
    
-   Desde las líneas 3 a la 5 se crean los objetos `CorreoElectronico` y se añaden al [`Set`](http://docs.oracle.com/javase/7/docs/api/java/util/Set.html).
    
-   En la línea 7 se establece la relación entre la lista de hijos (`CorreoElectronico`) y el padre (`Profesor`).
    
-   En la línea 12 se guarda el objeto `Profesor` y automáticamente se guardan también sus hijos.
    

  
  

<a id="ch36549"></a>

[↑ Volver al índice](#indice)

<a id="apartado-31"></a>

### 8.4. Relaciones uno a muchos (ordenada)

La relación uno a muchos consiste simplemente en que un objeto *padre* tenga una lista ordenada de objetos *hijo* de forma que al persistirse el objeto principal también se persista la lista de objetos *hijo*. Esta relación también suele llamarse *maestro-detalle* o *padre-hijo*.  

El diagrama UML y el esquema relacional no difieren del de las relaciones uno a muchas desordenada.

El código fuente de la clase `Profesor` queda de la siguiente forma:

```java
@Entity
@Table(name="Profesor")
public class Profesor implements Serializable  {

    @Id
    @Column(name="Id")
    private int id;

    @Column(name="nombre")
    private String nombre;

    @Column(name="ape1")
    private String ape1;

    @Column(name="ape2")
    private String ape2;

    @OneToMany(cascade= CascadeType.ALL, mappedBy="profesor")
    
    @IndexColumn(name="idx")
    private List<CorreoElectronico> correosElectronicos;


    public Profesor(){
    }

    public Profesor(int id, String nombre, String ape1, String ape2) {
        this.id = id;
        this.nombre = nombre;
        this.ape1 = ape1;
        this.ape2 = ape2;
    }
}
```

<a id="ch36549-clase_profesor_anotada"></a>
Clase profesor anotada

A la propiedad `correosElectronicos` se ha añadido una anotación para indicar la relación *uno a muchos*.

-   **OneToMany**:Como su nombre indica le dice a Hibernate que esta propiedad contendrá la lista de *hijos*.
    
    -   **cascade**: Este atributo tiene el mismo significado que el del fichero de mapeo de Hibernate. Mas información en [Cascade](https://docs.jboss.org/hibernate/orm/5.2/userguide/html_single/Hibernate_User_Guide.html#basic).
        
-   **JoinColumn**: Indicaremos el nombre de la columna que en la tabla *hija* contiene la clave ajena a la tabla *padre*. En nuestro ejemplo es la columna de la base de datos `IdProfesor` que se encuentra en la tabla `CorreoElectronico` la cual enlaza con la tabla `Profesor`.
    
-   **IndexColumn**: Indicaremos el nombre de la columna que en la tabla *hija* contiene el orden dentro de la lista de *hijos*. En nuestro ejemplo es la columna de la base de datos `idx` que se encuentra en la tabla `CorreoElectronico`.
    

El código de la clase CorreoElectronico es el siguiente:

```java
@Entity
@Table(name="CorreoElectronico")
public class CorreoElectronico implements Serializable {

    @Id
    @Column(name="IdCorreo")
    private int idCorreo;

    @Column(name="DireccionCorreo")
    private String direccionCorreo;

    @ManyToOne
    @JoinColumn(name="IdProfesor")
    private Profesor profesor;

    public CorreoElectronico() {

    }

    public CorreoElectronico(int idCorreo,String direccionCorreo,Profesor profesor) {
        this.idCorreo=idCorreo;
        this.direccionCorreo=direccionCorreo;
        this.profesor=profesor;
    }
}
```

<a id="ch36549-clase_correoelectronico_anotada"></a>
Clase CorreoElectronico anotada

A la propiedad `profesor` se han añadido dos anotaciones para indicar la relación:

-   **ManyToOne**:Al ser el otro lado de la relación indicamos que desde este lado es una relación *mucho a uno*.
    
-   **JoinColumn**: Indicaremos el nombre de la columna que en la tabla *hija* contiene la clave ajena a la tabla *padre*. En nuestro ejemplo es la columna de la base de datos `IdProfesor` que se encuentra en la tabla `CorreoElectronico` la cual enlaza con la tabla `Profesor`.
    

<a id="ch36549-codigo_java"></a>
Código Java

Ahora que ya tenemos preparadas las clase Java para que puedan persistirse veamos el código necesario para persistirlas.

```java
Profesor profesor=new Profesor(9, "Rosa", "Díaz", "Del Toro");
List<CorreoElectronico> correosElectronicos=new ArrayList<>();
correosElectronicos.add(new CorreoElectronico(3, "rosa@yahoo.com",profesor));
correosElectronicos.add(new CorreoElectronico(2, "rosa@hotmail.com",profesor));
correosElectronicos.add(new CorreoElectronico(1, "rosa@gmail.com",profesor));

profesor.setCorreosElectronicos(correosElectronicos);

Session session=sessionFactory.openSession();
session.beginTransaction();

session.save(profesor);

session.getTransaction().commit();
session.close();
```

<a id="ch36549-persistiendo_la_clase_profesor"></a>
Persistiendo la clase Profesor

La explicación del código es la siguiente:

-   En la línea 1 se crea el objeto `Profesor`
    
-   En la segunda línea se crea el objeto [`ArrayList`](http://docs.oracle.com/javase/7/docs/api/java/util/ArrayList.html) que implementa el interfaz [`List`](http://docs.oracle.com/javase/7/docs/api/java/util/List.html) el cual contendrá la lista de hijos.
    
-   Desde las líneas 3 a la 5 se crean los objetos `CorreoElectronico` y se añaden al [`List`](http://docs.oracle.com/javase/7/docs/api/java/util/List.html).
    
-   En la línea 7 se establece la relación entre la lista de hijos (`CorreoElectronico`) y el padre (`Profesor`).
    
-   En la línea 12 se guarda el objeto `Profesor` y automáticamente se guardan también sus hijos.
    

  

<a id="ch36550"></a>

[↑ Volver al índice](#indice)

<a id="apartado-32"></a>

### 8.5. Relaciones muchos a muchos

La relación muchos a muchos consiste en que un objeto *A* tenga una lista de otros objetos *B* y también que el objeto *B* a su vez tenga la lista de objetos *A*.De forma que al persistirse cualquier objeto también se persista la lista de objetos que posee.  

En el siguiente diagrama UML se ve la relación entre `Profesor` y `Modulo`. El esquema relacional vemos que para poder relacional los profesores con los modulos que imparte y viceversa, hay una tabla ProfesorModulo que referencia tanto a la tabla Profesores como a la tabla Modulos

![uml profesor modulo](../imagenes/4A-07-uml-profe-modulo.JPG)  

<a id="ch36550-anotaciones"></a>
**Las tablas de persistencia son:**

```text
Profesor (id, nombre, ap1, ape2)
Modulo (idModulo, nombre)
ProfesorModulo ( idProfesor, idModulo)
```

```text
fk: ProfesorModulo --------------idProfesor--------------> Profesor
fk: Profesor Modulo -------------idModulo ----------------> Modulo
```

<a id="ch36550-anotaciones"></a>
**Anotaciones**

El código fuente de la clase `Profesor` queda de la siguiente forma:

```java
@Entity
@Table(name="Profesor")
public class Profesor implements Serializable  {

    @Id
    @Column(name="Id")
    private int id;

    @Column(name="nombre")
    private String nombre;

    @Column(name="ape1")
    private String ape1;

    @Column(name="ape2")
    private String ape2;

    @ManyToMany(cascade = {CascadeType.ALL})
    @JoinTable(name="ProfesorModulo", joinColumns={@JoinColumn(name="IdProfesor")}, inverseJoinColumns={@JoinColumn(name="IdModulo")})
    private Set<Modulo> modulos=new HashSet();


    public Profesor(){
    }

    public Profesor(int id, String nombre, String ape1, String ape2) {
        this.id = id;
        this.nombre = nombre;
        this.ape1 = ape1;
        this.ape2 = ape2;
    }
}
```

<a id="ch36550-clase_profesor_anotada"></a>
Clase Profesor anotada

A la propiedad `módulos` (línea 20) se han añadido dos anotaciones para indicar la relación *muchos a muchos*.

-   **ManyToMany**:Como su nombre indica le dice a Hibernate que la propiedad contendrá una lista de objetos que participa en una relación *muchos a muchos*.
    
    -   **cascade**: Este atributo tiene el mismo significado que el del fichero de mapeo de Hibernate. Más información en Cascade.
        
-   **JoinTable**: Esta anotación contiene la información sobre la tabla que realiza la relación *muchos a muchos*
    
    -   **name**: Nombre de la tabla que realiza la relación *muchos a muchos*. En nuestro ejemplo es `ProfesorModulo`.
        
    -   **joinColumns**: Contiene cada una de las columnas que forman la clave primaria de esta clase que estamos definiendo. Cada columna se indica mediante una anotación `@JoinColumn` y en el atributo `name` contiene el nombre de la columna.
        
    -   **inverseJoinColumns**: Contiene cada una de las columnas que forman la clave primaria de la clase clase con la que tenemos la relación. Cada columna se indica mediante una anotación `@JoinColumn` y en el atributo `name` contiene el nombre de la columna.
        

El código de la clase Modulo es el siguiente:

```java
@Entity
@Table(name="Modulo")
public class Modulo implements Serializable {

    @Id
    @Column(name="IdModulo")
    private int idModulo;

    @Column(name="nombre")
    private String nombre;

    @ManyToMany(cascade = {CascadeType.ALL},mappedBy="modulos")
    private Set<Profesor> profesores=new HashSet();

    public Modulo() {

    }

    public Modulo(int idModulo, String nombre) {
        this.idModulo = idModulo;
        this.nombre = nombre;

    }
}
```

<a id="ch36550-clase_modulo_anotada"></a>
Clase Modulo anotada

A la propiedad `profesores` (línea 13) se han añadido dos anotaciones para indicar la relación *muchos a muchos*.

-   **ManyToMany**:Indica que la propiedad contiene una lista de objetos que participan en una relación *muchos a muchos*.
    
    -   **cascade**: Este atributo tiene el mismo significado que el del fichero de mapeo de Hibernate. Mas información en [Cascade](http://cursohibernate.es/doku.php?id=unidades:03_relaciones:06_cascade "unidades:03_relaciones:06_cascade").
        
    -   **mappedBy**: Contiene el nombre de la propiedad Java de la otra clase desde la cual se relaciona con ésta. En nuestro ejemplo es la propiedad `modulos`.
        

Al poner el atributo `mappedBy` ya no es necesario incluir la anotación `@JoinTable` ya que dicha información ya se indica en el otro lado de la relación.

<a id="ch36550-codigo_java"></a>
**Código Java**

Ahora que ya tenemos preparadas las clase Java para que puedan persistirse veamos el código necesario para persistirlas.

```java
Profesor profesor1=new Profesor(11, "Isabel", "Fuertes", "Gascón");
Profesor profesor2=new Profesor(12, "Jose", "Valenciano", "Gimeno");

Modulo modulo1=new Modulo(1, "Sistemas Operativos en Red");
Modulo modulo2=new Modulo(2, "Entornos de desarrollo");
Modulo modulo3=new Modulo(3, "Sistemas Informáticos");

profesor1.getModulos().add(modulo1);
profesor1.getModulos().add(modulo2);
profesor2.getModulos().add(modulo3);

modulo1.getProfesores().add(profesor1);
modulo2.getProfesores().add(profesor1);
modulo3.getProfesores().add(profesor2);


Session session=sessionFactory.openSession();
session.beginTransaction();

session.save(profesor1);
session.save(profesor2);

session.getTransaction().commit();
session.close();
```

<a id="ch36550-persistiendo_la_clase_profesor"></a>
Persistiendo la clase Profesor

La explicación del código es la siguiente:

-   En las líneas 1 y 2 se crean dos objetos `Profesor`
    
-   En las líneas 4, 5 y 6 se crean tres objetos `Modulo`.
    
-   De las líneas 8 a 10 se añaden los módulos a los profesores.
    
-   De las líneas 12 a 14 se añaden los profesores a los módulos.
    
-   En las líneas 20 y 21 se guardan los dos objetos `Profesor` y automáticamente se guardan también los módulos.
    

  

  

  

<a id="ch36664"></a>

[↑ Volver al índice](#indice)

<a id="apartado-33"></a>

### 8.6. Operaciones CRUD


[↑ Volver al índice](#indice)

<a id="apartado-34"></a>

#### Usando Hibernate

Hasta ahora hemos visto cómo configurar hibernate usando los ficheros XML de configuración o usando notaciones pero no hemos visto nada de código Java para usarlo realmente. En esta lección veremos finalmente cómo usar Java para persistir una clase.

La clase que más usaremos en Hibernate es [org.hibernate.Session](http://docs.jboss.org/hibernate/core/4.1/javadocs/org/hibernate/Session.html). Esta clase contiene métodos para leer, guardar o borrar entidades sobre la base de datos. Pero antes de poder usarla hace falta crear el objeto [SessionFactory](http://docs.jboss.org/hibernate/core/4.1/javadocs/org/hibernate/SessionFactory.html) que mediante el método [SessionFactory.openSession()](http://docs.jboss.org/hibernate/core/4.1/javadocs/org/hibernate/SessionFactory.html#openSession\(\)) nos dará acceso a [Session](https://cursohibernate.es/org/hibernate/Session.html).

```java
Session session = sessionFactory.openSession();
```

Veamos ahora cómo crear el objeto [SessionFactory](http://docs.jboss.org/hibernate/core/4.1/javadocs/org/hibernate/SessionFactory.html).


[↑ Volver al índice](#indice)

<a id="apartado-35"></a>

##### SesionFactory

La forma de crear el objeto SessionFactory es mediante un objeto org.hibernate.cfg.Configuration que leerá el fichero de configuración de hibernate `hibernate.cfg.xml` que se encuentra en el directorio raíz de las clases Java.

[Creación del objeto SessionFactory](https://cursohibernate.es/doku.php?do=export_code&id=unidades:02_hibernate:04_usando_hibernate&codeblock=1 "Descargar trozo de código fuente")

```java
import org.hibernate.SessionFactory;
import org.hibernate.cfg.Configuration;
import org.hibernate.service.ServiceRegistry;
import org.hibernate.service.ServiceRegistryBuilder;
 
SessionFactory sessionFactory;
 
Configuration configuration = new Configuration();
configuration.configure();
ServiceRegistry serviceRegistry = new ServiceRegistryBuilder().applySettings(configuration.getProperties()).buildServiceRegistry();        
sessionFactory = configuration.buildSessionFactory(serviceRegistry);
```

Todo el código anterior deberá realizarse una única vez en la aplicación y deberemos guardar la referencia a SessionFactory para su posterior uso durante toda la vida de la aplicación.

Al finalizar la aplicación deberemos llamar al método [close()](http://docs.jboss.org/hibernate/core/4.1/javadocs/org/hibernate/SessionFactory.html#close\(\)):

```text
sessionFactory.close();
```


[↑ Volver al índice](#indice)

<a id="apartado-36"></a>

##### Session

Ahora que ya tenemos el objeto [SessionFactory](http://docs.jboss.org/hibernate/core/4.1/javadocs/org/hibernate/SessionFactory.html) podemos obtener la [Session](http://docs.jboss.org/hibernate/core/4.1/javadocs/org/hibernate/Session.html) para trabajar con Hibernate. Como ya hemos visto crear la [Session](http://docs.jboss.org/hibernate/core/4.1/javadocs/org/hibernate/Session.html) es tan sencillo como llamar al método [openSession()](http://docs.jboss.org/hibernate/core/4.1/javadocs/org/hibernate/SessionFactory.html#openSession\(\)):

```java
Session session = sessionFactory.openSession();
```

Una vez obtenida la sesión trabajaremos con Hibernate persistiendo las clases y una vez finalizado se deberá cerrar la sesión con el método [close()](http://docs.jboss.org/hibernate/core/4.1/javadocs/org/hibernate/Session.html#close\(\)):

```text
session.close(); 
```


[↑ Volver al índice](#indice)

<a id="apartado-37"></a>

##### Transacciones

Para trabajar con una base de datos usamos las transacciones. En hibernate es tan sencillo como:

-   Crear una nueva transacción llamando al método [beginTransaction()](http://docs.jboss.org/hibernate/core/4.1/javadocs/org/hibernate/SharedSessionContract.html#beginTransaction\(\)) de la sesión:
    

```text
session.beginTransaction();
```

-   Hacer un commit de la transacción actual llamando al método [commit()](http://docs.jboss.org/hibernate/core/4.1/javadocs/org/hibernate/Transaction.html#commit\(\)) de la transacción actual de la sesión:
    

```text
session.getTransaction().commit();
```

-   Hacer un rollback de la transacción actual llamando al método [rollback()](http://docs.jboss.org/hibernate/core/4.1/javadocs/org/hibernate/Transaction.html#rollback\(\)) de la transacción actual de la sesión:
    

```text
session.getTransaction().rollback();
```


[↑ Volver al índice](#indice)

<a id="apartado-38"></a>

##### CRUD

Ya hemos llegado al punto en que tenemos todo preparado para poder trabajar con Hibernate en las operaciones fundamentales de una base de datos, las operaciones [CRUD](https://es.wikipedia.org/wiki/CRUD "https://es.wikipedia.org/wiki/CRUD").

-   **C**reate: Guardar un nuevo objeto en la base de datos.
    
-   **R**ead:Leer los datos de un objeto de la base de datos.
    
-   **U**pdate:Actualizar los datos de un objeto de la base de datos.
    
-   **D**elete:Borrar los datos de un objeto de la base de datos.
    

Estas 4 operaciones será tan sencillas de usar desde hibernate como llamar a un único método para cada uno de ellos.


[↑ Volver al índice](#indice)

<a id="apartado-39"></a>

##### Guardar

Usaremos el método `session.persist(entidad)` de la sesión pasándole como argumento el objeto a guardar.

```java
Profesor profesor=new Profesor(101, "Juan", "Perez", "García");  //Creamos el objeto
 
Session session = sessionFactory.openSession(); 
session.beginTransaction();
 
session.persist(profesor); //<|--- Aqui pasamos el objeto a persistente.
 
session.getTransaction().commit(); 
session.close(); 
```

Pasa un objeto nuevo (*Transient*) a estado gestionado (*Persistent*) y programa su `INSERT` para el `commit()`


[↑ Volver al índice](#indice)

<a id="apartado-40"></a>

##### Leer

El método que debemos usar es `session.find(Clase.class, id),` al que le deberemos pasar la clase que queremos leer y su clave primaria.

```text
Profesor profesor= session.find(profesor.class,101);
```

El método `session.find(Clase.class, id)` permite leer un único objeto de la base de datos a partir de su clave primaria.

`find()` busca por el identificador y devuelve `null` si el empleado no existe.


[↑ Volver al índice](#indice)

<a id="apartado-41"></a>

##### Actualizar

El método a usar es `objeto.setNombre(Nuevo_nombre)`, al que le deberemos pasar el valos a actualizar

```java
public static void actualizarNombre(SessionFactory sessionFactory, int id, String nuevoNombre) {
    try (Session session = sessionFactory.openSession()) {
        Transaction tx = session.beginTransaction();
        try {
            Profesor profesor = session.find(Profesor.class, id);
            if (profesor == null) {
                throw new IllegalArgumentException("No existe un profesor con ID " + id);
            }
            profesor.setNombre(nuevoNombre);
            tx.commit();
        } catch (RuntimeException e) {
            if (tx.isActive()) {
                tx.rollback();
            }
            throw e;
        }
    }
}
```

El commit actualiza la base de datos.


[↑ Volver al índice](#indice)

<a id="apartado-42"></a>

##### Borrar

Ahora pasemos a borrar un objeto desde la base de datos.El método que debemos usar es `remove(Object object)`, al que le deberemos pasar el objeto a borrar de la base de datos

```text
session.beginTransaction();
 
session.remove(profesor);
 
session.getTransaction().commit();
```

El método `remove(Object object)` simplemente borra el objeto de la base de datos, que se hará efectivo en el commit


[↑ Volver al índice](#indice)

<a id="apartado-43"></a>

##### Guardar o actualizar (Merge)

Muchas veces resulta cómodo al programar no tener que estar pendiente de si un objeto va a insertarse o actualizarse. Para ello Hibernate dispone del método`session.merge(objeto)` que inserta o actualiza en la base de datos en función de si ya existe o no dicha fila.

El método `session.merge(objeto)` funciona como una **operación inteligente de sincronización ("guardar o actualizar")** que decide automáticamente si debe lanzar un `INSERT` o un `UPDATE` en la base de datos según el identificador (`@Id`) del objeto que le entregues.


[↑ Volver al índice](#indice)

<a id="apartado-44"></a>

###### ¿Qué hace `merge()` por dentro?

Cuando llamas a `Profesor pGestionado = session.merge(pEntrante);`, Hibernate ejecuta internamente esta secuencia de comprobaciones:

1.  **Comprueba si el objeto tiene ID:**
    
    -   **Si el ID es `null` (o `0` en tipos primitivos):** Sabe directamente que es un registro nuevo. Crea una instancia nueva en el contexto de persistencia, copia los datos de `pEntrante`, la marca como `PERSISTENT` y programa un **`INSERT`** para el `commit()`.
        
2.  **Si el objeto SÍ tiene un ID (por ejemplo, `id = 1001`):**
    
    -   **Paso A (Busca en caché):** Mira primero en la caché de primer nivel de la `Session` actual si ya existe un `Profesor` con `id = 1001`.
        
    -   **Paso B (Busca en BD):** Si no está en la caché de la sesión, lanza un **`SELECT`** a la base de datos (`SELECT ... FROM Profesor WHERE id = 1001`).
        
    -   **Paso C (Decide INSERT o UPDATE):**
        
        -   **Si la fila NO existe en la BD:** Crea una nueva instancia gestionada dentro de la sesión, copia los atributos y programa un **`INSERT`**.
            
        -   **Si la fila SÍ existe en la BD:** Carga esa entidad en la sesión, **sobrescribe sus atributos** con los valores de `pEntrante` y deja programado un **`UPDATE`** (solo si algún campo realmente cambió respecto a la base de datos).
            
3.  **Devuelve la referencia gestionada:**
    
    -   `pEntrante` sigue fuera de la sesión (`DETACHED` o `TRANSIENT`). Hibernate devuelve `pGestionado`, que es la instancia real vinculada a la caché de primer nivel.
        

```text
// Escenario 1: El ID 1005 NO existe todavía en la tabla Profesor
Profesor pNuevo = new Profesor(1005, "Carlos", "Ruiz", "Sanz");
Profesor p1 = session.merge(pNuevo); 
// Hibernate hace SELECT (no lo encuentra) -> programa INSERT INTO Profesor...
// Escenario 2: El ID 1001 SÍ existe en la tabla Profesor
Profesor pEditado = new Profesor(1001, "Lluis", "Gomis", "Actualizado");
Profesor p2 = session.merge(pEditado); 
// Hibernate hace SELECT (lo encuentra), copia "Actualizado" -> programa UPDATE Profesor...
tx.commit();
```


[↑ Volver al índice](#indice)

<a id="apartado-45"></a>

###### Cómo usar `merge()` para hacer un *Save or Update* real

Este patrón es el estándar en aplicaciones web, formularios o servicios REST donde recibes un objeto desde el exterior y no sabes (ni te importa) si el usuario está creando un registro nuevo o editando uno existente.

<a id="ch36551"></a>

[↑ Volver al índice](#indice)

<a id="apartado-46"></a>

### 8.7. Cascade

**Introducción.**

**Hibernate** traduce las modificaciones de los objetos a sentencias DML de base de datos.  

La anotación **cascade** se utiliza en JPA (Java Persistence API) para especificar **operaciones en cascada que deben propagarse desde la entidad propietaria** hacia las entidades asociadas. La anotación cascade se aplica generalmente a las relaciones entre entidades (como relaciones @OneToOne, @OneToMany, @ManyToOne, @ManyToMany).

La anotación cascade se puede usar en combinación con otras anotaciones, y su propósito es controlar cómo se gestionan las operaciones de persistencia, actualización y eliminación en las entidades asociadas.

Aquí hay algunas de las anotaciones comunes que se utilizan con el parámetro cascade:

```text
@OneToOne(cascade = CascadeType.ALL)
```

```text
@OneToMany(cascade = CascadeType.ALL)
```

```text
@OneToMany(cascade = CascadeType.ALL)
```

```text
@ManyToMany(cascade = CascadeType.ALL)
```

```text
@ManyToOne(cascade = CascadeType.ALL)
```

Veamos ahora cada uno de los posibles valores del atributo `cascade` para Hibernate

| Valor Estándar JPA | Descripción |
| --- | --- |
| PERSIST | Propaga la operación de persistencia (guardar una entidad nueva) a las entidades asociadas.<br>Ejemplo: Tenemos una entidad `Autor` que tiene una relación `@OneToMany` con `Libro`. Queremos que al guardar un `Autor` nuevo, sus `Libro`s se guarden automáticamente **sin necesidad de persistirlos uno a uno**. |
| REMOVE | Propaga la operación de eliminación a las entidades asociadas<br>Ejemplo: Seguimos con `Autor` y `Libro`. Ahora queremos que al **eliminar un `Autor`**, se eliminen automáticamente **todos sus `Libro`s** asociados. Esto es típico en relaciones de **composición** (el libro no tiene sentido sin su autor en nuestro modelo). |
| DETACH | Propaga la operación de desvinculación (sacar la entidad del contexto de persistencia) a las entidades asociadas<br>Ejemplo: Un caso de uso típico: tienes una entidad `Autor` con una lista de `Libro`s, y quieres sacar del contexto de persistencia **todo el grafo de objetos** para, por ejemplo, modificarlos temporalmente sin que los cambios se guarden automáticamente en la base de datos. |
| ALL | Aplica todas las operaciones en cascada. Es equivalente a especificar `{PERSIST, MERGE, REMOVE, REFRESH, DETACH}` |
| MERGE | Propaga la operación de actualización (sincronizar el estado de una entidad) a las entidades asociadas. Merge es una acción de **save or update**, o sea guardar o actualizar la base de datos. Hibernate cuando recibe un metodo merge busca si el objeto ya esta en la base de datos y entonces lo actualiza y si no lo inserta.<br>Ejemplo: Continuamos con `Autor` y `Libro`. Ahora queremos **actualizar** un `Autor` existente y, al mismo tiempo, propagar los cambios a sus `Libro`s (tanto modificaciones en libros existentes como inserción de libros nuevos añadidos a la colección). |
| REFRESH | Cuando ejecutas `session.refresh(entidadPadre)`, Hibernate **propaga automáticamente esa recarga desde la base de datos hacia sus entidades hijas asociadas**.<br>Como veremos más adelante, `session.refresh(objeto)` sirve para sobrescribir los datos que tienes en la memoria de Java con los valores reales que hay actualmente en la base de datos (por ejemplo, si un *trigger* o una consulta SQL externa modificó la tabla por detrás).<br>Propaga la operación de recarga (actualizar el estado desde la base de datos) a las entidades asociadas.<br>Ejemplo: `CascadeType.REFRESH` se utiliza para propagar la operación `EntityManager.refresh()` desde una entidad padre hacia sus entidades asociadas. Cuando llamas a `em.refresh(padre)`, si la relación tiene configurada esta cascada, Hibernate también recargará desde la base de datos el estado de las entidades hijas, descartando cualquier modificación en memoria que tuvieran . |

```text
Para saber mas de las comparación entre hibernate y JPA en este punto sigue el enlace.
```

Más información:

https://jakarta.ee/specifications/persistence/3.2/apidocs/jakarta.persistence/jakarta/persistence/CascadeType.html

  

<a id="ch36540"></a>

[↑ Volver al índice](#indice)

<a id="apartado-47"></a>

### 8.8. Recomendaciones de uso cascadeType

El uso de CascadeType.ALL en Hibernate 5.4 y JPA puede ser útil, pero debes aplicarlo con cuidado, dependiendo de los requisitos de tu modelo de datos y las operaciones que planeas realizar. A continuación, te explico los detalles y las mejores prácticas relacionadas con el uso de CascadeType.ALL.


[↑ Volver al índice](#indice)

<a id="apartado-48"></a>

#### ¿Qué significa CascadeType.ALL?

  
CascadeType.ALL significa que todas las operaciones de cascada posibles (PERSIST, MERGE, REMOVE, REFRESH, DETACH) se aplicarán automáticamente desde la entidad propietaria hacia sus entidades relacionadas. Es decir, cualquier operación que realices en una entidad principal (la entidad propietaria) también se aplicará automáticamente a las entidades relacionadas.


[↑ Volver al índice](#indice)

<a id="apartado-49"></a>

####   
Es adecuado usar CascadeType.ALL cuando:

Relación de dependencia fuerte: Las entidades relacionadas no tienen sentido fuera del contexto de la entidad propietaria. Por ejemplo, una relación entre una Factura y sus LineasDeFactura. Si eliminas la factura, también deseas eliminar automáticamente todas sus líneas.  
Consistencia de operaciones: Quieres asegurarte de que cualquier cambio en la entidad principal también se refleje automáticamente en sus dependientes.  
Ejemplo:

```java
@Entity
public class Factura {
    @OneToMany(mappedBy = "factura", cascade = CascadeType.ALL, orphanRemoval = true)
    private List<LineaFactura> lineas;
}
```

En este ejemplo, si eliminas una Factura, todas las LineaFactura asociadas también se eliminarán automáticamente.


[↑ Volver al índice](#indice)

<a id="apartado-50"></a>

#### No es recomendable usar CascadeType.ALL en las siguientes situaciones:

Entidades independientes: Si las entidades relacionadas pueden existir independientemente de la entidad propietaria. Por ejemplo, si tienes una relación entre Usuario y Rol, es probable que no quieras eliminar los roles al eliminar un usuario.  
Gran cantidad de relaciones: Cuando tienes muchas relaciones en cascada, el uso de CascadeType.ALL puede generar operaciones innecesarias y costosas.  
Control explícito: Si prefieres tener un control más fino sobre qué operaciones deben aplicarse en cascada.  
Alternativas y Mejores Prácticas  
Usar cascadas específicas: En lugar de usar CascadeType.ALL, selecciona los tipos de cascada que necesitas. Por ejemplo:

PERSIST para guardar entidades relacionadas automáticamente.  
MERGE para sincronizar entidades relacionadas con los cambios en la entidad principal.  
REMOVE para eliminar entidades relacionadas automáticamente.


[↑ Volver al índice](#indice)

<a id="apartado-51"></a>

####   
Ejemplo:

```text
@OneToMany(mappedBy = "factura", cascade = {CascadeType.PERSIST, CascadeType.REMOVE}, orphanRemoval = true)
private List<LineaFactura> lineas;
```

Orphan Removal: Considera usar orphanRemoval = true junto con cascadas para garantizar que las entidades huérfanas se eliminen automáticamente.


[↑ Volver al índice](#indice)

<a id="apartado-52"></a>

#### Resumen

Usa CascadeType.ALL únicamente cuando las entidades relacionadas dependan completamente de la entidad propietaria y no deban existir por separado.  
Para mayor control y eficiencia, selecciona los tipos de cascada específicos según las necesidades de tu aplicación.  
Siempre revisa el impacto en el rendimiento y la coherencia de los datos antes de aplicar cascadas a relaciones complejas o de gran tamaño.

<a id="ch36554"></a>

[↑ Volver al índice](#indice)

<a id="apartado-53"></a>

### 8.9. Metodos equals y hashCode

**Problema:** Si lees la misma fila desde dos sesiones distintas de Hibernate, cada sesión puede tener su propio objeto `Usuario` con los datos de esa fila. Si comparamos estos objetos con el método [`equals(Object)`](http://docs.oracle.com/javase/7/docs/api/java/lang/Object.html#equals\(java.lang.Object\)) el resultado será que son distintos, porque **la fila está en la base de datos, pero los objetos están en la memoria de Java**.

El método [`equals(Object)`](http://docs.oracle.com/javase/7/docs/api/java/lang/Object.html#equals\(java.lang.Object\)) es de gran importancia al usar las colecciones en Java. En la mayoría de las clases de colecciones Java es importante decidir si dos objetos son iguales y para ello se usa el método [`equals(Object)`](http://docs.oracle.com/javase/7/docs/api/java/lang/Object.html#equals\(java.lang.Object\)). Es por lo tanto muy recomendable sobreescribir los métodos [`equals(Object)`](http://docs.oracle.com/javase/7/docs/api/java/lang/Object.html#equals\(java.lang.Object\)) y [`hashCode().`](http://docs.oracle.com/javase/7/docs/api/java/lang/Object.html#hashCode\(\))

Realmente sólo hay un caso en que es obligatorio implementar estos métodos ([`equals(Object)`](http://docs.oracle.com/javase/7/docs/api/java/lang/Object.html#equals\(java.lang.Object\)) y [`hashCode()`](http://docs.oracle.com/javase/7/docs/api/java/lang/Object.html#hashCode\(\))): cuando una ***clase de usuario*** mapea una tabla que utilizada identificadores compuestos. Los **identificadores compuestos** (*Composite Keys*), es cuando la clave primaria (Primary Key) de una tabla en la base de datos no es una sola columna (como `id`), sino la combinación de dos o más columnas (por ejemplo, `id_pedido` + `id_producto`).

*\[Cuando la clave primaria tiene varios campos, tú como programador tienes que crear una clase propia (a esto se refiere con **"clase de usuario"\]***


[↑ Volver al índice](#indice)

<a id="apartado-54"></a>

#### 1\. ¿Cómo funciona la caché interna de Hibernate?

Cada vez que abres una `Session` (o un `EntityManager` en JPA), Hibernate crea un espacio en memoria para guardar las entidades que vas leyendo o modificando durante esa operación.

Internamente, esta caché se comporta como un **Mapa (`HashMap`)** cuya estructura es:

![4A 08 image](../imagenes/4A-08-image.png)

Cuando le pides a Hibernate que busque un registro (por ejemplo, con `session.get()`), el motor sigue estos pasos:

1.  Toma el objeto `ID` que le pasas como parámetro.
    
2.  Calcula su `hashCode()` para buscar rápidamente en qué "cajón" (*bucket*) de su mapa interno podría estar.
    
3.  Usa `equals()` para comparar el `ID` que le diste con los `ID` guardados en ese cajón.
    
4.  **Si coinciden (`true`):** No va a la base de datos. Te devuelve directamente la entidad que ya tiene en memoria (garantizando que dentro de la misma sesión siempre trabajes con la misma instancia).
    
5.  **Si no coinciden (`false`):** Ejecuta un `SELECT` contra la base de datos, crea la entidad, y la guarda en el mapa usando tu objeto `ID` como clave.
    


[↑ Volver al índice](#indice)

<a id="apartado-55"></a>

#### 2\. Ejemplo práctico del problema

Imagina una tabla `Inscripcion` que guarda qué alumno está matriculado en qué curso. Su clave primaria es compuesta: `(alumnoId, cursoId)`.

***Paso A: La clase de identificador (MAL implementada, sin `equals` ni `hashCode`)***

```java
@Embeddable
public class InscripcionId implements Serializable {
    private Long alumnoId;
    private Long cursoId;
    public InscripcionId(Long alumnoId, Long cursoId) {
        this.alumnoId = alumnoId;
        this.cursoId = cursoId;
    }
    // ❌ ERROR: No sobrescribimos equals() ni hashCode().
    // Heredará los de la clase Object (que comparan direcciones de memoria).
}
```

***Paso B: La entidad que usa ese identificador*** 

Cuando se usa un identificador compuesto hay que crear esta clase especial con notación especial, se verá más adelante.

```java
@Entity
public class Inscripcion {
    @EmbeddedId
    private InscripcionId id;
    
    private LocalDate fechaMatricula;
    // getters y setters...
}
```

***Paso C: El desastre en tiempo de ejecución***

Ahora ejecutamos el siguiente código dentro de una misma sesión de Hibernate:

```java
Session session = sessionFactory.openSession();
// 1. Creamos una instancia de la clave para el Alumno 10 y Curso 50
InscripcionId claveA = new InscripcionId(10L, 50L);
// Hibernate busca claveA en su mapa caché. No está.
// Hace SELECT en BD y guarda en caché: [ claveA (dir. memoria 0x111) -> Objeto Inscripcion_1 ]
Inscripcion ins1 = session.get(Inscripcion.class, claveA);

// 2. Más adelante en el código, creamos OTRO objeto clave con los MISMOS datos
InscripcionId claveB = new InscripcionId(10L, 50L);
// Buscamos de nuevo el mismo registro usando claveB
Inscripcion ins2 = session.get(Inscripcion.class, claveB);
```


[↑ Volver al índice](#indice)

<a id="apartado-56"></a>

#### 3\. ¿Qué ocurre exactamente en el paso 2?

Cuando llamas a `session.get(Inscripcion.class, claveB)`, pasa lo siguiente:

1.  **Fallo de búsqueda (`hashCode`):** Como `InscripcionId` no tiene su propio `hashCode()`, Java usa el de `Object`, que se basa en la dirección de memoria. `claveA` tiene dirección `0x111` y `claveB` tiene dirección `0x222`. Sus códigos hash son completamente distintos.
    
2.  **Fallo de comparación (`equals`):** Incluso si por casualidad cayeran en el mismo cajón del mapa, `claveA.equals(claveB)` devolvería `false` porque `0x111 != 0x222`.
    
3.  **Consecuencias graves:**
    
    -   **Pérdida de rendimiento:** Hibernate cree que es un registro nuevo y vuelve a lanzar un `SELECT` innecesario a la base de datos.
        
    -   **Inconsistencia de datos (El verdadero peligro):** Ahora tienes **dos objetos Java distintos (`ins1` e `ins2`)** en la misma sesión representando **la misma fila** de la base de datos. Si modificas `ins1.setFechaMatricula(hoy)` y también modificas `ins2`, al hacer `commit()`, Hibernate intentará sincronizar ambos objetos con la misma fila, provocando errores de estado (`NonUniqueObjectException`), actualizaciones perdidas o comportamientos impredecibles.
        


[↑ Volver al índice](#indice)

<a id="apartado-57"></a>

#### 4\. La solución correcta

Al implementar `equals` y `hashCode` basados en los atributos de la clave (`alumnoId` y `cursoId`), tanto `claveA` como `claveB` generarán el mismo número hash y `claveA.equals(claveB)` devolverá `true`.

```java
@Embeddable
public class InscripcionId implements Serializable {
    private Long alumnoId;
    private Long cursoId;
    // Constructores, getters y setters...
    @Override
    public boolean equals(Object o) {
        if (this == o) return true;
        if (o == null || getClass() != o.getClass()) return false;
        InscripcionId that = (InscripcionId) o;
        return Objects.equals(alumnoId, that.alumnoId) &&
               Objects.equals(cursoId, that.cursoId);
    }
    @Override
    public int hashCode() {
        return Objects.hash(alumnoId, cursoId);
    }
}
```

Con esto, cuando busques con `claveB`, Hibernate encontrará inmediatamente `ins1` en su mapa interno, evitará consultar la base de datos y te asegurará que `ins1 == ins2` sea verdadero.

**En Hibernate** tiene aún más importancia debido a que realmente **dos objetos son iguales si hacen referencia a las misma fila de la base de datos aunque los objetos sean distintos**.


[↑ Volver al índice](#indice)

<a id="apartado-58"></a>

#### Estrategias para implementar los métodos [`equals(Object)`](http://docs.oracle.com/javase/7/docs/api/java/lang/Object.html#equals\(java.lang.Object\)) y  [`hashCode()`](http://docs.oracle.com/javase/7/docs/api/java/lang/Object.html#hashCode\(\))

En este tema veremos cómo implementar correctamente el método [`equals(Object)`](http://docs.oracle.com/javase/7/docs/api/java/lang/Object.html#equals\(java.lang.Object\)) y el método [`hashCode()`](http://docs.oracle.com/javase/7/docs/api/java/lang/Object.html#hashCode\(\)), ya que éste último está íntimamente relacionado con [`equals(Object)`](http://docs.oracle.com/javase/7/docs/api/java/lang/Object.html#equals\(java.lang.Object\)).

> *Si el programador desarrolla hashCode debe respetar dos condiciones:*

-   > *Si dos objetos son iguales según `equals()`, deben devolver el mismo hash. No necesariamente el revés.*
    
-   > *Mientras el objeto esté en la colección, deben permanecer estables los datos usados para calcular su hash.*
    

**Cómo saber que dos objetos son iguales**

Como ya hemos comentado , **al implementar los dos métodos debemos tener en cuenta que para Hibernate dos objetos serán iguales si hacen referencia a la misma fila de la base de datos.** Esto va a hacer que no haya una solución fácil para implementar ambos métodos. Veamos algunas soluciones y sus problemas.

**Claves primarias**

Una solución fácil sería comparan las claves primarias de los 2 objetos.

En el siguiente capítulo está el tema dedicado a las [Claves primarias](http://cursohibernate.es/doku.php?id=unidades:04_claves_primarias_y_tipos_datos:02_claves_primarias "unidades:04_claves_primarias_y_tipos_datos:02_claves_primarias"), ahí veremos cómo hacer que se generen automáticamente, pero con el problema de qué se hace cuando se va a guardar el objeto, así que la solución de comparar las claves primarias no es buena ya que para nuevos objetos no podríamos compararlos aunque realmente hicieran referencia a la misma fila.

**Claves primarias naturales**

En el tema [Claves primarias](http://cursohibernate.es/doku.php?id=unidades:04_claves_primarias_y_tipos_datos:02_claves_primarias "unidades:04_claves_primarias_y_tipos_datos:02_claves_primarias") también hablaremos de las claves primarias naturales, también llamadas claves de negocio, como son el DNI, el login o el [Código Cuenta Cliente](http://es.wikipedia.org/wiki/C%C3%B3digo_cuenta_cliente "http://es.wikipedia.org/wiki/Código_cuenta_cliente"). Aunque estas claves no son adecuadas para ser claves primarias si que nos resultarán útiles para ser usadas en los métodos [`equals(Object)`](http://docs.oracle.com/javase/7/docs/api/java/lang/Object.html#equals\(java.lang.Object\)) y [`hashCode()`](http://docs.oracle.com/javase/7/docs/api/java/lang/Object.html#hashCode\(\)).

Las claves primarias naturales tienen la característica de que hacen referencia a una única fila de la base de datos y por regla general se sabe su valor antes de crear la fila en la base de datos por lo que dos objetos que hagan referencia a los mismos datos nunca serán iguales.

¿Cúal es el problema de las claves primarias naturales? Que quizás la entidad de Hibernate no posea una clave primaria natural con lo que esta técnica no funcionará, aun así es la mejor opción que tenemos 

<a id="ch36554-no_hacer_nada"></a>
**No hacer nada**

Una última opción es simplemente no hacer nada. Si nuestra aplicación va a tener el cuidado de no añadir el mismo objeto dos veces a una colección o nunca va a hacer un `equals` sino que es suficiene con `==` , etc, etc, entonces no es necesario hacer nada.

<a id="ch36554-usuario"></a>
**Ejemplo: clase Usuario**

Para implementar los métodos `equals` y `hashCode` vamos a usar como ejemplo la clase `Usuario`. Esta clase tiene el siguiente código Java:

```java
public class Usuario implements Serializable {

    private int idUsuario;
    private String login;
    private String nombre;
    private String ape1;
    private String ape2;
    private String password;

    public Usuario() {
    }

    public Usuario(String login, String nombre, String ape1, String ape2, String password) {
        this.login = login;
        this.nombre = nombre;
        this.ape1 = ape1;
        this.ape2 = ape2;
        this.password = password;
    }

    @Override
    public String toString() {
        return getLogin() + "-" + getNombre() + " " + getApe1() + " " + getApe2();
    }
 }
```

<a id="ch36554-usuariojava"></a>
Usuario.java

En la clase Java `Usuario` no se han incluido los métodos get/set de cada propiedad para facilitar la lectura, pero deben estar en la clase Java.

El diagrama UML es el siguiente:

![clase usuario](../imagenes/4A-09-uml-usuario.png)

La clase `Usuario` tiene la característica de que la propiedad `login` es una clave primaria natural y tiene valor antes de guardarse en la base de datos y cada valor de `login` hace referencia una única fila de la base de datos, por lo tanto es una opción correcta para usarlo en los métodos `equals` y `hashCode`.

Veamos ahora como se implementan ambos métodos:

```java
@Override
public boolean equals(Object obj) {
    if (this == obj) {
        return true;
    }
    if (obj == null) {
        return false;
    }
    if (Hibernate.getClass(this) != Hibernate.getClass(obj)) {
        return false;
    }

    Usuario usuario = (Usuario) obj;
    Object dato1=getLogin() ;
    Object dato2=usuario.getLogin();

    if (dato1 == null) {
        if (dato2==null) {
            return true;
        } else {
            return false;
        }
    } else if (dato1.equals(dato2) == true) {
        return true;
    } else {
        return false;
    }
}
```

<a id="ch36554-implementacion_de_equals"></a>
Implementación de equals

Pasemos ahora a explicar como funciona el método:

-   Líneas 3-5: Si los objetos son exactamente el mismo porque sus *punteros* coinciden, entonces retornamos `true`.
    
-   Líneas 6-8: Si el otro objeto es `null`, nunca serán iguales ya que éste no lo es, entonces retornamos `false`.
    
-   Línea 9-11: Vemos si ambos son del mismo tipo porque si no lo son es que no serán iguales, entonces retornamos `false`.
    
-   Líneas 13-15: Obtenemos el valor de ambos objetos para la propiedad que es la clave primaria natural ,en nuestro caso la propiedad `login`.
    
-   Líneas 17-27: Si ambos datos son iguales o ambos son `null` los objetos serán iguales y retornamos `true` en otro caso es que son distintos y entonces retornamos `false`.
    

<a id="ch36554-implementacion_de_hashcode"></a>
**HashCode**

El código de este método es bastante sencillo aunque el porqué de ello es mas complejo y no entraremos a explicarlo sin embargo en el libro [Effective Java (2nd Edition)](http://www.oracle.com/technetwork/articles/javase/bloch-effective-08-qa-140880.html "http://www.oracle.com/technetwork/articles/javase/bloch-effective-08-qa-140880.html") hay una explicación de ello.

```java
@Override
public int hashCode() {
    Object dato1=getLogin() ;
    int resultado = 1;

    resultado = 31 * resultado + (dato1 == null ? 0 : dato1.hashCode());

    return resultado;
}
```

<a id="ch36554-implementacion_de_hashcode"></a>
Implementación de hashCode

-   Línea 3: Obtenemos el valor de la clave primaria natural, que en nuestro caso es `login`.
    
-   Línea 4: Elegimos un número arbitrario que debería ser distinto del de otras clases que diseñemos.
    
-   Línea 6: Multiplicamos el valor anterior por 31 y le sumamos el hash de la clave primaria natural.
    

Con toda esta explicación no debería ser difícil crear nuevas funciones `equals` y `hashCode` para otras clases que se usen en Hibernate.

<a id="ch36548"></a>

[↑ Volver al índice](#indice)

<a id="apartado-59"></a>

### 8.10. Identificadores

En este apartado se explica cómo se conecta el mundo de los **objetos en Java** con las **filas de una base de datos relacional** para saber qué objeto corresponde exactamente a cada registro.

  

[↑ Volver al índice](#indice)

<a id="apartado-60"></a>

#### 1\. ¿Por qué son obligatorios los identificadores?

Hibernate gestiona el estado de tus objetos en memoria (si son nuevos, si han cambiado, si deben borrarse). Para hacer esto sin perderse, **toda clase anotada con `@Entity` necesita una forma inequívoca de identificarse**, igual que en una tabla SQL necesitas una `PRIMARY KEY`. Sin un identificador (`@Id`), Hibernate lanzará un error al arrancar y no sabrá qué fila actualizar o eliminar.

  

[↑ Volver al índice](#indice)

<a id="apartado-61"></a>

#### 2\. Clave primaria física vs. Identificador lógico

-   **La norma general:** Lo habitual es mapear el atributo `@Id` de tu clase Java directamente a la `PRIMARY KEY` de la tabla en la base de datos.
    
-   **La excepción:** Si trabajas con una base de datos antigua (legacy) que, por mal diseño, no tiene una `PRIMARY KEY` definida físicamente, Hibernate aún puede funcionar siempre que el atributo apunte a una columna (o conjunto de columnas) que garanticen valores **únicos y no nulos** por cada fila (por ejemplo, una columna `DNI` o `EMAIL` con restricción `UNIQUE`).
    


[↑ Volver al índice](#indice)

<a id="apartado-62"></a>

#### 3\. ¿Cómo se implementa en el código Java?

Dos formas de definirlo y los tipos permitidos:

  

-   **Atributo simple (lo más común):** Un único campo en la clase. El nombre del atributo da igual (puede llamarse `id`, `codigoUsuario`, `numeroFactura`, etc.).
    
-   **Clase de identificación (claves compuestas):** Si una fila solo se identifica combinando dos o más columnas (por ejemplo, `id_pedido` + `id_producto`), creas una clase auxiliar en Java que agrupe esos campos (usando `@EmbeddedId` o `@IdClass`).
    

**Tipos de datos:** Se recomienda usar **clases envoltorio (Wrappers)** como `Long` o `Integer` en lugar de tipos primitivos (`long`, `int`).

*¿Por qué?* Porque un objeto recién creado en Java que aún no se ha guardado en la base de datos tiene su `Long id = null`. Si usaras un `long` primitivo, su valor por defecto sería `0`, y Hibernate podría **confundirse** pensando que ya existe un registro con el ID `0` en la base de datos.


[↑ Volver al índice](#indice)

<a id="apartado-63"></a>

#### Ejemplo práctico en código

Java

```java
@Entity
@Table(name = "usuarios")
public class Usuario {

    @Id // <-- Esto es lo que describe el texto: el identificador de la entidad
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long idUsuario; // Se usa Long (wrapper) en lugar de long (primitivo)

    private String nombre;
    
    // Getters y setters...
}
```

En resumen: la regla de oro de Hibernate de que **toda entidad Java debe tener una propiedad `@Id` que represente de forma única a una fila de la tabla**, recomendando usar tipos objeto (como `Long` o `String`) mapeados a la clave primaria de la base de datos.

<a id="ch36543"></a>

[↑ Volver al índice](#indice)

<a id="apartado-64"></a>

### 8.11. El identificador consta de un único atributo

Se utiliza @Id para anotar la propiedad de la clase que identifica a los objetos de la clase, que va a corresponder con la clave primaria de la tabla que mapea.  

En el siguiente diagrama UML muestra la clase `Profesor` y representación de la tabla `Profesor`

![uml profe](../imagenes/4A-10-uml-profe-.JPG)  

la tabla correspondiente:

Profesor (id, nombre, ape1, ape2)

El código fuente de la clase `Profesor` queda de la siguiente forma:

```java
@Entity
@Table(name="Profesor")
public class Profesor implements Serializable  {

    @Id
    @Column(name="Id")
    @GeneratedValue(strategy=GenerationType.IDENTITY)
    private int id;

    @Column(name="nombre")
    private String nombre;

    @Column(name="ape1")
    private String ape1;

    @Column(name="ape2")
    private String ape2;

    public Profesor(){
    }

    public Profesor(String nombre, String ape1, String ape2) {
        this.nombre = nombre;
        this.ape1 = ape1;
        this.ape2 = ape2;
    }
}
```

<a id="ch36543-clase_profesor_anotada"></a>
Clase Profesor anotada

**Identificadores generados**  

Podemos ver cómo se ha añadido la anotación `@GeneratedValue` para la generación de la clave primaria.

-   **@GeneratedValue**: Esta anotación indica que Hibernate deberá generar el valor de la clave primaria.
    
    -   **strategy**: Este atributo nos indica el método en el que Hibernate debe generar la clave primaria.En nuestro ejemplo el valor es `GenerationType.IDENTITY`.Los valores más usados para este atributo son los siguientes:
        

| Estrategia | Descripción |
| --- | --- |
| `GenerationType.AUTO` | Hibernate usará alguno de los siguientes métodos dependiendo de la base de datos. De esta forma, si cambiamos de base de datos, se seguirá usando la mejor forma de generar la clave primaria.  <br>Es la opción por defecto si se omite la estrategia. |
| `GenerationType.IDENTITY` | Hibernate usará el valor de la columna de tipo autoincremento. Es decir que al insertar la fila la base de datos le asignará el valor. La columna de base de datos debe ser de tipo autonumérico |
| `GenerationType.SEQUENCE` | Se utiliza una secuencia como las que existen en Oracle o PostgreSQL . No es compatible con MySQL. La columna de base de datos debe ser de tipo numérico |
| `GenerationType.TABLE` | Hibernate utiliza una tabla de base de datos para simular una secuencia, es una mala estrategia. Requiere peticiones JDBC adicionales |

  

Al usar el método `GenerationType.SEQUENCE` es necesario indicar el nombre de la secuencia que va a usar Hibernate para obtener el valor. En ese caso el código fuente de la clase profesor habría que modificarlo de la siguiente forma.

```text
@Id
@Column(name="Id")
@GeneratedValue(strategy=GenerationType.SEQUENCE,generator="secuencia_idProfesor")
private int id;
```

Vemos que en la línea 7 se ha añadido el atributo `generator` para indicar el nombre de la secuencia a usar. En el ejemplo el nombre de la secuencia a usar es `secuencia_idProfesor`.

  
  

<a id="ch36536"></a>

[↑ Volver al índice](#indice)

<a id="apartado-65"></a>

### 8.12. El identificador consta de varios atributos (NO ENTRA EN EL EXAMEN)

En este capítulo vamos a ver **cómo identifica Hibernate a un entidad cuando su clave primaria está formada por dos columnas** y cómo se relacionan otras tablas con esta entidad.

Supongamos que cada empresa numera a sus empleados por su cuenta. La empresa 10 puede tener un empleado número 25 y la empresa 20 también. Para saber de qué empleado hablamos, necesitamos **la pareja `(empresa, número de empleado)`**.

| `company_id` | `employee_number` | Empleado |
| --- | --- | --- |
| 10 | 25 | Ana |
| 20 | 25 | Luis |

En este caso una clave de base de datos relacional compuesta contiene dos o más columnas que juntas para la clave primaria de una tabla dada.  
Para este capitulo vamos a utilizar las siguientes tablas:

![4A 11 tablas employee phone company](../imagenes/4A-11-tablas-employee-phone-company.PNG)

En el diagrama anterior, la tabla employee tiene una clave primaria compuesta, que consta de dos columnas: company\_id y  employee\_number. 

**Paso 1 - Para mapear la tabla employee creamos una nueva clase de identificacion con la anotacion "Embbedable" que tiene como atributos las columnas que forman parte de la clave primaria.** 

Las clases con anotacion @Embeddable  deben ser Serializable  y  debemos implementar los métodos  equals y hashCode.  
  
**Clase Employee id**

> ```java
> @Embeddable
> public class EmployeeId implements Serializable {
>  
>     @Column(name = "company_id")
>     private Long companyId;
>  
>     @Column(name = "employee_number")
>     private Long employeeNumber;
>  
>     public EmployeeId() {
>     }
>  
>     public EmployeeId(Long companyId, Long employeeId) {
>         this.companyId = companyId;
>         this.employeeNumber = employeeId;
>     }
>  
>     public Long getCompanyId() {
>         return companyId;
>     }
>  
>     public Long getEmployeeNumber() {
>         return employeeNumber;
>     }
>  
>     @Override
>     public boolean equals(Object o) {
>         if (this == o) return true;
>         if (!(o instanceof EmployeeId)) return false;
>         EmployeeId that = (EmployeeId) o;
>         return Objects.equals(getCompanyId(), that.getCompanyId()) &&
>                 Objects.equals(getEmployeeNumber(), that.getEmployeeNumber());
>     }
>  
>     @Override
>     public int hashCode() {
>         return Objects.hash(getCompanyId(), getEmployeeNumber());
>     }
> }
> ```
> 
>   

**Paso 2 - El mapeo de la clase Employee debera incluir un atributo de esta clase de identificacion EmployeeId, con la anotación   @EmbeddedId.** La anotación @EmbeddedId se utiliza para indicar a Hibernate que el identificador es compuesto.

```text
@Entity(name = "Employee")
```

```java
@Table(name = "employee")
public class Employee implements serializable {
 
    @EmbeddedId
    private EmployeeId id; 
    ...
```

```text
}
```

**Paso 3 - En la entidad Phone, utilizamos mas mismas anotaciones @ManyToOne cambia la anotación @JoinColumn,** para implementar la relación entre las entidades phone y employee.

Veamos la implementacion de  la entidad phone

```java
@Entity(name = "Phone")
@Table(name = "phone")
public class Phone implements Serializable{
 
   ...
    @ManyToOne
    @JoinColumns({
        @JoinColumn(
            name = "company_id",
            referencedColumnName = "company_id"),
        @JoinColumn(
            name = "employee_number",
            referencedColumnName = "employee_number")
    })
   ...
}
```

**Paso 4 - El mapeo de la clase Employee** tendra una anotacion @OneToMany para relacionarlo con la clase Phone

```java
@Entity(name = "Employee")
@Table(name = "employee")
public class Employee implements serializable
```

```text
{
```

```text
    ...
```

```text
   @OneToMany(mappedBy =employee)
```

```text
   Set <Phone> phones;
```

```text
   ...
}
```

**Paso 5 - Mapeo de relaciones usando la clave compuesta**

**Opcion A) La primera opción es  relacionar las entidades Employee y Company  anotando las entidades:**

**Paso 6A -** En este ejemplo en particular, en la **entidad Company se referencia company\_id**, que queda:

```java
@Entity(name = "Company")
@Table(name = "company")
public class Company implements serializable{
 
    @Id
    private Long id;
 
    private String name;
```

@OneToMany(mappedBy =company)  
  
Set `<Employees>` lisEmployees;  
`...   ``}`  
  
  
**Paso 7A - La entidad Employee tiene la anotacion @ManyToOne que la relacione con la entidad Company.**

```java
@Entity(name = "Employee")
@Table(name = "employee")
public class Employee implements serializable {
   ...
 
    @ManyToOne
    @JoinColumn(name = "company_id",insertable = false, updatable = false)
    private Company company;
 
  ...
}
```

**El conjunto de las clases completas :  
  
**clase EmployeeId  
  
`@Embeddable   public class EmployeeId implements Serializable {        public EmployeeId(int companyId, int employeeNumber) {super();`  
`this.companyId = companyId;`  
`this.employeeNumber = employeeNumber;`  
`}   @Column(name = "company_id")`  
    `private int companyId;     @Column(name = "employee_number")    private int employeeNumber;     public EmployeeId() {    }      public int getCompanyId() {        return companyId;    }     public int getEmployeeNumber() {        return employeeNumber;    }     @Override    public boolean equals(Object o) {        if (this == o) return true;        if (!(o instanceof EmployeeId)) return false;        EmployeeId that = (EmployeeId) o;        return Objects.equals(getCompanyId(), that.getCompanyId()) &&                Objects.equals(getEmployeeNumber(), that.getEmployeeNumber());    }     @Override    public int hashCode() {        return Objects.hash(getCompanyId(), getEmployeeNumber());    }}`

clase Employee

```java
@Entity(name = "Employee")
@Table(name = "employee")
public class Employee implements Serializable {
 
    public Employee(EmployeeId id, String name, Company company) {
		super();
		this.id = id;
		this.name = name;
		this.company = company;
	}
	@EmbeddedId
    private EmployeeId id;
 
    private String name;
 
    @ManyToOne
    @JoinColumn(name = "company_id",insertable = false, updatable = false)
    private Company company;

    @OneToMany(mappedBy = "employee")
    private Set<Phone> phones;
 
    public EmployeeId getId() {
        return id;
    }
 
    public void setId(EmployeeId id) {
        this.id = id;
    }
 
    public String getName() {
        return name;
    }
 
    public void setName(String name) {
        this.name = name;
    }
}
```

clase Company

```java
@Entity(name = "Company")
@Table(name = "company")
public class Company implements Serializable {
	public Company(int id, String name, Set<Employee> lisEmployees) {
		super();
		this.id = id;
		this.name = name;
		this.lisEmployees = lisEmployees;
	}
	public Company(int id, String name) {
		super();
		this.id = id;
		this.name = name;
	}
	public Set<Employee> getLisEmployees() {
		return lisEmployees;
	}
	public void setLisEmployees(Set<Employee> lisEmployees) {
		this.lisEmployees = lisEmployees;
	}
	@Id
	@Column(name = "company_id")
	private int id;
	@Column(name = "company_name")
	private String name;
	@OneToMany(mappedBy = "company", cascade = CascadeType.ALL)
	Set<Employee> lisEmployees;
	public int getId() {
		return id;
	}
	public void setId(int id) {
		this.id = id;
	}
	public String getName() {
		return name;
	}
	public void setName(String name) {
		this.name = name;
	}
	@Override
	public boolean equals(Object o) {
		if (this == o)
			return true;
		if (!(o instanceof Company))
			return false;
		Company company = (Company) o;
		return Objects.equals(getName(), company.getName());
	}
	@Override
	public int hashCode() {
		return Objects.hash(getName());
	}
}
```

clase Phone

```java
@Entity(name = "Phone")
@Table(name = "phone")
public class Phone implements Serializable{
 
    @Id
    @Column(name = "number")
    private String number;
 
    @ManyToOne
    @JoinColumns({
        @JoinColumn(
            name = "company_id",
            referencedColumnName = "company_id"),
        @JoinColumn(
            name = "employee_number",
            referencedColumnName = "employee_number")
    })
    private Employee employee;
 
    public Employee getEmployee() {
        return employee;
    }
 
    public void setEmployee(Employee employee) {
        this.employee = employee;
    }
 
    public String getNumber() {
        return number;
    }
 
    public void setNumber(String number) {
        this.number = number;
    }
}
```

El siguiente programa inserta crea un objeto de la clase Company que al hacer persistente, inserta dos lineas una en la tabla company y otra en la tabla employee.

```java
public class Main {
	/**
	 * @param args
	 */
	public static void main(String[] args) {
		SessionFactory sesion = HibernateUtils.getSessionFactory();
		Session session = sesion.openSession(); // TODO Auto-generated constructor stub
		session.beginTransaction();
		Company c1 = new Company(1, "Almacenes Lamarca");
		Set<Employee> lis1 = new HashSet<>();
		lis1.add(new Employee(new EmployeeId(1, 1), "Lopez", null));
		c1.setLisEmployees(lis1);
		session.save(c1);
		session.getTransaction().commit();
		session.close();
	}
}
```

<a id="ch36539"></a>

[↑ Volver al índice](#indice)

<a id="apartado-66"></a>

## 9\. Trabajando con objetos

Para comprender completamento como se comporta **Hibernate 6+ con Jakarta Persistence (JPA 3.x)**, vamos a comentar todos los métodos que tienen (tanto la interfaz estándar `EntityManager` como la interfaz `Session` de Hibernate) para gestionar el ciclo de vida de una entidad dentro del contexto de persistencia.


[↑ Volver al índice](#indice)

<a id="apartado-67"></a>

#### Contexto de persistencia

El **contexto de persistencia** (*Persistence Context*) es un espacio de memoria gestionado por Hibernate / Jakarta Persistence (representado en código por la instancia de `Session` o `EntityManager`) que actúa como una **zona intermedia de trabajo y caché de primer nivel** entre los objetos Java de tu aplicación y las tablas de la base de datos.

Cumple tres funciones fundamentales:

-   **Almacén de entidades gestionadas (Caché de 1er nivel):** Guarda una única copia en memoria de cada registro de la base de datos que has leído, insertado o reincorporado durante esa sesión. Si pides dos veces el mismo ID dentro del mismo contexto, te devuelve el objeto que ya tiene en memoria sin volver a consultar la base de datos.
    
-   **Vigilante de cambios (*Dirty Checking*):** Mantiene una "foto fija" (*snapshot*) del estado original de cada objeto cuando entró en el contexto. Si modificas algún atributo con un *setter* en Java, el contexto detecta la diferencia automáticamente sin que tengas que avisarle.
    
-   **Planificador de sincronización (*Write-Behind*):** Retiene en una cola interna todas las operaciones pendientes (`INSERT`, `UPDATE`, `DELETE`) y las traduce a sentencias SQL ordenadas en el momento de sincronizar (`flush()` o `tx.commit()`), garantizando que el estado de la memoria Java y las filas de la base de datos queden exactamente iguales.
    

![4A 12 image (1)](../imagenes/4A-12-image-\(1\).png)


[↑ Volver al índice](#indice)

<a id="apartado-68"></a>

#### Estados de los objetos

Los objetos que persistimos con Hibernate tienen un estado. Aparentemente no tiene mucho sentido ya que no hay ninguna propiedad *estado* en nuestras clases.Sin embargo el siguiente diagrama muestra los estados un objeto al respecto de Hibernate:

![4A 13 image](../imagenes/4A-13-image.png)

Veamos ahora en qué consisten cada uno de los 4 estados:

-   **Transitorio** (Transient): Un objeto estará en estado Transitorio cuando acabe de ser creado en Java mediante el operador *new.* Es decir cuando esté recién creado por nosotros. Este estado tiene la característica de que hibernate no sabe nada de nuestro objeto. Quizás el objeto ya este guardado en base de datos  o sea nuevo y tengamos que insertarlo.
    
-   **Persistente** (Persistent): Un objeto estará en estado Persistido cuando ya está guardado en la base de datos y además Hibernate también es consciente de ello. Fíjese la diferencia con el estado anterior en el que el objeto podía estar persistido pero Hibernate lo desconocía. Hibernate en ese caso guarda el objeto en la cache interna que posee. También es importante destacar que para una misma fila de la base de datos sólo puede haber un único objeto en estado Persistido.
    
-   **Despegado** (Detached): Este estado es similar al estado Transitorio sólo que se produce cuando cerramos la sesión mediante [`Session.close()`](http://docs.jboss.org/hibernate/core/4.1/javadocs/org/hibernate/Session.html#close) o llamamos al método [`Session.detach(Object objeto)`](http://docs.jboss.org/hibernate/core/4.1/javadocs/org/hibernate/Session.html#evict\(java.lang.Object\)) para el objeto que queremos pasar a este estado. En ese caso Hibernate vuelve a *olvidar* en qué estado se encontraban los objetos borrándolo de su cache interna.
    
-   **Removido** (Removed): A este estado pasan los objetos que se han borrado de la base de datos mediante el método remove*().* 
    

<a id="ch36665"></a>

[↑ Volver al índice](#indice)

<a id="apartado-69"></a>

### 9.1. Contexto de persistencia

En **Hibernate 6+ con Jakarta Persistence (JPA 3.x)**, tanto la interfaz estándar `EntityManager` como la interfaz `Session` de Hibernate comparten exactamente los mismos métodos para gestionar el ciclo de vida de una entidad dentro del contexto de persistencia.


[↑ Volver al índice](#indice)

<a id="apartado-70"></a>

#### Métodos de transición de estado (Ciclo de vida)

| **Método** | **Transición de estado** | **Qué hace exactamente** |
| --- | --- | --- |
| persist(entidad) | Transient \--> Persistent | Incorpora un objeto nuevo a la sesión y programa su sentencia `INSERT` para cuando se confirme la transacción (`commit`). |
| find(Clase, id) | Base de datos \--> Persistent | Busca un registro por clave primaria lanzando un `SELECT` inmediato. Devuelve el objeto completo o `null` si no existe. |
| getReference(Clase, id) | Base de datos \--> Persistent (Proxy) | Devuelve un objeto sustituto (*proxy*) con solo el ID sin consultar la BD hasta que se accede a algún atributo (*Lazy Loading*). |
| merge(entidad) | Detached / Transient \--> Persistent | Reincorpora un objeto externo a la sesión. Copia sus valores y **devuelve una nueva referencia gestionada** (programando `UPDATE` o `INSERT`). |
| remove(entidad) | Persistent \--> Removed | Marca un objeto gestionado para ejecutar su `DELETE` en la base de datos al hacer `commit`. |
| detach(entidad) | Persistent \--> Detached | Expulsa una entidad concreta de la caché de primer nivel; Hibernate deja de vigilar sus cambios. |
| refresh(entidad) | Base de datos \--> Persistent | Vuelve a lanzar un `SELECT` para sobrescribir los datos en memoria con los valores reales actuales de la tabla (descartando cambios locales). |


[↑ Volver al índice](#indice)

<a id="apartado-71"></a>

#### `persist(entidad)` — Incorporar una entidad nueva

-   **Transición:** `Transient` \--> `Persistent` (o `Removed` \--> `Persistent` si se llama antes del `commit`).
    
-   **Mecánica interna:** Toma un objeto recién instanciado con `new` y lo registra en la caché de primer nivel. A diferencia del antiguo `save()`, garantiza que no lanzará ningún `INSERT` fuera de una transacción activa.
    
-   **Comportamiento del ID:** Si la entidad tiene clave primaria asignada manualmente (`assigned`), debe tener valor antes de llamar al método. Si es autogenerada (`@GeneratedValue`), Hibernate asignará el valor al atributo `@Id` al ejecutar el `INSERT` (en `flush()` o `tx.commit()`).
    
-   **Restricción:** Si le pasas un objeto que ya está en estado `Detached` (con un ID que ya existió en la BD), lanzará una `PersistentObjectException` / `EntityExistsException`.
    


[↑ Volver al índice](#indice)

<a id="apartado-72"></a>

#### `find(Clase, id)` — Recuperación inmediata

-   **Transición:** Base de datos \--> `Persistent`.
    
-   **Mecánica interna:** Primero busca en la caché de primer nivel de la sesión actual por si la entidad ya estaba cargada. Si no está, lanza inmediatamente una sentencia `SELECT` contra la base de datos, construye el objeto real en memoria, guarda su *snapshot* inicial y lo devuelve en estado `Persistent`.
    
-   **Si no existe:** Devuelve `null` de forma segura sin lanzar excepciones.
    


[↑ Volver al índice](#indice)

<a id="apartado-73"></a>

#### `getReference(Clase, id)` — Recuperación diferida (*Proxy*)

-   **Transición:** Base de datos \--> `Persistent` (*Proxy*).
    
-   **Mecánica interna:** No consulta la base de datos en el momento de la llamada. Genera dinámicamente una subclase sustituta (**proxy**) que únicamente contiene el valor de la clave primaria (`id`) y una referencia a la `Session` abierta.
    
-   **Hidratación y riesgos:** En el instante en que invocas cualquier método distinto de `getId()` (por ejemplo, `getNombre()`), Hibernate lanza el `SELECT` real para rellenar el objeto. Si el registro no existe en la tabla, lanzará `EntityNotFoundException` en ese momento; si la sesión ya se cerró antes de acceder al atributo, lanzará `LazyInitializationException`.
    


[↑ Volver al índice](#indice)

<a id="apartado-74"></a>

#### `merge(entidad)` — Reincorporar y sincronizar estado externo (INSERT o UPDATE)

Visto con detalle en [8.6. Operaciones CRUD](4A-mapeo-objeto-relacional.md#ch36664)

-   **Transición:** `Detached` o `Transient` \--> `Persistent` (mediante una nueva referencia).
    
-   **Mecánica interna:** Toma una entidad que viene de fuera de la sesión, comprueba si existe en la caché o en la base de datos (mediante `SELECT` si tiene ID), vuelca todos sus atributos sobre la instancia gestionada y deja programado el `UPDATE` o `INSERT` correspondiente.
    
-   **Detalle crítico de referencia:** Nunca convierte en persistente la variable original pasada como argumento (`p1`), sino que **devuelve una nueva referencia gestionada (`p2`)**. Si el objeto pasado ya estaba en estado `Persistent`, devuelve exactamente esa misma instancia sin hacer nada extra.
    


[↑ Volver al índice](#indice)

<a id="apartado-75"></a>

#### `remove(entidad)` — Programar eliminación

-   **Transición:** `Persistent` \--> `Removed`.
    
-   **Mecánica interna:** Marca una instancia que **debe estar en estado `Persistent`** como pendiente de borrado. El registro sigue existiendo físicamente en la base de datos hasta que se ejecuta `flush()` o `tx.commit()`, momento en el que Hibernate lanza la sentencia `DELETE`.
    
-   **Restricción:** Si intentas pasar directamente un objeto `Detached` a `remove()`, lanzará `IllegalArgumentException` (en Jakarta Persistence). Primero debes recuperarlo con `find()` o reincorporarlo con `merge()` para poder eliminarlo.
    


[↑ Volver al índice](#indice)

<a id="apartado-76"></a>

#### `detach(entidad)` — Expulsar de la caché de primer nivel

-   **Transición:** `Persistent` \--> `Detached`.
    
-   **Mecánica interna:** Elimina únicamente esa entidad concreta de la caché de primer nivel de la sesión actual. Si tenía cambios pendientes sin confirmar (`flush`), Hibernate descarta esa sincronización y deja de vigilar sus atributos (*Dirty Checking*).
    
-   **Diferencia con `clear()`:** `detach(obj)` expulsa solo una entidad específica; `clear()` vacía toda la sesión dejando todas las entidades en estado `Detached`.
    

El programador puede querer limpiar los objetos del contexto para evitar que se la memoria se llene, o para modificar un objeto sin que Hibernate lo monitorice y lo actualice llegado el caso. 


[↑ Volver al índice](#indice)

<a id="apartado-77"></a>

#### `refresh(entidad)` — Sobrescribir memoria con la BD

-   **Transición:** Base de datos \--> `Persistent` (recarga forzosa).
    
-   **Mecánica interna:** Lanza un `SELECT` directo a la base de datos para leer los valores actuales de esa fila, sobrescribe todos los atributos del objeto en memoria (descartando cualquier cambio local no confirmado) y actualiza su *snapshot* interno.
    
-   **Uso y excepciones:** Es imprescindible tras la ejecución de *triggers* en SQL o modificaciones realizadas por procesos externos. Si la fila fue borrada de la tabla o aún no existe, lanza `EntityNotFoundException` / `UnresolvableObjectException`.
    


[↑ Volver al índice](#indice)

<a id="apartado-78"></a>

#### Métodos de control global de la sesión y concurrencia

Además de actuar sobre objetos individuales, el contexto de persistencia ofrece métodos para controlar toda la caché o bloquear registros en la base de datos:

-   **`flush()`**: Fuerza la sincronización inmediata de todos los cambios pendientes (`INSERT`, `UPDATE`, `DELETE`) con la base de datos ejecutando el SQL correspondiente, pero **sin cerrar ni confirmar la transacción** (aún se puede hacer `rollback`).
    
-   **`clear()`**: Vacía por completo la caché de primer nivel, pasando a estado `Detached` **todos** los objetos que estuvieran gestionados en esa sesión (muy útil en procesos masivos o *batch* para liberar RAM).
    
-   **`contains(entidad)`**: Devuelve `true` o `false` indicando si esa instancia concreta está actualmente gestionada dentro del contexto de persistencia.
    
-   **`lock(entidad, LockModeType)`**: Aplica un bloqueo sobre el registro en la base de datos (por ejemplo, `LockModeType.PESSIMISTIC_WRITE` lanza un `SELECT ... FOR UPDATE`) para evitar que otras transacciones lo modifiquen concurrentemente.
    
-   **`close()`**: Cierra el contexto de persistencia y libera la conexión; todas las entidades que contenía pasan automáticamente a estado `Detached`.
    

A continuación un simulador del comportamiento del contexto de persistencia en función de los distintos métodos --> [SIMULADOR CONTEXTO DE PERSISTENCIA](../../originales/recursos/simulador_hibernate_jakarta_v2.html)

<a id="ch36538"></a>

[↑ Volver al índice](#indice)

<a id="apartado-79"></a>

### 9.2. Excepciones

LazyInitializationException

Veamos ahora un típico error que se puede dar en Hibernate, la excepción [org.hibernate.LazyInitializationException](http://docs.jboss.org/hibernate/core/4.1/javadocs/org/hibernate/LazyInitializationException.html). Esta excepción se produce cuando se intenta cargar un objeto en memoria pero la sesión ya se ha cerrado.

En la anterior sesión hablamos del [Lazy Loading](http://cursohibernate.es/doku.php?id=unidades:05_hibernate_query_language:05_optimizacion#solucion_con_lazy_loading) ( o carga perezosa). Vimos que puede ser muy útil para no cargar excesivos objetos en memoria.

Supongamos el siguiente código:

```java
Profesor p;
try (Session session = sessionFactory.openSession()) {
    // 1. Crea un proxy vacío (solo tiene el ID 1001, no lanza SELECT)
    p = session.getReference(Profesor.class, 1001);
} // 2. Aquí se cierra la Session. 'p' queda Detached y sin inicializar
// 3. ¡BOOM! Intenta lanzar SELECT ahora para leer el nombre, pero no hay sesión abierta
System.out.println(p.getNombre()); // Lanza LazyInitializationException
```

La sesión se cierra automáticamente al salir del bloque `try` gracias a una característica estándar de Java (disponible desde Java 7) llamada ***try-with-resources*** (`try (Recurso r = ...)`) combinada con la interfaz **`AutoCloseable`.**

Cuando declaras la variable dentro de los paréntesis del `try,` el compilador de Java transforma ese bloque por detrás en un bloque `try-finally` clásico, garantizando que **`session.close()` se ejecute siempre al llegar a la llave de cierre `}`**, tanto si el código terminó con éxito como si saltó una excepción a mitad de ejecución.

Cuando Java invoca ese cierre implícito sobre la `Session` de Hibernate, d**esvincula todas las entidades (`Detached`):** Cualquier entidad que estuviera dentro de esa sesión pasa automáticamente a estado `Detached`

En este caso es mejor usar `find()`, **¿Cuándo tiene sentido usar `getReference()` en lugar de `find()`?** Cuando **no** vas a leer sus atributos (como `getNombre()`), sino que solo necesitas asociarlo como clave foránea a otra entidad (por ejemplo, `curso.setProfesor(session.getReference(Profesor.class, 1001));`), ahorrándote así la consulta `SELECT` a la tabla `Profesor`.

No obstante, este codigo sería correcto:

```java
Profesor p;
try (Session session = sessionFactory.openSession()) {
   
    p = session.getReference(Profesor.class, 1001);
       System.out.println(p.getNombre());
} 
```

NonUniqueObjectException

Veamos ahora otro típico error que se puede dar en Hibernate, la excepción 

La **`NonUniqueObjectException`** (`org.hibernate.NonUniqueObjectException`) ocurre cuando intentas asociar al contexto de persistencia (`Session`) una instancia de una entidad que tiene **el mismo tipo y el mismo identificador (`@Id`)** que **otra instancia Java diferente** que ya está cargada en esa misma sesión.

Dentro de una misma `Session`, Hibernate garantiza una regla estricta de identidad: **solo puede existir una única instancia en memoria Java por cada fila de la base de datos** (es decir, para una misma clase y un mismo `@Id`, solo puede haber un objeto en la caché de primer nivel).

Veamos este ejemplo:

```java
try (Session session = sessionFactory.openSession()) {
    Transaction tx = session.beginTransaction();
    // 1. Cargamos el Profesor 1001 -> Hibernate guarda esta instancia (p1) en la caché de 1er nivel
    Profesor p1 = session.find(Profesor.class, 1001);
    // 2. Creamos OTRA instancia Java distinta en memoria con el mismo ID 1001
    Profesor p2 = new Profesor(1001, "Lluis Modificado");
    // 3. Intentamos meter p2 en la misma sesión -> ¡BOOM!
    // (Ocurre con persist(), lock(), o en versiones antiguas con update() / saveOrUpdate())
    session.persist(p2); // Lanza NonUniqueObjectException (o EntityExistsException)
    tx.commit();
}
```

Dependiendo de lo que quieras hacer una **posible solución es usar `session.merge(p2)` (La solución estándar):** A diferencia de `persist()`, `merge()` **nunca** lanza `NonUniqueObjectException`. Cuando llamas a `Profesor gestionado = session.merge(p2);`, Hibernate detecta que `Profesor#1001` ya está en la sesión (`p1`), **copia los valores de `p2` dentro de `p1`** y te devuelve la referencia a `p1`, manteniendo una única instancia gestionada en la sesión.

[↑ Volver al índice](#indice) · [↑ Índice general](../../INDICE.md)
