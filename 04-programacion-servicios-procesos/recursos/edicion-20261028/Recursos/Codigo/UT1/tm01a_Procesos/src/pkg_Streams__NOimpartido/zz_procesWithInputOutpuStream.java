/*
 * To change this template, choose Tools | Templates
 * and open the template in the editor.
 */
package pkg_Streams__NOimpartido;

import java.io.*;
import java.util.Scanner;

/**
 *
 * @author profe
 */
public class zz_procesWithInputOutpuStream {

    public static void main(String args[]) {

        String line;

        OutputStream stdin;
        InputStream stderr;
        InputStream stdout;
        Process process;
        Scanner scan = new Scanner(System.in);

        try {
//            process = Runtime.getRuntime().exec("/bin/bash");
            process = Runtime.getRuntime().exec("cmd /c dir");
            
            stdin = process.getOutputStream();
            stderr = process.getErrorStream();
            stdout = process.getInputStream();

            BufferedReader reader = new BufferedReader(new InputStreamReader(stdout));
            BufferedWriter writer = new BufferedWriter(new OutputStreamWriter(stdin));

            String input = scan.nextLine();
            input += "\n";
            writer.write(input);
            writer.flush();

            input = scan.nextLine();
            input += "\n";
            writer.write(input);
            writer.flush();

            while ((line = reader.readLine()) != null) {
                System.out.println("Stdout: " + line);
            }

            input = scan.nextLine();
            input += "\n";
            writer.write(input);
            writer.close();

            while ((line = reader.readLine()) != null) {
                System.out.println("Stdout: " + line);

            }
        } catch (Exception e) {
            e.printStackTrace();
        }

    } // main    
} // class
