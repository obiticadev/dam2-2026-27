package pkg02_Comandos;

public class C02_windowsComandoDir {

    public static void main(String[] args) {
        try {

// ejecutar en windows 


            // create a new process
            System.out.println("Creating Process...");
            String[] comandoW = {"cmd", "/c", "dir"};
            Process p1 = Runtime.getRuntime().exec(comandoW);

            System.out.println("FIN.");

        } catch (Exception ex) {
            ex.printStackTrace();
        }

    }
}
