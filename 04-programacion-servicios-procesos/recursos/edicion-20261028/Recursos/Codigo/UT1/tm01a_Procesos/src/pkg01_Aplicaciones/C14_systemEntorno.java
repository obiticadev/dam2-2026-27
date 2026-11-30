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
public class C14_systemEntorno {

    public static void main(String args[]) {

// pares variable de entorno y valor        
        Map<String, String> mp = System.getenv();
        for (String key : mp.keySet()) {
            String value = mp.get(key);
            System.out.println(key + " " + value);
        }

        System.out.println("\n\n");
        System.out.println("sólo valores, no claves");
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
