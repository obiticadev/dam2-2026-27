# UT2 — Hilos (apuntes del aula)

[Inicio](<../README.md>) · [Teoría FP a distancia](<../recursos/edicion-20261028/UT2/02 - Programación multihilo - FP a distancia.md>) · [Presentación de hilos](<../recursos/edicion-20261028/UT2/03 - Presentación - Hilos.md>) · [Ejercicios](<../recursos/edicion-20261028/UT2/04 - Ejercicios de hilos.md>) · [Código y soluciones](<../recursos/edicion-20261028/UT2/05 - Código y soluciones de hilos.md>)

> **Procedencia.** Paquete eXeLearning «UT2» del aula (sección «Curso 2026-2027»; encabezado «PSP — UT2»; licencia Creative Commons Reconocimiento - compartir igual 4.0), copiado completo (5 páginas y sus imágenes) y contrastado con su HTML original (`00_Originales/eXeLearning/UT2`). Las definiciones emergentes del original (*tooltips*) se muestran entre corchetes como «[definición: …]». El código del profesor son **capturas**: se conserva cada imagen y se transcribe debajo. Varias capturas reutilizan diapositivas de la [presentación de hilos](<../recursos/edicion-20261028/UT2/03 - Presentación - Hilos.md>). Las erratas del original se mantienen.

## Índice

- [Orientación añadida: de los hilos al recurso compartido](#orientación-añadida-de-los-hilos-al-recurso-compartido)
- [Introducción UT2](#introducción-ut2)
  - [Flujos de ejecución](#flujos-de-ejecución)
- [Hilo](#hilo)
  - [Estados de un Hilo](#estados-de-un-hilo)
- [Código](#código)
  - [Iniciar hilos](#iniciar-hilos)
  - [Código Thread](#código-thread)
  - [Esperar a otro hilo](#un-hilo-puede-esperar-a-otro-hilo)
  - [Volatile: criterio del aula](#volatile-no-usar)
  - [Herramientas de control](#herramientas-de-control-en-secciones-críticas)
    - [Lock](#lock)
    - [Semáforos](#semaforos)
    - [Synchronized](#synchronized)
  - [Thread Groups](#thread-groups)
  - [Exchanger](#exchanger)
  - [CountDownLatch](#countdownlatch)
  - [CyclicBarrier](#cyclicbarrier)
  - [Executor: excluido del examen](#executor)
- [Aclaraciones añadidas](#aclaraciones-añadidas-leer-el-original-sin-aprender-sus-erratas)
- [Práctica y extras separados](#práctica-y-extras-separados)

---


> **Edición de consulta, 2026-11-28.** Teoría principal procedente del HTML UT2
> conservado el 2026-10-28. El contraste con sesión autenticada del 2026-11-28
> confirma que las cinco páginas no cambian en texto docente, así que esta
> edición no se regenera. El foro anuncia RA2 para el lunes 30 de noviembre de 2026. Se conserva íntegro el desarrollo docente, incluidas sus
> erratas. Las correcciones razonadas se separan al final, no se altera el código
> original. FP a distancia y la presentación son **extras**, no amplían por sí solos
> el examen confirmado de UT02.

## Orientación añadida: de los hilos al recurso compartido

| Problema | Mecanismo | Condición que hay que comprobar |
|---|---|---|
| Crear ejecución concurrente | `new Thread(tarea).start()` | `run()` directo no crea un hilo |
| Actualizar un dato indivisiblemente | Un mismo `ReentrantLock` para todos los accesos | Liberar en `finally` |
| Limitar accesos simultáneos | `Semaphore(n)` | Cada permiso adquirido se devuelve una sola vez |
| Esperar hasta que haya datos o espacio | Monitor `synchronized` y `while (...) wait()` | Al despertar se vuelve a comprobar el estado |
| Terminar productores y consumidores | Estado de cierre protegido por el mismo mecanismo | Despertar a quienes ya no podrán continuar |

Ejemplo de carrera: ambos hilos leen `contador = 0`; A calcula `1` y B calcula
`-1`. Si B escribe después de A, el resultado es `-1`, no `0`. El cierre protege
la secuencia **leer → calcular → escribir**, no solo la asignación final.

**Pregunta:** ¿`sleep()` soluciona esa carrera?

<details><summary>Respuesta</summary>
No. Retrasa al hilo actual, pero no convierte el incremento en atómico ni libera
un monitor que ya posea. La exclusión requiere un cierre compartido.
</details>

## Introducción UT2

Hasta ahora todo programa se ejecutaba de forma secuencial [definición: Línea a línea], pero ¿y si necesitamos aumentar la eficiencia?¿y si necesitamos que en un proceso se hagan varias cosas "a la vez"?¿En un videojuego solo se ejecuta un único hilo?¿Y en vuestro navegador de internet? .En esta unidad de trabajo aprenderemos a manejar múltiples flujos de ejecución mediante hilos, entrando de lleno en la programación concurrente.

### Flujos de ejecución

#### Definición de programación multihilo

La programación multihilo o multithrearing consiste en desarrollar programas o aplicaciones de flujo múltiple. Cada uno de esos flujos de ejecución es un thread o hilo.

#### Diferentes tipos de programas

**Programa de flujo único**

Es aquel que realiza las actividades o tareas que lleva a cabo una a continuación de la otra, de manera secuencial [definición: Como habéis programado hasta ahora], lo que significa que cada una de ellas debe concluir por completo, antes de que pueda iniciarse la siguiente.

**Programa de flujo múltiple**

Es aquel que coloca las actividades a realizar en diferentes flujos de ejecución [definición: El objetivo de esta UT], de manera que cada uno de ellos se inicia y termina por separado, pudiéndose ejecutar éstos de manera simultánea o concurrente.

![Programa de flujo único frente a programa de flujo múltiple](<../recursos/edicion-20261028/Recursos/Imagenes/UT2-Aula/mceclip1.png>)

Cuando decimos "a la vez" recuerda que nos referimos a que las tareas se realizan concurrentemente, pues el que las tareas se ejecuten realmente en paralelo dependerá del Sistema Operativo y del número de procesadores del sistema donde se ejecute la aplicación. Nuestro objetivo como programadores es "acercarnos" lo máximo posible a esa programación paralela, usando la programación concurrente.

## Hilo

### Definición de hilo y conceptos

Un hilo, denominado también subproceso, es un flujo de control secuencial independiente dentro de un proceso y está asociado con una secuencia de instrucciones, un conjunto de registros y una pila.

**Programación secuencial**

Es la ejecución secuencial de una lista de instrucciones (una instrucción detras de otra)

**Programación concurrente (concurrencia o multitarea)**

Es la ejecución de varios proceso o hilos a la vez. Puede implicar que hay un solo procesador compartido por varios procesos/hilos, o varios procesadores compartiendo por varios procesos/hilos

**Paralelismo**

Es el efecto de ejecutar estrictamente a la vez varios hilos o procesos. Para ello se exige la existencia de más de un procesador, así cada core puede ejecutar en paralelo un proceso/hilo

**Interacción**

Los procesos pueden comunicarse entre si, pasándose información entre ellos o compartiendo zonas de datos

**Indeterminismo**

Los procesos tienen ejecuciones no controladas por ellos, sino por el Sistema Operativo, así que cuando los hilos compartan acceso a un mismo dato, de cada posible ejecución se podrán obtener resultados diferentes

**Multiproceso**

Varios procesos comparten uno o más procesadores

**Multiprogramming**

Cada uno de los procesos tiene su propio procesador y se comunican mediante memoria compartida

**Operación atómica**

Una operación atómica es una operación indivisible [definición: i++, aunque pueda ser una operación atómica, no lo es!]. Se realiza de manera completa por un mismo proceso, sin permitir que ningún otro proceso le interrumpa hasta que termina (o poder deshacerse de manera completa en caso de fallar o ser interrumpidas)

**Sección crítica**

Una parte del código que se desea que solo un hilo pueda ejecutar cada vez. Suele ser zonas donde se acceden a recursos compartidos por varios hilos

**Exclusión mutua**

Los hilos deben implementar protocolos que impidan acceder a secciones criticas mientras otros hilos están en ella.(sincronización, semáforos, monitores, locks... [definición: El objetivo principal de esta UT es aprender a manejarlos con soltura])

**Hilo demonio**

Se puede marcar un hilo como “demonio”. En este caso, el proceso que los lanza finaliza cuando le toque, aunque no haya acabado el hilo demonio. Se marca un hilo como demonio con el método setDaemon(), y debe invocarse antes de lanzar el hilo (antes de efectuar el start() del mismo). Se suele realizar en segundo plano para realizar tareas de soporte en una aplicación, tales como tareas de mantenimiento, monitoreo, o limpieza(Por ejemplo, el recolector de basura)

### Explicación

Cuando se ejecuta un programa, el Sistema Operativo crea un proceso y también crea su primer hilo, hilo primario, el cual puede a su vez crear hilos adicionales. Desde este punto de vista, un proceso no se ejecuta, sino que solo es el espacio de direcciones donde reside el código que es ejecutado mediante uno o más hilos. **IMPORTANTE**:

- Un hilo no puede existir independientemente de un proceso.
- Un hilo no puede ejecutarse por si solo.
- Dentro de cada proceso puede haber varios hilos ejecutándose.

Un único hilo es similar a un programa secuencial; por si mismo no nos ofrece nada nuevo. Es la habilidad de ejecutar varios hilos dentro de un proceso lo que ofrece algo nuevo y útil. [definición: Por tanto, cuanto mejor sepas programar, mejor optimización podrás sacar de la concurrencia]

![Programa con varios hilos: un hilo transmite un fichero y otro comunica con el usuario](<../recursos/edicion-20261028/Recursos/Imagenes/UT2-Aula/mceclip3.png>)

Comparativa entre procesos e hilos

![Tabla procesos frente a hilos (misma tabla que la diapositiva 3 de la presentación)](<../recursos/edicion-20261028/Recursos/Imagenes/UT2-Aula/mceclip0_1.png>)

*Transcripción de la tabla:*

| PROCESOS | HILOS (THREADS) |
|---|---|
| Se conocen como procesos **pesados** (heavy) | También conocidos como procesos **ligeros** (lightweight) |
| Cada proceso dispone de **su propio entorno de ejecución** con sus propios recursos y espacio de **memoria** (o imagen de memoria). Dos proceos, pues, no comparten memoria ni recursos | Los threads creados en el mismo proceso comparten el entorno de ejecución (en particular, la memoria) |
| El **cambio entre procesos es lento** | El cambio de un thread en ejecución por otro (**el cambio de contexto), es mas rápido** que entre procesos |
| Se suelen identificar con **programas** o **aplicaciones** | Los threads existen **dentro de un proceso**. Podemos decir que los procesos contienen al menos un thread |
| El SSOO es el encargado de su gestión | El SSOO es el encargado de su gestión |

### Estados de un Hilo

#### Estados del hilo

![Diagrama de estados de un hilo (el mismo de la diapositiva 4 de la presentación)](<../recursos/edicion-20261028/Recursos/Imagenes/UT2-Aula/mceclip1_1.png>)

1. Nuevo (new): se ha creado un nuevo hilo, pero aún no está disponible para su ejecución.
2. Ejecutable (runnable): el hilo está preparado para ejecutarse. Puede estar Ejecutándose, siempre y cuando se le haya asignado tiempo de procesamiento, o bien que no esté ejecutándose en un instante determinado en beneficio de otro hilo, en cuyo caso estará Preparado.
3. Running: (en ejecución) El thread se ha seleccionado por el planificador y está ejecutando el método run ().
4. No Ejecutable o Detenido (no runnable): el hilo podría estar ejecutándose, pero hay alguna actividad interna al propio hilo que se lo impide, como por ejemplo una espera producida por una operación de Entrada/Salida (E/S). Si un hilo está en estado "No Ejecutable", no tiene oportunidad de que se le asigne tiempo de procesamiento.
5. Muerto o Finalizado (terminated): el hilo ha finalizado. La forma natural de que muera un hilo es finalizando su método run().

#### Prioridad de hilos

En Java, cada hilo tiene una prioridad representada por un valor de tipo entero entre 1 y 10. Cuanto mayor es el valor, mayor es la prioridad del hilo. Por defecto el valor es 5 y se puede cambiar con el método setPriority y saber cual tiene con getPriority. Aunque aumente las probabilidades de que se ejecute unos frente a otros NUNCA GARANTIZA que un hilo se vaya a ejecutar SIEMPRE después de otro, por tanto no se considera una herramienta de control.

## Código

### Iniciar Hilos

Existen varias formas de inicializar un hilo:

#### Forma 1

![Captura: iniciar un hilo con new Thread(ch)](<../recursos/edicion-20261028/Recursos/Imagenes/UT2-Aula/mceclip5.png>)

```java
public class Hilos {

    /**
     * @param args the command line arguments
     */
    public static void main(String[] args) {
        // TODO code application logic here
        ClaseHilo ch= new ClaseHilo();//Puedes pasar parámetros al constructor
        //y asi los usara el hilo
        Thread t= new Thread(ch);
        t.start();
    }

}
```

#### Forma 2

![Captura: iniciar un hilo con ch.start()](<../recursos/edicion-20261028/Recursos/Imagenes/UT2-Aula/mceclip6.png>)

```java
public class Hilos {

    /**
     * @param args the command line arguments
     */
    public static void main(String[] args) {
        // TODO code application logic here
        ClaseHilo ch= new ClaseHilo();//Puedes pasar parámetros al constructor
        //y asi los usara el hilo
        ch.start();

    }

}
```

Son bastante similares, podéis usar cualquiera de ambas.

IMPORTANTE: NO hacer NUNCA ch.run(), el método start lo que hace es solicitar al sistema operativo la creación del hilo y que este empiece a ejecutarse en el método run, si haceis ch.run simplemente se ejecutara el método sin la creación del hilo (por lo que será programación secuencial y no concurrente -> motivo de suspenso)

### Código Thread

En esta sección hablaremos de las principales herramientas a dominar, cabe mencionar que la mejor forma de aprender estos conceptos es realizando los ejercicios propuestos(o incluso auto-proponerte ejercicios), memorizar código no solo es poco recomendado sino que cuando sea necesario adaptarlo a tus necesidades futuras(examen incluido) por experiencia he observado un fracaso severo. Hacer/intentar ejercicios y cuando te bloquees contactar conmigo y poco a poco ir avanzando es el mejor camino (de lejos).

#### Declaración de clase, forma 1

![Captura: clase que implementa Runnable](<../recursos/edicion-20261028/Recursos/Imagenes/UT2-Aula/mceclip2_1.png>)

```java
class ClaseConMiHilo implements Runnable{
    @Override
    public void run() {
       // aqui se incluye lo que se vaya a
       // ejecutar concurrentemente
    }
}
```

Cuidado al implementar el método run, ese método proviene de Thread y por tanto la firma del método debe ser idéntica, cuando inicialicemos el código será por el método run por donde empiece.

#### Declaración de clase, forma 2

![Captura: clase que extiende Thread](<../recursos/edicion-20261028/Recursos/Imagenes/UT2-Aula/mceclip3_1.png>)

```java
class ClaseConMiHilo extends Thread{
    @Override
    public void run() {
       // aqui se incluye lo que se vaya a
       // ejecutar concurrentemente
    }
}
```

Cuidado, al ser extends, ya no podrás hacer que esta clase herede de otra a la vez, aunque es subsanable, en caso de que ya debería tener esa clase un padre, recomiendo usar forma1

Aquí presento un listado de los métodos de la clase Thread mas llamativos por si los necesitáis:

![Tabla de métodos de la clase Thread (la misma de la diapositiva 10 de la presentación)](<../recursos/edicion-20261028/Recursos/Imagenes/UT2-Aula/mceclip4.png>)

*La transcripción completa de esta tabla está en la [diapositiva 10 de la presentación](<../recursos/edicion-20261028/UT2/03 - Presentación - Hilos.md#diapositiva-10--métodos-de-thread>).*

Cabe mencionar que aunque están presentados aquí los principales métodos, la mayoría no los vais a necesitar/usar, de estos métodos el mas usado es sleep y el que MENOS RECOMIENDO USAR POR NO DECIR NO USAR NUNCA, es el método interrupt ya que los hilos deberían finalizar de forma natural mediante un buen diseño, usarlo implica una rotura en el flujo natural de ejecución(bajo mucha nota).

Entre los métodos hay uno que puede dar confusión y es el método sleep, especialmente cuando trabajemos con el wait mas adelante, adjunto comparativa de ambos:

![Diferencias entre sleep() y wait()](<../recursos/edicion-20261028/Recursos/Imagenes/UT2-Aula/mceclip14.png>)

| | Sleep(int milis) | Wait(int milis) |
|---|---|---|
| Invocación | Es static `Thread.sleep(milis)` | No static `objeto.wait(milis)` |
| Uso habitual | Esperar tiempo | sincronización |
| Dentro de Bloque Sychronized | Da igual | Obligatorio |
| Monitores | No libera ningún Monitor | Libera el monitor de objeto al iniciar wait y lo readquiere antes de terminar. No libera ningún otro monitor |
| Parametro 0 Significa | Espera 0 milisegs | Espera infinita hasta otros motivos fin |
| Forma normal de Terminar | Pasan milis milisegs | - objeto.notify() Desde otro thread - Pasan milis milisegs |
| Otras formas de terminar | InterruptedException | InterruptedException Despertar Espúreo |

### ¿Un hilo puede esperar a otro hilo?

Un hilo puede esperar a otros hilo, para esto se utiliza el método join(). De esta forma un hilo entra en estado de espera hasta que el otro hilo finalize TODA su ejecución (similar al waitFor de Process).Un ejemplo podría ser:

*objetoThread.join();*

Aunque puede usarse, utilizarlo normalmente significaría que se reduce el paralelismo entre hilos (que es lo mas deseado), por lo que aunque puede usarse (y habrá lugares donde se deba), es una practica a usar en momentos puntuales [definición: Si no sabeís usarlo, recomiendo no usarlo, sobre todo en el examen.].

### Volatile (no usar)

Volatile es una palabra reservada en java que sirve para que ciertos atributos se realicen directamente sobre la memoria principal, esto hace que solucione los futuros problemas que veremos sobre la consistencia de datos. Sin embargo, al cargar en memoria principal nos cargamos toda la optimización que tanto estamos trabajando (si en memoria se manejan unidades de tiempo de milisegundos en la CPU de nanosegundos, esto es mil veces mas ineficiente). Además, no garantiza la atomicidad, por lo que de usarse se debería utilizar con otras herramientas de control que veremos en adelante. Por tanto, NO recomiendo que lo uséis [definición: Hachazo para el que lo use en el examen].

### Herramientas de control en secciones críticas

Si habéis realizado el ejercicio base, [definición: Y si no lo habéis hecho no avancéis hasta comprender realmente el motivo de por que falla.] habréis observado que cuando dos hilos acceden a un recurso compartido, al traer dicho recurso a la CPU hacer el calculo y devolverlo a la memoria principal existe un retraso, durante ese retraso otros hilos pueden estar accediendo al mismo recurso, lo que origina una "falta de coherencia en el dato" esto es un error fatal [definición: Si no se controla puede fallar todo, aunque todo "compile" o "se ejecute"-> suspenso] ya que el código puede ejecutar y tomar decisiones en base a datos no correctos, para evitar todo esto se ha implementado diversas herramientas de control [definición: Exclusión mutua]. En java tenemos las siguientes:

#### Lock

Tambíen conocido como cerrojo. Cuando un hilo accede al objeto, puede hacerse que "obtenga" el lock del objeto. El resto de hilos que intenten acceder al objeto no pueden hacerlo hasta que el primer hilo "libere" el lock del objeto. Esta sincronización fuerza a que la ejecución de los dos hilos sea mutuamente exclusiva en el tiempo. Se recomienda la clase ReentrantLock y sus métodos .lock() y .unlock() para coger y soltar permisos.Recomiendo utilizar encarecidamente un lock por recurso compartido.

#### Semaforos

Tiene una función similar al lock, pero se le añade el uso de permisos, esto permite operaciones de lectura(obteniendo un permiso -> semaforo.adquire() ) que se realicen de forma paralela, pero las operaciones de escritura se debe mantener a un solo hilo a la vez (obteniendo todos los permisos -> semaforo.adquire(MAX_Permisos)), recomiendo declarar tantos permisos como hilos pueda llegar a haber en un recuso compartido "a la vez". Se recomienda la clase Semaphore. Recomiendo utilizar encarecidamente un semáforo por recurso compartido.
Adjunto otros métodos que pueden ser útiles:

![Tabla de métodos de Semaphore (la misma de la diapositiva 47 de la presentación)](<../recursos/edicion-20261028/Recursos/Imagenes/UT2-Aula/mceclip9.png>)

*La transcripción completa de esta tabla está en la [diapositiva 47 de la presentación](<../recursos/edicion-20261028/UT2/03 - Presentación - Hilos.md#diapositiva-47--semáforos-y-semáforos-mutex>).*

#### Synchronized

Se puede utilizar cierres a nivel de bloque de código y a nivel de método, es recomendado cuando el objeto tiene muchos atributos al que acceder o para hacer esperas dinámicas utilizando wait y notify/notifyall, estos métodos son para ponerse a la espera y para activar a otros hilos que estén esperando dentro de dicho objeto [definición: Solo puede haber un hilo activo por objeto dentro de un sync, CUIDADO CON USAR STATIC YA QUE ESTA FUERA DEL OBJETO Y SE CONSIDERA OTRA ENTIDAD]:

![Tabla: sincronizando métodos frente a bloques (la misma de la diapositiva 28)](<../recursos/edicion-20261028/Recursos/Imagenes/UT2-Aula/mceclip7.png>)

| | Sincronizando **métodos** | Sincronizando **bloques** |
|---|---|---|
| Usando el cierre del **propio objeto** | `public synchronized method(){ // sección crítica }` | `synchronized ( this ) { // sección crítica }` |
| Usando el cierre de **otro objeto** | no se puede directamente, hay que hacer una llamada a algun método del otro objeto | `synchronized ( otroobjeto ) { // sección crítica }` |
| Usando el cierre de la **clase** | `public static synchronized method() { // sección crítica }` | `synchronized ( Coche.class ) { // sección crítica }` |

Ejemplo de uso de metodo sync con wait y notify:

![Captura: ponerString y cogerString con wait/notifyAll (la misma de la diapositiva 34)](<../recursos/edicion-20261028/Recursos/Imagenes/UT2-Aula/mceclip8.png>)

```java
public synchronized void ponerString(String cadena, ArrayList<String> buffer) throws InterruptedException {
    while (buffer()==MAX_SIZE) {
        wait();
    }
    buffer.add(cadena);
    notifyAll();        // Punto Q
}

public synchronized String cogerString(ArrayList<String buffer) throws InterruptedException {
    // Punto Y: Aqui es donde C2 intenta coger el lock
    while (buffer()==0) {     // Punto Z
        wait(); //  Punto Z
        // Punto X: aqui C1 va a intentar tomar otra vez el lock
    }
    String cadenaleida = buffer.remove(0);   // Punto W
    notifyAll(); // liberamos a todo el mundo que este en un estado waiting
    return cadenaleida; // Punto K
}
```

IMPORTANTE: Interbloqueo (deadlock) son dos o más hilos que están esperando indefinidamente un evento que sólo puede ser causado por uno de los procesos que está en espera. De ocurrir recomiendo soltar permisos y volver a intentar después de un tiempo. Si no se soluciona acabara en la muerte del proceso por inanición(normalmente si veis que vuestro programa no acaba, salvo que forme parte del diseño del problema es por el interbloqueo).

Para trabajar todos estos conceptos que pueden ser complejos lo mejor es realizar problemas de tipo "productor y consumidor" en el aula virtual se proporciona varios ejercicios y ejemplos, recomiendo encarecidamente su uso y trabajo en profundidad, suele ser candidatos a ejercicio de examen.

### Thread Groups

La clase ThreadGroup maneja grupos de threads. Los threads de un grupo normalmente no son añadidos explícitamente al grupo, sino que están relacionados (y asociados directamente al grupo) de alguna forma, como por quién fueron creados, qué función realizan o cuándo deben arrancar o parar.

Un ThreadGroup puede contener cualquier número de threads, y además, no sólo puede contener threads, también puede contener otros ThreadGroups.

Ejemplo:

![Captura: ThreadGroupTest](<../recursos/edicion-20261028/Recursos/Imagenes/UT2-Aula/mceclip10.png>)

```java
class ThreadGroupTest {
    public static void main(String[] args) {
            // Cramos tres threads primero
            // Los hilos son objetos anñónimos, para que se vea que no se guarda su nombre
            // y que sabemos unicamente que se relacionan por quién los ha arrancado
        new HiloSimple("Paco").start();
        new HiloSimple("Eva").start();
        new HiloSimple("Ana").start();
            // Obtiene un ThreadGroup a partir del hilo actual, esto es,
            // el grupo se creará con los hilos LANZADOS desde este mismo hilo
        ThreadGroup grupoHilos = Thread.currentThread().getThreadGroup();
            // Mostramos cuantos hilos hay en el grupo
        System.out.println("Numero de threads activos del grupo: " +  grupoHilos.activeCount());
            // ¿Como podemos tratar individualmente cada hilo del grupo?
            // Pues el método enumerate del grupo devuelve un array con todos los hilos del propio grupo...
            // El array que devuelve es de tipo Thread, claro, y hay que crearlo antes...:
            // El problema es el TAMAÑO del array, hay que ponerlo fijo y asefurar que caben tiodos los hilos
            // CUIDADO que aunque parezca que habra 3 hilos, habra mas..... ponermo 8 para no pillarnos
        Thread[] arrayHilos = new Thread[8];
            // y llamamos a enumerate pasandole el array y asi lo rellena
            // para saber cuantos hils hay realmente en el grupo, el metoido enumerate devuelve los que haya añadido
        int cuantoshilos = grupoHilos.enumerate(arrayHilos);
            // vamos ahora a tratar individualmente cada hilo, y pada cada uno, por ejemplo,
            // ver su nombre "interno" y el nombre que le pusimos
        System.out.println("Vemos los hilos del grupo llamado " + grupoHilos.getName());
        for (int i = 0; i < cuantoshilos; i++) {
            System.out.println("El hilo " + i + " se llama " +  arrayHilos[i].getName() );
        }
    }
}
```

La clase hilo lo que haría...

![Captura: clase HebraParaJoin](<../recursos/edicion-20261028/Recursos/Imagenes/UT2-Aula/mceclip11.png>)

```java
// --------- CLASE que lanza un hilo simple
class HebraParaJoin extends Thread {
    String nombreDeHilo;
    public HebraParaJoin(String pNombreDeHilo) {
        this.nombreDeHilo = pNombreDeHilo;
    }
    public void run() {
        Thread t = Thread.currentThread();
        System.out.println(nombreDeHilo + "  acaba de empezar.");
        try {
            Thread.sleep(1000);
        }
        catch (InterruptedException ie) { ie.printStackTrace();}
        System.out.println(nombreDeHilo + "  ha terminado.");
    }
}
```

Creando una salida:

![Captura: salida de ThreadGroupTest](<../recursos/edicion-20261028/Recursos/Imagenes/UT2-Aula/mceclip12.png>)

```text
Paco  acaba de empezar.
Ana  acaba de empezar.
Numero de threads activos del grupo: 4
Eva  acaba de empezar.
Vemos los hilos del grupo llamado main
El hilo 0 se llama main
El hilo 1 se llama Thread-0
El hilo 2 se llama Thread-1
El hilo 3 se llama Thread-2
Ana  ha terminado.
Paco  ha terminado.
Eva  ha terminado.
```

### Exchanger

La clase Exchanger, del paquete java.util.concurrent, establece un punto de sincronización donde se intercambian objetos entre dos hilos. La clase Exchanger es genérica, lo que significa que tendrás que especificar en el tipo de objeto a compartir entre los hilos.

![Esquema: el hilo A y el hilo B intercambian objetos](<../recursos/edicion-20261028/Recursos/Imagenes/UT2-Aula/mceclip15.png>)

Sirve para el intercambio de información entre hilos, siempre y cuando haya dos hilos o mas (que no queden impares o uno se quedara suelto) y no importa el orden(ya que no podemos controlarlo).
Un ejemplo de como instanciarlo podría ser así (se necesita los dos hilos para que funcione, recuerden):

![Captura: productor con Exchanger](<../recursos/edicion-20261028/Recursos/Imagenes/UT2-Aula/mceclip16.png>)

```java
final Exchanger<String> exchanger = new Exchanger<String>();

Thread productor = new Thread(new Runnable() {
    @Override
    public void run() {
        try {
            String datosEnviados = "Mensaje ultra secreto";
            System.out.println("Productor: Preparando datos: " + datosEnviados);

            String respuesta = exchanger.exchange(datosEnviados);

            System.out.println("Productor: Recibí del consumidor: " + respuesta);
        } catch (InterruptedException e) {
            Thread.currentThread().interrupt();
        }
    }
});
```

### CountDownLatch

La clase CountDownLatch del paquete java.util.concurrent es una utilidad de sincronización que permite que uno o más threads esperen hasta que otros threads finalicen su trabajo

El funcionamiento esquemático de CountDownLatch o "cuenta atrás de cierre" es el siguiente:

1. Implementa un punto de espera que denominaremos "puerta de cierre", donde uno o más hilos esperan a que otros finalicen su trabajo.
2. Los hilos que deben finalizar su trabajo se controlan mediante un contador que llamaremos "cuenta atrás".
3. Cuando la "cuenta atrás" llega a cero se reanudará el trabajo del hilo o hilos interrumpidos y puestos en espera. No será posible volver a utilizar la "cuenta atrás", es decir, no se puede reiniciar.
4. Si fuera necesario reiniciar la "cuenta atrás" habrá que pensar en utilizar la clase CyclicBarrier

Al constructor countDownLatch(int cuenta) se le indica, mediante el parámetro "cuenta", el total de hilos que deben completar su trabajo, que será el valor de la "cuenta atrás". El código seria algo asi:

*final CountDownLatch latch = new CountDownLatch(3);*

y para que esperen

*latch.await();*

Y para decrementar el valor del hilo:

*latch.countDown();*

### CyclicBarrier

La clase CyclicBarrier del paquete java.util.concurrent es una utilidad de sincronización que permite que uno o más threads se esperen hasta que todos ellos finalicen su trabajo.

El funcionamiento esquemático de CyclicBarrier o "barrera cíclica" es el siguiente:

1. Implementa un punto de espera que llamaremos "barrera", donde cierto número de hilos esperan a que todos ellos finalicen su trabajo.
2. Finalizado el trabajo de estos hilos, se dispara la ejecución de una determinada acción o bien el hilo interrumpido continúa su trabajo.
3. La barrera se llama cíclica, porque se puede volver a utilizar después de que los hilos en espera han sido liberados tras finalizar todos su trabajo, y también se puede reiniciar.

Los aspectos más importantes al usar la clase CyclicBarrier son los siguientes:

- Indicar al constructor CyclicBarrier(int hilosAcceden) el total de hilos que van a usar la barrera mediante el parámetro hilosAcceden. Este número sirve para disparar la barrera. La barrera se dispara cuando llega el último hilo.
- Cuando se dispara la barrera, dependiendo del constructor, CyclicBarrier(int hilosAcceden) o CyclicBarrier(int hilosAcceden, Runnable acciónBarrera) se lanzará o no una acción, y entonces se liberan los hilos de la barrera.
- Esa acción puede ser realizada mediante cualquier objeto que implemente Runnable.
- El método principal de esta clase es await() que se utiliza para indicar que el hilo en curso ha concluido su trabajo y queda a la espera de que lo hagan los demás.

### Executor

Además de las utilidades de sincronización que hemos visto en apartados anteriores, el paquete java.util.concurrent

El programador de tareas Executor es una interfaz que permite:

1. Realizar la ejecución de tareas en un único hilo en segundo plano (como eventos Swing), en un hilo nuevo, o en un pool de hilos Diseñar políticas propias de ejecución y añadirlas a Executor.
2. Ejecutar tareas mediante el método execute().
3. Estas tareas tienen que implementar la interfaz Runnable.
4. Hacer uso de diferentes implementaciones de Executor, como ExecutorService.

Para evitar extenderme demasiado solo se menciona pero no se usara durante el curso ni se pedirá en el examen(pero si alguna vez lo veis en vuestra vida empresarial ya sabréis un poco).


## Aclaraciones añadidas: leer el original sin aprender sus erratas

- **Multiprogramación:** el texto llama `Multiprogramming` a un sistema donde
  cada proceso tiene su procesador. La terminología habitual llama a eso
  multiprocesamiento; multiprogramación es mantener varios programas en memoria
  para aprovechar la CPU alternando su ejecución. Se conserva el rótulo docente
  y se explica la diferencia, sin confundirlo con concurrencia y paralelismo.
- **Estados:** `Thread.State` en Java distingue `NEW`, `RUNNABLE`, `BLOCKED`,
  `WAITING`, `TIMED_WAITING` y `TERMINATED`. El diagrama docente separa preparado
  y ejecutándose como modelo didáctico; Java agrupa ambos en `RUNNABLE`.
- **Atomicidad:** `i++` es lectura, cálculo y escritura; no es atómico. `volatile`
  aporta visibilidad y orden, pero no transforma ese incremento en atómico.
  Se conserva la recomendación académica de no utilizarlo para este examen.
- **Cerrojos:** proteger todos los accesos al mismo estado con el mismo cierre;
  envolver la sección crítica de `ReentrantLock` en `try/finally` para asegurar
  `unlock()`. No dormir reteniendo un cierre que necesita otro hilo para avanzar.
- **Semáforos:** se escribe `acquire()`, no `adquire()`. `release()` no comprueba
  que el hilo haya adquirido antes: devolver de más infla los permisos. Para
  escribir en exclusiva pedir todos los permisos **en una sola adquisición**;
  no guardar uno y esperar los restantes: varios escritores podrían bloquearse.
  La comprobación de capacidad y la modificación forman una única operación
  protegida, no dos acciones independientes.
- **Monitor:** en el ejemplo docente `buffer()` debe ser `buffer.size()`; la
  firma correcta incluye `ArrayList<String> buffer`. Es un fragmento, no una
  clase compilable. `wait()` y `notifyAll()` se invocan poseyendo el monitor del
  **mismo objeto**. Usar `while`, no `if`: otro hilo puede consumir el dato antes
  de que el despertado recupere el monitor y también hay despertares espurios.
- **Notificación:** `notifyAll()` despierta candidatos; no les entrega el cierre
  ni garantiza cuál avanzará. El hilo que notifica lo mantiene hasta salir del
  bloque o método sincronizado. `wait(0)` espera sin límite, no cero milisegundos.
- **Finalización:** la JVM termina cuando no quedan hilos no demonio, no
  necesariamente cuando termina `main`. Diseñar cierre natural y notificar a
  los consumidores si ya no quedan productores. `join()` al final de `main`
  sirve para recoger resultados después del trabajo concurrente; arrancar y
  unir cada hilo consecutivamente sí serializaría las tareas.
- **Interrupciones:** son una petición cooperativa, no la muerte forzosa del
  hilo. El aula desaconseja usarlas como diseño habitual; algunos enunciados
  históricos sí exigen variantes con interrupción. Esas variantes se separan.
- **Interbloqueo e inanición:** no son sinónimos y no matan automáticamente el
  proceso. El primero es espera circular sin progreso; la segunda es falta
  persistente de acceso a un recurso aunque otros hilos sí avancen.
- **Grupos:** el ejemplo crea `HiloSimple` pero presenta `HebraParaJoin`; hay
  que unificar el nombre en una versión ejecutable. `activeCount()` es una
  estimación, no una garantía para dimensionar sin comprobaciones un array.
- **Executor:** se conserva por integridad documental, pero el propio profesor
  lo excluye del examen. No sustituye a `Lock`, semáforos o monitores.

Referencias técnicas: [Thread (JDK 17)](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Thread.html),
[Object](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html),
[Semaphore](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/util/concurrent/Semaphore.html)
y [ReentrantLock](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/util/concurrent/locks/ReentrantLock.html).

## Práctica y extras separados

- [Laboratorio UT02](../../../dam2-2026-27-psp-labs/practicas/UT02/README.md):
  proyectos del estudiante intactos, enunciados individuales y soluciones separadas.
- [Teoría adicional FP a distancia](<../recursos/edicion-20261028/UT2/02 - Programación multihilo - FP a distancia.md>).
- [Presentación adicional](<../recursos/edicion-20261028/UT2/03 - Presentación - Hilos.md>).
- [Ejercicios del aula, todas las versiones](<../recursos/edicion-20261028/UT2/04 - Ejercicios de hilos.md>).
- [Código y soluciones del aula](<../recursos/edicion-20261028/UT2/05 - Código y soluciones de hilos.md>).

Novedades del aula del 2026-11-28 (práctica, no teoría nueva):

- Enunciados: [Herrería](<../../../dam2-2026-27-psp-labs/practicas/UT02/09_Herreria/Enunciado.md>) y [Pizzería](<../../../dam2-2026-27-psp-labs/practicas/UT02/11_Pizzeria/Enunciado.md>).
- Proyectos del profesor: [Sinc y wait](<../../../dam2-2026-27-psp-labs/practicas/UT02/10_Sinc_y_wait/Synchronized/Synchronized_y_wait-aula/README.md>),
  [`synchronized` a nivel de clase](<../../../dam2-2026-27-psp-labs/practicas/UT02/08_Contador/Synchronized/Synchronized_estatico-aula/README.md>),
  [Herrería solo semáforos](<../../../dam2-2026-27-psp-labs/practicas/UT02/09_Herreria/Semaforos/Herreria-solucion-aula-semaforos/README.md>),
  [Gallinas solo semáforos](<../../../dam2-2026-27-psp-labs/practicas/UT02/03_Gallinas_y_Buitres/Semaforos/Gallinas_y_Buitres-solucion-aula-semaforos/README.md>) y
  [Heladería con `synchronized`](<../../../dam2-2026-27-psp-labs/practicas/UT02/02_Heladeria/Synchronized/Heladería-solucion-aula-synchronized/README.md>).
  Se conservan con sus defectos; cada README los explica.
- [Pizzería — referencia añadida](<../../../dam2-2026-27-psp-labs/practicas/UT02/11_Pizzeria/Synchronized/Pizzeria-solucion-anadida/README.md>), no del profesor.

Los extras amplían explicaciones y práctica. No son una lista oficial de preguntas
ni certifican que entren todas sus variantes en el examen.
