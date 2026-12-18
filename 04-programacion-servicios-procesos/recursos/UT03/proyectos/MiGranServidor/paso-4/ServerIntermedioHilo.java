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
import java.util.regex.Matcher;
import java.util.regex.Pattern;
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
        puerto = 4000;
        System.out.println(miSocket.toString());
        puerto += (int) (Math.random() * 4 + 1);
        try {
            DataInputStream dis = new DataInputStream(miSocket.getInputStream());
            DataOutputStream dos = new DataOutputStream(miSocket.getOutputStream());
            dos.writeUTF("DIME DNI Y CORREO POR FAVOR");
            String dni = dis.readUTF();
            String correo = dis.readUTF();
            System.out.println("RESPUESTA DEL CLIENTE ES :" + dni + " " + correo);
            String respuesta = "";
            if (esFormatoDni(dni) && esFormatoCorreo(correo)) {
                Socket socket = new Socket("127.0.0.1", puerto);
                DataOutputStream DataOuS = new DataOutputStream(socket.getOutputStream());
                DataOuS.writeUTF(dni);
                DataOuS.writeUTF(correo);
                DataInputStream DataInS = new DataInputStream(socket.getInputStream());
                respuesta = DataInS.readUTF();
            } else {
                respuesta = "error de patron";
            }
            dos.writeUTF(respuesta);
        } catch (IOException ex) {
            Logger.getLogger(ServerIntermedioHilo.class.getName()).log(Level.SEVERE, null, ex);
        }

    }

    @Override
    public String toString() {
        return "ServerIntermedioHilo{" + "miSocket=" + miSocket + '}';
    }

    private boolean esFormatoDni(String dni) {
        Pattern pattern = Pattern.compile("[0-9]{8}[A-Za-z]");
        Matcher matcher = pattern.matcher(dni);
        boolean matchFound = matcher.find();
        return matchFound;
    }

    private boolean esFormatoCorreo(String correo) {
        Pattern pattern = Pattern.compile("[A-Za-z0-9]+@[A-Za-z0-9.]+");
        Matcher matcher = pattern.matcher(correo);
        boolean matchFound = matcher.find();
        return matchFound;
    }

}
