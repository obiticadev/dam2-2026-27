/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package p19_UDP_muticastCHAT_error_NOimpartir;

import java.io.IOException;
import java.net.InetAddress;
import java.net.MulticastSocket;
import javax.swing.JTextArea;

/**
 *
 * @author pfdam2psp
 */
public class Main {

    public static void main(String[] args) throws IOException {
        final String IPgrupo = "228.5.6.7";
        final int ptoServidor = 6789;
        // Unión a grupo multicast
        InetAddress group = InetAddress.getByName(IPgrupo);
        MulticastSocket s = new MulticastSocket(ptoServidor);
        s.joinGroup(group);

        System.out.println("Unido al grupo");

        
// error
        JTextArea c = null;

        Recepcion r = new Recepcion(group, s, c);
        r.start();
        System.out.println("Recepcion iniciada");

        Envio r2 = new Envio(group, s,c);
        r2.start();
        System.out.println("Envio iniciado");
        
        //Chat c =new Chat();
        
    }
}