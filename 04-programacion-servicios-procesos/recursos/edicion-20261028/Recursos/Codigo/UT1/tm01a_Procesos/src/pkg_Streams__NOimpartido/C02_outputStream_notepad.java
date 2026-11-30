/*
 * To change this template, choose Tools | Templates
 * and open the template in the editor.
 */
package pkg_Streams__NOimpartido;
import java.io.InputStream;
import java.io.OutputStream;
/**
 *
 * @author profe
 */
public class C02_outputStream_notepad {

   public static void main(String[] args) {
      try {
         // create a new process
         System.out.println("Creating Process...");
// windows         Process p = Runtime.getRuntime().exec("notepad.exe");
         Process p = Runtime.getRuntime().exec("gedit.exe");

         p.waitFor();
         
         // get the input stream of the process and print it
         OutputStream out = p.getOutputStream();
         
         // out.
         
         /*
         for (int i = 0; i < in.available(); i++) {
             System.out.println("" + in.read());
         }
         */
   

      } catch (Exception ex) {
         ex.printStackTrace();
      }

   }    
}
