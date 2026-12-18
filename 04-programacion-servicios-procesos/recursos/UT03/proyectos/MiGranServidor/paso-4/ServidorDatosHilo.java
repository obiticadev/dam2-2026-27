/*
 * Click nbfs://nbhost/SystemFileSystem/Templates/Licenses/license-default.txt to change this license
 * Click nbfs://nbhost/SystemFileSystem/Templates/Classes/Class.java to edit this template
 */
package migranservidor;

import java.io.DataInputStream;
import java.io.DataOutputStream;
import java.io.IOException;
import java.net.ServerSocket;
import java.net.Socket;
import java.util.logging.Level;
import java.util.logging.Logger;
import static migranservidor.Cliente.direccion;
import static migranservidor.Cliente.puerto;

/**
 *
 * @author alumnot
 */
public class ServidorDatosHilo extends Thread {

    private int puerto;
    private Socket socket;

    public ServidorDatosHilo(int puerto) {
        this.puerto = puerto;
    }

    public ServidorDatosHilo(Socket socket) {
        this.socket = socket;
    }

    public int getPuerto() {
        return puerto;
    }

    public void setPuerto(int puerto) {
        this.puerto = puerto;
    }

    @Override
    public void run() {
        try {
            DataInputStream dataInS = new DataInputStream(socket.getInputStream());
            String dniRecibido = dataInS.readUTF();
            String correoRecibido = dataInS.readUTF();
            Corredor corredor = new Corredor(dniRecibido, correoRecibido);
            boolean esMetido = BaseDatos.añadirCorredor(corredor);
            String respuesta;
            if (esMetido) {
                respuesta = "se ha agregado correctamente";
            } else {
                respuesta = "no se ha agregado correctamente";
            }
            DataOutputStream DataOutS = new DataOutputStream(socket.getOutputStream());
            DataOutS.writeUTF(respuesta);

        } catch (IOException ex) {
            Logger.getLogger(ServidorDatosHilo.class.getName()).log(Level.SEVERE, null, ex);
        }

    }

    @Override
    public String toString() {
        return "ServidorDatosHilo{" + "puerto=" + puerto + '}';
    }

}
