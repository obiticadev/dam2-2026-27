/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package pkg01_Aplicaciones;

import java.io.File;

/**
 *
 * @author pfdam2psp
 */
public class C11_processBuilderEnviron1 {

    public static void main(String[] args) {
     
// el proceso tiene un entorno de ejecución no heredado        
// solucionad los errores en ejecución        
        ProcessBuilder pb = new ProcessBuilder();
// directorio de ejecución        
        //pb.directory(new File("/home/profesor/jdk1.8.0_141/bin"));
// ejecutable cargado en el proceso        
//        pb.command("java.exe" ,"C01_arrancarNotepad");
        pb.command("java.exe" ,"");
        Process process;
        
        
        try{
            process = pb.start();
            System.out.println("Esperando");
            process.waitFor();
        } catch(Exception e){
            System.out.println(e.toString());
        }
    }
    
    
}
