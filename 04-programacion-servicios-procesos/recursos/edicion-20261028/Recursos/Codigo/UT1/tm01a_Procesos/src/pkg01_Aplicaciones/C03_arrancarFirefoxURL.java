/*
 * To change this template, choose Tools | Templates
 * and open the template in the editor.
 */
package pkg01_Aplicaciones;

/**
 *
 * @author profe
 */
public class C03_arrancarFirefoxURL {

    public static void main(String[] args) {
        try {
            // create a new process
            System.out.println("Creating Process...");
// a firefox le pasamos una URL

            Process p = Runtime.getRuntime().exec("C:\\Archivos de programa\\Mozilla Firefox\\firefox.exe" +
                    " " +
                    "http://motos.coches.net/default.aspx");         


//            Process p = Runtime.getRuntime().exec("firefox" + " " + "http://motos.coches.net/default.aspx");

            System.out.println("Terminando.");

        } catch (Exception ex) {
            ex.printStackTrace();
        }

    }
}
