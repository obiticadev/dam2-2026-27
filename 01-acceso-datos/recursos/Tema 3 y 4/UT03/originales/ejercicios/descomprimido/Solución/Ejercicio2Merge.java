package practicas.orm;

import org.hibernate.SessionFactory;
import org.hibernate.cfg.Configuration;

/*
 * Usa las entidades, el SQL inicial y el hibernate.cfg.xml del ejercicio 1.
 * Cada llamada a fromTransaction o inTransaction trabaja en una sesión nueva.
 */
public class Ejercicio2Merge {
    public static void main(String[] args) {
        try (SessionFactory fabrica = new Configuration().configure().buildSessionFactory()) {
            // 1. El objeto está gestionado dentro de esta primera sesión.
            CorreoElectronico correo = fabrica.fromTransaction(sesion1 -> {
                CorreoElectronico encontrado = sesion1.find(CorreoElectronico.class, 103);
                if (encontrado == null) {
                    throw new IllegalStateException("Falta el correo 103 en los datos iniciales.");
                }
                System.out.println("Dirección inicial: " + encontrado.getDireccionCorreo());
                System.out.println("Sesión 1 contiene el original: " + sesion1.contains(encontrado));
                return encontrado;
            });

            // 2. La primera sesión ya se ha cerrado. Este cambio solo afecta al objeto Java.
            correo.setDireccionCorreo("luis.martin@centro.example");

            fabrica.inTransaction(sesion2 -> {
                System.out.println("Antes de merge, contiene el original: " + sesion2.contains(correo));
                CorreoElectronico gestionado = sesion2.merge(correo);

                // merge copia el estado en la instancia gestionada que devuelve.
                // El objeto recibido como argumento sigue separado de la sesión.
                System.out.println("Después de merge, contiene el original: " + sesion2.contains(correo));
                System.out.println("Después de merge, contiene el devuelto: " + sesion2.contains(gestionado));
            });

            // 3. Se vuelve a leer de la base de datos tras el commit de la segunda sesión.
            fabrica.inTransaction(sesion3 -> {
                CorreoElectronico guardado = sesion3.find(CorreoElectronico.class, 103);
                System.out.printf("Correo %d | %s | Profesor %d%n", guardado.getIdCorreo(),
                        guardado.getDireccionCorreo(), guardado.getProfesor().getId());
                long total = sesion3.createQuery("select count(c) from CorreoElectronico c", Long.class)
                        .getSingleResult();
                System.out.println("Total de correos: " + total);
            });
        }
    }
}
