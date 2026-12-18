/*
 * Click nbfs://nbhost/SystemFileSystem/Templates/Licenses/license-default.txt to change this license
 * Click nbfs://nbhost/SystemFileSystem/Templates/Classes/Class.java to edit this template
 */
package migranservidor;

import java.io.DataInputStream;
import java.io.DataOutputStream;
import java.io.IOException;
import java.net.Socket;
import java.util.logging.Level;
import java.util.logging.Logger;
import static migranservidor.Cliente.direccion;
import static migranservidor.Cliente.puerto;

/**
 *
 * @author alumnot
 */
public class ServerIntermedioHilo extends Thread {

    Socket miSocket;
    int puerto;
    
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
        puerto=4000;
        System.out.println(miSocket.toString());
        puerto+=(int) (Math.random()*4+1);
        try {            
            DataInputStream dis = new DataInputStream(miSocket.getInputStream());
        DataOutputStream dos = new DataOutputStream(miSocket.getOutputStream());
             dos.writeUTF("ESTE ES UN MENSAJE DEL SERVIDOR INTERMEDIO");
            String cadena=dis.readUTF();
            System.out.println("RESPUESTA DEL CLIENTE ES :"+cadena);
              Socket socket= new Socket("127.0.0.1",puerto);
        } catch (IOException ex) {
            Logger.getLogger(ServerIntermedioHilo.class.getName()).log(Level.SEVERE, null, ex);
        }
        
        
        

    }

    @Override
    public String toString() {
        return "ServerIntermedioHilo{" + "miSocket=" + miSocket + '}';
    }

}
