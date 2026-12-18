package p03_UDP_multicast;

import java.io.*;
import java.net.*;
import java.util.logging.Level;
import java.util.logging.Logger;

public class C06_b_extremoB_multicast {

    
    
    public C06_b_extremoB_multicast()
            throws IOException, ClassNotFoundException {

// IP multicast según estándard
        final String IPgrupo = "228.5.6.7";

// ptoExtremoB igual a ptoExtremo si cliente y servidor corren en máquinas distintas
// puerto extremo     
        int ptoExtremoA = 6789;
//  puerto escucha    
        final int ptoExtremoB = 6790;

// byteArray tamaño
        int byteArraySize = 1000;

        // Unión a grupo multicast
        InetAddress group = InetAddress.getByName(IPgrupo);
        MulticastSocket skt = new MulticastSocket(ptoExtremoB);

        skt.joinGroup(group);

        System.out.print("extremoB multicast. Envio mensaje: ");

// envío saludo
        String msj = "extremoB : Hola, extremo multicast.";
        System.out.println(msj);
        DatagramPacket hi = new DatagramPacket(msj.getBytes(), msj.length(), group, ptoExtremoA);

        skt.send(hi);

        System.out.println("extremoB. Espero respuesta: ");

// datagramPacket
        byte[] buf = new byte[byteArraySize];
        DatagramPacket recv = new DatagramPacket(buf, buf.length);

// espero respuesta
        skt.receive(recv);

// puerto otro extremo recibido en paquete
        ptoExtremoA = recv.getPort();

// mensaje  recibido de otro extremo    
        String msjExtremo = new String(recv.getData(), 0, recv.getLength());

// eco    
        System.out.println("extremoB. Respuesta recibida: " + msjExtremo);

        // Abandono el grupo
        skt.leaveGroup(group);
        skt.close();

    }

    public static void main(String[] args) {
        try {
            new C06_b_extremoB_multicast();
        } catch (IOException ex) {
            Logger.getLogger(C06_b_extremoB_multicast.class.getName()).log(Level.SEVERE, null, ex);
        } catch (ClassNotFoundException ex) {
            Logger.getLogger(C06_b_extremoB_multicast.class.getName()).log(Level.SEVERE, null, ex);
        }
    }
}
