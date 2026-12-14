# Ficheros de configuración del proyecto

[↑ Índice general](../../INDICE.md)

**Original:** [ZIP publicado](../../originales/recursos/configuracion/ficheros%20de%20configuraci%C3%B3n%20para%20proyecto.zip). Se incluyen también los archivos descomprimidos, sin modificar sus bytes.

> **Lectura del material original:** estos ejemplos no constituyen un proyecto completo. Referencian `modelo.Usuario`, pero el ZIP no incluye `Usuario.java`. El `Main.java` publicado contiene un `catch` sin el correspondiente `try` y no compila tal como está. Se conserva sin corregir para distinguir el original de una futura adaptación.

> **Versiones y seguridad:** las configuraciones usan Hibernate 5.4.33.Final y Java 11. No deben mezclarse automáticamente con las soluciones más recientes de los ejercicios. `hibernate.hbm2ddl.auto=create` puede recrear tablas; las contraseñas incluidas son las de los ejemplos docentes, no las del acceso al aula.

<a id="indice"></a>

## Índice

- [HibernateUtils.java · Utilidad de sesión](#archivo-1)
- [Main.java · Esqueleto del programa](#archivo-2)
- [Oracle · pom.xml](#archivo-3)
- [Oracle · hibernate.cfg.xml](#archivo-4)
- [MySQL · pom.xml](#archivo-5)
- [MySQL · hibernate.cfg.xml](#archivo-6)
- [SQLite · pom.xml](#archivo-7)
- [SQLite · hibernate.cfg.xml](#archivo-8)

<a id="archivo-1"></a>

## HibernateUtils.java · Utilidad de sesión

[Archivo original](../../originales/recursos/configuracion/descomprimido/HibernateUtils.java)

```java
package hibernateUtils;

import org.hibernate.SessionFactory;
import org.hibernate.boot.registry.StandardServiceRegistryBuilder;
import org.hibernate.cfg.Configuration;

public class HibernateUtils {
	private static SessionFactory sessionFactory;
	static {
		sessionFactory = new Configuration().configure("hibernate.cfg.xml").buildSessionFactory();
	}

	public static SessionFactory getSessionFactory() {
		return sessionFactory;
	}
}
```

[↑ Volver al índice](#indice)

<a id="archivo-2"></a>

## Main.java · Esqueleto del programa

[Archivo original](../../originales/recursos/configuracion/descomprimido/Main.java)

```java
package programas;

import java.time.LocalDate;

import org.hibernate.HibernateException;
import org.hibernate.Session;
import org.hibernate.SessionFactory;

import modelo.Usuario;
import hibernateUtils.HibernateUtils;

public class Main {
	public static void main(String[] args) {

		SessionFactory sesionFactory = HibernateUtils.getSessionFactory();
		Session session = sesionFactory.openSession(); 
		
		// aqui pondremos el codigo necesario 
		
		}catch (HibernateException e) {
			if(session.getTransaction()!=null) {
				session.getTransaction().rollback();
			}
			
		}finally {
		session.close();
		sesionFactory.close();
		}
	}

}
```

[↑ Volver al índice](#indice)

<a id="archivo-3"></a>

## Oracle · pom.xml

[Archivo original](../../originales/recursos/configuracion/descomprimido/oracle/oracle/pom.xml)

```xml
<project xmlns="http://maven.apache.org/POM/4.0.0"
	xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
	xsi:schemaLocation="http://maven.apache.org/POM/4.0.0 https://maven.apache.org/xsd/maven-4.0.0.xsd">
	<modelVersion>4.0.0</modelVersion>
	<groupId>distancia.acceso</groupId>
	<artifactId>hibernate.maven.oracle2</artifactId>
	<version>0.0.1-SNAPSHOT</version>
	<name>HibernateMavenOracle2</name>
	<properties>
		<maven.compiler.target>11</maven.compiler.target>
		<maven.compiler.source>11</maven.compiler.source>
	</properties>
	<dependencies>
	<dependency>
  <groupId>org.hibernate</groupId>
  <artifactId>hibernate-core</artifactId>
  <version>5.4.33.Final</version>
</dependency>
<!-- https://mvnrepository.com/artifact/com.oracle.database.jdbc/ojdbc10 -->
<dependency>
    <groupId>com.oracle.database.jdbc</groupId>
    <artifactId>ojdbc10</artifactId>
    <version>19.12.0.0</version>
</dependency>
</dependencies>

</project>
```

[↑ Volver al índice](#indice)

<a id="archivo-4"></a>

## Oracle · hibernate.cfg.xml

[Archivo original](../../originales/recursos/configuracion/descomprimido/oracle/oracle/hibernate.cfg.xml)

```xml
<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE hibernate-configuration PUBLIC
		"-//Hibernate/Hibernate Configuration DTD 3.0//EN"
		"http://www.hibernate.org/dtd/hibernate-configuration-3.0.dtd">
<hibernate-configuration>
    <session-factory>
        <property name="hibernate.connection.driver_class">oracle.jdbc.driver.OracleDriver</property>
        <property name="hibernate.connection.password">tiger</property>
        <property name="hibernate.connection.url">jdbc:oracle:thin:@localhost:1521:xe</property>
        <property name="hibernate.connection.username">scott</property>
        <property name="hibernate.dialect">org.hibernate.dialect.Oracle10gDialect</property>
        <property name="show_sql">true</property>
        <property name="hibernate.hbm2ddl.auto">create</property>
        <mapping class="modelo.Usuario"/>
    </session-factory>
</hibernate-configuration>
```

[↑ Volver al índice](#indice)

<a id="archivo-5"></a>

## MySQL · pom.xml

[Archivo original](../../originales/recursos/configuracion/descomprimido/mysql/mysql/pom.xml)

```xml
<project xmlns="http://maven.apache.org/POM/4.0.0"
	xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
	xsi:schemaLocation="http://maven.apache.org/POM/4.0.0 https://maven.apache.org/xsd/maven-4.0.0.xsd">
	<modelVersion>4.0.0</modelVersion>
	<groupId>distancia.acceso</groupId>
	<artifactId>hibernate.maven.oracle2</artifactId>
	<version>0.0.1-SNAPSHOT</version>
	<name>HibernateMavenOracle2</name>
	<properties>
		<maven.compiler.target>11</maven.compiler.target>
		<maven.compiler.source>11</maven.compiler.source>
	</properties>
	<dependencies>
	<dependency>
  <groupId>org.hibernate</groupId>
  <artifactId>hibernate-core</artifactId>
  <version>5.4.33.Final</version>
</dependency>

<dependency>
    <groupId>mysql</groupId>
    <artifactId>mysql-connector-java</artifactId>
    <version>8.0.28</version>
</dependency>

</dependencies>

</project>
```

[↑ Volver al índice](#indice)

<a id="archivo-6"></a>

## MySQL · hibernate.cfg.xml

[Archivo original](../../originales/recursos/configuracion/descomprimido/mysql/mysql/hibernate.cfg.xml)

```xml
<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE hibernate-configuration PUBLIC
		"-//Hibernate/Hibernate Configuration DTD 3.0//EN"
		"http://www.hibernate.org/dtd/hibernate-configuration-3.0.dtd">
<hibernate-configuration>
    <session-factory>
        <property name="hibernate.connection.driver_class">com.mysql.cj.jdbc.Driver</property>
        <property name="hibernate.connection.password">system</property>
        <property name="hibernate.connection.url">jdbc:mysql://localhost/ejemplo</property>
        <property name="hibernate.connection.username">root</property>
        <property name="hibernate.dialect">org.hibernate.dialect.MySQL8Dialect</property>
        <property name="show_sql">true</property>
        <property name="hibernate.hbm2ddl.auto">create</property>
        <mapping class="modelo.Usuario"/>
    </session-factory>
</hibernate-configuration>
```

[↑ Volver al índice](#indice)

<a id="archivo-7"></a>

## SQLite · pom.xml

[Archivo original](../../originales/recursos/configuracion/descomprimido/sqlite/sqlite/pom.xml)

```xml
<project xmlns="http://maven.apache.org/POM/4.0.0"
	xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
	xsi:schemaLocation="http://maven.apache.org/POM/4.0.0 https://maven.apache.org/xsd/maven-4.0.0.xsd">
	<modelVersion>4.0.0</modelVersion>
	<groupId>distancia.acceso</groupId>
	<artifactId>hibernate.maven.oracle2</artifactId>
	<version>0.0.1-SNAPSHOT</version>
	<name>HibernateMavenOracle2</name>
	<properties>
		<maven.compiler.target>11</maven.compiler.target>
		<maven.compiler.source>11</maven.compiler.source>
	</properties>
	<dependencies>
	<dependency>
  <groupId>org.hibernate</groupId>
  <artifactId>hibernate-core</artifactId>
  <version>5.4.33.Final</version>
</dependency>

<!-- https://mvnrepository.com/artifact/org.xerial/sqlite-jdbc -->
<dependency>
    <groupId>org.xerial</groupId>
    <artifactId>sqlite-jdbc</artifactId>
    <version>3.42.0.0</version>
</dependency>
<dependency>
    <groupId>com.github.gwenn</groupId>
    <artifactId>sqlite-dialect</artifactId>
    <version>0.1.2</version>
</dependency>
    


</dependencies>

</project>
```

[↑ Volver al índice](#indice)

<a id="archivo-8"></a>

## SQLite · hibernate.cfg.xml

[Archivo original](../../originales/recursos/configuracion/descomprimido/sqlite/sqlite/hibernate.cfg.xml)

```xml
<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE hibernate-configuration PUBLIC
		"-//Hibernate/Hibernate Configuration DTD 3.0//EN"
		"http://www.hibernate.org/dtd/hibernate-configuration-3.0.dtd">
<hibernate-configuration>
    <session-factory>
        <property name="hibernate.connection.driver_class">org.sqlite.JDBC</property>
    
        <property name="hibernate.connection.url">jdbc:sqlite:C:\\sqlite\\ejemplo.db</property>
     
        <property name="hibernate.dialect">org.sqlite.hibernate.dialect.SQLiteDialect</property>
        <property name="show_sql">true</property>
        <property name="hibernate.hbm2ddl.auto">create</property>
        <mapping class="modelo.Usuario"/>
    </session-factory>
</hibernate-configuration>
```

[↑ Volver al índice](#indice)

[↑ Índice general](../../INDICE.md)
