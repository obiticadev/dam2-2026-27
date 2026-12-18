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

public class C01_c_extremoB_Double {

// si corren en distinta máquina tienen el mismo puerto
    static int extremoB = 5555;
    static int extremoA = 5556;

//    static String ipLocal= "127.0.0.1";
// longitud del byte array        
    static int long_Ar = 200;

    public C01_c_extremoB_Double()
	    throws SocketException, UnknownHostException, ClassNotFoundException, IOException {

	ObjectOutputStream oos = null;
//        try {
	System.out.println("ExtremoB envia mensaje Double.");

// enviamos este número real
	Double num = 525.0;

// de Double a byte[]
	ByteArrayOutputStream baos = new ByteArrayOutputStream();
	oos = new ObjectOutputStream(baos);
	oos.writeObject(num.toString());
	oos.close();
	byte[] dato_byteArray = baos.toByteArray();

// datagramPacket
	DatagramPacket datagramPacket = new DatagramPacket(
		dato_byteArray, // array de bytes
		dato_byteArray.length, // array de bytes, su longitud
		InetAddress.getByName("localhost"), // destinatario IP
		extremoA);                         // destinatario puerto

// datagramSocket        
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
	    new C01_c_extremoB_Double();
	} catch (UnknownHostException ex) {
	    Logger.getLogger(C01_c_extremoB_Double.class.getName()).log(Level.SEVERE, null, ex);
	} catch (ClassNotFoundException ex) {
	    Logger.getLogger(C01_c_extremoB_Double.class.getName()).log(Level.SEVERE, null, ex);
	} catch (IOException ex) {
	    Logger.getLogger(C01_c_extremoB_Double.class.getName()).log(Level.SEVERE, null, ex);
	}

    }
}
