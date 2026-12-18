/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package sockets;

/**
 *
 * @author profesor
 */
import java.io.*;
import static java.lang.Thread.sleep;

import java.net.*;

class Cliente {

    static final String Host = "localhost";

    static final int Puerto=2001;

    public Cliente( ) {

        try{
            // Me conecto al servidor en un detrminado puerto
            Socket sCliente = new Socket( Host, Puerto );

// TAREAS QUE REALIZA EL  CLIENTE
            sleep(50000);
           // Cierro el socket

            sCliente.close();

        } catch( Exception e ) {

            System.out.println( e.getMessage() );

        }

    }

    public static void main( String[] arg ) {

        new Cliente();

    }

}
