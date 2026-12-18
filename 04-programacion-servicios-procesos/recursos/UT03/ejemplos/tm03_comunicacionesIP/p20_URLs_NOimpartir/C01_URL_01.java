/*
 * To change this template, choose Tools | Templates
 * and open the template in the editor.
 */
package p20_URLs_NOimpartir;

import java.net.*;
import java.io.*;

public class C01_URL_01 {
   public static void main(String[] args){
   
  C01_URL_01 obj = new C01_URL_01();  
    try {
    System.out.println( "Constructor para URL principal" );
   
    URL u1= new URL("https://correoweb.educa.madrid.org/login.php");
    obj.display( u1);
   
    }
    catch (MalformedURLException e1){e1.printStackTrace();}
    catch (IOException e2) { e2.printStackTrace(); }
  }

void display( URL url ) {
    // Presentamos la dirección completa como una cadena
    System.out.println( url.toString() );
    System.out.println();

    
    System.out.println( url.getProtocol()+" " );
    System.out.println( url.getHost()+" " );
    System.out.println( url.getPort()+" " );
    System.out.println( url.getDefaultPort()+" " );
    System.out.println( url.getFile()+" " );
    System.out.println( url.getRef() );

    }
}
