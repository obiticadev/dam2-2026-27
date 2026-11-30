/*
 * To change this template, choose Tools | Templates
 * and open the template in the editor.
 */
package pkg01_Aplicaciones;

import java.util.Collection;
import java.util.Iterator;
import java.util.Map;

/**
 *
 * @author profe
 */
public class C09_systemEntorno {

    public static void main(String args[]) {

// pares  de valores : variable de entorno y valor        
        Map<String, String> mp = System.getenv();
        for (String key : mp.keySet()) {
            String value = mp.get(key);
            System.out.println(key + " -------- " + value);
        }

        System.out.println("\n\n");
        System.out.println("sólo valores");

// sólo valores
        Collection<String> cs = mp.values();
        Iterator<String> ics = cs.iterator();
        while (ics.hasNext()) {
            Object element;
            element = ics.next();
            System.out.println(element + " ");
        }

    }
}
