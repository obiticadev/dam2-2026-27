# UT03 · Programación multimedia y dispositivos móviles

[Sección original del aula virtual](https://aulavirtual3.educa.madrid.org/ies.alonsodeavellan.alcala/course/section.php?id=16632) · [Material pendiente](pendientes.md)

## Descripción de la unidad (aula virtual)

> En esta unidad entraremos con mayor detalle a cubrir las fases de la programación de una aplicación Android con Android Studio y la generación del fichero APK correspondiente. Además, se describirá de manera concisa la utilidad e importancia del fichero de manifiesto que se genera en toda aplicación Android creada a través de Android Studio. Veremos la estructura de dicho fichero, así como las etiquetas XML utilizables y las reglas a que están sometidas. Se comentarán los filtros de intenciones y también como se especifican los permisos de la aplicación para acceder a ciertos recursos en el fichero AndroidManifest.xml. Además, se volverá de nuevo sobre la instalación en un dispositivo real y los posibles estados de la ejecución de la aplicación. También trataremos de manera concisa las interfaces de usuario, viendo posibles componentes y diseños. Por otro lado analizaremos parámetros importantes de diseño y veremos las variantes posibles que se ofrecen, reflexionando acerca de la conveniencia de usar uno u otro tipo. Finalmente se describirán de manera muy básica los controles de entrada de datos más simples, así como los eventos de entrada y controladores de éstos.

La chuleta de consulta de la unidad está en [`temario/UT03/chuleta-pmdm.html`](../../temario/UT03/chuleta-pmdm.html).

Los proyectos están descomprimidos. Ábrelos en Android Studio desde la carpeta que contiene `settings.gradle` o `settings.gradle.kts`.

## Interfaz y layouts

- [UI - Conceptos básicos](01%20Interfaz%20y%20layouts/3.%20Interfaz%20de%20Usuario%20-%20Conceptos%20Basicos.pdf)
- [UI - LinearLayout](01%20Interfaz%20y%20layouts/3.1.%20Interfaz%20de%20Usuario%20-%20LinearLayout.pdf)
- [Temas y estilos](https://developer.android.com/develop/ui/views/theming/themes?hl=es-419) (enlace del aula)
- [Solucion Ejercicio LinearLayout](01%20Interfaz%20y%20layouts/activity_linear_layout_message.xml)
- [Colores](https://www.materialpalette.com/) (enlace del aula)
- [CSS not working](https://www.julianhurley.co.uk/blogs/why-does-my-css-not-work-on-mobile-devices-common-fixes) (enlace del aula)
- [Donde ver tamaños android studio](01%20Interfaz%20y%20layouts/D%C3%B3nde%20ver%20tama%C3%B1os%20en%20Android%20Studio.png)
- [Ejemplos Layout horizontal y vertical](01%20Interfaz%20y%20layouts/nuevo%2021.txt)
- [UI - RelativeLayout](01%20Interfaz%20y%20layouts/3.2.%20Interfaz%20de%20Usuario%20-%20RelativeLayout.pdf)
- [UI - ConstraintLayout](01%20Interfaz%20y%20layouts/3.3.%20Interfaz%20de%20Usuario%20-%20ConstraintLayout.pdf)

## Actividades e intents

- ejemplo intent sencillo: [MyApplication2](02%20Actividades%20e%20intents/ejemplo%20intent%20sencillo/MyApplication2/) (proyecto)
- [Ciclo de vida de las actividades](02%20Actividades%20e%20intents/3.5.%20Interfaz%20de%20Usuario%20-%20Actividades%20y%20Ciclo%20de%20Vida.pdf)
- [Intents](02%20Actividades%20e%20intents/3.6.%20Intents.pdf)
- [Actividades e Intents](02%20Actividades%20e%20intents/3.6.1.%20Actividades%20y%20Intents.pdf)
- [Actividades y TaskState](02%20Actividades%20e%20intents/3.7.%20Actividades%20y%20TaskState.pdf)
- [Actividades y la Pila de Tareas](02%20Actividades%20e%20intents/3.9.%20Actividades%20y%20la%20Pila%20de%20Tareas.pdf)

## Listas, adaptadores y menús

- Relative y List y grid: [Posiciones](03%20Listas%2C%20adaptadores%20y%20men%C3%BAs/Relative%20y%20List%20y%20grid/Posiciones/) (proyecto)
- [ListView](03%20Listas%2C%20adaptadores%20y%20men%C3%BAs/5.7.%20ListView.pdf)
- [GridView](03%20Listas%2C%20adaptadores%20y%20men%C3%BAs/5.8.%20GridView.pdf)
- [Adapters](03%20Listas%2C%20adaptadores%20y%20men%C3%BAs/5.9.%20Adapters.pdf)
- [Menus](03%20Listas%2C%20adaptadores%20y%20men%C3%BAs/5.20.%20Menus.pdf)
- Solución Menus: [MenuApp](03%20Listas%2C%20adaptadores%20y%20men%C3%BAs/Soluci%C3%B3n%20Menus/MenuApp/) (proyecto)
- Traductor: [Traductor](03%20Listas%2C%20adaptadores%20y%20men%C3%BAs/Traductor/Traductor/) (proyecto)

## Almacenamiento local

- Almacenamiento interno ejemplo base: [InternalStorage](04%20Almacenamiento%20local/Almacenamiento%20interno%20ejemplo%20base/InternalStorage/) (proyecto)
- [SharedPreferences](04%20Almacenamiento%20local/6.1.%20SharedPreferences.pdf)
- [InternalStorage](04%20Almacenamiento%20local/6.2.%20InternalStorage.pdf)
- [ExternalStorage](04%20Almacenamiento%20local/6.3.%20ExternalStorage.pdf)
- [SQLite Storage](04%20Almacenamiento%20local/6.5.%20SQLite%20Storage.pdf)

## Fragmentos y navegación

- fragmentos_base: [Fragmentos](05%20Fragmentos%20y%20navegaci%C3%B3n/fragmentos_base/Fragmentos/) (proyecto)
- [Fragmentos](05%20Fragmentos%20y%20navegaci%C3%B3n/7.1.%20Fragments.pdf)
- [Fragmentos y cambios de configuracion](05%20Fragmentos%20y%20navegaci%C3%B3n/7.2.%20Fragmentos%20y%20Cambios%20de%20Configuracion.pdf)
- [SwipeViews, TabbedViews and NavigationDrawer](05%20Fragmentos%20y%20navegaci%C3%B3n/7.3.%20SwipeViews%2C%20TabbedViews%20and%20NavigationDrawer.pdf)
- Fragmentos_Comunicacion_viewModel: [Fragmentos](05%20Fragmentos%20y%20navegaci%C3%B3n/Fragmentos_Comunicacion_viewModel/Fragmentos/) (proyecto)

## Permisos, sensores y multimedia

- [Permisos](06%20Permisos%2C%20sensores%20y%20multimedia/8.2.%20Permisos.pdf)
- [Sensores](06%20Permisos%2C%20sensores%20y%20multimedia/8.1.%20Sensores.pdf)
- [Multimedia](06%20Permisos%2C%20sensores%20y%20multimedia/10.1.%20Multimedia.%20Audio%20y%20Video.pdf)

## Web services

- [WebServices](07%20Web%20services/9.1.%20WebServices.pdf)
- [Setup JSON Server en Fedora](07%20Web%20services/Setup%20JSON%20Server%20en%20Fedora.md) (nota del aula)

## Ejercicios y enunciados

- [Ejercicios Layouts](08%20Ejercicios%20y%20enunciados/3.4.%20Interfaz%20de%20Usuario%20-%20Ejercicios%20Layouts.pdf)
- [Ejercicios Actividades e Intents](08%20Ejercicios%20y%20enunciados/3.10.%20Ejercicios%20Actividades.pdf)
- [Ejercicios ListView y GridView](08%20Ejercicios%20y%20enunciados/5.10.%20Ejercicios%20ListView%20y%20GridView.pdf)
- [Ejercicios Storage](08%20Ejercicios%20y%20enunciados/6.4.%20Ejercicios%20Storage.pdf)
- [Ejercicios Room](08%20Ejercicios%20y%20enunciados/6.6.%20Ejercicios%20SQLite.pdf)
- [Enunciado App](08%20Ejercicios%20y%20enunciados/Enunciado.pdf)
