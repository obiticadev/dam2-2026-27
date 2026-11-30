/*
 * To change this template, choose Tools | Templates
 * and open the template in the editor.
 */
package pkg_Streams__NOimpartido;

import java.io.InputStream;

/**
 *
 * @author profe
 */
public class C01_InputStream_notepad {

    public static void main(String[] args) {
        try {
            // create a new process
            System.out.println("Creating Process...");
            Process p = Runtime.getRuntime().exec("notepad.exe");
// linux         Process p = Runtime.getRuntime().exec("gedit");

            p.waitFor();
            System.out.println("notepad esperado .  Eco inputStream ");
            // get the input stream of the process and print it
            InputStream in = p.getInputStream();
            for (int i = 0; i < in.available(); i++) {
                System.out.println("" + in.read());
            }

        } catch (Exception ex) {
            ex.printStackTrace();
        }

    }
}
