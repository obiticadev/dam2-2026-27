/* Generador de entregables Hibernate · especificación → modelo/<Entidad>.java, hibernate.cfg.xml y programas/Main.java.
   JavaScript clásico: en el navegador usa window.GeneradorHibernate (cargar antes especificacion.js); en Node, require. */
(function (GH) {
  'use strict';

  var E = typeof module === 'object' && module.exports && typeof require === 'function' ? require('./especificacion.js') : GH;
  var mayus = E.mayus, minus = E.minus, plural = E.plural;
  var I = '    ';   // sangría

  /** Literal de cadena Java. Las tildes se dejan tal cual: el proyecto compila en UTF-8. */
  function cadenaJava(s) {
    return '"' + String(s).replace(/[\\"\n\r\t\b\f\u2028\u2029]/g, function (c) {
      return { '\\': '\\\\', '"': '\\"', '\n': '\\n', '\r': '\\r', '\t': '\\t', '\b': '\\b', '\f': '\\f', '\u2028': '\\u2028', '\u2029': '\\u2029' }[c];
    }).replace(/[\x00-\x1f]/g, function (c) { return '\\u' + ('000' + c.charCodeAt(0).toString(16)).slice(-4); }) + '"';
  }
  function cadenaXml(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }

  /** Literal Java de un valor ya validado de un tipo del formulario. */
  function literal(tipo, v) {
    if (v === null || v === undefined) return 'null';
    switch (tipo) {
      case 'texto': return cadenaJava(v);
      case 'entero': return String(v);
      case 'enteroLargo': return String(v) + 'L';
      case 'decimal': var s = String(v); return /[.eE]/.test(s) ? s : s + '.0';
      case 'booleano': return v ? 'true' : 'false';
      case 'fecha': var f = v.split('-').map(Number); return 'LocalDate.of(' + f.join(', ') + ')';
      case 'fechaHora':
        var p = v.split('T'), d = p[0].split('-').map(Number), h = p[1].split(':').map(Number);
        return 'LocalDateTime.of(' + d.concat(h).join(', ') + ')';
      default: return 'null';
    }
  }

  /* ---------------------------------------------------------------- Entidades */

  function getter(nombre, tipoJava) { return (tipoJava === 'boolean' ? 'is' : 'get') + mayus(nombre); }

  function anotacionColumna(columna, extra) {
    return '@Column(name = ' + cadenaJava(columna) + (extra.length ? ', ' + extra.join(', ') : '') + ')';
  }

  /** Miembros de relación de una entidad: [{nombre, tipo, inicial, anotaciones, otra, coleccion, rel, lado}]. */
  function miembrosRelacion(n, e) {
    return E.atributosRelacion(n, e).map(function (a) {
      var r = a.rel, ann = [], col = r.coleccion === 'Set' ? 'Set' : 'List';
      var cascadaTodo = r.cascada ? 'cascade = CascadeType.ALL' : '';
      var m = { nombre: a.nombre, otra: a.otra, coleccion: a.coleccion, rel: r, lado: a.lado, aOne: !a.coleccion };
      var orden = function () {
        if (r.orden) ann.push('@OrderBy(' + cadenaJava(r.orden + (r.ordenDescendente ? ' DESC' : ' ASC')) + ')');
        if (r.ordenColumna) ann.push('@OrderColumn(name = ' + cadenaJava(r.ordenColumna) + ')');
      };
      var fk = function (extra) { return '@JoinColumn(name = ' + cadenaJava(r.columna) + (extra.length ? ', ' + extra.join(', ') : '') + ')'; };
      if (r.tipo === '1N' && a.lado === 'origen') {
        if (r.navegacion === 'bi') ann.push('@OneToMany(' + ['mappedBy = ' + cadenaJava(r.atributoDestino)].concat(cascadaTodo ? [cascadaTodo] : []).join(', ') + ')');
        else { ann.push(cascadaTodo ? '@OneToMany(' + cascadaTodo + ')' : '@OneToMany'); ann.push(fk(r.obligatoria ? ['nullable = false'] : [])); }
        orden();
      } else if (r.tipo === '1N') {
        ann.push('@ManyToOne');
        ann.push(fk(r.obligatoria ? ['nullable = false'] : []));
      } else if (r.tipo === '11' && a.lado === 'origen') {
        ann.push(cascadaTodo ? '@OneToOne(' + cascadaTodo + ')' : '@OneToOne');
        if (r.estrategia === 'pk') ann.push('@PrimaryKeyJoinColumn');
        else ann.push(fk(['unique = true'].concat(r.obligatoria ? ['nullable = false'] : [])));
      } else if (r.tipo === '11') {
        ann.push('@OneToOne(mappedBy = ' + cadenaJava(r.atributoOrigen) + ')');
      } else if (r.tipo === 'NM' && a.lado === 'origen') {
        ann.push(r.cascada ? '@ManyToMany(cascade = {CascadeType.PERSIST, CascadeType.MERGE})' : '@ManyToMany');
        ann.push('@JoinTable(name = ' + cadenaJava(r.tabla) + ',\n' + I + I + I + 'joinColumns = @JoinColumn(name = ' + cadenaJava(r.columnaOrigen) + '),\n' +
          I + I + I + 'inverseJoinColumns = @JoinColumn(name = ' + cadenaJava(r.columnaDestino) + '))');
        orden();
      } else {
        ann.push('@ManyToMany(mappedBy = ' + cadenaJava(r.atributoOrigen) + ')');
        orden();
      }
      m.anotaciones = ann;
      m.tipo = a.coleccion ? col + '<' + a.otra + '>' : a.otra;
      m.inicial = a.coleccion ? ' = new ' + (col === 'Set' ? 'HashSet' : 'ArrayList') + '<>()' : '';
      return m;
    });
  }

  /** Métodos que mantienen los dos lados: agregarX/quitarX en colecciones propietarias o «uno», asignarX en 1:1 bidireccional. */
  function ayudantes(n, e, miembros) {
    var res = [], usados = {};
    miembros.forEach(function (m) {
      var r = m.rel, v = minus(m.otra), ayuda = [];
      var inverso = null;   // atributo del otro lado que hay que mantener
      if (r.tipo === '1N' && m.lado === 'origen') { if (r.navegacion === 'bi') inverso = { set: true, nombre: r.atributoDestino }; }
      else if (r.tipo === 'NM' && m.lado === 'origen') { if (r.navegacion === 'bi') inverso = { set: false, nombre: r.atributoDestino }; }
      else if (r.tipo === '11' && m.lado === 'origen' && r.navegacion === 'bi') {
        var nom = 'asignar' + mayus(m.nombre);
        res.push(I + 'public void ' + nom + '(' + m.otra + ' ' + m.nombre + ') {\n' + I + I + 'this.' + m.nombre + ' = ' + m.nombre + ';\n' +
          I + I + 'if (' + m.nombre + ' != null) {\n' + I + I + I + m.nombre + '.set' + mayus(r.atributoDestino) + '(this);\n' + I + I + '}\n' + I + '}\n');
        return;
      } else return;
      if (!m.coleccion) return;
      if (v === m.nombre) v = 'otro' + m.otra;
      var sufijo = usados[m.otra] ? mayus(m.nombre) : m.otra;
      usados[m.otra] = true;
      var cuerpoA = I + I + m.nombre + '.add(' + v + ');\n', cuerpoQ = I + I + m.nombre + '.remove(' + v + ');\n';
      if (inverso && inverso.set) { cuerpoA += I + I + v + '.set' + mayus(inverso.nombre) + '(this);\n'; cuerpoQ += I + I + v + '.set' + mayus(inverso.nombre) + '(null);\n'; }
      if (inverso && !inverso.set) { cuerpoA += I + I + v + '.get' + mayus(inverso.nombre) + '().add(this);\n'; cuerpoQ += I + I + v + '.get' + mayus(inverso.nombre) + '().remove(this);\n'; }
      res.push(I + 'public void agregar' + sufijo + '(' + m.otra + ' ' + v + ') {\n' + cuerpoA + I + '}\n');
      res.push(I + 'public void quitar' + sufijo + '(' + m.otra + ' ' + v + ') {\n' + cuerpoQ + I + '}\n');
      m.ayudaAgregar = 'agregar' + sufijo;
    });
    return res;
  }

  /** Nombre del método que añade a la colección del atributo (para cargarDatosIniciales). */
  function nombreAgregar(n, e, atributo) {
    var usados = {}, res = null;
    E.atributosRelacion(n, e).forEach(function (a) {
      if (!a.coleccion || (a.rel.tipo === 'NM' && a.lado === 'destino') || (a.rel.tipo === '1N' && a.lado !== 'origen')) return;
      var suf = usados[a.otra] ? mayus(a.nombre) : a.otra;
      usados[a.otra] = true;
      if (a.nombre === atributo) res = 'agregar' + suf;
    });
    return res;
  }

  function toStringJava(n, e, miembros) {
    var piezas = [], primera = true;
    function pieza(etiqueta, expr) { piezas.push((primera ? '"' + e.clase + ' [' : '", ') + etiqueta + '=" + ' + expr); primera = false; }
    pieza(e.id.nombre, e.id.nombre);
    e.campos.forEach(function (c) { pieza(c.nombre, c.nombre); });
    miembros.forEach(function (m) {
      if (m.coleccion) return;
      var otra = E.entidad(n, m.otra);
      pieza('id' + mayus(m.nombre), '(' + m.nombre + ' == null ? null : ' + m.nombre + '.' + getter(otra.id.nombre, '') + '())');
    });
    var lineas = [], actual = I + I + 'return ' + piezas[0];
    for (var i = 1; i < piezas.length; i++) {
      var p = '+ ' + piezas[i];
      if ((actual + ' ' + p).length > 120) { lineas.push(actual); actual = I + I + I + I + p; } else actual += ' ' + p;
    }
    lineas.push(actual + ' + "]";');
    return I + '@Override\n' + I + 'public String toString() {\n' + lineas.join('\n') + '\n' + I + '}\n';
  }

  function generarEntidad(n, e) {
    var miembros = miembrosRelacion(n, e);
    var b = [];
    var tId = E.tipoJavaId(e);
    var idAnn = [I + '@Id'];
    if (e.id.generado) idAnn.push(I + '@GeneratedValue(strategy = GenerationType.IDENTITY)');
    idAnn.push(I + anotacionColumna(e.id.columna, e.id.tipo === 'texto' && e.id.longitud ? ['length = ' + e.id.longitud] : []));
    b.push(idAnn.join('\n') + '\n' + I + 'private ' + tId + ' ' + e.id.nombre + ';\n');
    e.campos.forEach(function (c) {
      var extra = [];
      if (c.obligatorio) extra.push('nullable = false');
      if (c.tipo === 'texto' && c.longitud) extra.push('length = ' + c.longitud);
      if (c.unico) extra.push('unique = true');
      b.push(I + anotacionColumna(c.columna, extra) + '\n' + I + 'private ' + E.tipoJava(c) + ' ' + c.nombre + ';\n');
    });
    miembros.forEach(function (m) {
      b.push(m.anotaciones.map(function (a) { return I + a; }).join('\n') + '\n' + I + 'private ' + m.tipo + ' ' + m.nombre + m.inicial + ';\n');
    });
    // constructores
    var params = [], asign = [];
    if (!e.id.generado) { params.push(tId + ' ' + e.id.nombre); asign.push(e.id.nombre); }
    e.campos.forEach(function (c) { params.push(E.tipoJava(c) + ' ' + c.nombre); asign.push(c.nombre); });
    b.push(I + 'public ' + e.clase + '() {\n' + I + '}\n');
    if (params.length) b.push(I + 'public ' + e.clase + '(' + params.join(', ') + ') {\n' +
      asign.map(function (a) { return I + I + 'this.' + a + ' = ' + a + ';\n'; }).join('') + I + '}\n');
    ayudantes(n, e, miembros).forEach(function (x) { b.push(x); });
    // getters y setters
    var props = [{ nombre: e.id.nombre, tipo: tId }].concat(e.campos.map(function (c) { return { nombre: c.nombre, tipo: E.tipoJava(c) }; }))
      .concat(miembros.map(function (m) { return { nombre: m.nombre, tipo: m.tipo }; }));
    props.forEach(function (p) {
      b.push(I + 'public ' + p.tipo + ' ' + getter(p.nombre, p.tipo) + '() {\n' + I + I + 'return ' + p.nombre + ';\n' + I + '}\n');
      b.push(I + 'public void set' + mayus(p.nombre) + '(' + p.tipo + ' ' + p.nombre + ') {\n' + I + I + 'this.' + p.nombre + ' = ' + p.nombre + ';\n' + I + '}\n');
    });
    b.push(toStringJava(n, e, miembros));
    var cuerpo = '@Entity\n@Table(name = ' + cadenaJava(e.tabla) + ')\npublic class ' + e.clase + ' {\n\n' + b.join('\n') + '}\n';
    var jak = ['CascadeType', 'Column', 'Entity', 'GeneratedValue', 'GenerationType', 'Id', 'JoinColumn', 'JoinTable', 'ManyToMany', 'ManyToOne',
      'OneToMany', 'OneToOne', 'OrderBy', 'OrderColumn', 'PrimaryKeyJoinColumn', 'Table'].filter(function (x) { return new RegExp('[@ ({]' + x + '\\b').test(cuerpo); });
    var jav = [['java.time.LocalDate', /\bLocalDate\b/], ['java.time.LocalDateTime', /\bLocalDateTime\b/], ['java.util.ArrayList', /\bArrayList\b/],
      ['java.util.HashSet', /\bHashSet\b/], ['java.util.List', /\bList</], ['java.util.Set', /\bSet</]]
      .filter(function (x) { return x[1].test(cuerpo); }).map(function (x) { return x[0]; });
    return 'package modelo;\n\n' + jak.map(function (x) { return 'import jakarta.persistence.' + x + ';\n'; }).join('') +
      (jav.length ? '\n' + jav.map(function (x) { return 'import ' + x + ';\n'; }).join('') : '') + '\n' + cuerpo;
  }

  /* ---------------------------------------------------------------- hibernate.cfg.xml */

  function generarCfg(n) {
    var p = function (k, v) { return '        <property name="' + k + '">' + cadenaXml(v) + '</property>\n'; };
    return '<?xml version="1.0" encoding="UTF-8"?>\n' +
      '<!DOCTYPE hibernate-configuration PUBLIC\n        "-//Hibernate/Hibernate Configuration DTD 3.0//EN"\n        "http://www.hibernate.org/dtd/hibernate-configuration-3.0.dtd">\n' +
      '<hibernate-configuration>\n    <session-factory>\n' +
      p('hibernate.connection.driver_class', 'org.sqlite.JDBC') +
      p('hibernate.connection.url', 'jdbc:sqlite:' + n.base.archivo + '?foreign_keys=on') +
      p('hibernate.dialect', 'org.hibernate.community.dialect.SQLiteDialect') +
      p('hibernate.show_sql', 'true') +
      p('hibernate.hbm2ddl.auto', n.base.esquema) + '\n' +
      n.entidades.map(function (e) { return '        <mapping class="modelo.' + e.clase + '"/>\n'; }).join('') +
      '    </session-factory>\n</hibernate-configuration>\n';
  }

  /* ---------------------------------------------------------------- Main */

  function alias(clase, ocupado) { var a = clase.charAt(0).toLowerCase(); return a === ocupado ? a + '2' : a; }

  /** Envuelve las líneas de una herramienta con sesión, transacción, commit/rollback y cierre (como en el proyecto). */
  function herramienta(comentario, firma, lineas) {
    var x = I + I + I + I;
    return I + '/** ' + comentario + ' */\n' + I + 'private static ' + firma + ' {\n' +
      I + I + 'try (Session sesion = HibernateUtils.getSessionFactory().openSession()) {\n' +
      I + I + I + 'Transaction tx = sesion.beginTransaction();\n' + I + I + I + 'try {\n' +
      lineas.map(function (l) { return l === '' ? '\n' : x + l + '\n'; }).join('') +
      I + I + I + '} catch (RuntimeException e) {\n' + x + 'if (tx.isActive()) {\n' + x + I + 'tx.rollback();\n' + x + '}\n' + x + 'throw e;\n' +
      I + I + I + '}\n' + I + I + '}\n' + I + '}\n';
  }

  function tipoParamId(e) { return (E.TIPOS[e.id.tipo] || E.TIPOS.entero).java; }

  function generarHerramienta(n, e, h) {
    var C = e.clase, P = plural(C), v = minus(C), vs = minus(P), a = alias(C), idn = e.id.nombre, idT = tipoParamId(e);
    var nombre = E.nombreHerramienta(n, e, h);
    var c = h.campo ? E.campo(e, h.campo) : null;
    var cT = c ? E.tipoJava(c) : null;
    var ordenHql = function (campoOrden, desc) { return ' order by ' + a + '.' + (campoOrden || idn) + (desc ? ' desc' : ''); };
    switch (h.tipo) {
      case 'insertar':
        return herramienta('Guarda en la base el objeto recibido' + (cascadaSale(n, e) ? ' y, por la cascada, sus relacionados' : '') + '.', 'void ' + nombre + '(' + C + ' ' + v + ')',
          ['sesion.persist(' + v + ');', 'tx.commit();']);
      case 'buscar':
        return herramienta('Busca por id; null si no existe.', C + ' ' + nombre + '(' + idT + ' ' + idn + ')',
          [C + ' ' + v + ' = sesion.find(' + C + '.class, ' + idn + ');', 'tx.commit();', 'return ' + v + ';']);
      case 'listar':
        return herramienta('Todos los registros de ' + C + ', ordenados.', 'List<' + C + '> ' + nombre + '()',
          ['List<' + C + '> ' + vs + ' = sesion.createQuery(' + cadenaJava('from ' + C + ' ' + a + ordenHql(h.orden, h.descendente)) + ', ' + C + '.class)',
            I + I + '.getResultList();', 'tx.commit();', 'return ' + vs + ';']);
      case 'contar':
        return herramienta('Número de registros de ' + C + '.', 'long ' + nombre + '()',
          ['long total = sesion.createQuery(' + cadenaJava('select count(' + a + ') from ' + C + ' ' + a) + ', Long.class)',
            I + I + '.getSingleResult();', 'tx.commit();', 'return total;']);
      case 'eliminar':
        return herramienta('Borra por id; false si no existe.', 'boolean ' + nombre + '(' + idT + ' ' + idn + ')',
          [C + ' ' + v + ' = sesion.find(' + C + '.class, ' + idn + ');', 'if (' + v + ' == null) {', I + 'tx.rollback();', I + 'return false;', '}']
            .concat(desenganchar(n, e, v)).concat(['sesion.remove(' + v + ');', 'tx.commit();', 'return true;']));
      case 'actualizar':
        return herramienta('Guarda con merge un objeto leído en otra sesión y cambiado después; devuelve la copia gestionada.', C + ' ' + nombre + '(' + C + ' ' + v + ')',
          [C + ' gestionado = sesion.merge(' + v + ');', 'tx.commit();', 'return gestionado;']);
      case 'modificarCampo':
        return herramienta('Cambia ' + c.nombre + '; se guarda al hacer commit (entidad gestionada). false si no existe.',
          'boolean ' + nombre + '(' + idT + ' ' + idn + ', ' + cT + ' ' + c.nombre + ')',
          [C + ' ' + v + ' = sesion.find(' + C + '.class, ' + idn + ');', 'if (' + v + ' == null) {', I + 'tx.rollback();', I + 'return false;', '}',
            v + '.set' + mayus(c.nombre) + '(' + c.nombre + ');', 'tx.commit();', 'return true;']);
      case 'buscarPorCampo':
        var op = h.operador === 'like' ? 'like' : h.operador;
        var valor = h.operador === 'like' ? '"%" + ' + c.nombre + ' + "%"' : c.nombre;
        var desc = { '=': c.nombre + ' igual al dado', '<': c.nombre + ' menor que el dado', '>': c.nombre + ' mayor que el dado', like: c.nombre + ' que contiene el texto' }[h.operador];
        return herramienta(P + ' con ' + desc + '.', 'List<' + C + '> ' + nombre + '(' + cT + ' ' + c.nombre + ')',
          ['List<' + C + '> ' + vs + ' = sesion.createQuery(',
            I + I + I + I + cadenaJava('from ' + C + ' ' + a + ' where ' + a + '.' + c.nombre + ' ' + op + ' :' + c.nombre + ordenHql(h.orden, h.descendente)) + ', ' + C + '.class)',
            I + I + '.setParameter(' + cadenaJava(c.nombre) + ', ' + valor + ')', I + I + '.getResultList();', 'tx.commit();', 'return ' + vs + ';']);
      case 'buscarConRelacionados':
        return herramienta('Busca por id con ' + h.relacion + ' ya cargados (join fetch), para usarlos con la sesión cerrada; null si no existe.',
          C + ' ' + nombre + '(' + idT + ' ' + idn + ')',
          ['List<' + C + '> ' + vs + ' = sesion.createQuery(',
            I + I + I + I + cadenaJava('select ' + a + ' from ' + C + ' ' + a + ' left join fetch ' + a + '.' + h.relacion + ' where ' + a + '.' + idn + ' = :' + idn) + ', ' + C + '.class)',
            I + I + '.setParameter(' + cadenaJava(idn) + ', ' + idn + ')', I + I + '.getResultList();', 'tx.commit();',
            'return ' + vs + '.isEmpty() ? null : ' + vs + '.get(0);']);
      case 'agregado':
        var tR = tipoAgregado(h.funcion, c);
        return herramienta(mayus({ avg: 'media', sum: 'suma', max: 'máximo', min: 'mínimo' }[h.funcion]) + ' de ' + c.nombre + ' (null si no hay registros).', tR + ' ' + nombre + '()',
          [tR + ' resultado = sesion.createQuery(' + cadenaJava('select ' + h.funcion + '(' + a + '.' + c.nombre + ') from ' + C + ' ' + a) + ', ' + tR + '.class)',
            I + I + '.getSingleResult();', 'tx.commit();', 'return resultado;']);
      case 'updateMasivo':
        var cond = condicionUpdate(n, e, h.condicion), nuevo = 'nuevo' + mayus(c.nombre);
        return herramienta('Update HQL masivo; devuelve cuántas filas ha cambiado.', 'int ' + nombre + '(' + cT + ' ' + nuevo + ', ' + cond.tipo + ' ' + cond.param + ')',
          ['int filas = sesion.createMutationQuery(',
            I + I + I + I + cadenaJava('update ' + C + ' ' + a + ' set ' + a + '.' + c.nombre + ' = :' + nuevo + ' where ' + a + '.' + cond.ruta + ' = :' + cond.param) + ')',
            I + I + '.setParameter(' + cadenaJava(nuevo) + ', ' + nuevo + ')', I + I + '.setParameter(' + cadenaJava(cond.param) + ', ' + cond.param + ')',
            I + I + '.executeUpdate();', 'tx.commit();', 'return filas;']);
    }
    return '';
  }

  function cascadaSale(n, e) {
    return n.relaciones.some(function (r) { return r.cascada && r.origen === e.clase && (r.tipo !== '1N' || r.navegacion !== 'muchos'); });
  }
  function tipoAgregado(f, c) {
    if (f === 'avg') return 'Double';
    if (f === 'sum') return c.tipo === 'decimal' ? 'Double' : 'Long';
    return E.TIPOS[c.tipo].envoltorio;
  }
  function condicionUpdate(n, e, cond) {
    if (cond === e.id.nombre) return { ruta: cond, param: cond, tipo: tipoParamId(e) };
    var c = E.campo(e, cond);
    if (c) return { ruta: cond, param: cond, tipo: E.tipoJava(c) };
    var a = E.atributosRelacion(n, e).filter(function (x) { return x.nombre === cond; })[0];
    var otra = E.entidad(n, a.otra);
    return { ruta: cond + '.' + otra.id.nombre, param: 'id' + mayus(cond), tipo: tipoParamId(otra) };
  }

  /** Antes de remove: quita la entidad de las relaciones que la apuntan desde otro lado. */
  function desenganchar(n, e, v) {
    var res = [];
    n.relaciones.forEach(function (r) {
      if (r.origen === r.destino) return;
      if (r.tipo === 'NM' && r.destino === e.clase) {
        var due = E.entidad(n, r.origen), ad = alias(due.clase), ae = alias(e.clase, ad), vd = minus(due.clase), vds = minus(plural(due.clase));
        res.push('List<' + due.clase + '> ' + vds + ' = sesion.createQuery(',
          I + I + I + I + cadenaJava('select ' + ad + ' from ' + due.clase + ' ' + ad + ' join ' + ad + '.' + r.atributoOrigen + ' ' + ae + ' where ' + ae + '.' + e.id.nombre + ' = :' + e.id.nombre) + ', ' + due.clase + '.class)',
          I + I + '.setParameter(' + cadenaJava(e.id.nombre) + ', ' + e.id.nombre + ')', I + I + '.getResultList();',
          'for (' + due.clase + ' ' + vd + ' : ' + vds + ') {', I + vd + '.get' + mayus(r.atributoOrigen) + '().remove(' + v + ');', '}');
      } else if (r.tipo === '11' && r.destino === e.clase) {
        if (r.navegacion === 'bi') res.push('if (' + v + '.get' + mayus(r.atributoDestino) + '() != null) {', I + v + '.get' + mayus(r.atributoDestino) + '().set' + mayus(r.atributoOrigen) + '(null);', '}');
        else if (r.estrategia === 'fk') {
          var o = E.entidad(n, r.origen), ao = alias(o.clase);
          res.push('sesion.createMutationQuery(',
            I + I + I + I + cadenaJava('update ' + o.clase + ' ' + ao + ' set ' + ao + '.' + r.atributoOrigen + ' = null where ' + ao + '.' + r.atributoOrigen + '.' + e.id.nombre + ' = :' + e.id.nombre) + ')',
            I + I + '.setParameter(' + cadenaJava(e.id.nombre) + ', ' + e.id.nombre + ')', I + I + '.executeUpdate();');
        }
      } else if (r.tipo === '1N' && r.destino === e.clase && r.navegacion === 'bi') {
        var g = v + '.get' + mayus(r.atributoDestino) + '()';
        res.push('if (' + g + ' != null) {', I + g + '.get' + mayus(r.atributoOrigen) + '().remove(' + v + ');', '}');
      }
    });
    return res;
  }

  function generarCarga(n) {
    var orden = E.ordenInsercion(n).filter(function (e) { return e.datos.length; });
    if (!orden.length) return '';
    var l = [];
    var dependencias = orden.map(function (e) {
      return E.referenciasDatos(n, e).filter(function (ref) {
        return E.entidad(n, ref.otra).id.generado && e.datos.some(function (f) {
          return ref.lista ? E.listaRefs(f[ref.clave]).length > 0 : !E.vacio(f[ref.clave]);
        });
      });
    });
    var porFila = new Set(dependencias.flat().map(function (ref) { return ref.otra; }));
    orden.forEach(function (e) {
      if (porFila.has(e.clase)) l.push(e.clase + '[] $filas' + e.clase + ' = new ' + e.clase + '[' + e.datos.length + '];');
    });
    if (l.length) l.push('');
    orden.forEach(function (e, k) {
      var a = alias(e.clase), v = minus(e.clase);
      if (k) l.push('');
      l.push('if (sesion.createQuery(' + cadenaJava('select count(' + a + ') from ' + e.clase + ' ' + a) + ', Long.class).getSingleResult() == 0) {');
      new Set(dependencias[k].map(function (ref) { return ref.otra; })).forEach(function (clase) {
        l.push(I + 'if ($filas' + clase + '[0] == null) {',
          I + I + 'throw new java.lang.IllegalStateException(' + cadenaJava('No se pueden cargar los datos de ' + e.clase + ': ' + clase + ' ya tiene filas y sus referencias usan números de fila del formulario.') + ');',
          I + '}');
      });
      e.datos.forEach(function (f, j) {
        var x = v + (j + 1), args = [];
        if (!e.id.generado) args.push(literal(e.id.tipo, E.valorDato(e, e.id.nombre, f[e.id.nombre])));
        e.campos.forEach(function (c) { args.push(literal(c.tipo, E.valorDato(e, c.nombre, f[c.nombre]))); });
        l.push(I + e.clase + ' ' + x + ' = new ' + e.clase + '(' + args.join(', ') + ');');
        E.referenciasDatos(n, e).forEach(function (ref) {
          var otra = E.entidad(n, ref.otra), r = ref.rel;
          var buscar = function (id) {
            if (otra.id.generado) return '$filas' + otra.clase + '[' + (Number(id) - 1) + ']';
            return 'sesion.find(' + otra.clase + '.class, ' + literal(otra.id.tipo, E.convertir(otra.id.tipo, id).valor) + ')';
          };
          if (ref.lista) {
            var ag = nombreAgregar(n, e, r.atributoOrigen);
            E.listaRefs(f[ref.clave]).forEach(function (id) { l.push(I + x + '.' + ag + '(' + buscar(id) + ');'); });
            return;
          }
          if (E.vacio(f[ref.clave])) return;
          var id = f[ref.clave];
          if (r.tipo === '1N') {
            if (r.navegacion === 'muchos') l.push(I + x + '.set' + mayus(r.atributoDestino) + '(' + buscar(id) + ');');
            else l.push(I + buscar(id) + '.' + nombreAgregar(n, otra, r.atributoOrigen) + '(' + x + ');');
          } else {
            l.push(I + x + '.' + (r.navegacion === 'bi' ? 'asignar' : 'set') + mayus(r.atributoOrigen) + '(' + buscar(id) + ');');
          }
        });
        l.push(I + 'sesion.persist(' + x + ');');
        if (porFila.has(e.clase)) l.push(I + '$filas' + e.clase + '[' + j + '] = ' + x + ';');
      });
      l.push('}');
    });
    l.push('tx.commit();');
    return herramienta('Inserta los datos iniciales en las tablas que estén vacías (primero las tablas a las que apuntan otras).', 'void cargarDatosIniciales()', l);
  }

  function generarTeclado(t) {
    if (t === 'texto') return I + '/** Muestra el mensaje y devuelve la línea escrita, sin espacios a los lados. */\n' + I + 'private static String leerTexto(String mensaje) {\n' +
      I + I + 'System.out.print(mensaje);\n' + I + I + 'return TECLADO.nextLine().strip();\n' + I + '}\n';
    var entero = t === 'entero';
    return I + '/** Repite la pregunta hasta que se escriba un número ' + (entero ? 'entero' : 'decimal') + ' válido. */\n' +
      I + 'private static ' + (entero ? 'int leerEntero' : 'double leerDecimal') + '(String mensaje) {\n' +
      I + I + 'while (true) {\n' + I + I + I + 'System.out.print(mensaje);\n' +
      I + I + I + 'String linea = TECLADO.nextLine().strip()' + (entero ? '' : '.replace(\',\', \'.\')') + ';\n' +
      I + I + I + 'try {\n' + I + I + I + I + 'return ' + (entero ? 'Integer.parseInt' : 'Double.parseDouble') + '(linea);\n' +
      I + I + I + '} catch (NumberFormatException e) {\n' + I + I + I + I + 'System.out.println(' + cadenaJava(entero ? 'Escribe un número entero.' : 'Escribe un número (por ejemplo 12.5).') + ');\n' +
      I + I + I + '}\n' + I + I + '}\n' + I + '}\n';
  }

  function generarMain(n) {
    var partes = [];
    var carga = generarCarga(n);
    if (carga) partes.push(carga);
    n.entidades.forEach(function (e) { e.herramientas.forEach(function (h) { partes.push(generarHerramienta(n, e, h)); }); });
    ['texto', 'entero', 'decimal'].forEach(function (t) { if (n.teclado.indexOf(t) >= 0) partes.push(generarTeclado(t)); });

    var cuerpoMain = [];
    if (carga) cuerpoMain.push('cargarDatosIniciales();');
    cuerpoMain.push('// Escribe aquí el ejercicio llamando a las herramientas de abajo.');

    var clase = 'public class Main {\n\n' +
      (n.teclado.length ? I + 'private static final Scanner TECLADO = new Scanner(System.in);\n\n' : '') +
      I + 'public static void main(String[] args) {\n' + I + I + 'try {\n' +
      cuerpoMain.map(function (x) { return x ? I + I + I + x + '\n' : '\n'; }).join('') +
      I + I + '} finally {\n' + I + I + I + 'HibernateUtils.getSessionFactory().close();\n' + I + I + '}\n' + I + '}\n' +
      (partes.length ? '\n' + I + '// ===== HERRAMIENTAS: cada una abre y cierra su sesión; borra las que no uses. =====\n\n' + partes.join('\n') : '') + '}\n';

    var imp = [];
    if (/\bSession\b/.test(clase)) imp.push('import org.hibernate.Session;', 'import org.hibernate.Transaction;', '');
    n.entidades.map(function (e) { return e.clase; }).sort().forEach(function (c) { if (new RegExp('\\b' + c + '\\b').test(clase)) imp.push('import modelo.' + c + ';'); });
    imp.push('import utils.HibernateUtils;', '');
    var jav = [['java.time.LocalDate', /\bLocalDate\b/], ['java.time.LocalDateTime', /\bLocalDateTime\b/], ['java.util.List', /\bList</], ['java.util.Scanner', /\bScanner\b/]]
      .filter(function (x) { return x[1].test(clase); }).map(function (x) { return 'import ' + x[0] + ';'; });
    if (jav.length) imp = imp.concat(jav, ['']);
    return 'package programas;\n\n' + imp.join('\n') + '\n' + clase;
  }

  /* ---------------------------------------------------------------- Entrada */

  /** Genera los entregables. Con errores de validación no genera nada: {archivos: [], errores, avisos}. */
  function generar(spec) {
    var v = E.validar(spec);
    if (v.errores.length) return { archivos: [], errores: v.errores, avisos: v.avisos };
    var n = E.normalizar(spec);
    var archivos = n.entidades.map(function (e) {
      return { ruta: 'src/main/java/modelo/' + e.clase + '.java', nombre: e.clase + '.java', lenguaje: 'java', contenido: generarEntidad(n, e) };
    });
    archivos.push({ ruta: 'src/main/resources/hibernate.cfg.xml', nombre: 'hibernate.cfg.xml', lenguaje: 'xml', contenido: generarCfg(n) });
    archivos.push({ ruta: 'src/main/java/programas/Main.java', nombre: 'Main.java', lenguaje: 'java', contenido: generarMain(n) });
    return { archivos: archivos, errores: [], avisos: v.avisos };
  }

  GH.cadenaJava = cadenaJava;
  GH.literal = literal;
  GH.generar = generar;
})(typeof module === 'object' && module.exports ? module.exports : (this.GeneradorHibernate = this.GeneradorHibernate || {}));
