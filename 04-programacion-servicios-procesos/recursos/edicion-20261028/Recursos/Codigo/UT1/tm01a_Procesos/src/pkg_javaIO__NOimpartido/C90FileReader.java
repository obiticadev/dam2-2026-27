/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package pkg_javaIO__NOimpartido;

import java.io.BufferedReader;
import java.io.FileReader;
import java.io.IOException;

public class C90FileReader {
  
    public static void main(String[] args) throws IOException, InterruptedException {
        //abrimos el proceso Notepad
        Process p = Runtime.getRuntime().exec("gedit -new-window /home/pfdam2psp/Escritorio/myfile.txt");
        p.waitFor();
//        p.waitFor();
/*
        //esperamos a que notepad acabe para que no haya interferencia de procesos
        BufferedReader texto = new BufferedReader(new FileReader("C:\\Users\\Carlos\\Documents\\NetBeansProjects\\08_CarlosdelaHozRecuperando\\myfile.txt"));
        String line;
        while ((line = texto.readLine()) != null) {
            System.out.println("Abrimos chrome con "+line);
            //creamos el proceso y hacemos wait for para que no ponga fin hasta que acabe y para que abra el navegador de forma
            //ordenada para cada URL. Hasta que no cerremos el navegador, no lo abrirá de nuevo con otra URL
            Process pr = Runtime.getRuntime().exec("C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe" + " " + line);
            pr.waitFor();
        }
        
  */      
        System.out.println("fiiiiiin");
    }
    
}
