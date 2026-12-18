package p01_UDP_Unicast;

import java.io.ByteArrayOutputStream;
import java.io.IOException;
import java.io.ObjectOutputStream;
import java.net.DatagramPacket;
import java.net.DatagramSocket;
import java.net.InetAddress;
import java.net.SocketException;
import java.net.UnknownHostException;
import java.util.Scanner;
import java.util.logging.Level;
import java.util.logging.Logger;

public class C02_b_IPdistinta_extremoB_StringTeclado {

//  Han de correr en distinta máquina tienen el mismo puerto
    static int extremoB = 5555;
    static int extremoA = 5555;

//    static String ipLocal= "127.0.0.1";
// longitud del byte array        
    static int long_Ar = 200;

    public C02_b_IPdistinta_extremoB_StringTeclado()
            throws SocketException, UnknownHostException, ClassNotFoundException, IOException {

        ObjectOutputStream oos = null;

        System.out.println("ExtremoB.");

// IP de destino            
        System.out.println("Escribe IP de extremoA: ");
        Scanner sc = new Scanner(System.in);
        String IPdestino = sc.nextLine();
        System.out.println("IP extremoA escrita : " + IPdestino);

// enviamos texto de teclado
        System.out.println("Escribe texto para el extremoA: ");
//            Scanner sc = new Scanner(System.in);
        String num = sc.nextLine();

// de String a byte[]
        ByteArrayOutputStream baos = new ByteArrayOutputStream();
        oos = new ObjectOutputStream(baos);
        oos.writeObject(num.toString());
        oos.close();
        byte[] dato_byteArray = baos.toByteArray();

// datagramPacket
        DatagramPacket datagramPacket = new DatagramPacket(
                dato_byteArray, // array de bytes
                dato_byteArray.length, // array de bytes, su longitud
                InetAddress.getByName(IPdestino), // destinatario IP
                extremoA);                         // destinatario puerto

// datagramSocket        
        DatagramSocket datagramSocket;
        datagramSocket = new DatagramSocket(extremoB, InetAddress.getByName("localhost"));

// envio el datagrama
        System.out.println("Texto enviado: " + num);
        datagramSocket.send(datagramPacket);

// cierre conexión            
        datagramSocket.close();

    }

    static public void main(String[] args) {

        try {
            new C02_b_IPdistinta_extremoB_StringTeclado();
        } catch (UnknownHostException ex) {
            Logger.getLogger(C02_b_IPdistinta_extremoB_StringTeclado.class.getName()).log(Level.SEVERE, null, ex);
        } catch (ClassNotFoundException ex) {
            Logger.getLogger(C02_b_IPdistinta_extremoB_StringTeclado.class.getName()).log(Level.SEVERE, null, ex);
        } catch (IOException ex) {
            Logger.getLogger(C02_b_IPdistinta_extremoB_StringTeclado.class.getName()).log(Level.SEVERE, null, ex);
        }
    }

}
