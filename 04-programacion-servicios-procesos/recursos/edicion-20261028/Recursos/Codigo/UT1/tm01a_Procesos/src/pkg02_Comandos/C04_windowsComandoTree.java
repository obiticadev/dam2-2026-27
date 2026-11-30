package pkg02_Comandos;


import java.io.*;



public class C04_windowsComandoTree {
    public static void main(String[] args) throws IOException, InterruptedException  {

// ejecutar en windows 
        
        Process p = Runtime.getRuntime().exec(System.getenv("windir")+"/system32/"+"tree.com /A");
        //aquí espera hasta que le digamos y no corre lo siguiente.
        
        }
    }

