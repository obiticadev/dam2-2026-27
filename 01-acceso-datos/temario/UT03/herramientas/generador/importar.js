/* Generador de entregables Hibernate · importar: SQL (SQLite, MySQL, Oracle) → especificación, y .db de SQLite → sus CREATE TABLE.
   Solo el subconjunto del plan: CREATE TABLE (tipos, PK, FK, NOT NULL, UNIQUE), ALTER TABLE ... ADD restricción e INSERT ... VALUES.
   Lo demás se avisa. JavaScript clásico: en el navegador usa window.GeneradorHibernate (cargar antes especificacion.js); en Node, require. */
(function (GH) {
  'use strict';

  var E = typeof module === 'object' && module.exports && typeof require === 'function' ? require('./especificacion.js') : GH;
  // Sentencias que no describen entidades ni datos: se saltan sin aviso.
  var SIN_AVISO = /^(DROP|PRAGMA|BEGIN|COMMIT|ROLLBACK|END|SET|USE|START|LOCK|UNLOCK|CREATE INDEX|CREATE (DATABASE|SCHEMA))\b/;
  // Código (disparadores, procedimientos, bloques BEGIN ... END): se salta hasta su END, también lo que lleva dentro.
  var BLOQUE = /^(CREATE (OR REPLACE )?(TEMP |TEMPORARY )?(TRIGGER|PROCEDURE|FUNCTION|PACKAGE)|DECLARE|BEGIN (?!TRANSACTION|WORK|IMMEDIATE|DEFERRED|EXCLUSIVE)\w)/;
  var ESCAPES_MYSQL = { n: '\n', r: '\r', t: '\t', '0': '\0', b: '\b', Z: '\x1a' };
  var ACCIONES_ON = /^(DELETE|UPDATE|CASCADE|SET|NULL|DEFAULT|RESTRICT|NO|ACTION|CURRENT_TIMESTAMP)$/;

  /* ---------------------------------------------------------------- léxico */

  /** Fichas: w palabra, q identificador entre comillas, s cadena, n número, p signo. Sin comentarios. */
  function fichas(sql, mysql) {
    var res = [], i = 0, m;
    var re = { esp: /\s+/y, linea: /(--|#)[^\n]*/y, bloque: /\/\*[\s\S]*?\*\//y, palabra: /[\p{L}_][\p{L}\p{N}_$#]*/uy, num: /(\d+(\.\d*)?|\.\d+)([eE][-+]?\d+)?/y };
    function prueba(r) { r.lastIndex = i; m = r.exec(sql); if (m) i = r.lastIndex; return m; }
    while (i < sql.length) {
      if (prueba(re.esp) || prueba(re.linea) || prueba(re.bloque)) continue;
      if (prueba(re.palabra)) { res.push({ t: 'w', v: m[0] }); continue; }
      if (prueba(re.num)) { res.push({ t: 'n', v: m[0] }); continue; }
      var c = sql[i], cierre = { "'": "'", '"': '"', '`': '`', '[': ']' }[c];
      if (cierre) {
        var v = '', j = i + 1;
        for (;;) {
          if (j >= sql.length) throw new Error('Falta cerrar una comilla ' + c + ' (cerca de «' + sql.slice(i, i + 30) + '»).');
          // En MySQL la barra invertida escapa (\' \" \n...); en SQLite y Oracle es un carácter más.
          if (mysql && c === "'" && sql[j] === '\\' && j + 1 < sql.length) { v += ESCAPES_MYSQL[sql[j + 1]] || sql[j + 1]; j += 2; continue; }
          if (sql[j] !== cierre) { v += sql[j++]; continue; }
          if (cierre !== ']' && sql[j + 1] === cierre) { v += cierre; j += 2; continue; }   // '' dentro de una cadena
          i = j + 1; break;
        }
        res.push({ t: c === "'" ? 's' : 'q', v: v });
        continue;
      }
      res.push({ t: 'p', v: c }); i++;
    }
    return res;
  }
  /** Fichas partidas en sentencias por «;». */
  function sentencias(f) {
    var res = [[]];
    f.forEach(function (x) { if (x.t === 'p' && x.v === ';') res.push([]); else res[res.length - 1].push(x); });
    return res.map(function (s) { while (s.length && s[0].t === 'p' && s[0].v === '/') s.shift(); return s; }).filter(function (s) { return s.length; });
  }
  function kw(x, p) { return !!x && x.t === 'w' && x.v.toUpperCase() === p; }
  function esNombre(x) { return !!x && (x.t === 'w' || x.t === 'q'); }
  function texto(f) { return f.map(function (x) { return x.t === 's' ? "'" + x.v + "'" : x.v; }).join(' '); }
  /** Fichas partidas por las comas de primer nivel. */
  function partir(f) { var l = lista([{ t: 'p', v: '(' }].concat(f, [{ t: 'p', v: ')' }]), 0); return l.trozos; }
  /** Índice tras el paréntesis que se abre en f[i]. */
  function saltarParentesis(f, i) {
    for (var nivel = 0; i < f.length; i++) {
      if (f[i].t === 'p' && f[i].v === '(') nivel++;
      if (f[i].t === 'p' && f[i].v === ')' && --nivel === 0) return i + 1;
    }
    throw new Error('Falta cerrar un paréntesis.');
  }
  /** Trozos de f[i] = «(» hasta su cierre, separados por comas de primer nivel. {trozos, fin} */
  function lista(f, i) {
    var fin = saltarParentesis(f, i), trozos = [[]], nivel = 0;
    for (var k = i + 1; k < fin - 1; k++) {
      var x = f[k];
      if (x.t === 'p' && x.v === '(') nivel++;
      if (x.t === 'p' && x.v === ')') nivel--;
      if (!nivel && x.t === 'p' && x.v === ',') trozos.push([]); else trozos[trozos.length - 1].push(x);
    }
    return { trozos: trozos.filter(function (t) { return t.length; }), fin: fin };
  }
  function nombres(f, i) { return lista(f, i).trozos.map(function (t) { return t[0].v; }); }
  /** Nombre posiblemente con esquema (esquema.tabla) en f[i]. {nombre, fin} */
  function nombreCompuesto(f, i) {
    var n = f[i].v;
    while (f[i + 1] && f[i + 1].t === 'p' && f[i + 1].v === '.' && esNombre(f[i + 2])) { i += 2; n = f[i].v; }
    return { nombre: n, fin: i + 1 };
  }

  /* ---------------------------------------------------------------- nombres y tipos */

  function trozosNombre(s) { return /_/.test(s) || s === s.toUpperCase() ? s.toLowerCase().split('_').filter(Boolean) : [s]; }
  function nombreJava(col) { return trozosNombre(col).map(function (p, i) { return i ? E.mayus(p) : E.minus(p); }).join(''); }
  function nombreClase(tabla) { return trozosNombre(tabla).map(E.mayus).join(''); }

  /** Tipo del formulario a partir del SQL. {tipo, longitud?, aviso?} o null si no se admite. */
  function tipoSql(base, args, siguiente) {
    var b = base.toLowerCase(), p = args[0], s = args[1] || 0;
    if (b === 'tinyint' && p === 1 || /^(bool|boolean|bit)$/.test(b)) return { tipo: 'booleano' };
    if (/^(bigint|int8|long)$/.test(b)) return { tipo: 'enteroLargo' };
    if (/^(number|numeric|decimal|dec)$/.test(b)) {
      if (s > 0 || (p === undefined && b !== 'number') || p > 18) return { tipo: 'decimal' };
      if (p === undefined) return { tipo: 'entero', aviso: 'NUMBER sin precisión se importa como entero: cámbialo a decimal si lleva decimales' };
      return { tipo: p <= 9 ? 'entero' : 'enteroLargo' };
    }
    if (/int/.test(b) && !/^(point|interval)/.test(b)) return { tipo: 'entero' };
    if (/char|clob|text|string/.test(b)) return p ? { tipo: 'texto', longitud: p } : { tipo: 'texto' };
    if (/real|floa|doub/.test(b)) return { tipo: 'decimal' };
    if (b === 'date') return { tipo: 'fecha' };
    if (b === 'datetime' || b === 'timestamp') return { tipo: 'fechaHora' };
    return null;
  }

  /* ---------------------------------------------------------------- SQL → tablas */

  function nuevaTabla(nombre) { return { nombre: nombre, cols: [], pk: [], fks: [], filas: [] }; }
  function columnaDe(t, nombre) { for (var i = 0; i < t.cols.length; i++) if (t.cols[i].nombre.toLowerCase() === String(nombre).toLowerCase()) return t.cols[i]; return null; }

  /** Restricción de tabla (en CREATE TABLE o ALTER TABLE ... ADD). Devuelve false si no se entiende. */
  function restriccion(t, f, aviso) {
    var i = 0;
    if (kw(f[i], 'CONSTRAINT')) i += 2;
    if (kw(f[i], 'PRIMARY') && kw(f[i + 1], 'KEY')) { t.pk = nombres(f, indiceParentesis(f, i)); return true; }
    if (kw(f[i], 'UNIQUE')) {
      var u = nombres(f, indiceParentesis(f, i));
      if (u.length === 1 && columnaDe(t, u[0])) columnaDe(t, u[0]).unico = true;
      else aviso('UNIQUE de varias columnas en ' + t.nombre + ' (' + u.join(', ') + '): no se importa.');
      return true;
    }
    if (kw(f[i], 'FOREIGN') && kw(f[i + 1], 'KEY')) {
      var k = indiceParentesis(f, i), cols = nombres(f, k);
      k = lista(f, k).fin;
      if (!kw(f[k], 'REFERENCES')) return false;
      t.fks.push(referencia(cols, f, k + 1));
      return true;
    }
    if (/^(CHECK|KEY|INDEX|FULLTEXT|SPATIAL)$/i.test(f[i] && f[i].t === 'w' ? f[i].v : '')) return true;
    return false;
  }
  function indiceParentesis(f, i) { while (i < f.length && !(f[i].t === 'p' && f[i].v === '(')) i++; return i; }
  /** REFERENCES tabla [(cols)] [ON DELETE CASCADE ...], desde f[i] = tabla. */
  function referencia(cols, f, i) {
    var n = nombreCompuesto(f, i), fk = { cols: cols, tabla: n.nombre, refCols: null, cascada: false };
    i = n.fin;
    if (f[i] && f[i].v === '(') { fk.refCols = nombres(f, i); i = lista(f, i).fin; }
    for (;;) {
      if (kw(f[i], 'ON') && (kw(f[i + 1], 'DELETE') || kw(f[i + 1], 'UPDATE'))) {
        if (kw(f[i + 1], 'DELETE') && kw(f[i + 2], 'CASCADE')) fk.cascada = true;
        for (i += 2; f[i] && f[i].t === 'w' && /^(CASCADE|SET|NULL|DEFAULT|RESTRICT|NO|ACTION)$/i.test(f[i].v); i++);
      } else if (kw(f[i], 'MATCH') || kw(f[i], 'INITIALLY') || (kw(f[i], 'NOT') && kw(f[i + 1], 'DEFERRABLE'))) i += 2;
      else if (kw(f[i], 'DEFERRABLE')) i++;
      else break;
    }
    fk.fin = i;   // en una columna siguen sus otras restricciones (NOT NULL, UNIQUE...)
    return fk;
  }

  function crearTabla(f, aviso) {
    var i = 2;
    if (kw(f[i], 'IF')) i += 3;
    var n = nombreCompuesto(f, i), t = nuevaTabla(n.nombre);
    if (!f[n.fin] || f[n.fin].v !== '(') return null;
    lista(f, n.fin).trozos.forEach(function (d) {
      if (/^(CONSTRAINT|PRIMARY|UNIQUE|FOREIGN|CHECK|KEY|INDEX|FULLTEXT|SPATIAL)$/i.test(d[0].t === 'w' ? d[0].v : '')) {
        if (!restriccion(t, d, aviso)) aviso('No se entiende en ' + t.nombre + ': «' + texto(d) + '».');
        return;
      }
      columna(t, d, aviso);
    });
    return t;
  }

  function columna(t, d, aviso) {
    var c = { nombre: d[0].v, obligatorio: false, unico: false, generado: false }, i = 1, base = '', args = [];
    while (d[i] && d[i].t === 'w' && !/^(CONSTRAINT|PRIMARY|NOT|NULL|UNIQUE|REFERENCES|DEFAULT|CHECK|AUTO_INCREMENT|AUTOINCREMENT|IDENTITY|GENERATED|COLLATE|COMMENT|ON)$/i.test(d[i].v)) {
      base = base || d[i].v; i++;
      if (d[i] && d[i].v === '(') { args = lista(d, i).trozos.map(function (x) { return Number(x[0].v); }); i = lista(d, i).fin; }
    }
    var tipo = base ? tipoSql(base, args) : null;
    if (!tipo) aviso('Columna ' + t.nombre + '.' + c.nombre + ': ' + (base ? 'el tipo ' + base + ' no está soportado' : 'no tiene tipo') + '; no se importa.');
    else { c.tipo = tipo.tipo; if (tipo.longitud) c.longitud = tipo.longitud; if (tipo.aviso) aviso('Columna ' + t.nombre + '.' + c.nombre + ': ' + tipo.aviso + '.'); }
    for (; i < d.length; i++) {
      var x = d[i];
      if (kw(x, 'CONSTRAINT') || kw(x, 'COLLATE') || kw(x, 'COMMENT')) i++;
      else if (kw(x, 'PRIMARY') && kw(d[i + 1], 'KEY')) { t.pk = [c.nombre]; i++; }
      else if (kw(x, 'NOT') && kw(d[i + 1], 'NULL')) { c.obligatorio = true; i++; }
      else if (kw(x, 'NULL') || kw(x, 'ASC') || kw(x, 'DESC') || kw(x, 'KEY')) continue;
      else if (kw(x, 'UNIQUE')) c.unico = true;
      else if (kw(x, 'AUTO_INCREMENT') || kw(x, 'AUTOINCREMENT') || kw(x, 'IDENTITY')) { c.generado = true; if (d[i + 1] && d[i + 1].v === '(') i = saltarParentesis(d, i + 1) - 1; }
      else if (kw(x, 'GENERATED')) {
        while (i < d.length && !kw(d[i], 'IDENTITY') && d[i].v !== '(') i++;
        if (kw(d[i], 'IDENTITY')) { c.generado = true; if (d[i + 1] && d[i + 1].v === '(') i = saltarParentesis(d, i + 1) - 1; }
        else { aviso('Columna ' + t.nombre + '.' + c.nombre + ': es calculada (GENERATED AS); no se importa.'); delete c.tipo; break; }
      }
      else if (kw(x, 'DEFAULT')) { i++; if (d[i] && d[i].v === '(') i = saltarParentesis(d, i) - 1; else if (d[i] && d[i].v === '-') i++; }
      else if (kw(x, 'CHECK')) i = saltarParentesis(d, i + 1) - 1;
      else if (kw(x, 'ON')) { while (d[i + 1] && d[i + 1].t === 'w' && ACCIONES_ON.test(d[i + 1].v.toUpperCase())) i++; }
      else if (kw(x, 'REFERENCES')) { var fk = referencia([c.nombre], d, i + 1); t.fks.push(fk); i = fk.fin - 1; }
      else aviso('Columna ' + t.nombre + '.' + c.nombre + ': no se entiende «' + x.v + '»; se ignora.');
    }
    t.cols.push(c);   // también sin tipo: un INSERT sin lista de columnas va por posición
  }

  /** Valor de un INSERT: {valor} o {error}. */
  function valorSql(f) {
    var x = f[0], a = f.length;
    if (a === 1 && x.t === 's') return { valor: x.v };
    if (a === 1 && x.t === 'n') return { valor: numero(x.v) };
    if (a === 2 && x.v === '-' && f[1].t === 'n') return { valor: numero('-' + f[1].v) };
    if (a === 1 && kw(x, 'NULL')) return { valor: null };
    if (a === 1 && (kw(x, 'TRUE') || kw(x, 'FALSE'))) return { valor: kw(x, 'TRUE') };
    if (a === 2 && (kw(x, 'DATE') || kw(x, 'TIMESTAMP')) && f[1].t === 's') return { valor: f[1].v };
    if ((kw(x, 'TO_DATE') || kw(x, 'TO_TIMESTAMP')) && f[2] && f[2].t === 's' && /^\d{4}-\d{2}-\d{2}/.test(f[2].v)) return { valor: f[2].v };
    return { error: texto(f) };
  }
  function numero(s) { var n = Number(s); return /[.eE]/.test(s) || Number.isSafeInteger(n) ? n : s; }

  function insertar(tablas, f, aviso) {
    var i = 1;
    if (kw(f[i], 'IGNORE')) i++;
    if (!kw(f[i], 'INTO')) return false;
    var n = nombreCompuesto(f, i + 1), t = tablas[n.nombre.toLowerCase()];
    i = n.fin;
    if (!t) { aviso('INSERT en la tabla ' + n.nombre + ', que no está en el script: se ignora.'); return true; }
    var cols = t.cols.map(function (c) { return c.nombre; });
    if (f[i] && f[i].v === '(') { cols = nombres(f, i); i = lista(f, i).fin; }
    if (!kw(f[i], 'VALUES')) { aviso('INSERT en ' + t.nombre + ' sin VALUES (por ejemplo, INSERT ... SELECT): se ignora.'); return true; }
    i++;
    while (f[i] && f[i].v === '(') {
      var l = lista(f, i), fila = {};
      i = l.fin;
      if (f[i] && f[i].v === ',') i++;
      if (l.trozos.length !== cols.length) { aviso('INSERT en ' + t.nombre + ': una fila tiene ' + l.trozos.length + ' valores y hay ' + cols.length + ' columnas; se ignora.'); continue; }
      l.trozos.forEach(function (v, k) {
        var r = valorSql(v);
        if (r.error) aviso('INSERT en ' + t.nombre + ': no se entiende el valor «' + r.error + '» de ' + cols[k] + '; se deja vacío.');
        else fila[cols[k]] = r.valor;
      });
      t.filas.push(fila);
    }
    if (i < f.length) aviso('INSERT en ' + t.nombre + ': se ignora lo que sigue a los valores: «' + texto(f.slice(i)).slice(0, 60) + '».');
    return true;
  }

  /* ---------------------------------------------------------------- tablas → especificación */

  function importarSql(sql) {
    var avisos = [], tablas = Object.create(null), orden = [];
    function aviso(m) { if (avisos.indexOf(m) < 0) avisos.push(m); }
    var lote;
    sql = String(sql);
    try { lote = sentencias(fichas(sql, /`|\bENGINE\s*=|\bAUTO_INCREMENT\b|\bLOCK TABLES\b/i.test(sql))); } catch (e) { return { error: e.message }; }
    var enBloque = false;
    lote.forEach(function (f) {
      if (enBloque) { enBloque = !kw(f[0], 'END') && !kw(f[f.length - 1], 'END'); return; }
      try { sentencia(f); } catch (e) { aviso('No se entiende (¿sentencia incompleta?): «' + texto(f).slice(0, 80) + '».'); }
    });
    function sentencia(f) {
      var cab = f.slice(0, 4).filter(function (x) { return x.t === 'w'; }).map(function (x) { return x.v.toUpperCase(); }).join(' ');
      if (BLOQUE.test(cab)) {
        aviso('Se ignoran los bloques de código (CREATE TRIGGER, procedimientos, BEGIN ... END) y lo que llevan dentro.');
        enBloque = f.some(function (x) { return kw(x, 'BEGIN') || kw(x, 'DECLARE') || kw(x, 'IS') || kw(x, 'AS'); }) && !kw(f[f.length - 1], 'END');
        return;
      }
      if (/^CREATE UNIQUE INDEX\b/.test(cab)) {
        var on = 3; while (on < f.length && !kw(f[on], 'ON')) on++;
        var ti = tablas[nombreCompuesto(f, on + 1).nombre.toLowerCase()], ci = nombres(f, indiceParentesis(f, on));
        if (ti && ci.length === 1 && columnaDe(ti, ci[0])) columnaDe(ti, ci[0]).unico = true;
        else aviso('Índice único no importado (solo los de una columna): «' + texto(f).slice(0, 80) + '».');
        return;
      }
      if (/^CREATE (TEMP |TEMPORARY )?TABLE\b/.test(cab)) {
        if (kw(f[1], 'TEMP') || kw(f[1], 'TEMPORARY')) f.splice(1, 1);
        var t = crearTabla(f, aviso);
        if (!t) { aviso('No se entiende: «' + texto(f).slice(0, 80) + '».'); return; }
        if (/^sqlite_/i.test(t.nombre)) return;
        if (tablas[t.nombre.toLowerCase()]) return aviso('La tabla ' + t.nombre + ' está repetida: se usa su primer CREATE TABLE.');
        orden.push(t);
        tablas[t.nombre.toLowerCase()] = t;
      } else if (/^ALTER TABLE\b/.test(cab)) {
        var n = nombreCompuesto(f, 2), ta = tablas[n.nombre.toLowerCase()];
        partir(f.slice(n.fin)).forEach(function (c) {   // ADD ..., MODIFY ... AUTO_INCREMENT, AUTO_INCREMENT=n (así exporta phpMyAdmin)
          if (ta && kw(c[0], 'AUTO_INCREMENT')) return;
          var cm = ta && kw(c[0], 'MODIFY') && columnaDe(ta, kw(c[1], 'COLUMN') ? c[2].v : c[1].v);
          if (cm && c.some(function (x) { return kw(x, 'AUTO_INCREMENT'); })) { cm.generado = true; return; }
          if (!ta || !kw(c[0], 'ADD') || !restriccion(ta, c.slice(1), aviso)) aviso('No se importa: «ALTER TABLE ' + n.nombre + ' ' + texto(c).slice(0, 70) + '».');
        });
      } else if (/^INSERT\b/.test(cab)) {
        if (!insertar(tablas, f, aviso)) aviso('No se entiende: «' + texto(f).slice(0, 80) + '».');
      } else if (!SIN_AVISO.test(cab)) aviso('Se ignora: «' + texto(f).slice(0, 60) + (texto(f).length > 60 ? '…' : '') + '» (solo se importan CREATE TABLE e INSERT).');
    }
    if (!orden.length) return { error: 'No hay ningún CREATE TABLE que importar.' };
    return { spec: especificacion(orden, tablas, aviso), avisos: avisos };
  }

  function especificacion(orden, tablas, aviso) {
    var entidades = [], relaciones = [], porTabla = Object.create(null), intermedias = [];
    function tablaDe(nombre) { return tablas[String(nombre).toLowerCase()]; }
    function igual(a, b) { return String(a).toLowerCase() === String(b).toLowerCase(); }

    // Tablas intermedias N:M: solo dos columnas, cada una FK a una tabla distinta, y la PK (si la hay) son las dos.
    orden.forEach(function (t) {
      var fks = t.fks.filter(function (k) { return k.cols.length === 1; });
      if (t.cols.length !== 2 || fks.length !== 2 || igual(fks[0].tabla, fks[1].tabla) || igual(fks[0].cols[0], fks[1].cols[0])) return;
      if (!fks.every(function (k) { return columnaDe(t, k.cols[0]) && tablaDe(k.tabla) && tablaDe(k.tabla).pk.length === 1 && tablaDe(k.tabla) !== t; })) return;
      if (t.pk.length && t.pk.length !== 2) return;
      t.intermedia = fks;
      intermedias.push(t);
    });
    orden.forEach(function (t) {
      if (t.intermedia) return;
      if (t.pk.length > 1) { aviso('La tabla ' + t.nombre + ' tiene clave compuesta (' + t.pk.join(', ') + ') y no es una tabla intermedia: no se importa (las claves compuestas no están soportadas).'); t.fuera = true; return; }
      var e = { clase: nombreClase(t.nombre), id: { nombre: '', tipo: 'entero', generado: false }, campos: [], datos: [], herramientas: [] };
      if (e.clase !== t.nombre) e.tabla = t.nombre;
      var pk = t.pk.length ? columnaDe(t, t.pk[0]) : null;
      if (!pk) aviso('La tabla ' + t.nombre + ' no tiene clave primaria: elige el id en Entidades.');
      else {
        // Si ningún INSERT escribe el id, lo pone la base (p. ej. INTEGER PRIMARY KEY de SQLite).
        if (/^entero/.test(pk.tipo) && t.filas.length && t.filas.every(function (f) { return valorDe(f, pk.nombre) === undefined; })) pk.generado = true;
        e.id = { nombre: nombreJava(pk.nombre), tipo: pk.tipo, generado: pk.generado };
        if (e.id.nombre !== pk.nombre) e.id.columna = pk.nombre;
        if (pk.longitud && pk.tipo === 'texto') e.id.longitud = pk.longitud;
        if (E.TIPOS_ID.indexOf(pk.tipo) < 0) aviso('La clave de ' + t.nombre + ' no es de un tipo admitido para un id (entero, entero largo o texto): elige el tipo en Entidades.');
      }
      t.pkCol = pk; t.entidad = e; porTabla[t.nombre.toLowerCase()] = e;
      entidades.push(e);
    });

    // Relaciones por FK
    orden.forEach(function (t) {
      if (t.intermedia || t.fuera) return;
      t.relCols = {};
      t.fks.forEach(function (k) {
        var col = k.cols.length === 1 && columnaDe(t, k.cols[0]), dest = tablaDe(k.tabla);
        var donde = t.nombre + '.' + k.cols.join(', ');
        if (k.cols.length !== 1) return aviso('Clave ajena compuesta en ' + donde + ': no se importa.');
        if (!col || !col.tipo) return;   // columna inexistente o con tipo no soportado (ya avisada)
        if (!dest || dest.fuera || dest.intermedia) return aviso('La clave ajena ' + donde + ' apunta a ' + k.tabla + ', que no se importa: queda como campo.');
        if (dest === t) return aviso('La clave ajena ' + donde + ' apunta a la misma tabla (no soportado): queda como campo.');
        if (!dest.pkCol || (k.refCols && !igual(k.refCols[0], dest.pkCol.nombre))) return aviso('La clave ajena ' + donde + ' no apunta a la clave primaria de ' + dest.nombre + ': queda como campo.');
        var r = { origen: dest.entidad.clase, destino: t.entidad.clase, navegacion: 'bi', cascada: false };
        if (t.pkCol === col) { r.tipo = '11'; r.estrategia = 'pk'; }
        else if (col.unico) { r.tipo = '11'; r.origen = t.entidad.clase; r.destino = dest.entidad.clase; r.columna = col.nombre; r.obligatoria = col.obligatorio; }
        else { r.tipo = '1N'; r.cascada = k.cascada; r.columna = col.nombre; r.obligatoria = col.obligatorio; }
        if (r.columna) t.relCols[col.nombre.toLowerCase()] = dest;
        relaciones.push(r);
      });
    });
    intermedias.forEach(function (t) {
      var a = tablaDe(t.intermedia[0].tabla), b = tablaDe(t.intermedia[1].tabla);
      if (a.fuera || b.fuera || a.intermedia || b.intermedia) return aviso('La tabla intermedia ' + t.nombre + ' enlaza tablas que no se importan.');
      relaciones.push({ tipo: 'NM', origen: a.entidad.clase, destino: b.entidad.clase, navegacion: 'bi', cascada: false, tabla: t.nombre, columnaOrigen: t.intermedia[0].cols[0], columnaDestino: t.intermedia[1].cols[0] });
    });
    if (relaciones.length) aviso('Revisa en Relaciones la navegación y la cascada: el SQL no las indica (se propone en los dos sentidos y sin cascada, salvo ON DELETE CASCADE en 1:N).');

    // Campos
    orden.forEach(function (t) {
      if (!t.entidad) return;
      t.cols.forEach(function (c) {
        if (!c.tipo || c === t.pkCol || t.relCols[c.nombre.toLowerCase()]) return;
        var x = { nombre: nombreJava(c.nombre), tipo: c.tipo, obligatorio: c.obligatorio, unico: c.unico };
        if (x.nombre !== c.nombre) x.columna = c.nombre;
        if (c.longitud && c.tipo === 'texto') x.longitud = c.longitud;
        t.entidad.campos.push(x);
      });
    });

    // Datos: con id autonumérico, el id no se escribe y las referencias pasan a número de fila.
    function ref(dest, v) {
      if (!dest.pkCol.generado) return v;
      var k = dest.filas.findIndex(function (f) { return String(valorDe(f, dest.pkCol.nombre)) === String(v); });
      return k >= 0 ? k + 1 : v;
    }
    orden.forEach(function (t) {
      if (!t.entidad) return;
      t.entidad.datos = t.filas.map(function (f) {
        var fila = {};
        Object.keys(f).forEach(function (k) {
          var c = columnaDe(t, k), v = f[k];
          if (!c) return aviso('INSERT en ' + t.nombre + ': la columna ' + k + ' no está en la tabla; se ignora.');
          if (v === null || !c.tipo || (c === t.pkCol && c.generado)) return;
          var dest = t.relCols[c.nombre.toLowerCase()];
          if (dest) { fila[c.nombre] = ref(dest, v); return; }
          if (c.tipo === 'booleano' && (v === 0 || v === 1 || v === '0' || v === '1')) v = Number(v) === 1;
          fila[c === t.pkCol ? t.entidad.id.nombre : nombreJava(c.nombre)] = v;
        });
        return fila;
      });
    });
    intermedias.forEach(function (t) {
      var r = relaciones.filter(function (x) { return x.tabla === t.nombre; })[0];
      if (!r) return;
      var a = tablaDe(t.intermedia[0].tabla), b = tablaDe(t.intermedia[1].tabla);
      t.filas.forEach(function (f) {
        var va = valorDe(f, t.intermedia[0].cols[0]), vb = valorDe(f, t.intermedia[1].cols[0]);
        var k = a.filas.findIndex(function (x) { return String(valorDe(x, a.pkCol.nombre)) === String(va); });
        // Si los INSERT no escriben el id, la base los numera 1, 2, 3... en el orden de las filas.
        if (k < 0 && a.pkCol.generado && a.filas.every(function (x) { return valorDe(x, a.pkCol.nombre) === undefined; }) && va >= 1 && va <= a.filas.length) k = va - 1;
        if (k < 0) return aviso('INSERT en ' + t.nombre + ': no hay fila de ' + a.nombre + ' con id ' + va + '; se ignora.');
        var fila = a.entidad.datos[k];
        (fila[t.nombre] = fila[t.nombre] || []).push(ref(b, vb));
      });
    });

    var spec = { version: E.VERSION, base: { archivo: 'datos/base.db', esquema: 'update' }, entidades: entidades, relaciones: relaciones, teclado: [], modo: 'base' };
    // Atributos de relación repetidos (dos FK a la misma tabla, o FK que choca con un campo): se nombran por la columna FK.
    for (var vuelta = 0; vuelta < 3; vuelta++) {
      var malos = E.validar(spec).errores.map(function (e) { return /^relaciones\.(\d+)\.(atributoOrigen|atributoDestino)$/.exec(e.ruta); }).filter(Boolean);
      if (!malos.length) break;
      malos.forEach(function (m) {
        var r0 = relaciones[+m[1]];
        relaciones.forEach(function (r) { if (r.columna && r.tipo === r0.tipo && r.origen === r0.origen && r.destino === r0.destino) renombrar(r, vuelta); });
      });
    }
    return spec;
  }
  function renombrar(r, vuelta) {
    var col = nombreJava(r.columna), corto = nombreJava(r.columna.replace(/^id_?|_?id$/i, '')) || col;
    var propio = vuelta === 0 ? corto : col;   // local_id → local; si aún choca, localId
    var otro = (r.tipo === '1N' ? E.minus(E.plural(r.destino)) : E.minus(r.origen)) + E.mayus(propio);
    if (r.tipo === '1N') { r.atributoDestino = propio; r.atributoOrigen = otro; } else { r.atributoOrigen = propio; r.atributoDestino = otro; }
  }
  function valorDe(f, col) { for (var k in f) if (k.toLowerCase() === col.toLowerCase()) return f[k]; return undefined; }

  /* ---------------------------------------------------------------- .db de SQLite */

  /** Lee el esquema de un archivo SQLite (Uint8Array) sin bibliotecas: los CREATE TABLE (y CREATE UNIQUE INDEX) de sqlite_master, en orden. */
  function leerSqlite(b) {
    if (!b || b.length < 100 || String.fromCharCode.apply(null, b.subarray(0, 15)) !== 'SQLite format 3') throw new Error('No es un archivo de base de datos SQLite.');
    var u16 = function (p) { return b[p] << 8 | b[p + 1]; };
    var u32 = function (p) { return ((b[p] << 24) >>> 0) + (b[p + 1] << 16 | b[p + 2] << 8 | b[p + 3]); };
    var tam = u16(16) === 1 ? 65536 : u16(16), util = tam - b[20];
    if (tam < 512 || tam & (tam - 1) || util < 480) throw new Error('La cabecera del archivo SQLite está dañada.');
    var danado = function () { throw new Error('El archivo SQLite está dañado o incompleto.'); };
    var decod = new TextDecoder(['utf-8', 'utf-8', 'utf-16le', 'utf-16be'][b[59]] || 'utf-8');   // entero de 4 bytes en 56
    var visitadas = {}, sqls = [];
    function varint(p, r) {
      r = r || b;
      var v = 0;
      for (var k = 0; k < 8; k++) { v = v * 128 + (r[p + k] & 0x7f); if (!(r[p + k] & 0x80)) return [v, p + k + 1]; }
      return [v * 256 + r[p + 8], p + 9];
    }
    function contenido(p, total) {
      // Formato de archivo de SQLite, «B-tree Pages»: lo que no cabe en la página sigue en una cadena de páginas de desbordamiento.
      var x = util - 35, m = Math.floor((util - 12) * 32 / 255) - 23, local = total;
      if (total > x) { local = m + (total - m) % (util - 4); if (local > x) local = m; }
      if (total > b.length || p + local + (local < total ? 4 : 0) > b.length) danado();
      var trozos = [b.subarray(p, p + local)], resto = total - local, sig = local < total ? u32(p + local) : 0;
      while (resto > 0 && sig) {
        var o = (sig - 1) * tam, n = Math.min(resto, util - 4);
        if (o + 4 + n > b.length) danado();
        trozos.push(b.subarray(o + 4, o + 4 + n)); resto -= n; sig = u32(o);
      }
      if (resto > 0) danado();
      var res = new Uint8Array(total), q = 0;
      trozos.forEach(function (t) { res.set(t, q); q += t.length; });
      return res;
    }
    function registro(r) {
      var h = varint(0, r), tipos = [], vals = [];
      if (h[0] > r.length) danado();
      for (var p = h[1]; p < h[0];) { var t = varint(p, r); tipos.push(t[0]); p = t[1]; }
      var q = h[0];
      tipos.forEach(function (t) {
        var n = t >= 12 ? (t - 12 - t % 2) / 2 : [0, 1, 2, 3, 4, 6, 8, 8, 0, 0][t] || 0;
        vals.push(t >= 13 && t % 2 ? decod.decode(r.subarray(q, q + n)) : null);
        q += n;
      });
      return vals;
    }
    function pagina(num) {
      if (!num || visitadas[num] || num * tam > b.length) throw new Error('El archivo SQLite está dañado o incompleto.');
      visitadas[num] = true;
      var o = (num - 1) * tam, h = o + (num === 1 ? 100 : 0), tipo = b[h], n = u16(h + 3);
      if (tipo !== 13 && tipo !== 5) throw new Error('El archivo SQLite está dañado (página ' + num + ').');
      for (var i = 0; i < n; i++) {
        var c = o + u16(h + (tipo === 5 ? 12 : 8) + 2 * i);
        if (tipo === 5) { pagina(u32(c)); continue; }
        var tot = varint(c), id = varint(tot[1]);
        var v = registro(contenido(id[1], tot[0]));
        if (v[0] === 'table' && v[4] && !/^sqlite_/i.test(v[1] || '')) sqls.push(v[4].trim() + ';');
        if (v[0] === 'index' && v[4] && /^CREATE\s+UNIQUE\s+INDEX/i.test(v[4].trim())) sqls.push(v[4].trim() + ';');   // una FK única por índice es 1:1
      }
      if (tipo === 5) pagina(u32(h + 8));
    }
    pagina(1);
    if (!sqls.length) throw new Error('La base no tiene tablas (si otro programa la tiene abierta, ciérralo y vuelve a cargarla).');
    return sqls.join('\n');
  }

  GH.importarSql = importarSql;
  GH.leerSqlite = leerSqlite;
})(typeof module === 'object' && module.exports ? module.exports : (this.GeneradorHibernate = this.GeneradorHibernate || {}));
