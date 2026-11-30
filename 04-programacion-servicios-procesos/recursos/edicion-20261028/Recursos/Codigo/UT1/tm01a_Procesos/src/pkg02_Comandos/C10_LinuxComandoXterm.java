
package pkg02_Comandos;


public class C10_LinuxComandoXterm {
 public static void main(String[] args) {
      try {
         // create a new process
         System.out.println("Creating Process...");

//         Process p1 = Runtime.getRuntime().exec("ls ");
//           Process p1 = Runtime.getRuntime().exec("xterm");
//         Process p1 = Runtime.getRuntime().exec("xterm -e ls");
//         Process p1 = Runtime.getRuntime().exec("java -v");
//         Process p1 = Runtime.getRuntime().exec("java -version");
//         Process p1 = Runtime.getRuntime().exec("ls -help");

         Process p1 = Runtime.getRuntime().exec("xterm");
// error?         Process p1 = Runtime.getRuntime().exec("xterm & -e ls -help");

         
         System.out.println("FIN.");


      } catch (Exception ex) {
         ex.printStackTrace();
      }

   }    
}
