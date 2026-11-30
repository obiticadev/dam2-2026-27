
package pkg01_Aplicaciones;

import java.io.*;

/**
 *
 * @author profe
 */
public class C08_ProcessExitCode {

    public static void main(String args[]) {

        try {
            System.out.println("Creating Process...");

//            Process p = Runtime.getRuntime().exec("gedit  -w");
            Process p = Runtime.getRuntime().exec("notepad.exe");
            
            System.out.println("Esperando.");

            p.waitFor();

// proceso finalizado
// código de retorno
            p.exitValue();
            System.out.println("Proceso fin  código valor: " + p.exitValue());
        } catch (IOException | InterruptedException ex) {
        }

    }
}
