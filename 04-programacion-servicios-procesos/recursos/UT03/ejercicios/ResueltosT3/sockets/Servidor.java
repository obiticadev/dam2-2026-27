/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package sockets;

import java.io.*;
import static java.lang.Thread.sleep;

import java.net.*;

class Servidor {
    static final int Puerto = 2001;
    public Servidor() {
        try {
            // Inicio la escucha del servidor en un determinado puerto
            ServerSocket skServidor = new ServerSocket(Puerto);
            
            System.out.println("Escucho el puerto " + Puerto);

            // Espero a que se conecte un cliente y creo un nuevo socket para el cliente
            while(true){
            Socket sCliente = skServidor.accept();
            System.out.println("he escuchado una peticion");
            // ATENDER PETICIÓN DEL CLIENTE
            // Cierro el socket
            sCliente.close();
            }

        } catch (Exception e) {

            System.out.println(e.getMessage());
        }
    }

    public static void main(String[] arg) {

    Servidor s = new Servidor();
    }


}
