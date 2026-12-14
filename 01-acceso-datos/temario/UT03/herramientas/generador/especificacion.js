/* Generador de entregables Hibernate · especificación: formato JSON, valores por defecto, nombres y validación.
   JavaScript clásico (sin módulos): en el navegador cuelga de window.GeneradorHibernate; en Node, require('./especificacion.js'). */
(function (GH) {
  'use strict';

  var VERSION = 1;

  // tipo del formulario → tipo Java (obligatorio) / envoltorio (admite null)
  var TIPOS = {
    texto: { java: 'String', envoltorio: 'String', etiqueta: 'Texto (String)' },
    entero: { java: 'int', envoltorio: 'Integer', etiqueta: 'Entero (int)' },
    enteroLargo: { java: 'long', envoltorio: 'Long', etiqueta: 'Entero largo (long)' },
    decimal: { java: 'double', envoltorio: 'Double', etiqueta: 'Decimal (double)' },
    fecha: { java: 'LocalDate', envoltorio: 'LocalDate', etiqueta: 'Fecha (LocalDate)' },
    fechaHora: { java: 'LocalDateTime', envoltorio: 'LocalDateTime', etiqueta: 'Fecha y hora (LocalDateTime)' },
    booleano: { java: 'boolean', envoltorio: 'Boolean', etiqueta: 'Sí/no (boolean)' }
  };
  var TIPOS_ID = ['entero', 'enteroLargo', 'texto'];
  var NUMERICOS = ['entero', 'enteroLargo', 'decimal'];
  var ESQUEMAS = ['update', 'validate', 'none', 'create'];
  var TECLADO = { texto: 'leerTexto', entero: 'leerEntero', decimal: 'leerDecimal' };
  var HERRAMIENTAS = {
    insertar: 'Insertar', buscar: 'Buscar por id', listar: 'Listar todos', contar: 'Contar', eliminar: 'Eliminar por id',
    actualizar: 'Actualizar con merge', modificarCampo: 'Modificar un campo', buscarPorCampo: 'Buscar por un campo',
    buscarConRelacionados: 'Buscar con relacionados (join fetch)', agregado: 'Agregado (media, suma, máx., mín.)',
    updateMasivo: 'Update masivo'
  };
  var OPERADORES = ['=', '<', '>', 'like'];
  var FUNCIONES = { avg: 'media', sum: 'suma', max: 'maximo', min: 'minimo' };
  var NAVEGACION = { '1N': ['bi', 'uno', 'muchos'], '11': ['bi', 'uni'], 'NM': ['bi', 'uni'] };

  var RESERVADAS_JAVA = lista('abstract assert boolean break byte case catch char class const continue default do double else enum ' +
    'extends final finally float for goto if implements import instanceof int interface long native new package private ' +
    'protected public return short static strictfp super switch synchronized this throw throws transient try void volatile ' +
    'while true false null var record yield sealed permits non-sealed _');
  // Clases que ya usa el código generado: una entidad con ese nombre no compilaría o taparía la otra.
  var CLASES_OCUPADAS = lista('Main HibernateUtils Session Transaction List ArrayList Set HashSet Scanner LocalDate LocalDateTime ' +
    'String Integer Long Double Boolean Object Math System Override Entity Table Id Column GeneratedValue GenerationType ' +
    'OneToMany ManyToOne OneToOne ManyToMany JoinColumn JoinTable CascadeType OrderBy OrderColumn PrimaryKeyJoinColumn ' +
    'Character Byte Short Float Number Exception RuntimeException NumberFormatException Class Void Thread Record Enum Iterable');
  // Variables locales de las herramientas que conviven con un parámetro con nombre de campo: chocarían.
  var LOCALES = lista('sesion tx e filas');
  // Palabras reservadas de SQLite que rompen una tabla o columna sin comillas.
  var RESERVADAS_SQL = lista('add all alter and as autoincrement between case check collate commit constraint create default ' +
    'deferrable delete distinct drop else escape except exists foreign from group having in index insert intersect into is ' +
    'isnull join limit not notnull null on or order primary references select set table then to transaction union unique ' +
    'update using values when where');

  function lista(s) { var o = Object.create(null); s.split(/\s+/).forEach(function (w) { o[w] = true; }); return o; }
  function esObjeto(v) { return v !== null && typeof v === 'object' && !Array.isArray(v); }
  function texto(v) { return v === undefined || v === null ? '' : String(v).trim(); }
  function mayus(s) { return s ? s.charAt(0).toUpperCase() + s.slice(1) : s; }
  function minus(s) { return s ? s.charAt(0).toLowerCase() + s.slice(1) : s; }
  function copia(v) { return v === undefined ? undefined : JSON.parse(JSON.stringify(v)); }

  /** Plural español de cada palabra de un nombre en CamelCase: CorreoElectronico → CorreosElectronicos. */
  function plural(nombre) {
    return String(nombre).replace(/[A-Z]?[a-z0-9áéíóúñü]+|[A-Z]+(?![a-z])/g, function (p) {
      if (/[aeiouáéó]$/i.test(p)) return p + 's';
      if (/z$/i.test(p)) return p.slice(0, -1) + (p.slice(-1) === 'Z' ? 'CES' : 'ces');
      if (/[a-z]$/.test(p)) return p + 'es';
      return p;
    });
  }

  function esIdentificador(s) { return /^[A-Za-z_$][A-Za-z0-9_$]*$/.test(s); }
  function esIdentificadorSql(s) { return /^[A-Za-z_][A-Za-z0-9_]*$/.test(s); }

  /* ---------------------------------------------------------------- Normalizar */

  /** Copia de la especificación con todos los valores por defecto puestos. No modifica la entrada. */
  function normalizar(spec) {
    var s = esObjeto(spec) ? copia(spec) : {};
    var n = {};
    n.version = s.version === undefined ? VERSION : s.version;
    var b = esObjeto(s.base) ? s.base : {};
    n.base = { archivo: b.archivo === undefined ? 'datos/base.db' : texto(b.archivo), esquema: texto(b.esquema) || 'update', confirmarCreate: b.confirmarCreate === true };
    n.entidades = (Array.isArray(s.entidades) ? s.entidades : []).map(function (e) {
      e = esObjeto(e) ? e : {};
      var clase = texto(e.clase);
      var id = esObjeto(e.id) ? e.id : {};
      var tipoId = texto(id.tipo) || 'entero';
      return {
        clase: clase,
        tabla: texto(e.tabla) || clase,
        id: {
          nombre: texto(id.nombre), columna: texto(id.columna) || texto(id.nombre), tipo: tipoId,
          generado: id.generado === true, longitud: id.longitud === undefined || id.longitud === '' ? null : id.longitud
        },
        campos: (Array.isArray(e.campos) ? e.campos : []).map(function (c) {
          c = esObjeto(c) ? c : {};
          return {
            nombre: texto(c.nombre), columna: texto(c.columna) || texto(c.nombre), tipo: texto(c.tipo) || 'texto',
            longitud: c.longitud === undefined || c.longitud === '' || c.longitud === null ? null : c.longitud,
            obligatorio: c.obligatorio === true, unico: c.unico === true
          };
        }),
        datos: (Array.isArray(e.datos) ? e.datos : []).map(function (f) { return esObjeto(f) ? f : {}; }),
        herramientas: (Array.isArray(e.herramientas) ? e.herramientas : []).map(function (h) {
          return esObjeto(h) ? h : { tipo: typeof h === 'string' ? h : '' };
        })
      };
    });
    n.relaciones = (Array.isArray(s.relaciones) ? s.relaciones : []).map(function (r) {
      r = esObjeto(r) ? r : {};
      var o = texto(r.origen), d = texto(r.destino), t = texto(r.tipo);
      var x = {
        tipo: t, origen: o, destino: d,
        navegacion: texto(r.navegacion) || 'bi',
        cascada: r.cascada === undefined ? t !== 'NM' && !(t === '1N' && texto(r.navegacion) === 'muchos') : r.cascada === true,
        coleccion: texto(r.coleccion) || 'List',
        orden: texto(r.orden), ordenDescendente: r.ordenDescendente === true, ordenColumna: texto(r.ordenColumna),
        estrategia: texto(r.estrategia) || 'fk',
        obligatoria: r.obligatoria === true,
        columna: texto(r.columna), tabla: texto(r.tabla), columnaOrigen: texto(r.columnaOrigen), columnaDestino: texto(r.columnaDestino),
        atributoOrigen: texto(r.atributoOrigen), atributoDestino: texto(r.atributoDestino)
      };
      if (t === '1N') {
        x.columna = x.columna || 'Id' + o;
        x.atributoOrigen = x.atributoOrigen || minus(plural(d));
        x.atributoDestino = x.atributoDestino || minus(o);
      } else if (t === '11') {
        x.columna = x.columna || 'Id' + d;
        x.atributoOrigen = x.atributoOrigen || minus(d);
        x.atributoDestino = x.atributoDestino || minus(o);
      } else if (t === 'NM') {
        x.tabla = x.tabla || o + d;
        x.columnaOrigen = x.columnaOrigen || 'Id' + o;
        x.columnaDestino = x.columnaDestino || 'Id' + d;
        x.atributoOrigen = x.atributoOrigen || minus(plural(d));
        x.atributoDestino = x.atributoDestino || minus(plural(o));
      }
      return x;
    });
    n.teclado = Array.isArray(s.teclado) ? s.teclado.map(texto) : [];
    n.modo = texto(s.modo) || 'base';
    return n;
  }

  /* ---------------------------------------------------------------- Consultas sobre la especificación normalizada */

  function entidad(n, clase) {
    for (var i = 0; i < n.entidades.length; i++) if (n.entidades[i].clase === clase) return n.entidades[i];
    return null;
  }
  function campo(e, nombre) {
    for (var i = 0; i < e.campos.length; i++) if (e.campos[i].nombre === nombre) return e.campos[i];
    return null;
  }
  /** Tipo Java de un campo o del id. */
  function tipoJava(c) { var t = TIPOS[c.tipo]; return t ? (c.obligatorio ? t.java : t.envoltorio) : 'Object'; }
  function tipoJavaId(e) { var t = TIPOS[e.id.tipo] || TIPOS.entero; return e.id.generado ? t.envoltorio : t.java; }

  /** Atributos de relación que tiene una entidad: {nombre, rel, lado, coleccion, otra}. */
  function atributosRelacion(n, e) {
    var res = [];
    n.relaciones.forEach(function (r, i) {
      if (r.origen === r.destino) return;
      var esO = r.origen === e.clase, esD = r.destino === e.clase;
      if (!esO && !esD) return;
      if (r.tipo === '1N') {
        if (esO && (r.navegacion === 'bi' || r.navegacion === 'uno')) res.push({ nombre: r.atributoOrigen, rel: r, i: i, lado: 'origen', coleccion: true, otra: r.destino });
        if (esD && (r.navegacion === 'bi' || r.navegacion === 'muchos')) res.push({ nombre: r.atributoDestino, rel: r, i: i, lado: 'destino', coleccion: false, otra: r.origen });
      } else if (r.tipo === '11') {
        if (esO) res.push({ nombre: r.atributoOrigen, rel: r, i: i, lado: 'origen', coleccion: false, otra: r.destino });
        if (esD && r.navegacion === 'bi') res.push({ nombre: r.atributoDestino, rel: r, i: i, lado: 'destino', coleccion: false, otra: r.origen });
      } else if (r.tipo === 'NM') {
        if (esO) res.push({ nombre: r.atributoOrigen, rel: r, i: i, lado: 'origen', coleccion: true, otra: r.destino });
        if (esD && r.navegacion === 'bi') res.push({ nombre: r.atributoDestino, rel: r, i: i, lado: 'destino', coleccion: true, otra: r.origen });
      }
    });
    return res;
  }

  /** Columnas de los datos iniciales que guardan referencias a otra entidad: {clave, rel, lista, otra}. */
  function referenciasDatos(n, e) {
    var res = [];
    n.relaciones.forEach(function (r) {
      if (r.origen === r.destino) return;
      if (r.tipo === '1N' && r.destino === e.clase) res.push({ clave: r.columna, rel: r, lista: false, otra: r.origen });
      if (r.tipo === '11' && r.estrategia === 'fk' && r.origen === e.clase) res.push({ clave: r.columna, rel: r, lista: false, otra: r.destino });
      if (r.tipo === 'NM' && r.origen === e.clase) res.push({ clave: r.tabla, rel: r, lista: true, otra: r.destino });
    });
    return res;
  }

  /** Nombre del método Java de una herramienta. */
  function nombreHerramienta(n, e, h) {
    var C = e.clase, P = plural(C), c = mayus(texto(h.campo));
    switch (h.tipo) {
      case 'insertar': return 'insertar' + C;
      case 'buscar': return 'buscar' + C;
      case 'listar': return 'listar' + P;
      case 'contar': return 'contar' + P;
      case 'eliminar': return 'eliminar' + C;
      case 'actualizar': return 'actualizar' + C;
      case 'modificarCampo': return 'modificar' + c + C;
      case 'buscarPorCampo':
        return h.operador === '<' ? 'buscar' + P + c + 'MenorQue' : h.operador === '>' ? 'buscar' + P + c + 'MayorQue'
          : h.operador === 'like' ? 'buscar' + P + c + 'Contiene' : 'buscar' + P + 'Por' + c;
      case 'buscarConRelacionados': return 'buscar' + C + 'Con' + mayus(texto(h.relacion));
      case 'agregado': return (FUNCIONES[h.funcion] || 'agregado') + c + P;
      case 'updateMasivo': return 'cambiar' + c + P + 'Por' + mayus(texto(h.condicion));
      default: return '';
    }
  }

  /** Entidades en el orden en que se insertan los datos: antes aquella a la que apunta una FK. */
  function ordenInsercion(n) {
    var antes = {};   // clase → clases que deben ir antes
    n.entidades.forEach(function (e) { antes[e.clase] = []; });
    n.relaciones.forEach(function (r) {
      if (r.origen === r.destino || !antes[r.origen] || !antes[r.destino]) return;
      if (r.tipo === '1N') antes[r.destino].push(r.origen);
      else antes[r.origen].push(r.destino);
    });
    var hecho = {}, res = [], cambio = true;
    while (res.length < n.entidades.length && cambio) {
      cambio = false;
      n.entidades.forEach(function (e) {
        if (hecho[e.clase]) return;
        if (antes[e.clase].every(function (c) { return hecho[c]; })) { hecho[e.clase] = true; res.push(e); cambio = true; }
      });
    }
    var ciclo = n.entidades.filter(function (e) { return !hecho[e.clase]; });
    var todo = res.concat(ciclo);
    todo.ciclo = ciclo.map(function (e) { return e.clase; });
    return todo;
  }

  /* ---------------------------------------------------------------- Valores de los datos iniciales */

  function vacio(v) { return v === undefined || v === null || (typeof v === 'string' && v.trim() === ''); }

  /** Comprueba un valor crudo de un tipo. Devuelve {valor} o {error}. Vacío → {valor: null}. */
  function convertir(tipo, crudo, longitud) {
    if (vacio(crudo)) return { valor: null };
    var s = typeof crudo === 'string' ? crudo.trim() : crudo;
    switch (tipo) {
      case 'texto':
        s = String(crudo);
        if (longitud && s.length > Number(longitud)) return { error: 'tiene ' + s.length + ' caracteres y el máximo es ' + longitud };
        return { valor: s };
      case 'entero': case 'enteroLargo':
        if (!/^-?\d+$/.test(String(s))) return { error: 'debe ser un número entero' };
        if (typeof s === 'number' && !Number.isSafeInteger(s)) return { error: 'debe escribirse como texto entre comillas en JSON para conservar todos los dígitos' };
        var lim = tipo === 'entero' ? 2147483647n : 9223372036854775807n, b = BigInt(String(s));
        if (b > lim || b < -lim - 1n) return { error: 'no cabe en un ' + (tipo === 'entero' ? 'int' : 'long') };
        return { valor: tipo === 'enteroLargo' ? String(b) : Number(b) };
      case 'decimal':
        if (!/^-?\d+(\.\d+)?$/.test(String(s))) return { error: 'debe ser un número decimal con punto (12.5)' };
        return { valor: Number(s) };
      case 'fecha':
        if (!/^\d{4}-\d{2}-\d{2}$/.test(String(s))) return { error: 'debe ser una fecha AAAA-MM-DD' };
        return fechaValida(String(s)) ? { valor: String(s) } : { error: 'no es una fecha que exista' };
      case 'fechaHora':
        var m = /^(\d{4}-\d{2}-\d{2})[T ](\d{2}):(\d{2})(?::(\d{2}))?$/.exec(String(s));
        if (!m) return { error: 'debe ser una fecha y hora AAAA-MM-DDTHH:MM' };
        if (!fechaValida(m[1]) || +m[2] > 23 || +m[3] > 59 || (m[4] && +m[4] > 59)) return { error: 'no es una fecha y hora que exista' };
        return { valor: m[1] + 'T' + m[2] + ':' + m[3] + (m[4] ? ':' + m[4] : '') };
      case 'booleano':
        if (s === true || s === false) return { valor: s };
        var t = String(s).toLowerCase();
        if (t === 'true' || t === 'sí' || t === 'si') return { valor: true };
        if (t === 'false' || t === 'no') return { valor: false };
        return { error: 'debe ser sí/no (true o false)' };
      default:
        return { error: 'tipo desconocido' };
    }
  }
  function fechaValida(s) {
    var p = s.split('-').map(Number), d = new Date(Date.UTC(p[0], p[1] - 1, p[2]));
    return d.getUTCFullYear() === p[0] && d.getUTCMonth() === p[1] - 1 && d.getUTCDate() === p[2];
  }

  /** Valor tipado de una celda de datos (campo o id). */
  function valorDato(e, nombre, crudo) {
    if (nombre === e.id.nombre) return convertir(e.id.tipo, crudo).valor;
    var c = campo(e, nombre);
    return c ? convertir(c.tipo, crudo).valor : crudo;
  }
  /** Clave con la que se compara un id: '7' y 7 son el mismo. */
  function claveId(tipo, v) { var r = convertir(tipo, v); return r.error || r.valor === null ? null : String(r.valor); }
  /** Ids de las filas de una entidad (con autonumérico, su número de orden). */
  function idsFilas(e) {
    return e.datos.map(function (f, i) { return e.id.generado ? String(i + 1) : claveId(e.id.tipo, f[e.id.nombre]); });
  }
  /** Lista de referencias N:M: admite un array o un texto «1, 3». */
  function listaRefs(v) {
    if (Array.isArray(v)) return v;
    if (vacio(v)) return [];
    return String(v).split(',').map(function (x) { return x.trim(); }).filter(Boolean);
  }

  /* ---------------------------------------------------------------- Validar */

  function validar(spec) {
    var errores = [], avisos = [];
    function err(ruta, mensaje) { errores.push({ ruta: ruta, mensaje: mensaje }); }
    function aviso(ruta, mensaje) { avisos.push({ ruta: ruta, mensaje: mensaje }); }

    if (!esObjeto(spec)) { err('', 'La especificación debe ser un objeto JSON.'); return { errores: errores, avisos: avisos }; }
    var n = normalizar(spec);

    if (n.version !== VERSION) err('version', 'Versión de formato ' + JSON.stringify(n.version) + ' no soportada; este generador lee la ' + VERSION + '.');

    // Base
    if (!n.base.archivo) err('base.archivo', 'Falta el archivo de la base (por ejemplo datos/base.db).');
    else if (!/^[A-Za-z0-9_\-./]+$/.test(n.base.archivo)) err('base.archivo', 'Usa solo letras sin tildes, números, «_», «-», «.» y «/» (sin espacios).');
    if (ESQUEMAS.indexOf(n.base.esquema) < 0) err('base.esquema', 'Política de esquema desconocida: usa update, validate, none o create.');
    else if (n.base.esquema === 'create' && !n.base.confirmarCreate) err('base.esquema', 'create BORRA y recrea las tablas en cada ejecución: márcalo como confirmado o usa update.');
    else if (n.base.esquema === 'create') aviso('base.esquema', 'Con create se pierden los datos en cada ejecución.');
    else if (n.base.esquema === 'validate' || n.base.esquema === 'none') aviso('base.esquema', 'Con ' + n.base.esquema + ' las tablas deben existir ya en la base; Hibernate no las crea.');

    // Entidades
    if (!Array.isArray(spec.entidades) || !n.entidades.length) err('entidades', 'Hace falta al menos una entidad.');
    var clases = Object.create(null), tablas = Object.create(null);
    n.entidades.forEach(function (e, i) {
      var p = 'entidades.' + i;
      var orig = Array.isArray(spec.entidades) ? spec.entidades[i] : null;
      if (!esObjeto(orig)) { err(p, 'Cada entidad debe ser un objeto.'); return; }
      nombreClase(e.clase, p + '.clase');
      var k = e.clase.toLowerCase();
      if (e.clase && clases[k] !== undefined) err(p + '.clase', 'Clase repetida (ya está en la entidad ' + (clases[k] + 1) + '; en Windows Autor y autor son el mismo archivo).');
      else if (e.clase) clases[k] = i;
      var tablaPropia = !!texto(orig.tabla);
      if (nombreSql(e.tabla, tablaPropia ? p + '.tabla' : p + '.clase', 'tabla')) {
        var kt = e.tabla.toLowerCase();
        if (tablas[kt] !== undefined) err(tablaPropia ? p + '.tabla' : p + '.clase', 'Tabla repetida: ya la usa la entidad ' + (tablas[kt] + 1) + '.');
        else tablas[kt] = i;
      }
    });
    n.relaciones.forEach(function (r) { if (r.tipo === 'NM' && r.tabla) { var kt = r.tabla.toLowerCase(); if (tablas[kt] === undefined) tablas[kt] = 'nm'; else r.tablaRepetida = true; } });

    n.entidades.forEach(function (e, i) {
      var p = 'entidades.' + i;
      if (!esObjeto(spec.entidades[i])) return;
      var nombres = Object.create(null), columnas = Object.create(null);
      var locales = {};
      locales[minus(e.clase)] = 1; locales[minus(plural(e.clase))] = 1;
      function nombreMiembro(nombre, ruta, desc) {
        if (!nombreAtributo(nombre, ruta)) return;
        if (LOCALES[nombre] || locales[nombre]) { err(ruta, '«' + nombre + '» choca con una variable del código generado (sesion, tx, ' + minus(e.clase) + '...): usa otro nombre.'); return; }
        if (nombres[nombre]) { err(ruta, 'Nombre repetido en ' + e.clase + ': «' + nombre + '» ya lo usa ' + nombres[nombre] + '.'); return; }
        nombres[nombre] = desc;
      }
      function columna(col, ruta, propia, desc) {
        if (!nombreSql(col, ruta, 'columna', propia)) return;
        var kc = col.toLowerCase();
        if (columnas[kc]) err(ruta, 'Columna repetida en la tabla ' + e.tabla + ': «' + col + '» ya la usa ' + columnas[kc] + '.');
        else columnas[kc] = desc;
      }
      // id
      var origId = spec.entidades[i].id;
      if (!e.id.nombre) err(p + '.id.nombre', 'Falta el id: toda entidad necesita una clave primaria (@Id).');
      else nombreMiembro(e.id.nombre, p + '.id.nombre', 'el id');
      if (TIPOS_ID.indexOf(e.id.tipo) < 0) err(p + '.id.tipo', 'Tipo de id no soportado: usa entero, enteroLargo o texto (las claves compuestas no entran).');
      if (e.id.generado && e.id.tipo === 'texto') err(p + '.id.generado', 'Un id autonumérico tiene que ser entero.');
      if (e.id.tipo === 'texto' && e.id.longitud !== null) longitud(e.id.longitud, p + '.id.longitud');
      if (e.id.nombre) columna(e.id.columna, esObjeto(origId) && texto(origId.columna) ? p + '.id.columna' : p + '.id.nombre', esObjeto(origId) && !!texto(origId.columna), 'el id');
      // campos
      if (!Array.isArray(spec.entidades[i].campos) && spec.entidades[i].campos !== undefined) err(p + '.campos', 'Los campos deben ser una lista.');
      e.campos.forEach(function (c, j) {
        var pc = p + '.campos.' + j;
        var oc = spec.entidades[i].campos[j];
        if (!esObjeto(oc)) { err(pc, 'Cada campo debe ser un objeto.'); return; }
        if (!c.nombre) err(pc + '.nombre', 'Falta el nombre del campo.');
        else nombreMiembro(c.nombre, pc + '.nombre', 'el campo ' + (j + 1));
        if (!TIPOS[c.tipo]) err(pc + '.tipo', 'Tipo «' + c.tipo + '» no soportado. Tipos: ' + Object.keys(TIPOS).join(', ') + '.');
        if (c.longitud !== null) { if (c.tipo !== 'texto') err(pc + '.longitud', 'La longitud solo se usa en campos de texto.'); else longitud(c.longitud, pc + '.longitud'); }
        if (c.nombre) columna(c.columna, texto(oc.columna) ? pc + '.columna' : pc + '.nombre', !!texto(oc.columna), 'el campo ' + (j + 1));
      });
      // atributos de relación y columnas FK de esta tabla
      atributosRelacion(n, e).forEach(function (a) {
        var ruta = 'relaciones.' + a.i + (a.lado === 'origen' ? '.atributoOrigen' : '.atributoDestino');
        nombreMiembro(a.nombre, ruta, 'la relación ' + (a.i + 1));
      });
      n.relaciones.forEach(function (r, ri) {
        if (r.origen === r.destino) return;
        var orr = esObjeto(spec.relaciones && spec.relaciones[ri]) ? spec.relaciones[ri] : {};
        if ((r.tipo === '1N' && r.destino === e.clase) || (r.tipo === '11' && r.estrategia === 'fk' && r.origen === e.clase))
          columna(r.columna, 'relaciones.' + ri + '.columna', !!texto(orr.columna), 'la FK de la relación ' + (ri + 1));
        if (r.tipo === '1N' && r.destino === e.clase && r.ordenColumna) columna(r.ordenColumna, 'relaciones.' + ri + '.ordenColumna', true, 'la columna de posición de la relación ' + (ri + 1));
      });
    });

    // Relaciones
    if (spec.relaciones !== undefined && !Array.isArray(spec.relaciones)) err('relaciones', 'Las relaciones deben ser una lista.');
    n.relaciones.forEach(function (r, i) {
      var p = 'relaciones.' + i;
      if (!esObjeto(spec.relaciones[i])) { err(p, 'Cada relación debe ser un objeto.'); return; }
      if (!NAVEGACION[r.tipo]) { err(p + '.tipo', 'Tipo de relación desconocido: usa 11 (uno a uno), 1N (uno a muchos) o NM (muchos a muchos).'); return; }
      var eo = entidad(n, r.origen), ed = entidad(n, r.destino);
      if (!r.origen) err(p + '.origen', 'Elige la entidad de origen.');
      else if (!eo) err(p + '.origen', 'La entidad «' + r.origen + '» no existe.');
      if (!r.destino) err(p + '.destino', 'Elige la entidad de destino.');
      else if (!ed) err(p + '.destino', 'La entidad «' + r.destino + '» no existe.');
      else if (r.origen === r.destino) err(p + '.destino', 'Una relación de una entidad consigo misma no está soportada: escríbela a mano.');
      if (NAVEGACION[r.tipo].indexOf(r.navegacion) < 0) err(p + '.navegacion', 'Navegación no válida para ' + r.tipo + ': ' + NAVEGACION[r.tipo].join(', ') + '.');
      if (r.tipo !== '11' && ['List', 'Set'].indexOf(r.coleccion) < 0) err(p + '.coleccion', 'La colección debe ser List o Set.');
      if (r.tipo === '11' && ['fk', 'pk'].indexOf(r.estrategia) < 0) err(p + '.estrategia', 'Estrategia 1:1 desconocida: fk (columna con la clave ajena) o pk (clave primaria compartida).');
      if (r.tipo === '11' && r.estrategia === 'pk' && eo && ed && (eo.id.generado || ed.id.generado || eo.id.tipo !== ed.id.tipo))
        err(p + '.estrategia', 'Con clave primaria compartida los dos ids deben ser manuales (no autonumérico) y del mismo tipo: el profesor 1 tiene la dirección 1.');
      if (r.orden && r.ordenColumna) err(p + '.ordenColumna', 'Elige un orden: por un campo (@OrderBy) o por columna de posición (@OrderColumn), no los dos.');
      if (r.orden && ed && r.tipo !== '11') {
        if (r.orden !== ed.id.nombre && !campo(ed, r.orden)) err(p + '.orden', '«' + r.orden + '» no es un campo de ' + ed.clase + '.');
      }
      if (r.ordenColumna) {
        if (r.tipo !== '1N') err(p + '.ordenColumna', 'La columna de posición solo está soportada en 1:N.');
        else if (r.coleccion !== 'List') err(p + '.ordenColumna', 'La columna de posición (@OrderColumn) necesita una List.');
        else if (r.navegacion === 'muchos') err(p + '.ordenColumna', 'La columna de posición va en la lista del lado «uno»: elige navegación bi o uno.');
      }
      if (r.orden && r.tipo === '1N' && r.navegacion === 'muchos') err(p + '.orden', 'Sin lista en el lado «uno» no hay nada que ordenar.');
      if (r.ordenColumna && r.tipo === '1N' && r.navegacion === 'bi' && r.coleccion === 'List')
        aviso(p + '.ordenColumna', 'Como en los apuntes (8.4), mappedBy + @OrderColumn: funciona, pero Hibernate 7 muestra el aviso HHH160246 al arrancar. ' +
          'La posición solo se guarda si los hijos se añaden a la lista del padre (agregar...). Si basta con leerlos ordenados, usa «ordenar por campo» (@OrderBy).');
      if (r.cascada && r.tipo === '1N' && r.navegacion === 'muchos')
        aviso(p + '.cascada', 'La cascada va en la colección del lado «uno»; con navegación solo desde «muchos» no se aplica.');
      if (r.tipo === 'NM') {
        if (nombreSql(r.tabla, p + '.tabla', 'tabla', true) && r.tablaRepetida) err(p + '.tabla', 'Tabla repetida: «' + r.tabla + '» ya es otra tabla.');
        if (nombreSql(r.columnaOrigen, p + '.columnaOrigen', 'columna', true) && nombreSql(r.columnaDestino, p + '.columnaDestino', 'columna', true)
          && r.columnaOrigen.toLowerCase() === r.columnaDestino.toLowerCase()) err(p + '.columnaDestino', 'Las dos columnas de la tabla intermedia deben llamarse distinto.');
      }
    });

    // Datos iniciales
    n.entidades.forEach(function (e, i) {
      var p = 'entidades.' + i;
      if (!esObjeto(spec.entidades[i])) return;
      var refs = referenciasDatos(n, e);
      var vistos = Object.create(null), unicos = Object.create(null);
      e.datos.forEach(function (f, j) {
        var pf = p + '.datos.' + j;
        if (!esObjeto(spec.entidades[i].datos[j])) { err(pf, 'Cada fila debe ser un objeto.'); return; }
        Object.keys(f).forEach(function (k) {
          if (k === e.id.nombre || campo(e, k) || refs.some(function (r) { return r.clave === k; })) return;
          err(pf + '.' + k, '«' + k + '» no es un campo ni una referencia de ' + e.clase + '.');
        });
        if (e.id.nombre) {
          if (e.id.generado) {
            if (!vacio(f[e.id.nombre])) err(pf + '.' + e.id.nombre, 'El id es autonumérico: no se escribe. Para relacionar esta fila, usa su número (' + (j + 1) + ').');
          } else {
            var r = convertir(e.id.tipo, f[e.id.nombre], e.id.longitud);
            if (r.error) err(pf + '.' + e.id.nombre, 'El id ' + r.error + '.');
            else if (r.valor === null) err(pf + '.' + e.id.nombre, 'El id es obligatorio.');
            else if (vistos[String(r.valor)] !== undefined) err(pf + '.' + e.id.nombre, 'Id repetido: ya está en la fila ' + (vistos[String(r.valor)] + 1) + '.');
            else vistos[String(r.valor)] = j;
          }
        }
        e.campos.forEach(function (c) {
          if (!c.nombre || !TIPOS[c.tipo]) return;
          var r = convertir(c.tipo, f[c.nombre], c.longitud);
          if (r.error) err(pf + '.' + c.nombre, c.nombre + ' ' + r.error + '.');
          else if (r.valor === null && c.obligatorio) err(pf + '.' + c.nombre, c.nombre + ' es obligatorio.');
          else if (r.valor !== null && c.unico) {
            var ku = c.nombre + '\u0000' + String(r.valor);
            if (unicos[ku] !== undefined) err(pf + '.' + c.nombre, c.nombre + ' debe ser único: repite el de la fila ' + (unicos[ku] + 1) + '.');
            else unicos[ku] = j;
          }
        });
        refs.forEach(function (ref) {
          var otra = entidad(n, ref.otra);
          if (!otra) return;
          var ids = idsFilas(otra), v = f[ref.clave];
          var desc = otra.id.generado ? ' (con id autonumérico, usa el número de fila)' : '';
          if (ref.lista) {
            if (!Array.isArray(v) && !vacio(v) && typeof v !== 'string') { err(pf + '.' + ref.clave, 'Debe ser una lista de ids de ' + otra.clase + '.'); return; }
            var visto = {};
            listaRefs(v).forEach(function (x) {
              var k = claveId(otra.id.tipo, x);
              if (k === null || ids.indexOf(k) < 0) err(pf + '.' + ref.clave, 'No hay ' + otra.clase + ' con id ' + x + desc + '.');
              else if (visto[k]) err(pf + '.' + ref.clave, 'El id ' + x + ' está repetido.');
              visto[k] = true;
            });
          } else if (vacio(v)) {
            if (ref.rel.obligatoria) err(pf + '.' + ref.clave, 'La relación con ' + otra.clase + ' es obligatoria: escribe su id.');
          } else {
            var k = claveId(otra.id.tipo, v);
            if (k === null || ids.indexOf(k) < 0) err(pf + '.' + ref.clave, 'No hay ' + otra.clase + ' con id ' + v + desc + '.');
          }
        });
      });
      // 1:1 por FK: dos filas no pueden apuntar a la misma (la columna es única)
      refs.filter(function (r) { return r.rel.tipo === '11'; }).forEach(function (ref) {
        var usados = {};
        e.datos.forEach(function (f, j) {
          if (vacio(f[ref.clave])) return;
          var k = String(f[ref.clave]).trim();
          if (usados[k] !== undefined) err(p + '.datos.' + j + '.' + ref.clave, 'Uno a uno: el id ' + k + ' ya lo usa la fila ' + (usados[k] + 1) + '.');
          else usados[k] = j;
        });
      });
    });
    var orden = ordenInsercion(n);
    if (orden.ciclo.length && n.entidades.some(function (e) { return orden.ciclo.indexOf(e.clase) >= 0 && e.datos.length; }))
      err('relaciones', 'Las relaciones forman un ciclo (' + orden.ciclo.join(', ') + '): no se puede decidir qué datos insertar antes.');

    // Herramientas
    var metodos = Object.create(null);
    metodos.main = 'main'; metodos.cargarDatosIniciales = 'cargarDatosIniciales';
    n.teclado.forEach(function (t, i) {
      if (!TECLADO[t]) err('teclado', 'Lectura de teclado desconocida «' + t + '»: texto, entero o decimal.');
      else if (metodos[TECLADO[t]]) err('teclado', 'Lectura de teclado repetida: ' + t + '.');
      else metodos[TECLADO[t]] = 'teclado';
    });
    n.entidades.forEach(function (e, i) {
      if (!esObjeto(spec.entidades[i])) return;
      var attrs = atributosRelacion(n, e);
      e.herramientas.forEach(function (h, j) {
        var p = 'entidades.' + i + '.herramientas.' + j;
        if (!HERRAMIENTAS[h.tipo]) { err(p + '.tipo', 'Herramienta desconocida «' + h.tipo + '».'); return; }
        var c = h.campo === undefined ? null : campo(e, texto(h.campo));
        var necesitaCampo = ['modificarCampo', 'buscarPorCampo', 'agregado', 'updateMasivo'].indexOf(h.tipo) >= 0;
        if (necesitaCampo && !c) { err(p + '.campo', texto(h.campo) ? 'El campo «' + texto(h.campo) + '» no existe en ' + e.clase + '.' : 'Elige un campo.'); }
        if (h.tipo === 'buscarPorCampo' && c) {
          if (OPERADORES.indexOf(h.operador) < 0) err(p + '.operador', 'Operador no válido: =, <, > o like.');
          else if (h.operador === 'like' && c.tipo !== 'texto') err(p + '.operador', 'like solo se usa con campos de texto.');
          else if (h.operador !== '=' && c.tipo === 'booleano') err(p + '.operador', 'Un campo sí/no solo se compara con =.');
        }
        if ((h.tipo === 'buscarPorCampo' || h.tipo === 'listar') && texto(h.orden) && texto(h.orden) !== e.id.nombre && !campo(e, texto(h.orden)))
          err(p + '.orden', 'No se puede ordenar por «' + texto(h.orden) + '»: no es un campo de ' + e.clase + '.');
        if (h.tipo === 'agregado' && c) {
          if (!FUNCIONES[h.funcion]) err(p + '.funcion', 'Función no válida: avg, sum, max o min.');
          else if ((h.funcion === 'avg' || h.funcion === 'sum') && NUMERICOS.indexOf(c.tipo) < 0) err(p + '.campo', h.funcion + ' necesita un campo numérico.');
          else if (c.tipo === 'booleano') err(p + '.campo', h.funcion + ' necesita un campo numérico, de fecha o de texto.');
        }
        if (h.tipo === 'buscarConRelacionados') {
          var a = attrs.filter(function (x) { return x.nombre === texto(h.relacion); })[0];
          if (!a || !a.coleccion) err(p + '.relacion', texto(h.relacion) ? '«' + texto(h.relacion) + '» no es una colección de ' + e.clase + '.' : 'Elige la colección que se carga.');
        }
        if (h.tipo === 'updateMasivo') {
          var cond = texto(h.condicion);
          var ok = cond && (cond === e.id.nombre || campo(e, cond) || attrs.some(function (x) { return x.nombre === cond && !x.coleccion; }));
          if (!ok) err(p + '.condicion', cond ? '«' + cond + '» no es un campo ni una relación a uno de ' + e.clase + '.' : 'Elige el campo de la condición.');
        }
        var nombre = nombreHerramienta(n, e, h);
        if (nombre && metodos[nombre]) err(p, 'Herramienta repetida: ' + nombre + '() ya existe.');
        else if (nombre) metodos[nombre] = p;
      });
    });

    if (n.modo === 'completo') err('modo', 'El modo completo (main con pasos) es de la fase 3 y aún no está disponible: usa el modo base.');
    else if (n.modo !== 'base') err('modo', 'Modo desconocido: base.');

    return { errores: errores, avisos: avisos };

    function nombreClase(s, ruta) {
      if (!s) { err(ruta, 'Falta el nombre de la clase.'); return false; }
      if (!esIdentificador(s)) { err(ruta, '«' + s + '» no es un nombre válido de clase Java (letras, números y _, sin espacios ni tildes, sin empezar por número).'); return false; }
      if (/[^\x00-\x7f]/.test(s)) { err(ruta, 'Sin tildes ni ñ: el nombre de clase es también el del archivo.'); return false; }
      if (RESERVADAS_JAVA[s]) { err(ruta, '«' + s + '» es una palabra reservada de Java.'); return false; }
      if (CLASES_OCUPADAS[s]) { err(ruta, '«' + s + '» choca con una clase que ya usa el código generado.'); return false; }
      if (!/^[A-Z]/.test(s)) { err(ruta, 'Una clase empieza por mayúscula: ' + mayus(s) + '.'); return false; }
      return true;
    }
    function nombreAtributo(s, ruta) {
      if (!esIdentificador(s) || /[^\x00-\x7f]/.test(s)) { err(ruta, '«' + s + '» no es un nombre válido de atributo Java (letras sin tildes, números y _).'); return false; }
      if (RESERVADAS_JAVA[s]) { err(ruta, '«' + s + '» es una palabra reservada de Java.'); return false; }
      if (!/^[a-z]/.test(s)) { err(ruta, 'Un atributo empieza por minúscula: ' + minus(s) + '.'); return false; }
      return true;
    }
    function nombreSql(s, ruta, que, propio) {
      if (!s) { err(ruta, 'Falta el nombre de la ' + que + '.'); return false; }
      if (!esIdentificadorSql(s)) { err(ruta, '«' + s + '» no es un nombre válido de ' + que + ' (letras sin tildes, números y _).'); return false; }
      if (RESERVADAS_SQL[s.toLowerCase()]) { err(ruta, '«' + s + '» es una palabra reservada de SQL: ' + (propio ? 'usa otro nombre de ' + que : 'pon otro nombre de ' + que + ' en su casilla') + '.'); return false; }
      return true;
    }
    function longitud(v, ruta) {
      if (!/^\d+$/.test(String(v)) || Number(v) < 1) err(ruta, 'La longitud debe ser un entero positivo.');
    }
  }

  GH.VERSION = VERSION;
  GH.TIPOS = TIPOS;
  GH.TIPOS_ID = TIPOS_ID;
  GH.ESQUEMAS = ESQUEMAS;
  GH.TECLADO = TECLADO;
  GH.HERRAMIENTAS = HERRAMIENTAS;
  GH.OPERADORES = OPERADORES;
  GH.FUNCIONES = FUNCIONES;
  GH.NAVEGACION = NAVEGACION;
  GH.NUMERICOS = NUMERICOS;
  GH.plural = plural;
  GH.mayus = mayus;
  GH.minus = minus;
  GH.normalizar = normalizar;
  GH.entidad = entidad;
  GH.campo = campo;
  GH.tipoJava = tipoJava;
  GH.tipoJavaId = tipoJavaId;
  GH.atributosRelacion = atributosRelacion;
  GH.referenciasDatos = referenciasDatos;
  GH.nombreHerramienta = nombreHerramienta;
  GH.ordenInsercion = ordenInsercion;
  GH.convertir = convertir;
  GH.valorDato = valorDato;
  GH.claveId = claveId;
  GH.idsFilas = idsFilas;
  GH.listaRefs = listaRefs;
  GH.vacio = vacio;
  GH.validar = validar;
})(typeof module === 'object' && module.exports ? module.exports : (this.GeneradorHibernate = this.GeneradorHibernate || {}));
