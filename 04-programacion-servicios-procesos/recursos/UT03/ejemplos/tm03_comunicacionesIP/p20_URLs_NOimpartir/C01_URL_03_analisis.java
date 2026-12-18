/*
 * To change this template, choose Tools | Templates
 * and open the template in the editor.
 */
package p20_URLs_NOimpartir;

import java.net.*;
import java.io.*;


public class C01_URL_03_analisis {
   public static void main(String[] args){

   
   C01_URL_03_analisis obj = new C01_URL_03_analisis();  
   
    try {
    System.out.println( "URL base" );
    URL URLbase= new URL("http://docs.oracle.com/");

    System.out.println( "URL principal" );
    URL u1= new URL(URLbase, "javase/tutorial/networking/urls/creatingUrls.html");
    obj.display( u1);
    
    }
    catch(MalformedURLException e1){e1.printStackTrace();}
    catch (IOException e2) { e2.printStackTrace(); }
  }

void display( URL url ) {
    
        System.out.println("protocol = " + url.getProtocol());
        System.out.println("authority = " + url.getAuthority());
        System.out.println("host = " + url.getHost());
        System.out.println("port = " + url.getPort());
        System.out.println("path = " + url.getPath());
        System.out.println("query = " + url.getQuery());
        System.out.println("filename = " + url.getFile());
        System.out.println("ref = " + url.getRef());
    // Presentamos la dirección completa como una cadena
    System.out.println( url.toString() );
    System.out.println();
    }
}
