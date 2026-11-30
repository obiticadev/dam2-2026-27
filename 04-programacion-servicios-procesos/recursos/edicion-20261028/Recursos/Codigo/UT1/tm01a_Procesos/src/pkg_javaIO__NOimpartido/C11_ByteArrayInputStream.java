/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package pkg_javaIO__NOimpartido;

import java.io.ByteArrayInputStream;
import java.io.IOException;
import java.io.InputStream;

/**
 *
 * @author pepe
 */
public class C11_ByteArrayInputStream {
    public static void main(String[] args) throws IOException {
        
        String s1= "hola buenos día.";
        byte[] bytes = s1.getBytes(); //get byte array from somewhere. 
        
        InputStream input = new ByteArrayInputStream(bytes);
        
        int data = input.read();
        while(data != -1) {
            //do something with data
            char c= (char)data;
            System.out.println(c);
            data = input.read();
            }
        
        input.close();  
        System.out.println("FIN.");
    }   
}
