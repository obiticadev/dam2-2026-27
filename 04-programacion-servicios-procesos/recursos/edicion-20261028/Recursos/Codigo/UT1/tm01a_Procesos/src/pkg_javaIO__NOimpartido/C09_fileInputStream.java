/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package pkg_javaIO__NOimpartido;

import java.io.FileInputStream;
import java.io.FileNotFoundException;
import java.io.IOException;
import java.io.InputStream;
import java.util.logging.Level;
import java.util.logging.Logger;

/**
 *
 * @author pepe
 */
public class C09_fileInputStream {
    
 public static void main(String[] args) {

    InputStream input = null;
        try {
            input = new FileInputStream("C:\\Documents and Settings\\pepe\\Escritorio\\dos.txt");
            int data = input.read();
            while(data != -1){
                data = input.read();
                }       
            input.close();

            } 
        catch (FileNotFoundException ex) {
//            Logger.getLogger(C09_fileInputStream.class.getName()).log(Level.SEVERE, null, ex);
              System.out.println("Fichero no existe");
            } 
        catch (IOException ex) {
            Logger.getLogger(C09_fileInputStream.class.getName()).log(Level.SEVERE, null, ex);
            }
        finally {
        }    
    }
 
}