/*
 * To change this template, choose Tools | Templates
 * and open the template in the editor.
 */
package pkg01_Aplicaciones;

/**
 *
 * @author profe
 */
public class C05_waitForFirefoxURL {

    public static void main(String[] args) {
        try {

// arrancamos un proceso
            System.out.println("Creating Process...");

            /*         
            Process p = Runtime.getRuntime().exec("C:\\Archivos de programa\\Mozilla Firefox\\firefox.exe" +
                    " " +
                    "http://motos.coches.net/default.aspx");         
             */
// entorno de ejecución copiado del proceso padre            
            Process p = Runtime.getRuntime().exec("firefox" + " "
                    + "http://motos.coches.net/default.aspx");

            System.out.println("Esperando.");
            p.waitFor();

            System.out.println("FIN.");

        } catch (Exception ex) {
            ex.printStackTrace();
        }

    }
}
