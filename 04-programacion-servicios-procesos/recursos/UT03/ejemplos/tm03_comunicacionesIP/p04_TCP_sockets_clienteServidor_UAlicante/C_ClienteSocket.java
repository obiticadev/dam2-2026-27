package p04_TCP_sockets_clienteServidor_UAlicante;

import java.io.*;
import java.net.*;

public class C_ClienteSocket {

//    static final String HOST = "localhost";
    static final String HOST = "10.1.0.131";
    static final int PUERTO = 5000;

    public C_ClienteSocket() throws Exception {

// Socket  establece conexión con servidor
        Socket skCliente = new Socket(HOST, PUERTO);

// espera respuesta servidor            
        InputStream aux = skCliente.getInputStream();
        DataInputStream flujo = new DataInputStream(aux);
        System.out.println(flujo.readUTF());

// socket datos
        System.out.println(
                "Local InetAddress\t\t" + skCliente.getLocalAddress()
                + "\tlocal port " + skCliente.getLocalPort()
                + "\nRemote InetAddress\t" + skCliente.getInetAddress().toString()
                + "\tremote port " + skCliente.getPort());
        System.out.println(
                "\nLocal socket address\t" + skCliente.getLocalSocketAddress()
                + "\nRemote socket address\t" + skCliente.getRemoteSocketAddress());

        skCliente.close();
    }

    public static void main(String[] arg) {
        try {
            new C_ClienteSocket();
        } catch (Exception e) {
            System.out.println(e.getMessage());
        }
    }
}
