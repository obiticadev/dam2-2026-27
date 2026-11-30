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

/**
 *
 * @author pepe
 */
public class C07_inputStream {
    public static void main(String[] args) throws FileNotFoundException, IOException {
    
    InputStream inputstream = new FileInputStream("C:\\Documents and Settings\\pepe\\Escritorio\\output-file.txt");
    
    int data = inputstream.read();
    while(data != -1) {
        //do something with data...
        doSomethingWithData(data);
        data = inputstream.read();
        }
    inputstream.close();    
    
    System.out.println("FIN.");
    }   

    private static void doSomethingWithData(int data) {
        throw new UnsupportedOperationException("Not supported yet."); //To change body of generated methods, choose Tools | Templates.
    }
}
