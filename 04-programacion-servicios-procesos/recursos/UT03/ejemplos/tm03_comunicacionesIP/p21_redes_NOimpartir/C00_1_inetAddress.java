
package p21_redes_NOimpartir;

import java.net.InetAddress;


public class C00_1_inetAddress {
    static public void main(String[] args) throws Exception{
        
        InetAddress miHost= InetAddress.getLocalHost();
        System.out.println("LocalHost");
        System.out.println(
                "host address : " + miHost.getHostAddress() +"\n " +
                "host name : " + miHost.getHostName()+" \n " +
                "host canonical name : " +miHost.getCanonicalHostName()+" \n " +
                "en cadena: "+miHost.toString()
                );
        
        
        System.out.println("\nloopBackAddress:");
        miHost= InetAddress.getLoopbackAddress();
        System.out.println(
                "host address : " + miHost.getHostAddress() +"\n " +
                "host name : " + miHost.getHostName()+" \n " +
                "host canonical name : " +miHost.getCanonicalHostName()+" \n " +
                "en cadena: "+miHost.toString()
                );
        
        
    }
}
