/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package tema3;

import java.io.*;
import java.net.*;

class Cliente implements Runnable{

    static final String Host = "localhost";
    static final int Puerto = 2000;

    public Cliente() {
      
    }

    @Override
    public void run() {
        try {
            // Me conecto al servidor en un detrminado puerto
            
            Socket sCliente = new Socket(Host, Almacen.pilaPuertosUsados.peek() );
// TAREAS QUE REALIZA EL CLIENTE
            // Cierro el socket
            System.out.println("soy cliente y me he conectado");
            sCliente.close();
          
        } catch (Exception e) {
            System.out.println(e.getMessage());
        }
    }

  
}
