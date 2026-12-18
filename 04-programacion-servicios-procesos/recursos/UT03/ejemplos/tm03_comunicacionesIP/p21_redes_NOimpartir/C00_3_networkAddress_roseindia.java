/*
 * To change this template, choose Tools | Templates
 * and open the template in the editor.
 */
package p21_redes_NOimpartir;

import java.util.*;
import java.net.*;


public class C00_3_networkAddress_roseindia {
   public static void main(String args[])throws SocketException	{
	// tarjeta de red
        Enumeration<NetworkInterface> netis=
			NetworkInterface.getNetworkInterfaces();
        
	while(netis.hasMoreElements())	{

        NetworkInterface nis=netis.nextElement();
        System.out.println("Tarjeta de red: ");
	System.out.println("\tnombre is : "	 +
                nis.getName());
	System.out.println("\tnombre visual : "+
                nis.getDisplayName());
	System.out.println("\t is up y corre ? : " +
                nis.isUp());
	System.out.println("\t is loopback: "+
                nis.isLoopback());
	System.out.println("\t es punto a punto: " +
                nis.isPointToPoint());
	System.out.println("\t tiene multicasting : "+
                nis.supportsMulticast());
	System.out.println("\t MTU: "+
                nis.getMTU());
	System.out.println("\t es virtual?: "+
                nis.isVirtual());
	System.out.println("\t tiene padre? :"+
                nis.getParent());

        // MAC
        System.out.println("\n\nMAC:");
        byte[] haddress=nis.getHardwareAddress();
	if (haddress!= null){
            System.out.print ("MAC address : ");
            for (int i = 0; i < haddress.length; i++)
                System.out.printf ("%02X%c", haddress [i],
			(i != haddress.length-1) ? '-' :'\0');
            System.out.println();					
            }

        // IPs asociadas a la tarjeta
	List<InterfaceAddress> iaddress= nis.getInterfaceAddresses();
        System.out.println("\nIPs asociadas: ");
	Iterator<InterfaceAddress> iiaddress=iaddress.iterator();
	while(iiaddress.hasNext()){
            InterfaceAddress iadd= iiaddress.next();
            System.out.println("\tInetAddress : " + iadd.getAddress());
            System.out.println("\tBroadcast Addres: " + iadd.getBroadcast());
            System.out.println("\tMáscara de red: " + iadd.getNetworkPrefixLength());
            }
	System.out.println();
	}
   } 
}
