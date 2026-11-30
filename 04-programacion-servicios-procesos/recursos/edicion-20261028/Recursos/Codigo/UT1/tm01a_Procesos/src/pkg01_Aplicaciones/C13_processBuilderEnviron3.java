/*
 * To change this template, choose Tools | Templates
 * and open the template in the editor.
 */
package pkg01_Aplicaciones;

import java.io.*;
import java.util.Map;

/**
 *
 * @author profe
 */
public class C13_processBuilderEnviron3 {

    public static void main(String args[]) {

// solucionad los problemas en tiempo de ejecución        
        try {
            System.out.println("Creating Process...");

//            Process p = Runtime.getRuntime().exec("gedit");
//            ProcessBuilder pB = new ProcessBuilder("gedit", "");
            ProcessBuilder pB = new ProcessBuilder("notepad", "");
            
            Process p = pB.start();
            System.out.println("Esperando.");

            p.waitFor();

            // finalizado el proceso
            p.exitValue();
            System.out.println("Proceso fin  código valor: " + p.exitValue());

            System.out.println("\n\n\n");
            System.out.println("Entorno");
            System.out.println("\n\n\n");
            Map<String, String> smp = pB.environment();
            for (String key : smp.keySet()) {
                String value = smp.get(key);
                System.out.println(key + " " + value);
            }

        } catch (IOException | InterruptedException ex) {
        }

    }
}
