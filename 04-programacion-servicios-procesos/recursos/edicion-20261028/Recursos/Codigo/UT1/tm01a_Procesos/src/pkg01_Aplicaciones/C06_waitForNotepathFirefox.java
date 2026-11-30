/*
 * To change this template, choose Tools | Templates
 * and open the template in the editor.
 */
package pkg01_Aplicaciones;

/**
 *
 * @author profe
 */
public class C06_waitForNotepathFirefox {

    public static void main(String[] args) {
        try {

            System.out.println("Creating Process...");

         Process p1 = Runtime.getRuntime().exec("notepad.exe");
//            Process p1 = Runtime.getRuntime().exec("gedit");

                    Process p2 = Runtime.getRuntime().exec("C:\\Archivos de programa\\Mozilla Firefox\\firefox.exe" +
                    " " +
                    "http://motos.coches.net/default.aspx");         
             
// entorno de ejecución copiado de proceso padre
//            Process p2 = Runtime.getRuntime().exec("firefox" + " " + "http://motos.coches.net/default.aspx");

            System.out.println("Esperando gedit.");
            p1.waitFor();
            System.out.println("FIN gedit.");

            System.out.println("Esperando firefox.");
            p2.waitFor();
            System.out.println("FIN firefox.");

            System.out.println("FIN.");

        } catch (Exception ex) {
            ex.printStackTrace();
        }

    }
}
