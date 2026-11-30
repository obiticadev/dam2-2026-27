package pkg_Streams__NOimpartido;


import java.io.*;

public class C34_InputStream {
public static void main(String args[]) {
    try {
//      Process p = Runtime.getRuntime().exec(System.getenv("windir") +"\\system32\\"+"tree.com /A");
      Process p = Runtime.getRuntime().exec(System.getenv("ls ") +"-help");

      InputStream is= p.getInputStream();
      InputStreamReader isR= new InputStreamReader(is);
      BufferedReader input= new BufferedReader(isR);
    
      String line;
      while ((line = input.readLine()) != null) {
                System.out.println(line);
            }
   
    }
    catch (Exception err) {
    }
  }    
}
