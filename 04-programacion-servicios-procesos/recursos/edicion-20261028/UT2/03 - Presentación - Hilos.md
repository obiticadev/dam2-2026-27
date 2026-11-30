# Presentación — Hilos (Capítulo 3, Iñaki Martín)

[Inicio](<../LEEME.md>) · [UT2 del aula](<01 - Apuntes del aula - Hilos.md>) · [Teoría FP a distancia](<02 - Programación multihilo - FP a distancia.md>) · [Ejercicios](<04 - Ejercicios de hilos.md>)

> **Procedencia.** Transcripción revisada del PDF «🏛 PROCESOS_c03 Hilos» (66 diapositivas de Keynote, 31/03/2023), publicado en el aula como «Tema 2_Presentación». Autor: © Iñaki Martín, licencia Creative Commons Reconocimiento-NoComercial-SinObraDerivada 4.0 Internacional. Cada diapositiva se reproduce como imagen completa (diagramas, colores y llamadas incluidos) y, debajo, su texto y su código transcritos. Se ha eliminado la marca de agua «© Iñaki Martín» repetida en diagonal.
>
> **Fidelidad.** El texto y el código se conservan como en el original, con sus erratas («Progamación», «Palelismo», «sinchronized», «notity», `public void synchronized`, «Burrer King»…). Donde el original es incompleto o incorrecto (por ejemplo, `poner()` sin `buffer.add(...)` en la diapositiva 41, o el segundo «Indeterminismo» de la diapositiva 5) no se ha corregido aquí: las aclaraciones están en Obsidian, fuera del texto docente.

## Índice

- [1. Portada](#diapositiva-1--portada)
- [2. Parte 1: Hilos](#diapositiva-2--parte-1-hilos)
- [3. Hilos](#diapositiva-3--hilos)
- [4. Estados y operaciones con hilos](#diapositiva-4--estados-y-operaciones-con-hilos)
- [5. GUIA : Definiciones importantes](#diapositiva-5--guia--definiciones-importantes)
- [6. GUIA : Definiciones importantes](#diapositiva-6--guia--definiciones-importantes)
- [7. GUIA : Definiciones importantes](#diapositiva-7--guia--definiciones-importantes)
- [8. Comportamiento de los hilos](#diapositiva-8--comportamiento-de-los-hilos)
- [9. Crear y arrancar hilos](#diapositiva-9--crear-y-arrancar-hilos)
- [10. Métodos de Thread](#diapositiva-10--métodos-de-thread)
- [11. Dando nombre a los hilos](#diapositiva-11--dando-nombre-a-los-hilos)
- [12. Ejercicios: crear hilos con Thread](#diapositiva-12--ejercicios-crear-hilos-con-thread)
- [13. Ejercicios: crear hilos con Runnable usando Runnable](#diapositiva-13--ejercicios-crear-hilos-con-runnable-usando-runnable)
- [14. Ejercicios: hilos con Thread y constructor y start en el constructor](#diapositiva-14--ejercicios-hilos-con-thread-y-constructor-y-start-en-el-constructor)
- [15. Ejercicios: hilos con Runnable y constructor y start en el constructor](#diapositiva-15--ejercicios-hilos-con-runnable-y-constructor-y-start-en-el-constructor)
- [16. PRUEBA: Comparando Tiempos de una tarea con y sin hilos](#diapositiva-16--prueba-comparando-tiempos-de-una-tarea-con-y-sin-hilos)
- [17. Parar hilos](#diapositiva-17--parar-hilos)
- [18. Parar hilos](#diapositiva-18--parar-hilos)
- [19. Métodos para algunos trucos](#diapositiva-19--métodos-para-algunos-trucos)
- [20. Ejercicios: Ejemplo de hilos con join](#diapositiva-20--ejercicios-ejemplo-de-hilos-con-join)
- [21. Volatile](#diapositiva-21--volatile)
- [22. Parte 2: Sincronización - Monitores](#diapositiva-22--parte-2-sincronización---monitores)
- [23. Sincronización de hilos](#diapositiva-23--sincronización-de-hilos)
- [24. Sincronización de hilos](#diapositiva-24--sincronización-de-hilos)
- [25. Sincronización de hilos](#diapositiva-25--sincronización-de-hilos)
- [26. Sincronización de hilos](#diapositiva-26--sincronización-de-hilos)
- [27. Ejercicios: Ejemplo monitor con inconsistencia de datos](#diapositiva-27--ejercicios-ejemplo-monitor-con-inconsistencia-de-datos)
- [28. Cierres de un objeto](#diapositiva-28--cierres-de-un-objeto)
- [29. Métodos sincronizados](#diapositiva-29--métodos-sincronizados)
- [30. Ejercicios: Ejemplo monitor con inconsistencia de datos](#diapositiva-30--ejercicios-ejemplo-monitor-con-inconsistencia-de-datos)
- [31. Bloques sincronizados](#diapositiva-31--bloques-sincronizados)
- [32. Ejercicios: Ejemplos comparativa de mátodos/bloques sincronizados](#diapositiva-32--ejercicios-ejemplos-comparativa-de-mátodosbloques-sincronizados)
- [33. Comunicación entre threads (I)](#diapositiva-33--comunicación-entre-threads-i)
- [34. ESPECIAL: Por que usar un bucle while envolviendo la llamada a wait()](#diapositiva-34--especial-por-que-usar-un-bucle-while-envolviendo-la-llamada-a-wait)
- [35. Ejercicios: Ejemplo de exclusión simple: programa que no funciona](#diapositiva-35--ejercicios-ejemplo-de-exclusión-simple-programa-que-no-funciona)
- [36. Ejercicios: Ejemplo de programa que no funciona bien, pero con Monitor](#diapositiva-36--ejercicios-ejemplo-de-programa-que-no-funciona-bien-pero-con-monitor)
- [37. Ejercicios: Ejemplo de programa que ya funciona bien, con Monitor y wait/notify](#diapositiva-37--ejercicios-ejemplo-de-programa-que-ya-funciona-bien-con-monitor-y-waitnotify)
- [38. Parte 3: Productor-Consumidor](#diapositiva-38--parte-3-productor-consumidor)
- [39. Productor-Consumidor](#diapositiva-39--productor-consumidor)
- [40. Los Guarded Blocks (Bloques vigilados)](#diapositiva-40--los-guarded-blocks-bloques-vigilados)
- [41. Ejercicios: Ejemplo de productor-consumidor ( 1 )](#diapositiva-41--ejercicios-ejemplo-de-productor-consumidor--1)
- [42. Ejercicios: Ejemplo de productor-consumidor ( 2 )](#diapositiva-42--ejercicios-ejemplo-de-productor-consumidor--2)
- [43. Parte 4: Semáforos](#diapositiva-43--parte-4-semáforos)
- [44. Semáforos](#diapositiva-44--semáforos)
- [45. Semáforos y Semáforos Mutex](#diapositiva-45--semáforos-y-semáforos-mutex)
- [46. Semáforos y Semáforos Mutex](#diapositiva-46--semáforos-y-semáforos-mutex)
- [47. Semáforos y Semáforos Mutex](#diapositiva-47--semáforos-y-semáforos-mutex)
- [48. Semáforos y Semáforos Mutex](#diapositiva-48--semáforos-y-semáforos-mutex)
- [49. Ejercicios: Burrer King Drive in       ( Version semáforos )](#diapositiva-49--ejercicios-burrer-king-drive-in--------version-semáforos)
- [50. Ejercicios: Ejemplo de Semáforo con varios permisos ( 1 )](#diapositiva-50--ejercicios-ejemplo-de-semáforo-con-varios-permisos--1)
- [51. Ejercicios: Ejemplo de Semáforo con varios permisos  ( 2 )](#diapositiva-51--ejercicios-ejemplo-de-semáforo-con-varios-permisos---2)
- [52. Ejercicios: Ejemplo de Semáforo con varios permisos  ( 3 )](#diapositiva-52--ejercicios-ejemplo-de-semáforo-con-varios-permisos---3)
- [53. Ejercicios: Ejemplo de Semáforo con varios permisos  ( 4 )](#diapositiva-53--ejercicios-ejemplo-de-semáforo-con-varios-permisos---4)
- [54. Ejercicios: Ejemplo de Semáforos: Parking . Versión 1](#diapositiva-54--ejercicios-ejemplo-de-semáforos-parking--versión-1)
- [55. Ejercicios: Ejemplo de Semáforos: Parking .  Versión 2](#diapositiva-55--ejercicios-ejemplo-de-semáforos-parking---versión-2)
- [56. Parte 5: Interrupciones](#diapositiva-56--parte-5-interrupciones)
- [57. Interrupciones](#diapositiva-57--interrupciones)
- [58. Interrupciones](#diapositiva-58--interrupciones)
- [59. Ejercicios: Ejemplos de interrupciones ( 1 )](#diapositiva-59--ejercicios-ejemplos-de-interrupciones--1)
- [60. Ejercicios: Ejemplos de interrupciones ( 2 )](#diapositiva-60--ejercicios-ejemplos-de-interrupciones--2)
- [61. Parte 6: Thread Groups](#diapositiva-61--parte-6-thread-groups)
- [62. Grupos de Hilos (Thread Groups)](#diapositiva-62--grupos-de-hilos-thread-groups)
- [63. Apéndices: Temas avanzados y anexos](#diapositiva-63--apéndices-temas-avanzados-y-anexos)
- [64. Temas avanzados : Hilos demonio y con Excepciones Controladas (1)](#diapositiva-64--temas-avanzados--hilos-demonio-y-con-excepciones-controladas-1)
- [65. Temas avanzados : Hilos demonio y con Excepciones Controladas (2)](#diapositiva-65--temas-avanzados--hilos-demonio-y-con-excepciones-controladas-2)
- [66. Temas avanzados : Métodos de Object para Threads](#diapositiva-66--temas-avanzados--métodos-de-object-para-threads)

---

## Diapositiva 1 — Portada

![Diapositiva 1](<../Recursos/Imagenes/UT2-Presentacion/diapositiva-01.jpg>)

**TEMARIO DE CURSO · PROGRAMACIÓN SERVICIOS Y PROCESOS**

**CAPÍTULO 3 — HILOS**

© Iñaki Martín. Este obra está bajo una licencia de Creative Commons Reconocimiento-NoComercial-SinObraDerivada 4.0 Internacional.

## Diapositiva 2 — Parte 1: Hilos

![Diapositiva 2](<../Recursos/Imagenes/UT2-Presentacion/diapositiva-02.jpg>)

Separador de sección: **Parte 1 — HILOS**.

## Diapositiva 3 — Hilos

![Diapositiva 3](<../Recursos/Imagenes/UT2-Presentacion/diapositiva-03.jpg>)

**Procesos vs Hilos (Threads o Hebras)**

- Hemos visto en el capitulo anterior que un **proceso es simplemente un programa en ejecución**. Y que puede haber varios procesos ejecutados a la vez (concurrentemente). En el estudio de la concurrencia, es difícil distinguir entre los conceptos de **procesos** e **hilos**. Estas son la definiciones de ambos y sus diferencias:
  - **Proceso**: Programa en ejecución
  - **Hilo**: Ejecución específica de un proceso. Un proceso puede tener un hilo único, o abrirse a su vez en varias ejecuciones en paralelo, esto es, en varios hilos
- Diferencia hilos / procesos:

| PROCESOS | HILOS (THREADS) |
|---|---|
| Se conocen como procesos **pesados** (heavy) | También conocidos como procesos **ligeros** (lightweight) |
| Cada proceso dispone de **su propio entorno de ejecución** con sus propios recursos y espacio de **memoria** (o imagen de memoria). Dos proceos, pues, no comparten memoria ni recursos | Los threads creados en el mismo proceso comparten el entorno de ejecución (en particular, la memoria) |
| El **cambio entre procesos es lento** | El cambio de un thread en ejecución por otro (**el cambio de contexto), es mas rápido** que entre procesos |
| Se suelen identificar con **programas** o **aplicaciones** | Los threads existen **dentro de un proceso**. Podemos decir que los procesos contienen al menos un thread |
| El SSOO es el encargado de su gestión | El SSOO es el encargado de su gestión |

> **Espacio o imagen de memoria**
>
> - Cada proceso tiene asignada su propia zona de memoria, independiente del resto de procesos. Incluso si se trata de procesos hijos de otro proceso, esto es, procesos iniciados desde otro proceso -llamado padre-, hijos y padres tienen zonas independientes de memoria. Esta zonas propias se llaman **espacio o imagen de memoria**
> - Aun y así, varios procesos pueden compartir información entre sí. Esta información se almacena en la **memoria compartida**

## Diapositiva 4 — Estados y operaciones con hilos

![Diapositiva 4](<../Recursos/Imagenes/UT2-Presentacion/diapositiva-04.jpg>)

**Estados de un hilo**

*Transcripción del diagrama de la diapositiva:*

| Desde | Operación / evento | Hacia |
|---|---|---|
| — | `new Thread()` | NEW (nuevo) |
| NEW (nuevo) | `start()` | RUNNABLE (disponible) |
| RUNNABLE (disponible) | decisión S.O. | RUNNING (en ejecución) |
| RUNNING (en ejecución) | `yield()` / decisión S.O. | RUNNABLE (disponible) |
| RUNNING (en ejecución) | `wait()`, `synchronized / lock()`, `sleep()` | WAITING (espera) / BLOCKED (bloqueado) / SLEEPED (dormido) |
| WAITING / BLOCKED / SLEEPED | `notify() /notifyAll()`, `fin synchronized / unlock()`, `fin de sleep()` | RUNNABLE (disponible) |
| RUNNING (en ejecución) | `fin de run()` | DEAD (muerto) |

- **Nuevo:** (New): El objeto Thread se ha creado, pero todavía no se ha realizado la llamada correspondiente para ejecutarlo (no se ha llamado al metodo start () )
- **Runnable**: Se ha llamado al método start (), con lo que el hilo es elegible para ejecutarse, pero el planificador del SO no lo ha seleccionado aun.
- **Running:** (en ejecución) El thread se ha seleccionado por el planificador y está ejecutando el método run ().
- **Waiting**/**blocked**/**sleeping**: El thread está vivo, se estaba ejecutando, pero momentáneamente no esta elegido para ejecutarse por el planificador (el hilo esta parado por alguna razón, que luego veremos cuales son).
- **Muerto:** (Dead): La ejecución del hilo se ha completado, o run() se ha completado.

> **La sala de espera del dentista....**
>
> - Se pueden comparar los hilos como un grupo de personas que van a visitar al dentista
> - Los hilos creados van a parar a la "sala de espera" (runnable) a espera de que el Sistema Operativo llame a uno de ellos, que pasa a la "sala de trabajo" (running). Cuando el Sistema Operativo decide cambiar el hilo que esta trabajando, manda al que esta en la "sala de trabajo" nuevamente a la "sala de espera", y coge otro hilo de la "sala de espera" para que pase a la "sala de trabajo".
> - Puntualmente, algún hilo puede ser "castigado" (por un sleep, un wait, etc), y entonces, pasa directamente a la "sala de castigo", donde cumple su castigo hasta que vuelve a estar activo. Y cuidado, no vuelve a la "sala de trabajo", **siempre**, desde la "sala de castigo" **se vuelve a la "sala de espera"**, a esperar a que el Sistema Operativo decida en el futuro en algún momento volver a darle paso a la "sala de trabajo".
> - Cuando un hilo termina su ejecución, pasa al estado de "muerto", de donde no se puede ya recuperar su ejecución.

## Diapositiva 5 — GUIA : Definiciones importantes

![Diapositiva 5](<../Recursos/Imagenes/UT2-Presentacion/diapositiva-05.jpg>)

**Definiciones importantes**

**Progamación secuencial**

- Es la ejecución secuencial de una lista de instrucciones (una instrucción detras de otra)

**Progamación concurrente (concurrencia o multitarea)**

- Es la ejecución de varios proceso o hilos a la vez. Puede implicar que hay un solo procesador compartido por varios procesos/hilos, o varios procesadores compartiendo por varios procesos/hilos

**Palelismo**

- Es el efecto de ejecutar estrictamente a la vez varios hilos o procesos. Para ello se exige la existencia de más de un procesador, así cada core puede ejecutar en paralelo un proceso/hilo

**Interacción**

- Los procesos pueden comunicarse entre si, pasandose información entre ellos o compartiendo zonas de datos.

**Indeterminismo**

- Los procesos tienen ejecuciones no controladas por ellos, sino por el Sistema Operativo, así que cuando los hilos compartan acceso a un mismo dato, de cada posible ejecución se podrán obtener resultados diferentes

**Multiproceso**

- Varios procesos comparten uno o más procesadores

**Multiprogramming**

- Cada uno de los procesos tiene su propio procesador y se comunican mediante memoria compartida

**Indeterminismo**

- Cada uno de los procesos tiene su propio procesador, pero se comunican mediante una red de comunicaciones (realmente, cada procesador se encuentra en un ordenador diferente conectados en una red)

## Diapositiva 6 — GUIA : Definiciones importantes

![Diapositiva 6](<../Recursos/Imagenes/UT2-Presentacion/diapositiva-06.jpg>)

**Operación atómica**

- Una operación atómica es una **operación indivisible.** Se realiza de manera **completa por un mismo proceso,**

**sin permitir que ningún otro proceso le interrumpa hasta que termina** (o poder deshacerse de manera completa en caso de fallar o ser interrumpidas)

- Si un proceso inicia una operación atómica, ningún otro puede realizar ninguna acción hasta que éste haya terminado. Ningún proceso puede acceder a la información modificada hasta que no se haya completado la operación atómica

Evidentemente, solo se bloquean otros procesos que compartan información o código de ejecución Si son dos procesos totalmente independientes, pueden ejecutarse a la vez sin atomicidad

- Una operación se puede ejecutar atómicamente por que:
  - es en si mismo una operación única en el procesador: Se ejecuta de una vez por un proceso sin que nadie le interrumpa. Pero no nos confiemos, porque se puede pensar que algo tan simple como x=x+1 es atómico, pero no lo es.

Realmente, para que el ordenador realice la instruccion x= x + 1, hay que ejecutar 4 instrucciones en el procesador:

i0: load x          	 (guardar el valor de X en el registro de suma) i1: const 1       	 (guardar el valor 1en el registro de acumulador) i2: add             	 (sumar los valores de los dos registros) i3: store x        	 (guardar el resultado de la suma en la variable X) así pues, para hacer x=x+1 se hacen realmente 4 instrucciones, y no se puede garantizar que un proceso las realice todas sin que otro proceso le interrupa a medias de acabar las 4

Además, una simple operacion de leer, o asignar valor a una variable, puede no ser atómica:

- Son atómicas las lecturas o asignación de variables por referencia, o de todos los tipos primitivos menos long y double.
- Son atómicas las lecturas o asignación de cualquier variable declarada volatile, incluso de todos los tipos long y double.
- No son atómicas las lecturas o asignación de variables de los tipos primitivos long y double
  - por que se usan mecanismos que controlen la atomicidad por programación, por ejemplo, controlando el acceso a una sección por sincronización. En estos casos, la operación puede perfectamente estar formadas por una o varias instrucciones

## Diapositiva 7 — GUIA : Definiciones importantes

![Diapositiva 7](<../Recursos/Imagenes/UT2-Presentacion/diapositiva-07.jpg>)

**Sección crítica**

- Se denomina **sección crítica** a una parte del código que se desea que **solo un hilo pueda ejecutar cada vez**.

Cuando un proceso está ejecutando su sección crítica, ningún otro proceso puede ejecutar la misma sección crítica

- En esta sección suele accederse a variables y recursos compartidos.
- Desde otro proceso se ven como si fueran una única instrucción (una operación atómica).

Esto quiere decir que si un proceso entra a ejecutar una sección crítica en la que se accede a unas variables compartidas, entonces otro proceso no puede entrar a ejecutar una región crítica en la que acceda a variables compartidas con el anterior, obligando así a una ejecución concurrente

**Exclusión mutua**

- Las secciones críticas se deben **mutuo excluir**.
- Para conseguir dicha exclusión se deben implementar protocolos software que impidan o el acceso a una sección crítica mientras está siendo utilizada por un proceso (**sincronización**, **semáforos**, **monitores**,

**cerrojos**...)

## Diapositiva 8 — Comportamiento de los hilos

![Diapositiva 8](<../Recursos/Imagenes/UT2-Presentacion/diapositiva-08.jpg>)

**Comportamiento de los hilos**

- Los **programas** que se han visto en el curso **hasta ahora** se **iniciaban** normalmente en un método **main**()
- La **ejecución** del programa **era secuencial**, con métodos, bucles o condicionales, pero cada instrucción esperaba al fin de la anterior, en una sola linea de ejecución.
- Sin embargo, se puede decir a la ejecución principal que, en un momento dado, **construya un hilo y lo lance**, con lo que **se produce una ejecución en paralelo**, del programa principal, y el hilo creado.
- Siendo más exactos, **el programa principal es un hilo en sí mismo**. Por lo tanto, hasta ahora había programas con un solo hilo (sin concurrencia con nadie) y ahora, tendremos que **el hilo principal puede lanzar** a ejecutarse

**hilos** (tantos como se quiera) que **se ejecutan a la vez que él**, y en **paralelo**.

- Si solo existe un procesador, y varios hilos, **el sistema operativo va alternando a cada hilo en el procesador** para que todos trabajen. Incluso cuando hay muchos procesadores, el S.O, sigue decidiendo que hilo y durante cuanto tiempo esta en cada procesador
- ¿**Qué hilo** tiene **prioridad**? ¿**Cuánto tiempo** esta cada hilo en el procesador? Todo ello es **decisión del S.O.** y es **impredecible** para el usuario. El S.O. decide que hilo trabaja un rato, cuando para este, cuando comienza otro, cuanto esta cada uno parado, cuanto en ejecución.. y cada vez lo hace de modo distinto

## Diapositiva 9 — Crear y arrancar hilos

![Diapositiva 9](<../Recursos/Imagenes/UT2-Presentacion/diapositiva-09.jpg>)

**Crear hilos y arrancarlos**

- Se puede usar **dos** mecanismos para arrancar un hilo;
  - **Creando un clase que implemente Runnable**
- La clase a crear debe implementar Runnable
- Debe tener un método **public void run(){…}**  que llevará el

```java
class ClaseConMiHilo implements Runnable{
    @Override
    public void run() {
       // aqui se incluye lo que se vaya a
       // ejecutar concurrentemente
    }
}
```

código que se ejecutará al llamar al hilo

- La clase que lanza los hilos lo hace así:

```java
ClaseConMiHilo objetoCCMH= new ClaseConMiHilo();   // Creo un objeto de la clase que será mi hilo
Thread objetoThread= new Thread(objetoCCMH);   // Creo un hilo con el objeto de la clase
anterior
objetoThread.start();   // arranco el hilo creado
```

  - **Creando un clase que extienda Thread**
- La clase a crear debe extender Thread
- Debe tener un método **public void run(){…}**  que llevará el

```java
class ClaseConMiHilo extends Thread{
    @Override
    public void run() {
       // aqui se incluye lo que se vaya a
       // ejecutar concurrentemente
    }
}
```

código que se ejecutará al llamar al hilo

- La clase que lanza los hilos lo hace así:

```java
ClaseConMiHilo objetoCCMH= new ClaseConMiHilo();   // Creo un objeto de la clase que será mi hilo
objetoCCMH.start();   // arranco el hilo creado
```

- ¿Cuál es mejor de las dos? Son casi iguales en la práctica. **Extender de Thread es más rápido** y fácil de usar, pero limita a que las clases creadas así **no pueden extender de más clases** (pues ya extienden de Thread). Por ello, normalmente se prefiere el uso de Runnable.

**CUIDADO, en ambos casos, no se debe llamar a ejecutar el método run(). Si se ejecuta run() , se hace lo que tenga el método run() pero no como un hilo, sino como un método secuencial normal.**

**Si se desea que sea un hilo en paralelo, se usa start(), que a su vez, llama al método run()**

## Diapositiva 10 — Métodos de Thread

![Diapositiva 10](<../Recursos/Imagenes/UT2-Presentacion/diapositiva-10.jpg>)

**Métodos de la clase Thread**

| Clase | Devuelve | Métodos | Descripción |
|---|---|---|---|
| Thread | void | `run()` | Método que se ejecuta si se llama al método start() de un hilo que implemente la interfaz Runnable. Si se llama a run() directamente, se ejecuta su código pero no como hilo, no concurrentemente, sino como un método secuencias normal. run() se invoca concurrentemente si se hace por medio de una llamada al método start() |
| Thread | static Thread | `currentThread()` | Devuelve una referencia al objeto hilo que se está ejecutando actualmente. Por ejemplo, puede usarse para conocer atributos del hilo actual, como el nombre, de este modo: `Thread.currentThread().getName()` |
| Thread | void | `interrupt()` | Envia una interrupcion al hilo sobre el que se ejecuta el método. Activa el interrupt status |
| Thread | static boolean | `interrupted()` | informa de si el hilo ha sido interrumpido. Desactiva el interrupt status |
| Thread | static boolean | `isInterrupted()` | informa de si el hilo ha sido interrumpido. No modifica el interrupt status |
| Thread | void | `sleep( long miliseconds )` | El hilo queda suspendido en espera durante el tiempo indicado. **Puede lanzar InterruptedException** |
| Thread | void | `setName( String nombre )` | Cambia el nombre del objeto Thread |
| Thread | void | `getName( String nombre )` | Devuelve el nombre del objeto Thread |
| Thread | void | `setDaemon()` | Indica que el hilo es un demonio |
| Thread | boolean | `isDaemon()` | Devuelve true si el hilo sobre el que se pregunta es un demonio |
| Thread | static void | `yield()` | Provoca que el hilo donde se ejecute esta orden vuelva al estado Runnable. Se puede ejecutar como metodo estatico. Que vuelva a Runnable no garantiza que no sea nuevamente elegido para Running |
| Thread | boolean | `isAlive()` | Devuelve true si está vivo, es decir, si no ha terminado el método run() en su ejecución. Se puede usar por ejemplo para saber si un hilo ha finalizado o no su ejecución antes de trabajar con él. |
| Thread | | `setPriority(integer)` | Da una prioridad al hilo. El valor va de 0 a 10, siendo 10 la máxima prioridad. Algunas máquinas virtuales no son capaces de reconocer 10 valores diferentes de prioridad, y por ello, la clase Thread tiene 3 constantes que definen un rango de prioridades de hilo: `Thread.MIN_PRIORITY` // Corresponde a un valor 1 · `Thread.NORM_PRIORITY` // Corresponde a un valor 5 · `Thread.MAX_PRIORITY` // Corresponde a un valor 10 |

> Cuidado: Hay varios métodos más, stop(), suspend(), resume(), que están obsoletos (deprecated) desde java 1.4 porque pueden tener comportamiento imprevisto. Se desaconseja su uso.

## Diapositiva 11 — Dando nombre a los hilos

![Diapositiva 11](<../Recursos/Imagenes/UT2-Presentacion/diapositiva-11.jpg>)

**Dando nombre a los hilos**

- Como puede ser habitual que una misma clase-hilo genere varios objetos (hilos), puede ser interesante dar nombre a cada hilo par poder identificarlo. Veamos ahora dos tácticas distintas para este problema:

**1.** Usando un atributo propio como nombre. Probablemente la solución mas obvia y directa: Se usa igual si se crean hilos con Thread o con Runnable

```java
class Currante extends Thread {
    String nombre;
    public Currante(String nombre) {
        this.nombre = nombre;
    }

    public void run() {
        System.out.println("Mi nombre es " + nombre);
    }
}
```

```java
public class Main {
    public static void main(String[] args) {
        Currante c = new Currante("Paquito");
        c.start();
        ..............
```

**2.** Usando el propio atributo **name** que tiene cada Thread. Es la solución más elegante (pues usamos recursos ya existentes): No usa igual si se crean hilos con Thread o con Runnable

*El hilo coge en el constructor el nombre:*

```java
public class Main {
    public static void main(String[] args) {
       Paseante pa = new Paseante("Carlitos");
       pa.start();
       ......................

class Paseante extends Thread {
   public Paseante(String nombre) {
        super(nombre);
    }

    public void run() {
        String x = getName());
        System.out.println("Me llamo " + x );
    }
}
```

- El hilo coge en el constructor el nombre y se lo pasa por **super()** a su superclase Thread
- Basta para coger el nombre con usar **getName()**

*El hilo **no** coge el nombre en el constructor:*

```java
public class Main {
    public static void main(String[] args) {
        Paseante pa = new Paseante();
        Thread t = new Thread(pa);
        t.setName("Babieca");
        t.start();
        ......................

class Paseante implements Runnable {
    public void run() {
        String x = Thread.currentThread().getName());
        System.out.println("Me llamo " + x );
    }
}
```

- Cuando se crea el hilo, se le debe dar nombre con **setName()**
- Para recuperar el nombre usamos **Thread.currentThread().getName()**

## Diapositiva 12 — Ejercicios: crear hilos con Thread

![Diapositiva 12](<../Recursos/Imagenes/UT2-Presentacion/diapositiva-12.jpg>)

Usando Thread

```java
// --------------------  CLASE PARA CREAR HILOS
// Extiende Thread
class HebraConThread extends Thread {
   // tiene un método run que será lo que se ejecute al iniciar el hilo con start() desde fuera
    public void run() {
        for (int i = 0; i < 1000; i++) {
            System.out.println("xxxxxxxxx- > Esto es desde la clase HebraConThread");
        }
    }
}
```

*Consola:*

```text
/* — Ejemplo de ejecución del programa:
 * ------> Esto es desde el programa principal
 * ------> Esto es desde el programa principal
 * xxxxxxxxx- > Esto es desde la clase HebraConThread
 * xxxxxxxxx- > Esto es desde la clase HebraConThread
 * xxxxxxxxx- > Esto es desde la clase HebraConThread
 * ------> Esto es desde el programa principal
 * xxxxxxxxx- > Esto es desde la clase HebraConThread
 * xxxxxxxxx- > Esto es desde la clase HebraConThread
 * ...
```

```java
//--------------------  CLASE PRINCIPAL
//La usamos para arrancar la otra clase como un hilo
 class EjemploHiloConThread {
    public static void main(String[] args) {
        // creo un objeto de la otra clase
        HebraConThread objetoHebra = new HebraConThread();
        // arranco el hilo creado
        // CUIDADO, no es objetoThread.run(), pues start() ya inicia el método run()
        objetoHebra.start();
        for (int i = 0; i < 1000; i++) {
            System.out.println("------ > Esto es desde el programa principal");
        }
    }
}
```

## Diapositiva 13 — Ejercicios: crear hilos con Runnable usando Runnable

![Diapositiva 13](<../Recursos/Imagenes/UT2-Presentacion/diapositiva-13.jpg>)

```java
// --------------------  CLASE PARA CREAR HILOS
// implementa Runnable
class HebraConRunnable implements Runnable {
    // tiene un método run que será lo que se ejecute al iniciar el hilo con start() desde fuera
    public void run() {
        for (int i = 0; i < 1000; i++) {
            System.out.println("ooooooooo-> Esto es desde la clase HebraConRunnable");
        }
    }
}
```

*Consola:*

```text
/* — Ejemplo de ejecución del programa:
 * ------> Esto es desde el programa principal
 * ------> Esto es desde el programa principal
 * ooooooooo-> Esto es desde la clase HebraConRunnable
 * oOooooooo-> Esto es desde la clase HebraConRunnable
 * ------> Esto es desde el programa principal
 * ooooooooo-> Esto es desde la clase HebraConRunnable
 * ooooooooo-> Esto es desde la clase HebraConRunnable
 * ...
 */
```

```java
// --------------------  CLASE PRINCIPAL
// La usamos para arrancar la otra clase como un hilo
class EjemploHiloConRunnable {
    public static void main(String[] args) {
        // creo un objeto de la otra clase
        HebraConRunnable objetoHCR = new HebraConRunnable();
        // Creo un hilo con el objeto de la otra clase
        Thread objetoThread= new Thread(objetoHCR);
        // arranco el hilo creado
        // CUIDADO, no es objetoThread.run(), pues start() ya inicia el método run()
        objetoThread.start();
        for (int i = 0; i < 1000; i++) {
            System.out.println("------> Esto es desde el programa principal");
        }
    }
}
```

## Diapositiva 14 — Ejercicios: hilos con Thread y constructor y start en el constructor

![Diapositiva 14](<../Recursos/Imagenes/UT2-Presentacion/diapositiva-14.jpg>)

Usando Thread

```java
// --------- CLASE HILO CON START EN EL CONSTRUCTOR
class MiHiloConThread extends Thread {
    String nombreDeHilo;
    public MiHiloConThread(String pNombreDeHilo) {
        this.nombreDeHilo = pNombreDeHilo;
        start();
    }
```

Es una buena práctica que los hilos tengan al menos un atributo propio que sea su nombre, o algo que los identifique, y también tendrán entonces un constructor para darle valor a dicho atributo.

Lo que es un truco añadido es meter la instrucción start() dentro del constructor, de modo que cuando se crea el objeto, se hace

```java
    public void run() {
```

además el lanzamiento del propio hilo !!!

```java
        Thread t = Thread.currentThread();
        System.out.println(nombreDeHilo + "  acaba de empezar.");
        try {
            Thread.sleep(1000);
        }
        catch (InterruptedException ie) {
            ie.printStackTrace();
        }
        System.out.println(nombreDeHilo + "  ha terminado.");
    }
}
// ---------- CLASE PRINCIPAL
class EjemploConJoin {
    public static void main(String[] args) throws InterruptedException {
        // creo un objeto de la otra clase, y como el constructor lleva dentro el start(),
        // no hace falta hacerlo nuevamente aquí !!
        MiHiloConThread hilo1 = new MiHiloConThread("Hilo UNO");
        MiHiloConThread hilo2 = new MiHiloConThread("Hilo DOS");
        MiHiloConThread hilo3 = new MiHiloConThread("Hilo TRES");
    }
}
```

## Diapositiva 15 — Ejercicios: hilos con Runnable y constructor y start en el constructor

![Diapositiva 15](<../Recursos/Imagenes/UT2-Presentacion/diapositiva-15.jpg>)

```java
// --------- CLASE HILO CON START EN EL CONSTRUCTOR
class MiHiloConRunnable extends Thread {
    String nombreDeHilo;
    Thread threadDelHilo;
```

usando Runnable

Es una buena práctica que los hilos tengan al menos un atributo propio que sea su nombre, o algo que los identifique, y también tendrán entonces un constructor para darle valor a dicho atributo.

```java
    public MiHiloConRunnable(String pNombreDeHilo) {
        this.nombreDeHilo = pNombreDeHilo;
        this.threadDelHilo = new Thread(this, pNombreDeHilo);
        this.threadDelHilo.start();
    }
```

Lo que es un truco añadido es crear tambien en el constructor el objeto Thread para lanzar el propio hilo, y meter la instrucción start() tambien dentro del constructor, de modo que cuando se crea el objeto, se hace además el lanzamiento del propio hilo !!!

```java
    public void run() {
        Thread t = Thread.currentThread();
        System.out.println(nombreDeHilo + "  acaba de empezar.");
        try {
            Thread.sleep(1000);
        }
        catch (InterruptedException ie) {
            ie.printStackTrace();
        }
        System.out.println(nombreDeHilo + "  ha terminado.");
    }
}
// ---------- CLASE PRINCIPAL
class EjemploConJoin {
    public static void main(String[] args) throws InterruptedException {
        // creo un objeto de la otra clase, y como el constructor lleva dentro el start(),
        // y la creación del Thread, no hace falta hacerlo nuevamente aquí !!
        MiHiloConRunnable hilo1 = new MiHiloConRunnable("Hilo UNO");
        MiHiloConRunnable hilo2 = new MiHiloConRunnable("Hilo DOS");
        MiHiloConRunnable hilo3 = new MiHiloConRunnable("Hilo TRES");
    }
}
```

## Diapositiva 16 — PRUEBA: Comparando Tiempos de una tarea con y sin hilos

![Diapositiva 16](<../Recursos/Imagenes/UT2-Presentacion/diapositiva-16.jpg>)

- Este ejemplo busca los números primos que hay entre el 3 y un millón (1.000.000)
- Lo hace con un programa tradicional, comprobando cada número en un bucle que va desde 1 hasta 1000000
- La ejecución de este programa en un ordenador con 6  cores tardó **75** segundos

```java
public class PrimosSinHilos {
    public static void main(String[] args) {
        long tiempoComienzo = System.currentTimeMillis();
        BuscarPrimos p = new BuscarPrimos( 3 , 1000000);
        p.muestraPrimos();
        long tiempoFinal = System.currentTimeMillis();
        long duracion = tiempoFinal - tiempoComienzo;
        System.out.println("Ha tardado " + duracion +" milisegundos");
    }
}
class BuscarPrimos {
    private int inicio, fin;
    public BuscarPrimos(int inicio, int fin) {
        this.inicio = inicio;
        this.fin = fin;
    }
    public void muestraPrimos() {
        for (int i = inicio; i < fin; i++) {
            if (esPrimo(i)) {
                System.out.println(i);
            }
        }
    }
    private boolean esPrimo(int num) {
        for (int i = 2; i < num; i++) {
            if (num % i == 0) return false;
        }
        return true;
    }
}
```

- Este ejemplo tambien busca los números primos que hay entre 3 y un millón (1.000.000)
- Lo hace creando cinco hilos, y los cinco se reparten el trabajo de buscar entre el millón de números: cada hilo busca número en un tramo de 200000 números. El primer hilo busca primos en un bucle que va desde 1 hasta 200000, el segundo hilo,. busca entre 200001 y 400000, etc.
- La ejecución de este programa en un ordenador con 6  cores tardó **24** segundos

```java
public class PrimosConHilos {
   public static void main(String[] args) {
      BuscarPrimosHilo b1 = new BuscarPrimosHilo( 3 , 200000);
      BuscarPrimosHilo b2 = new BuscarPrimosHilo( 200001 , 400000);
      BuscarPrimosHilo b3 = new BuscarPrimosHilo( 400001 , 600000);
      BuscarPrimosHilo b4 = new BuscarPrimosHilo( 600001 , 700000);
      BuscarPrimosHilo b5 = new BuscarPrimosHilo( 800001 , 1000000);
      b1.start();
      b2.start();
      b3.start();
      b4.start();
      b5.start();
    }
}
class BuscarPrimosHilo extends Thread {
    private int inicio, fin;
    public BuscarPrimosHilo(int inicio, int fin) {
        this.inicio = inicio;
        this.fin = fin;
    }
    @Override
    public void run() {
        muestraPrimos();
    }
    public void muestraPrimos() {
        for (int i = inicio; i < fin; i++) {
            if (esPrimo(i)) {
                System.out.println(i);
            }
        }
    }
    private boolean esPrimo(int num) {
        for (int i = 2; i < num; i++) {
            if (num % i == 0) return false;
        }
        return true;
    }
}
```

## Diapositiva 17 — Parar hilos

![Diapositiva 17](<../Recursos/Imagenes/UT2-Presentacion/diapositiva-17.jpg>)

**Actividad entre hilos**

**Poner un hilo en espera**

- Hay dos medios para poner en espera un hilo que está en ejecución:
  - **join()**   Este método **detiene el hilo actual** hasta que termine el hilo sobre el que se llama **join()**`.`

**unObjetoDeOtroHilo.join() ;**

- La ejecución del programa actual se para, hasta que el objeto unObjetoDeOtroHilo termine su ejecución.
- Existe una versión de **join()** que recibe como parámetro un tiempo en milisegundos.

**unHilo.join( tiempoDeEnlace)** significa que el hilo en el que estamos debe esperar a que el hilo “unHilo” termine, pero **si tarda**

**más de los milisegundos indicados**, entonces debe **dejar de esperar,** y vuelve al estado de runnable

- **join()   puede provocar la excepción InterruptedException** si se recibe una interrupción
  - **Thread.sleep(**long milisegs**)**  El hilo que se está ejecutando se suspende durante el número de milisegundos especificado. También **puede provocar la excepción InterruptedException** si se recibe una interrupción. Se puede llamar como método estático de la clase Thread, o como método directo dentro de un hilo si éste extiende de Thread

**Salir de esta de espera a estado Runnable**

- Un hilo en estado de espera puede pasar al estado Runnable (“listo para ejecutarse”) si:
  - Estando en un **sleep** se acaba el tiempo de espera del sleep
  - **Acabe** el hilo al que se está esperando por que se ejecutó una instrucción **join()**
  - Recibe una **interrupción**. (ver más adelante)

## Diapositiva 18 — Parar hilos

![Diapositiva 18](<../Recursos/Imagenes/UT2-Presentacion/diapositiva-18.jpg>)

**Ceder el paso a otro hilo**

- Un hilo puede **ceder el paso a otro hilo**, usando el método **yield()** (

**Thread.yield()** (Se puede llamar como método estático de la clase Thread, o como método directo dentro de un hilo si éste extiende de Thread)

- El efecto que se produce es que **el hilo donde se ejecute esta orden se pasa al estado Runnable**, permitiendo a otros hilos que actúen (aunque el S.O. sigue siendo quien decide cual es el próximo hilo en ejecutarse)
- Sin embargo, el comportamiento de **yield()** difiere algo del S.O. donde se ejecute (Windows, Linux, ...), y mas aun, dentro de las propias versiones de Java (desde la versión 6 sufrió varios cambios importantes).
- No es recomendable su uso, puesto que se puede sustituir por otras instrucciones similares más estandarizadas, como por ejemplo:

**Thread.sleep(0)**

Esta instrucción "duerme" 0 tiempo, lo que a efectos prácticos, deja de estar en running y pasa directamente a runnable

Una diferencia más clara es que sleep() puede reaccionar ante una interrupción, mientras que yield() no.

Ejemplo yield()

```java
// Este hilo cede su paso cada 1000 vueltas del bucle for
class HebraConRunnable implements Runnable {
   public void run() {
        for (int i = 0; i < 100000; i++) {
            if ((i % 1000) == 0) {
                System.out.println(Thread.currentThread().getName() + " cede el control");
                // Aqui, este hilo para su ejecución y cede el paso a otro hilo
                Thread.yield();
            }
        }
    }
}
```

- **no puede como wait() especificar un tiempo de reacción**
- **al revés que wait(), no necesita usarse en una zona synchronized**
- **no termina con una llamada de nadie, ni notify() ni notifyAll()**
- **no puede reaccionar ante una interrupcion**

## Diapositiva 19 — Métodos para algunos trucos

![Diapositiva 19](<../Recursos/Imagenes/UT2-Presentacion/diapositiva-19.jpg>)

**Como suspender la ejecución de un programa**

- Si nos encontramos en la necesidad de tener que suspender durante un tiempo dado la ejecución del programa, se puede usar el método **sleep()** de la clase Thread, método que es estático, por lo que se puede invocar con el nombre de la clase. El parámetro de sleep son los milisegundos que se para la ejecución, por lo que este ejemplo suspende durante 4 segundos:

```java
try {
    System.out.println("Fecha y hora actual" + new Date());
    Thread.sleep(4000);
    System.out.println("Fecha y hora actual" + new Date());
} catch (Exception e) {  e.printStackTrace();  }}
```

**Medir el tiempo de ejecución de un programa**

- Si necesitamos  medir un intervalo de tiempo entre dos puntos del protrama, podemos usar **System.currentTimeMillis()**, que devuelve un long, que representa la hora actual en milisegundos, y comparar dos ejecuciones separadas de este método. Por ejemplo:

```java
try {
    long puntoInicio = System.currentTimeMillis();
    System.out.println("Fecha y hora actual" + new Date());
    Thread.sleep(3000);
    System.out.println("Fecha y hora actual" + new Date());
    long puntoFin = System.currentTimeMillis();
    long dif = puntoFin - puntoInicio;
    System.out.println("La diferencia de tiempo ha sido: "+dif/1000+" segundos");
} catch (Exception e) {  e.printStackTrace();  }
```

**Saber si un hilo esta aún activo**

- Si necesitamos  saber si un hilo que henos lanzado esta aun vivo, podemos usar el método **isAlive()**

```java
 if ( miHilo1.isAlive()  ){
     ....
 }
```

## Diapositiva 20 — Ejercicios: Ejemplo de hilos con join

![Diapositiva 20](<../Recursos/Imagenes/UT2-Presentacion/diapositiva-20.jpg>)

*Hilos con join()*

```java
// --------- CLASE PARA VER COMO SE EJECUTAN HILOS CON JOIN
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
        catch (InterruptedException ie) {
            ie.printStackTrace();
        }
        System.out.println(nombreDeHilo + "  ha terminado.");

    }
}

// ---------- CLASE PRINCIPAL
class EjemploConJoin {

    public static void main(String[] args) throws InterruptedException {

        // creo un objeto de la otra clase
        HebraParaJoin hilo1 = new HebraParaJoin("Hilo UNO");
        HebraParaJoin hilo2 = new HebraParaJoin("Hilo DOS");
        HebraParaJoin hilo3 = new HebraParaJoin("Hilo TRES");

        hilo1.start();
        hilo1.join(); // en primera prueba comentar esta linea
        hilo2.start();
        hilo2.join(); // en primera prueba comentar esta linea
        hilo3.start();
    }
}
```

*Consola:*

```text
/*
 * Ejecucion del programa con las
 * lineas join() comentadas
 * (el resultado es inesperado, este
 * es uno de los posibles ejemplos de
 * ejecucion);
 *
 * Hilo UNO acaba de empezar.
 * Hilo TRES acaba de empezar.
 * Hilo DOS acaba de empezar.
 * Hilo TRES ha terminado.
 * Hilo UNO ha terminado.
 * Hilo DOS ha terminado.
 *
 *
 * Ejecucion del programa con las
 * lineas join() sin comentar ;
 *
 * Hilo UNO acaba de empezar.
 * Hilo UNO ha terminado.
 * Hilo DOS acaba de empezar.
 * Hilo DOS ha terminado.
 * Hilo TRES acaba de empezar.
 * Hilo TRES ha terminado.
 */
```

## Diapositiva 21 — Volatile

![Diapositiva 21](<../Recursos/Imagenes/UT2-Presentacion/diapositiva-21.jpg>)

**Volatile**

- **volatile** se usa en el tratamiento de atributos en hilos. No debe confundirse con **synchronized**, que es uno de los mecanismos de sincronización básicos de Java.
- **volatile** se usa **sobre los atributos** de los objetos para indicar al compilador que **no queremos guardar una**

**copia local del valor para cada Thread** a modo de **caché**, sino que queremos que los valores de todos los

**Threads** estén sincronizados en todo momento, ya que es posible que dicho atributo vaya a ser modificado por varios **Threads** de forma simultánea y asíncrona, y queremos, **asegurar así la visibilidad del valor siempre**

**actualizado**, a costa de un pequeño impacto en el rendimiento.

En la mayoría de los procesadores modernos, las solicitudes de escritura no se aplican inmediatamente después de su emisión. De hecho, **los procesadores tienden a poner en cola esas escrituras en un búfer de escritura especial**. Después de un tiempo, aplican esas escrituras a la memoria principal de una vez.

- **volatile** es más simple y más sencillo que **synchronized**, lo que implica también un mejor rendimiento. Sin embargo volatile, a diferencia de **synchronized**, **no proporciona atomicidad**, lo que puede hacer que sea más complicado de utilizar.
- Esto es, un atributo que sea **volatile**, **puede efectuar operaciones no atomices** sin control de sincronismo.
- Una operación como el incremento, por ejemplo, no es atómica (la operación se divide en realidad en 3 instrucciones distintas: primero se lee la variable, después se incrementa, y por último se actualiza el valor).

Así que un incremento de un atributo **volatile** no puede asegurar que el acceso al dato sea continuo en las tres operaciones sin interferencia de otros hilos.

- Sin embargo, en las operaciones atómicas, **volatile** actúa como un **synchronized**, bloqueando el acceso a la variable (asignacion, lectura, etc)
- Comentar que sobre atributos son primitivos, **sólo** puede usarse **volatile, no synchronized.**
- **Técnicamente hablando, cualquier escritura en un campo volátil ocurre antes de cada**

**lectura posterior del mismo campo**. Esto que puede parecer obvio, con las caches, no es seguro.

## Diapositiva 22 — Parte 2: Sincronización - Monitores

![Diapositiva 22](<../Recursos/Imagenes/UT2-Presentacion/diapositiva-22.jpg>)

Separador de sección: **Parte 2 — SINCRONIZACIÓN - MONITORES**.

## Diapositiva 23 — Sincronización de hilos

![Diapositiva 23](<../Recursos/Imagenes/UT2-Presentacion/diapositiva-23.jpg>)

**Sincronización de hilos**

- Los threads pertenecen al mismo proceso, y pueden acceder a toda la memoria asignada a dicho proceso.
- Usan las variables y objetos del proceso para compartir información.
- Cuando varios **hilos usan** a la vez **objetos compartidos**, **pueden ocurrir** diferentes **problemas**:
  - **Condición de carrera (indeterminismo)**: El resultado de la ejecución de un programa depende del orden en que se ejecuten los hilos, del orden en los que estos se ejecutan. Generalmente, es muy poco predecible.
  - **Inconsistencia** de memoria: Se produce cuando diferentes hilos tienen una visión diferente de lo que debería ser el mismo dato (porque el dato puede haber cambiado sin ser ellos quienes lo han hecho).
  - **Inanición**: Cuando un proceso nunca accede a un recurso debido a que otros hilos siempre toman el control antes que él.
  - **Interbloqueo**: Un hilo está esperando indefinidamente por un evento que solo puede generarse desde otro hilo que está bloqueado.
  - **Bloqueo activo**: Parecido a un interbloqueo, excepto que el estado de los dos procesos envueltos en el bloqueo activo cambia constantemente con respecto al otro.
- La solución a muchos de estos problemas es obligar a que los hilos accedan a datos compartidos de forma ordenada o síncrona, en **exclusión mutua**. Por otro lado, cuando estén ejecutando código que no afecte a datos compartidos, podrán ejecutarse libremente en paralelo, de modo totalmente asíncrono.

## Diapositiva 24 — Sincronización de hilos

![Diapositiva 24](<../Recursos/Imagenes/UT2-Presentacion/diapositiva-24.jpg>)

**Condición de carrera**

- Se da cuando los **hilos se ejecutan sin control de orden alguno**, dejando en el S.O. la decisión de cuál de los hilos se ejecuta en cada momento, y cuanto tiempo ocupa.
- Esto provoca que los hilos acaben en un **orden impredecible**

Hilos con condición de carrera

```java
class CondicionDeCarrera {
    public static void main(String args[]) {
        try {
            HiloConCarrera T1 = new HiloConCarrera("Hilo 1 ");
            HiloConCarrera T2 = new HiloConCarrera("Hilo 2 ");
            T1.start();
            T2.start();
            T1.join();
            T2.join();
        }
        catch (InterruptedException e) {
            e.printStackTrace();
        }
    }
}
```

*Consola:*

```text
/**
 * Ejemplo de ejecución
 * --------------------------------
 * Hilo 1 arranca.
 * Hilo 2 arranca.
 * --Hilo 2 va por el 5
 * --Hilo 1 va por el 5
 * --Hilo 1 va por el 4
 * --Hilo 1 va por el 3
 * --Hilo 1 va por el 2
 * --Hilo 2 va por el 4
 * --Hilo 2 va por el 3
 * --Hilo 2 va por el 2
 * --Hilo 2 va por el 1
 * Hilo 2 ha terminado.
 * --Hilo 1 va por el 1
 * Hilo 1 ha terminado.
 */
```

```java
class HiloConCarrera extends Thread {
    private Thread   t;
    private String   nombre;
    HiloConCarrera(String pnombre) {
        this.nombre = pnombre;
   }
    @Override
    public void run() {
        System.out.println(nombre + " arranca.");
        for (int i = 5; i > 0; i--) {
            System.out.println("--" + nombre + " va por el  " + i);
        }
        System.out.println(nombre + " ha terminado.");
    }
}
```

## Diapositiva 25 — Sincronización de hilos

![Diapositiva 25](<../Recursos/Imagenes/UT2-Presentacion/diapositiva-25.jpg>)

**Exclusión mutua y mecanismos de control**

- Para evitar inconsistencia de datos como los vistos antes, **debemos usar mecanismos de exclusión mutua,** esto es, que un hilo impida el acceso de otro hilo a una sección crítica hasta que no confirme que ha acabado él la ejecución de su propia sección crítica.
- Algunos de los mecanismos de control de exclusión mutua son:
  - Mecanismos de **bloqueo con uso de Lock** .

Todos los objetos Java tienen un bloqueo asociado (**lock,** cerrojo, marca de bloqueo) que puede ser adquirido y liberado mediante el uso de métodos y sentencias de sincronización.

Cuando un hilo accede al objeto, puede hacerse que "obtenga" el lock del objeto. El resto de hilos que intenten acceder al objeto no pueden hacerlo hasta que el primer hilo "libere" el lock del objeto. Esta sincronización fuerza a que la ejecución de los dos hilos sea mutuamente exclusiva en el tiempo.

Algunos de estos mecanismos de control son:

- Monitores
- para acceso excluyente: **synchronized** (en métodos o bloques).

También se puede usar synchronized sin monitores, pero aqui usaremos monitores para mejor explicación

- para exclusión colaborativa: **wait(),  notify(),  notifyAll()..**.
- Semáforos con clase **Semaphore**
- Bloqueo con clases de control java: **Lock**, etc
  - Mecanismos **programados específicamente**: Escritos por el programador especialmente en cada caso:

monitores manuales, semáforos con variables de usuario, invocación de procedimientos remotos, etc.

  - **Paso de mensajes** entre hilos (o procesos)

## Diapositiva 26 — Sincronización de hilos

![Diapositiva 26](<../Recursos/Imagenes/UT2-Presentacion/diapositiva-26.jpg>)

**Monitores**

- Cuando los hilos han de compartir contenido, se puede hacer de varias formas, pero lo más sencillo es crear un **nueva clase que tendrá como atributos los contenidos a compartir.**
- Además, la clase **tendrá tambien todos los métodos necesarios con las operaciones** que hayan de realizar los hilos para **modificar o acceder a la información compartida**
- Esta clases que comparten y controlan la información se llaman **monitores**
- Un **monitor no es un Thread, es una clase normal** a la que acceden los Thread
- Para conseguir que este objeto sea de "acceso seguro", se pueden implementar en él mecanismos de:
  - **Acceso excluyente**, con instrucciones como **sinchronized**
  - **Exclusión colaborativa**, con instrucciones como **wait() y notity()**

## Diapositiva 27 — Ejercicios: Ejemplo monitor con inconsistencia de datos

![Diapositiva 27](<../Recursos/Imagenes/UT2-Presentacion/diapositiva-27.jpg>)

**Ejemplo de monitor con inconsistencia de datos (sin mecanismo alguno de exclusión)**

- Los hilos pueden compartir información, y acceder a la misma de modo concurrente
- Puede darse inconsistencia de datos, si todos acceden a la vez al mismo recurso.

Hilos con monitor sin exclusión

```java
class HilosSincronizados {
    public static void main(String[] args) {
        // creo un objeto de ContenidoCompartido,
        // que compartiran todos los objetos
        Monitor mont = new Monitor();
        MiHilo objetoMiH1 = new MiHilo("Eva", mont );
        MiHilo objetoMiH2 = new MiHilo("Paz", mont);
        MiHilo objetoMiH3 = new MiHilo("Maria", mont);
        objetoMiH1.start();
        objetoMiH2.start();
        objetoMiH3.start();
        try {
            objetoMiH1.join();
            objetoMiH2.join();
            objetoMiH3.join();
        } catch (InterruptedException e) { // no hace nada }
        System.out.println("FINAL:    " + mont.dato);
    }
}
```

```java
class Monitor {
    int dato = 0;
    public void sumarValor() {
        dato = dato + 1;
    }
}
```

*Consola:*

```text
/**
 * Ejemplo de ejecución
 * --------------------
Soy Eva :1
Soy Paz :2
Soy Paz :3
Soy Eva :4
Soy Paz :5
Soy Maria :5
Soy Paz :6
Soy Eva :6
Soy Maria :7
Soy Eva :8
Soy Paz :9
Soy Maria :10
Soy Maria :11
Soy Eva :12
Soy Paz :13
Soy Maria :14
Soy Maria :15
Soy Paz :16
Soy Paz :17
Soy Eva :18
Soy Eva :19
Soy Maria :19
Soy Paz :20
Soy Eva :21
Soy Paz :22
Soy Eva :23
Soy Maria :24
Soy Eva :25
Soy Maria :26
Soy Maria :27
FINAL:    27
 */
```

```java
class MiHilo extends Thread {
    String nombre;
    Monitor mont;
    public MiHilo(String nombre, Monitor mont) {
        this.nombre = nombre;
        this.mont = mont;
    }
    @Override
    public void run() {
        for (int i = 0; i < 10; i++) {
            try {
                Thread.sleep(new Random().nextInt(100));
            } catch (InterruptedException e) { // nada }
            mont.sumarValor();
            System.out.println("Soy " + nombre + ":" + mont.dato);
        }
    }
}
```

**Monitor: clase que tiene como atributo el contenido a compartir Además, la clase tiene tambien todos los métodos necesarios para modificar o acceder a la información compartida Si son 3 hilos accediendo 10 veces a la variable "valor", esta al final debería valer 30, pero vale 27....**

**Eso es por que los hilos acceden a la vez al método sumarValor() Si un hilo (digamos Eva) entra en el método, coge el valor de dato (digamos 5) y antes de sumarle 1, deja de estar en running. Otro hilo pasa a running (digamos Paz), que coge el valor de dato (5) le suma uno y el 6 resultante se lo asigna a dato nuevamente.**

**Ahora deja Paz de estar running, y vuelve Eva a running que continua donde estaba, suma 1 a dato (que para ella valía 5) le da 6, y se lo asigna a dato.**

**Las dos han asignado el mismo numero a dato, con lo que este no se ha incrementado correctamente.**

## Diapositiva 28 — Cierres de un objeto

![Diapositiva 28](<../Recursos/Imagenes/UT2-Presentacion/diapositiva-28.jpg>)

**Monitores para acceso excluyente**

**Cierres de un objeto**

- Todo objeto en Java tiene dos cierres (locks):
  - Su propio cierre (el del propio objeto)
  - El cierre de su propia clase (cierre que comparte con otras instancias de la misma clase)
- Para controlar los cierres, java usa los métodos y bloques synchronized (sincronizados).

| | Sincronizando **métodos** | Sincronizando **bloques** |
|---|---|---|
| Usando el cierre del **propio objeto** | `public synchronized method(){ // sección crítica }` | `synchronized ( this ) { // sección crítica }` |
| Usando el cierre de **otro objeto** | no se puede directamente, hay que hacer una llamada a algun método del otro objeto | `synchronized ( otroobjeto ) { // sección crítica }` |
| Usando el cierre de la **clase** | `public static synchronized method() { // sección crítica }` | `synchronized ( Coche.class ) { // sección crítica }` |

## Diapositiva 29 — Métodos sincronizados

![Diapositiva 29](<../Recursos/Imagenes/UT2-Presentacion/diapositiva-29.jpg>)

**Métodos sincronizados (synchronized methods)**

- Para garantizar acceso excluyente a los monitores, los **métodos** del monitor se pueden declarar **synchronized** (usado delante de su declaración).

a) Un hilo que desee acceder a un método synchronized intenta coger el lock del **objeto**. Si esta libre, accede al método y coge el lock del mismo.

b) Otro hilo que desee acceder al método sincronizado intenta coger el lock del **objeto**, pero como está ocupado, debe quedarse ahí mismo en espera (a la entrada del método) c) Cuando el hilo inicial sale del método sincronizado, libera el lock, y alguno de los otros hilos que estén esperando en la "puerta" puede acceder al método (cogiendo a su vez el lock del mismo).

- Synchronized **efectua bloqueo a nivel de objeto**, con lo que asegura que mientras un hilo este ejecutando un método sincronizado de un objeto, ningún otro hilo puede ejecutar **ni ese ni ningún otro método sincronizado** del mismo objeto. El objeto sobre que se efectúa el bloqueo se denomina tambien objeto monitor
- Consideraciones de los métodos sincronizados:
  - El cierre es **tomado por el hilo**, por lo que mientras un hilo tiene tomado el cierre de un objeto, él mismo hilo sí

**puede acceder a otro método sincronizado del mismo objeto**.

  - El cierre es por **cada instancia** del **objeto entero, esto es, se bloquea todo el objeto**.

Recordar que **por cada clase** hay un cierre y es relativo a todos los métodos sincronizados de la clase. Si el método

  - sincronizado es estático (static), el cierre al que hace referencia es de clase y no de objeto, por lo que se hace en exclusión mutua con cualquier otro método estático sincronizado de la misma clase.

Cuando una clase se extiende y un método se **sobreescribe**, este se puede definir como synchronized o no, con

  - independencia de cómo era y cómo sigue siendo el método de la clase madre.

## Diapositiva 30 — Ejercicios: Ejemplo monitor con inconsistencia de datos

![Diapositiva 30](<../Recursos/Imagenes/UT2-Presentacion/diapositiva-30.jpg>)

**Ejemplo de monitor SIN inconsistencia de datos (acceso excluyente con synchronized)**

- Solo con añadir **synchronized** al método sumarValor() del ejemplo anterior de inconsistencia de datos, ya funciona

```java
class HilosSincronizados {
    public static void main(String[] args) {
        // creo un objeto de ContenidoCompartido,
        // que compartiran todos los objetos
        ContenidoCompartido cont = new ContenidoCompartido();
        MiHilo objetoMiH1 = new MiHilo("Eva",cont );
        MiHilo objetoMiH2 = new MiHilo("Paz", cont);
        MiHilo objetoMiH3 = new MiHilo("Maria",cont);
        objetoMiH1.start();
        objetoMiH2.start();
        objetoMiH3.start();
        try {
            objetoMiH1.join();
            objetoMiH2.join();
            objetoMiH3.join();
        } catch (InterruptedException e) { // no hace nada }
        System.out.println("FINAL:    " + b.dato);
    }
}
```

Hilos con monitor con exlusión

```java
class ContenidoCompartido {
    int dato = 0;
    public void synchronized sumarValor() {
        dato = dato + 1;
    }
}
```

*Consola:*

```text
/**
 * Ejemplo de ejecución
 * --------------------
Soy Eva:1
Soy Maria:2
Soy Maria:3
Soy Paz:4
Soy Paz:5
Soy Eva:6
Soy Maria:7
Soy Maria:8
Soy Maria:9
Soy Paz:10
Soy Paz:11
Soy Eva:12
Soy Maria:13
Soy Paz:14
Soy Maria:15
Soy Eva:16
Soy Maria:17
Soy Paz:18
Soy Eva:19
Soy Paz:20
Soy Maria:21
Soy Eva:22
Soy Paz:23
Soy Paz:24
Soy Eva:25
Soy Maria:26
Soy Eva:27
Soy Paz:28
Soy Eva:29
Soy Eva:30
FINAL:    30 */
```

```java
class MiHilo extends Thread {
    String nombre;
    ContenidoCompartido b;
    public MiHilo(String n, ContenidoCompartido b) {
        nombre = n;
        this.b = b;
    }
    @Override
    public void run() {
        for (int i = 0; i < 10; i++) {
            try {
                Thread.sleep(new Random().nextInt(100));
            } catch (InterruptedException e) { // nada }
            b.sumarValor();
            System.out.println("Soy " + nombre + ":" + b.dato);
        }
    }
}
```

**Cuando un hilo llama a un método sincronizado, trata de tomar el cierre del objeto a que pertenezca.**

**Si está libre, lo toma y se ejecuta. Si el cierre está tomado por otro proceso hilo, se suspende el que invoca hasta que aquel finalice y libere el cierre.**

## Diapositiva 31 — Bloques sincronizados

![Diapositiva 31](<../Recursos/Imagenes/UT2-Presentacion/diapositiva-31.jpg>)

**Bloques sincronizados (synchronized blocks)**

- Es parecido a un método sincronizado, solo que ahora **se bloquea solo parte de código.**
- Un bloque de código se debe definir como **synchronized** respecto de un **objeto**. Así, un hilo **intenta coger el lock de**

**todo el objeto**, no solo del trozo que está bloqueado. **Se bloquea tanto el bloque sincronizado como todo otro**

**bloque o método sincronizado que tenga ese objeto.** Ese objeto se denomina tambien objeto monitor

- El bloque se sincroniza con la siguiente instrucción y formato:

**synchronized (object) {**

Bloque de instrucciones

**}**

- Cuando un proceso quiere procesar el bloque, llega al mismo y toma el lock **de un objeto determinado** (si el bloqueo del **objeto** está libre. Normalmente, el objeto a usar es el mismo que contiene la información concurrente, pero puede ser cualquiera. Si algún objeto intenta acceder al mismo bloque **queda bloqueado**. Cuando el primer proceso acaba el trozo de código, libera el cierre, y ya se puede acceder al bloque.

```java
// Hacer que todos los elementos de un array sean positivos
public static void abs(int[] valores) {
    if (valores.length == 0)
        return;
    // Sección crítica
   synchronized (this) {
        for (int i = 0; i < valores.length; i++) {
           if (valores[i] < 0) {
                valores[i] = -valores[i];
            }
        }
    }
```

Ejemplo de bloque sincronizado

```java
    // ESTO YA NO ESTA SINCRONIZADO
    for (int i = 0; i < valores.length; i++) {
        System.out.println(valores[i]);
    }
}
```

- Veamos diferencia entre método y bloque sincronizado en página siguiente:

## Diapositiva 32 — Ejercicios: Ejemplos comparativa de mátodos/bloques sincronizados

![Diapositiva 32](<../Recursos/Imagenes/UT2-Presentacion/diapositiva-32.jpg>)

Hilos con monitor y método sincronizado Hilos con monitor y bloque sincronizado

```java
class MiHilo extends Thread {
    String nombre;
    Monitor mont;
    public MiHilo(String nombre, Monitor mont) {
        this.nombre = nombre;
        this.mont = mont;
    }
    @Override
    public void run() {
        for (int i = 0; i < 10; i++) {
            try {
                Thread.sleep(new Random().nextInt(100));
            } catch (InterruptedException e) { // nada }
            mont.sumarValor();
            System.out.println("Soy " +nombre+ ":" + mont.dato);
        }
    }
}
```

```java
class Monitor {
    int dato = 0;
   public synchronized void sumarValor() {
        dato = dato + 1;
    }
}
```

```java
class MiHilo extends Thread {
    String nombre;
    Monitor mont;
    public MiHilo(String nombre, Monitor mont) {
        this.nombre = nombre;
        this.mont = mont;
    }
    @Override
    public void run() {
        for (int i = 0; i < 10; i++) {
            try {
                Thread.sleep(new Random().nextInt(100));
            } catch (InterruptedException e) { // nada }
           synchronized (mont){
               mont.sumarValor();
               System.out.println("Soy " +nombre+ ":" + mont.dato);
            }
        }
    }
}
```

```java
class Monitor {
    int dato = 0;
   public void sumarValor() {
        dato = dato + 1;
    }
}
```

Otra Comparativa bloque/método sincronizado

```java
class ContenidoCompartido {
    int dato = 0;
class ContenidoCompartido {
    int dato = 0;
    public void synchronized sumarValor() {
        dato = dato + 1;
    }
}
    public void sumarValor() {
         synchronized (this){
              dato = dato + 1;
         }
    }
}
```

**En el caso de bloque podemos circunscribir algo más la parte sincronizada, y dar más eficiencia (una instrucción sincronizada se ejecuta más despacio que una que no lo es)**

## Diapositiva 33 — Comunicación entre threads (I)

![Diapositiva 33](<../Recursos/Imagenes/UT2-Presentacion/diapositiva-33.jpg>)

**Monitores de exclusión colaborativa**

- A veces lo que se desea no es dejar el control del bloqueo al lock del objeto monitor, sino que **el programador**

**decida cuando un hilo debe esperar, y cuando liberar a otros que estén esperando**

- Esto se consigue aplicando los métodos **wait-notify.**
  - **Método wait()**
- Un hilo que ejecuta este método queda **suspendido hasta que sea "liberado"** por un notify()
- Debe utilizarse **siempre dentro de un método synchronized**
- Habitualmente se comprueba dentro de un ciclo controlado por una condición creada por el usuario:

`synchronized void meodoHazSiCondicion(){`

`while (!Condicion) wait();`

`...  // Hace aqui lo que haya que hacer si la condición es cierta.`

`}`

- Si el hilo posee el lock del objeto, y entra en un wait, lo libera
- Cuando el hilo es despertado como consecuencia de una notificación, vuelve a tomar el lock del objeto
  - **Método notify() y notifyAll()**
- Un hilo que ejecuta estos métodos, libera el lock del objeto y permite a otros hilos salir de su espera wait
- Al usar **notify() solo un thread** (no se sabe cual), de todos los que esperen por wait, **es liberado**.

Esto quiere decir que solo uno pasará a intentar coger el lock del objeto, y tras ello, pasará a Runnable

- Al usar **notifyAll() todos los thread** que estén **suspendidos** quedan **liberados**.

Esto quiere decir que todos intentarían coger el lock del objeto, pero SOLO uno lo cogería realmente, pasando a Runnable. Los demás hilos quedarán bloqueados (no waiting, sino blocked) esperando que se libere otra vez el lock...

Tras que un hilo coge el lock, intenta salir de su bucle while del wait, para ver si continua o, por otro lado, vuelve a ejecutar el wait()

- Debe utilizarse **siempre dentro de un método synchronized**
- A casi todos los efectos es lo mismo usar notify o notifyAll, pero hay diferencias
- Es **preferible el uso siempre de notifyAll**, ver en Temas Avanzados una explicación mas detallada.

## Diapositiva 34 — ESPECIAL: Por que usar un bucle while envolviendo la llamada a wait()

![Diapositiva 34](<../Recursos/Imagenes/UT2-Presentacion/diapositiva-34.jpg>)

Vamos a intentar explicar por qué es necesario usar wait metiéndolo en un bucle while, con un ejemplo de un productor-consumidor.

Imaginar que hay en ejecución 1 hilo productor (P1) y 2 hilos consumidores (C1 y C2) . El buffer que comparten tiene 1 de MAX_SIZE :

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

Veamos paso a paso una posible ejecución del programa con los hilos indicados corriendo:

1) El hilo Consumer 1 (C1) entra en el método sincronizado cogerString. El buffer esta vacío, y C1 entra en el while y en el wait() 2) El hilo Consumer 2 (C2) entra en el método cogerString , y se queda en el Punto Y.

3) En ese momento el Productor P1 añade un String en el método ponerString, y hace una llamada a notify() en el Punto Q 4) Solo hay un hilo en espera, C1, que despierta, llega al Punto X e intenta adquirir el lock del objeto.

5) En este momento C1 y  C2 están intentando coger el lock. No se puede saber cuál lo coge. Uno tomará el lock y el otro quedará en la linea donde estuviere, como blocked (no waiting, sino blocked, intentando coger el lock en cuando se libere) 6) Supongamos que C2 coge el lock, con lo que C1 queda bloqueado en el Punto X.

7) C2 completa el método, ejecutando el Punto K, con lo que se libera el lock.  Ahora, el lock lo coge C1 8) Y aquí vemos la utilidad del while. C2 continua su ejecución y en el Punto Z comprueba que no hay elementos que coger, y **vuelve a**

**entrar en el wait()** a la espera de que algún productor meta algo en el buffer.

Sin el while, C1 hubiera intentado borrar y extraer un elemento (en el Punto W ), elemento que NO existe pues lo acaba de retirar

C2, y daría un horrible IndexArrayOutOfBoundsException

## Diapositiva 35 — Ejercicios: Ejemplo de exclusión simple: programa que no funciona

![Diapositiva 35](<../Recursos/Imagenes/UT2-Presentacion/diapositiva-35.jpg>)

**Ejemplo de exclusión simple: programa que no funciona bien**

- Este ejemplo no funciona como debe, muchas veces indica "Que Rica !" y después "Sidra escanciada" (lo cual no es el orden correcto en el  que se supone deben ocurrir las cosas entre camarero y cliente, sino al revés :-).
- No hay coordinación de los hilos pues no podemos saber en que orden se ejecutan

Hilos sin exclusión simple

```java
class BebiendoSidra {
    public static void main(String[] args) throws InterruptedException {
        MonitorSidra objetoMonitor = new MonitorSidra();
        Camarero hilocam = new Camarero( );
        Cliente hilocli = new Cliente( );
        hilocli.start();
        hilocam.start();
    }
}
class Camarero extends Thread{
    public void run() {
        System.out.println("Sidra escanciada...");
    }
}
class Cliente extends Thread{
    public void run() {
        System.out.println("Que rica !");
    }
}
```

## Diapositiva 36 — Ejercicios: Ejemplo de programa que no funciona bien, pero con Monitor

![Diapositiva 36](<../Recursos/Imagenes/UT2-Presentacion/diapositiva-36.jpg>)

**Ejemplo de exclusión simple: programa que no funciona bien, pero con Monitor**

- Vamos a intentar solucionarlo, añadiendo ademas un monitor, una clase que gestione las zonas de trabajo comunes, que llamaremos MonitorSidra. Esta versión está mejor, con Monitor.... pero el resultado sigue sin funcionar...

```java
class MonitorSidra {
    public void beboSidra() {
        System.out.println("Que rica !");
    }
```

Hilos sin exclusión simple, pero con monitor

```java
    public void camareroEscancia(){
        System.out.println("Sidra escanciada...");
    }
}
class BebiendoSidra {
    public static void main(String[] args) throws InterruptedException {
        MonitorSidra objetoMonitor = new MonitorSidra();
        Camarero hilocam = new Camarero( objetoMonitor);
        Cliente hilocli = new Cliente( objetoMonitor);
        hilocli.start();
        hilocam.start();
    }
}
class Camarero extends Thread{
    MonitorSidra objetoMonitor;
    public Camarero(MonitorSidra objetoMonitor) {
        this.objetoMonitor = objetoMonitor;
    }
    public void run() {
        objetoMonitor.camareroEscancia();
    }
}
class Cliente extends Thread{
    MonitorSidra objetoMonitor;
    public Cliente(MonitorSidra objetoMonitor) {
        this.objetoMonitor = objetoMonitor;
    }
    public void run() {
        objetoMonitor.beboSidra();
    }
}
```

**El objeto de Camarero ahora ejecuta el método CamareroEscancia del Monitor El objeto de Cliente ahora ejecuta el método beboSidra del Monitor**

## Diapositiva 37 — Ejercicios: Ejemplo de programa que ya funciona bien, con Monitor y wait/notify

![Diapositiva 37](<../Recursos/Imagenes/UT2-Presentacion/diapositiva-37.jpg>)

**Ejemplo de exclusión simple: programa que ya funciona bien, con Monitor y wait/notify**

- Solo retocando el monitor, podemos hacer que el programa se ejecute en el orden correcto. Añadimos **synchronized**

*Hilos con exclusión simple*

```java
class MonitorSidra {

    private boolean sidraEscanciada = false;

    public synchronized void beboSidra() {
        while (!sidraEscanciada) {
            try {
                wait();
            } catch (InterruptedException e) {
                e.printStackTrace();
            }
        }
        System.out.println("Que rica !");
    }

    public synchronized void camareroEscancia() {
        this.sidraEscanciada = true;
        notifyAll();
        System.out.println("Sidra escanciada...");
    }
}
```

Anotaciones de la diapositiva, de arriba abajo:

- `private boolean sidraEscanciada = false;` → Creamos una variable de control, que nos indique si se ha escanciado ya la bebida
- `while (!sidraEscanciada)` → El Cliente se mete en un bucle si no tiene la sidra escanciada. Si la sidra esta escanciada, sigue normalmente
- `wait();` → Si no tiene la sidra escanciada, se queda en espera de que alguien le "despierte" (que será el camarero cuando escancie la sidra)
- `this.sidraEscanciada = true;` → El Camarero ejecuta este método, y pone la sidraEscanciada a true
- `notifyAll();` → Luego notifica a todo el que esté esperando que ya esta la cerveza escanciada. Si el cliente habia quedado en wait, se despierta de este, intenta otra vuelta de bucle, y como la variable sidraEscanciada ya esta a true, no repite bucle, y continua a disfrutar de la sidra

**Es importante recordar que el objeo MonitorSidra lo comparten todos los hilos, con lo que la variable sidraEscanciada es visible, accesible y modificable por todos ellos**

## Diapositiva 38 — Parte 3: Productor-Consumidor

![Diapositiva 38](<../Recursos/Imagenes/UT2-Presentacion/diapositiva-38.jpg>)

Separador de sección: **Parte 3 — PRODUCTOR-CONSUMIDOR**.

## Diapositiva 39 — Productor-Consumidor

![Diapositiva 39](<../Recursos/Imagenes/UT2-Presentacion/diapositiva-39.jpg>)

**El problema del productor - consumidor**

- Un paradigma habitual en la gestión de hilos es el problema del productor-consumidor, ejemplo clásico de sincronización de hilos o procesos
- El problema consiste en **dos procesos** (hilos), el **productor** y el **consumidor**, que **comparten un almacén** de información (tratado como una cola, una pila, o un simple conjunto)
  - El **productor va continuamente añadiendo** datos al almacén,
  - El **consumidor intenta continuamente extraer** datos del almacén, uno a uno, o como se modele
- El **problema** surge cuando el consumidor intenta extraer datos, y el **almacén esta vacío**, o cuando el productor intenta meter mas elementos de los que quepan en el almacén (**almacén lleno**). En ambos casos, hay que hacer que los hilos esperen para poder continuar cuando desaparezcan estas condiciones indeseadas.
- Para ello, se pueden usar la herramientas de **Bloque Vigilado (Guarded Block)** que consisten básicamente en el  **uso de bloqueos wait / notify** para controlar cuando el productor o el consumidor han de esperar (tambien se puede hacer por ejemplo com Semáforos)
- El problema se puede complicar bastante, con variaciones como tener varios hilos consumidores o  productores, o haciendo que con solo un consumidor o productor, se modelo como pila (lifo), como cola (fifo), etc...
- Este problema es muy plástico para aplicaciones en la vida real: Colas de cine, listas de espera, almacenamiento en parkings, etc...

## Diapositiva 40 — Los Guarded Blocks (Bloques vigilados)

![Diapositiva 40](<../Recursos/Imagenes/UT2-Presentacion/diapositiva-40.jpg>)

**Los Guarded Blocks (Bloques vigilados)**

- Hemos visto que en el caso de un productos consumidor, hay un problema cuando el consumidor intenta extraer datos, y el **almacén esta vacío**, o cuando el productor intenta meter mas elementos de los que quepan en el almacén (**almacén lleno**)
- La solución se modela haciendo que:
  - Si el productor intenta añadir datos cuando el almacén esta lleno, queda "a la espera". De dicha espera saldrá cuando el consumidor le "notifique" que ha extraído algo del almacén (y en consecuencia, no esté ya lleno)
  - Si el consumidor intenta sacar datos cuando el almacén esta vacio, queda "a la espera". De dicha espera saldrá cuando el productor le "notifique" que ha añadido algo del almacén (y en consecuencia, no esté ya vacío)
- Java ofrece los métodos de control llamados de "**Guarded BLocks**", **usando bloqueos wait / notify:**
  - Si el productor intenta añadir datos cuando el almacén esta lleno, ejecuta el método **wait()**, que pone el hilo en espera, espera de la que no saldrá hasta que otro hilo cualquiera ejecute un método **notifyAll()**.

Este último método normalmente lo ejecutará algun consumidor, cuando haya extraído algo del almacén (y en consecuencia, no esté ya lleno)

  - Si el consumidor intenta añadir sacar cuando el almacén esta vació, ejecuta el método **wait()**, que pone el hilo en espera, espera de la que no saldrá hasta que otro hilo cualquiera ejecute un método **notifyAll()**.

Este último método normalmente lo ejecutará algún productor, cuando haya añadido algo al almacén (y en consecuencia, no esté ya vacío)

## Diapositiva 41 — Ejercicios: Ejemplo de productor-consumidor ( 1 )

![Diapositiva 41](<../Recursos/Imagenes/UT2-Presentacion/diapositiva-41.jpg>)

**Ejemplo Productor-Consumidor PARTE 1 :  Clase Inicio y Clase Monitor**

```java
class Inicio { ///////////////////////////// CLASE INICIO
    public static void main(String args[]) {
        Monitor miMonitor = new Monitor();
        ConsumidorMensajes conMen = new ConsumidorMensajes(miMonitor);
        ProductorMensajes proMen = new ProductorMensajes(miMonitor);
        conMen.start();
        proMen.start();
    }
}
class Monitor {  ///////////////////////////// CLASE MONITOR
    ArrayList<Integer> buffer = new ArrayList<>();
    int tamMaximo = 5;
    // —————————————-—— METODO SACAR
    public synchronized int sacar() {
        // Se mira si el buffer esta vacio, si lo esta, espera
        while (buffer.size()==0) {
            try {
                wait();
            } catch (InterruptedException e) {  e.printStackTrace(); }
        }
        int sacado = buffer.get(0);
        buffer.remove(0);
        notifyAll();
        return (sacado);    // 5- Se devuelve el mensaje del buffer al consumidor
    }
    // ——————————————— METODO PONER
    public synchronized void poner(int recibido) {
        // Se mira si el buffer esta lleno, si lo esta, se espera a que haya hueco
        while (buffer.size()>=tamMaximo) {
            try {
                wait();    /
            } catch (InterruptedException e) {  e.printStackTrace(); }
        }
*
        notifyAll();
    }
}
```

## Diapositiva 42 — Ejercicios: Ejemplo de productor-consumidor ( 2 )

![Diapositiva 42](<../Recursos/Imagenes/UT2-Presentacion/diapositiva-42.jpg>)

**Ejemplo Productor-Consumidor:**

**PARTE 2 : Clases productoras y consumidoras**

```java
class ProductorMensajes extends Thread {   ///////////////////////////// CLASE ProductorMensajes
    Monitor objetoMonitor;
    public ProductorMensajes(Monitor parametroMonitor) {
        objetoMonitor = parametroMonitor;
    }
    @Override
    public void run() {
        int mensajeQueSePoneEnElBuffer;
        do {
            mensajeQueSePoneEnElBuffer = (new Random().nextInt(140)); // Elije un numero al azar
            System.out.println("++ Puesto en Monitor el mensaje " + mensajeQueSePoneEnElBuffer);
            objetoMonitor.poner(mensajeQueSePoneEnElBuffer);
        } while (mensajeQueSePoneEnElBuffer != 0);
        System.out.println("FIN DE ENTRADAS DE MENSAJERIA");
    }
}
class ConsumidorMensajes extends Thread {   /////////////////////////// CLASE ConsumidoreMensajes
    Monitor objetoMonitor;
    public ConsumidorMensajes(Monitor parametroMonitor) {
        objetoMonitor = parametroMonitor;
    }
    @Override
    public void run() {
        int mensajeSacadoDelBuffer ;
        do {
            mensajeSacadoDelBuffer = objetoMonitor.sacar();
            System.out.println("-- Saco del Monitor el mensaje " + mensajeSacadoDelBuffer+ " quedan
"+objetoMonitor.buffer.size());
        }
        while (mensajeSacadoDelBuffer!=0); // seguimos si no se ha enviado un mensaje 0
        System.out.println("FIN DE SALIDAS DE MENSAJERIA");
    }
}
```

## Diapositiva 43 — Parte 4: Semáforos

![Diapositiva 43](<../Recursos/Imagenes/UT2-Presentacion/diapositiva-43.jpg>)

Separador de sección: **Parte 4 — SEMÁFOROS**.

## Diapositiva 44 — Semáforos

![Diapositiva 44](<../Recursos/Imagenes/UT2-Presentacion/diapositiva-44.jpg>)

**Semáforos**

- Un semáforo es un **elemento que permite bloquear** la continuación de la ejecución a un hilo
- Similar a un bloque synchronized, permite a un hilo la ejecución **con exclusión mutua** de un trozo de código.
- Se implementa creando un objeto de la clase **Semaphore**, que permite un numero en su constructor:

```java
Semaphore unsemaforo = new Semaphore ( numPermits, fairly );
```

- El **primer parámetro** es un valor int que indica un **contador interno de permisos** a ofrecer, llamados **permits**
- El segundo parámetro es boolean y opción. Si es true, **garantiza que cada release()** va a dar el acceso al hilo a los otros hilos **en el mismo orden** en que estos hayan **accedido a un método acquire()**

- El objeto **Semaphore** tiene varios métodos, pero sobre todo hay dos muy importantes:

| Método | Descripción |
|---|---|
| `acquire()` | Cuando se ejecuta un método **acquire()**, **se intenta coger un permit si hay disponible** en el objeto semáforo. a) Si lo hay, el objeto semáforo resta un permit y permite continuar la ejecución del código b) Si no lo hay, el hilo queda bloqueado en ese punto hasta que alguien incremente el numero de permits por encima de 0 |
| `release()` | Cuando se ejecuta un método **release()** de un semáforo, **se incrementa en 1 el numero de permits,** y así permite que algún otro bloque de código en espera por un acquire() bloqueante se libere y pueda continuar. |

## Diapositiva 45 — Semáforos y Semáforos Mutex

![Diapositiva 45](<../Recursos/Imagenes/UT2-Presentacion/diapositiva-45.jpg>)

**Creando semáforos...**

```java
Semaphore unSemaforoVacio = new Semaphore (0);
```

- Crear un **semáforo creado con parámetro 0** indica que **no hay inicialmente permits disponibles,** ha de suceder algún **release()** para que pueda tener éxito un **acquire()**
  Pueden ser útiles, por ejemplo, en coincidencia con otros semáforos, para hacer que un grupo de hilos no inicie (ninguno) una acción hasta que todos ellos cumplan cierta condición...

```java
Semaphore unSemaforoMutex = new Semaphore (1);
```

- Un objeto **MUTEX** es un **semáforo binario**, que **solo tiene un permiso**, y por lo tanto, permite exclusión absoluta en un código critico, bloqueando el acceso a todo el mundo mientras algún hilo ejecuta el código critico. Se crea indicando 1 en el constructor del semaforo:

```java
Semaphore unSemaforoMutex = new Semaphore (6);
```

- Un semáforo con valor mayor de 1 indica un semáforo estándar, con los permisos de los que dispone el semáforo, **MUTEX** es un **semáforo binario**, que **solo tiene un permiso**, y por lo tanto, permite exclusión absoluta en un código critico, bloqueando el acceso a todo el mundo mientras algún hilo ejecuta el código critico. Se crea indicando 1 en el constructor del semaforo:

```java
Semaphore unSemfair = new Semaphore (6, true);
```

- Un semáforo con un segundo parámetro con valor **true** **garantiza que cada release()** va a dar el acceso al hilo a los otros hilos **en el mismo orden** en que estos hayan **accedido a un método acquire()**

## Diapositiva 46 — Semáforos y Semáforos Mutex

![Diapositiva 46](<../Recursos/Imagenes/UT2-Presentacion/diapositiva-46.jpg>)

**Semáforos y monitores**

- Los semáforos, según su uso, pueden permitir que varios hilos accedan simultáneamente a un objeto común. NO olvidar que en tal caso, han de acceder con exclusión a dichos recursos compartidos (con sincronización o como sea)

**Semáforos y productores-consumidores**

- Los semáforos pueden ser alternativas al modelo productor-consumidor, o pueden usarse ambos conceptos conjuntamente: un semáforo puede tener muchos permits, generalmente añadidos por procesos productores, en espera de algún consumidor que los vaya liberando

| Productores-consumidores | Semáforos |
|---|---|
| Existen hilos de dos tipos distintos: unos hilos añaden cosas en un contenedor -PRODUCTORES- (algún sitio donde guardarlas, que llamamos normalmente MONITOR ) y otros hilos van sacando las cosas de dicho contenedor -COMSUMIDORES-. Todos los hilos comparten el MONITOR. | Existen hilos normalmente de un solo tipo que intentan compartir todos ellos una misma cosa, que controlamos con un semáforo, (que tambien podemos guardar en un MONITOR ) Todos los hilos comparten el MONITOR |
| *Diagrama:* Pro 1, Pro 2, Pro 3 y Pro 4 → MONITOR → Con 1, Con 2, Con 3 y Con 4 | *Diagrama:* Hilo 1, Hilo 2, Hilo 3 e Hilo 4 → MONITOR |

## Diapositiva 47 — Semáforos y Semáforos Mutex

![Diapositiva 47](<../Recursos/Imagenes/UT2-Presentacion/diapositiva-47.jpg>)

**Otros métodos a usar con semáforos**

METODOS  DESCRIPCION

**acquire( int numpermits )** Adquiere los permits indicados por parametro, si hay disponibles, si no, espera a que haya tantos permits como solicita. Puede interrumpirse por una interrupción

**availablePermits()** Devuelve el numero de permits disponibles en el semáforo

**getQueueLength()** Devuelve el numero de hilos que estén en espera en un acquire()

**release( int numpermits )** Libera tantos permits como indica su parámetro

**tryAcquire()** Similar a acquire(), solo que si no hay permits disponibles no se bloquea, devuelve false y continua la ejecución del hilo. Tiene prioridad aunque se haya declarado el semaforo fairly

**tryAcquire( long cuanto, UnidadTiempo)** Similar a tryacquire(), solo que espera el tiempo indicado para desistir o tomar el permit.

El tiempo se indica por la cantidad (primer parámetro) y la unidad (segundo parámetro) .

La unidad es un TimeUnit: TimeUnit.SECONDS, TimeUnit.MILLISECONDS, TimeUnit.HOUR...

**reducePermits(int numpermits)** Reduce el numero de permits disponibles. Es como un acquire( num), pero sin bloquearse

**isFair()** Indica si el semáforo se construyó con fairness a true

**hasQueuedThreads()** Indica si existen otros hilos bloqueados en un acquire()

**drainPermits()** Adquiere todos los permits que haya disponibles. Devuelve el numero adquirido

**acquireUninterruptibly( int numpermits )** Hace lo mismo que acquire, pero de modo ininterrumpible. Eso significa que si un subproceso-A ejecuta acquireUninterruptibly() en un semáforo, y otro subproceso-B intenta interrumpir al subproceso-A llamando a interrupt(), el subproceso-A no lanzará nunca una

InterruptedException y por lo tanto no podrá procesar la solicitud de interrupcion

## Diapositiva 48 — Semáforos y Semáforos Mutex

![Diapositiva 48](<../Recursos/Imagenes/UT2-Presentacion/diapositiva-48.jpg>)

**Problemas con los semáforos**

- Los semáforos, según su uso,  pueden provocar varios tipos de error que debemos evitar:
  - **Interbloqueo** (deadlock): **dos o más procesos están esperando indefinidamente** un evento que sólo puede ser causado por uno de los procesos que está en espera. Es el ejemplo clásico del problema de "los 5 filósofos", que resumido, podemos contar así: "Una puerta necesita dos llaves para entrar, una roja y una azul. Si hay dos personas que intentan entrar, y una coje la llave roja, y el otro, la azul, ambos quedan eternamente esperando a que la otra llave se libere, pero nunca ocurrirá.
  - **Inanición**  (starvation) o bloqueo indefinido. Esto ocurre cuando **un proceso nunca acaba de entrar en ejecución**, puees se mantiene en la cola de semarosos sin que nunca se acceda a el. Es el tipico caso de una cola LIFO (o una pila de platos): si hay una plato en la parte baja, y los demas platos entran por encima de la pila y salen por encima, si hay mucho tráfico de platos de modo homogéneo, al plato de la parte baja puede que nunca le toque salir de la pila
  - **Livelock**  es similar a deadlock, pero en este caso, **dos o más procesos repiten continuamente la misma**

**interacción** en respuesta a cambios en los otros procesos, **pero sin realizar ningún trabajo útil**. Como ejemplo podemos poner una variante del ejemplo del interbloqueo: cuando el hilo A coge la llave roja, y B coge la azul, al ver que se puede dar interbloqueo, ambos sueltan las llaves, pero nuevamente, A coge la roja y B la azul, vuelven a soltarlas ambos, pero otra vez A coge la roja y B la azul, y hagan lo que hagan, las cogen en ese orden. Al final, se usa gran cantidad de CPU una y otra vez sin ningún progreso pero también sin ningún tipo de bloqueo. Por lo tanto, esta situación no es la de un interbloqueo (ya que no se bloquea ningún proceso), pero tenemos algo funcionalmente equivalente a un interbloqueo, el livelock

## Diapositiva 49 — Ejercicios: Burrer King Drive in       ( Version semáforos )

![Diapositiva 49](<../Recursos/Imagenes/UT2-Presentacion/diapositiva-49.jpg>)

- **Ejercicio Burrer King**
- Un Burrer King Drive In tiene 10 taquillas. Abre todas sus puertas y hay 40 coches esperando a coger comida
- Cada coche que puede acceder a taquilla, tarde entre 0 y 2 segundos en coger la comida y salir del local
- Calcular cuanto tiempo tardan todos los coches en coger su comida y salir
- Hacer el ejercicio con semáforos y tambien con pools de threads

EJERCICIO BURRER KING CON SEMAFOROS

```java
class BurgerKing {
    private Semaphore almacen = new Semaphore(10, true);
 // MÉTODO QUE INTENTA COGER UN PERMISO
    public void acceder(CocheComilon coche) {
        try {
            almacen.acquire();
            System.out.println("Acaba de entrar el coche: " + coche.getIdCoche());
        } catch (InterruptedException ex) {
        }
    }
// MÉTODO QUE INTENTA SOLTAR UN PERMISO
    public void salir(CocheComilon coche) {
        almacen.release();
        System.out.println("Acaba de salir el coche: " + coche.getIdCoche());
    }
}
public class BurguerKingConSemaforos {
    public static void main(String[] args) throws InterruptedException {
        BurgerKing bg = new BurgerKing();
        ArrayList<Thread> coches = new ArrayList<>();
        long tiempoInicio = System.currentTimeMillis();
        for (int i = 0; i < 30; i++) {
            CocheComilon c = new CocheComilon(i + 1, bg);
            Thread th = new Thread(c);
            coches.add(th);
            coches.get(i).start();
        }
        for (int i = 0; i < 30; i++) {
            coches.get(i).join();
        }
        long tiempoTotal = System.currentTimeMillis() - tiempoInicio;
        System.out.println("Se ha tardado " + tiempoTotal + " Milisegundos.");
    }
}
```

```java
class CocheComilon implements Runnable {
    private int id;
    private BurgerKing bg;
    public CocheComilon(int id, BurgerKing bg) {
        this.id = id;
        this.bg = bg;
    }
    public int getIdCoche() {
        return id;
    }
    public void run() {
        bg.acceder(this);
        try {
            Thread.sleep(new Random().nextInt(2000));
            bg.salir(this);
        } catch (InterruptedException ex) {
        }
    }
}
```

## Diapositiva 50 — Ejercicios: Ejemplo de Semáforo con varios permisos ( 1 )

![Diapositiva 50](<../Recursos/Imagenes/UT2-Presentacion/diapositiva-50.jpg>)

*Ejemplo Semáforo Parte 1. clases Contador*

```java
class Contador {
    private int valor = 0;
    public final int NUMVECES = 10;
    public Contador(int valor) {
        this.valor = valor;
    }
    // el método no está sincronizado
    public void incrementa() {
        this.valor++;
    }
    // el método está sincronizado
    public void decrementa() {
        this.valor--;
    }
    public int getValue() {
        return valor;
    }
}
```

*Consola (primera ejecución):*

```text
/*
 * Ejecucion del programa con 1
permisos.
 * Los restadores aun en orden,
 * pero no se mezclan con el sumador
 * El que no se mezclen es un efecto
 * colateral del planificador
 *
 * ----------------------
++++ Hilo S1 : 1
++++ Hilo S1 : 2
-- Hilo R1 : 1
-- Hilo R2 : 0
-- Hilo R3 : -1
++++ Hilo S1 : 0
++++ Hilo S1 : 1
-- Hilo R1 : 0
-- Hilo R2 : -1
-- Hilo R3 : -2
++++ Hilo S1 : -1
++++ Hilo S1 : 0
-- Hilo R1 : -1
-- Hilo R2 : -2
-- Hilo R3 : -3
++++ Hilo S1 : -2
++++ Hilo S1 : -1
-- Hilo R1 : -2
-- Hilo R2 : -3
-- Hilo R3 : -4
++++ Hilo S1 : -3
++++ Hilo S1 : -2
++++ Hilo S1 : -1
++++ Hilo S1 : 0
++++ Hilo S1 : 1
++++ Hilo S1 : 2
++++ Hilo S1 : 3
++++ Hilo S1 : 4
++++ Hilo S1 : 5
++++ Hilo S1 : 6
++++ Hilo S1 : 7
++++ Hilo S1 : 8
++++ Hilo S1 : 9
++++ Hilo S1 : 10
++++ Hilo S1 : 11
++++ Hilo S1 : 12
Valor final de n: 12
Duracion 7 seg.
 */
```

*Consola (segunda ejecución):*

```text
/*
 * Ejecucion del programa con 2 permisos.
 * Los restadores aunque están en orden,
 * se mezclan con el sumador
 *
 * ----------------------
++++ Hilo S1 : 1
++++ Hilo S1 : 2
-- Hilo R1 : 1
-- Hilo R2 : 0
++++ Hilo S1 : 1
++++ Hilo S1 : 2
-- Hilo R3 : 1
-- Hilo R1 : 0
++++ Hilo S1 : 1
++++ Hilo S1 : 2
-- Hilo R2 : 1
-- Hilo R3 : 0
++++ Hilo S1 : 1
++++ Hilo S1 : 2
-- Hilo R1 : 1
-- Hilo R2 : 0
-- Hilo R3 : -1
++++ Hilo S1 : 0
++++ Hilo S1 : 1
-- Hilo R1 : 0
-- Hilo R2 : -1
++++ Hilo S1 : 0
++++ Hilo S1 : 1
++++ Hilo S1 : 2
++++ Hilo S1 : 3
++++ Hilo S1 : 4
++++ Hilo S1 : 5
++++ Hilo S1 : 6
++++ Hilo S1 : 7
-- Hilo R3 : 6
++++ Hilo S1 : 7
++++ Hilo S1 : 8
++++ Hilo S1 : 9
++++ Hilo S1 : 10
++++ Hilo S1 : 11
++++ Hilo S1 : 12
Valor final de n: 12
Duracion 3 seg.
 */
```

## Diapositiva 51 — Ejercicios: Ejemplo de Semáforo con varios permisos  ( 2 )

![Diapositiva 51](<../Recursos/Imagenes/UT2-Presentacion/diapositiva-51.jpg>)

```java
class Principal {
```

**Ejemplo Semáforo Parte 2. clase Principal**

```java
    public static void main (String[] args) {
        Contador cont = new Contador (0);
        Semaphore unSemaforo = new Semaphore (2, true);
        // El semaforo es compartido por todos los hilos, sumador y restadores
        // de este modo solo se accede a sumar o restar si se tiene un permiso
        // El semaforo tiene dos permisos disponibles, asi que puede haber dos
        // hilos actuando como mucho a la vez
        HiloQueSuma hs1 = new HiloQueSuma ("Hilo S1", cont, unSemaforo);
        HiloQueResta hr1 = new HiloQueResta ("Hilo R1", cont, unSemaforo);
        HiloQueResta hr2 = new HiloQueResta ("Hilo R2", cont, unSemaforo);
        HiloQueResta hr3 = new HiloQueResta ("Hilo R3", cont, unSemaforo);
        long initialTime = System.currentTimeMillis ();
        hs1.start ();
        hr1.start ();
        hr2.start ();
        hr3.start ();
        try {
            // ponemos los hilos en join para que los mensajes finales salgan cuando todos acaben
            hs1.join ();
            hr1.join ();
            hr2.join ();
            hr3.join ();
        }
        catch (InterruptedException e) {
            e.printStackTrace ();
        }
        // Mensajes finales
        System.out.println ("Valor final de n: " + cont.getValue ());
        long duracion = (System.currentTimeMillis () - initialTime) / 1000;
        System.out.println ("Duracion " + duracion + " seg.");
        // vemos que la duracion cambia si cambiamos el numero de permisos:
        // - Si se usa un semaforo con 2 permisos, se tarda aprox. 3 segundos en procesar
        // - Si se usa un semaforo con 1 permiso, se tarda aprox. 7 segundos en procesar
   }
}
```

## Diapositiva 52 — Ejercicios: Ejemplo de Semáforo con varios permisos  ( 3 )

![Diapositiva 52](<../Recursos/Imagenes/UT2-Presentacion/diapositiva-52.jpg>)

```java
class HiloQueSuma extends Thread {
    private Contador   cont;
    private Semaphore   miSemaforo;
```

**Ejemplo Semáforo Parte 3. clase HiloQueSuma**

```java
    @Override
    public void run () {
        for (int i = 0; i < 12; i++) {
            try {
                // CAPTURA. Intentamos coger un semaforo.
                // si el objeto miSemaforo no tiene ninguno,
                // se queda aqui esperando que alguien libere (con release) alguno
                miSemaforo.acquire ();
                // - ZONA BLOQUEADA
                // Aqui se hace lo que se desee que solo se ejecute por quien
                // tenga un semaforo disponible
                sleep (100);
                cont.incrementa ();
                System.out.println ("++++ " + this.getName () + " : " + cont.getValue ());
                cont.incrementa ();
                System.out.println ("++++ " + this.getName () + " : " + cont.getValue ());
                // - FIN ZONA BLOQUEADA
            }
            catch (InterruptedException e) { // El acquire() puede dar excepción.
                e.printStackTrace ();
            }
            finally {
                // LIBERACION. Cuando he acabado de hacer lo que tenga que hacer en la
                // seccion bloqueada, libero un semaforo para que otro entre
                miSemaforo.release ();
            }
        }
    }
    // constructor
    public HiloQueSuma (String nombre, Contador c, Semaphore semaforo) {
        super (nombre);
        this.cont = c;
        this.miSemaforo = semaforo;
    }
}
```

## Diapositiva 53 — Ejercicios: Ejemplo de Semáforo con varios permisos  ( 4 )

![Diapositiva 53](<../Recursos/Imagenes/UT2-Presentacion/diapositiva-53.jpg>)

```java
class HiloQueResta extends Thread {
    private Contador   cont;
    private Semaphore   miSemaforo;
```

**Ejemplo Semáforo Parte 4. clase HiloQueResta**

```java
    @Override
    public void run () {
        for (int i = 0; i < 4; i++) {
            try {
                // CAPTURA. Intentamos coger un semaforo.
                // si el objeto miSemaforo no tiene ninguno,
                // se queda aqui esperando que alguien libere (con release) alguno
                miSemaforo.acquire ();
                // - ZONA BLOQUEADA
                // Aqui se hace lo que se desee que solo se ejecute por quien
                // tenga un semaforo disponible
                sleep (500);
                cont.decrementa ();
                System.out.println ("-- " + this.getName () + " : " + cont.getValue ());
                // - FIN ZONA BLOQUEADA
            }
            catch (InterruptedException e) { // El acquire() puede dar excepción.
                e.printStackTrace ();
            }
            finally {
                // LIBERACION. Cuando he acabado de hacer lo que tenga que hacer en la
                // seccion bloqueada, libero un semaforo para que otro entre
                miSemaforo.release ();
            }
        }
    }
    // constructor
    public HiloQueResta (String nombre, Contador c, Semaphore semaforo) {
        super (nombre);
        this.cont = c;
        this.miSemaforo = semaforo;
    }
}
```

## Diapositiva 54 — Ejercicios: Ejemplo de Semáforos: Parking . Versión 1

![Diapositiva 54](<../Recursos/Imagenes/UT2-Presentacion/diapositiva-54.jpg>)

**Ejercicio Parking**

Tenemos un parking con 10 plazas y 40 coches circulando por la ciudad. Los coches pueden estar haciendo 2 cosas: circular o entrar al parking. Cada hilo deberá circular un tiempo aleatorio y después deberá entrar al parking. Una vez dentro del parking el coche debe estar un tiempo aleatorio. Cada vez que entra o sale un coche del parking se muestran las plazas libres que quedan, y los coches hay en la cola del parking en cada momento.

```java
class Principal {
    public static void main(String[] args) {
        Semaphore plaza= new Semaphore(5);
```

Ejemplo Semáforo : Parking  (version 1)

```java
        for(int x=0;x<10;x++)
        {
            Coche hiloCoche= new Coche("coche numero: "+(x+1),plaza);
            Thread th= new Thread(hiloCoche);
            th.start();
        }
    }
}
class Coche implements Runnable {
    String numeroCoche;
    Semaphore sem, pintar;
    int aleParking=(int)(Math.random()*100);
    int aleCirculando=(int) (Math.random()*50);
    public Coche(String numeroCoche, Semaphore sem)
    {
        this.numeroCoche=numeroCoche;
        this.sem=sem;
    }
    @Override
    public void run() {
        try {
            Thread.sleep(100+aleCirculando*100);
            sem.acquire();  // para que solo entren los coches que caben
            System.out.println("------------"+sem.getQueueLength()+" coches en la cola");
            System.out.println(numeroCoche+" entra al parking");
            System.out.println(sem.availablePermits()+" plazas libres");
            Thread.sleep(1000+aleParking*100);
            System.out.println(numeroCoche+" sale del parking");
            System.out.println(sem.availablePermits()+" plazas libres");
            System.out.println("------------"+sem.getQueueLength()+" coches en la cola");
            sem.release();
        } catch (InterruptedException e) {
            e.printStackTrace();
        }
    }
}
```

*Consola:*

```text
------------0 coches en la cola
coche numero: 9 entra al parking
4 plazas libres
------------0 coches en la cola
coche numero: 8 entra al parking
3 plazas libres
------------0 coches en la cola
coche numero: 1 entra al parking
2 plazas libres
------------0 coches en la cola
coche numero: 5 entra al parking
1 plazas libres
------------0 coches en la cola
coche numero: 2 entra al parking
0 plazas libres
coche numero: 1 sale del parking
0 plazas libres
------------2 coches en la cola
------------1 coches en la cola
coche numero: 3 entra al parking
0 plazas libres
coche numero: 9 sale del parking
0 plazas libres
------------4 coches en la cola
------------3 coches en la cola
coche numero: 7 entra al parking
0 plazas libres
coche numero: 5 sale del parking
0 plazas libres
------------3 coches en la cola
------------2 coches en la cola
```

## Diapositiva 55 — Ejercicios: Ejemplo de Semáforos: Parking .  Versión 2

![Diapositiva 55](<../Recursos/Imagenes/UT2-Presentacion/diapositiva-55.jpg>)

Version mejorada del parking Se añade un nuevo semáforo (pintar) para

Ejemplo Semáforo : Parking (versión 2) gestionar la sección crítica de pintar información, de modo que todo lo que sea pintar el estado del parking al entrar se realice atómicamente .

No se incluye la misma acción al pintar el estado del parking al salir, pero será igual, con otro semáforo para controlar la sección crítica correspondiente (no sirve usar el mismo semáforo pintar de antes)

```java
class Principal {
    public static void main(String[] args) {
        Semaphore plaza= new Semaphore(5);
        Semaphore pintardatos= new Semaphore(1);
        for(int x=0;x<10;x++)
        {
            Coche hiloCoche= new Coche("coche numero: "+(x+1),plaza, pintardatos);
            Thread th= new Thread(hiloCoche);
            th.start();
        }
    }
}
class Coche implements Runnable {
    String numeroCoche;
    Semaphore sem, pintar;
    int aleParking=(int)(Math.random()*100);
    int aleCirculando=(int) (Math.random()*50);
    public Coche(String numeroCoche, Semaphore sem, Semaphore pintar)
    {
        this.numeroCoche=numeroCoche;
        this.sem=sem;
        this.pintar=pintar;
    }
    @Override
    public void run() {
        try {
            Thread.sleep(100+aleCirculando*100);
            pintar.acquire(); // para que pinte en orden la informacion de plazas libres
            sem.acquire();  // para que solo entren los coches que caben
            System.out.println("------------"+sem.getQueueLength()+" coches en la cola");
            System.out.println(numeroCoche+" entra al parking");
            System.out.println(sem.availablePermits()+" plazas libres");
            pintar.release();
            Thread.sleep(1000+aleParking*100);
            System.out.println(numeroCoche+" sale del parking");
            System.out.println(sem.availablePermits()+" plazas libres");
            System.out.println("------------"+sem.getQueueLength()+" coches en la cola");
            sem.release();
        } catch (InterruptedException e) {
        }
    }
}
```

*Consola:*

```text
------------ 0 coches en la cola
coche numero: 9 entra al parking
4 plazas libres
------------ 0 coches en la cola
coche numero: 10 entra al parking
3 plazas libres
------------ 0 coches en la cola
coche numero: 3 entra al parking
2 plazas libres
------------ 0 coches en la cola
coche numero: 6 entra al parking
1 plazas libres
------------ 0 coches en la cola
coche numero: 4 entra al parking
0 plazas libres
coche numero: 4 sale del parking
0 plazas libres
------------ 1 coches en la cola
------------ 0 coches en la cola
coche numero: 2 entra al parking
0 plazas libres
coche numero: 9 sale del parking
0 plazas libres
------------ 1 coches en la cola
------------ 0 coches en la cola
coche numero: 7 entra al parking
0 plazas libres
coche numero: 10 sale del parking
0 plazas libres
------------ 1 coches en la cola
------------ 0 coches en la cola
coche numero: 1 entra al parking
0 plazas libres
coche numero: 6 sale del parking
0 plazas libres
------------ 1 coches en la cola
```

## Diapositiva 56 — Parte 5: Interrupciones

![Diapositiva 56](<../Recursos/Imagenes/UT2-Presentacion/diapositiva-56.jpg>)

Separador de sección: **Parte 5 — INTERRUPCIONES**.

## Diapositiva 57 — Interrupciones

![Diapositiva 57](<../Recursos/Imagenes/UT2-Presentacion/diapositiva-57.jpg>)

**Interrupt**

- Una **interrupción** es una señal **enviada a un hilo**
- El programador debe **codificar cómo responde el hilo** ante la llegada de una señal de interrupción

Lo más habitual es que el hilo termine, pero no tiene por que ser así

- **Cuando** un hilo **recibe** una señal de interrupción, **activa una variable interna llamada "interrupt status"** a "**Encendido**" (dicha variable es propia de cada hilo, evidentemente)

**Lanzando interrupciones**

- Para provocar una interrupción se usa el método  **interrupt()** aplicado al objeto del hilo a interrumpir

```java
Thread hilo1 = new Thread();
Thread.sleep(2000);
hilo1.interrupt();
```

- En el ejemplo anterior, se lanza un hilo, se espera 2 segundos y luego se interrumpe al mismo
- Si el hilo tiene algún mecanismo para controlar la interrupción, la gestionará (ver más adelante)

La ejecución del método interrupt() lanza .... una señal al hilo correspondiente.

No es un interrupción, ni vale para interrumpir el hilo, directamente al menos. Normalmente se puede usar para hacer que el hilo se interrumpa, sí, pero realmente, el mensaje que recibe el hilo "interrumpido" se puede usar para muchas otras cosas....

## Diapositiva 58 — Interrupciones

![Diapositiva 58](<../Recursos/Imagenes/UT2-Presentacion/diapositiva-58.jpg>)

**Controlando interrupciones**

- Para que todo funcione correctamente, un hilo que se pueda interrumpir debería tener controlada la activacion del "interrupt status". Hay dos vías habituales para ello:

1. Que **el hilo automáticamente** sea capaz de "**enterarse**" de si se ha activado el "interrupt status". Es el caso de métodos como join(), wait() o sleep(), que al recibir una señal de interrupción, hacen tres cosas;

  - **Terminan** su actividad
  - Ponen **nuevamente** el "interrupt status" a "**Apagado**"
  - **lanzan** una **InterruptedException.** Controlando esta excepción se controla la interrupción.

2. Que el **hilo no** sea capaz de "**enterarse**" de si se ha activado el "interrupt status" (pues no está en un wait o sleep o estado que controle las interrupciones automaticamente). En tal caso, se puede averiguar si se ha activado el "interrupt status" **usando periódicamente el método Thread.interrupted()**

Pero cuidado, **Thread.interrupted() pone nuevamente** el "interrupt status" a "**Apagado**"

```java
if ( Thread.interrupted() ) { ... }
```

Thread.interrupted() es un método estático, pero no quiere decir que evalúe un único "interrupt status" para todos los hilos. Thread.interrupted() mira el estado del "interrupt status" del hilo donde es llamado

La via habitual de acabar el if anterior es lanzando una **InterruptedException** creada por el propio usuario

```java
if ( Thread.interrupted() ) {     throw new InterruptedException();     }
```

- Una variante a **Thread.interrupted()** es el método **isInterrupted()**

Con **isInterrupted()  no se modifica el estado** que tuviera  el "interrupt status"

Además, **isInterrupted() NO es un método estático**, hay que hacer la llamada sobre el objeto del hilo a procesar

```java
if ( hiloMio.isInterrupted() ) {
   ........
}
```

## Diapositiva 59 — Ejercicios: Ejemplos de interrupciones ( 1 )

![Diapositiva 59](<../Recursos/Imagenes/UT2-Presentacion/diapositiva-59.jpg>)

★ **Recibiendo una interrupción mientras se está wait, sleep, join...**

**Hilo que se interrumpe y acaba**

```java
class HiloFastidiado extends Thread {
    public void run() {
        while (true) {
            try {
                System.out.println("Estamos currando...");
                Thread.sleep(10000);
            } catch (InterruptedException e) {
                System.out.println("¡¡ Me han interrumpido !!");
                System.out.println("...Mensaje recibido: "+e.getMessage());
                return;
            }
        }
    }
    public static void main(String args[]) {
        HiloFastidiado hf1 = new HiloFastidiado();
        hf1.start();
        hf1.interrupt();
    }
}
```

*Consola:*

```text
Estamos currando...
¡¡ Me han interrumpido !!
...Mensaje recibido: sleep interrupted
```

**Hilo que se interrumpe, pero no acaba**

```java
class HiloFastidiado extends Thread {
    public void run() {
        while (true) {
            try {
                System.out.println("Estamos currando...");
                Thread.sleep(1000);
            } catch (InterruptedException e) {
                System.out.println("¡¡ Me han interrumpido !!");
                System.out.println("... Mensaje recibido: " + e.getMessage());
                System.out.println("Pero yo sigo currando !!!");;
            }
        }
    }
    public static void main(String args[]) {
        HiloFastidiado hf1 = new HiloFastidiado();
        hf1.start();
        hf1.interrupt();
    }
}
```

*Consola:*

```text
Estamos currando...
¡¡ Me han interrumpido !!
... Mensaje recibido: sleep interrupted
Pero yo sigo currando !!!
Estamos currando...
Estamos currando...
Estamos currando...
...
```

## Diapositiva 60 — Ejercicios: Ejemplos de interrupciones ( 2 )

![Diapositiva 60](<../Recursos/Imagenes/UT2-Presentacion/diapositiva-60.jpg>)

★ **Recibiendo una interrupción sin estar en wait, sleep, join...**

**Hilo que se interrumpe y se controla por el propio programa, y se libera el "interrupt status", el mensaje de parada solo se ve una vez**

```java
class HiloFastidiadoPeroMenos extends Thread {
    public void run() {
       System.out.println("Estamos currando y sumando...");
        for (int i = 0; i < 1000000000; i++) {
           if (Thread.interrupted()) {
                System.out.println("Me han interrumpido cuando iba por " + i);
                System.out.println("Pero yo sigo currando !!!");
            }
        }
        System.out.println("Acabe !!");
    }
   public static void main(String args[]) throws InterruptedException {
        HiloFastidiadoPeroMenos hf1 = new HiloFastidiadoPeroMenos();
        hf1.start();
        Thread.sleep(500);  // me espero un poco antes de interrumpir
        hf1.interrupt();
    }
}
```

*Consola:*

```text
Estamos currando y sumando...
Me han interrumpido cuando iba por 851993256
Pero yo sigo currando !!!
Acabe !!
```

**Hilo que se interrumpe y se controla por el propio programa, y no se libera el "interrupt status", por lo que repiten los mensajes muchas veces**

```java
class HiloFastidiadoPeroMenos extends Thread {
    public void run() {
        System.out.println("Estamos currando y sumando...");
        for (int i = 0; i < 1000000000; i++) {
            if (this.isInterrupted()) {
                System.out.println("Me han interrumpido cuando iba por " + i);
                System.out.println("Pero yo sigo currando !!!");
            }
        }
        System.out.println("Acabe !!");
    }
    public static void main(String args[]) throws InterruptedException {
        HiloFastidiadoPeroMenos hf1 = new HiloFastidiadoPeroMenos();
        hf1.start();
        Thread.sleep(500);  // espero un poco
        hf1.interrupt();
    }
}
```

*Consola:*

```text
Estamos currando y sumando...
Me han interrumpido cuando iba por 857813279
Pero yo sigo currando !!!
Me han interrumpido cuando iba por 857813280
Pero yo sigo currando !!!
Me han interrumpido cuando iba por 857813281
Pero yo sigo currando !!!
...
```

## Diapositiva 61 — Parte 6: Thread Groups

![Diapositiva 61](<../Recursos/Imagenes/UT2-Presentacion/diapositiva-61.jpg>)

Separador de sección: **Parte 6 — THREAD GROUPS**.

## Diapositiva 62 — Grupos de Hilos (Thread Groups)

![Diapositiva 62](<../Recursos/Imagenes/UT2-Presentacion/diapositiva-62.jpg>)

**Thread Groups**

- La clase **ThreadGroup** maneja grupos de threads. Los threads de un grupo normalmente no son añadidos explícitamente al grupo, sino que están relacionados (y asociados directamente al grupo) de alguna forma, como por quién fueron creados, qué función realizan o cuándo deben arrancar o parar.
- Un ThreadGroup puede contener cualquier número de threads, y además, no sólo puede contener threads, también puede contener otros ThreadGroups.
- El grupo principal en una aplicación Java es el grupo de threads llamado "main".
- Advertir que en el ejemplo, al mostrar los grupos creados en el ThreadGroup, no están solo los que nosotros creamos, sino que aparece una más !!! ... Claro, el propio hilo principal, el que crea los otros hilos, llamado tambien main, es uno más del grupo...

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

*Consola:*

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

## Diapositiva 63 — Apéndices: Temas avanzados y anexos

![Diapositiva 63](<../Recursos/Imagenes/UT2-Presentacion/diapositiva-63.jpg>)

Separador de sección: **Apéndices — Temas avanzados y anexos**.

## Diapositiva 64 — Temas avanzados : Hilos demonio y con Excepciones Controladas (1)

![Diapositiva 64](<../Recursos/Imagenes/UT2-Presentacion/diapositiva-64.jpg>)

**Hilos demonio**

- Por lo general, un proceso que ha lanzado algún hilo no termina hasta que todos los hilos que haya lanzado no acaben.

Sin embargo, se puede marcar un hilo como “**demonio**”. En este caso, **el proceso que los lanza finaliza cuando le**

**toque, aunque no haya acabado el hilo demonio**.

- Se marca un hilo como demonio con el método **setDaemon()**, y debe invocarse antes de lanzar el hilo (antes de efectuar el start() del mismo)
- Se dispone del método **isDaemon()** para saber si un hilo es un demonio o es un hilo normal,

**Hilos con excepciones controladas**

- Se pueden **controlar las excepciones que genera un hilo** (y que éste no controle ya por mecanismos propios) **enviando**

**el control a una zona definida**.

- Para ello **se debe escribir un método llamado  uncaughtException(Thread t, Throwable e)**

**en alguna clase** donde queramos que se controlen las excepciones del hilo (puede ser la propia clase padre del hilo, claro).  Éste método será la “zona” donde se accede cuando el hilo provoque la excepción.

- Los parámetros del método indican el hilo que envía la excepción, y la propia excepción enviada.
- La clase donde se declara éste método debe implementar la interface **UncaughtExceptionHandler**
- Sobre el hilo que deseamos que se controlen las excepciones se ejecuta el método

**setUncaughtExceptionHandler(new ClaseHiloConExcepcion()** que tiene como parámetro la clase antes comentada.

- Cuando se produce una excepción en el hilo, se envía el control a este método, que **al finalizar, cierra el hilo** (ver el ejemplo en la página siguiente)

## Diapositiva 65 — Temas avanzados : Hilos demonio y con Excepciones Controladas (2)

![Diapositiva 65](<../Recursos/Imagenes/UT2-Presentacion/diapositiva-65.jpg>)

Hilos con Excepciones controladas

```java
// -------------------- CLASE HILO
class ClaseEjemploHiloConExcepcion extends Thread {
    @Override
    public void run() {
        // Hace falta un try catch solo por el método sleep(), que aqui es solo para el ejemplo
        try {
            this.sleep(1000);
            // Se lanza una excepción para provocar que este hilo acabe como si tuviera un error
            throw new NullPointerException();
        }
        catch (InterruptedException e) { // no hacemos nada aqui }
    }
}
```

*Consola:*

```text
/*
 * Ejecucion del programa
 * -------------------------------
 * El hilo main se ha arrancado
 * El hilo Thread-0 ha acabado por una excepcion de tipo
 *        java.lang.NullPointerException
 * El hilo main ha terminado
 */
```

```java
// -------------------- CLASE PARA CREAR HILOS CON EXCEPCIONES CONTROLADAS
// La clase ha de implementar UncaughtExceptionHandler
class HilosConExcepcionesControladas {
    public static void main(String[] args) throws InterruptedException {
        // Creamos el hilo a lanzar
        ClaseEjemploHiloConExcepcion hilo1 = new ClaseEjemploHiloConExcepcion();
        // Antes de lanzar el hilo, se le dice al hilo hilo1 que vamos a controlar sus excepciones no
        // controladas por él y que el control lo vamos a hacer en la clase ClaseParaControlarExcepciones
        hilo1.setUncaughtExceptionHandler(new ClaseParaControlarExcepciones());
        // Lanzamos el hilo y hacemos join() para quedar a la espera de que termine
        hilo1.start();
        System.out.println("El hilo " + Thread.currentThread().getName() + " se ha arrancado");
        hilo1.join();
        System.out.println("El hilo " + Thread.currentThread().getName() + " ha terminado");
    }
}
//-------------------- CLASE PARA CONTROLAR LAS EXCEPCIONES
// En esta clase vamos a controlar las excepciones del hilo, aunque puedo usar otra clase cualquiera,
// como la propia clase padre del hilo
class ClaseParaControlarExcepciones implements Thread.UncaughtExceptionHandler {
    // Escribimos el método uncaughtException(), al que se llega cuando hay una excepción en un hilo
    // al que se le haya marcado con la ejecución del método setUncaughtExceptionHandler()
    @Override
    public void uncaughtException(Thread t, Throwable e) {
        System.out.println("El hilo " + t.getName() + " ha acabado por una excepción de tipo \n\t" + e);
    }
}
```

## Diapositiva 66 — Temas avanzados : Métodos de Object para Threads

![Diapositiva 66](<../Recursos/Imagenes/UT2-Presentacion/diapositiva-66.jpg>)

- Todos los siguientes son métodos de la clase object, orientados a gestión de hilos.
- **Solo se pueden invocar por el thread propietario del lock (p.e. dentro de métodos synchronized).** En caso contrario lanzan la excepción **IllegalMonitorStateException**

| Clase | Devuelve | Métodos | Descripción |
|---|---|---|---|
| Thread | void | `wait()` | Espera indefinida hasta que reciba una notificación. |
| Thread | void | `wait(long timeout)` | El thread que ejecuta el método se suspende hasta que, o bien recibe una notificación, o bien,transcurre el timeout establecido en el argumento. wait(0) representa una espera indefinida hasta que llegue la notificación. |
| Thread | void | `notify()` | Notifica al objeto un cambio de estado, esta notificación es transferida a solo uno de los threads que esperan (han ejecutado un wait) sobre el objeto. No se puede especificar a cual de los objetos que esperan en el objeto será despertado. |
| Thread | void | `notifyAll()` | Notifica a todos los threads que esperan (han ejecutado un wait) sobre el objeto. |

**Diferencias entre sleep() y wait()** *(tabla insertada como imagen en la diapositiva; transcrita)*

| | Sleep(int milis) | Wait(int milis) |
|---|---|---|
| Invocación | Es static `Thread.sleep(milis)` | No static `objeto.wait(milis)` |
| Uso habitual | Esperar tiempo | sincronización |
| Dentro de Bloque Sychronized | Da igual | Obligatorio |
| Monitores | No libera ningún Monitor | Libera el monitor de objeto al iniciar wait y lo readquiere antes de terminar. No libera ningún otro monitor |
| Parametro 0 Significa | Espera 0 milisegs | Espera infinita hasta otros motivos fin |
| Forma normal de Terminar | Pasan milis milisegs | - objeto.notify() Desde otro thread - Pasan milis milisegs |
| Otras formas de terminar | InterruptedException | InterruptedException Despertar Espúreo |

