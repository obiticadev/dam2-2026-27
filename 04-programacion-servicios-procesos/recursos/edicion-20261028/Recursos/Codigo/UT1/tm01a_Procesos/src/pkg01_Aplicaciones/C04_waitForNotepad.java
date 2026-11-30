
package pkg01_Aplicaciones;


public class C04_waitForNotepad {

    public static void main(String[] args) {
        try {

//  Creamos un proceso
            System.out.println("Creating Process...");
         Process p = Runtime.getRuntime().exec("notepad.exe");
//            Process p = Runtime.getRuntime().exec("gedit");

// waitFor() espera hasta que p finalice
            System.out.println("Waiting over.");
            p.waitFor();

// fin de ejecución         
            System.out.println("FIN.");

        } catch (Exception ex) {
            ex.printStackTrace();
        }

    }
}
