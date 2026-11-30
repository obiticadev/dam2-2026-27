
package pkg02_Comandos;


public class C11_LinuxComandoSH {
 public static void main(String[] args) {
      try {
         // create a new process
         System.out.println("Creating Process...");

//     No muestra algo
         
         Process p1 = Runtime.getRuntime().exec("//bin//sh 'ls -help'");
  
         
         System.out.println("FIN.");


      } catch (Exception ex) {
         ex.printStackTrace();
      }

   }    
}
