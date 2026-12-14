package practicas.orm;

import org.hibernate.SessionFactory;
import org.hibernate.cfg.Configuration;

import java.util.List;
import java.util.Scanner;

/*
 * Usa las entidades, el SQL inicial y el hibernate.cfg.xml del ejercicio 1.
 * Pruebas: García -> Marta García Alonso, Ana García López (en ese orden).
 *          Serrano -> mensaje de búsqueda sin coincidencias.
 */
public class Ejercicio3Hql {
    public static void main(String[] args) {
        try (Scanner teclado = new Scanner(System.in);
             SessionFactory fabrica = new Configuration().configure().buildSessionFactory()) {
            System.out.print("Introduce el primer apellido: ");
            String apellido = teclado.nextLine().strip();

            // Profesor es la entidad. ape1, ape2 y nombre son atributos Java.
            String hql = """
                    select p from Profesor p
                    where p.ape1 = :apellido
                    order by p.ape2 asc, p.nombre asc
                    """;
            List<Profesor> profesores = fabrica.fromTransaction(sesion ->
                    sesion.createQuery(hql, Profesor.class)
                            .setParameter("apellido", apellido)
                            .getResultList());

            if (profesores.isEmpty()) {
                System.out.println("No se han encontrado profesores con el primer apellido " + apellido + ".");
                return;
            }
            for (Profesor profesor : profesores) {
                System.out.println(profesor.getId() + " | " + profesor.nombreCompleto());
            }
            System.out.println("Total de profesores encontrados: " + profesores.size());
        }
    }
}
