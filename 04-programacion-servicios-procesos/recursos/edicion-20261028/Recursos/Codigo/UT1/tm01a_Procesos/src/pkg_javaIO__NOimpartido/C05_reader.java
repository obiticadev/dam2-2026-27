/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package pkg_javaIO__NOimpartido;

import java.io.FileNotFoundException;
import java.io.FileReader;
import java.io.IOException;
import java.io.Reader;

/**
 *
 * @author pepe
 */
public class C05_reader {
    public static void main(String[] args) throws FileNotFoundException, IOException {
    Reader reader = new FileReader("C:\\Documents and Settings\\pepe\\Escritorio\\output-file.txt");
    
    // eco NO
    int data = reader.read();
    while(data != -1){
        char dataChar = (char) data;
        data = reader.read();
    }
    System.out.println("FIN");
    }   
}
