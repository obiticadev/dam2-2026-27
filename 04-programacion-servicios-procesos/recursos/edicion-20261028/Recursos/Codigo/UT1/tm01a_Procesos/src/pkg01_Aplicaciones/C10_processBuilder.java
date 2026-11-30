/*
 * To change this template, choose Tools | Templates
 * and open the template in the editor.
 */
package pkg01_Aplicaciones;

import java.io.*;

/**
 *
 * @author profe
 */
public class C10_processBuilder {

    public static void main(String args[]) {

        try {
            System.out.println("Creating Process...");
// el proceso p hereda el entorno de ejecución del proceso padre si es creado mediante
// Runtime.getRuntime().exec() 
//            Process p = Runtime.getRuntime().exec("gedit");
//
//  ProcessBuilder permite un entorno de ejecución de proceso p no heredado :
//
//  creo el proceso
//            ProcessBuilder pB = new ProcessBuilder("gedit", "");
            ProcessBuilder pB = new ProcessBuilder("notepad", "");
//  modifico el entorno de ejecución del proceso pB
//  ..
//  ..
// arranco el proceso            
            Process p = pB.start();

            System.out.println("Esperando.");

            p.waitFor();

            // finalizado el proceso
            p.exitValue();
            System.out.println("Proceso fin  código valor: " + p.exitValue());
        } catch (IOException | InterruptedException ex) {
        }

    }
}
