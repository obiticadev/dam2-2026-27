/*
 * Click nbfs://nbhost/SystemFileSystem/Templates/Licenses/license-default.txt to change this license
 * Click nbfs://nbhost/SystemFileSystem/Templates/Classes/Class.java to edit this template
 */
package migranservidor;

import java.util.ArrayList;
import java.util.concurrent.locks.ReentrantLock;

/**
 *
 * @author alumnot
 */
public class BaseDatos {

    private static ArrayList<String> arrays = new ArrayList<String>();
    private static ReentrantLock lock = new ReentrantLock();

    public static void añadirCliente(String infoCliente) {
        lock.lock();
        arrays.add(infoCliente);
        lock.unlock();

    }

    public static void mostrarContenidoTotal(String infoCliente) {
        lock.lock();
        for (String cadena : arrays) {
            System.out.println(cadena);
        }
        lock.unlock();

    }

}
