/*
 * To change this template, choose Tools | Templates
 * and open the template in the editor.
 */


package p21_redes_NOimpartir;

import java.net.InetAddress;
import java.net.UnknownHostException;

public class C101_dirIP {

    /**
     * @param args the command line arguments
     */
public static void main(String[] args) {
        // TODO code application logic here
    try {
        // dado el nombre del host, obtenemos la dirección IP
        System.out.println( "-> Dirección IP de un nombre de host" );
        InetAddress v0 = InetAddress.getByName( "www.terra.es" );
        System.out.print(v0 +"    ");
        System.out.print(v0.getHostAddress() +"    ");
        System.out.print(v0.getHostName()+"    ");
        System.out.println(v0.getCanonicalHostName());

        // dada la dirección IP, obtenemos el nombre
        System.out.println("-> Nombre de host de una dirección IP");
        byte[] dirIP={8,8,8,8};
        InetAddress v1= InetAddress.getByAddress(dirIP);
        System.out.print(v1 + "    ");
        System.out.print(v1.getHostAddress() + "    ");
        System.out.print(v1.getHostName()+"    ");
        System.out.println(v1.getCanonicalHostName());
        
        
        // Experimento
        System.out.println( "-> experimento. No lo entiendo muy bien" );
        System.out.println(v0.toString());
        int temp = v0.toString().indexOf( '/' );
        System.out.println("posición de / es: "+temp);
        String subNombre= v0.toString().substring(temp+1);
        System.out.println("subNombre: "+ subNombre);
        
        InetAddress v22 = InetAddress.getByName(subNombre);
        System.out.print( v22 +"  " );
        System.out.print(v22.getHostAddress()+"  ");
        System.out.print(v22.getHostName()+"  ");
        System.out.println(v22.getCanonicalHostName());
        
        
        // IP localHost 
        System.out.println("local host");
        InetAddress v5= InetAddress.getLocalHost();
        System.out.print(v5+"  ");
        System.out.print(v5.getHostAddress()+"   ");
        System.out.print(v5.getHostName()+ "   ");
        System.out.println(v5.getCanonicalHostName());
        
        
        // el experimento que no entiendo muy bien
        temp = v5.toString().indexOf( '/' );
        InetAddress v6 = InetAddress.getByName( v5.toString().substring(temp+1));
        System.out.print(v6+"   " );
        System.out.print(v6.getHostAddress());
        System.out.println(v6.getHostName()+"   ");
        System.out.println(v6.getCanonicalHostName());
        
        // dado el nombre del host, obtenemos la dirección IP
        System.out.println( "-> Dirección IP de un nombre de host" );
        InetAddress v7 = InetAddress.getByName( "www.google.es" );
        System.out.print(v7 +"    ");
        System.out.print(v7.getHostAddress() +"    ");
        System.out.print(v7.getHostName()+"    ");
        System.out.println(v7.getCanonicalHostName());

        // dado el nombre del host, obtenemos la dirección IP
        System.out.println( "-> Dirección IP de un nombre de host" );
        InetAddress v8 = InetAddress.getByName( "www.gmail.com" );
        System.out.print(v8 +"    ");
        System.out.print(v8.getHostAddress() +"    ");
        System.out.print(v8.getHostName()+"    ");
        System.out.println(v8.getCanonicalHostName());

        
        
        
        
    }
    catch( UnknownHostException e ) {
    System.out.println( e );
    System.out.println( "Debes tener conexión a internet." );
    }        
    }
}
