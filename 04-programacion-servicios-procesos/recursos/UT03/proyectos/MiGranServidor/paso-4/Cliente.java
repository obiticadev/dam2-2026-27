/*
 * Click nbfs://nbhost/SystemFileSystem/Templates/Licenses/license-default.txt to change this license
 * Click nbfs://nbhost/SystemFileSystem/Templates/Classes/Main.java to edit this template
 */
package migranservidor;

import java.io.DataInputStream;
import java.io.DataOutputStream;
import java.io.IOException;
import java.net.Socket;
import java.util.Scanner;
import java.util.logging.Level;
import java.util.logging.Logger;

/**
 *
 * @author alumnot
 */
public class Cliente {

    static int puerto = 3000;
    static String direccion = "127.0.0.1";

    /**
     * @param args the command line arguments
     */
    public static void main(String[] args) {
        DataInputStream dis = null;
        DataOutputStream dos = null;
        try {
            // TODO code application logic here
            puerto += (int) (Math.random() * 4 + 1);
            Socket socket = new Socket(direccion, puerto);

            dis = new DataInputStream(socket.getInputStream());
            dos = new DataOutputStream(socket.getOutputStream());

            String mensaje = dis.readUTF();
            System.out.println(mensaje);
            Scanner scann = new Scanner(System.in);
            String cadena = scann.nextLine();
            String cadena2 = scann.nextLine();
            dos.writeUTF(cadena);
            dos.writeUTF(cadena2);
            mensaje = dis.readUTF();
            System.out.println("Mensaje recibido del servidor: "+mensaje  );
            
            

        } catch (IOException ex) {
            Logger.getLogger(Cliente.class.getName()).log(Level.SEVERE, null, ex);
        }

    }

}
