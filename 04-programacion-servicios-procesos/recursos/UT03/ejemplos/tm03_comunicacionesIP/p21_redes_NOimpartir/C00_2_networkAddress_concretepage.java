
package p21_redes_NOimpartir;

import java.net.InterfaceAddress;
import java.net.NetworkInterface;
import java.net.SocketException;
import java.util.Enumeration;
import java.util.List;

public class C00_2_networkAddress_concretepage {
    
 public static void main(String[] args) throws SocketException {
 
     // tarjetas de red (network interfaces) en mi equipo
     Enumeration<NetworkInterface> en =
        NetworkInterface.getNetworkInterfaces();

    System.out.println("Interfaces red :" + en.toString());

    while (en.hasMoreElements()) {
        //  la siguiente tarjeta de red
        NetworkInterface ni = en.nextElement();
        
        // Lista de direcciones de red de esa tarjeta
        List<InterfaceAddress> inAdd = ni.getInterfaceAddresses();
        
        for (InterfaceAddress ia : inAdd) {
            System.out.println("\n\nTodo: " + ia.toString());
            
            //returns Inet Address
            System.out.println("Address: "+ia.getAddress());
            //returns Inet Address for the broadcast address
            System.out.println("Broadcast: "+ia.getBroadcast());
            //returns network prefix length
            System.out.println("Subnet mask: "+ ia.getNetworkPrefixLength());
        }
 
  }
}    
}
