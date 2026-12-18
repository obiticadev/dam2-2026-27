/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package tema3;

import java.util.Stack;

/**
 *
 * @author aleja
 */
public class Almacen {

    public static Stack<Integer> pilaPuertos = new Stack<Integer>();
    public static Stack<Integer> pilaPuertosUsados = new Stack<Integer>();
    
    public Almacen() {
        pilaPuertos.push(3000);
        pilaPuertos.push(3001);
        pilaPuertos.push(3002);
        pilaPuertos.push(3003);
        pilaPuertos.push(3004);
        pilaPuertos.push(3005);
    }

    public synchronized static int popPuertoDisponible() {
        int aux=pilaPuertos.pop();
        pilaPuertosUsados.push(aux);
        return aux;
    }

    public synchronized static int pushPuertoDisponible() {
         int aux=pilaPuertosUsados.pop();
        return pilaPuertos.push(aux);
    }

}
