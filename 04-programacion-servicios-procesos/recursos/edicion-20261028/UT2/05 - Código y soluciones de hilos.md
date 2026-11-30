# UT2 — Código y soluciones de hilos (aula)

[Inicio](<../LEEME.md>) · [Ejercicios de hilos](<04 - Ejercicios de hilos.md>) · [Apuntes del aula UT2](<01 - Apuntes del aula - Hilos.md>)

> **Procedencia.** Proyectos NetBeans publicados en la sección «PROGRAMACIÓN MULTIHILO» del aula: carpeta «Estados de un hilo» (`2_estadosHilos.zip`), «Ejemplo base hilo» (`Hilos.zip`), «Heladeria Sol2627» (`Heladeria2627.rar`) y «Sol Gallinas y buitres» (`GallinasBuitre202526.rar`). Se conservan **solo los `.java`**, sin `build.xml`, `nbproject` ni compilados. El código se reproduce íntegro y sin corregir.
>
> **Comprobación (2026-10-29, JDK 25.0.5 con `javac --release 17`, Linux).** Los cuatro proyectos compilan sin errores. Ejecutados: `EstadosHilos`, `Raton`, `Heladeria2627` y `GallinasBuitre202526` (resultados abajo). **No ejecutado:** `Hilos` (ejemplo base), porque crea hilos en un bucle `while(true)` sin fin.

## Índice

- [estadosHilos — estados de un hilo](#estadoshilos--estados-de-un-hilo)
- [Hilos — ejemplo base (condición de carrera)](#hilos--ejemplo-base-condición-de-carrera)
- [Heladeria2627 — solución de la heladería](#heladeria2627--solución-de-la-heladería)
- [GallinasBuitre202526 — solución de gallinas y buitres](#gallinasbuitre202526--solución-de-gallinas-y-buitres)

---

## estadosHilos — estados de un hilo

Carpeta «Estados de un hilo» del aula. `Raton` implementa `Runnable` y «come» durante unos segundos con `Thread.sleep`; `EstadosHilos` registra los estados distintos por los que pasa un hilo hasta terminar.


### `Raton.java`

[Archivo](<../Recursos/Codigo/UT2/estadosHilos/src/estadoshilos/Raton.java>)

```java


package estadoshilos;



/**
 *   Este ejemplo muestra como se comporta un programa que se ejecuta en único hilo
 * @author ntgra
 */
public class Raton implements Runnable {
    
    private String nombre;
    private int tiempoAlimentacion;
    public Raton(String nombre, int tiempoAlimentacion){
        super();
        this.nombre=nombre;
        this.tiempoAlimentacion = tiempoAlimentacion;
    }
    
    private void comer(){
        try{
            System.out.printf("El raton  %s ha comenzado a alimentarse%n", nombre);
            Thread.sleep(tiempoAlimentacion *1000);
            System.out.printf("El raton %s ha terminado de alimentarse %n", nombre);
        }
        catch(InterruptedException ex){
            
        }      
    }
    public void run(){
        this.comer();
    }
    
     public static void main(String[] args) {
        Raton fievel = new Raton("Fieel", 4);
        Raton jerry = new Raton("Jerry", 4);

        Raton pinky = new Raton("Pinky", 4);

        Raton mickey = new Raton("Mickey", 4);
        new Thread(fievel).start();
        new Thread(jerry).start();
        new Thread(pinky).start();
        new Thread(mickey).start();
    

        
    }

 /*
  La  creación de hilos mediante la implementación de la interface Runnable tiene una ventaja clara sobre la herencia de la clase Thread, al ser Java un lenguaje que no admite herencia
multiple, heredar de dicha clase impide otro tipo de herencias, limitando las posibilidades de diseño del software. 
Por otra parte, a través de la implementación mediante la interface Runable se pueden lanzar muchos hilos de ejecución sobre un único objeto, frente a la herencia de Thread que creará un objeto por cada hilo. 
*/
     
}
```

### `EstadosHilos.java`

[Archivo](<../Recursos/Codigo/UT2/estadosHilos/src/estadoshilos/EstadosHilos.java>)

```java
/*
 * Click nbfs://nbhost/SystemFileSystem/Templates/Licenses/license-default.txt to change this license
 * Click nbfs://nbhost/SystemFileSystem/Templates/Classes/Main.java to edit this template
 */
package estadoshilos;

import java.util.ArrayList;

/**
 *
 * @author ntgra
 */
public class EstadosHilos {

    /**
     * @param args the command line arguments
     */
    public static void main(String[] args) {
        // TODO code application logic here
        Raton mickey = new Raton("Michey", 6);
        ArrayList<Thread.State> estadosHilo = new ArrayList();
        Thread h = new Thread(mickey);

        estadosHilo.add(h.getState());
        h.start();
        while (h.getState() != Thread.State.TERMINATED) {
            if (!estadosHilo.contains((h.getState()))) {
                estadosHilo.add(h.getState());
            }
        }
         if (!estadosHilo.contains((h.getState()))) {
                estadosHilo.add(h.getState());
            }
         for(Thread.State estado: estadosHilo){
             System.out.println(estado);
             
         }
    }

}
```

### Ejecución real de estadosHilos

`java estadoshilos.EstadosHilos` (terminó con código 0):

```text
El raton  Michey ha comenzado a alimentarse
El raton Michey ha terminado de alimentarse 
NEW
RUNNABLE
TIMED_WAITING
TERMINATED
```

`java estadoshilos.Raton` (terminó con código 0; el orden de los mensajes puede variar de una ejecución a otra):

```text
El raton  Fieel ha comenzado a alimentarse
El raton  Jerry ha comenzado a alimentarse
El raton  Pinky ha comenzado a alimentarse
El raton  Mickey ha comenzado a alimentarse
El raton Fieel ha terminado de alimentarse 
El raton Jerry ha terminado de alimentarse 
El raton Pinky ha terminado de alimentarse 
El raton Mickey ha terminado de alimentarse
```

## Hilos — ejemplo base (condición de carrera)

Recurso «Ejemplo base hilo». Es el «ejercicio base» que citan los apuntes del aula: dos clases de hilo modifican sin protección la misma variable `static` `HiloA.contador`.


### `Hilos.java`

[Archivo](<../Recursos/Codigo/UT2/Hilos/src/hilos/Hilos.java>)

```java
/*
 * Click nbfs://nbhost/SystemFileSystem/Templates/Licenses/license-default.txt to change this license
 * Click nbfs://nbhost/SystemFileSystem/Templates/Classes/Main.java to edit this template
 */
package hilos;

/**
 *
 * @author Usuario
 */
public class Hilos {

    /**
     * @param args the command line arguments
     */
    public static void main(String[] args) {
        // TODO code application logic here
        while(true){
        HiloA h= new HiloA();
        Thread t= new Thread(h);
        t.start();
         HiloB h2= new HiloB();
        Thread f= new Thread(h2);
        f.start();
        }
    }
    
}
```

### `HiloA.java`

[Archivo](<../Recursos/Codigo/UT2/Hilos/src/hilos/HiloA.java>)

```java
/*
 * Click nbfs://nbhost/SystemFileSystem/Templates/Licenses/license-default.txt to change this license
 * Click nbfs://nbhost/SystemFileSystem/Templates/Classes/Class.java to edit this template
 */
package hilos;

/**
 *
 * @author Usuario
 */
public class HiloA extends Thread {

    public static int contador=0;
    
    public HiloA() {
    }

    @Override
    public void run() {
        contador++;
        System.out.println("Hola soy el HiloA "+contador);
     

}}
```

### `HiloB.java`

[Archivo](<../Recursos/Codigo/UT2/Hilos/src/hilos/HiloB.java>)

```java
/*
 * Click nbfs://nbhost/SystemFileSystem/Templates/Licenses/license-default.txt to change this license
 * Click nbfs://nbhost/SystemFileSystem/Templates/Classes/Class.java to edit this template
 */
package hilos;

/**
 *
 * @author Usuario
 */
public class HiloB implements Runnable{

    @Override
    public void run() {
       HiloA.contador--;
        System.out.println("Hola soy el HiloB "+HiloA.contador);
    }
    
}
```

## Heladeria2627 — solución de la heladería

Solución del profesor (curso 2026-27) al [enunciado de la heladería](<04 - Ejercicios de hilos.md#02e03-heladería>). Usa `ReentrantLock` y una `Stack` estática como nevera.


### `Heladeria2627.java`

[Archivo](<../Recursos/Codigo/UT2/Heladeria2627/src/heladeria2627/Heladeria2627.java>)

```java
/*
 * Click nbfs://nbhost/SystemFileSystem/Templates/Licenses/license-default.txt to change this license
 * Click nbfs://nbhost/SystemFileSystem/Templates/Classes/Main.java to edit this template
 */
package heladeria2627;

/**
 *
 * @author Usuario
 */
public class Heladeria2627 {

    /**
     * @param args the command line arguments
     */
    public static void main(String[] args) {
        // TODO code application logic here
        
        for(int i=0; i<5; i++){
        Heladero h = new Heladero(i);
        Thread t= new Thread(h);
        t.start();
        }
        
         for(int i=0; i<10; i++){
        Niño h = new Niño(i);
        Thread t= new Thread(h);
        t.start();
        
        } 
        
        
    }
    
}
```

### `Heladero.java`

[Archivo](<../Recursos/Codigo/UT2/Heladeria2627/src/heladeria2627/Heladero.java>)

```java
/*
 * Click nbfs://nbhost/SystemFileSystem/Templates/Licenses/license-default.txt to change this license
 * Click nbfs://nbhost/SystemFileSystem/Templates/Classes/Class.java to edit this template
 */
package heladeria2627;

import java.util.concurrent.locks.ReentrantLock;
import java.util.logging.Level;
import java.util.logging.Logger;

/**
 *
 * @author Usuario
 */
public class Heladero implements Runnable {

    int identificador;
    int cantidadHelados;
    
    
    static int heladerosVivos=5;
    public static ReentrantLock lockHeladero= new ReentrantLock();
    
    public Heladero(int identificador) {
        this.identificador = identificador;
        cantidadHelados = (int) (Math.random() * 25 + 25);
    }

    @Override
    public void run() {
        // throw new UnsupportedOperationException("Not supported yet."); // Generated from nbfs://nbhost/SystemFileSystem/Templates/Classes/Code/GeneratedMethodBody
        System.out.println("Soy el heladero " + identificador);

        while (cantidadHelados > 0) {
            Helado h = new Helado();
            boolean esMetido = Nevera.meterHelado(h);
            if (esMetido) {
                cantidadHelados--;
                 h = new Helado();
                  try {
                Thread.sleep(1000);
            } catch (InterruptedException ex) {
                Logger.getLogger(Niño.class.getName()).log(Level.SEVERE, null, ex);
            }
            }
           

        }
        lockHeladero.lock();
        heladerosVivos--;
        System.err.println("Soy el heladero "+identificador+" y me voy");
        lockHeladero.unlock();
    }

}
```

### `Niño.java`

[Archivo](<../Recursos/Codigo/UT2/Heladeria2627/src/heladeria2627/Niño.java>)

```java
/*
 * Click nbfs://nbhost/SystemFileSystem/Templates/Licenses/license-default.txt to change this license
 * Click nbfs://nbhost/SystemFileSystem/Templates/Classes/Class.java to edit this template
 */
package heladeria2627;

import java.util.logging.Level;
import java.util.logging.Logger;

/**
 *
 * @author Usuario
 */
public class Niño implements Runnable {

    int identificador;

    public Niño(int identificador) {
        this.identificador = identificador;
    }

    @Override
    public void run() {
        // throw new UnsupportedOperationException("Not supported yet."); // Generated from nbfs://nbhost/SystemFileSystem/Templates/Classes/Code/GeneratedMethodBody
        System.out.println("Soy el niño " + identificador);
        Nevera.lockNevera.lock();
        Heladero.lockHeladero.lock();
        while (Heladero.heladerosVivos!=0 || !Nevera.nevera.isEmpty()) {
             Nevera.lockNevera.unlock();
             Heladero.lockHeladero.unlock();
            Helado h = Nevera.sacarHelado();
            if (h != null) {
                try {
                    Thread.sleep(1000);
                } catch (InterruptedException ex) {
                    Logger.getLogger(Niño.class.getName()).log(Level.SEVERE, null, ex);
                }//Nevera.lockNevera.lock();?¿
                System.out.println("Soy niño " + identificador + " y me comi " + h.toString());
            }
             Nevera.lockNevera.lock();
             Heladero.lockHeladero.lock();
        }
        Nevera.lockNevera.unlock();
        Heladero.lockHeladero.unlock();
       // System.err.println("Soy el niño y me voy");

    }

}
```

### `Nevera.java`

[Archivo](<../Recursos/Codigo/UT2/Heladeria2627/src/heladeria2627/Nevera.java>)

```java
/*
 * Click nbfs://nbhost/SystemFileSystem/Templates/Licenses/license-default.txt to change this license
 * Click nbfs://nbhost/SystemFileSystem/Templates/Classes/Class.java to edit this template
 */
package heladeria2627;

import java.util.Stack;
import java.util.concurrent.locks.ReentrantLock;

/**
 *
 * @author Usuario
 */
public class Nevera {

    static Stack<Helado> nevera = new Stack<Helado>();
    static ReentrantLock lockNevera = new ReentrantLock();
    static final int MAX = 25;

    public Nevera() {
    }

    public static boolean meterHelado(Helado h) {
        //intento
        boolean esMetido = false;
        lockNevera.lock();
        if (nevera.size() < 25) {
            nevera.push(h);
            esMetido = true;
            System.out.println("Soy el heladero y he metido :"+h.toString());
        }
        lockNevera.unlock();
        return esMetido;
    }

    public static Helado sacarHelado() {
        Helado heladoaux=null;
          lockNevera.lock();
          if(nevera.size()>0){
          heladoaux=nevera.pop();
           System.out.println("Soy el niño y he sacado :"+heladoaux.toString());
          }
          lockNevera.unlock();
         return heladoaux; 
          
    }

}
```

### `Helado.java`

[Archivo](<../Recursos/Codigo/UT2/Heladeria2627/src/heladeria2627/Helado.java>)

```java
/*
 * Click nbfs://nbhost/SystemFileSystem/Templates/Licenses/license-default.txt to change this license
 * Click nbfs://nbhost/SystemFileSystem/Templates/Classes/Class.java to edit this template
 */
package heladeria2627;



/**
 *
 * @author aleja
 */
public class Helado {
    double precio;
    String sabor;
    public enum sabores {Naranja,Limon,Almendra,Nata,Chocolate};

    public Helado() {
    this.precio= Math.random()*2.55+0.45;
    this.sabor= sabores.values()[(int) (Math.random()*3)].toString();
    }

    public Helado(double precio, String sabor) {
        this.precio = precio;
        this.sabor = sabor;
    }

    public double getPrecio() {
        return precio;
    }

    public void setPrecio(double precio) {
        this.precio = precio;
    }

    public String getSabor() {
        return sabor;
    }

    public void setSabor(String sabor) {
        this.sabor = sabor;
    }

    @Override
    public String toString() {
        return "Helado{" + "precio=" + precio + ", sabor=" + sabor + '}';
    }
    
    
    
    
    
}
```

### Ejecución real de Heladeria2627

`java heladeria2627.Heladeria2627` terminó por sí sola con código 0. Recuento de la salida: **211** helados metidos en la nevera, **211** helados comidos y 5 mensajes «Soy el heladero … y me voy». Apariciones de cada sabor en los mensajes: Naranja 213, Limon 216, Almendra 204, Nata 0, Chocolate 0. Las cantidades cambian en cada ejecución porque son aleatorias.

## GallinasBuitre202526 — solución de gallinas y buitres

Solución del profesor (curso 2025-26) al [enunciado de gallinas y buitres](<04 - Ejercicios de hilos.md#02e05-gallinas-pulardas-hurracas-y-buitres>). El granjero comparte un `ReentrantLock` y el indicador `esDormido`; la huevera tiene su propio cerrojo.


### `GallinasBuitre202526.java`

[Archivo](<../Recursos/Codigo/UT2/GallinasBuitre202526/src/gallinasbuitre202526/GallinasBuitre202526.java>)

```java
/*
 * Click nbfs://nbhost/SystemFileSystem/Templates/Licenses/license-default.txt to change this license
 * Click nbfs://nbhost/SystemFileSystem/Templates/Classes/Main.java to edit this template
 */
package gallinasbuitre202526;

import java.util.Stack;
import java.util.concurrent.locks.ReentrantLock;

/**
 *
 * @author Usuario
 */
public class GallinasBuitre202526 {

    /**
     * @param args the command line arguments
     */
    public static void main(String[] args) {
        // TODO code application logic here

        Granjero granjero = new Granjero();
        Stack<Huevo> hueveraPila = new Stack<Huevo>();
        ReentrantLock lockHuevera = new ReentrantLock();
        Huevera huevera = new Huevera(hueveraPila, lockHuevera,granjero);
//Inicio Gallina
        for (int i = 0; i < 10; i++) {

            Gallina g = new Gallina(i + "", granjero, huevera);
            Thread t = new Thread(g);
            t.start();
        }
//Inicio Pularda
        for (int i = 0; i < 5; i++) {

            Pulardas g = new Pulardas(i + "", granjero, huevera);
            Thread t = new Thread(g);
            t.start();
        }
        //Inicio Buitre
        for (int i = 0; i < 2; i++) {

            Buitre g = new Buitre(granjero, huevera);
            Thread t = new Thread(g);
            t.start();
        }
//Inicio Hurraca
        for (int i = 0; i < 3; i++) {

            Hurraca g = new Hurraca(granjero, huevera);
            Thread t = new Thread(g);
            t.start();
        }

        //Inicio granjero
        Thread h = new Thread(granjero);
        h.start();

    }

}
```

### `Granjero.java`

[Archivo](<../Recursos/Codigo/UT2/GallinasBuitre202526/src/gallinasbuitre202526/Granjero.java>)

```java
/*
 * Click nbfs://nbhost/SystemFileSystem/Templates/Licenses/license-default.txt to change this license
 * Click nbfs://nbhost/SystemFileSystem/Templates/Classes/Class.java to edit this template
 */
package gallinasbuitre202526;

import java.util.concurrent.locks.ReentrantLock;
import java.util.logging.Level;
import java.util.logging.Logger;

/**
 *
 * @author Usuario
 */
public class Granjero extends Thread {

    boolean esDormido = true;
    ReentrantLock lock;

    public Granjero() {
        this.lock = new ReentrantLock();
    }

    @Override
    public void run() {

        try {
            Thread.sleep(7000);
        } catch (InterruptedException ex) {
            Logger.getLogger(Granjero.class.getName()).log(Level.SEVERE, null, ex);
        }
        lock.lock();
        System.err.println("SOY EL GRANJERO TODO EL MUNDO FUERA");
        esDormido = false;
        lock.unlock();

    }

}
```

### `Huevera.java`

[Archivo](<../Recursos/Codigo/UT2/GallinasBuitre202526/src/gallinasbuitre202526/Huevera.java>)

```java
/*
 * Click nbfs://nbhost/SystemFileSystem/Templates/Licenses/license-default.txt to change this license
 * Click nbfs://nbhost/SystemFileSystem/Templates/Classes/Class.java to edit this template
 */
package gallinasbuitre202526;

import java.util.Stack;
import java.util.concurrent.locks.ReentrantLock;
import java.util.logging.Level;
import java.util.logging.Logger;

/**
 *
 * @author Usuario
 */
public class Huevera {

    final int CANTIDAD_MAX = 12;
    Stack<Huevo> huevera;
    ReentrantLock lockHuevera;
    Granjero granjero;

    public Huevera(Stack<Huevo> huevera, ReentrantLock lockHuevera, Granjero granjero) {
        this.huevera = huevera;
        this.lockHuevera = lockHuevera;
        this.granjero = granjero;
    }

    public void meterHuevo(Huevo h) {
        lockHuevera.lock();
        granjero.lock.lock();
        while (huevera.size() >= CANTIDAD_MAX && granjero.esDormido) {
            lockHuevera.unlock();
            granjero.lock.unlock();
            try {
                //Esperar
                Thread.sleep(100);
            } catch (InterruptedException ex) {
                Logger.getLogger(Huevera.class.getName()).log(Level.SEVERE, null, ex);
            }
            lockHuevera.lock();
            granjero.lock.lock();
        }
        if (granjero.esDormido) {
            huevera.push(h);
            System.out.println("He metido el huevo " + h.toString());
        }
        lockHuevera.unlock();
        granjero.lock.unlock();

    }

    public Huevo sacarHuevo() {
        Huevo huevo = null;
        lockHuevera.lock();
        granjero.lock.lock();
        while (huevera.empty()&& granjero.esDormido) {
            lockHuevera.unlock();
            granjero.lock.unlock();
            try {
                //Esperar
                Thread.sleep(100);
            } catch (InterruptedException ex) {
                Logger.getLogger(Huevera.class.getName()).log(Level.SEVERE, null, ex);
            }
            lockHuevera.lock();
            granjero.lock.lock();
        }
        if (granjero.esDormido) {
            huevo = huevera.pop();
            System.out.println("He sacado el huevo " + huevo.toString());
        }
        lockHuevera.unlock();
        granjero.lock.unlock();
        return huevo;

    }

}
```

### `Huevo.java`

[Archivo](<../Recursos/Codigo/UT2/GallinasBuitre202526/src/gallinasbuitre202526/Huevo.java>)

```java
/*
 * Click nbfs://nbhost/SystemFileSystem/Templates/Licenses/license-default.txt to change this license
 * Click nbfs://nbhost/SystemFileSystem/Templates/Classes/Class.java to edit this template
 */
package gallinasbuitre202526;



/**
 *
 * @author aleja
 */
public class Huevo {
    double peso;
    String nombreGallina;
  


    public Huevo(double peso, String nombreGallina) {
        this.peso = peso;
        this.nombreGallina = nombreGallina;
    }

    public double getPeso() {
        return peso;
    }

    public void setPeso(double peso) {
        this.peso = peso;
    }

    public String getNombreGallina() {
        return nombreGallina;
    }

    public void setNombreGallina(String nombreGallina) {
        this.nombreGallina = nombreGallina;
    }

    @Override
    public String toString() {
        return "Huevo{" + "peso=" + peso + ", nombreGallina=" + nombreGallina + '}';
    }

    
    
    
}
```

### `Gallina.java`

[Archivo](<../Recursos/Codigo/UT2/GallinasBuitre202526/src/gallinasbuitre202526/Gallina.java>)

```java
/*
 * Click nbfs://nbhost/SystemFileSystem/Templates/Licenses/license-default.txt to change this license
 * Click nbfs://nbhost/SystemFileSystem/Templates/Classes/Class.java to edit this template
 */
package gallinasbuitre202526;

import java.util.logging.Level;
import java.util.logging.Logger;

/**
 *
 * @author Usuario
 */
public class Gallina extends Thread {

    String nombre;
    Granjero granjero;
    Huevera huevera;

    public Gallina(String nombre, Granjero granjero, Huevera huevera) {
        this.nombre = nombre;
        this.granjero = granjero;
        this.huevera = huevera;
    }

    public Gallina(String nombre) {
        this.nombre = nombre;
    }

    public String getNombre() {
        return nombre;
    }

    public void setNombre(String nombre) {
        this.nombre = nombre;
    }

    @Override
    public void run() {

        granjero.lock.lock();
        while (granjero.esDormido) {

            granjero.lock.unlock();
            int peso = (int) ((Math.random() * 50) + 25);
            Huevo h = new Huevo(peso, nombre);
            huevera.meterHuevo(h);
            try {
                Thread.sleep(1000);
            } catch (InterruptedException ex) {
                Logger.getLogger(Gallina.class.getName()).log(Level.SEVERE, null, ex);
            }
            granjero.lock.lock();

        }
        granjero.lock.unlock();

    }

}
```

### `Pulardas.java`

[Archivo](<../Recursos/Codigo/UT2/GallinasBuitre202526/src/gallinasbuitre202526/Pulardas.java>)

```java
/*
 * Click nbfs://nbhost/SystemFileSystem/Templates/Licenses/license-default.txt to change this license
 * Click nbfs://nbhost/SystemFileSystem/Templates/Classes/Class.java to edit this template
 */
package gallinasbuitre202526;

import java.util.logging.Level;
import java.util.logging.Logger;

/**
 *
 * @author Usuario
 */
public class Pulardas extends Thread {

    String nombre;
    Granjero granjero;
    Huevera huevera;

    public Pulardas(String nombre, Granjero granjero, Huevera huevera) {
        this.nombre = nombre;
        this.granjero = granjero;
        this.huevera = huevera;
    }

    public Pulardas(String nombre) {
        this.nombre = nombre;
    }

    public String getNombre() {
        return nombre;
    }

    public void setNombre(String nombre) {
        this.nombre = nombre;
    }

    @Override
    public void run() {

        granjero.lock.lock();
        while (granjero.esDormido) {

            granjero.lock.unlock();
            int peso = (int) ((Math.random() * 80) + 40);
            Huevo h = new Huevo(peso, nombre);
            huevera.meterHuevo(h);
            try {
                Thread.sleep(2000);
            } catch (InterruptedException ex) {
                Logger.getLogger(Pulardas.class.getName()).log(Level.SEVERE, null, ex);
            }
            granjero.lock.lock();

        }
        granjero.lock.unlock();

    }

}
```

### `Buitre.java`

[Archivo](<../Recursos/Codigo/UT2/GallinasBuitre202526/src/gallinasbuitre202526/Buitre.java>)

```java
/*
 * Click nbfs://nbhost/SystemFileSystem/Templates/Licenses/license-default.txt to change this license
 * Click nbfs://nbhost/SystemFileSystem/Templates/Classes/Class.java to edit this template
 */
package gallinasbuitre202526;

import java.util.logging.Level;
import java.util.logging.Logger;

/**
 *
 * @author Usuario
 */
public class Buitre extends Thread{
       int  cantidad=0;
    Granjero granjero;
    Huevera huevera; 
    String cadena="";

    public Buitre(Granjero granjero, Huevera huevera) {
        this.granjero = granjero;
        this.huevera = huevera;
    }


@Override
public void run(){

 granjero.lock.lock();
        while (granjero.esDormido && cantidad<200) {

            granjero.lock.unlock();
           
           Huevo h= huevera.sacarHuevo();
            try {
                cantidad+=h.getPeso();
                cadena+="-"+h.getNombreGallina();
                System.out.println("Soy Buitre y me he comido este huevo " +h.toString() +"Llevo comidos "+cantidad);
                Thread.sleep(1000);
            } catch (InterruptedException ex) {
                Logger.getLogger(Gallina.class.getName()).log(Level.SEVERE, null, ex);
            }
            granjero.lock.lock();

        }
        granjero.lock.unlock();
    
    
    System.out.println("Soy buitre y me largo me comi los huevos de: "+cadena + "con un peso total comido "+cantidad);

}




}
```

### `Hurraca.java`

[Archivo](<../Recursos/Codigo/UT2/GallinasBuitre202526/src/gallinasbuitre202526/Hurraca.java>)

```java
/*
 * Click nbfs://nbhost/SystemFileSystem/Templates/Licenses/license-default.txt to change this license
 * Click nbfs://nbhost/SystemFileSystem/Templates/Classes/Class.java to edit this template
 */
package gallinasbuitre202526;

import java.util.logging.Level;
import java.util.logging.Logger;

/**
 *
 * @author Usuario
 */
public class Hurraca extends Thread{
 
    Granjero granjero;
    Huevera huevera; 
 
    public Hurraca(Granjero granjero, Huevera huevera) {
        this.granjero = granjero;
        this.huevera = huevera;
    }


@Override
public void run(){
  Huevo h=null;
    
 granjero.lock.lock();
 
        while (granjero.esDormido &&h==null) {
            granjero.lock.unlock();
            h= huevera.sacarHuevo();
            try {
                System.out.println("Soy Hurraca y me he comido este huevo " +h.toString());
                Thread.sleep(1000);
            } catch (InterruptedException ex) {
                Logger.getLogger(Gallina.class.getName()).log(Level.SEVERE, null, ex);
            }
            granjero.lock.lock();

        }
        granjero.lock.unlock();
    
    
  

}




}
```

### Ejecución real de GallinasBuitre202526

`java gallinasbuitre202526.GallinasBuitre202526` terminó con código 0 en unos 7 segundos, sin excepciones en esta ejecución. Líneas finales relevantes:

```text
Soy buitre y me largo me comi los huevos de: -1-0-1con un peso total comido 224
Soy buitre y me largo me comi los huevos de: -0-4-5-0con un peso total comido 239
SOY EL GRANJERO TODO EL MUNDO FUERA
```
