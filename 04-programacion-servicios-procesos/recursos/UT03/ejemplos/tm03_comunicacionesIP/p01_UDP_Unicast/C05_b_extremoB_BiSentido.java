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

public class C05_b_extremoB_BiSentido {

// si corren en distinta máquina tienen el mismo puerto
    static int extremoB = 5555;
    static int extremoA = 5556;

//    static String ipLocal= "127.0.0.1";
    static int long_Ar = 200;

    public C05_b_extremoB_BiSentido()
            throws SocketException, UnknownHostException, ClassNotFoundException, IOException {
        
        System.out.println("extremoB. Envio");
        DatagramPacket paquete;
// enviamos texto de teclado
// envio        
// socket cliente

        DatagramSocket skEnvio = new DatagramSocket(extremoB, InetAddress.getByName("localhost"));
// enviamos texto de teclado
        System.out.println("extremoB. Escribe texto para el extremoA: ");
        Scanner sc = new Scanner(System.in);
        String msj = sc.nextLine();
// de Serializable a array[]
        ByteArrayOutputStream bytes = new ByteArrayOutputStream();
        ObjectOutputStream os = new ObjectOutputStream(bytes);
        os.writeObject(msj);
        os.close();
        byte[] miAr = bytes.toByteArray();
// datagrama para enviar
        paquete = new DatagramPacket(
                miAr, // array de bytes
                miAr.length, // array de bytes, su longitud
                InetAddress.getByName("localhost"), // destinatario IP servidor
                extremoA); // destinatario puerto servidor
        // envio el datagrama
        System.out.println("ExtremoB. Texto enviado: " + msj);
        skEnvio.send(paquete);

// cierre conexión         
        skEnvio.close();

//---------------------------------------------------------------------------//
// recepción      
        System.out.println("extremoB. Espero a recibir.");

// paquete para recibir
// Socket recepción        
        DatagramSocket skRecepcion
                = new DatagramSocket(extremoB, InetAddress.getByName("localhost"));
// paquete para recibir
        byte[] array_dato = new byte[long_Ar];
        paquete = new DatagramPacket(array_dato, array_dato.length);

// recepción
        skRecepcion.receive(paquete);

// de byte array a String
        ByteArrayInputStream byteArray = new ByteArrayInputStream(array_dato);
        ObjectInputStream is = new ObjectInputStream(byteArray);
        String aux = is.readObject().toString();
        is.close();

        System.out.println("extremoB. Mensaje recibido: " + aux);

// Socket recepción cierre
        skRecepcion.close();

    }

    
    static public void main(String[] args)  {

        try {
            new C05_b_extremoB_BiSentido();
        } catch (UnknownHostException ex) {
            Logger.getLogger(C05_b_extremoB_BiSentido.class.getName()).log(Level.SEVERE, null, ex);
        } catch (ClassNotFoundException ex) {
            Logger.getLogger(C05_b_extremoB_BiSentido.class.getName()).log(Level.SEVERE, null, ex);
        } catch (IOException ex) {
            Logger.getLogger(C05_b_extremoB_BiSentido.class.getName()).log(Level.SEVERE, null, ex);
        }
    }

}
