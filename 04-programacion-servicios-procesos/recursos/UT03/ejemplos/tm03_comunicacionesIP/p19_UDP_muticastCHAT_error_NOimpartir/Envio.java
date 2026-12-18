/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package p19_UDP_muticastCHAT_error_NOimpartir;

import java.net.DatagramPacket;
import java.net.InetAddress;
import java.net.MulticastSocket;
import javax.swing.JTextArea;

public class Envio extends Thread {

    InetAddress group;
    MulticastSocket s;
Chat c;
    public Envio(InetAddress group, MulticastSocket s, Chat c) {
        this.group = group;
     this.c=c;
        this.s = s;
    }

    Envio(InetAddress group, MulticastSocket s, JTextArea c) {
        throw new UnsupportedOperationException("Not supported yet."); //To change body of generated methods, choose Tools | Templates.
    }

    @Override
    public void run() {
        while (true) {
            try {
                // Teclado. mensaje respuesta
              
                String outMessage = "error";
                DatagramPacket hi = new DatagramPacket(outMessage.getBytes(), outMessage.length(), group, 6789);
                s.send(hi);
                System.out.println("Mensaje enviado"+outMessage);
            } catch (Exception e) {
                 e.printStackTrace();
            }
        }
    }
}