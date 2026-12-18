package p02_UDP_broadcast;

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

public class C07_b_extremoB_Broadcast {

    public C07_b_extremoB_Broadcast()
            throws SocketException, IOException, UnknownHostException {
// servidor IP
        InetAddress servAddress = InetAddress.getByName("localhost");
// servidor puerto
        final int extremoB = 5556;

// recepción datagramaPacket , usado con receive()
        final int bufMax = 1000;
        byte[] buf = new byte[bufMax];
        DatagramPacket dp = new DatagramPacket(buf, buf.length);

// envio datagramaSocket 
        DatagramSocket sk = new DatagramSocket();

        while (true) {

            System.out.print("extremoB. Escribe texto: ");
// teclado mensaje
            BufferedReader stdin = new BufferedReader(new InputStreamReader(System.in));
            String outMessage = stdin.readLine();

// fin de lazo
            if (outMessage.equals("bye")) {
                System.out.println("extremoB. Fin de ejecucion.");
                break;
            }

// envio mensaje
            String outString = "extremoB dice: " + outMessage;
// envio buffer                    
            buf = outString.getBytes();

// envio DatagramPacket 
            DatagramPacket out = new DatagramPacket(buf, buf.length,
                    servAddress, extremoB);  // debería ser extremoA

// envio BROADCAST
            sk.setBroadcast(true);
            sk.send(out);

// entrada paquete
            sk.receive(dp);

// mensaje respuesta 
            String rcvd = "rcvd from " + dp.getAddress() + ", " + dp.getPort() + ": "
                    + new String(dp.getData(), 0, dp.getLength());

// eco
            System.out.println(rcvd);
        }
    }

    public static void main(String[] args) {

        try {
            new C07_b_extremoB_Broadcast();
        } catch (IOException ex) {
            Logger.getLogger(C07_b_extremoB_Broadcast.class.getName()).log(Level.SEVERE, null, ex);
        }
    }

}
