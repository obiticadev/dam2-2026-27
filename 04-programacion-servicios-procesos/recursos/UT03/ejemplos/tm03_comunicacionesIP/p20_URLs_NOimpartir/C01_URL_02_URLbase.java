/*
 * To change this template, choose Tools | Templates
 * and open the template in the editor.
 */
package p20_URLs_NOimpartir;

import java.net.*;
import java.io.*;


public class C01_URL_02_URLbase {
   public static void main(String[] args){
// objeto para    
   C01_URL_02_URLbase obj = new C01_URL_02_URLbase();  
   try {
    System.out.println( "URL base" );
//    URL URLbase= new URL("http://docs.oracle.com/");
    URL URLbase= new URL("https://correoweb.educa.madrid.org/");

    System.out.println( "URL principal" );
//    URL u1= new URL(URLbase, "javase/tutorial/networking/urls/creatingUrls.html");
    URL u1= new URL(URLbase, "login.php");
    
    obj.display( u1);
    }
    catch(MalformedURLException e1){
        System.out.println("MalformedURLException");
        e1.printStackTrace();
        }
    catch (IOException e2) { 
        System.out.println("IOException");
        e2.printStackTrace(); 
        }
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
