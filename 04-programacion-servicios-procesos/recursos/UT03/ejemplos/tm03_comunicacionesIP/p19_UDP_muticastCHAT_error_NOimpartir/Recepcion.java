/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package p19_UDP_muticastCHAT_error_NOimpartir;

import java.net.DatagramPacket;
import java.net.InetAddress;
import java.net.MulticastSocket;

/**
 *
 * @author pfdam2psp
 */
public class Recepcion extends Thread {

    InetAddress group;
    MulticastSocket s;
    javax.swing.JTextArea area;

    public Recepcion(InetAddress group, MulticastSocket s, javax.swing.JTextArea area) {
        this.group = group;
        this.s = s;
        this.area = area;
    }

    @Override
    public void run() {

        while (true) {
            // espero respuesta
            try {
                byte[] buf = new byte[1000];
                DatagramPacket recv = new DatagramPacket(buf, buf.length);
                s.receive(recv);

                String aux = new String(recv.getData(), 0, recv.getLength());
                
/*                ByteArrayInputStream byteArray = new ByteArrayInputStream(buf);
                ObjectInputStream is = new ObjectInputStream(byteArray);
                String aux = is.readObject().toString();*/
                System.out.println("Cliente multicast. Mensaje recibido: " + aux);
            } catch (Exception e) {
                e.printStackTrace();
            }

        }

    }

}