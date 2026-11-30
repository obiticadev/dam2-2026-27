package pkg02_Comandos;

public class C01_windowsComandoCMD {

    public static void main(String[] args) {
        try {

// ejecutar en windows 
            System.out.println("Creating Process...");

            Process p1 = Runtime.getRuntime().exec("cmd /c dir");

            System.out.println("FIN.");

        } catch (Exception ex) {
            ex.printStackTrace();
        }

    }
}
