/*
 * Click nbfs://nbhost/SystemFileSystem/Templates/Licenses/license-default.txt to change this license
 * Click nbfs://nbhost/SystemFileSystem/Templates/Classes/Class.java to edit this template
 */
package migranservidor;

import java.io.IOException;
import java.net.Socket;
import java.util.logging.Level;
import java.util.logging.Logger;

/**
 *
 * @author alumnot
 */
public class ServerIntermedioHilo extends Thread {

    Socket miSocket;

    public ServerIntermedioHilo(Socket miSocket) {
        this.miSocket = miSocket;
    }

    public ServerIntermedioHilo() {
    }

    public Socket getMiSocket() {
        return miSocket;
    }

    public void setMiSocket(Socket miSocket) {
        this.miSocket = miSocket;
    }

    @Override
    public void run() {

        System.out.println(miSocket.toString());

        try {
            miSocket.close();
        } catch (IOException ex) {
            Logger.getLogger(ServerIntermedioHilo.class.getName()).log(Level.SEVERE, null, ex);
        }

    }

    @Override
    public String toString() {
        return "ServerIntermedioHilo{" + "miSocket=" + miSocket + '}';
    }

}
