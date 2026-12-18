/*
 * Click nbfs://nbhost/SystemFileSystem/Templates/Licenses/license-default.txt to change this license
 * Click nbfs://nbhost/SystemFileSystem/Templates/Classes/Class.java to edit this template
 */
package migranservidor;

import java.util.ArrayList;
import java.util.HashMap;
import java.util.concurrent.locks.ReentrantLock;

/**
 *
 * @author alumnot
 */
public class BaseDatos {

    private static HashMap<String,Corredor> registroCorredores = new HashMap<String,Corredor>();
    private static ReentrantLock lock = new ReentrantLock();

    
    
    
    
    public static boolean añadirCorredor(Corredor corredor) {
        boolean esMetido=false;
        lock.lock();
        if(!registroCorredores.containsKey(corredor.getDni())&&  registroCorredores.size() <=10){
        Corredor esRegistrado=registroCorredores.put(corredor.getDni(), corredor);
        System.out.println("tamano "+registroCorredores.size());
        esMetido=true;
        }
        lock.unlock();
        return esMetido;
    }



    
    
    
    
    
    
    
    /*
    
     Pattern pattern = Pattern.compile("EXPRESION REGULAR");
    Matcher matcher = pattern.matcher("CADENA A ANALIZAR");
    boolean matchFound = matcher.find();
    if(matchFound) {
      System.out.println("Match found");
    } else {
      System.out.println("Match not found");
    }
    
    
    */
    
    
}
