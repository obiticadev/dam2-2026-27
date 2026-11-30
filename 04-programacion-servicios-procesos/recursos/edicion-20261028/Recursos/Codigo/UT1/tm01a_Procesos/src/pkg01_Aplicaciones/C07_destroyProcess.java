package pkg01_Aplicaciones;

import java.io.InputStream;
import java.util.concurrent.TimeUnit;

public class C07_destroyProcess {

    public static void main(String[] args) {
        try {

// Arranco proceso          
            System.out.println("Creating Process...");
//            Process p = Runtime.getRuntime().exec("gedit");
            Process p = Runtime.getRuntime().exec("notepad.exe");

// Espera 10 segundos 
            System.out.println("Espero 10 segundos ...");
            p.waitFor(10, TimeUnit.SECONDS);
// en hilos equivalente :         Thread.sleep(10000);

// espera 2 segundos
            System.out.println("Espero 2 segundos ...");
            p.waitFor(2, TimeUnit.SECONDS);
// en hilos equivalente :        Thread.sleep(2000);

            System.out.println("Destruyo el proceso.");
            p.destroy();

            System.out.println("FIN");

        } catch (Exception ex) {
            ex.printStackTrace();
        }

    }
}
