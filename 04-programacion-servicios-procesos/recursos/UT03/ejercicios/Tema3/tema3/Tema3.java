/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package tema3;

import java.io.IOException;
import java.util.logging.Level;
import java.util.logging.Logger;

/**
 *
 * @author aleja
 */
public class Tema3 {

    /**
     * @param args the command line arguments
     */
    public static void main(String[] args) {
        try {
            // TODO code application logic here

            Almacen a= new Almacen();
            
            
            for (int i = 0; i < 5; i++) {
                Servidor s = new Servidor();
                Thread t1 = new Thread(s);
                t1.start();

            }

            for (int i = 0; i < 20; i++) {
                Cliente c = new Cliente();
                Thread t2 = new Thread(c);
                t2.start();
            }

            
            
            
            
            
        } catch (IOException ex) {
            Logger.getLogger(Tema3.class.getName()).log(Level.SEVERE, null, ex);
        }

    }

}
