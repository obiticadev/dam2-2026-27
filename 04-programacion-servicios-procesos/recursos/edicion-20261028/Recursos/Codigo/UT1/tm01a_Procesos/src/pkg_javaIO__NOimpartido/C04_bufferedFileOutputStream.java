/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package pkg_javaIO__NOimpartido;

import java.io.BufferedInputStream;
import java.io.BufferedOutputStream;
import java.io.FileInputStream;
import java.io.FileNotFoundException;
import java.io.FileOutputStream;
import java.io.IOException;
import java.io.InputStream;
import java.io.OutputStream;
import java.util.logging.Level;
import java.util.logging.Logger;

/**
 *
 * @author pepe
 */
public class C04_bufferedFileOutputStream {
    public static void main(String[] args) {

      try  {
        OutputStream output = new FileOutputStream("C:\\Documents and Settings\\pepe\\Escritorio\\output-file.txt");
        BufferedOutputStream boS= new BufferedOutputStream(output);

        // Labor: array de bytes escritura
/*        
        output.write("Hello World".getBytes());
        output.close();
*/
           } catch (IOException ex) {
         Logger.getLogger(C10_fileOputStream.class.getName()).log(Level.SEVERE, null, ex);
        }
    System.out.println("FIN");
    }   
}
