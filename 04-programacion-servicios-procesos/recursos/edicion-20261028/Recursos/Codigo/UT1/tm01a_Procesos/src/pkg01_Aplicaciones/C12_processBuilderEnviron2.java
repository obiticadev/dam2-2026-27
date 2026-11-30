/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package pkg01_Aplicaciones;

import java.io.File;
import java.util.Comparator;

/**
 *
 * @author pfdam2psp
 */
public class C12_processBuilderEnviron2 {
    public static void main(String[] args) {

// solucionad los errores en tiempo de ejecución
        ProcessBuilder pb = new ProcessBuilder();
        pb.directory(new File("C:\\Users\\alumnom\\Desktop"));
        pb.command("java.exe" ,"C01_arrancarNotepad");
        Process process;
        try{
            pb.inheritIO();
            process = pb.start();
            System.out.println("Esperando");
            process.waitFor();

        } catch(Exception e){
            System.out.println(e.toString());
        }
    }
    
}
