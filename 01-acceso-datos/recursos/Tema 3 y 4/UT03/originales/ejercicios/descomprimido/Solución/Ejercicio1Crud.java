package practicas.orm;

import jakarta.persistence.CascadeType;
import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.OneToMany;
import jakarta.persistence.Table;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.Transaction;
import org.hibernate.cfg.Configuration;

import java.util.HashSet;
import java.util.Set;

/*
 * PREPARACIÓN COMÚN A LOS TRES EJERCICIOS
 *
 * 1. Coloca los tres .java en src/main/java/practicas/orm/ del mismo proyecto.
 *    Dependencias Maven del proyecto de clase:
 *      org.hibernate.orm:hibernate-core:7.4.15.Final
 *      com.mysql:mysql-connector-j:9.7.0
 *    Usa un JDK compatible con el proyecto (por ejemplo, Java 21).
 *
 * 2. En MySQL, con una base de prácticas llamada orm_profesores ya creada,
 *    ejecuta este SQL una sola vez, antes de arrancar los programas:
 *
 *    USE orm_profesores;
 *    CREATE TABLE Profesor (
 *        Id INTEGER PRIMARY KEY,
 *        nombre VARCHAR(50) NOT NULL,
 *        ape1 VARCHAR(50) NOT NULL,
 *        ape2 VARCHAR(50)
 *    );
 *    CREATE TABLE CorreoElectronico (
 *        IdCorreo INTEGER PRIMARY KEY,
 *        DireccionCorreo VARCHAR(150) NOT NULL,
 *        IdProfesor INTEGER NOT NULL,
 *        FOREIGN KEY (IdProfesor) REFERENCES Profesor(Id)
 *    );
 *    INSERT INTO Profesor (Id, nombre, ape1, ape2) VALUES
 *        (1, 'Ana', 'García', 'López'), (2, 'Luis', 'Martín', 'Pérez'),
 *        (3, 'Marta', 'García', 'Alonso'), (4, 'Pablo', 'Ruiz', 'Díaz');
 *    INSERT INTO CorreoElectronico (IdCorreo, DireccionCorreo, IdProfesor) VALUES
 *        (101, 'ana.garcia@centro.example', 1), (102, 'ana.tutoria@centro.example', 1),
 *        (103, 'luis.martn@centro.example', 2), (104, 'marta.garcia@centro.example', 3);
 *
 * 3. Copia el siguiente XML en src/main/resources/hibernate.cfg.xml y adapta la conexión:
 *
 *    <?xml version="1.0" encoding="UTF-8"?>
 *    <!DOCTYPE hibernate-configuration PUBLIC
 *        "-//Hibernate/Hibernate Configuration DTD 3.0//EN"
 *        "https://www.hibernate.org/dtd/hibernate-configuration-3.0.dtd">
 *    <hibernate-configuration>
 *      <session-factory>
 *        <property name="hibernate.connection.driver_class">com.mysql.cj.jdbc.Driver</property>
 *        <property name="hibernate.connection.url">jdbc:mysql://localhost:3306/orm_profesores</property>
 *        <property name="hibernate.connection.username">TU_USUARIO</property>
 *        <property name="hibernate.connection.password">TU_CLAVE</property>
 *        <mapping class="practicas.orm.Profesor"/>
 *        <mapping class="practicas.orm.CorreoElectronico"/>
 *      </session-factory>
 *    </hibernate-configuration>
 */
public class Ejercicio1Crud {
    public static void main(String[] args) {
        try (SessionFactory fabrica = new Configuration().configure().buildSessionFactory()) {
            crearProfesor(fabrica);
            mostrarProfesor(fabrica);
            actualizarCorreo(fabrica);
            mostrarCorreoActualizado(fabrica);
            eliminarProfesor(fabrica);
            comprobarBaja(fabrica);
        }
    }

    private static void crearProfesor(SessionFactory fabrica) {
        try (Session sesion = fabrica.openSession()) {
            Transaction tx = sesion.beginTransaction();
            try {
                Profesor elena = new Profesor(5, "Elena", "Soto", "Gil");
                elena.agregarCorreo(105, "elena.soto@centro.example");
                elena.agregarCorreo(106, "elena.tutoria@centro.example");
                sesion.persist(elena);  // CascadeType.ALL incluye PERSIST.
                tx.commit();
            } catch (RuntimeException e) {
                if (tx.isActive()) {
                    tx.rollback();
                }
                throw e;
            }
        }
    }

    private static void mostrarProfesor(SessionFactory fabrica) {
        try (Session sesion = fabrica.openSession()) {
            Transaction tx = sesion.beginTransaction();
            try {
                Profesor elena = sesion.find(Profesor.class, 5);
                System.out.println("Alta: " + elena.nombreCompleto());
                for (CorreoElectronico correo : elena.getCorreosElectronicos()) {
                    System.out.println(correo.getIdCorreo() + " | " + correo.getDireccionCorreo());
                }
                tx.commit();
            } catch (RuntimeException e) {
                if (tx.isActive()) {
                    tx.rollback();
                }
                throw e;
            }
        }
    }

    private static void actualizarCorreo(SessionFactory fabrica) {
        try (Session sesion = fabrica.openSession()) {
            Transaction tx = sesion.beginTransaction();
            try {
                CorreoElectronico tutoria = sesion.find(CorreoElectronico.class, 106);
                // La entidad está gestionada. Hibernate detecta el cambio al confirmar.
                tutoria.setDireccionCorreo("tutoria.soto@centro.example");
                tx.commit();
            } catch (RuntimeException e) {
                if (tx.isActive()) {
                    tx.rollback();
                }
                throw e;
            }
        }
    }

    private static void mostrarCorreoActualizado(SessionFactory fabrica) {
        try (Session sesion = fabrica.openSession()) {
            Transaction tx = sesion.beginTransaction();
            try {
                CorreoElectronico actualizado = sesion.find(CorreoElectronico.class, 106);
                System.out.println("Correo actualizado: " + actualizado.getDireccionCorreo());
                tx.commit();
            } catch (RuntimeException e) {
                if (tx.isActive()) {
                    tx.rollback();
                }
                throw e;
            }
        }
    }

    private static void eliminarProfesor(SessionFactory fabrica) {
        try (Session sesion = fabrica.openSession()) {
            Transaction tx = sesion.beginTransaction();
            try {
                Profesor elena = sesion.find(Profesor.class, 5);
                sesion.remove(elena);  // La baja también se propaga a los dos correos.
                tx.commit();
            } catch (RuntimeException e) {
                if (tx.isActive()) {
                    tx.rollback();
                }
                throw e;
            }
        }
    }

    private static void comprobarBaja(SessionFactory fabrica) {
        try (Session sesion = fabrica.openSession()) {
            Transaction tx = sesion.beginTransaction();
            try {
                boolean bajaProfesor = sesion.find(Profesor.class, 5) == null;
                boolean bajaCorreo105 = sesion.find(CorreoElectronico.class, 105) == null;
                boolean bajaCorreo106 = sesion.find(CorreoElectronico.class, 106) == null;
                System.out.printf("Baja comprobada: profesor 5 = %b, correo 105 = %b, correo 106 = %b%n",
                        bajaProfesor, bajaCorreo105, bajaCorreo106);
                tx.commit();
            } catch (RuntimeException e) {
                if (tx.isActive()) {
                    tx.rollback();
                }
                throw e;
            }
        }
    }
}

@Entity
@Table(name = "Profesor")
class Profesor {
    @Id
    @Column(name = "Id")
    private int id;

    @Column(name = "nombre", nullable = false, length = 50)
    private String nombre;

    @Column(name = "ape1", nullable = false, length = 50)
    private String ape1;

    @Column(name = "ape2", length = 50)
    private String ape2;

    @OneToMany(mappedBy = "profesor", cascade = CascadeType.ALL)
    private Set<CorreoElectronico> correosElectronicos = new HashSet<>();

    protected Profesor() {}

    Profesor(int id, String nombre, String ape1, String ape2) {
        this.id = id;
        this.nombre = nombre;
        this.ape1 = ape1;
        this.ape2 = ape2;
    }

    void agregarCorreo(int idCorreo, String direccion) {
        // El constructor asigna el profesor (lado propietario de la relación).
        correosElectronicos.add(new CorreoElectronico(idCorreo, direccion, this));
    }

    int getId() { return id; }
    Set<CorreoElectronico> getCorreosElectronicos() { return correosElectronicos; }

    String nombreCompleto() {
        return nombre + " " + ape1 + (ape2 == null ? "" : " " + ape2);
    }
}

@Entity
@Table(name = "CorreoElectronico")
class CorreoElectronico {
    @Id
    @Column(name = "IdCorreo")
    private int idCorreo;

    @Column(name = "DireccionCorreo", nullable = false, length = 150)
    private String direccionCorreo;

    @ManyToOne(optional = false)
    @JoinColumn(name = "IdProfesor", nullable = false)
    private Profesor profesor;

    protected CorreoElectronico() {}

    CorreoElectronico(int idCorreo, String direccionCorreo, Profesor profesor) {
        this.idCorreo = idCorreo;
        this.direccionCorreo = direccionCorreo;
        this.profesor = profesor;
    }

    int getIdCorreo() { return idCorreo; }
    String getDireccionCorreo() { return direccionCorreo; }
    Profesor getProfesor() { return profesor; }

    void setDireccionCorreo(String direccionCorreo) {
        this.direccionCorreo = direccionCorreo;
    }
}
