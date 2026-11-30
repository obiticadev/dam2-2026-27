# UT1 — Procesos (apuntes del aula)

[Inicio](<../LEEME.md>) · [Teoría extra de procesos](<02 - Teoría extra - Procesos.md>) · [Ejemplos y ejercicios de procesos](<03 - Ejemplos y ejercicios de procesos.md>)

> **Procedencia.** Paquete eXeLearning «UT1» del aula (sección «Curso 2026-2027»), copiado completo (10 páginas y sus imágenes) y contrastado página a página con su HTML original (`00_Originales/eXeLearning/UT1`). Encabezado del paquete: «Programacion de servicios y procesos — RA1». Los fragmentos de código del profesor son **capturas de NetBeans**: se conservan como imagen y debajo se transcribe la parte visible; el programa completo está en el proyecto `tm01a_Procesos` de los ejemplos del aula. Las erratas del original se mantienen.

## Índice

- [Introducción](#introducción)
- [Definiciones](#definiciones)
- [Estados del Ciclo de Vida de un Proceso](#estados-del-ciclo-de-vida-de-un-proceso)
- [Procesos y BCP](#procesos-y-bcp)
  - [Estados de un proceso](#estados-de-un-proceso)
- [Planificador de procesos](#planificador-de-procesos)
  - [Algoritmos de planificacion](#algoritmos-de-planificacion)
  - [Tiempos en la planificación de procesos](#tiempos-en-la-planificación-de-procesos)
- [Preguntas](#preguntas)
- [Código ejemplo](#código-ejemplo)

---

## Introducción

### Introducción a la unidad

Hasta ahora cuando habéis programado, siempre lo habéis hecho en una sola aplicación, esta aplicación estaba aislada de todas las demás, en esta unidad de trabajo vamos a cambiarlo, vamos a realizar comunicaciones con el sistema operativo y en el futuro con otras aplicaciones.

### Requisitos para poder enfrentar este módulo

Para poder superar esta asignatura es necesario tener:

- IDE: cualquiera que pueda usar java funciona, recomiendo usar NetBeans/Eclipse ya que es el que uso yo y esta en la mayoría de los ordenadores del centro.
- Java 1.8 o superior
- En el futuro será necesario montar un servidor HTTP y FTP a nivel local.

## Definiciones

### Aplicación

Una aplicación es un tipo de programa informático, diseñado como herramienta para resolver de manera automática un problema específico del usuario.

### Ejecutable

Un ejecutable es un fichero que contiene el código binario o interpretado que será ejecutado en un ordenador

### Proceso

Un proceso es un programa en ejecución.

### Tipos de procesos

- **Por lotes**. Están formados por una serie de tareas, de las que el usuario sólo está interesado en el resultado final. El usuario, sólo introduce las tareas y los datos iniciales, deja que se realice todo el proceso y luego recoge los resultados.
- **Interactivos**. Aquellas tareas en las que el proceso interactúa continuamente con el usuario y actúa de acuerdo a las acciones que éste realiza, o a los datos que suministra.
- **Tiempo real**. Tareas en las que es crítico el tiempo de respuesta del sistema.

### Concurrencia

La concurrencia es la coincidencia de varios sucesos al mismo tiempo. Nosotros podemos decir que dos procesos son concurrentes, cuando la primera instrucción de un proceso se ejecuta después de la primera y antes de la última de otro proceso.

![Ejemplo de concurrencia: en un núcleo las tareas se alternan; con dos núcleos se ejecutan a la vez](<../Recursos/Imagenes/UT1-Aula/Concurrencia.png>)

### Programación Paralela y Distribuida

Dos procesos se ejecutan de forma paralela, si las instrucciones de ambos se están ejecutando realmente de forma simultánea. Esto sucede en la actualidad en sistemas que poseen más de un núcleo de procesamiento. La programación paralela y distribuida consideran los aspectos conceptuales y físicos de la computación paralela; siempre con el objetivo de mejorar las prestaciones aprovechado la ejecución simultánea de tareas. Tanto en la programación paralela como distribuida, existe ejecución simultánea de tareas que resuelven un problema común.

#### Programación paralela

La programación paralela se centra en microprocesadores multinúcleo (en nuestros PC y servidores); o ,sobre los llamados supercomputadores, fabricados con arquitecturas específicas, compuestos por gran cantidad de equipos idénticos interconectados entre sí, y que cuentan son sistemas operativos propios.

En programación paralela, los procesos pueden intercambiar datos, a través de direcciones de memoria compartidas o mediante una red de interconexión propia

#### Programación distribuida

La programación distribuida, en sistemas formados por un conjunto de ordenadores heterogéneos interconectados entre sí, por redes de comunicaciones de propósito general: redes de área local, metropolitana; incluso, a través de Internet.

Su gestión se realiza utilizando componentes, protocolos estándar y sistemas operativos de red. En programación distribuida, el intercambio de datos y la sincronización se realizará mediante intercambio de mensajes.

El sistema se presenta como una unidad ocultando la realidad de las partes que lo forman.

## Estados del Ciclo de Vida de un Proceso

### Estados de ciclo de vida

1. Nuevo. Proceso nuevo, creado.
2. Listo. Proceso que está esperando la CPU para ejecutar sus instrucciones.
3. En ejecución. Proceso que actualmente, está en turno de ejecución en la CPU.
4. Bloqueado. Proceso que está a la espera de que finalice una E/S.
5. Suspendido. Proceso que se ha llevado a la memoria virtual para liberar, un poco, la RAM del sistema.
6. Terminado. Proceso que ha finalizado y ya no necesitará más la CPU.

## Procesos y BCP

### El cargador y el BCP

Dentro de la gestión de procesos vamos a destacar dos componentes del SO que llevan a cabo : el **cargador** y el **planificador**.

El cargador es el encargado de crear los procesos. Cuando se inicia un proceso (para cada proceso), realiza las siguientes tareas:

Reserva y carga el proceso en memoria principal. En ese espacio, copia el **código** o instrucciones que lo componen, el **contador de programa**, los **registros** y las **variables**, es decir, contiene toda la información relativa al entorno en donde se ejecuta. Un proceso, durante su ejecución, no podrá hacer referencia a direcciones que se encuentren fuera de su espacio de memoria; si lo intentara, el SO lo detectará y generará una excepción (produciendo, por ejemplo, los típicos pantallazos azules de Windows).

Después, crea una estructura de información llamada **PCB** (Bloque de Control de Proceso), es un registro donde el sistema operativo agrupa la información que necesita con respecto a un proceso. La información del PCB, es única para cada proceso y permite controlarlo. Esta información, también la utilizará el planificador. Aunque el contenido puede cambiar entre SSOO, el PCB estará formado por:

1. Identificador del proceso o PID. Es un número único para cada proceso, como un DNI de proceso.
2. Estado actual del proceso: en ejecución, listo, bloqueado, suspendido, finalizando.
3. Espacio de direcciones de memoria donde comienza la zona de memoria reservada al proceso y su tamaño.
4. Información para la planificación: prioridad, quamtum, estadísticas, ...
5. Información para el cambio de contexto: valor de los registros de la CPU, entre ellos el contador de programa y el puntero a pila. Esta información es necesaria para poder cambiar de la ejecución de un proceso a otro.
6. Recursos utilizados. Ficheros abiertos, conexiones..

### Estados de un proceso

#### Introducción a los estados

Si el sistema tiene que repartir el uso del microprocesador entre los distintos procesos, ¿Qué le sucede a un proceso cuando no se está ejecutando? Y, si un proceso está esperando datos, ¿por qué el equipo hace otras cosas mientras que un proceso queda a la espera de datos?

Veamos con detenimiento, cómo es que el SO controla la ejecución de los procesos. El SO es el encargado de la gestión de procesos. Recordad que vuestros procesos no son los que manda sobre el SSOO sino al revés y que cuando realizáis un comando es una "solicitud" no una orden, el SSOO puede negarlo si así lo considera.

#### Modelo de dos estados

![Modelo de dos estados: No ejecución ⇄ Ejecución (Entrar, Expedir, Pausar, Salir)](<../Recursos/Imagenes/UT1-Aula/mceclip0.png>)

- Es el modelo más simple
- En este modelo, un proceso puede estar ejecutándose o no

Cuando se crea un nuevo proceso, se pone en estado de No ejecución. En algún momento el proceso que se está ejecutando pasará al estado No ejecución y otro proceso se elegirá de la lista de procesos listos para ejecutar para ponerlo en estado Ejecución.

- De esta explicación se desprende que es necesario que el sistema operativo pueda seguirle la pista a los procesos, conociendo su estado y el lugar que ocupa en memoria. Además los procesos que no se están ejecutando deben guardarse en algún tipo de cola mientras esperan su turno para ejecutar.

#### Modelo de cinco estados

![Modelo de cinco estados: Nuevo, Listo, Ejecución, Bloqueado y Terminado](<../Recursos/Imagenes/UT1-Aula/mceclip1.png>)

- Ejecución: el proceso está actualmente en ejecución.
- Listo: el proceso está listo para ser ejecutado, sólo está esperando que el planificador así lo disponga.
- Bloqueado: el proceso no puede ejecutar hasta que no se produzca cierto suceso, como una operación de Entrada/Salida.
- Nuevo: El proceso recién fue creado y todavía no fue admitido por el sistema operativo. En general los procesos que se encuentran en este estado todavía no fueron cargados en la memoria principal.
- Terminado: El proceso fue expulsado del grupo de procesos ejecutables, ya sea porque terminó o por algún fallo, como un error de protección, aritmético, etc.

El modelo de dos estados funcionaría bien con una cola FIFO y planificación por turno rotatorio para los procesos que no están en ejecución, si los procesos estuvieran siempre listos para ejecutar.

- En la realidad, los procesos utilizan datos para operar con ellos, y puede suceder que no se encuentren listos, o que se deba esperar algún suceso antes de continuar, como una operación de Entrada/Salida. Es por esto que se necesita un estado donde los procesos permanezcan bloqueados esperando hasta que puedan proseguir. Se divide entonces al estado No ejecución en dos estados: Listo y Bloqueado. Se agregan además un estado Nuevo y otro Terminado.

#### Estado suspendido

![Modelo con estados suspendidos: Listo y suspendido, Bloqueado y suspendido](<../Recursos/Imagenes/UT1-Aula/mceclip2.png>)

Una de las razones para implementar el estado Bloqueado era poder hacer que los procesos se puedan mantener esperando algún suceso, por ejemplo una Entrada/Salida.

- Al ser mucho más lentas estas operaciones en el modelo de cinco estados, puede que todos los procesos en memoria estén esperando en el estado Bloqueado y que no haya más memoria disponible para nuevos procesos.
- Una solución es el intercambio. El intercambio se lleva a cabo moviendo una parte de un proceso o un proceso completo desde la memoria principal al disco, quedando en el estado Suspendido. Después del intercambio, se puede aceptar un nuevo proceso o traer a memoria un proceso suspendido anteriormente.
- El problema que se presenta ahora es que puede ser que si se decide traer a memoria un proceso que está en el estado Suspendido, el mismo todavía se encuentre bloqueado. Sólo convendría traerlo cuando ya está listo para ejecutar, esto implica que ya aconteció el suceso que estaba esperando cuando se bloqueó. Para tener esta diferenciación entre procesos suspendidos, ya sean listos como bloqueados, se utilizan cuatro estados: Listo, Bloqueado, Bloqueado y suspendido y Listo y suspendido.

Dos o más procesos pueden cooperar mediante señales de forma que uno obliga a detenerse a los otros hasta que reciban una señal para continuar.

- Se usa una variable llamada semáforo para intercambiar señales.
- Si un proceso esta esperando una señal, se suspende (WAIT) hasta que la señal se envíe (SIGNAL).
- Se mantiene una cola de procesos en ESPERA en el semáforo.
- La forma de elegir los procesos de la cola en ESPERA es mediante una política FIFO.

La sincronización explícita entre procesos es un caso particular del estado "bloqueado". En este caso, el suceso que permite desbloquear un proceso no es una operación de entrada/salida, sino una señal generada a propósito por el programador desde otro proceso.

## Planificador de procesos

### Introducción al planificador

Entonces, ¿un proceso sabe cuando tiene o no la CPU? ¿Cómo se decide qué proceso debe ejecutarse en cada momento?

Hemos visto que un proceso, desde su creación hasta su fin (durante su vida), pasa por muchos estados. Esa transición de estados, es transparente para él, todo lo realiza el SO. Desde el punto de vista de un proceso, él siempre se está ejecutando en la CPU sin esperas.

Dentro de la gestión de procesos vamos a destacar dos componentes del SO que llevan a cabo : el cargador y el planificador.

### BCP

![Del ejecutable en disco al proceso en memoria principal: código, datos y pila; el SO guarda un PCB por proceso](<../Recursos/Imagenes/UT1-Aula/mceclip13.png>)

Planificación de procesos en Sistemas Operativos. Conjunto de políticas y mecanismos incorporados al sistema operativo, a través de un módulo denominado planificador, que debe decidir cuál de los procesos en condiciones de ser ejecutado conviene ser despachado primero y qué orden de ejecución debe seguirse.

- Para el control de los mismos internamente son almacenados en una lista, cada uno de los nodos guarda información de un proceso. En esa información se almacena, entre otros aspectos:
  - El estado en que se encuentra el proceso
  - El tiempo que el proceso ha usado el CPU
  - Información de E/S (entrada/salida)
- El planificador se encarga de decidir cuál de los procesos hará uso del procesador.
- La toma de esta decisión, así como el tiempo de ejecución del proceso, estará dada por un algoritmo, denominado Algoritmo de Planificación.

### Objetivos del planificador de procesos

1. Equidad: Todos los procesos deben ser atendidos.
2. Eficacia: El procesador debe estar ocupado el 100% del tiempo.
3. Tiempo de respuesta: El tiempo empleado en dar respuesta a las solicitudes del usuario debe ser el menor posible.
4. Tiempo de regreso: Reducir al mínimo el tiempo de espera de los resultados esperados por los usuarios por lotes.
5. Rendimiento: Maximizar el número de tareas que se procesan por cada hora.

### Algoritmos de planificacion

#### SJF (Shortest job first)

Se trata de un algoritmo de prioridad al proceso que sea el mas corto se le da la prioridad. El proceso que se encuentra en ejecución cambiará de estado voluntariamente, o sea, no tendrá un tiempo de ejecución determinado para el proceso. A cada proceso se le asigna el tiempo que usará cuando vuelva a estar en ejecución, y se irá ejecutando el que tenga un menor tiempo asignado.

Si se da el caso de que dos procesos tengan igual valor en ese aspecto emplea el algoritmo FCFS.

#### FCFS (First come first served)

Este algoritmo emplea una cola de procesos, asignando un lugar a cada proceso por el orden de llegada. Cuando el proceso llega es puesto en su lugar en la cola después del que llegó antes que él y se pone en estado de listo. Cuando un proceso comienza a ejecutarse no se interrumpe su ejecución hasta que termina de hacerlo.

#### Round Robin

A cada proceso se le asigna un tiempo determinado para su ejecución, el mismo tiempo para todos. En caso de que un proceso no pueda ser ejecutado completamente en ese tiempo se continuará su ejecución después de que todos los procesos restantes sean ejecutados durante el tiempo establecido.

Este es un algoritmo basado en FCFS que trata la cola de procesos que se encuentran en estado de listos como una cola circular.

#### Planificador por prioridad

En este tipo de planificación a cada proceso se le asigna una prioridad siguiendo un criterio determinado, y de acuerdo con esa prioridad será el orden en que se atienda cada proceso.

#### Planificación garantizada

Para realizar esta planificación el sistema tiene en cuenta el número de usuarios que deben ser atendidos. Para un número "n" de usuarios se asignará a cada uno un tiempo de ejecución igual a 1/n.

#### Planificación de colas multiples

La cola de procesos que se encuentran en estado de listos es dividida en un número determinado de colas más pequeñas. Los procesos son clasificados mediante un criterio para determinar en qué cola será colocado cada uno cuando quede en estado de listo. Cada cola puede manejar un algoritmo de planificación diferente a las demás.

### Tiempos en la planificación de procesos

#### Tiempo de espera medio

Es el promedio de tiempos en que los procesos están en estado de listos.

En algoritmos FCFS este tiempo suele ser bastante largo. En algoritmos SJF (Prioridad al más corto) para los procesos largos este tiempo suele ser muy grande, pues se estarán ejecutando constantemente los procesos más cortos y los más largos se encontrarán constantemente en espera, por lo que pueden entrar en inanición. En Planificación por prioridad los procesos de prioridad baja podrían no ejecutarse nunca.

Para dar solución a este problema el envejecimiento de un programa eleva su prioridad.

#### Tiempo de retorno del proceso

Es el tiempo que transcurre desde la creación de un proceso hasta que termina la ejecución del programa que le dio lugar

#### Tiempo de retorno medio

Es la suma de los tiempos de retorno de cada uno de los procesos dividida entre la cantidad de procesos

## Preguntas

CUESTIONES

1. Proceso ¿Qué es ?
2. Bloque de Control de Proceso. ¿ Qué es ? Partes del bloque de contexto o descriptor del proceso
3. Operaciones básicas sobre un proceso Estados de un proceso ¿ Qué son los estados de un proceso ? Modelo de dos estados . ¿ Qué estados hay ? ¿ Qué significa cada estado ? ¿ Cómo se cambia de estado ? Modelo de cinco estados . ¿ Qué estados hay ? ¿ Qué significa cada estado ? ¿ Cómo se cambia de estado ? Proceso suspendido . ¿ Qué es ? ¿ Cómo se hace ? Proceso en espera . ¿ Qué es ?

## Código ejemplo

### Abrir notepad.exe

Para arrancar el notepad (windows) se puede usar la clase Process, esta clase realiza un llamamiento al sistema operativo, **solicitando** que se ejecute el comando pasado por parámetro

![Captura: C01_arrancarNotepad.java](<../Recursos/Imagenes/UT1-Aula/mceclip3.png>)

*Código visible en la captura (el proyecto `tm01a_Procesos` del aula contiene una versión de `C01_arrancarNotepad.java`, que puede diferir ligeramente):*

```java
package pkg01_Aplicaciones;

public class C01_arrancarNotepad {

    public static void main(String[] args) {
        try {
            System.out.println("Creating Process...");

// arranca un proceso
// en Windows
            Process p = Runtime.getRuntime().exec("notepad.exe");
//          Process p = Runtime.getRuntime().exec("notepad.exe fichero1.txt");
// en linux
//          Process p = Runtime.getRuntime().exec("gedit");

            System.out.println("Terminando.");

        } catch (Exception ex) {

        }

    }
}
```

### Abrir navegador

Con este comando podemos abrir el navegador de internet (investigar como se podría hacer para abrir directamente el navegador con una pagina web), cuidado con las rutas absolutas que son traicioneras, especialmente al cambiar de equipo (especialmente si me lo vais a mandar, ya que yo no tendré vuestra misma ruta)

![Captura: C02_arrancarFirefox.java](<../Recursos/Imagenes/UT1-Aula/mceclip4.png>)

*Código visible en la captura (versión en el proyecto `tm01a_Procesos`: `C02_arrancarFirefox.java`):*

```java
public class C02_arrancarFirefox {

    public static void main(String[] args) {
        try {
            System.out.println("Creating Process...");

// arrancar un nuevo proceso
// en windows
    // falla
            Process p = Runtime.getRuntime().exec("C:\\Program Files (x86)\\Mozilla Firefox\\firefox.exe");
//          Process p = Runtime.getRuntime().exec("C:\\Archivos de programa\\Mozilla Firefox\\firefox.exe");
    // C:\Program Files\Mozilla Firefox
// en linux
    // Process p = Runtime.getRuntime().exec("firefox");

            System.out.println("Terminando.");
        } catch (Exception ex) {
            ex.printStackTrace();
                System.out.println("Hola mundo");
        }
    }
```

### Solución navegador + URL

Podéis sustituir la pagina web por otra

![Captura: C03_arrancarFirefoxURL.java](<../Recursos/Imagenes/UT1-Aula/mceclip5.png>)

*Código visible en la captura (versión en el proyecto `tm01a_Procesos`: `C03_arrancarFirefoxURL.java`):*

```java
public class C03_arrancarFirefoxURL {

    public static void main(String[] args) {
        try {
            // create a new process
            System.out.println("Creating Process...");
// a firefox le pasamos una URL

            Process p = Runtime.getRuntime().exec("C:\\Archivos de programa\\Mozilla Firefox\\firefox.exe" +
                    " " +
                    "http://motos.coches.net/default.aspx");


//          Process p = Runtime.getRuntime().exec("firefox" + " " + "http://motos.coches.net/default.aspx");

            System.out.println("Terminando.");

        } catch (Exception ex) {
            ex.printStackTrace();
        }

    }
```

### WaitFor()

El waitfor() es una instrucción que pone en espera al proceso hasta que acabe el otro proceso (concretamente el hilo que ejecuta la instrucción, pero esto lo veréis mejor el siguiente tema).

![Captura: C04_waitForNotepad.java](<../Recursos/Imagenes/UT1-Aula/mceclip6.png>)

*Fragmento visible en la captura (líneas 9-21; versión en el proyecto `tm01a_Procesos`: `C04_waitForNotepad.java`):*

```java
// Creamos un proceso
            System.out.println("Creating Process...");
            Process p = Runtime.getRuntime().exec("notepad.exe");
//          Process p = Runtime.getRuntime().exec("gedit");

// waitFor() espera hasta que p finalice
            System.out.println("Waiting over. Esperando.");
            p.waitFor();

// fin de ejecución
            System.out.println("FIN.");
```

### Matar un proceso

Aunque existe la forma de matar un proceso, **NO deberíais hacerlo nunca**, solo en casos de emergencia que nunca se darán durante el curso/exámenes, todo proceso debería salirse de forma natural y es **deber** del programador que los programas finalicen de forma adecuada.

![Captura: C07_destroyProcess.java](<../Recursos/Imagenes/UT1-Aula/mceclip7.png>)

*Fragmento visible en la captura (líneas 21-32; versión en el proyecto `tm01a_Procesos`: `C07_destroyProcess.java`):*

```java
// espera 2 segundos
            System.out.println("Espero 2 segundos ...");
            p.waitFor(2, TimeUnit.SECONDS);
// en hilos equivalente :       Thread.sleep(2000);

            System.out.println("Destruyo el proceso.");
            p.destroy();

            System.out.println("FIN");

        } catch (Exception ex) {
            ex.printStackTrace();
```

### Código de retorno

Algunos procesos al finalizar devuelven un código de retorno, a veces es necesario para tomar decisiones (como por ejemplo el programa no ha acabado de forma satisfactoria y otro programa debe actuar en consecuencia). Ejemplo:

![Captura: C08_ProcessExitCode.java](<../Recursos/Imagenes/UT1-Aula/mceclip8.png>)

*Fragmento visible en la captura (líneas 20-32; versión en el proyecto `tm01a_Procesos`: `C08_ProcessExitCode.java`):*

```java
            System.out.println("Esperando.");

            p.waitFor();

// proceso finalizado
// código de retorno
            p.exitValue();
            System.out.println("Proceso fin  código valor: " + p.exitValue());
        } catch (IOException | InterruptedException ex) {
        }

    }
}
```

### Entorno de ejecución de un proceso

Para poder realizar comandos y ejecutar procesos es necesario saber el entorno donde estamos (no es lo mismo los comandos de windows que de ubuntu o MAC). Por ello os adjunto un código ejemplo para poder saber más:

![Captura: C09_systemEntorno.java](<../Recursos/Imagenes/UT1-Aula/mceclip9.png>)

*Código visible en la captura (versión en el proyecto `tm01a_Procesos`: `C09_systemEntorno.java`):*

```java
package pkg01_Aplicaciones;

import java.util.Collection;
import java.util.Iterator;
import java.util.Map;

public class C09_systemEntorno {

    public static void main(String args[]) {

// pares de valores : variable de entorno y valor
        Map<String, String> mp = System.getenv();
        for (String key : mp.keySet()) {
            String value = mp.get(key);
            System.out.println(key + " -------- " + value);
        }

        System.out.println("\n\n");
```

Con una salida similar a esta:

![Captura: salida de C09_systemEntorno en Windows](<../Recursos/Imagenes/UT1-Aula/mceclip11.png>)

*Salida visible en la captura:*

```text
run:
configsetroot -------- C:\WINDOWS\ConfigSetRoot
USERDOMAIN_ROAMINGPROFILE -------- LAPTOP-R61U6D12
LOCALAPPDATA -------- C:\Users\profesor\AppData\Local
PROCESSOR_LEVEL -------- 6
USERDOMAIN -------- LAPTOP-R61U6D12
FPS_BROWSER_APP_PROFILE_STRING -------- Internet Explorer
LOGONSERVER -------- \\LAPTOP-R61U6D12
SESSIONNAME -------- Console
ALLUSERSPROFILE -------- C:\ProgramData
PROCESSOR_ARCHITECTURE -------- AMD64
PSModulePath -------- C:\Program Files\WindowsPowerShell\Modules;C:\WINDOWS\system32\…
SystemDrive -------- C:
OneDrive -------- C:\Users\profesor\OneDrive
QT_DEVICE_PIXEL_RATIO -------- auto
APPDATA -------- C:\Users\profesor\AppData\Roaming
USERNAME -------- profesor
```

### Process Builder

Es posible que deseemos encadenar múltiples cadenas de caracteres que representan múltiples comandos y sus parámetros, lamentablemente la clase Process tiende a fallar a la hora de parsear dichas cadenas, por ello se propone usar esta clase para solventar dicho problema

![Captura: C10_processBuilder.java](<../Recursos/Imagenes/UT1-Aula/mceclip12.png>)

*Fragmento visible en la captura (líneas 23-34; versión en el proyecto `tm01a_Procesos`: `C10_processBuilder.java`):*

```java
// ProcessBuilder permite un entorno de ejecución de proceso p no heredado :
//
// creo el proceso
//          ProcessBuilder pB = new ProcessBuilder("gedit", "");
            ProcessBuilder pB = new ProcessBuilder("notepad", "");
// modifico el entorno de ejecución del proceso pB
// ..
// ..
// arranco el proceso
            Process p = pB.start();

            System.out.println("Esperando.");
```

### Documentación

Adjunto links de la documentación oficial para profundizar:

- [https://docs.oracle.com/javase/6/docs/api/java/lang/Process.html](https://docs.oracle.com/javase/6/docs/api/java/lang/Process.html)
- [https://docs.oracle.com/javase/6/docs/api/java/lang/Runtime.html](https://docs.oracle.com/javase/6/docs/api/java/lang/Runtime.html)
- [https://docs.oracle.com/javase/6/docs/api/java/lang/ProcessBuilder.html](https://docs.oracle.com/javase/6/docs/api/java/lang/ProcessBuilder.html)
