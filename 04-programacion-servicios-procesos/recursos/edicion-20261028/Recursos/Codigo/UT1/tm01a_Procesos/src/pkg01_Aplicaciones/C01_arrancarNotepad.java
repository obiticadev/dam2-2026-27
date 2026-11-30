package pkg01_Aplicaciones;

public class C01_arrancarNotepad {

    public static void main(String[] args) {
        try {
            System.out.println("Creating Process...");

// arranca un proceso
// en Windows 
      Process p = Runtime.getRuntime().exec("notepad.exe");
// en linux
//            Process p = Runtime.getRuntime().exec("gedit");

            System.out.println("Terminando.");

        } catch (Exception ex) {
            
        }

    }
}
