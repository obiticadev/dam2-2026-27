# Simulador del contexto de persistencia

[↑ Índice general](../../INDICE.md)

**Original interactivo:** [abrir simulador HTML](../../originales/recursos/simulador_hibernate_jakarta_v2.html).

> Markdown es estático y no ejecuta la simulación. A continuación se conserva su contenido textual inicial; el código fuente íntegro se incluye al final para no perder la lógica, los estilos ni los estados generados dinámicamente. Para usar los controles abre el HTML original. [Ir al código fuente](#codigo-fuente).

<a id="indice"></a>

## Índice

- [Simulador Hibernate & Jakarta Persistence
                        JPA 3.x / Hibernate 6+](#apartado-01)
- [1. Memoria JVM (Java)](#apartado-02)
- [2. Contexto de Persistencia](#apartado-03)
- [3. Base de Datos Relacional](#apartado-04)
  - [SQL ejecutado pendiente de confirmar](#apartado-05)
  - [Modificar atributo en Java](#apartado-06)

---

<a id="apartado-01"></a>

# Simulador Hibernate & Jakarta Persistence JPA 3.x / Hibernate 6+

Ciclo de vida de entidades, caché de 1er nivel, proxies y sincronización SQL

Escenarios: 1\. Persist & Dirty Check 2\. Proxy & LazyException 3\. Trampa de merge() 4\. Cambio externo y refresh() 5\. Flush, commit y rollback 6\. Error de clave duplicada Reiniciar

Session: ABIERTA

session.close()

Tx: ACTIVA

beginTransaction() session.flush() tx.rollback() tx.commit() 0

new Profesor(   ) Crear Objeto

ID:  find() getReference()

En esta simulación el SQL pendiente se ejecuta al pulsar `flush()` o `commit()`. Con el modo `AUTO` real, Hibernate también puede sincronizar antes de ciertas consultas.

**¡Bienvenido al simulador!** Tienes una `Session` abierta y una transacción activa. Prueba a instanciar un objeto con `new Profesor(...)`, buscar uno existente con `find(1001)` o probar `getReference(1002)` para ver cómo funciona un Proxy.


[↑ Volver al índice](#indice)

<a id="apartado-02"></a>

## 1\. Memoria JVM (Java)

Objetos NO gestionados por Hibernate

0 obj

Transient (Nuevo) Detached (Desvinculado)

persist() / merge()

detach() / close()


[↑ Volver al índice](#indice)

<a id="apartado-03"></a>

## 2\. Contexto de Persistencia

Caché 1er Nivel (Estado: Persistent)

0 obj

Cola Write-Behind (Commit): Sin cambios pendientes

-   `flush()`  
    Ejecuta SQL
-   `commit()`  
    Confirma la transacción
-   `lock()`  
    Bloquea la fila

find() / refresh()


[↑ Volver al índice](#indice)

<a id="apartado-04"></a>

## 3\. Base de Datos Relacional

Filas confirmadas de `PROFESOR`

2 filas

Simula una actualización desde otra conexión: PostgreSQL / MySQL

| ID (PK) | NOMBRE | LOCK | CAMBIO EXTERNO |
| --- | --- | --- | --- |


[↑ Volver al índice](#indice)

<a id="apartado-05"></a>

### SQL ejecutado pendiente de confirmar

Cambios visibles para esta transacción. La tabla superior muestra los datos confirmados.

Consola Hibernate SQL & Registro de Contexto de Persistencia

Limpiar consola


[↑ Volver al índice](#indice)

<a id="apartado-06"></a>

### Modificar atributo en Java

Nuevo valor para `nombre`: 

Cancelar Aplicar setter

[↑ Volver al índice](#indice) · [↑ Índice general](../../INDICE.md)



<a id="codigo-fuente"></a>

## Código fuente completo del simulador

```html
<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Simulador de Ciclo de Vida y Persistencia - Hibernate / Jakarta JPA</title>
    <script src="https://cdn.tailwindcss.com"></script>
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;600&display=swap" rel="stylesheet">
    <script>
        tailwind.config = {
            theme: {
                extend: {
                    fontFamily: {
                        sans: ['Inter', 'sans-serif'],
                        mono: ['JetBrains Mono', 'monospace'],
                    },
                    animation: {
                        'pulse-fast': 'pulse 1s cubic-bezier(0.4, 0, 0.6, 1) infinite',
                        'pop-in': 'popIn 0.3s cubic-bezier(0.16, 1, 0.3, 1) forwards',
                    },
                    keyframes: {
                        popIn: {
                            '0%': { opacity: '0', transform: 'scale(0.92) translateY(8px)' },
                            '100%': { opacity: '1', transform: 'scale(1) translateY(0)' },
                        }
                    }
                }
            }
        }
    </script>
    <style>
        /* Estilos personalizados para scrollbars y efectos visuales */
        ::-webkit-scrollbar {
            width: 6px;
            height: 6px;
        }
        ::-webkit-scrollbar-track {
            background: #f1f5f9;
            border-radius: 4px;
        }
        ::-webkit-scrollbar-thumb {
            background: #cbd5e1;
            border-radius: 4px;
        }
        ::-webkit-scrollbar-thumb:hover {
            background: #94a3b8;
        }
        .sql-log::-webkit-scrollbar-track {
            background: #0f172a;
        }
        .sql-log::-webkit-scrollbar-thumb {
            background: #334155;
        }
        .flow-arrow {
            transition: all 0.3s ease;
        }
        .flow-active {
            color: #2563eb;
            transform: scale(1.15);
            filter: drop-shadow(0 0 6px rgba(37, 99, 235, 0.5));
        }
        .card-highlight {
            box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.5);
        }
    </style>
</head>
<body class="bg-slate-100 text-slate-800 min-h-screen flex flex-col font-sans antialiased">

    <!-- Barra Superior: Título, Escenarios Rápidos y Controles Globales de Sesión/Transacción -->
    <header class="bg-slate-900 text-white shadow-lg border-b border-slate-800 sticky top-0 z-30">
        <div class="max-w-[1600px] mx-auto px-4 py-3 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-3">
            <!-- Logo y Título -->
            <div class="flex items-center gap-3">
                <div class="bg-indigo-600 p-2 rounded-xl shadow-inner">
                    <svg class="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4M4 7c0-2.21 3.582-4 8-4s8 1.79 8 4m0 5c0 2.21-3.582 4-8 4s-8-1.79-8-4"/>
                    </svg>
                </div>
                <div>
                    <h1 class="text-base sm:text-lg font-bold tracking-tight flex items-center gap-2">
                        Simulador Hibernate & Jakarta Persistence
                        <span class="text-[11px] font-mono bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 px-2 py-0.5 rounded-full">JPA 3.x / Hibernate 6+</span>
                    </h1>
                    <p class="text-xs text-slate-400">Ciclo de vida de entidades, caché de 1er nivel, proxies y sincronización SQL</p>
                </div>
            </div>

            <!-- Escenarios Preconfigurados -->
            <div class="flex flex-wrap items-center gap-2">
                <span class="text-xs font-semibold text-slate-400 uppercase tracking-wider mr-1">Escenarios:</span>
                <button onclick="runScenario('basic')" class="text-xs bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 px-2.5 py-1.5 rounded-lg transition flex items-center gap-1.5">
                    <span class="w-2 h-2 rounded-full bg-emerald-400"></span> 1. Persist & Dirty Check
                </button>
                <button onclick="runScenario('lazy')" class="text-xs bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 px-2.5 py-1.5 rounded-lg transition flex items-center gap-1.5">
                    <span class="w-2 h-2 rounded-full bg-purple-400"></span> 2. Proxy & LazyException
                </button>
                <button onclick="runScenario('merge')" class="text-xs bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 px-2.5 py-1.5 rounded-lg transition flex items-center gap-1.5">
                    <span class="w-2 h-2 rounded-full bg-amber-400"></span> 3. Trampa de merge()
                </button>
                <button onclick="runScenario('refresh')" class="text-xs bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 px-2.5 py-1.5 rounded-lg transition flex items-center gap-1.5">
                    <span class="w-2 h-2 rounded-full bg-sky-400"></span> 4. Cambio externo y refresh()
                </button>
                <button onclick="runScenario('transaction')" class="text-xs bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 px-2.5 py-1.5 rounded-lg transition">
                    5. Flush, commit y rollback
                </button>
                <button onclick="runScenario('duplicate')" class="text-xs bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 px-2.5 py-1.5 rounded-lg transition">
                    6. Error de clave duplicada
                </button>
                <button onclick="resetAll()" title="Reiniciar simulación" class="text-xs bg-rose-950/60 hover:bg-rose-900/80 text-rose-300 border border-rose-800/50 px-2.5 py-1.5 rounded-lg transition">
                    Reiniciar
                </button>
            </div>
        </div>
    </header>

    <!-- Panel de Control de Operaciones Java (Barra de herramientas interactiva) -->
    <section class="bg-white border-b border-slate-200 shadow-sm">
        <div class="max-w-[1600px] mx-auto px-4 py-3 grid grid-cols-1 md:grid-cols-12 gap-3 items-center">
            
            <!-- Bloque 1: Control de Session y Transaction -->
            <div class="md:col-span-5 flex flex-wrap items-center gap-2 bg-slate-50 p-2 rounded-xl border border-slate-200">
                <div class="flex items-center gap-1.5 mr-2">
                    <span class="text-xs font-bold text-slate-600 uppercase">Session:</span>
                    <span id="badge-session" class="text-xs font-mono font-semibold px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 border border-emerald-300">ABIERTA</span>
                </div>
                <button id="btn-toggle-session" onclick="toggleSession()" class="text-xs font-medium bg-slate-800 hover:bg-slate-700 text-white px-3 py-1.5 rounded-lg transition shadow-sm">
                    session.close()
                </button>

                <div class="h-5 w-px bg-slate-300 mx-1"></div>

                <div class="flex items-center gap-1.5 mr-1">
                    <span class="text-xs font-bold text-slate-600 uppercase">Tx:</span>
                    <span id="badge-tx" class="text-xs font-mono font-semibold px-2 py-0.5 rounded-full bg-amber-100 text-amber-800 border border-amber-300">ACTIVA</span>
                </div>
                <button id="btn-begin-tx" onclick="beginTransaction()" disabled class="text-xs font-medium bg-blue-600 hover:bg-blue-700 disabled:opacity-40 disabled:cursor-not-allowed text-white px-2.5 py-1.5 rounded-lg transition shadow-sm">
                    beginTransaction()
                </button>
                <button id="btn-flush-tx" onclick="flushSession()" class="text-xs font-medium bg-indigo-600 hover:bg-indigo-700 disabled:opacity-40 disabled:cursor-not-allowed text-white px-2.5 py-1.5 rounded-lg">
                    session.flush()
                </button>
                <button id="btn-rollback-tx" onclick="rollbackTransaction()" class="text-xs font-medium bg-rose-700 hover:bg-rose-800 disabled:opacity-40 disabled:cursor-not-allowed text-white px-2.5 py-1.5 rounded-lg">
                    tx.rollback()
                </button>
                <button id="btn-commit-tx" onclick="commitTransaction()" class="text-xs font-medium bg-emerald-600 hover:bg-emerald-700 disabled:opacity-40 disabled:cursor-not-allowed text-white px-3 py-1.5 rounded-lg transition shadow-sm flex items-center gap-1">
                    <span>tx.commit()</span>
                    <span id="pending-ops-count" class="hidden bg-white text-emerald-800 font-bold text-[10px] px-1.5 rounded-full">0</span>
                </button>
            </div>

            <!-- Bloque 2: Instanciar en Java (Transient) -->
            <div class="md:col-span-4 flex flex-wrap items-center gap-2 bg-amber-50/70 p-2 rounded-xl border border-amber-200/80">
                <span class="text-xs font-mono font-semibold text-amber-900">new Profesor(</span>
                <input id="input-new-id" type="number" value="1003" min="1" max="9999" class="w-16 text-xs font-mono bg-white border border-amber-300 rounded-lg px-2 py-1 focus:outline-none focus:ring-2 focus:ring-amber-500" placeholder="ID">
                <input id="input-new-nombre" type="text" value="Elena" class="w-24 text-xs font-mono bg-white border border-amber-300 rounded-lg px-2 py-1 focus:outline-none focus:ring-2 focus:ring-amber-500" placeholder="Nombre">
                <span class="text-xs font-mono font-semibold text-amber-900">)</span>
                <button onclick="createTransient()" class="ml-auto text-xs font-semibold bg-amber-600 hover:bg-amber-700 text-white px-3 py-1.5 rounded-lg transition shadow-sm">
                    Crear Objeto
                </button>
            </div>

            <!-- Bloque 3: Consultar / Cargar desde BD -->
            <div class="md:col-span-3 flex flex-wrap items-center gap-2 bg-indigo-50/70 p-2 rounded-xl border border-indigo-200/80">
                <span class="text-xs font-mono font-semibold text-indigo-900">ID:</span>
                <input id="input-query-id" type="number" value="1001" min="1" max="9999" class="w-16 text-xs font-mono bg-white border border-indigo-300 rounded-lg px-2 py-1 focus:outline-none focus:ring-2 focus:ring-indigo-500">
                <button onclick="sessionFind()" title="Consulta inmediata a la BD (Eager)" class="text-xs font-mono font-semibold bg-indigo-600 hover:bg-indigo-700 text-white px-2.5 py-1.5 rounded-lg transition shadow-sm">
                    find()
                </button>
                <button onclick="sessionGetReference()" title="Crea un Proxy sin consultar la BD (Lazy)" class="text-xs font-mono font-semibold bg-purple-600 hover:bg-purple-700 text-white px-2.5 py-1.5 rounded-lg transition shadow-sm">
                    getReference()
                </button>
            </div>

        </div>
        <p class="max-w-[1600px] mx-auto px-4 pb-2 text-xs text-slate-600">
            En esta simulación el SQL pendiente se ejecuta al pulsar <code>flush()</code> o <code>commit()</code>.
            Con el modo <code>AUTO</code> real, Hibernate también puede sincronizar antes de ciertas consultas.
        </p>
    </section>

    <!-- Banner Explicativo Dinámico (Feedback didáctico inmediato) -->
    <div id="didactic-banner" class="max-w-[1600px] w-full mx-auto px-4 pt-3">
        <div class="bg-blue-50 border-l-4 border-blue-600 text-blue-900 px-4 py-2.5 rounded-r-xl shadow-sm flex items-start gap-3">
            <svg class="w-5 h-5 text-blue-600 shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/>
            </svg>
            <div class="text-xs sm:text-sm leading-relaxed" id="didactic-text">
                <strong>¡Bienvenido al simulador!</strong> Tienes una <code>Session</code> abierta y una transacción activa. Prueba a instanciar un objeto con <code>new Profesor(...)</code>, buscar uno existente con <code>find(1001)</code> o probar <code>getReference(1002)</code> para ver cómo funciona un Proxy.
            </div>
        </div>
    </div>

    <!-- Área Principal: 3 Actores Visuales (JVM Memory <-> Hibernate Session <-> Relational DB) -->
    <main class="max-w-[1600px] w-full mx-auto px-4 py-4 flex-1 grid grid-cols-1 lg:grid-cols-11 gap-4 items-stretch">

        <!-- ACTOR 1: MEMORIA JVM / CÓDIGO JAVA (Transient & Detached) -->
        <div class="lg:col-span-3 bg-white rounded-2xl border-2 border-slate-200 shadow-sm flex flex-col overflow-hidden">
            <div class="bg-slate-800 text-white px-4 py-3 flex items-center justify-between">
                <div class="flex items-center gap-2">
                    <span class="p-1.5 bg-amber-500/20 text-amber-400 rounded-lg">
                        <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"/>
                        </svg>
                    </span>
                    <div>
                        <h2 class="text-sm font-bold">1. Memoria JVM (Java)</h2>
                        <p class="text-[11px] text-slate-400">Objetos NO gestionados por Hibernate</p>
                    </div>
                </div>
                <span id="jvm-count" class="text-xs font-mono bg-slate-700 px-2 py-0.5 rounded-full">0 obj</span>
            </div>

            <div class="p-3 bg-slate-50 border-b border-slate-200 flex gap-2 text-[11px]">
                <span class="inline-flex items-center gap-1 font-medium text-amber-800 bg-amber-100 px-2 py-0.5 rounded-md border border-amber-200">
                    <span class="w-2 h-2 rounded-full bg-amber-500"></span> Transient (Nuevo)
                </span>
                <span class="inline-flex items-center gap-1 font-medium text-slate-700 bg-slate-200 px-2 py-0.5 rounded-md border border-slate-300">
                    <span class="w-2 h-2 rounded-full bg-slate-500"></span> Detached (Desvinculado)
                </span>
            </div>

            <div id="jvm-container" class="p-3 flex-1 space-y-3 overflow-y-auto min-h-[280px] bg-slate-50/40">
                <!-- Tarjetas de objetos Transient / Detached se renderizan aquí -->
            </div>
        </div>

        <!-- FLECHAS DE INTERACCIÓN 1 <-> 2 -->
        <div class="hidden lg:flex lg:col-span-1 flex-col items-center justify-center gap-6 text-slate-400 select-none">
            <div id="arrow-jvm-to-session" class="flow-arrow flex flex-col items-center text-center">
                <span class="text-[10px] font-mono font-bold mb-1">persist() / merge()</span>
                <svg class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14 5l7 7m0 0l-7 7m7-7H3"/>
                </svg>
            </div>
            <div id="arrow-session-to-jvm" class="flow-arrow flex flex-col items-center text-center">
                <svg class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 19l-7-7m0 0l7-7m-7 7h18"/>
                </svg>
                <span class="text-[10px] font-mono font-bold mt-1">detach() / close()</span>
            </div>
        </div>

        <!-- ACTOR 2: CONTEXTO DE PERSISTENCIA / CACHÉ DE PRIMER NIVEL (Session) -->
        <div id="session-panel" class="lg:col-span-3 bg-white rounded-2xl border-2 border-emerald-500 shadow-md flex flex-col overflow-hidden transition-colors duration-300">
            <div id="session-header" class="bg-emerald-800 text-white px-4 py-3 flex items-center justify-between transition-colors duration-300">
                <div class="flex items-center gap-2">
                    <span class="p-1.5 bg-white/15 text-emerald-200 rounded-lg">
                        <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"/>
                        </svg>
                    </span>
                    <div>
                        <h2 class="text-sm font-bold">2. Contexto de Persistencia</h2>
                        <p class="text-[11px] text-emerald-200">Caché 1er Nivel (Estado: Persistent)</p>
                    </div>
                </div>
                <span id="session-count" class="text-xs font-mono bg-black/25 px-2 py-0.5 rounded-full">0 obj</span>
            </div>

            <!-- Cola de operaciones Write-Behind pendientes de Commit -->
            <div class="px-3 py-2 bg-emerald-50 border-b border-emerald-200 flex items-center justify-between text-[11px]">
                <span class="font-semibold text-emerald-900">Cola Write-Behind (Commit):</span>
                <span id="write-behind-summary" class="font-mono text-emerald-700">Sin cambios pendientes</span>
            </div>

            <div id="session-container" class="p-3 flex-1 space-y-3 overflow-y-auto min-h-[280px] bg-emerald-50/20 relative">
                <!-- Tarjetas de objetos Persistent y Proxies se renderizan aquí -->
            </div>
        </div>

        <!-- FLECHAS DE INTERACCIÓN 2 <-> 3 -->
        <div class="hidden lg:flex lg:col-span-1 flex-col items-center justify-center gap-6 text-slate-400 select-none">
            <div id="arrow-session-to-db" class="flow-arrow flex flex-col items-center text-center">
                <ul class="mb-1 space-y-1 text-[10px] leading-tight">
                    <li><code class="font-bold">flush()</code><br>Ejecuta SQL</li>
                    <li><code class="font-bold">commit()</code><br>Confirma la transacción</li>
                    <li><code class="font-bold">lock()</code><br>Bloquea la fila</li>
                </ul>
                <svg class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14 5l7 7m0 0l-7 7m7-7H3"/>
                </svg>
            </div>
            <div id="arrow-db-to-session" class="flow-arrow flex flex-col items-center text-center">
                <svg class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 19l-7-7m0 0l7-7m-7 7h18"/>
                </svg>
                <span class="text-[10px] font-mono font-bold mt-1">find() / refresh()</span>
            </div>
        </div>

        <!-- ACTOR 3: BASE DE DATOS RELACIONAL (Tabla Profesor) -->
        <div class="lg:col-span-3 bg-white rounded-2xl border-2 border-indigo-200 shadow-sm flex flex-col overflow-hidden">
            <div class="bg-indigo-900 text-white px-4 py-3 flex items-center justify-between">
                <div class="flex items-center gap-2">
                    <span class="p-1.5 bg-indigo-500/30 text-indigo-200 rounded-lg">
                        <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4M4 7c0-2.21 3.582-4 8-4s8 1.79 8 4"/>
                        </svg>
                    </span>
                    <div>
                        <h2 class="text-sm font-bold">3. Base de Datos Relacional</h2>
                        <p class="text-[11px] text-indigo-300">Filas confirmadas de <code class="font-mono text-white">PROFESOR</code></p>
                    </div>
                </div>
                <span id="db-count" class="text-xs font-mono bg-indigo-800 px-2 py-0.5 rounded-full">2 filas</span>
            </div>

            <div class="p-2.5 bg-indigo-50/70 border-b border-indigo-100 text-[11px] text-indigo-900 flex items-center justify-between">
                <span>Simula una actualización desde otra conexión:</span>
                <span class="font-mono text-[10px] bg-white px-1.5 py-0.5 rounded border border-indigo-200">PostgreSQL / MySQL</span>
            </div>

            <div class="p-3 flex-1 overflow-x-auto">
                <table class="w-full text-left border-collapse">
                    <thead>
                        <tr class="border-b-2 border-slate-200 text-[11px] font-mono uppercase text-slate-500">
                            <th class="py-2 px-2">ID (PK)</th>
                            <th class="py-2 px-2">NOMBRE</th>
                            <th class="py-2 px-2">LOCK</th>
                            <th class="py-2 px-2 text-right">CAMBIO EXTERNO</th>
                        </tr>
                    </thead>
                    <tbody id="db-table-body" class="divide-y divide-slate-100 text-xs font-mono">
                        <!-- Filas de la BD se renderizan aquí -->
                    </tbody>
                </table>
            </div>
            <section class="border-t border-indigo-100 bg-indigo-50/70 p-3">
                <h3 class="text-xs font-bold text-indigo-950">SQL ejecutado pendiente de confirmar</h3>
                <p class="mt-1 text-[11px] text-indigo-900">Cambios visibles para esta transacción. La tabla superior muestra los datos confirmados.</p>
                <ul id="tx-changes" class="mt-2 space-y-1 text-xs font-mono" aria-live="polite"></ul>
            </section>
        </div>

    </main>

    <!-- CONSOLA SQL Y REGISTRO DE EVENTOS EN TIEMPO REAL -->
    <footer class="max-w-[1600px] w-full mx-auto px-4 pb-4">
        <div class="bg-slate-950 rounded-2xl border border-slate-800 shadow-xl overflow-hidden">
            <div class="bg-slate-900 px-4 py-2 border-b border-slate-800 flex items-center justify-between">
                <div class="flex items-center gap-2">
                    <span class="flex gap-1.5">
                        <span class="w-2.5 h-2.5 rounded-full bg-rose-500"></span>
                        <span class="w-2.5 h-2.5 rounded-full bg-amber-500"></span>
                        <span class="w-2.5 h-2.5 rounded-full bg-emerald-500"></span>
                    </span>
                    <span class="text-xs font-mono font-semibold text-slate-300 ml-2">Consola Hibernate SQL & Registro de Contexto de Persistencia</span>
                </div>
                <button onclick="clearLogs()" class="text-[11px] font-mono text-slate-400 hover:text-white transition">
                    Limpiar consola
                </button>
            </div>
            <div id="sql-console" class="sql-log p-3 h-44 overflow-y-auto font-mono text-xs space-y-1.5">
                <!-- Logs SQL y de eventos se insertan aquí -->
            </div>
        </div>
    </footer>

    <!-- Modal ligero para editar nombre de objeto (sin usar prompt/alert) -->
    <div id="edit-modal" class="hidden fixed inset-0 bg-slate-900/60 backdrop-blur-xs z-50 flex items-center justify-center p-4">
        <div class="bg-white rounded-2xl max-w-sm w-full p-5 shadow-2xl border border-slate-200 animate-pop-in">
            <h3 class="text-base font-bold text-slate-900 mb-1">Modificar atributo en Java</h3>
            <p id="edit-modal-desc" class="text-xs text-slate-500 mb-3 font-mono"></p>
            <label class="block text-xs font-semibold text-slate-700 mb-1">Nuevo valor para <code>nombre</code>:</label>
            <input id="edit-modal-input" type="text" class="w-full text-sm font-mono border border-slate-300 rounded-xl px-3 py-2 mb-4 focus:outline-none focus:ring-2 focus:ring-blue-500">
            <div class="flex justify-end gap-2">
                <button onclick="closeEditModal()" class="text-xs font-medium px-3 py-2 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 transition">Cancelar</button>
                <button onclick="confirmEditName()" class="text-xs font-semibold px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-700 text-white transition shadow-sm">Aplicar setter</button>
            </div>
        </div>
    </div>

    <script>
        /**
         * ESTADO GLOBAL DE LA SIMULACIÓN DE HIBERNATE (JAKARTA PERSISTENCE)
         */
        function initialState() {
            return {
                sessionOpen: true,
                txActive: true,
                rollbackOnly: false,
                varCounter: 1,
                editingObjUid: null,
                dbRows: [
                    { id: 1001, nombre: 'Lluis Gomis' },
                    { id: 1002, nombre: 'Marta Pérez' }
                ],
                // Filas escritas por el flush. null representa un DELETE.
                txChanges: new Map(),
                lockedIds: new Set(),
                objects: []
            };
        }

        let state = initialState();

        function readDbRow(id) {
            if (state.txChanges.has(id)) return state.txChanges.get(id);
            return state.dbRows.find(row => row.id === id);
        }

        // Nombres para simular una actualización desde otra conexión
        const externalNames = ['Carlos Ruiz', 'Ana Belén', 'Javier Sanz', 'Lucía Méndez', 'David Toro', 'Sofía Gil'];

        /**
         * INICIALIZACIÓN Y RENDERIZADO
         */
        window.onload = function () {
            logEvent('INFO', 'SessionFactory inicializada. Contexto de persistencia (Session) abierto y transacción iniciada.');
            renderAll();
        };

        function resetAll() {
            state = initialState();
            clearLogs();
            logEvent('INFO', 'Simulador reiniciado. Base de datos restaurada con IDs 1001 y 1002.');
            setDidacticMessage('Simulación reiniciada. Crea un objeto nuevo o consulta uno existente desde la base de datos.');
            renderAll();
        }

        function renderAll() {
            renderSessionAndTxHeader();
            renderJvmObjects();
            renderSessionObjects();
            renderDbTable();
        }

        /**
         * ACTUALIZACIÓN DE CABECERA (SESSION & TRANSACTION)
         */
        function renderSessionAndTxHeader() {
            const badgeSession = document.getElementById('badge-session');
            const btnToggleSession = document.getElementById('btn-toggle-session');
            const sessionPanel = document.getElementById('session-panel');
            const sessionHeader = document.getElementById('session-header');

            if (state.sessionOpen) {
                badgeSession.textContent = 'ABIERTA';
                badgeSession.className = 'text-xs font-mono font-semibold px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 border border-emerald-300';
                btnToggleSession.textContent = 'session.close()';
                btnToggleSession.className = 'text-xs font-medium bg-slate-800 hover:bg-slate-700 text-white px-3 py-1.5 rounded-lg transition shadow-sm';
                sessionPanel.className = 'lg:col-span-3 bg-white rounded-2xl border-2 border-emerald-500 shadow-md flex flex-col overflow-hidden transition-colors duration-300';
                sessionHeader.className = 'bg-emerald-800 text-white px-4 py-3 flex items-center justify-between transition-colors duration-300';
            } else {
                badgeSession.textContent = 'CERRADA';
                badgeSession.className = 'text-xs font-mono font-semibold px-2 py-0.5 rounded-full bg-rose-100 text-rose-800 border border-rose-300';
                btnToggleSession.textContent = 'openSession()';
                btnToggleSession.className = 'text-xs font-medium bg-emerald-600 hover:bg-emerald-700 text-white px-3 py-1.5 rounded-lg transition shadow-sm';
                sessionPanel.className = 'lg:col-span-3 bg-slate-100 rounded-2xl border-2 border-rose-300 shadow-sm flex flex-col overflow-hidden transition-colors duration-300 opacity-90';
                sessionHeader.className = 'bg-slate-700 text-white px-4 py-3 flex items-center justify-between transition-colors duration-300';
            }

            const badgeTx = document.getElementById('badge-tx');
            const btnBeginTx = document.getElementById('btn-begin-tx');
            const btnCommitTx = document.getElementById('btn-commit-tx');

            if (state.txActive && state.sessionOpen) {
                badgeTx.textContent = state.rollbackOnly ? 'SOLO ROLLBACK' : 'ACTIVA';
                badgeTx.className = 'text-xs font-mono font-semibold px-2 py-0.5 rounded-full bg-amber-100 text-amber-800 border border-amber-300';
                btnBeginTx.disabled = true;
                btnCommitTx.disabled = state.rollbackOnly;
            } else {
                badgeTx.textContent = 'INACTIVA';
                badgeTx.className = 'text-xs font-mono font-semibold px-2 py-0.5 rounded-full bg-slate-200 text-slate-600 border border-slate-300';
                btnBeginTx.disabled = !state.sessionOpen;
                btnCommitTx.disabled = true;
            }

            document.getElementById('btn-flush-tx').disabled = !state.sessionOpen || !state.txActive || state.rollbackOnly;
            document.getElementById('btn-rollback-tx').disabled = !state.sessionOpen || !state.txActive;

            // Contador de operaciones pendientes en Write-Behind
            const pendingOps = state.objects.filter(o => o.pendingOp !== null);
            const pendingBadge = document.getElementById('pending-ops-count');
            const wbSummary = document.getElementById('write-behind-summary');

            if (pendingOps.length > 0) {
                pendingBadge.textContent = pendingOps.length;
                pendingBadge.classList.remove('hidden');
                const summaryText = pendingOps.map(o => `${o.pendingOp}(#${o.id})`).join(', ');
                wbSummary.textContent = summaryText;
                wbSummary.className = 'font-mono font-bold text-amber-700';
            } else {
                pendingBadge.classList.add('hidden');
                wbSummary.textContent = 'Sin cambios pendientes';
                wbSummary.className = 'font-mono text-emerald-700';
            }
        }

        /**
         * RENDERIZADO DE OBJETOS EN JVM (TRANSIENT & DETACHED)
         */
        function renderJvmObjects() {
            const container = document.getElementById('jvm-container');
            const jvmObjs = state.objects.filter(o => o.status === 'TRANSIENT' || o.status === 'DETACHED');
            document.getElementById('jvm-count').textContent = `${jvmObjs.length} obj`;

            if (jvmObjs.length === 0) {
                container.innerHTML = `
                    <div class="h-full flex flex-col items-center justify-center text-center p-4 text-slate-400 border-2 border-dashed border-slate-200 rounded-xl">
                        <p class="text-xs font-medium">Sin objetos fuera de sesión</p>
                        <p class="text-[11px] mt-1">Usa <code>new Profesor()</code> para crear uno en estado Transient o haz <code>detach()</code> a uno persistente.</p>
                    </div>
                `;
                return;
            }

            container.innerHTML = jvmObjs.map(obj => {
                const isTransient = obj.status === 'TRANSIENT';
                const badgeClass = isTransient
                    ? 'bg-amber-100 text-amber-800 border-amber-300'
                    : 'bg-slate-200 text-slate-700 border-slate-300';
                const cardBorder = isTransient ? 'border-amber-300' : 'border-slate-300';

                // Si es un proxy cerrado sin inicializar
                if (obj.isProxy && !obj.proxyInitialized) {
                    return `
                        <div class="bg-white rounded-xl border-2 border-purple-300 p-3 shadow-xs animate-pop-in">
                            <div class="flex items-center justify-between mb-2">
                                <span class="font-mono text-xs font-bold text-purple-900 bg-purple-100 px-2 py-0.5 rounded">var ${obj.varName} (Proxy)</span>
                                <span class="text-[10px] font-bold uppercase px-2 py-0.5 rounded-full bg-rose-100 text-rose-800 border border-rose-200">DETACHED PROXY</span>
                            </div>
                            <div class="text-xs font-mono text-slate-600 mb-2 bg-slate-50 p-2 rounded-lg border border-slate-200">
                                <div>id: <strong>${obj.id}</strong></div>
                                <div class="text-rose-600 italic">nombre: [Sin inicializar]</div>
                            </div>
                            <button onclick="accessProxy('${obj.uid}')" class="w-full text-xs font-mono font-semibold bg-rose-600 hover:bg-rose-700 text-white py-1.5 px-2 rounded-lg transition">
                                ${obj.varName}.getNombre() ⚠️
                            </button>
                        </div>
                    `;
                }

                return `
                    <div class="bg-white rounded-xl border-2 ${cardBorder} p-3 shadow-xs animate-pop-in">
                        <div class="flex items-center justify-between mb-2">
                            <span class="font-mono text-xs font-bold text-slate-800 bg-slate-100 px-2 py-0.5 rounded">ref: ${obj.varName}</span>
                            <span class="text-[10px] font-bold uppercase px-2 py-0.5 rounded-full border ${badgeClass}">${obj.status}</span>
                        </div>
                        <div class="text-xs font-mono text-slate-700 mb-3 bg-slate-50 p-2 rounded-lg border border-slate-200 space-y-0.5">
                            <div>@Id id: <strong class="text-slate-900">${obj.id}</strong></div>
                            <div>nombre: <strong class="text-slate-900">"${escapeHtml(obj.nombre)}"</strong></div>
                        </div>
                        <div class="grid grid-cols-2 gap-1.5">
                            <button onclick="openEditModal('${obj.uid}')" class="text-[11px] font-mono bg-slate-100 hover:bg-slate-200 text-slate-800 font-medium py-1.5 px-2 rounded-lg border border-slate-300 transition">
                                setNombre()
                            </button>
                            ${isTransient ? `
                                <button onclick="sessionPersist('${obj.uid}')" class="text-[11px] font-mono bg-emerald-600 hover:bg-emerald-700 text-white font-semibold py-1.5 px-2 rounded-lg transition shadow-xs">
                                    persist(${obj.varName})
                                </button>
                            ` : ''}
                            <button onclick="sessionMerge('${obj.uid}')" class="${isTransient ? 'col-span-2' : ''} text-[11px] font-mono bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-1.5 px-2 rounded-lg transition shadow-xs">
                                merge(${obj.varName})
                            </button>
                        </div>
                    </div>
                `;
            }).join('');
        }

        /**
         * RENDERIZADO DE OBJETOS EN CONTEXTO DE PERSISTENCIA (PERSISTENT & PROXIES)
         */
        function renderSessionObjects() {
            const container = document.getElementById('session-container');
            const persistentObjs = state.objects.filter(o => o.status === 'PERSISTENT' || o.status === 'REMOVED');
            document.getElementById('session-count').textContent = `${persistentObjs.length} obj`;

            if (!state.sessionOpen) {
                container.innerHTML = `
                    <div class="h-full flex flex-col items-center justify-center text-center p-4 text-rose-700 bg-rose-50/70 border-2 border-dashed border-rose-300 rounded-xl">
                        <svg class="w-8 h-8 text-rose-500 mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"/>
                        </svg>
                        <p class="text-xs font-bold uppercase">Session Cerrada</p>
                        <p class="text-[11px] mt-1">La caché de primer nivel ha sido vaciada. Todos los objetos gestionados pasaron a estado <strong>Detached</strong>.</p>
                    </div>
                `;
                return;
            }

            if (persistentObjs.length === 0) {
                container.innerHTML = `
                    <div class="h-full flex flex-col items-center justify-center text-center p-4 text-emerald-700/70 border-2 border-dashed border-emerald-200 rounded-xl">
                        <p class="text-xs font-medium">Caché de 1er nivel vacía</p>
                        <p class="text-[11px] mt-1">Usa <code>persist()</code>, <code>find()</code>, <code>getReference()</code> o <code>merge()</code> para gestionar entidades aquí.</p>
                    </div>
                `;
                return;
            }

            container.innerHTML = persistentObjs.map(obj => {
                // Caso especial: Proxy no inicializado (Lazy)
                if (obj.isProxy && !obj.proxyInitialized) {
                    return `
                        <div class="bg-white rounded-xl border-2 border-purple-400 p-3 shadow-sm animate-pop-in">
                            <div class="flex items-center justify-between mb-2">
                                <span class="font-mono text-xs font-bold text-purple-900 bg-purple-100 px-2 py-0.5 rounded">ref: ${obj.varName}</span>
                                <span class="text-[10px] font-bold uppercase px-2 py-0.5 rounded-full bg-purple-600 text-white">PROXY (LAZY)</span>
                            </div>
                            <div class="text-xs font-mono text-slate-700 mb-3 bg-purple-50/70 p-2 rounded-lg border border-purple-200 space-y-0.5">
                                <div>@Id id: <strong>${obj.id}</strong></div>
                                <div class="text-purple-700 italic">nombre: &lt;Proxy sin hidratar&gt;</div>
                            </div>
                            <div class="grid grid-cols-2 gap-1.5">
                                <button onclick="accessProxy('${obj.uid}')" class="col-span-2 text-[11px] font-mono bg-purple-600 hover:bg-purple-700 text-white font-semibold py-1.5 px-2 rounded-lg transition shadow-xs">
                                    ${obj.varName}.getNombre() (Disparar SQL)
                                </button>
                                <button onclick="sessionDetach('${obj.uid}')" class="col-span-2 text-[11px] font-mono bg-slate-100 hover:bg-slate-200 text-slate-700 py-1 px-2 rounded-lg border border-slate-300 transition">
                                    detach(${obj.varName})
                                </button>
                            </div>
                        </div>
                    `;
                }

                // Badges de operación pendiente en Write-Behind
                let opBadge = '';
                if (obj.pendingOp === 'INSERT') {
                    opBadge = `<span class="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-blue-100 text-blue-800 border border-blue-300">PENDIENTE: INSERT</span>`;
                } else if (obj.pendingOp === 'UPDATE') {
                    opBadge = `<span class="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-amber-100 text-amber-800 border border-amber-300">DIRTY: UPDATE</span>`;
                } else if (obj.pendingOp === 'DELETE') {
                    opBadge = `<span class="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-rose-100 text-rose-800 border border-rose-300">PENDIENTE: DELETE</span>`;
                }

                const cardBorder = obj.status === 'REMOVED' ? 'border-rose-400 bg-rose-50/30' : 'border-emerald-400 bg-white';

                return `
                    <div class="rounded-xl border-2 ${cardBorder} p-3 shadow-sm animate-pop-in">
                        <div class="flex items-center justify-between mb-1.5">
                            <span class="font-mono text-xs font-bold text-emerald-950 bg-emerald-100 px-2 py-0.5 rounded">ref: ${obj.varName}</span>
                            <span class="text-[10px] font-bold uppercase px-2 py-0.5 rounded-full ${obj.status === 'REMOVED' ? 'bg-rose-700' : 'bg-emerald-600'} text-white">${obj.status}</span>
                        </div>
                        ${opBadge ? `<div class="mb-2">${opBadge}</div>` : ''}
                        <div class="text-xs font-mono text-slate-700 mb-3 bg-slate-50 p-2 rounded-lg border border-slate-200 space-y-0.5 ${obj.status === 'REMOVED' ? 'line-through opacity-60' : ''}">
                            <div>@Id id: <strong class="text-slate-900">${obj.id}</strong></div>
                            <div>nombre: <strong class="text-slate-900">"${escapeHtml(obj.nombre)}"</strong></div>
                            ${obj.snapshotNombre !== null ? `<div class="text-[10px] text-slate-400">snapshot BD: "${escapeHtml(obj.snapshotNombre)}"</div>` : ''}
                        </div>
                        <div class="grid grid-cols-2 gap-1.5">
                            <button onclick="openEditModal('${obj.uid}')" ${obj.status === 'REMOVED' ? 'disabled' : ''} class="text-[11px] font-mono bg-amber-50 hover:bg-amber-100 disabled:opacity-40 text-amber-900 font-medium py-1.5 px-2 rounded-lg border border-amber-300 transition">
                                setNombre()
                            </button>
                            <button onclick="sessionRefresh('${obj.uid}')" ${obj.pendingOp === 'INSERT' || obj.status === 'REMOVED' ? 'disabled' : ''} class="text-[11px] font-mono bg-sky-50 hover:bg-sky-100 disabled:opacity-40 text-sky-900 font-medium py-1.5 px-2 rounded-lg border border-sky-300 transition">
                                refresh()
                            </button>
                            <button onclick="sessionDetach('${obj.uid}')" ${obj.status === 'REMOVED' ? 'disabled' : ''} class="disabled:opacity-40 text-[11px] font-mono bg-slate-100 hover:bg-slate-200 text-slate-800 font-medium py-1.5 px-2 rounded-lg border border-slate-300 transition">
                                detach()
                            </button>
                            <button onclick="sessionMerge('${obj.uid}')" ${obj.status === 'REMOVED' ? 'disabled' : ''} class="disabled:opacity-40 text-[11px] font-mono bg-indigo-50 hover:bg-indigo-100 text-indigo-900 font-medium py-1.5 px-2 rounded-lg border border-indigo-300 transition">
                                merge()
                            </button>
                            <button onclick="sessionLock('${obj.uid}')" ${!state.txActive || state.rollbackOnly || obj.pendingOp === 'INSERT' || obj.status === 'REMOVED' ? 'disabled' : ''} class="text-[11px] font-mono bg-purple-50 hover:bg-purple-100 disabled:opacity-40 text-purple-900 font-medium py-1.5 px-2 rounded-lg border border-purple-300 transition">
                                lock(PESSIMISTIC_WRITE)
                            </button>
                            <button onclick="sessionRemove('${obj.uid}')" ${obj.status === 'REMOVED' ? 'disabled' : ''} class="text-[11px] font-mono bg-rose-600 hover:bg-rose-700 disabled:opacity-40 text-white font-semibold py-1.5 px-2 rounded-lg transition shadow-xs">
                                remove()
                            </button>
                        </div>
                    </div>
                `;
            }).join('');
        }

        /**
         * RENDERIZADO DE LA TABLA EN BASE DE DATOS RELACIONAL
         */
        function renderDbTable() {
            const txChanges = document.getElementById('tx-changes');
            const changes = [...state.txChanges].map(([id, row]) => {
                const original = state.dbRows.find(entry => entry.id === id);
                if (row === null) {
                    const label = original ? 'DELETE' : 'INSERT y DELETE en esta transacción';
                    return `<li class="text-rose-800">${label} #${id}</li>`;
                }
                return `<li class="text-indigo-950">${original ? 'UPDATE' : 'INSERT'} #${id} · ${escapeHtml(row.nombre)}</li>`;
            });
            txChanges.innerHTML = changes.join('') || '<li class="text-slate-500">Sin cambios sincronizados pendientes de confirmar.</li>';

            const tbody = document.getElementById('db-table-body');
            document.getElementById('db-count').textContent = `${state.dbRows.length} filas`;

            if (state.dbRows.length === 0) {
                tbody.innerHTML = `<tr><td colspan="4" class="py-6 text-center text-slate-400 italic">Tabla PROFESOR vacía</td></tr>`;
                return;
            }

            tbody.innerHTML = state.dbRows.map(row => `
                <tr class="hover:bg-indigo-50/40 transition ${state.lockedIds.has(row.id) ? 'bg-amber-50/80' : ''}">
                    <td class="py-2.5 px-2 font-bold text-indigo-950">${row.id}</td>
                    <td class="py-2.5 px-2 text-slate-800">"${escapeHtml(row.nombre)}"</td>
                    <td class="py-2.5 px-2">
                        ${state.lockedIds.has(row.id)
                            ? `<span class="inline-flex items-center gap-1 text-[10px] font-bold bg-amber-100 text-amber-800 border border-amber-300 px-1.5 py-0.5 rounded" title="Bloqueado por SELECT ... FOR UPDATE">🔒 FOR UPDATE</span>`
                            : `<span class="text-[10px] text-slate-400">Libre</span>`
                        }
                    </td>
                    <td class="py-2.5 px-2 text-right">
                        <button onclick="simulateExternalUpdate(${row.id})" ${state.lockedIds.has(row.id) || state.txChanges.has(row.id) ? 'disabled' : ''} title="Actualiza esta fila desde otra conexión" class="disabled:opacity-40 text-[10px] bg-slate-800 hover:bg-slate-700 text-white px-2 py-1 rounded transition">
                            Cambiar nombre
                        </button>
                    </td>
                </tr>
            `).join('');
        }

        /**
         * ACCIONES DEL CICLO DE VIDA Y MÉTODOS DE HIBERNATE
         */

        // 1. new Profesor(id, nombre) -> Estado TRANSIENT
        function createTransient() {
            const idInput = document.getElementById('input-new-id');
            const nameInput = document.getElementById('input-new-nombre');
            const id = parseInt(idInput.value);
            const nombre = nameInput.value.trim();

            if (!id || !nombre) {
                setDidacticMessage('Introduce un ID numérico y un nombre válido para instanciar el objeto.');
                return;
            }

            const varName = `p${state.varCounter++}`;
            const newObj = {
                uid: 'uid_' + Date.now() + '_' + Math.random().toString(36).substr(2, 5),
                varName: varName,
                id: id,
                nombre: nombre,
                snapshotNombre: null,
                status: 'TRANSIENT',
                pendingOp: null,
                isProxy: false,
                proxyInitialized: true
            };

            state.objects.push(newObj);
            idInput.value = id + 1;

            logEvent('JAVA', `Profesor ${varName} = new Profesor(${id}, "${nombre}"); // Estado: TRANSIENT`);
            setDidacticMessage(`Has instanciado <code>${varName}</code> en la memoria JVM. Su estado es <strong>Transient (Transitorio)</strong>: Hibernate aún no lo conoce y no existe en la base de datos.`);
            renderAll();
        }

        // 2. session.persist(obj) -> TRANSIENT a PERSISTENT
        function sessionPersist(uid) {
            if (!checkSessionOpen()) return;
            const obj = state.objects.find(o => o.uid === uid);
            if (!obj) return;

            // Verificar si ya existe otro objeto persistente con el mismo ID en la sesión
            const existingInSession = state.objects.find(o => o.status === 'PERSISTENT' && o.id === obj.id);
            if (existingInSession) {
                logEvent('ERROR', `NonUniqueObjectException: Ya existe una instancia asociada a la sesión con ID=${obj.id} (${existingInSession.varName}).`);
                setDidacticMessage(`<strong>¡Error!</strong> Ya existe un objeto con <code>id=${obj.id}</code> en el Contexto de Persistencia. Hibernate prohíbe tener dos instancias distintas con la misma clave primaria en la misma <code>Session</code>.`);
                return;
            }

            obj.status = 'PERSISTENT';
            obj.pendingOp = 'INSERT';
            animateArrow('arrow-jvm-to-session');

            logEvent('HIBERNATE', `session.persist(${obj.varName}); // ${obj.varName} pasa a PERSISTENT. INSERT pendiente de flush.`);
            setDidacticMessage(`<code>session.persist(${obj.varName})</code> ha movido el objeto al <strong>Contexto de Persistencia</strong>. Fíjate en la consola SQL: <strong>todavía NO se ha ejecutado el INSERT</strong> en la base de datos. Pulsa <code>session.flush()</code> para ejecutar el SQL dentro de la transacción o <code>tx.commit()</code> para sincronizar y confirmar.`);
            renderAll();
        }

        // 3. session.find(Profesor.class, id) -> Carga inmediata (Eager)
        function sessionFind() {
            if (!checkSessionOpen()) return;
            const id = parseInt(document.getElementById('input-query-id').value);
            if (!id) return;

            if (state.objects.some(obj => obj.id === id && obj.status === 'REMOVED')) {
                logEvent('HIBERNATE', `session.find(Profesor.class, ${id}) -> null; entidad marcada para eliminar.`);
                setDidacticMessage('La entidad está marcada para eliminar en esta sesión. <code>find()</code> devuelve <code>null</code>.');
                return;
            }

            // Comprobar si ya está en la caché de 1er nivel
            const cached = state.objects.find(o => o.status === 'PERSISTENT' && o.id === id);
            if (cached) {
                if (cached.isProxy && !cached.proxyInitialized) {
                    accessProxy(cached.uid, 'find');
                    return;
                }
                logEvent('CACHE', `session.find(Profesor.class, ${id}) -> ¡Cache Hit! Devuelto desde Caché 1er Nivel (${cached.varName}) sin consultar BD.`);
                setDidacticMessage(`<strong>¡Acierto de Caché de Primer Nivel!</strong> El objeto con <code>id=${id}</code> ya estaba cargado en la <code>Session</code> (<code>${cached.varName}</code>), por lo que Hibernate lo devuelve directamente sin lanzar ningún <code>SELECT</code>.`);
                return;
            }

            animateArrow('arrow-db-to-session');
            logEvent('SQL', `SELECT p1_0.id, p1_0.nombre FROM Profesor p1_0 WHERE p1_0.id = ${id}`);

            const dbRow = readDbRow(id);
            if (!dbRow) {
                logEvent('HIBERNATE', `session.find(Profesor.class, ${id}) -> No existe fila en BD. Retorna null.`);
                setDidacticMessage(`<code>session.find(Profesor.class, ${id})</code> lanzó un <code>SELECT</code> inmediato a la base de datos, pero no encontró ningún registro y devolvió <code>null</code> de forma segura.`);
                return;
            }

            const varName = `p${state.varCounter++}`;
            const loadedObj = {
                uid: 'uid_' + Date.now() + '_' + Math.random().toString(36).substr(2, 5),
                varName: varName,
                id: dbRow.id,
                nombre: dbRow.nombre,
                snapshotNombre: dbRow.nombre,
                status: 'PERSISTENT',
                pendingOp: null,
                isProxy: false,
                proxyInitialized: true
            };
            state.objects.push(loadedObj);

            logEvent('HIBERNATE', `Entidad cargada como ${varName} (id=${dbRow.id}, nombre="${dbRow.nombre}") en estado PERSISTENT.`);
            setDidacticMessage(`<code>session.find()</code> ejecutó un <code>SELECT</code> inmediato y guardó una copia en la caché de sesión (<code>${varName}</code>) en estado <strong>Persistent</strong>, manteniendo un <em>snapshot</em> original para detectar cambios futuros.`);
            renderAll();
        }

        // 4. session.getReference(Profesor.class, id) -> Proxy (Lazy Loading)
        function sessionGetReference() {
            if (!checkSessionOpen()) return;
            const id = parseInt(document.getElementById('input-query-id').value);
            if (!id) return;

            const cached = state.objects.find(o => o.status === 'PERSISTENT' && o.id === id);
            if (cached) {
                logEvent('CACHE', `session.getReference(Profesor.class, ${id}) -> Ya existe en sesión (${cached.varName}).`);
                setDidacticMessage(`El objeto con <code>id=${id}</code> ya estaba en la sesión (<code>${cached.varName}</code>), por lo que se devuelve esa misma instancia.`);
                return;
            }

            const varName = `proxy${state.varCounter++}`;
            const proxyObj = {
                uid: 'uid_' + Date.now() + '_' + Math.random().toString(36).substr(2, 5),
                varName: varName,
                id: id,
                nombre: null,
                snapshotNombre: null,
                status: 'PERSISTENT',
                pendingOp: null,
                isProxy: true,
                proxyInitialized: false
            };
            state.objects.push(proxyObj);

            logEvent('HIBERNATE', `Profesor ${varName} = session.getReference(Profesor.class, ${id}); // Proxy creado SIN ejecutar SQL.`);
            setDidacticMessage(`<code>session.getReference()</code> ha creado un <strong>Proxy</strong> (<code>${varName}</code>) que solo conoce su <code>id=${id}</code>. Observa que <strong>NO se ha lanzado ninguna consulta SQL</strong> todavía (Carga Diferida / <em>Lazy Loading</em>). Pulsa <code>${varName}.getNombre()</code> para ver qué ocurre.`);
            renderAll();
        }

        // Acceder a un atributo de un Proxy (hidratación o LazyInitializationException)
        function accessProxy(uid, operation = 'getNombre') {
            const obj = state.objects.find(o => o.uid === uid);
            if (!obj) return;

            if (!state.sessionOpen || obj.status !== 'PERSISTENT') {
                logEvent('ERROR', `org.hibernate.LazyInitializationException: could not initialize proxy [Profesor#${obj.id}] - no Session!`);
                setDidacticMessage(`<strong>¡Excepción LazyInitializationException!</strong> Intentaste leer <code>${obj.varName}.getNombre()</code> cuando la <code>Session</code> ya estaba cerrada. Como el Proxy no tenía los datos cargados y perdió su conexión con Hibernate, falla en tiempo de ejecución.`);
                return;
            }

            animateArrow('arrow-db-to-session');
            logEvent('SQL', `SELECT p1_0.id, p1_0.nombre FROM Profesor p1_0 WHERE p1_0.id = ${obj.id} /* Inicializando Proxy ${obj.varName} */`);

            const dbRow = readDbRow(obj.id);
            if (!dbRow) {
                if (operation === 'find') {
                    state.objects = state.objects.filter(entry => entry.uid !== uid);
                    logEvent('HIBERNATE', `session.find(Profesor.class, ${obj.id}) -> null.`);
                    setDidacticMessage('<code>find()</code> intentó cargar la referencia, pero la fila no existe. Devuelve <code>null</code>.');
                    renderAll();
                    return;
                }
                logEvent('ERROR', `jakarta.persistence.EntityNotFoundException: Unable to find Profesor with id ${obj.id}`);
                setDidacticMessage(`<strong>¡EntityNotFoundException!</strong> Al intentar inicializar el Proxy <code>${obj.varName}</code>, Hibernate fue a la BD y descubrió que el <code>id=${obj.id}</code> no existe.`);
                return;
            }

            obj.nombre = dbRow.nombre;
            obj.snapshotNombre = dbRow.nombre;
            obj.proxyInitialized = true;

            logEvent('HIBERNATE', `Proxy ${obj.varName} hidratado correctamente con nombre="${dbRow.nombre}".`);
            setDidacticMessage(`Al llamar a <code>${operation === 'find' ? 'session.find()' : obj.varName + '.getNombre()'}</code> con la sesión abierta, Hibernate interceptó la llamada, lanzó el <code>SELECT</code> diferido y cargó los datos reales en el objeto.`);
            renderAll();
        }

        // 5. Modificar atributo (Dirty Checking)
        function openEditModal(uid) {
            const obj = state.objects.find(o => o.uid === uid);
            if (!obj) return;
            state.editingObjUid = uid;
            document.getElementById('edit-modal-desc').textContent = `${obj.varName}.setNombre(...) [Estado: ${obj.status}]`;
            document.getElementById('edit-modal-input').value = obj.nombre || '';
            document.getElementById('edit-modal').classList.remove('hidden');
            document.getElementById('edit-modal-input').focus();
        }

        function closeEditModal() {
            state.editingObjUid = null;
            document.getElementById('edit-modal').classList.add('hidden');
        }

        function confirmEditName() {
            const newName = document.getElementById('edit-modal-input').value.trim();
            const obj = state.objects.find(o => o.uid === state.editingObjUid);
            closeEditModal();
            if (!obj || !newName) return;

            const oldName = obj.nombre;
            obj.nombre = newName;

            logEvent('JAVA', `${obj.varName}.setNombre("${newName}"); // Antes: "${oldName}"`);

            if (obj.status === 'PERSISTENT') {
                if (obj.pendingOp !== 'INSERT' && obj.pendingOp !== 'DELETE') {
                    if (obj.nombre !== obj.snapshotNombre) {
                        obj.pendingOp = 'UPDATE';
                        logEvent('HIBERNATE', `Dirty Checking: Hibernate detecta cambio en ${obj.varName} ("${obj.snapshotNombre}" -> "${obj.nombre}"). UPDATE pendiente de flush.`);
                        setDidacticMessage(`<strong>¡Dirty Checking en acción!</strong> Como <code>${obj.varName}</code> está en estado <strong>Persistent</strong>, Hibernate compara su valor actual con su <em>snapshot</em> original y programa automáticamente un <code>UPDATE</code> para el próximo <code>flush()</code> sin que tengas que llamar a ningún método de actualización.`);
                    } else {
                        obj.pendingOp = null;
                        logEvent('HIBERNATE', `Dirty Checking: ${obj.varName} vuelve a coincidir con el snapshot de BD. Se cancela el UPDATE.`);
                    }
                }
            } else if (obj.status === 'TRANSIENT') {
                setDidacticMessage('Has modificado un objeto transitorio. Sus valores se guardarán si lo haces persistente con <code>persist()</code>.');
            } else {
                setDidacticMessage(`Has modificado el atributo en Java sobre un objeto <strong>${obj.status}</strong>. Como está fuera del Contexto de Persistencia, <strong>Hibernate ignora este cambio</strong> y nunca lo guardará en la BD salvo que hagas <code>merge()</code>.`);
            }
            renderAll();
        }

        // 6. session.detach(obj) -> PERSISTENT a DETACHED
        function sessionDetach(uid) {
            if (!checkSessionOpen()) return;
            const obj = state.objects.find(o => o.uid === uid);
            if (!obj) return;

            obj.status = 'DETACHED';
            obj.pendingOp = null; // Se pierden cambios no confirmados en caché
            animateArrow('arrow-session-to-jvm');

            logEvent('HIBERNATE', `session.detach(${obj.varName}); // Expulsado de caché. Estado ahora es DETACHED.`);
            setDidacticMessage(`<code>session.detach(${obj.varName})</code> ha sacado el objeto de la caché de primer nivel. Ahora está <strong>Detached (Desvinculado)</strong>: sigue existiendo en Java, pero Hibernate deja de vigilar sus cambios.`);
            renderAll();
        }

        // 7. session.merge(obj) -> Reincorpora y devuelve NUEVA referencia gestionada
        function sessionMerge(uid) {
            if (!checkSessionOpen()) return;
            const sourceObj = state.objects.find(o => o.uid === uid);
            if (!sourceObj) return;

            // Caso A: El objeto YA estaba en estado PERSISTENT -> devuelve la misma referencia
            if (sourceObj.status === 'PERSISTENT') {
                logEvent('HIBERNATE', `Profesor ref = session.merge(${sourceObj.varName}); // Ya era PERSISTENT: devuelve la MISMA referencia (${sourceObj.varName} == ref es true).`);
                setDidacticMessage(`Como <code>${sourceObj.varName}</code> <strong>ya estaba en estado Persistent</strong>, <code>merge()</code> devuelve exactamente la misma referencia (<code>p1 == p2</code> es <code>true</code>).`);
                return;
            }

            // Caso B: El objeto era TRANSIENT o DETACHED -> sourceObj sigue fuera, se devuelve una NUEVA referencia gestionada
            animateArrow('arrow-jvm-to-session');
            let managedObj = state.objects.find(o => o.status === 'PERSISTENT' && o.id === sourceObj.id);
            const dbRow = readDbRow(sourceObj.id);

            if (managedObj) {
                // Ya existía una copia en la sesión: se copian los valores sobre ella
                managedObj.nombre = sourceObj.nombre;
                if (managedObj.nombre !== managedObj.snapshotNombre && managedObj.pendingOp !== 'INSERT') {
                    managedObj.pendingOp = 'UPDATE';
                } else if (managedObj.pendingOp === 'UPDATE') {
                    managedObj.pendingOp = null;
                }
                logEvent('HIBERNATE', `Profesor ${managedObj.varName} = session.merge(${sourceObj.varName}); // Copia estado a instancia gestionada existente. (${sourceObj.varName} == ${managedObj.varName} es FALSE).`);
            } else {
                // No estaba en la sesión: Hibernate consulta BD o crea nueva instancia gestionada
                const newVarName = `p${state.varCounter++}`;
                if (dbRow) {
                    logEvent('SQL', `SELECT p1_0.id, p1_0.nombre FROM Profesor p1_0 WHERE p1_0.id = ${sourceObj.id} /* Ejecutado por merge() */`);
                    const needsUpdate = dbRow.nombre !== sourceObj.nombre;
                    managedObj = {
                        uid: 'uid_' + Date.now() + '_' + Math.random().toString(36).substr(2, 5),
                        varName: newVarName,
                        id: sourceObj.id,
                        nombre: sourceObj.nombre,
                        snapshotNombre: dbRow.nombre,
                        status: 'PERSISTENT',
                        pendingOp: needsUpdate ? 'UPDATE' : null,
                        isProxy: false,
                        proxyInitialized: true
                    };
                } else {
                    managedObj = {
                        uid: 'uid_' + Date.now() + '_' + Math.random().toString(36).substr(2, 5),
                        varName: newVarName,
                        id: sourceObj.id,
                        nombre: sourceObj.nombre,
                        snapshotNombre: null,
                        status: 'PERSISTENT',
                        pendingOp: 'INSERT',
                        isProxy: false,
                        proxyInitialized: true
                    };
                }
                state.objects.push(managedObj);
                logEvent('HIBERNATE', `Profesor ${newVarName} = session.merge(${sourceObj.varName}); // Devuelve NUEVA referencia gestionada. ¡OJO! ${sourceObj.varName} sigue siendo ${sourceObj.status} (${sourceObj.varName} == ${newVarName} es FALSE).`);
            }

            setDidacticMessage(`<strong>¡Detalle clave de <code>merge()</code>!</strong> La variable original <code>${sourceObj.varName}</code> <strong>sigue fuera de la sesión</strong> (${sourceObj.status}). Hibernate ha devuelto una <strong>nueva referencia gestionada</strong> (<code>${managedObj.varName}</code>) dentro del Contexto de Persistencia. En Java: <code>${sourceObj.varName} == ${managedObj.varName}</code> es <code>false</code>.`);
            renderAll();
        }

        // 8. session.refresh(obj) -> Recarga desde BD sobrescribiendo memoria
        function sessionRefresh(uid) {
            if (!checkSessionOpen()) return;
            const obj = state.objects.find(o => o.uid === uid);
            if (!obj) return;

            animateArrow('arrow-db-to-session');
            logEvent('SQL', `SELECT p1_0.id, p1_0.nombre FROM Profesor p1_0 WHERE p1_0.id = ${obj.id} /* session.refresh(${obj.varName}) */`);

            const dbRow = readDbRow(obj.id);
            if (!dbRow) {
                logEvent('ERROR', `jakarta.persistence.EntityNotFoundException: No row with the given identifier exists: [Profesor#${obj.id}]`);
                setDidacticMessage(`<strong>¡Error en refresh()!</strong> El registro con <code>id=${obj.id}</code> no existe en la base de datos. <code>refresh()</code> solo puede usarse con filas que ya existan en la BD.`);
                return;
            }

            const prevName = obj.nombre;
            obj.nombre = dbRow.nombre;
            obj.snapshotNombre = dbRow.nombre;
            obj.pendingOp = null;

            logEvent('HIBERNATE', `session.refresh(${obj.varName}); // Sobrescrito "${prevName}" con valor real de BD: "${dbRow.nombre}".`);
            setDidacticMessage(`<code>session.refresh(${obj.varName})</code> ha vuelto a leer la fila desde la base de datos (<code>"${escapeHtml(dbRow.nombre)}"</code>), descartando los cambios locales que aún no se habían enviado mediante <code>flush()</code>.`);
            renderAll();
        }

        // 9. session.remove(obj) -> REMOVED
        function sessionRemove(uid) {
            if (!checkSessionOpen()) return;
            const obj = state.objects.find(o => o.uid === uid);
            if (!obj || obj.status !== 'PERSISTENT') return;

            const pendingInsert = obj.pendingOp === 'INSERT';
            obj.status = 'REMOVED';
            obj.pendingOp = pendingInsert ? null : 'DELETE';
            logEvent('HIBERNATE', `session.remove(${obj.varName}); // ${pendingInsert ? 'INSERT pendiente cancelado.' : 'DELETE pendiente de flush.'}`);
            setDidacticMessage(pendingInsert
                ? '<code>remove()</code> ha cancelado el <code>INSERT</code> que aún estaba pendiente en este modelo.'
                : '<code>remove()</code> ha marcado la entidad como <strong>REMOVED</strong>. El próximo <code>flush()</code> ejecutará el <code>DELETE</code> dentro de la transacción.');
            renderAll();
        }

        // 10. session.lock(obj, LockModeType.PESSIMISTIC_WRITE) -> SELECT ... FOR UPDATE
        function sessionLock(uid) {
            if (!checkSessionOpen()) return;
            if (!state.txActive) {
                logEvent('ERROR', 'TransactionRequiredException: el bloqueo requiere una transacción activa.');
                setDidacticMessage('Inicia una transacción para usar <code>PESSIMISTIC_WRITE</code>.');
                return;
            }
            const obj = state.objects.find(o => o.uid === uid);
            if (!obj || obj.status !== 'PERSISTENT') return;

            const dbRow = readDbRow(obj.id);
            if (!dbRow) return;

            animateArrow('arrow-session-to-db');
            state.lockedIds.add(obj.id);
            logEvent('SQL', `SELECT id FROM Profesor WHERE id = ${obj.id} FOR UPDATE /* LockModeType.PESSIMISTIC_WRITE */`);
            setDidacticMessage(`<code>session.lock(${obj.varName}, PESSIMISTIC_WRITE)</code> no cambia el estado del objeto en Java, pero lanza un <code>SELECT ... FOR UPDATE</code> que bloquea la fila <code>id=${obj.id}</code> en la base de datos hasta que termine la transacción.`);
            renderAll();
        }

        function toggleSession() {
            if (state.sessionOpen) {
                if (state.txActive) {
                    rollbackTransaction();
                    return;
                }
                detachSessionObjects();
                state.sessionOpen = false;
                animateArrow('arrow-session-to-jvm');
                logEvent('HIBERNATE', 'session.close();');
                setDidacticMessage('Sesión cerrada. Las referencias Java que estaban gestionadas quedan fuera del contexto de persistencia.');
            } else {
                state.sessionOpen = true;
                logEvent('HIBERNATE', 'Session session = sessionFactory.openSession();');
                setDidacticMessage('Sesión abierta. Pulsa <code>beginTransaction()</code> para iniciar una transacción.');
            }
            renderAll();
        }

        function beginTransaction() {
            if (!state.sessionOpen || state.txActive) return;
            state.txActive = true;
            logEvent('HIBERNATE', 'Transaction tx = session.beginTransaction();');
            setDidacticMessage('Transacción iniciada. Prueba <code>flush()</code> para ver el SQL antes de decidir si confirmas o reviertes.');
            renderAll();
        }

        function flushPendingChanges() {
            const objects = state.objects.filter(obj => obj.pendingOp !== null);
            // Para esta entidad simple basta ordenar las acciones por tipo.
            for (const operation of ['INSERT', 'UPDATE', 'DELETE']) {
                for (const obj of objects.filter(entry => entry.pendingOp === operation)) {
                    const row = readDbRow(obj.id);
                    if (operation === 'INSERT' && row) {
                        logEvent('SQL', `INSERT INTO Profesor (id, nombre) VALUES (?, ?) [${obj.id}, ${obj.nombre}]`);
                        logEvent('ERROR', `ConstraintViolationException: clave primaria duplicada #${obj.id}.`);
                        state.rollbackOnly = true;
                        return false;
                    }
                    if (operation !== 'INSERT' && !row) {
                        logEvent('ERROR', `La fila #${obj.id} ya no existe.`);
                        state.rollbackOnly = true;
                        return false;
                    }

                    if (operation === 'DELETE') {
                        state.txChanges.set(obj.id, null);
                        logEvent('SQL', `DELETE FROM Profesor WHERE id = ? [${obj.id}]`);
                    } else {
                        state.txChanges.set(obj.id, { id: obj.id, nombre: obj.nombre });
                        const sql = operation === 'INSERT'
                            ? `INSERT INTO Profesor (id, nombre) VALUES (?, ?) [${obj.id}, ${obj.nombre}]`
                            : `UPDATE Profesor SET nombre = ? WHERE id = ? [${obj.nombre}, ${obj.id}]`;
                        logEvent('SQL', sql);
                        obj.snapshotNombre = obj.nombre;
                    }
                    obj.pendingOp = null;
                }
            }
            return true;
        }

        function flushSession() {
            if (!state.sessionOpen || !state.txActive || state.rollbackOnly) return;
            logEvent('HIBERNATE', 'session.flush();');
            animateArrow('arrow-session-to-db');
            if (flushPendingChanges()) {
                setDidacticMessage('<strong>Flush completado.</strong> El SQL pendiente se ha ejecutado dentro de la transacción. Puedes confirmar con <code>commit()</code> o descartar los cambios con <code>rollback()</code>.');
            } else {
                setDidacticMessage('<strong>Falló el flush.</strong> La transacción quedó marcada para rollback. Pulsa <code>tx.rollback()</code> para descartarla.');
            }
            renderAll();
        }

        function commitTransaction() {
            if (!state.sessionOpen || !state.txActive || state.rollbackOnly) return;
            logEvent('HIBERNATE', 'tx.commit(); // Flush de los cambios que aún estén pendientes.');
            animateArrow('arrow-session-to-db');
            if (!flushPendingChanges()) {
                rollbackTransaction();
                setDidacticMessage('<strong>Falló el commit.</strong> El simulador ha hecho <code>rollback()</code> y cerrado la sesión tras el error. Los datos confirmados se conservan.');
                return;
            }

            const confirmedRows = new Map(state.dbRows.map(row => [row.id, row]));
            for (const [id, row] of state.txChanges) {
                if (row === null) confirmedRows.delete(id);
                else confirmedRows.set(id, row);
            }
            state.dbRows = [...confirmedRows.values()];
            finishTransaction();
            state.objects.filter(obj => obj.status === 'REMOVED').forEach(obj => { obj.status = 'TRANSIENT'; });
            logEvent('SQL', 'COMMIT');
            setDidacticMessage('<strong>Transacción confirmada.</strong> La tabla refleja los cambios confirmados. La sesión sigue abierta.');
            renderAll();
        }

        function rollbackTransaction() {
            if (!state.sessionOpen || !state.txActive) return;
            finishTransaction();
            detachSessionObjects();
            state.sessionOpen = false;
            logEvent('SQL', 'ROLLBACK');
            logEvent('HIBERNATE', 'session.close(); // Se descarta la sesión tras el rollback.');
            setDidacticMessage('<strong>Transacción revertida.</strong> Se descartan los cambios en la base de datos y se cierra la sesión. Los valores de los objetos Java siguen como estaban en memoria.');
            renderAll();
        }

        function finishTransaction() {
            state.txActive = false;
            state.rollbackOnly = false;
            state.txChanges.clear();
            state.lockedIds.clear();
        }

        function detachSessionObjects() {
            for (const obj of state.objects) {
                if (obj.status === 'PERSISTENT' || obj.status === 'REMOVED') {
                    obj.status = 'DETACHED';
                    obj.pendingOp = null;
                }
            }
        }

        /**
         * ACTUALIZACIÓN DESDE OTRA CONEXIÓN
         */
        function simulateExternalUpdate(id) {
            const row = state.dbRows.find(r => r.id === id);
            if (!row || state.lockedIds.has(id) || state.txChanges.has(id)) return;
            const candidates = externalNames.filter(n => n !== row.nombre);
            const randomName = candidates[Math.floor(Math.random() * candidates.length)];
            const oldName = row.nombre;
            row.nombre = randomName;

            logEvent('EXTERNO', `[Otra conexión] UPDATE Profesor SET nombre='${randomName}' WHERE id=${id} (Antes: '${oldName}'). ¡Hibernate NO lo sabe aún!`);
            setDidacticMessage(`<strong>¡Cambio externo en la Base de Datos!</strong> Otra conexión ha cambiado el nombre del <code>id=${id}</code> a <code>"${randomName}"</code>. Si tienes ese objeto cargado en la sesión, su caché está desactualizada: pulsa <code>refresh()</code> en él para recargarlo.`);
            renderDbTable();
        }

        /**
         * ESCENARIOS GUIADOS PRECONFIGURADOS
         */
        function runScenario(type) {
            resetAll();
            if (type === 'basic') {
                document.getElementById('input-new-id').value = 1005;
                document.getElementById('input-new-nombre').value = 'Beatriz';
                createTransient();
                const uid = state.objects[0].uid;
                sessionPersist(uid);
                state.objects[0].nombre = 'Beatriz Morales';
                logEvent('JAVA', `p1.setNombre("Beatriz Morales"); // Modificado antes del commit`);
                setDidacticMessage(`<strong>Escenario 1 (Persist + Dirty Checking):</strong> Hemos creado a <code>p1</code>, llamado a <code>persist(p1)</code> y cambiado su nombre. Observa que está en la <code>Session</code> con <code>PENDIENTE: INSERT</code>. Pulsa <strong><code>session.flush()</code></strong> para ver el <code>INSERT</code> antes de confirmarlo.`);
                renderAll();
            } else if (type === 'lazy') {
                document.getElementById('input-query-id').value = 1001;
                sessionGetReference();
                toggleSession();
                setDidacticMessage(`<strong>Escenario 2 (Proxy fuera de Sesión):</strong> Se pidió <code>getReference(1001)</code> creando un Proxy sin consultar la BD, y acto seguido se cerró la sesión (<code>session.close()</code>). Ahora pulsa el botón rojo <strong><code>proxy1.getNombre() ⚠️</code></strong> en la columna de Memoria JVM para provocar la clásica <code>LazyInitializationException</code>.`);
            } else if (type === 'merge') {
                document.getElementById('input-query-id').value = 1001;
                sessionFind();
                const detached = state.objects[0];
                sessionDetach(detached.uid);
                openEditModal(detached.uid);
                document.getElementById('edit-modal-input').value = 'Lluis Actualizado';
                confirmEditName();
                sessionMerge(detached.uid);
                setDidacticMessage('<strong>Escenario 3 (Merge de un objeto desvinculado).</strong> Cargamos <code>p1</code> con <code>find()</code>, lo desvinculamos con <code>detach()</code> y cambiamos su nombre. Fíjate en cómo <code>merge(p1)</code> devuelve <code>p2</code>, la instancia gestionada. <code>p1</code> sigue desvinculada. Pulsa <code>flush()</code> para ver el <code>UPDATE</code>.');
            } else if (type === 'transaction' || type === 'duplicate') {
                document.getElementById('input-new-id').value = 1005;
                document.getElementById('input-new-nombre').value = 'Beatriz Morales';
                createTransient();
                sessionPersist(state.objects.at(-1).uid);

                if (type === 'duplicate') {
                    document.getElementById('input-new-id').value = 1001;
                    document.getElementById('input-new-nombre').value = 'Clave duplicada';
                    createTransient();
                    sessionPersist(state.objects.at(-1).uid);
                    setDidacticMessage('<strong>Error de clave duplicada.</strong> Pulsa <code>tx.commit()</code>. El segundo <code>INSERT</code> falla y el simulador revierte también el primero. Puedes comparar con <code>session.flush()</code> seguido de <code>tx.rollback()</code>.');
                } else {
                    setDidacticMessage('<strong>Flush, commit y rollback.</strong> Pulsa <code>session.flush()</code> y compara los dos paneles de datos. Pulsa <code>tx.rollback()</code> para descartar el <code>INSERT</code>. Repite el escenario y elige <code>tx.commit()</code> para confirmar la fila.');
                }
            } else if (type === 'refresh') {
                document.getElementById('input-query-id').value = 1002;
                sessionFind();
                simulateExternalUpdate(1002);
                setDidacticMessage(`<strong>Escenario 4 (Cambio externo y refresh):</strong> Cargamos <code>p1</code> (<code>id=1002</code>) con <code>find()</code> y luego otra conexión cambió su nombre directamente en la BD. Ahora pulsa <strong><code>refresh()</code></strong> en la tarjeta de <code>p1</code> dentro del Contexto de Persistencia para sincronizar memoria con la BD.`);
            }
        }

        /**
         * UTILIDADES DE INTERFAZ Y CONSOLA
         */
        function checkSessionOpen() {
            if (!state.sessionOpen) {
                logEvent('ERROR', 'IllegalStateException: Session/EntityManager is closed!');
                setDidacticMessage('<strong>¡Error!</strong> La <code>Session</code> está cerrada. Pulsa <code>openSession()</code> en la barra superior antes de operar con Hibernate.');
                return false;
            }
            if (state.rollbackOnly) {
                setDidacticMessage('La transacción está marcada para rollback. Pulsa <code>tx.rollback()</code>.');
                return false;
            }
            return true;
        }

        function setDidacticMessage(htmlText) {
            document.getElementById('didactic-text').innerHTML = htmlText;
        }

        function animateArrow(elementId) {
            const el = document.getElementById(elementId);
            if (!el) return;
            el.classList.add('flow-active');
            setTimeout(() => el.classList.remove('flow-active'), 700);
        }

        function logEvent(type, message) {
            const consoleEl = document.getElementById('sql-console');
            const now = new Date();
            const timeStr = now.toTimeString().split(' ')[0];

            const styles = {
                'SQL': 'text-cyan-400 font-semibold',
                'HIBERNATE': 'text-emerald-400',
                'JAVA': 'text-amber-300',
                'CACHE': 'text-purple-400',
                'EXTERNO': 'text-fuchsia-400 font-semibold',
                'ERROR': 'text-rose-400 font-bold bg-rose-950/50 px-1.5 py-0.5 rounded',
                'INFO': 'text-slate-400'
            };

            const badgeStyles = {
                'SQL': 'bg-cyan-950 text-cyan-300 border-cyan-800',
                'HIBERNATE': 'bg-emerald-950 text-emerald-300 border-emerald-800',
                'JAVA': 'bg-amber-950 text-amber-300 border-amber-800',
                'CACHE': 'bg-purple-950 text-purple-300 border-purple-800',
                'EXTERNO': 'bg-fuchsia-950 text-fuchsia-300 border-fuchsia-800',
                'ERROR': 'bg-rose-950 text-rose-300 border-rose-800',
                'INFO': 'bg-slate-800 text-slate-300 border-slate-700'
            };

            const line = document.createElement('div');
            line.className = 'flex items-start gap-2 leading-relaxed';
            line.innerHTML = `
                <span class="text-slate-500 shrink-0">[${timeStr}]</span>
                <span class="text-[10px] px-1.5 py-0.2 rounded border shrink-0 ${badgeStyles[type] || badgeStyles.INFO}">${type}</span>
                <span class="${styles[type] || 'text-slate-200'} break-all">${escapeHtml(message)}</span>
            `;

            consoleEl.appendChild(line);
            consoleEl.scrollTop = consoleEl.scrollHeight;
        }

        function clearLogs() {
            document.getElementById('sql-console').innerHTML = '';
        }

        function escapeHtml(text) {
            const div = document.createElement('div');
            div.textContent = text;
            return div.innerHTML;
        }
    </script>
</body>
</html>
```

[↑ Volver al índice](#indice) · [↑ Índice general](../../INDICE.md)
