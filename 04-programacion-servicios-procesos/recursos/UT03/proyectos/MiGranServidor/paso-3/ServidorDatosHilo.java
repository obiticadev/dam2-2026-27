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
public class ServidorDatosHilo extends Thread{
    
    private int puerto;
    private Socket socket;
    public ServidorDatosHilo(int puerto) {
        this.puerto = puerto;
    }

    public ServidorDatosHilo( Socket socket) {
        this.socket = socket;
    }

    
    
    public int getPuerto() {
        return puerto;
    }

    public void setPuerto(int puerto) {
        this.puerto = puerto;
    }
    
    
    
    
    
    
    @Override
    public void run(){
      
        BaseDatos.añadirCliente(socket.toString());
        
   
        
       }

    @Override
    public String toString() {
        return "ServidorDatosHilo{" + "puerto=" + puerto + '}';
    }
    
    
    
    
}
