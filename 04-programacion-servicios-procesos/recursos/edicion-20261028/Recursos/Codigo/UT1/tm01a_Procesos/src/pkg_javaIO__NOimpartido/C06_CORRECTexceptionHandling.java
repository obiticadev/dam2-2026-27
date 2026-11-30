/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package pkg_javaIO__NOimpartido;

import java.io.FileInputStream;
import java.io.IOException;
import java.io.InputStream;
import java.util.logging.Level;
import java.util.logging.Logger;

/**
 *
 * @author pepe
 */
public class C06_CORRECTexceptionHandling {
    public static void main(String[] args) {
    InputStream input = null; 
    
    try{
        input = new FileInputStream("c:\\data\\input-text.txt");

        int data = input.read();
        while(data != -1) {
        //do something with data...
          doSomethingWithData(data);

          data = input.read();
        }
    }catch(IOException e){
        //do something with e... log, perhaps rethrow etc.
        System.out.println("fichero PROBLEMAS");
    } finally {
        if(input != null) try {
            input.close();
            System.out.println("FIN.");
        } catch (IOException ex) {
            Logger.getLogger(C06_CORRECTexceptionHandling.class.getName()).log(Level.SEVERE, null, ex);
        }
        }    
    }   

    private static void doSomethingWithData(int data) {
        throw new UnsupportedOperationException("Not supported yet."); //To change body of generated methods, choose Tools | Templates.
    }
}
