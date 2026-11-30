# UT1 — Teoría extra: Procesos (guion del profesor)

[Inicio](<../LEEME.md>) · [Apuntes del aula UT1](<01 - Apuntes del aula - Procesos.md>) · [Ejemplos y ejercicios de procesos](<03 - Ejemplos y ejercicios de procesos.md>)

> **Procedencia.** Transcripción revisada del PDF `01_procesos (4).pdf` (14 páginas, LibreOffice, 10/11/2020), publicado en el aula como «teoria_extra» en la sección «UT-1 Procesos». Es un **guion de estudio**: palabras clave, esquemas y enlaces externos para ampliar, no un texto desarrollado. Las direcciones de los enlaces se han recuperado del propio PDF. Las páginas 2-6 son una tabla de dos columnas (figura | guion); aquí cada fila se presenta como figura seguida de su texto. Las erratas del original se mantienen.

## Índice

- [Sumario](#sumario)
- [1. Procesos](#1-procesos)
  - [1. Introducción](#1-introducción)
  - [2. Bloque de control del proceso](#2-bloque-de-control-del-proceso)
  - [3. Estados de un proceso](#3-estados-de-un-proceso)
  - [4. Planificador de procesos](#4-planificador-de-procesos)
  - [5. procesador cambio de contexto / swapping](#5-procesador-cambio-de-contexto--swapping)
- [2. Concurrencia](#2-concurrencia)
- [3. Descriptor de hilo](#3-descriptor-de-hilo)
- [4. Procesos versus hilos](#4-procesos-versus-hilos)
- [5. API java](#5-api-java)
- [6. Ejemplos](#6-ejemplos)
- [7. Cuestionario](#7-cuestionario)
- [8. Apéndice. Comandos](#8-apéndice-comandos)

---

**Tema 1 . Procesos .**

## Sumario

| Apartado | Página |
|---|---|
| 1. Procesos | 2 |
| 1. Introducción | 2 |
| 2. Bloque de control del proceso | 7 |
| 3. Estados de un proceso | 8 |
| 4. Planificador de procesos | 9 |
| 5. procesador cambio de contexto / swapping | 10 |
| 2. Concurrencia | 10 |
| 3. Descriptor de hilo | 11 |
| 4. Procesos versus hilos | 11 |
| 5. API java | 11 |
| 6. Ejemplos | 11 |
| 7. Cuestionario | 13 |
| 8. Apéndice. Comandos | 14 |

## 1. Procesos

### 1. Introducción

**procesador**

| | |
|---|---|
| Arquitectura: | núcleo , caché . |
| Rendimiento: | [i5-8250u bechmark](https://www.cpubenchmark.net/cpu.php?cpu=Intel+Core+i5-8250U+@+1.60GHz) ; [i5-8250u arquitectura](https://ark.intel.com/products/124967/Intel-Core-i5-8250U-Processor-6M-Cache-up-to-3_40-GHz) . |
| Proceso , hilo : | concepto informal. |
| Ejecución : | paralelo , concurrente . |
| Planificador de : | procesos , hilos . |
| Rotación de : | procesos, hilos . |

![Ubicación en memoria: PCB de cada proceso en el espacio del núcleo; código, datos y pila en el espacio de usuario](<../Recursos/Imagenes/UT1-Teoria-extra/procesos-p02-1196f2ee63a0.png>)

Ejecución de un proceso multihilo en un procesador con una arquitectura de varios núcleos y tamaños de caché. Rotación RAM-caché , rotación caché-núcleo . Diferencias de velocidad .

Concepto : programa en ejecución , ….

Introducción actividad : windows , administrador de tareas : arquitectura del procesador , procesos , hilos o subprocesos , …

![Mapa de memoria de un proceso: código, datos con y sin valor inicial, archivos proyectados, pila y heap](<../Recursos/Imagenes/UT1-Teoria-extra/procesos-p03-cdb885aa145e.png>)

Bloque control de proceso (descriptor de proceso ).

1. Identificación.
2. Programa ejecutable.
3. Memoria asignada. RAM.
4. Estado del procesador. RAM almacén registros del procesador . Pila, heap.
5. Recursos asignados. Ficheros , sockets , impresoras , ….
6. Información de control del proceso: información de planificación y estado .

![Campos del PCB: identificación, estado de la CPU, control del proceso y uso de recursos](<../Recursos/Imagenes/UT1-Teoria-extra/procesos-p03-dd37a47f85ce.png>)

*Fuente de la imagen enlazada en el PDF:* <https://bourneshell.wordpress.com/2012/09/20/pcb-process-control-block/>

Estados de un proceso . Significado de cada estado. Causa de cambio de estado . Modelo de tres estados .

![Modelo de tres estados: Listo, Activo y Bloqueado, con sus transiciones](<../Recursos/Imagenes/UT1-Teoria-extra/procesos-p03-2ad63a8f1931.png>)

ejecución paralelo / concurrente

![Planificación: los procesos alternan ráfagas de CPU y de E/S](<../Recursos/Imagenes/UT1-Teoria-extra/procesos-p04-6c6b343cb98f.png>)

Planificación de procesos.

- Concepto de planificación.
- Objetivos : equidad , eficacia .
- Algoritmos de planificación:
  1. Primero en llegar primero en ser servido.
  2. Round Robin.
  3. Prioridades .

Cambio de contexto . Concepto .

![Cambio de contexto: de la cola de procesos listos al procesador](<../Recursos/Imagenes/UT1-Teoria-extra/procesos-p04-8c0b2b310d01.jpeg>)
![Cambio de contexto entre proceso 1 y proceso 2: guardar y recuperar PCB](<../Recursos/Imagenes/UT1-Teoria-extra/procesos-p04-46b2ec9f0b6d.jpeg>)

*Fuente de la imagen enlazada en el PDF:* <http://so-wiki.wikifoundry.com/page/BCP%2C+Cambios+e+Interrupciones>

Intercambio (swapping ) . Concepto .

![Intercambio: transferencia entre disco y memoria](<../Recursos/Imagenes/UT1-Teoria-extra/procesos-p04-88b77cbe8fad.jpeg>)
![Swap out y swap in entre memoria principal y memoria de apoyo](<../Recursos/Imagenes/UT1-Teoria-extra/procesos-p04-1a63ffa3bfcc.jpeg>)

*Fuentes de las imágenes enlazadas en el PDF:* <https://profesorcyber.blogspot.com/2017/11/el-espacio-de-intercambio.html> · <https://geekland.eu/wp-content/uploads/2013/04/swap-memory-Linux-1280x720.jpg>

Concurrencia

![Ejecución concurrente (una cola de procesador) frente a paralela](<../Recursos/Imagenes/UT1-Teoria-extra/procesos-p05-36331a6f8d4f.jpeg>)

Comunicación y sincronización de procesos.

- Memoria compartida : semáforos , monitores
- Mensajes

![Memoria compartida frente a paso de mensajes](<../Recursos/Imagenes/UT1-Teoria-extra/procesos-p05-00684626053d.jpeg>)

*Fuente de la imagen enlazada en el PDF (resultado de búsqueda de Google que apunta a):* <http://ferestrepoca.github.io/paradigmas-de-programacion/progconcurrente/concurrente_teoria/index.html>

Hilos

- Concepto .
- Bloque descriptor de hilo .
- Planificador de hilos.
- Estados .

![Hebras: proceso de una hebra frente a proceso multihebra (código, datos y archivos compartidos; registros y pila por hebra)](<../Recursos/Imagenes/UT1-Teoria-extra/procesos-p05-d525f2049f7e.png>)

*Fuente de la imagen enlazada en el PDF:* <https://sisoperativoutp1995.wordpress.com/2016/09/30/concepto-de-hilos-de-ejecucion/>

Hilo estados

![Máquina de estados de Thread en Java: New, Runnable (Ready/Running), Timed Waiting, Waiting, Blocked y Terminated](<../Recursos/Imagenes/UT1-Teoria-extra/procesos-p06-49a648d6be9c.png>)

Hardware

- von Newman .
- procesador : cache L1 , cache L2 , cache L3 , núcleos

### 2. Bloque de control del proceso

- <https://bourneshell.wordpress.com/2012/09/20/pcb-process-control-block/>
- <http://1984.lsi.us.es/wiki-ssoo/index.php/Bloque_de_control_de_procesos>
- <http://www.dc.fi.udc.es/~so-grado/2_PROCESOS.pdf>

proceso .- programa en ejecución.

bloque de control de proceso

- identificador de proceso
- nombre de proceso
- entorno de ejecución
- punteros administración de RAM
- punteros administración de ficheros

operaciones básicas sobre procesos

- crear/destruir
- despachar
- bloquear/despertar
- cambiar prioridad

### 3. Estados de un proceso

- <http://www.monografias.com/trabajos40/sistema-operativo-proceso/sistema-operativo-proceso2.shtml>
- <https://sites.google.com/site/materiasisoperativo/unidad-2-administrador-del-proceso-y-del-procesador/2-2-estados-y-transiciones-de-los-procesos>

modelo de tres estados

- listo / ejecución
- bloqueado

modelo de cinco estados

- nuevo
- listo / ejecución
- bloqueado
- terminado

modelo de siete estados

- Bloqueado y suspendido
- Listo y suspendido

### 4. Planificador de procesos

- <https://www.ecured.cu/Planificaci%C3%B3n_de_procesos_en_un_sistema_operativo>
- <http://www3.uji.es/~redondo/so/capitulo2_IS11.pdf>
- <http://www.dc.fi.udc.es/~so-grado/SO-Procesos-planif.pdf>
- <http://sistop.gwolf.org/html/03_planificacion_de_procesos.html>

planificador ( parte del núcleo del sistema operativo corre en modo supervisor )

procesador :

- modo usuario.- corre proceso
- modo supervisor.- corre núcleo sistema operativo
- modo virtualización.- corre hipervisor permite correr varios sistemas operativos; cada sistema operativo tiene modos usuario y supervisor.

objetivos de la planificación

Algoritmos de planificación

### 5. procesador cambio de contexto / swapping

Estudiar este PDF:

- <http://www.atc.uniovi.es/telematica/2ac/Apuntes-y-Ejercicios/T08-Procesos.pdf>
- <http://ocw.innova.uned.es/ocwuniversia/Ing_tecnico_infor_sistemas/SO_II/contenidos_html/ims_import_3/tema_4_05.htm>
- <https://lsi.vc.ehu.eus/pablogn/docencia/manuales/SO/TemasSOuJaen/DEFINICIONYCONTROLDEPROCESO/4y5ControldeunprocesoyThreads.htm>
- <https://www.fing.edu.uy/inco/cursos/sistoper/recursosTeoricos/5-SO-Teo-Procesos.pdf>

Proceso . Estados .Bloque de control de proceso

- cambio contexto
- swapping
- operaciones sobre procesos
- cooperación de procesos : memoria compartida , paso de mensajes

## 2. Concurrencia

- <https://es.wikipedia.org/wiki/Semáforo_(informática)>
- <https://es.wikipedia.org/wiki/Cierre_de_exclusión_mutua>
- <https://es.wikipedia.org/wiki/Monitor_(concurrencia)>
- <https://lsi.vc.ehu.eus/pablogn/docencia/manuales/SO/TemasSOuJaen/CONCURRENCIA/1ComunicacionySincronizacion.htm>
- <http://courses.cs.vt.edu/~cs5204/fall00/monitor.html>

Comunicación procesos

- memoria compartida
  - exclusión mutua - trozo de código que únicamente puede ser corrido por un hilo –
  - semaforos
  - monitores - tipo abstracto de datos (clase ) con métodos ejecutados con exclusión mútua
- mensajes
  - sockets TCP – caso más usado –

## 3. Descriptor de hilo

- <https://sisoperativoutp1995.wordpress.com/2016/09/30/concepto-de-hilos-de-ejecucion/>
- <https://es.slideshare.net/juanralvarez/homejalvarezdataeafitteachersistemas-operativostransparencias2-procesos-e-hilosprocesos-e-hilos-20080308>
- <https://ocw.ehu.eus/pluginfile.php/12388/mod_resource/content/13/html/Recursos/P04/Procesos_y_threads.html>

hilo de ejecución

- modelo de ejecución de Turing: código, montòn( heap) , pila (stack ). stackoverflow
- descriptor de proceso
- descriptor de hilo
- estado de un proceso con N hilos

## 4. Procesos versus hilos

- <http://systope.blogspot.com.es/2012/05/procesos-e-hilos.html>
- <http://mermaja.act.uji.es/docencia/ii22/teoria/TraspasTema2.pdf> (pg 32- 42 )

Creación de procesos funciones exec()

- Proceso : 1 hilo, N hilos .
- Bloque control proceso : 1 hilo , N hilos .
- Estructura de hilo
- Hilo recursos compartidos / no compartidos.
- Proceso frente a hilos . Semejanzas / diferencias.
- Ventajas de hilos frente a procesos .

## 5. API java

[Class](http://docs.oracle.com/javase/1.5.0/docs/api/java/lang/Class.html). [Object](http://docs.oracle.com/javase/1.5.0/docs/api/java/lang/Object.html). [Process](http://docs.oracle.com/javase/7/docs/api/java/lang/Process.html). [ProcessBuilder](http://docs.oracle.com/javase/1.5.0/docs/api/java/lang/ProcessBuilder.html). [System](http://docs.oracle.com/javase/1.5.0/docs/api/java/lang/System.html). [Runtime](http://docs.oracle.com/javase/1.5.0/docs/api/java/lang/Runtime.html). [InputStream](http://docs.oracle.com/javase/6/docs/api/java/io/InputStream.html). [InputStreamReader](http://docs.oracle.com/javase/7/docs/api/java/io/InputStreamReader.html). [BufferedReader](http://docs.oracle.com/javase/6/docs/api/java/io/BufferedReader.html). [OutputStream](http://docs.oracle.com/javase/6/docs/api/java/io/OutputStream.html). [OutputStreamWriter](http://docs.oracle.com/javase/7/docs/api/java/io/OutputStreamWriter.html) [BufferedWriter](http://docs.oracle.com/javase/7/docs/api/java/io/BufferedWriter.html)

## 6. Ejemplos

- [starting a process.](http://stackoverflow.com/questions/3774432/starting-a-process-in-java)
- [Correr programa externo desde java.](http://www.chuidiang.com/java/ejemplos/Runtime/runtime.php)
- [How to create a Java Based Process.](http://wiki.openbravo.com/wiki/How_to_create_a_Java_Based_Process)
- [Running system commands in Java applications.](http://alvinalexander.com/java/edu/pj/pj010016)
- [How to run external programs by using Java ProcessBuilder class?.](http://www.xyzws.com/Javafaq/how-to-run-external-programs-by-using-java-processbuilder-class/189)
- [método WaitFor](http://www.tutorialspoint.com/java/lang/process_waitfor.htm)
- [getInputStream.](http://www.tutorialspoint.com/java/lang/process_getinputstream.htm)
- [process with input and output.](http://stackoverflow.com/questions/3643939/java-process-with-input-output-stream)
- [Calling another Java program with java.lang.Runtime.exec().](http://pic.dhe.ibm.com/infocenter/iseries/v7r1m0/index.jsp?topic=%2Frzaha%2Fjvlngex1.htm)
- [Interprocess communications.](http://pic.dhe.ibm.com/infocenter/iseries/v7r1m0/index.jsp?topic=%2Frzaha%2Fjvlngex1.htm)
- [Timer](https://docs.oracle.com/javase/7/docs/api/java/util/Timer.html)
- [TimerTask 1](https://docs.oracle.com/javase/7/docs/api/java/util/TimerTask.html)
- [TimerTask intro 2](http://totaki.com/poesiabinaria/2014/01/intro-timertask-java/)
- [task cancelar y reanudar](http://totaki.com/poesiabinaria/2014/02/cancelando-y-reanudando-una-tarea-con-timer-y-timertask-en-java/)

Explicado en los ejemplos :

- ejecución secuencial vs. concurrente / paralelo . correr código llamada a método vs. hilo/runnable

## 7. Cuestionario

**Proceso**

- ¿Qué es ?

**Bloque de Control de Proceso.**

- ¿ Qué es ?
- Partes del bloque de contexto o descriptor del proceso

**Operaciones básicas sobre un proceso**

**Estados de un proceso**

- ¿ Qué son los estados de un proceso ?
- Modelo de dos estados . ¿ Qué estados hay ? ¿ Qué significa cada estado ? ¿ Cómo se cambia de estado ?
- Modelo de cinco estados . ¿ Qué estados hay ? ¿ Qué significa cada estado ? ¿ Cómo se cambia de estado ?
- Proceso suspendido . ¿ Qué es ? ¿ Cómo se hace ?
- Proceso en espera . ¿ Qué es ?

**Planificación de procesos**

- ¿ Qué es ?
- ¿ Qué objetivos pretende ?
- Describe los algoritmos de planificación : Primero en llegar primero en ser servido , Round Robin , Prioridades
- Cambio de contexto . ¿ Qué es ? .
- Intercambio (swapping ) . ¿ Qué es ? .

**Concurrencia**

- Semáforos , ¿ qué es ?
- Monitor , ¿ qué es ?

**Hilos**

- ¿ Qué es un hilo en ejecución ?
- Bloque descriptor de hilo .
- Estados de un hilo .

**Hardware arquitectura dibujo**

- von Newman
- procesador : cache L1 , cache L2 , cache L3 , núcleos

## 8. Apéndice. Comandos

**linux**

- `ps`
- `ps -f`
- `ps -AF`
- `ps -ux`
- `ps -eOnlwp`
- `pstree`
- `taskset`
- – ps – system monitor: <http://ubuntuguide.net/view-and-kill-current-processes-on-ubuntu>
- – ps – htop: <http://stackoverflow.com/questions/268680/how-can-i-monitor-the-active-thread-count-of-a-process-jvm-on-linux>
- – top – ps – htop: <http://ask.xmodulo.com/view-threads-process-linux.html>
- – /proc – ps: <http://ask.xmodulo.com/number-of-threads-process-linux.html>
- – htop: <http://www.howtogeek.com/howto/ubuntu/using-htop-to-monitor-system-processes-on-linux/>
- atop

Los siguientes comandos muestran información de los procesos que se ejecutan en un sistema.

- <http://www.tldp.org/LDP/tlk/kernel/processes.html>
- <http://www.cyberciti.biz/faq/show-all-running-processes-in-linux/>
- <http://linuxlookup.com/howto/view_running_processes_linux_system>
- <https://www.digitalocean.com/community/tutorials/how-to-use-ps-kill-and-nice-to-manage-processes-in-linux>
  - `kill` `killall`
  - `nice`

**windows**

- administrador de tareas de windows-
- `tasklist`
- `tasklist /svc /fi`
- `taskkill`
- herramientas de sysinternals: <https://docs.microsoft.com/en-us/sysinternals/downloads/process-utilities>
