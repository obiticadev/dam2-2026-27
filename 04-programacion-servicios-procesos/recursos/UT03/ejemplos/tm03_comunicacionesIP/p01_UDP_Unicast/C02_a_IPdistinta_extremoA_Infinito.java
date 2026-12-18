package p01_UDP_Unicast;

import java.io.ByteArrayInputStream;
import java.io.IOException;
import java.io.ObjectInputStream;
import java.net.DatagramPacket;
import java.net.DatagramSocket;
import java.net.InetAddress;
import java.net.SocketException;
import java.net.UnknownHostException;
import java.util.logging.Level;
import java.util.logging.Logger;

public class C02_a_IPdistinta_extremoA_Infinito {

//  Han de correr en distinta máquina tienen el mismo puerto
    static int extremoB = 5555;
    static int extremoA = 5555;

//    static String ipLocal= "127.0.0.1";
// longitud del byte array    
    static int long_Ar = 200;

    public C02_a_IPdistinta_extremoA_Infinito()
	    throws SocketException, UnknownHostException, ClassNotFoundException, IOException {

// byte array creación   
	byte[] dato_byteArray;
	dato_byteArray = new byte[long_Ar];

// datagramPacket creación
	DatagramPacket datagramPacket;
	datagramPacket = new DatagramPacket(dato_byteArray,
		dato_byteArray.length);

// Socket apertura      
	DatagramSocket datagramSocket
		= new DatagramSocket(extremoA,
			InetAddress.getByName("localhost"));

	for (int i = 1; true; i++) {
// recepción espera
	    System.out.println("extremoA recibo datos.");
	    datagramSocket.receive(datagramPacket);

// de byteArray a String
	    ByteArrayInputStream bais;
	    bais = new ByteArrayInputStream(dato_byteArray);
	    ObjectInputStream ois;
	    ois = new ObjectInputStream(bais);
	    String dato;
	    dato = ois.readObject().toString();
	    ois.close();
// eco

	    System.out.println("Recibido " + i + "  "
		    + datagramPacket.getAddress() + " " + dato);
	}

// Socket cierre
//            datagramSocket.close();
    }

    static public void main(String[] args) {

	try {
	    new C02_a_IPdistinta_extremoA_Infinito();
	} catch (UnknownHostException ex) {
	    Logger.getLogger(C02_a_IPdistinta_extremoA_Infinito.class.getName()).log(Level.SEVERE, null, ex);
	} catch (ClassNotFoundException ex) {
	    Logger.getLogger(C02_a_IPdistinta_extremoA_Infinito.class.getName()).log(Level.SEVERE, null, ex);
	} catch (IOException ex) {
	    Logger.getLogger(C02_a_IPdistinta_extremoA_Infinito.class.getName()).log(Level.SEVERE, null, ex);
	}

    }
}
