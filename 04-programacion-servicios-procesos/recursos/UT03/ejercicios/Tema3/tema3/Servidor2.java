/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package tema3;

/**
 *
 * @author aleja
 */
import java.io.*;
import java.net.*;
import java.util.logging.Level;
import java.util.logging.Logger;

class Servidor implements Runnable{

    static final int Puerto = 2000;

    public Servidor() throws IOException {
       
    }

    @Override
    public void run() {
       int miPuerto= Almacen.popPuertoDisponible();
       ServerSocket skServidor = null;
        try {
            skServidor = new ServerSocket(miPuerto);
        } catch (IOException ex) {
            Logger.getLogger(Servidor.class.getName()).log(Level.SEVERE, null, ex);
        }
       for(int i=0; i<20;i++){
        try {
          
            // Inicio la escucha del servidor en un determinado puerto
           
            System.out.println("Escucho el puerto " + miPuerto);
            // Espero a que se conecte un cliente y creo un nuevo socket para el cliente
            Socket sCliente = skServidor.accept();
            // ATENDER PETICIÓN DEL CLIENTE
            // Cierro el socket
            sCliente.close();
            Almacen.pushPuertoDisponible();
          
            System.out.println("He escuchado :"+i+ "Peticiones");
        } catch (Exception e) {
            System.out.println(e.getMessage());
                
                
                }
        }
    }

}
