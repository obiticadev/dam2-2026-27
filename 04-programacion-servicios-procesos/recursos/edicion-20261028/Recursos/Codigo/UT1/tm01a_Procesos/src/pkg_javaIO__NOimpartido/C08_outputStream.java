/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package pkg_javaIO__NOimpartido;

import java.io.FileNotFoundException;
import java.io.FileOutputStream;
import java.io.IOException;
import java.io.OutputStream;
import static java.lang.Boolean.FALSE;

/**
 *
 * @author pepe
 */

public class C08_outputStream {
    public static void main(String[] args) throws FileNotFoundException, IOException {

        try (OutputStream output = new FileOutputStream("C:\\Documents and Settings\\pepe\\Escritorio\\output-file.txt")) {

            boolean moreData= FALSE;
            while(moreData) {
                int data = getMoreData();
                output.write(data);
            }
            output.close();
            System.out.println("FIN.");
        }
    }   

    private static int getMoreData() {
        throw new UnsupportedOperationException("Not supported yet."); //To change body of generated methods, choose Tools | Templates.
    }
}
