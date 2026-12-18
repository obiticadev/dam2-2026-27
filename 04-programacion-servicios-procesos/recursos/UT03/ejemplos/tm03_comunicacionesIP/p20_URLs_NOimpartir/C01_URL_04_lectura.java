/*
 * To change this template, choose Tools | Templates
 * and open the template in the editor.
 */
package p20_URLs_NOimpartir;

import java.net.*;
import java.io.*;


public class C01_URL_04_lectura {
   public static void main(String[] args){

   
   
    try {
    C01_URL_04_lectura obj = new C01_URL_04_lectura();  
    System.out.println( "URL base" );
    URL URLb= new URL("http://www.oracle.com/");

    // método openStream
    BufferedReader in = new BufferedReader( new InputStreamReader(URLb.openStream()));
    
    // eco
    String inputLine;
     while ((inputLine = in.readLine()) != null)
            System.out.println(inputLine);
        in.close();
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
