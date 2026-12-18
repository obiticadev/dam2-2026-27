package p02_UDP_broadcast;

import java.io.BufferedReader;
import java.io.IOException;
import java.io.InputStreamReader;
import java.net.DatagramPacket;
import java.net.DatagramSocket;
import java.net.SocketException;
import java.util.logging.Level;
import java.util.logging.Logger;

public class C07_a_extremoA_Broadcast {
// extensión broadcast  -- hasta el gateway de la red local
// dirección de broadcast  -- 255.255.255.255 --10.1.255.255
// VLAN .-  división red local en áreas más pequeñas. configuración de switches
// es el área de difusión de un broadcast , menor que la red local
    public C07_a_extremoA_Broadcast()
            throws SocketException, IOException {

// puerto escucha servidor
        final int extremoA = 5556;
        
// buffer tamaño        
        final int bufMax = 1000;

// recepción datagramPacket 
        byte[] buf = new byte[bufMax];
        DatagramPacket dgp = new DatagramPacket(buf, buf.length);

// recepción datagramSocket 
        DatagramSocket sk;
        sk = new DatagramSocket(extremoA);

        System.out.println("extremoA");
        while (true) {

// recepción BROADCAST
            sk.setBroadcast(true);
            sk.receive(dgp);

// mensaje recibido
            String rcvdString = new String(dgp.getData(), 0, dgp.getLength());

// eco
            System.out.println(rcvdString
                    + ", from address: " + dgp.getAddress()
                    + ", port: " + dgp.getPort());

// Teclado. mensaje respuesta
            System.out.println("extremoA. mensaje para extremoB. ");
            BufferedReader stdin = new BufferedReader(new InputStreamReader(System.in));
            String outMessage = stdin.readLine();

// mensaje transformado a buffer byte[]
            buf = ("extremoA dice: " + outMessage).getBytes();

// envio datagramPacket
// datagramPacket recibido proporciona IP y PORT destino UNICAST
            DatagramPacket out = new DatagramPacket(buf, buf.length,
                    dgp.getAddress(), dgp.getPort());
            sk.send(out);

        }
    }

    public static void main(String[] args) {

        try {
            new C07_a_extremoA_Broadcast();
        } catch (IOException ex) {
            Logger.getLogger(C07_a_extremoA_Broadcast.class.getName()).log(Level.SEVERE, null, ex);
        }
    }

}
