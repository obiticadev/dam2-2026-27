# UT03 · Programación de comunicaciones en red — teoría del aula

## UT3 · Presentación

### Introducción

Ya hemos aprendido a optimizar aplicaciones utilizando la programación multihilo, pero con eso no hemos acabado, lo siguiente a plantearnos es :¿Y si tengo múltiples aplicaciones ejecutándose?¿Cómo puedo compartir información entre ellas?¿Como puedo sincronizarse?¿y si esas aplicaciones están en distintos lugares?

A continuación vamos a ver los conceptos más importantes sobre redes, necesarios para más adelante poder programar nuestras aplicaciones. Para ello, primero veremos una pequeña introducción sobre el modelo TCP/IP, los tipos de conexiones que se pueden realizar, así como los modelos más importantes de comunicaciones.

## TCP/IP

### Recordatorio

![](img/mceclip0.png)

En 1969 la agencia ARPA (Advanced Research Projects Agency) del Departamento de Defensa de los Estados Unidos inició un proyecto de interconexión de ordenadores mediante redes telefónicas.

Al ser un proyecto desarrollado por militares en plena guerra fría un principio básico de diseño era que la red debía poder resistir la destrucción de parte de su infraestructura (por ejemplo a causa de un ataque nuclear), de forma que dos nodos cualesquiera pudieran seguir comunicados siempre que hubiera alguna ruta que los uniera. Esto se consiguió en 1972 creando una red de conmutación de paquetes denominada ARPAnet.

Los protocolos existentes tuvieron problemas para interoperar con estas redes, por lo que se diseñó un nuevo conjunto o pila de protocolos, y con ellos una arquitectura. Este nuevo conjunto se denominó TCP/IP (Transmission Control Protocol/Internet Protocol)

La aproximación adoptada por los diseñadores del TCP/IP fue mucho más pragmática que la de los autores del modelo OSI. Mientras que en el caso de OSI se emplearon varios años en definir con sumo cuidado una arquitectura de capas donde la función y servicios de cada una estaban perfectamente definidas

### Modelo TCP/IP

#### Los modelos TCP/IP

##### La capa host-red

Esta capa permite comunicar el ordenador con el medio que conecta el equipo a la red. Para ello primero debe permitir convertir la información en impulsos físicos (p.ej. eléctricos, magnéticos, luminosos) y además, debe permitir las conexiones entre los ordenadores de la red. En esta capa se realiza un direccionamiento físico utilizando las direcciones MAC.

##### La capa de red

Esta capa es el eje de la arquitectura TCP/IP ya que permite que los equipos envíen paquetes en cualquier red y viajen de forma independiente a su destino (que podría estar en una red diferente). Los paquetes pueden llegar incluso en un orden diferente a aquel en que se enviaron, en cuyo caso corresponde a las capas superiores reordenándolos, si se desea la entrega ordenada. La capa de red define un formato de paquete y protocolo oficial llamado IP (Internet Protocol). El trabajo de la capa de red es entregar paquetes IP a su destino. Aquí la consideración más importante es decidir el camino que tienen que seguir los paquetes (encaminamiento), y también evitar la congestión. En esta capa se realiza el direccionamiento lógico o direccionamiento por IP, ya que ésta es la capa encargada de enviar un determinado mensaje a su dirección IP de destino.

##### La capa de transporte

La capa de transporte permite que los equipos lleven a cabo una conversación. Aquí se definieron dos protocolos de transporte: TCP (Transmission Control Protocol) y UDP (User Datagram Protocol). El protocolo TCP es un protocolo orientado a conexión y fiable, y el protocolo UDP es un protocolo no orientado a conexión y no fiable En esta capa además se realiza el direccionamiento por puertos. Gracias a la capa anterior, los paquetes viajan de un equipo origen a un equipo destino. La capa de transporte se encarga de que la información se envíe a la aplicación adecuada (mediante un determinado puerto).

##### La capa de aplicación

Esta capa engloba las funcionalidades de las capas de sesión, presentación y aplicación del modelo OSI. Incluye todos los protocolos de alto nivel relacionados con las aplicaciones que se utilizan en Internet (por ejemplo HTTP, FTP, TELNET).

### Conexiones TCP y UDP

#### Tipos de conexiones

##### TCP (Transmission Control Protocol)

Es un protocolo orientado a la conexión que permite que un flujo de bytes originado en una máquina se entregue sin errores en cualquier máquina destino. Este protocolo fragmenta el flujo entrante de bytes en mensajes y pasa cada uno a la capa de red. En el diseño, el proceso TCP receptor reensambla los mensajes recibidos para formar el flujo de salida. TCP también se encarga del control de flujo para asegurar que un emisor rápido no pueda saturar a un receptor lento con más mensajes de los que pueda gestionar.

##### UDP (User Datagram Protocol)

Es un protocolo sin conexión, para aplicaciones que no necesitan la asignación de secuencia ni el control de flujo TCP y que desean utilizar los suyos propios. Este protocolo también se utilizan para las consultas de petición y respuesta del tipo cliente-servidor, y en aplicaciones en las que la velocidad es más importante que la entrega precisa, como las transmisiones de voz o de vídeo. Uno de sus usos es en la transmisión de audio y vídeo en tiempo real, donde no es posible realizar retransmisiones por los estrictos requisitos de retardo que se tiene en estos casos.

### Puertos

#### Introducción

Para que una aplicación pueda comunicarse con otra aplicación es necesario establecer a qué aplicación se conectará. El método que se emplea es el de definir direcciones de transporte en las que los procesos pueden estar a la escucha de solicitudes de conexión. Estos puntos terminales se llaman puertos.

Aunque muchos de los puertos se asignan de manera arbitraria, ciertos puertos se asignan, por convenio, a ciertas aplicaciones particulares o servicios de carácter universal. De hecho, la IANA (Internet Assigned Numbers Authority) determina, las asignaciones de todos los puertos.

##### Puertos conocidos [0, 1023]

Son puertos reservados a aplicaciones de uso estándar como: 21 – FTP (File Transfer Protocol), 22 – SSH (Secure SHell), 53 – DNS (Servicio de nombres de dominio), 80 – HTTP (Hypertext Transfer Protocol), etc.

##### Puertos registrados [1024, 49151]

Estos puertos son asignados por IANA para un servicio específico o aplicaciones. Estos puertos pueden ser utilizados por los usuarios libremente.

##### Puertos dinámicos [49152, 65535].

Este rango de puertos no puede ser registrado y su uso se establece para conexiones temporales entre aplicaciones.

Se recomienda usar puertos entre el rango 1024-49151.

### DNS

#### Introduccion

Los equipos informáticos se comunican entre sí mediante una dirección IP como 193.147.0.29. Sin embargo nosotros preferimos utilizar nombres como www.mec.es porque son más fáciles de recordar y porque ofrecen la flexibilidad de poder cambiar la máquina en la que están alojados (cambiaría entonces la dirección IP) sin necesidad de cambiar las referencias a él.

#### Resolución de dominios

El sistema de resolución de nombres (DNS) basado en dominios, en el que se dispone de uno o más servidores encargados de resolver los nombres de los equipos pertenecientes a su ámbito, consiguiendo, por un lado, la centralización necesaria para la correcta sincronización de los equipos, un sistema jerárquico que permite una administración focalizada y, también, descentralizada y un mecanismo de resolución eficiente.

### Modelos de comunicación

#### Tipos de comunicación

Sin duda alguna, el modelo de comunicación que ha revolucionado los sistemas informáticos es el modelo cliente/servidor. El modelo cliente/servidor esta compuesto por un servidor que ofrece una serie de servicios y unos clientes que acceden a dichos servicios a través de la red.

![](img/mceclip2.png)

Otro modelo ampliamente utilizado son los Sistemas de Información Distribuidos. Un Sistema de Información Distribuido esta compuesto por un conjunto de equipos que interactúan entre sí y pueden trabajar a la vez como cliente y servidor. Desde el punto de vista externo es igual que un sistema cliente/servidor ya que el cliente ve al Sistema de Información Distribuido como una entidad

![](img/mceclip3.png)

## Sockets

### Definición

Los sockets permiten la comunicación entre procesos de diferentes equipos de una red. Un socket, es un punto de información por el cual un proceso puede recibir o enviar información.

### Tipos de sockets

Existen dos tipos de protocolos de comunicación: TCP o UDP. En el protocolo TCP es un protocolo orientado a la conexión que permite que un flujo de bytes originado en una máquina se entregue sin errores en cualquier máquina destino Por otro lado, el protocolo UDP, no orientado a conexión, se utiliza para comunicaciones donde se prioriza la velocidad sobre la pérdida de paquetes.

Por tanto es necesario saber que tipo de socket se va a utilizar (TCP o UDP).

### Socket TCP

#### Texto

Al utilizar sockets TCP, el servidor utiliza un puerto por el que recibe las diferentes peticiones de los clientes. Normalmente, el puerto del servidor es un puerto bajo [1-1023].

![](img/mceclip4.png)

Cuando el cliente realiza la conexión con el servidor, a partir de ese momento se crea un nuevo socket que será en el encargado de permitir el envío y recepción de datos entre el cliente/servidor. El puerto se crea de forma dinámica y se encuentra en el rango 49152 y 655335. De ésta forma, el puerto por donde se reciben las conexiones de los clientes queda libre y cada comunicación tiene su propio socket.

![](img/mceclip5.png)

El paquete java.net de Java proporciona la clase **Socket**que permite la comunicación por red. De forma adicional, java.net incluye la clase **ServerSocket**, que permite a un servidor escuchar y recibir las peticiones de los clientes por la red. Y la clase Socket permite a un cliente conectarse a un servidor para enviar y recibir información.

### ServidorSocketTCP

#### Pasos

Los pasos que realiza el servidor para realizar una comunicación son:

##### Publicar puerto

Se utiliza el comando ServerSocket indicando el puerto por donde se van a recibir las conexiones

##### Esperar peticiones

En este momento el servidor queda a la espera a que se conecte un cliente. Una vez que se conecte un cliente se crea el socket del cliente por donde se envían y reciben los datos.

##### Envío y recepción de datos

Para poder recibir/enviar datos es necesario crear un flujo (stream) de entrada y otro de salida. Cuando el servidor recibe una petición, éste la procesa y le envía el resultado al cliente.

##### Cierre

Una vez finalizada la comunicación se cierra el socket del cliente.

#### Explicación del código

Para publicar el puerto del servidor se utiliza la función ServerSocket a la que hay que indicarle el puerto a utilizar. Su estructura es:

*ServerSocket skServidor = new ServerSocket(Puerto);*

Una vez publicado el puerto, el servidor utiliza la función accept() para esperar la conexión de un cliente. Una vez que el cliente se conecta, entonces se crea un nuevo socket por donde se van a realizar todas las comunicaciones con el cliente y servidor.

*Socket sCliente = skServidor.accept();*

Finalmente, una vez terminada la comunicación se cierra el socket de la siguiente forma:

*sCliente.close();*

En el aula virtual tenéis código subido de ejemplo para poder realizar una conexión sencilla cliente-servidor.

> **Nota:** Si ejecutáis esto con un puerto ya abierto os saldrá un error de java de tipo bind

### ClienteSocketTCP

#### Desde el lado del cliente

Los pasos que realiza el cliente para realizar una comunicación son:

##### Conectarse con el servidor

El cliente utiliza la función Socket para indicarse con un determinado servidor a un puerto específico. Una vez realizada la conexión se crea el socket por donde se realizará la comunicación.

##### Envío y recepción de datos

Para poder recibir/enviar datos es necesario crear un flujo (stream) de entrada y otro de salida.

##### Cierre

Una vez finalizada la comunicación se cierra el socket.

#### Explicación del Código

Para conectarse a un servidor se utiliza la función Socket indicando el equipo y el puerto al que desea conectarse. Su sintaxis es:

*Socket sCliente = new Socket( Host , Puerto );*

donde Host es un string que guarda el nombre o dirección IP del servidor y Puerto es una variable del tipo int que guarda el puerto. Si lo prefiere también puede realizar la conexión directamente:

*Socket sCliente = new Socket("192.168.1.200", 1500);*

Una vez establecida la comunicación, se crean los streams de entrada y salida para realizar las diferentes comunicaciones entre el cliente y el servidor. En el siguiente apartado veremos la creación de streams. Finalmente, una vez terminada la comunicación se cierra el socket de la siguiente forma:

*sCliente.close();*

En el aula virtual hay ejemplos subidos para analizar. RECUERDA EJECUTAR POR SEPARADO EL CLIENTE Y EL SERVIDOR

### Flujos de entrada y salida

#### Explicación del código

Una vez establecida la conexión entre el cliente y el servidor se inicializa la variable del tipo Socket que en el ejemplo se llama sCliente. Para poder enviar o recibir datos a través del socket es necesario establecer un stream (flujo) de entrada o de salida según corresponda.

Continuando con el ejemplo anterior, a continuación se va a establecer un stream de salida llamado flujo_salida.

*OutputStream aux = sCliente.getOutputStream();*  
*DataOutputStream flujo_salida= new DataOutputStream( aux*  
*);*

O tambien:

*DataOutputStream flujo_salida= new*  
*DataOutputStream(sCliente.getOutputStream());*

A partir de éste momento puede enviar información de la siguiente forma:

*flujo_salida.writeUTF( "Enviar datos");*

De forma análoga, puede establecer el stream de entrada de la siguiente forma:

*InputStream aux = sCliente.getInputStream();*  
*DataInputStream flujo_entrada = new DataInputStream( aux );*

*//tambien*

*DataInputStream flujo_entrada = new*  
*DataInputStream(sCliente.getInputStream());*

*//recibir datos*

*String datos=new String();*  
*Datos=flujo_entrada.readUTF();*

RECUERDA EJECUTAR POR SEPARADO EL CLIENTE Y EL SERVIDOR

### SocketsUDP

#### ¿Cómo funciona?

En el caso de utilizar sockets UDP no se crea una conexión (como es el caso de socket TCP) y básicamente permite enviar y recibir mensajes a través de una dirección IP y un puerto. Estos mensajes se gestionan de forma individual y no se garantiza la recepción o envío del mensaje como si ocurre en TCP.

Para utilizar sockets UDP en java tenemos la clase DatagramSocket y para recibir o enviar lo mensajes se utiliza clase DatagramPacket. Cuando se recibe o envía un paquete se hace con la siguiente información: mensaje, longitud del mensaje, equipo y puerto.

### ServidorSocketUDP

#### UDP Pasos servidor

##### Iniciar Puerto

*DatagramSocket sSocket = new DatagramSocket(puerto);*

Una vez iniciado el socket ya estamos en disposición de recibir mensajes utilizando la clase DatagramPacket

##### Recibir mensaje

*byte [] cadena = new byte[1000] ;*  
*DatagramPacket mensaje = new DatagramPacket(cadena, cadena.length);*  
*sSocket.receive(mensaje);*

##### Mostrar contenido

*String datos=new String(mensaje.getData(),0,mensaje.getLength());  
System.out.println("\tMensaje Recibido: " +datos);*

##### Cierre

*sSocket.close();*

### ClienteSocketUDP

#### UDP pasos cliente

##### Inicialización

DatagramSocket sSocket = new DatagramSocket();

Se debe indicar:

1. Mensaje a enviar.

1. Longitud del mensaje.

1. Equipo al que se le envía el mensaje

1. Puerto destino.

##### Crear mensaje

*DatagramPacket mensaje = new DatagramPacket(mensaje,longitud_mensaje, Equipo,Puerto);*

##### Obtener la IP al que se le envia el mensaje

*InetAddress Equipo = InetAddress.getByName("localhost");*

##### Envío de mensaje s

*Socket.send(mensaje);*

##### Cerrar el socket

*Socket.close()*
