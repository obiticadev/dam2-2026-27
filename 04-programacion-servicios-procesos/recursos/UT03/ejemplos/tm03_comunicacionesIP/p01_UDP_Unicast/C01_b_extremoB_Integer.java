package p01_UDP_Unicast;

import java.io.ByteArrayOutputStream;
import java.io.IOException;
import java.io.ObjectOutputStream;
import java.net.DatagramPacket;
import java.net.DatagramSocket;
import java.net.InetAddress;
import java.net.SocketException;
import java.net.UnknownHostException;
import java.util.logging.Level;
import java.util.logging.Logger;

public class C01_b_extremoB_Integer {
// extremoB envía mensaje Integer
// si corren en distinta máquina tienen el mismo puerto
    static int extremoB = 5555;
    static int extremoA = 5556;

//    static String ipLocal= "127.0.0.1";
// longitud del byte array        
    static int long_Ar = 200;

    public C01_b_extremoB_Integer()
            throws SocketException, UnknownHostException, ClassNotFoundException, IOException {

        ObjectOutputStream oos = null;

        System.out.println("ExtremoB envia mensaje Integer.");

// enviamos este número entero
        Integer num = 2225;

        
// de Integer a byte[]
        ByteArrayOutputStream baos = new ByteArrayOutputStream();
        oos = new ObjectOutputStream(baos);
        oos.writeObject(num.toString());
        oos.close();
        byte[] dato_byteArray = baos.toByteArray();

// datagramPacket
        DatagramPacket datagramPacket = new DatagramPacket(
                dato_byteArray,	    // array de bytes
                dato_byteArray.length,	    // array de bytes, su longitud
                InetAddress.getByName("localhost"),	    // destinatario IP
                extremoA);				  // destinatario puerto

// datagramSocket        para enviar no hace falta el puerto extremoB
        DatagramSocket datagramSocket;
        datagramSocket = new DatagramSocket(extremoB, InetAddress.getByName("localhost"));

// envio el datagrama
        System.out.println("Número enviado: " + num);
        datagramSocket.send(datagramPacket);

// cierre conexión            
        datagramSocket.close();
    }

    public static void main(String[] arg) {

        try {
            new C01_b_extremoB_Integer();
        } catch (UnknownHostException ex) {
            Logger.getLogger(C01_b_extremoB_Integer.class.getName()).log(Level.SEVERE, null, ex);
        } catch (ClassNotFoundException ex) {
            Logger.getLogger(C01_b_extremoB_Integer.class.getName()).log(Level.SEVERE, null, ex);
        } catch (IOException ex) {
            Logger.getLogger(C01_b_extremoB_Integer.class.getName()).log(Level.SEVERE, null, ex);
        }

    }

}
