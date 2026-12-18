/*
 * Click nbfs://nbhost/SystemFileSystem/Templates/Licenses/license-default.txt to change this license
 * Click nbfs://nbhost/SystemFileSystem/Templates/Classes/Class.java to edit this template
 */
package migranservidor;

import java.io.IOException;
import java.net.ServerSocket;
import java.net.Socket;
import java.util.logging.Level;
import java.util.logging.Logger;

/**
 *
 * @author alumnot
 */
public class ServidorDatos extends Thread {

    private int puerto;

    public ServidorDatos(int puerto) {
        this.puerto = puerto;
    }

    public static void main(String[] args) {
        int puerto = 4000;
        for (int i = 0; i < 5; i++) {
            ServidorDatos sI = new ServidorDatos(puerto + i);
            Thread t = new Thread(sI);
            t.start();
        }

    }

    @Override
    public void run() {
        ServerSocket sServer = null;
        try {
            sServer = new ServerSocket(puerto);
        } catch (IOException ex) {
            Logger.getLogger(ServidorDatos.class.getName()).log(Level.SEVERE, null, ex);
        }

        while (true) {

            try {
                  System.out.println("ESPERO PETICION");
                Socket socket = sServer.accept();
                //Crear un nuevo hilo
                //
                System.out.println("He aceptado peticion");
                
                ServidorDatosHilo siH = new ServidorDatosHilo(socket);
                Thread t = new Thread(siH);
                t.start();

            } catch (IOException ex) {
                Logger.getLogger(ServidorIntermedio.class.getName()).log(Level.SEVERE, null, ex);

            }

        }

    }

}
