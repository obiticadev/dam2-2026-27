package p01_UDP_Unicast;

import java.io.ByteArrayInputStream;
import java.io.ByteArrayOutputStream;
import java.io.IOException;
import java.io.ObjectInputStream;
import java.io.ObjectOutputStream;
import java.net.DatagramPacket;
import java.net.DatagramSocket;
import java.net.InetAddress;
import java.net.SocketException;
import java.net.UnknownHostException;
import java.util.Scanner;
import java.util.logging.Level;
import java.util.logging.Logger;

public class C05_a_extremoA_BiSentido {
// si corren en distinta máquina tienen el mismo puerto
// corren en misma máquina, tienen distinto puerto
    static int extremoB = 5555;
    static int extremoA = 5556;

//    static String ipLocal= "127.0.0.1";
    static int long_Ar = 200;

    public C05_a_extremoA_BiSentido()
            throws SocketException, UnknownHostException, ClassNotFoundException, IOException {

        DatagramPacket paquete;

// Socket recepción apertura        
        DatagramSocket skRecepcion
                = new DatagramSocket(extremoA, InetAddress.getByName("localhost"));

// paquete para recibir
        byte[] array_dato = new byte[long_Ar];
        paquete = new DatagramPacket(array_dato, array_dato.length);
 
// recepción
        System.out.println("extremoA. Espero a recibir.");
        skRecepcion.receive(paquete);

// de byte array a String
        ByteArrayInputStream byteArray = new ByteArrayInputStream(array_dato);
        ObjectInputStream is = new ObjectInputStream(byteArray);
        String aux = is.readObject().toString();
        is.close();
        System.out.println("extremoA. Mensaje recibido: " + aux);

// Socket recepción cierre
        skRecepcion.close();

// ----------------------------------------------------------------------//      
// envio    
        System.out.println("extremoA. Envío de teclado.");

// texto de teclado
// socket envio        
        DatagramSocket skEnvio
                = new DatagramSocket(extremoA, InetAddress.getByName("localhost"));

// texto de teclado
        System.out.println("extremoA. Escribe texto a enviar: ");
        Scanner sc = new Scanner(System.in);
        String msj = sc.nextLine();

// de String a byte array
        ByteArrayOutputStream bytes = new ByteArrayOutputStream();
        ObjectOutputStream os = new ObjectOutputStream(bytes);
        os.writeObject(msj);
        os.close();
        byte[] miAr = bytes.toByteArray();

// datagrama envio creación
        paquete = new DatagramPacket(
                miAr, // array de bytes
                miAr.length, // array de bytes, su longitud
                InetAddress.getByName("localhost"), // destinatario IP cliente
                extremoB);                         // destinatario puerto cliente

// datagrama envio
        System.out.println("extremoA. Texto enviado: " + msj);
        skEnvio.send(paquete);

// socket envio cierre
        skEnvio.close();

    }

    static public void main(String[] args) {

        try {
            new C05_a_extremoA_BiSentido();
        } catch (UnknownHostException ex) {
            Logger.getLogger(C05_a_extremoA_BiSentido.class.getName()).log(Level.SEVERE, null, ex);
        } catch (ClassNotFoundException ex) {
            Logger.getLogger(C05_a_extremoA_BiSentido.class.getName()).log(Level.SEVERE, null, ex);
        } catch (IOException ex) {
            Logger.getLogger(C05_a_extremoA_BiSentido.class.getName()).log(Level.SEVERE, null, ex);
        }

    }
}
