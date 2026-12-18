/*
 * Click nbfs://nbhost/SystemFileSystem/Templates/Licenses/license-default.txt to change this license
 * Click nbfs://nbhost/SystemFileSystem/Templates/Classes/Main.java to edit this template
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
public class ServidorIntermedio extends Thread {

     int puerto = 3000;
    static String direccion = "127.0.0.1";

    public ServidorIntermedio(int puerto) {
        this.puerto=puerto;
    }

    /**
     * @param args the command line arguments
     */
    public static void main(String[] args) {
     int puerto = 3000;
        for (int i = 0; i < 5; i++) {
            ServidorIntermedio sI = new ServidorIntermedio(puerto+i);
            Thread t = new Thread(sI);
            t.start();
        }

    }

    @Override
    public void run() {
        System.out.println("Soy una secretaria y voy a escuchar");
        ServerSocket serverSocket = null;
        try {
            // TODO code application logic here
            serverSocket = new ServerSocket(puerto);
        } catch (IOException ex) {
            Logger.getLogger(ServidorIntermedio.class.getName()).log(Level.SEVERE, null, ex);
        }

        while (true) {

            try {
                Socket socket = serverSocket.accept();
                //Crear un nuevo hilo
                ServerIntermedioHilo sIH = new ServerIntermedioHilo(socket);
                Thread t = new Thread(sIH);
                t.start();

            } catch (IOException ex) {
                Logger.getLogger(ServidorIntermedio.class.getName()).log(Level.SEVERE, null, ex);

            }

        }

    }

}
