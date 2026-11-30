# UT2 — Ejercicios de hilos (enunciados del aula)

[Inicio](<../LEEME.md>) · [Apuntes del aula UT2](<01 - Apuntes del aula - Hilos.md>) · [Código y soluciones](<05 - Código y soluciones de hilos.md>)

> **Procedencia.** Transcripción de los enunciados en PDF de la sección «PROGRAMACIÓN MULTIHILO» del aula: «Heladeria :)», «Gallinas y buitres», «Cafeteria» y los tres PDF incluidos en el ZIP «Ejercicios extra» (Tuercas y tornillos, ZampaBombones y Sopa de letras). Cada PDF tiene una página. Se conservan el texto y las erratas originales; la línea de «Alumno / Nº Lista» de las hojas de examen se omite. El aula publica soluciones del profesor **solo para Heladería y Gallinas y buitres**: están en [Código y soluciones](<05 - Código y soluciones de hilos.md>).

## Índice

- [02e03 Heladería](#02e03-heladería)
- [02e05 Gallinas, pulardas, hurracas y buitres](#02e05-gallinas-pulardas-hurracas-y-buitres)
- [02e13 Cafetería](#02e13-cafetería)
- [Ejercicios extra](#ejercicios-extra)
  - [02e06 Tuercas y tornillos](#02e06-tuercas-y-tornillos)
  - [02e11 ZampaBombones](#02e11-zampabombones)
  - [02e17 Sopa de letras](#02e17-sopa-de-letras)

---

## 02e03 Heladería

*Archivo: `02e03_Heladería(3) (2).pdf`. Solución del aula: [Heladeria2627](<05 - Código y soluciones de hilos.md#heladeria2627--solución-de-la-heladería>).*

En una heladería se elaboran helados que colocan en una nevera isoterma que contiene hasta 25 unidades.

Los helados estás etiquetados con un sabor y un precio. Los sabores son: naranja, limón, almendra, nata y chocolate. Los precios varían en el rango (0.45, …, 3 ) €.

Los heladeros elaboran un helado , lo dejan en la nevera y esperan ( 1 .. 5 ) segundos . Si la nevera está llena los heladeros esperan.

Los niños están encantados con los helados, cogen un helado de la nevera, hacen eco del sabor y del precio del helado , esperan ( 1..5 ) segundos y cogen otro helado. Si la nevera está vacía esperan.

En la heladería hay cinco heladeros y diez niños.

Los heladeros elaboran un número aleatorio de helados y se marchan.

Los niños se van de la heladería cuando todos los heladeros se han marchado y no hay helados en la nevera.

**Versión 1.** Al correr esta versión comprobaréis que la aplicación nunca acaba la ejecución . Buscad una explicación.

**Versión 2 .** Modificad el código para que el número de helados fabricados por los heladeros sea el mismo que el de helados consumidos por los niños . Corred la aplicación , observad lo que ocurre y explicad porqué.

**Versión 3.** Modificad el código de main , niños y heladeros para que transcurrido un tiempo de espera , main interrumpa a todos los hilos. Corred la aplicación , observad lo que ocurre y explicad porqué.

## 02e05 Gallinas, pulardas, hurracas y buitres

*Archivo: `02e05_GallinasyBuitres (1).pdf`. Solución del aula: [GallinasBuitre202526](<05 - Código y soluciones de hilos.md#gallinasbuitre202526--solución-de-gallinas-y-buitres>).*

Los huevos contienen un número y una string , cuando se ponen hay que dar valor a ambos. La string guardará el nombre del animal que lo ha puesto y el número es el peso del huevo .

La huevera contiene hasta 12 huevos.

La gallina pone un huevo, lo coloca en la huevera y espera un poco hasta poner otro huevo y colocarlo. Si la huevera está llena esperará. El peso del huevo de gallina varía entre 25 y 75 gramos. Entre huevo y huevo las gallinas esperan un ratito ( 1 segundo ).

Las pulardas ponen huevos igual que las gallinas . El huevo de pularda es más grande y el peso oscila entre 80 y 120 gramos. Entre huevo y huevo las pulardas esperan un ratito el doble de largo que las gallinas ( 2 segundos ).

Los buitres cogerán un huevo, si hay ; sino esperarán . El huevo cogido será roto y en una string concatenará el nombre del animal que lo ha puesto y en un número sumará el peso del huevo , acumulando el peso de todos los huevos comidos. Cuando el buitre haya comido más de 200 gramos de huevo , levanta el vuelo y se marcha ; haciendo eco de la string de animales y del peso de huevos comidos. Entre huevo y huevo , el bruitre descansa un poquito ( 1 segundo ) .

La hurraca actúa igual que el buitre, salvo que cuando coge un huevo se marcha.

El buitre es un animal que no se marcha hasta que llega el granjero y le manda un aviso o bien come 200 gramos de huevos .

El granjero es un poco despistado, echa una siesta ( 7 segundos ) y acude al gallinero , si hay buitres y hurracas los echa y las gallinas y pulardas las mete en el corral ( finalizan la ejecución con la ejecución del granjero )

En la granja hay un granjero , 5 pulardas, 10 gallinas, 2 buitres y 3 hurracas.

## 02e13 Cafetería

*Archivo: `02e13_cafeteria (2).pdf`. El aula no incluye solución.*

**Ejercicio1. Cafetería**

En una pequeña cafetería trabajan dos camareras ; venden bocadillos a los clientes. Utilizan una bandeja que caben 50 bocadillos . Junto a la bandeja hay una caja de recaudación. Ambos están compartidos conjuntamente ( evitamos dos recursos compartidos en el ejercicio ).

Los bocadillos pueden ser de jamón (1,5€) ; de bacon (1.0 €) o de salchichas (0,80 €).

Las camareras hacen y meten B bocadillos en la bandeja ( B número aleatorio entre 5 y 50 ) antes de abrir la cafetería.

La puerta de la cafetería se abre y entran N clientes ( N número aleatorio 10-70 ) todos al mismo tiempo , es la hora del recreo. ( N y B son números aleatorios , pueden ser iguales o distintos ).

Cada cliente se comporta así : demora ( 5-10 mseg ) , coge bocadillo , demora ( 5-10 mseg ) , paga ( incrementa la recaudación de la caja ) , demora ( 5-10 mseg ) y marcha por la puerta ( fin de ejecución ).

Si hay más clientes que bocadillos en la bandeja , las camareras harán los bocadillos necesarios para que todos los clientes coman bocadillo y esperarán a que no haya clientes. En ese momento hacen caja ( eco en pantalla de la recaudación diaria ) y finaliza la jornada ( fin de ejecución ).

**V2.**

Las camareras hacen y meten B bocadillos en la bandeja al mismo tiempo que entran N clientes . B será mayor o igual que N , ambos aleatorios .

Las camareras acabarán cuando hagan B bocadillos o cuando sean interrumpidas y no hacen caja.

Los clientes acabarán cuando marchen por la puerta o cuando sean interrumpidos.

Hay un administrador que transcurrido un tiempo ( 20 segundos ) interrumpe a clientes y camareras ; hace caja y calcula el importe de los bocadillos hechos sin vender .

## Ejercicios extra

*ZIP «Ejercicios extra» (`02e06_TuercasYtornillos (2).zip`), que contiene tres enunciados en PDF. El aula no incluye soluciones.*

### 02e06 Tuercas y tornillos

*Archivo: `02e06_TuercasYtornillos (2).pdf`. Encabezado: «DAM2. PSP. Curso 2013-14 · Primera Evaluación · 2013-12-02». Baremación: programa: 8 puntos; cuestiones: 2 puntos. (La hoja no incluye las cuestiones.)*

**Programa.**

1. En una fábrica de tornillería se hacen tuercas y tornillos. Trabajan cinco tornilleros y un contable. Hay una caja.

   En la caja caben 25 blisters. Los blister se meten de uno en uno, es una tarea exclusiva.

   En cada blister caben 100 unidades (tuercas o tornillos). Cada blister está etiquetado con un nombre (tuerca o tornillo), un precio, y un tamaño de tuerca o de tornillo ( diámetro y una longitud).

   Las tuercas o tornillos tienen un número entero, indica un orden secuencial. La fabricación conlleva un tiempo aleatorio.

   Los tornilleros son los encargados de hacer tornillos y tuercas y los colocan en blisters. El blister es etiquetado con un nombre (tuerca o tornillo), un precio , un diámetro y una longitud. Y finalmente es metido en la caja. La caja puede contener blisters con tuercas o con tornillos fabricados por distintos tornilleros. Cada blister es llenado por un tornillero y antes de iniciar el llenado del blister ha de saber si hay sitio en la caja para meterlo. El tornillero finaliza escribiendo el número de blister que ha metido en la caja.

   El contable espera hasta el final de la jornada para calcular el importe de la tornillería fabricada. Los tornilleros trabajan hasta llenar la caja. Entonces el contable calcula el importe total de la caja y finaliza.

   El main finaliza después que el contable.

   **V2 . Parada del sistema.**

   Main preguntará al usuario : ¿quieres parar ? , cuando responda – si – lanzará una interrupción a todos los hilos .

### 02e11 ZampaBombones

*Archivo: `02e11_ZampaBombones (1).pdf`. Encabezado: «DAM2. PSP. Curso 2014-15 · Tm2. Hilos . Java · 2014-11-21».*

**Ejercicio2. Una o varias clases. C02_...**

En Alcalá hay un zampa bombones que no cesa de comer bombones. En un rincón de la rinconada hay una pequeña bomboneria con dos chefs bomboneros.

Los chefs hacen bombones y los ponen en una bombonera si la bombonera está vacía; si está llena esperan a que la vacíe el zampa bombones. Los chefs hacen un número limitado de bombones (aleatorio entre 0 y 99) , si finalizan y la bombonera no está llena la marcan como si estuviera llena para que el zampa bombones la zampe.

El zampa bombones coge la bombonera llena y la vacía, entonces pueden llenarla los chefs. Esto lo hace indefinidamente y tiene una cuenta secreta para contabilizar los bombones zampados aunque no es revelada a nadie.

En la bombonera caben doce bombones. Permite meter bombones y sacar bombones. Cada vez que un chef o el zampa la usan escriben un mensaje con su nombre, indicando si sacan o meten un bombón. Sólo puede ser utilizada por uno, los demás han de esperar a que finalice. Los mensajes han de permitir verificar el uso sincronizado de la bombonera.

El bombón ha de tener un número único para identificarlo y un sabor. El número identificador lo proporcionará el chef bombonero y el sabor se tomará aleatoriamente de una lista (fresa, coco, cacao, frambuesa) y se guardará en una string. El chef primero identificará desde 100,.... y el chef segundo desde 200, …

**versión 2**

El zampa bombones acaba cuando los chefs han acabado y la bombonera está vacía.

- ¿ cómo ? Zampa sea hilo demonio , ….
- ¿ cuándo finaliza hilo main ?
  - Hilo main espera fin de hilos chef – join() –
  - Si la bombonera
    - está llena – espera pasiva –
    - está vacía – acaba – ¿zampa es demonio ?

**versión 3**

El zampa bombones acaba cuando los chefs han acabado y la bombonera está vacía , por interrupción de main .

### 02e17 Sopa de letras

*Archivo: `02e17_sopaDeLetras (3).pdf`.*

**02e17 Sopa de letras . Varias clases.**

En un sistema hay tres hilos , dos generan letras (a .. z ) aleatoriamente y las ponen en un recurso compartido , cuando lo llenan paran ; el tercer hilo busca una combinación de letras en el recurso compartido , si no la encuentra vacía el recurso compartido y lo deja para que sea llenado por los otros hilos ; si encuentra la combinación , avisa a los otros hilos para que acaben y él también acaba .

El recurso compartido contiene dos letras .

La combinación buscada es el par (az) .

Dos versiones :

- v1) Con el método interrupt() .
- v2) No puede utilizarse el método interrupt() .
