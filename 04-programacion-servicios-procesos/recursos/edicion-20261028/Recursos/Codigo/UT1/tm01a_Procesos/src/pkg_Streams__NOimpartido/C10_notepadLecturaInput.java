/*
 * To change this template, choose Tools | Templates
 * and open the template in the editor.
 */
package pkg_Streams__NOimpartido;
import java.io.*;


/**
 *
 * @author alumno
 */
public class C10_notepadLecturaInput {

   public static void main(String[] args) {
      try {
         // create a new process
         System.out.println("Creating Process...");
         Process p = Runtime.getRuntime().exec("notepad.exe");

         System.out.println("Espero a que escribas ... en notepad.. ");
         Thread.sleep(20000);         
         
         System.out.println("eco de lo escrito ... ");

         // get the input stream of the process and print it
       InputStream in = p.getInputStream();
/*         
         for (int i = 0; i < in.available(); i++) {
            System.out.println("" + in.read());
         }
*/
       
// ¿dónde está el error?       
       InputStreamReader isr = new InputStreamReader(in);         
       BufferedReader br = new BufferedReader(isr);        
       String line;

       while ((line = br.readLine()) != null || ( br.read() != -1)) {
            System.out.println(line);
        }       
       
       
         // wait for 10 seconds and then destroy the process
         Thread.sleep(10000);
         System.out.println("Destruimos notepad.exe");
         p.destroy();

      } catch (Exception ex) {
         ex.printStackTrace();
      }

   }    
}
