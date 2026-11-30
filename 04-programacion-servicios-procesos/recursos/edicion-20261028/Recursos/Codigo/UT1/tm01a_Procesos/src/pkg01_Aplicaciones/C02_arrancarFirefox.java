/*
 * To change this template, choose Tools | Templates
 * and open the template in the editor.
 */
package pkg01_Aplicaciones;

/**
 *
 * @author profe
 */
public class C02_arrancarFirefox {

    public static void main(String[] args) {
        try {
            System.out.println("Creating Process...");

// arrancar un nuevo proceso
// en windows
    // falla        Process p = Runtime.getRuntime().exec("C:\\Program Files (x86)\\Mozilla Firefox\\firefox.exe");
            Process p = Runtime.getRuntime().exec("C:\\Archivos de programa\\Mozilla Firefox\\firefox.exe");
    // C:\Program Files\Mozilla Firefox
// en linux
    // Process p = Runtime.getRuntime().exec("firefox");

            System.out.println("Terminando.");
        } catch (Exception ex) {
            ex.printStackTrace();
        }

    }
}
