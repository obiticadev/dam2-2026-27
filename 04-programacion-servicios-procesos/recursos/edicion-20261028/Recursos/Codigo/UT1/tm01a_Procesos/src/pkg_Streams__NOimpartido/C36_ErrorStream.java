
package pkg_Streams__NOimpartido;

import java.io.BufferedReader;
import java.io.InputStream;
import java.io.InputStreamReader;


public class C36_ErrorStream {
 public static void main(String[] args) {
      try {
         System.out.println("Windos comando correr...");

//         Process p1 = Runtime.getRuntime().exec("cmd /c dir \\windowsKK");
         Process p1 = Runtime.getRuntime().exec("cmd /c dirK \\windowsKK");
      
        
         InputStream is= p1.getInputStream();
         InputStreamReader isR = new InputStreamReader (is);
         BufferedReader br = new BufferedReader (isR);
         
         // eco
         // lectura línea 1
          System.out.println("InputStream");
          String line;
          while ((line = br.readLine()) != null) {
                System.out.println(line);
            }
         System.out.println("InputStream FIN");

         
         
         InputStream is1= p1.getErrorStream();
         InputStreamReader isR1= new InputStreamReader (is1);
         BufferedReader br1 = new BufferedReader (isR1);
         
         // eco
         // lectura línea 1
         System.out.println("ErrorStream");
          String line1;
          while ((line1 = br.readLine()) != null) {
                System.out.println(line1);
            }
        System.out.println("ErrorStream FIN.");

         
      } catch (Exception ex) {
         ex.printStackTrace();
      }

   }    
}
