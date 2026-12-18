/*
 * To change this template, choose Tools | Templates
 * and open the template in the editor.
 */
package p01_UDP_Unicast;

import java.io.BufferedReader;
import java.io.IOException;
import java.io.InputStreamReader;
import java.net.DatagramPacket;
import java.net.DatagramSocket;
import java.net.SocketException;
import java.util.logging.Level;
import java.util.logging.Logger;

public class C99_ChatServer {

    public C99_ChatServer() throws SocketException, IOException {

// puerto escucha servidor
        final int servPort = 9999;
        final int bufMax = 1000;

// datagrama entrada
        byte[] buf = new byte[bufMax];
        DatagramPacket dgp = new DatagramPacket(buf, buf.length);

// socket datagramas
        DatagramSocket sk;
        sk = new DatagramSocket(servPort);

        System.out.println("Server started");
        while (true) {

// datagrama recibido
            sk.receive(dgp);

// mensaje recibido
            String rcvd = new String(dgp.getData(), 0, dgp.getLength()) + ", from address: "
                    + dgp.getAddress() + ", port: " + dgp.getPort();

// eco
            System.out.println(rcvd);

// Teclado. mensaje respuesta
            BufferedReader stdin = new BufferedReader(new InputStreamReader(System.in));
            String outMessage = stdin.readLine();

// llenado del buffer
            buf = ("Server say: " + outMessage).getBytes();

// paquete salida, datagrama recibido proporciona IP y PORT
            DatagramPacket out = new DatagramPacket(buf, buf.length, dgp.getAddress(), dgp.getPort());
            sk.send(out);
        }

    }

    public static void main(String[] args) {
        try {
            new C99_ChatServer();
        } catch (IOException ex) {
            Logger.getLogger(C99_ChatServer.class.getName()).log(Level.SEVERE, null, ex);
        }
    }
}
