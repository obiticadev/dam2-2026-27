# UT03 · Programación de comunicaciones en red

Material del aula para la unidad 3: sockets TCP y UDP, broadcast, multicast y
servidores concurrentes. La chuleta de estudio, con los patrones de cada
ejercicio y la referencia de la API, está en
[`chuleta-psp.html`](../../../../dam2-2026-27-psp-labs/autoestudio/UT03/chuleta-psp.html).

## Teoría

| Archivo | Contenido |
|---|---|
| [UT03 - Teoría del aula](<teoria/UT03 - Teoría del aula.md>) | Páginas eXeLearning del aula: TCP/IP, puertos, DNS, modelos de comunicación, sockets TCP (servidor, cliente, flujos) y UDP (servidor, cliente). |
| [UT03 - Teoría FP a distancia](<teoria/UT03 - Teoría FP a distancia.md>) | Tema PSP03 completo (31 páginas) con autoevaluaciones y ejemplos 2.4 (TCP) y 3.3 (UDP). El [PDF](<teoria/UT03 - Teoría FP a distancia.pdf>) conserva las figuras. |

## Ejemplos del aula · `ejemplos/tm03_comunicacionesIP/`

| Paquete | Qué muestra |
|---|---|
| `p00_utilidades` | `ByteArrayString`: objeto ⇄ `byte[]` con flujos de objetos. |
| `p01_UDP_Unicast` | Emisor y receptor UDP (`extremoA` / `extremoB`) con Integer, Double, String y teclado; IP distinta; bidireccional; chat cliente-servidor (`C99_*`). |
| `p02_UDP_broadcast` | Difusión con `setBroadcast(true)` y cliente de clase que filtra respuestas. |
| `p03_UDP_multicast` | Grupo multicast con `MulticastSocket` y `joinGroup`. |
| `p04_TCP_sockets_clienteServidor_UAlicante` | Servidor y cliente TCP: saludo a N clientes (`A_*`) y datos de los extremos del socket (`B_*`, `C_*`). |
| `p19_…_NOimpartir`, `p20_…_NOimpartir`, `p21_…_NOimpartir` | Fuera del temario: chat multicast JavaFX, `URL` / `URLConnection` e `InetAddress`. |

## Ejercicios · `ejercicios/`

| Carpeta | Qué resuelve |
|---|---|
| `ResueltosT3/sockets` | Servidor TCP en bucle y su cliente. |
| `ResueltosT3/udpsocket` | Emisor (`DSender`) y receptor (`DReceiver`) UDP mínimos. |
| `ResueltosT3/p03_UDP_multicast` | El mismo multicast que en los ejemplos. |
| `Tema3/tema3` | Cinco servidores en hilos que sacan su puerto de una pila compartida (`Almacen`) y veinte clientes. |

## Proyecto guiado · `proyectos/MiGranServidor/`

Cliente → servidor intermedio → servidor de datos. Cada paso amplía el anterior:

| Paso | Qué añade |
|---|---|
| `paso-1` | `ServidorIntermedio` en el 2000 que lanza un `ServerIntermedioHilo` por cliente. |
| `paso-2` | Cinco intermedios (3000–3004) y cinco servidores de datos (4000–4004), cada uno en su hilo. El cliente elige intermedio al azar y el intermedio, servidor de datos; `BaseDatos` compartida. |
| `paso-3` | Primer diálogo: el intermedio manda un mensaje y lee una línea del cliente. |
| `paso-4` | Pide DNI y correo, los valida con expresiones regulares, los reenvía al servidor de datos y guarda `Corredor` en un `HashMap` con límite. |

Orden de arranque: `ServidorDatos`, `ServidorIntermedio` y después uno o varios
`Cliente`.

Los `.java` son los originales del aula. Para ejecutarlos, crea un proyecto
NetBeans o usa `java Fichero.java` desde una carpeta con el paquete correspondiente.
