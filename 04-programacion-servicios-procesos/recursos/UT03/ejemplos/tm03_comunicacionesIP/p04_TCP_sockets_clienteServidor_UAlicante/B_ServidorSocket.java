package p04_TCP_sockets_clienteServidor_UAlicante;

import java.io.*;
import java.net.*;

public class B_ServidorSocket {

    static final int PUERTO = 5000;

    public B_ServidorSocket() throws Exception {

	ServerSocket skServidor = new ServerSocket(PUERTO);
// serverSocket datos
	System.out.println("ServerSocket abierto:");
	System.out.println(
		"Local InetAddress\t" + skServidor.getInetAddress()
		+ "\t\tLocal port " + skServidor.getLocalPort()
		+ "\nLocal socket address\t"
		+ skServidor.getLocalSocketAddress());

	System.out.println("\nEscucho en puerto " + PUERTO);
	for (int numCli = 0; numCli < 3; numCli++) {
// cliente respuesta
// socket cliente creado cuando acepta petición
	    try ( Socket skCliente = skServidor.accept()) {
		// cliente respuesta
		System.out.println("\nCliente " + numCli);
		OutputStream aux = skCliente.getOutputStream();
		DataOutputStream flujo = new DataOutputStream(aux);
		flujo.writeUTF("Cliente " + numCli + " hola ");
		// socket cliente
		System.out.println("Socket cliente aceptado:");
		System.out.println(
			"Local InetAddress\t" + skCliente.getLocalAddress()
			+ "\tLocal port " + skCliente.getLocalPort()
			+ "\nRemote InetAddress\t" + skCliente.getInetAddress()
			+ "\tRemote port " + skCliente.getPort());
		System.out.println(
			"\nLocal socket address\t" + skCliente.getLocalSocketAddress()
			+ "\nRemote socket address\t" + skCliente.getRemoteSocketAddress()
			+ "");
// socket cerrado
	    }
	}
	System.out.println("\nDemasiados clientes por hoy");
    }

    public static void main(String[] arg) {
	try {
	    new B_ServidorSocket();
	} catch (Exception e) {
	    System.out.println(e.getMessage());
	}
    }
}
