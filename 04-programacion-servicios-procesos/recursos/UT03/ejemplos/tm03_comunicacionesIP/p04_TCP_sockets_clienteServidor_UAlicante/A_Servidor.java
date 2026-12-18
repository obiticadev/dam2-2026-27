package p04_TCP_sockets_clienteServidor_UAlicante;

import java.io.*;
import java.net.*;



public class A_Servidor {

    static final int PUERTO = 5000;

    public A_Servidor() throws Exception {

	ServerSocket skServidor = new ServerSocket(PUERTO);
	System.out.println(Thread.currentThread().getName()+" Servidor, escucho en puerto " + PUERTO);

	for (int numCli = 0; numCli < 3; numCli++) {
	    try ( Socket skCliente = skServidor.accept()) {	// BLOQUEANTE
		OutputStream aux = skCliente.getOutputStream();
		DataOutputStream flujo = new DataOutputStream(aux);
		String s = "Hola cliente " + numCli;
		flujo.writeUTF(s);
		System.out.println(Thread.currentThread().getName()+" Servidor. Cliente " + numCli + " servido ");
	    }
	}
	System.out.println(Thread.currentThread().getName()+" Servidor. FIN . Demasiados clientes por hoy");

    }

    public static void main(String[] arg) {

	try {
	    new A_Servidor();
	} catch (Exception e) {
	    System.out.println(e.getMessage());
	}
    }
}
