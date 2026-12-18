package p04_TCP_sockets_clienteServidor_UAlicante;

import java.io.*;
import java.net.*;


// conexión TCP, saludo de 3 vías
// mikrotic : https://wiki.mikrotik.com/wiki/Manual:Connection_oriented_communication_(TCP/IP)
// afteracademy : https://afteracademy.com/blog/what-is-a-tcp-3-way-handshake-process

public class A_Cliente {

    static final String HOST = "localhost";
    static final int PUERTO = 5000;

    public A_Cliente() throws Exception {
	try (Socket skCliente = new Socket(HOST, PUERTO)) {
	    InputStream aux = skCliente.getInputStream();
	    DataInputStream flujo = new DataInputStream(aux);
	    String s = flujo.readUTF();
	    System.out.println(Thread.currentThread().getName()+" Cliente: "+ s);
	}
    }

    public static void main(String[] arg) {
	try {
	    A_Cliente a_Cliente = new A_Cliente();
	} catch (Exception e) {
	    System.out.println(e.getMessage());
	}
    }
}
