# UT1 — Ejemplos y ejercicios de procesos (código del aula)

[Inicio](<../LEEME.md>) · [Apuntes del aula UT1](<01 - Apuntes del aula - Procesos.md>) · [Teoría extra](<02 - Teoría extra - Procesos.md>)

> **Procedencia.** Código Java de dos recursos de la sección «UT-1 Procesos»: `tm01a_Procesos.zip` («ejemplos_variados») y `Psp.zip` («Ejercicios_Process», con los proyectos `Psp` y `psp2`). Se conservan **solo los `.java`** (y `myfile.txt`), sin `build.xml`, `nbproject`, `.class` ni `.jar`; los archivos comprimidos originales siguen en `00_Originales`. Los ficheros están en [`Recursos/Codigo/UT1`](<../Recursos/Codigo/UT1>).
>
> **Comprobación (2026-10-29).** Los tres proyectos compilan sin errores con `javac --release 17` (JDK 25.0.5, Linux). Casi todos lanzan programas de Windows (`notepad.exe`, `cmd /c dir`, Firefox o Chrome en rutas fijas), por lo que **no se han ejecutado** en este equipo Linux. Los paquetes marcados por el profesor como `__NOimpartido` se conservan como material complementario.

## tm01a_Procesos — ejemplos variados

### pkg01_Aplicaciones — lanzar aplicaciones con `Runtime` y `ProcessBuilder`

| Archivo | Qué muestra |
|---|---|
| [`C01_arrancarNotepad.java`](<../Recursos/Codigo/UT1/tm01a_Procesos/src/pkg01_Aplicaciones/C01_arrancarNotepad.java>) | `Runtime.getRuntime().exec("notepad.exe")` (alternativa Linux comentada: `gedit`) |
| [`C02_arrancarFirefox.java`](<../Recursos/Codigo/UT1/tm01a_Procesos/src/pkg01_Aplicaciones/C02_arrancarFirefox.java>) | Lanzar Firefox con ruta absoluta de Windows; alternativa Linux `firefox` comentada |
| [`C03_arrancarFirefoxURL.java`](<../Recursos/Codigo/UT1/tm01a_Procesos/src/pkg01_Aplicaciones/C03_arrancarFirefoxURL.java>) | Pasar una URL como argumento del programa lanzado |
| [`C04_waitForNotepad.java`](<../Recursos/Codigo/UT1/tm01a_Procesos/src/pkg01_Aplicaciones/C04_waitForNotepad.java>) | `p.waitFor()`: el programa Java espera a que se cierre el bloc de notas |
| [`C05_waitForFirefoxURL.java`](<../Recursos/Codigo/UT1/tm01a_Procesos/src/pkg01_Aplicaciones/C05_waitForFirefoxURL.java>) | `waitFor()` con el navegador |
| [`C06_waitForNotepathFirefox.java`](<../Recursos/Codigo/UT1/tm01a_Procesos/src/pkg01_Aplicaciones/C06_waitForNotepathFirefox.java>) | Dos procesos (`p1`, `p2`) y espera a uno de ellos |
| [`C07_destroyProcess.java`](<../Recursos/Codigo/UT1/tm01a_Procesos/src/pkg01_Aplicaciones/C07_destroyProcess.java>) | `p.waitFor(2, TimeUnit.SECONDS)` y `p.destroy()` |
| [`C08_ProcessExitCode.java`](<../Recursos/Codigo/UT1/tm01a_Procesos/src/pkg01_Aplicaciones/C08_ProcessExitCode.java>) | Código de retorno con `p.exitValue()` |
| [`C09_systemEntorno.java`](<../Recursos/Codigo/UT1/tm01a_Procesos/src/pkg01_Aplicaciones/C09_systemEntorno.java>) | Variables de entorno con `System.getenv()` |
| [`C10_processBuilder.java`](<../Recursos/Codigo/UT1/tm01a_Procesos/src/pkg01_Aplicaciones/C10_processBuilder.java>) | `new ProcessBuilder("notepad", "")` y `pB.start()` |
| [`C11_processBuilderEnviron1.java`](<../Recursos/Codigo/UT1/tm01a_Procesos/src/pkg01_Aplicaciones/C11_processBuilderEnviron1.java>) | `ProcessBuilder` y su directorio de trabajo |
| [`C12_processBuilderEnviron2.java`](<../Recursos/Codigo/UT1/tm01a_Procesos/src/pkg01_Aplicaciones/C12_processBuilderEnviron2.java>) | `pb.directory(new File(...))` |
| [`C13_processBuilderEnviron3.java`](<../Recursos/Codigo/UT1/tm01a_Procesos/src/pkg01_Aplicaciones/C13_processBuilderEnviron3.java>) | `ProcessBuilder` con espera y código de salida |
| [`C14_systemEntorno.java`](<../Recursos/Codigo/UT1/tm01a_Procesos/src/pkg01_Aplicaciones/C14_systemEntorno.java>) | Variante del recorrido de variables de entorno |
| [`NewClass.java`](<../Recursos/Codigo/UT1/tm01a_Procesos/src/pkg01_Aplicaciones/NewClass.java>) | Plantilla vacía de NetBeans |

### pkg02_Comandos — ejecutar órdenes del sistema

| Archivo | Qué muestra |
|---|---|
| [`C01_windowsComandoCMD.java`](<../Recursos/Codigo/UT1/tm01a_Procesos/src/pkg02_Comandos/C01_windowsComandoCMD.java>) | `exec("cmd /c dir")`: una orden interna de `cmd` necesita el intérprete |
| [`C02_windowsComandoDir.java`](<../Recursos/Codigo/UT1/tm01a_Procesos/src/pkg02_Comandos/C02_windowsComandoDir.java>) | La orden como cadena en una variable |
| [`C03_windowsComandoTree.java`](<../Recursos/Codigo/UT1/tm01a_Procesos/src/pkg02_Comandos/C03_windowsComandoTree.java>) | `tree.com` con la ruta de `System.getenv("windir")` |
| [`C04_windowsComandoTree.java`](<../Recursos/Codigo/UT1/tm01a_Procesos/src/pkg02_Comandos/C04_windowsComandoTree.java>) | Igual, con `/` como separador |
| [`C10_LinuxComandoXterm.java`](<../Recursos/Codigo/UT1/tm01a_Procesos/src/pkg02_Comandos/C10_LinuxComandoXterm.java>) | Variantes Linux: `ls`, `xterm`, `java -version` |
| [`C11_LinuxComandoSH.java`](<../Recursos/Codigo/UT1/tm01a_Procesos/src/pkg02_Comandos/C11_LinuxComandoSH.java>) | Lanzar `sh` |

### pkg_Streams__NOimpartido — leer y escribir en los flujos de un proceso (no impartido)

| Archivo | Qué muestra |
|---|---|
| [`C01_InputStream_notepad.java`](<../Recursos/Codigo/UT1/tm01a_Procesos/src/pkg_Streams__NOimpartido/C01_InputStream_notepad.java>) | `p.getInputStream()` tras `waitFor()` |
| [`C02_outputStream_notepad.java`](<../Recursos/Codigo/UT1/tm01a_Procesos/src/pkg_Streams__NOimpartido/C02_outputStream_notepad.java>) | `p.getOutputStream()` |
| [`C09_procesWithInputOutpuStream.java`](<../Recursos/Codigo/UT1/tm01a_Procesos/src/pkg_Streams__NOimpartido/C09_procesWithInputOutpuStream.java>) | Comunicación con `/bin/bash`: escribir órdenes en su entrada y leer su salida |
| [`C10_notepadLecturaInput.java`](<../Recursos/Codigo/UT1/tm01a_Procesos/src/pkg_Streams__NOimpartido/C10_notepadLecturaInput.java>) | `BufferedReader` sobre la salida del proceso y `destroy()` |
| [`C34_InputStream.java`](<../Recursos/Codigo/UT1/tm01a_Procesos/src/pkg_Streams__NOimpartido/C34_InputStream.java>) | Leer la salida de una orden |
| [`C35_InputStream.java`](<../Recursos/Codigo/UT1/tm01a_Procesos/src/pkg_Streams__NOimpartido/C35_InputStream.java>) | Leer la salida de una orden de Windows |
| [`C36_ErrorStream.java`](<../Recursos/Codigo/UT1/tm01a_Procesos/src/pkg_Streams__NOimpartido/C36_ErrorStream.java>) | `getErrorStream()` con una orden errónea a propósito |
| [`zz_procesWithInputOutpuStream.java`](<../Recursos/Codigo/UT1/tm01a_Procesos/src/pkg_Streams__NOimpartido/zz_procesWithInputOutpuStream.java>) | Variante con `cmd /c dir` |

### pkg_javaIO__NOimpartido — repaso de E/S de Java (no impartido)

`C00_main`, `C03_bufferedFileInputStream`, `C04_bufferedFileOutputStream`, `C05_reader`, `C06_CORRECTexceptionHandling`, `C07_inputStream`, `C08_outputStream`, `C09_fileInputStream`, `C10_fileOputStream`, `C11_ByteArrayInputStream` y `C90FileReader`, en [`pkg_javaIO__NOimpartido`](<../Recursos/Codigo/UT1/tm01a_Procesos/src/pkg_javaIO__NOimpartido>). Usan rutas fijas de otros equipos (`C:\Documents and Settings\pepe\…`, `/home/pfdam2psp/…`). `myfile.txt` es el fichero de datos del proyecto.

## Ejercicios_Process — proyectos `Psp` y `psp2`

| Archivo | Qué hace |
|---|---|
| [`Psp/src/psp/Psp.java`](<../Recursos/Codigo/UT1/Ejercicios_Process/Psp/src/psp/Psp.java>) | Abre Chrome con la URL recibida en `args[0]`: `exec("cmd /c start chrome " + args[0])` |
| [`psp2/src/psp2/Psp2.java`](<../Recursos/Codigo/UT1/Ejercicios_Process/psp2/src/psp2/Psp2.java>) | Lanza **otro programa Java** como proceso: `exec("java -jar Psp.jar " + cadena)` con `www.youtube.com` |
| [`psp2/src/psp2/PspDir.java`](<../Recursos/Codigo/UT1/Ejercicios_Process/psp2/src/psp2/PspDir.java>) | Ejecuta `cmd /c dir` y muestra su salida leyendo `p.getInputStream()` línea a línea |
| [`psp2/src/psp2/ProcBuild.java`](<../Recursos/Codigo/UT1/Ejercicios_Process/psp2/src/psp2/ProcBuild.java>) | Lo mismo con `new ProcessBuilder("CMD", "/C", "DIR")`; además muestra `System.getenv()` y `System.getProperty("os.name")` |

El archivo original incluía `Psp.jar` (el proyecto `Psp` ya compilado), que `Psp2` necesita en su directorio de trabajo. Se conserva en `00_Originales`, no aquí.

### Código de `PspDir.java`

```java
package psp2;

import java.io.BufferedReader;
import java.io.IOException;
import java.io.InputStreamReader;
import java.util.logging.Level;
import java.util.logging.Logger;

public class PspDir {

    /**
     * @param args the command line arguments
     */
    public static void main(String[] args) {
        Process p = null;
        String linea;
        try {
            p = Runtime.getRuntime().exec("cmd /c dir");
        } catch (IOException ex) {
            Logger.getLogger(PspDir.class.getName()).log(Level.SEVERE, null, ex);
        }
        BufferedReader br = new BufferedReader(new InputStreamReader(p.getInputStream()));
        try {
            while ((linea = br.readLine()) != null) {
                System.out.println(linea);
            }
        } catch (IOException ex) {
            Logger.getLogger(PspDir.class.getName()).log(Level.SEVERE, null, ex);
        }
    }

}
```

### Código de `ProcBuild.java`

```java
package psp2;

import java.io.BufferedReader;
import java.io.IOException;
import java.io.InputStreamReader;
import java.util.logging.Level;
import java.util.logging.Logger;

public class ProcBuild {

    /**
     * @param args the command line arguments
     */
    public static void main(String[] args) {
        ProcessBuilder pb = new ProcessBuilder("CMD", "/C", "DIR");
        Process p = null;
        String linea;
        try {
            p = pb.start();
        } catch (IOException ex) {
            Logger.getLogger(PspDir.class.getName()).log(Level.SEVERE, null, ex);
        }
        BufferedReader br = new BufferedReader(new InputStreamReader(p.getInputStream()));
        try {
            while ((linea = br.readLine()) != null) {
                System.out.println(linea);
            }
        } catch (IOException ex) {
            Logger.getLogger(PspDir.class.getName()).log(Level.SEVERE, null, ex);
        }
        ///Saber variables de entorno
        System.out.println(System.getenv());
        //SS.OO
        System.out.println(System.getProperty("os.name"));
    }

}
```
