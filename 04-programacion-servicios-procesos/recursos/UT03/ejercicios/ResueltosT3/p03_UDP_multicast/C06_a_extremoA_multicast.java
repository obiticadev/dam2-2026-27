package p03_UDP_multicast;

import java.io.IOException;

import java.net.DatagramPacket;
import java.net.InetAddress;
import java.net.MulticastSocket;
import java.util.logging.Level;
import java.util.logging.Logger;

public class C06_a_extremoA_multicast {

    public C06_a_extremoA_multicast()
            throws IOException, ClassNotFoundException {

// IP multicast según estandard
        final String ipGrupo = "228.5.6.7";

//  ptoExtremoB igual a ptoEscuchaA si extremos  corren en máquinas distintas
//  puerto escucha    
        final int ptoEscuchaA = 6789;
// puerto extremoB    
        int ptoExtremoB;

// byteArray tamaño
        int byteArraySize = 1000;

// socket multicast
        MulticastSocket skt = new MulticastSocket(ptoEscuchaA);
        InetAddress IPgrupo = InetAddress.getByName(ipGrupo);

// Unión a grupo multicast
        skt.joinGroup(IPgrupo);


// datagramPacket
        byte[] buf = new byte[byteArraySize];
        DatagramPacket recv = new DatagramPacket(buf, buf.length);

        System.out.println("extremoA multicast. Espero mensaje.");
        skt.receive(recv);


// mensaje recibido de otro extremo    
        String msjOtroExtremo = new String(recv.getData(), 0, recv.getLength());

// eco    
        System.out.println("extremoA multicast. Mensaje recibido: " + msjOtroExtremo);

// envío saludo
        String msj = " extremoA multicast. Adios";
// puerto otro extremo recibido en paquete
        ptoExtremoB = recv.getPort();
        DatagramPacket hi = new DatagramPacket(msj.getBytes(), msj.length(), IPgrupo, ptoExtremoB);

        skt.send(hi);

// Abandono el grupo
        skt.leaveGroup(IPgrupo);
        skt.close();

    }

    
    
    public static void main(String[] args) {
        try {
            new C06_a_extremoA_multicast();
        } catch (IOException ex) {
            Logger.getLogger(C06_a_extremoA_multicast.class.getName()).log(Level.SEVERE, null, ex);
        } catch (ClassNotFoundException ex) {
            Logger.getLogger(C06_a_extremoA_multicast.class.getName()).log(Level.SEVERE, null, ex);
        }
    }
}
