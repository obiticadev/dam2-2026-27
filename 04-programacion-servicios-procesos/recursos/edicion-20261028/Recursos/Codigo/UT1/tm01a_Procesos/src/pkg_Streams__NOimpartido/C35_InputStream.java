
package pkg_Streams__NOimpartido;

import java.io.BufferedReader;
import java.io.InputStream;
import java.io.InputStreamReader;

public class C35_InputStream {
 public static void main(String[] args) {
      try {
         // create a new process
         System.out.println("Creating Process...");
         String[] comandoW= {"cmd" ,"/c", "dir"};
         Process p1 = Runtime.getRuntime().exec(comandoW);
      
         
         
         
      InputStream is= p1.getInputStream();
      InputStreamReader isR= new InputStreamReader(is);
      BufferedReader input= new BufferedReader(isR);
    
      String line;
      while ((line = input.readLine()) != null) {
                System.out.println(line);
            }
         
         
         System.out.println("FIN.");


      } catch (Exception ex) {
         ex.printStackTrace();
      }

   }    
}
