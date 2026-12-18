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
import java.net.InetAddress;
import java.net.SocketException;
import java.net.UnknownHostException;
import java.util.logging.Level;
import java.util.logging.Logger;

public class C99_ChatClient {

    public C99_ChatClient() throws UnknownHostException, SocketException, IOException {

// mi equipo
        InetAddress servAddress = InetAddress.getByName("localhost");
        final int servPort = 9999;
        final int bufMax = 1000;

// socket datagramas
        DatagramSocket sk = new DatagramSocket();

// datagrama entrada
        byte[] buf = new byte[bufMax];
        DatagramPacket dp = new DatagramPacket(buf, buf.length);

        System.out.print("Cliente. Dame texto: ");

        while (true) {
// leo del teclado
            BufferedReader stdin = new BufferedReader(new InputStreamReader(System.in));
            String outMessage = stdin.readLine();

// fin de lazo si procede
            if (outMessage.equals("bye")) {
                System.out.println("Cliente. Fin de ejecución.");
                break;
            }

// mensaje
            String outString = "Client say: " + outMessage;
            buf = outString.getBytes();

// El paquete
            DatagramPacket out = new DatagramPacket(buf, buf.length, servAddress, servPort);
            // salida paquete
            sk.send(out);

// entrada paquete
            sk.receive(dp);

// mensaje respuesta obtenido del paquete
            String rcvd = "rcvd from " + dp.getAddress() + ", " + dp.getPort() + ": "
                    + new String(dp.getData(), 0, dp.getLength());

            // eco
            System.out.println(rcvd);
        }

    }

    public static void main(String[] args) {
        try {
            new C99_ChatClient();
        } catch (SocketException ex) {
            Logger.getLogger(C99_ChatClient.class.getName()).log(Level.SEVERE, null, ex);
        } catch (IOException ex) {
            Logger.getLogger(C99_ChatClient.class.getName()).log(Level.SEVERE, null, ex);
        }
    }
}
