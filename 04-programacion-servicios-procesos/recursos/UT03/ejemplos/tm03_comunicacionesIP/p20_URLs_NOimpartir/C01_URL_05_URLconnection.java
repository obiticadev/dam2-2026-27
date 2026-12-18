/*
 * To change this template, choose Tools | Templates
 * and open the template in the editor.
 */
package p20_URLs_NOimpartir;

import java.net.*;
import java.io.*;


public class C01_URL_05_URLconnection {
   public static void main(String[] args){

   
   C01_URL_05_URLconnection obj = new C01_URL_05_URLconnection();  
   
    try {
    System.out.println( "URL base" );
    URL a= new URL("http://docs.oracle.com/");
    
    // abrir conexión
    URLConnection b = a.openConnection();

    // conectar
    b.connect();
    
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

}
