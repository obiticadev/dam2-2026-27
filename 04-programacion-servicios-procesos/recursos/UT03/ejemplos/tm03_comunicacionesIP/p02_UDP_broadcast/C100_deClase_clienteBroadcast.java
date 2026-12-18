/*
 * To change this license header, choose License Headers inPkg Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package p02_UDP_broadcast;

import java.io.IOException;
import java.net.DatagramPacket;
import java.net.DatagramSocket;
import java.net.InetAddress;
import java.net.SocketException;
import java.net.UnknownHostException;
import java.util.Scanner;
import java.util.logging.Level;
import java.util.logging.Logger;

public class C100_deClase_clienteBroadcast {

    public C100_deClase_clienteBroadcast()
            throws UnknownHostException, SocketException, IOException {

//Buffer
        final int bufMax = 1000;
        byte[] buf = new byte[bufMax];
        final int servPort = 4444;
        InetAddress servAddress = InetAddress.getByName("10.1.255.255");

//BroadCast
        DatagramSocket sk = new DatagramSocket();
        sk.setBroadcast(true);

//Paquete de entrada
        DatagramPacket inPkg = new DatagramPacket(buf, buf.length);

//Paquete de salida
        System.out.print("Enviar: ");
        Scanner sc = new Scanner(System.in);
        buf = sc.nextLine().getBytes();
        DatagramPacket out = new DatagramPacket(buf, buf.length, servAddress, servPort);

//Envio broadcast
        sk.send(out);

        System.out.println("Esperando respuesta");
// Recibo broadcasts
// Respuesta del loopback, descartada
        sk.receive(inPkg);
// Respuesta primera loopback NO        
        sk.receive(inPkg);

// par de diálogo        
        InetAddress parDialogo = inPkg.getAddress();
        System.out.print("Recibido: " + new String(inPkg.getData(), inPkg.getOffset(), inPkg.getLength()));

//mensaje unicast
        buf = sc.nextLine().getBytes();
        out = new DatagramPacket(
                buf, // array de bytes
                buf.length, // array de bytes, su longitud
                inPkg.getAddress(), // destinatario IP. Servidor
                inPkg.getPort());     // destinatario puerto
        sk.send(out);

        //respuesta unicast
        inPkg = new DatagramPacket(buf, buf.length);

//filtro paquetes enviados como respuesta al broadcast
//no son del par de diálogo.        
        do {
            sk.receive(inPkg);
        } while (!inPkg.getAddress().equals(parDialogo));

        System.out.print("Recibido: " + new String(inPkg.getData(), inPkg.getOffset(), inPkg.getLength()));

        sk.close();

    }

    public static void main(String[] args) {
        try {
            new C100_deClase_clienteBroadcast();

        } catch (SocketException ex) {
            Logger.getLogger(C100_deClase_clienteBroadcast.class.getName()).log(Level.SEVERE, null, ex);
        } catch (IOException ex) {
            Logger.getLogger(C100_deClase_clienteBroadcast.class.getName()).log(Level.SEVERE, null, ex);
        }
    }

}
