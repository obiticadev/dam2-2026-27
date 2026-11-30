
package pkg02_Comandos;


import java.io.*;

public class C03_windowsComandoTree {
public static void main(String args[]) {
    try {
        

// ejecutar en windows 
        
      String line;
      Process p = Runtime.getRuntime().exec(System.getenv("windir") +"\\system32\\"+"tree.com /A");
      

    }
    catch (Exception err) {
    }
  }    
}
