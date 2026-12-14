/* Generador de entregables Hibernate · formulario. JavaScript clásico; antes deben cargarse especificacion.js y generar.js.
   La especificación (JSON) es la única fuente de verdad: el formulario la pinta y cada cambio la actualiza. */
(function (GH) {
  'use strict';
  var raiz = document.getElementById('generador');
  if (!raiz || !GH || !GH.validar || !GH.generar) return;

  var CLAVE = 'generador-hibernate:' + location.pathname + ':especificacion';
  var SECCIONES = [
    { id: 'origen', titulo: 'Origen' },
    { id: 'base', titulo: 'Base de datos' },
    { id: 'entidades', titulo: 'Entidades' },
    { id: 'relaciones', titulo: 'Relaciones' },
    { id: 'datos', titulo: 'Datos iniciales' },
    { id: 'herramientas', titulo: 'Herramientas' },
    { id: 'modo', titulo: 'Modo' }
  ];
  var TITULOS_TIPO = { '11': '1 — 1 (uno a uno)', '1N': '1 — N (uno a muchos)', 'NM': 'N — M (muchos a muchos)' };
  var NAV = {
    '1N': [['bi', 'En los dos sentidos'], ['uno', 'Solo desde el lado 1 (lista)'], ['muchos', 'Solo desde el lado N (referencia)']],
    '11': [['bi', 'En los dos sentidos'], ['uni', 'Solo desde el origen']],
    'NM': [['bi', 'En los dos sentidos'], ['uni', 'Solo desde el origen']]
  };
  var SIMPLES = ['insertar', 'buscar', 'listar', 'contar', 'eliminar', 'actualizar'];
  var CON_PARAMETROS = ['modificarCampo', 'buscarPorCampo', 'buscarConRelacionados', 'agregado', 'updateMasivo'];

  var cuerpo = raiz.querySelector('.gen-secciones');
  var estado = raiz.querySelector('.gen-estado');
  var faltas = raiz.querySelector('.gen-faltas');
  var resultado = raiz.querySelector('.gen-resultado');
  var archivoJson = raiz.querySelector('.gen-archivo-json');

  var spec = leerGuardada() || vacia();
  var comprobado = {};          // clave de desplegable → se pulsó «Hecho →» (desde entonces se revalida al editar)
  var abiertos = { origen: true };
  var validacion = { errores: [], avisos: [] };
  var generado = null;          // último resultado de generar()
  var temporizador = 0;
  var origen = 'descripcion', sqlTexto = '', dbAportado = '', dbWal = false, avisosImportacion = [];   // importar SQL o .db (no se guardan)

  /* ---------------------------------------------------------------- utilidades */

  function esc(s) { return String(s === undefined || s === null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function vacia() {
    return { version: GH.VERSION, base: { archivo: 'datos/base.db', esquema: 'update' }, entidades: [entidadVacia()], relaciones: [], teclado: [], modo: 'base' };
  }
  function entidadVacia() { return { clase: '', tabla: '', id: { nombre: 'id', columna: '', tipo: 'entero', generado: false }, campos: [], datos: [], herramientas: [] }; }
  function trozos(ruta) { return ruta.split('.').map(function (p) { return /^\d+$/.test(p) ? Number(p) : p; }); }
  function obtener(obj, ruta) { var t = trozos(ruta), o = obj; for (var i = 0; i < t.length; i++) { if (o === null || o === undefined) return undefined; o = o[t[i]]; } return o; }
  function fijar(obj, ruta, valor) {
    var t = trozos(ruta), o = obj;
    for (var i = 0; i < t.length - 1; i++) { if (o[t[i]] === null || typeof o[t[i]] !== 'object') o[t[i]] = typeof t[i + 1] === 'number' ? [] : {}; o = o[t[i]]; }
    o[t[t.length - 1]] = valor;
  }
  function prepararBorrador(s) {
    function escalar(v) { return v === null || typeof v !== 'object'; }
    function registro(v, ruta, compuestos) {
      if (!v || typeof v !== 'object' || Array.isArray(v)) throw new Error(ruta + ' debe ser un objeto.');
      Object.keys(v).forEach(function (k) {
        if (!(compuestos || []).includes(k) && !escalar(v[k])) throw new Error(ruta + '.' + k + ' debe ser un valor simple.');
      });
    }
    function lista(v, ruta) {
      if (v === undefined) return [];
      if (!Array.isArray(v)) throw new Error(ruta + ' debe ser una lista.');
      return v;
    }
    registro(s, 'JSON', ['base', 'entidades', 'relaciones', 'teclado']);
    if (s.base !== undefined) registro(s.base, 'Base');
    s.entidades = lista(s.entidades, 'Entidades');
    s.relaciones = lista(s.relaciones, 'Relaciones');
    s.teclado = lista(s.teclado, 'Teclado');
    s.relaciones.forEach(function (r, i) { registro(r, 'Relación ' + (i + 1)); });
    if (!s.teclado.every(escalar)) throw new Error('Teclado debe contener valores simples.');
    s.entidades.forEach(function (e, i) {
      var ruta = 'Entidad ' + (i + 1);
      registro(e, ruta, ['id', 'campos', 'datos', 'herramientas']);
      if (e.id !== undefined) registro(e.id, ruta + ': id');
      e.campos = lista(e.campos, ruta + ': campos');
      e.datos = lista(e.datos, ruta + ': datos');
      e.herramientas = lista(e.herramientas, ruta + ': herramientas').map(function (h, j) {
        if (typeof h === 'string') return { tipo: h };
        registro(h, ruta + ': herramienta ' + (j + 1));
        return h;
      });
      e.campos.forEach(function (c, j) { registro(c, ruta + ': campo ' + (j + 1)); });
      e.datos.forEach(function (f, j) {
        var fila = ruta + ': fila ' + (j + 1);
        registro(f, fila, Object.keys(f || {}).filter(function (k) { return Array.isArray(f[k]) && f[k].every(escalar); }));
      });
    });
    return s;
  }
  function leerGuardada() {
    try { var s = JSON.parse(localStorage.getItem(CLAVE)); return s && s.version === GH.VERSION ? prepararBorrador(s) : null; } catch (e) { return null; }
  }
  function guardarLocal() { try { localStorage.setItem(CLAVE, JSON.stringify(spec)); } catch (e) { /* sin almacenamiento: no pasa nada */ } }
  function decir(texto) { estado.textContent = texto; }
  function norm() { return GH.normalizar(spec); }

  /** Sección y desplegable al que pertenece una ruta de error. */
  function lugar(ruta) {
    var m;
    if (!ruta || ruta === 'version' || ruta === 'modo') return { sec: 'modo', clave: 'modo' };
    if (/^base\b/.test(ruta)) return { sec: 'base', clave: 'base' };
    if (/^relaciones\b/.test(ruta)) return { sec: 'relaciones', clave: 'relaciones' };
    if (/^teclado\b/.test(ruta)) return { sec: 'herramientas', clave: 'teclado' };
    if ((m = /^entidades\.(\d+)\.datos\b/.exec(ruta))) return { sec: 'datos', clave: 'datos.' + m[1] };
    if ((m = /^entidades\.(\d+)\.herramientas\b/.exec(ruta))) return { sec: 'herramientas', clave: 'herramientas.' + m[1] };
    if ((m = /^entidades\.(\d+)/.exec(ruta))) return { sec: 'entidades', clave: 'entidades.' + m[1] };
    return { sec: 'entidades', clave: 'entidades' };
  }
  function erroresDe(clave) {
    var esSeccion = SECCIONES.some(function (s) { return s.id === clave; });
    return validacion.errores.filter(function (e) { var l = lugar(e.ruta); return esSeccion ? l.sec === clave : l.clave === clave; });
  }

  /* ---------------------------------------------------------------- controles */

  function texto(ruta, valor, extra) {
    extra = extra || {};
    return '<input type="' + (extra.tipo || 'text') + '" data-ruta="' + esc(ruta) + '" value="' + esc(valor) + '"' +
      (extra.placeholder !== undefined ? ' placeholder="' + esc(extra.placeholder) + '"' : '') +
      (extra.etiqueta ? ' aria-label="' + esc(extra.etiqueta) + '"' : '') + (extra.conv ? ' data-conv="' + extra.conv + '"' : '') +
      (extra.desactivado ? ' disabled' : '') + ' spellcheck="false" autocomplete="off">';
  }
  function selector(ruta, valor, opciones, extra) {
    extra = extra || {};
    return '<select data-ruta="' + esc(ruta) + '"' + (extra.etiqueta ? ' aria-label="' + esc(extra.etiqueta) + '"' : '') +
      (extra.conv ? ' data-conv="' + extra.conv + '"' : '') + (extra.rehacer ? ' data-rehacer' : '') + '>' +
      opciones.map(function (o) { return '<option value="' + esc(o[0]) + '"' + (String(o[0]) === String(valor) ? ' selected' : '') + '>' + esc(o[1]) + '</option>'; }).join('') + '</select>';
  }
  function casilla(ruta, marcado, etiqueta, extra) {
    extra = extra || {};
    return '<label class="gen-casilla"><input type="checkbox" data-ruta="' + esc(ruta) + '" data-conv="bool"' + (marcado ? ' checked' : '') +
      (extra.desactivado ? ' disabled' : '') + (extra.rehacer ? ' data-rehacer' : '') + '> ' + esc(etiqueta) + '</label>';
  }
  function boton(texto, accion, datos, extra) {
    var d = ''; for (var k in (datos || {})) d += ' data-' + k + '="' + esc(datos[k]) + '"';
    return '<button type="button" data-accion="' + accion + '"' + d + (extra ? ' ' + extra : '') + '>' + esc(texto) + '</button>';
  }
  function campo(etiqueta, control) { return '<label>' + esc(etiqueta) + control + '</label>'; }
  function desplegable(clave, resumen, contenido, sub) {
    return '<details class="' + (sub ? 'gen-sub' : 'gen-sec') + '" data-clave="' + esc(clave) + '"' + (abiertos[clave] ? ' open' : '') + '>' +
      '<summary>' + resumen + '<span class="gen-marca" data-marca="' + esc(clave) + '"></span></summary>' + contenido +
      '<div class="gen-pie">' + boton('Hecho →', 'hecho', { clave: clave }, 'class="gen-hecho"') + '</div></details>';
  }
  function opcionesEntidades(n, vacio) {
    return (vacio ? [['', '(elige)']] : []).concat(n.entidades.map(function (e, i) { return [e.clase, e.clase || '(entidad ' + (i + 1) + ' sin nombre)']; }));
  }
  function opcionesCampos(e, conId, vacio) {
    var o = vacio ? [['', vacio]] : [];
    if (conId && e.id.nombre) o.push([e.id.nombre, e.id.nombre + ' (id)']);
    return o.concat(e.campos.filter(function (c) { return c.nombre; }).map(function (c) { return [c.nombre, c.nombre]; }));
  }
  function nombreEntidad(e, i) { return e.clase ? esc(e.clase) : '<i>sin nombre</i>'; }

  /* ---------------------------------------------------------------- secciones */

  var PINTAR = {
    origen: function () {
      var op = function (v, t) { return '<label><input type="radio" name="gen-origen" data-accion="origen" value="' + v + '"' + (origen === v ? ' checked' : '') + '> ' + t + '</label><br>'; };
      var h = '<fieldset><legend>¿De dónde sale la descripción?</legend>' + op('descripcion', 'Descripción del enunciado (rellenar a mano)') +
        op('sql', 'Script SQL (pegarlo o cargar un .sql)') + op('db', 'Archivo .db de SQLite (se lee su esquema)') + '</fieldset>';
      if (origen === 'descripcion') return h + '<p class="gen-ayuda">Copia del enunciado (o del diagrama UML) las clases, sus atributos con su tipo, las relaciones y, si los hay, los datos iniciales.</p>';
      h += origen === 'sql' ? '<p>' + boton('Cargar .sql', 'abrirSql') + '<input type="file" accept=".sql,.txt,text/plain" class="gen-archivo-sql" hidden></p>'
        : '<p><label>Archivo .db <input type="file" accept=".db,.sqlite,.sqlite3" class="gen-archivo-db"></label></p>' +
          (dbAportado ? '<p class="gen-ayuda">Base leída: <code>' + esc(dbAportado) + '</code></p>' : '');
      h += '<label class="gen-sql-etiqueta">' + (origen === 'db' ? 'Esquema leído del .db' : 'SQL') + '<textarea class="gen-sql" rows="10" spellcheck="false">' + esc(sqlTexto) + '</textarea></label>' +
        '<p>' + boton('Importar al formulario', 'importar') + '</p>' +
        '<p class="gen-ayuda">Se importan CREATE TABLE (tipos, claves primarias y ajenas, NOT NULL, UNIQUE) e INSERT como datos iniciales. Sustituye el formulario actual; después revísalo apartado a apartado.' +
        (origen === 'db' ? ' Del .db solo se lee el esquema: sus filas ya están en la base.' : '') + '</p>';
      if (avisosImportacion.length) h += '<ul class="gen-avisos">' + avisosImportacion.map(function (a) { return '<li>' + esc(a) + '</li>'; }).join('') + '</ul>';
      return h;
    },
    base: function () {
      var b = spec.base || {};
      return '<div class="gen-rejilla">' +
        campo('Archivo de la base (relativo al proyecto)', texto('base.archivo', b.archivo, { placeholder: 'datos/base.db' })) +
        campo('Tablas al arrancar (hbm2ddl.auto)', selector('base.esquema', b.esquema || 'update', [
          ['update', 'update: crea lo que falte, no borra (recomendado)'], ['validate', 'validate: solo comprueba'], ['none', 'none: no toca nada'],
          ['create', 'create: BORRA y recrea las tablas']], { rehacer: true })) +
        '</div>' + (b.esquema === 'create' ? casilla('base.confirmarCreate', b.confirmarCreate === true, 'Confirmo que quiero borrar y recrear las tablas en cada ejecución') : '') +
        '<p class="gen-ayuda">Si el profesor da un <code>.db</code>, cópialo a <code>datos/</code>, pon aquí su nombre y usa update o validate (nunca create).</p>';
    },
    entidades: function () {
      var n = norm(), h = '';
      (spec.entidades || []).forEach(function (e, i) {
        var en = n.entidades[i], id = e.id || {};
        var filas = (e.campos || []).map(function (c, j) {
          var r = 'entidades.' + i + '.campos.' + j;
          return '<tr data-ruta="' + r + '"><td>' + texto(r + '.nombre', c.nombre, { etiqueta: 'Atributo ' + (j + 1), placeholder: 'nombre' }) + '</td>' +
            '<td>' + selector(r + '.tipo', c.tipo || 'texto', Object.keys(GH.TIPOS).map(function (t) { return [t, GH.TIPOS[t].etiqueta]; }), { etiqueta: 'Tipo', rehacer: true }) + '</td>' +
            '<td class="gen-estrecho">' + texto(r + '.longitud', c.longitud === undefined || c.longitud === null ? '' : c.longitud, { etiqueta: 'Longitud', conv: 'num', desactivado: (c.tipo || 'texto') !== 'texto' }) + '</td>' +
            '<td><input type="checkbox" data-ruta="' + r + '.obligatorio" data-conv="bool" aria-label="Obligatorio"' + (c.obligatorio ? ' checked' : '') + '></td>' +
            '<td><input type="checkbox" data-ruta="' + r + '.unico" data-conv="bool" aria-label="Único"' + (c.unico ? ' checked' : '') + '></td>' +
            '<td>' + texto(r + '.columna', c.columna, { etiqueta: 'Columna', placeholder: en.campos[j].nombre || 'columna' }) + '</td>' +
            '<td>' + boton('↑', 'subirCampo', { i: i, j: j }, 'aria-label="Subir"' + (j ? '' : ' disabled')) + ' ' + boton('✕', 'quitarCampo', { i: i, j: j }, 'aria-label="Quitar atributo"') + '</td></tr>';
        }).join('');
        var contenido = '<div class="gen-rejilla">' +
          campo('Clase Java', texto('entidades.' + i + '.clase', e.clase, { placeholder: 'Departamento' })) +
          campo('Tabla', texto('entidades.' + i + '.tabla', e.tabla, { placeholder: en.clase || '(igual que la clase)' })) + '</div>' +
          '<fieldset><legend>Clave primaria (@Id)</legend><div class="gen-rejilla">' +
          campo('Atributo', texto('entidades.' + i + '.id.nombre', id.nombre, { placeholder: 'id' })) +
          campo('Columna', texto('entidades.' + i + '.id.columna', id.columna, { placeholder: en.id.nombre || 'columna' })) +
          campo('Tipo', selector('entidades.' + i + '.id.tipo', id.tipo || 'entero', [['entero', 'Entero (int)'], ['enteroLargo', 'Entero largo (long)'], ['texto', 'Texto (String)']], { rehacer: true })) +
          (id.tipo === 'texto' ? campo('Longitud', texto('entidades.' + i + '.id.longitud', id.longitud === undefined || id.longitud === null ? '' : id.longitud, { conv: 'num' })) : '') +
          casilla('entidades.' + i + '.id.generado', id.generado === true, 'Autonumérico (lo pone la base)', { desactivado: id.tipo === 'texto' }) +
          '</div></fieldset>' +
          '<div class="gen-tabla-envoltorio"><table><caption>Atributos</caption><thead><tr><th>Atributo</th><th>Tipo</th><th>Long.</th><th>Oblig.</th><th>Único</th><th>Columna</th><th></th></tr></thead>' +
          '<tbody>' + (filas || '<tr><td colspan="7" class="gen-ayuda">Sin atributos todavía.</td></tr>') + '</tbody></table></div>' +
          '<p>' + boton('+ Atributo', 'anadirCampo', { i: i }) + '</p>' +
          '<p class="gen-ayuda">Oblig. = NOT NULL (tipo primitivo: <code>int</code>, <code>double</code>…); si puede quedar vacío, se usa <code>Integer</code>, <code>Double</code>… La columna, si no se escribe, se llama como el atributo.</p>' +
          '<p>' + boton('Quitar esta entidad', 'quitarEntidad', { i: i }) + '</p>';
        h += desplegable('entidades.' + i, 'Entidad ' + (i + 1) + ' · <b data-nombre-entidad="' + i + '">' + nombreEntidad(e, i) + '</b>', contenido, true);
      });
      return h + '<p>' + boton('+ Entidad', 'anadirEntidad') + '</p>';
    },
    relaciones: function () {
      var n = norm();
      if (n.entidades.length < 2 && !(spec.relaciones || []).length) return '<p class="gen-ayuda">Hacen falta al menos dos entidades. Si no hay relaciones, pulsa «Hecho →».</p>';
      return relacionesHtml(n);
    },
    datos: function () {
      var n = norm(), h = '<p class="gen-ayuda">Opcional. Se insertan con <code>cargarDatosIniciales()</code> solo si la tabla está vacía. Para enlazar con otra entidad, escribe su id manual o, si es autonumérico, su número de fila en el formulario. En N:M, sepáralos por comas.</p>';
      (spec.entidades || []).forEach(function (e, i) {
        var en = n.entidades[i];
        var cols = [];
        if (!en.id.generado && en.id.nombre) cols.push({ clave: en.id.nombre, titulo: en.id.nombre + ' (id)', tipo: en.id.tipo });
        en.campos.forEach(function (c) { if (c.nombre) cols.push({ clave: c.nombre, titulo: c.nombre, tipo: c.tipo, obligatorio: c.obligatorio }); });
        GH.referenciasDatos(n, en).forEach(function (r) { cols.push({ clave: r.clave, titulo: r.clave + ' → ' + r.otra + (r.lista ? ' (ids, con comas)' : ''), tipo: 'ref' }); });
        var filas = (e.datos || []).map(function (f, j) {
          var r = 'entidades.' + i + '.datos.' + j;
          return '<tr data-ruta="' + r + '">' + (en.id.generado ? '<td class="gen-ayuda">' + (j + 1) + '</td>' : '') + cols.map(function (c) {
            var v = f[c.clave], ruta = r + '.' + c.clave;
            if (Array.isArray(v)) v = v.join(', ');
            if (c.tipo === 'booleano') return '<td>' + selector(ruta, v === true || v === 'true' ? 'true' : v === false || v === 'false' ? 'false' : String(v === undefined || v === null ? '' : v),
              [['', '—'], ['true', 'sí'], ['false', 'no']].concat(v !== undefined && v !== null && ['', true, false, 'true', 'false'].indexOf(v) < 0 ? [[String(v), String(v)]] : []), { etiqueta: c.titulo, conv: 'datobool' }) + '</td>';
            var tipoInput = c.tipo === 'fecha' ? 'date' : c.tipo === 'fechaHora' ? 'datetime-local' : 'text';
            if (tipoInput !== 'text' && v && !GH.convertir(c.tipo, v).valor) tipoInput = 'text';
            return '<td>' + texto(ruta, v === undefined || v === null ? '' : v, { etiqueta: c.titulo, tipo: tipoInput }) + '</td>';
          }).join('') + '<td>' + boton('✕', 'quitarFila', { i: i, j: j }, 'aria-label="Quitar fila"') + '</td></tr>';
        }).join('');
        var contenido = cols.length ? '<div class="gen-tabla-envoltorio"><table><thead><tr>' + (en.id.generado ? '<th>nº</th>' : '') +
          cols.map(function (c) { return '<th>' + esc(c.titulo) + (c.obligatorio ? ' *' : '') + '</th>'; }).join('') + '<th></th></tr></thead><tbody>' +
          (filas || '<tr><td colspan="' + (cols.length + 2) + '" class="gen-ayuda">Sin filas.</td></tr>') + '</tbody></table></div>' +
          '<p>' + boton('+ Fila', 'anadirFila', { i: i }) + '</p>' : '<p class="gen-ayuda">Primero define sus atributos en Entidades.</p>';
        h += desplegable('datos.' + i, nombreEntidad(e, i) + ' <span class="gen-ayuda">· ' + (e.datos || []).length + ' fila(s)</span>', contenido, true);
      });
      return h;
    },
    herramientas: function () {
      var n = norm(), h = '<p class="gen-ayuda">Cada herramienta es un método <code>private static</code> de <code>Main</code> que abre y cierra su sesión. Marca solo las que vayas a usar.</p>';
      (spec.entidades || []).forEach(function (e, i) {
        var en = n.entidades[i], lista = e.herramientas || [];
        var colecciones = GH.atributosRelacion(n, en).filter(function (a) { return a.coleccion; });
        var aUno = GH.atributosRelacion(n, en).filter(function (a) { return !a.coleccion; });
        var simples = SIMPLES.map(function (t) {
          var k = indiceTipo(lista, t), marcado = k >= 0;
          var extra = '';
          if (t === 'listar' && marcado) extra = ' ' + selector('entidades.' + i + '.herramientas.' + k + '.orden', lista[k].orden || '', opcionesCampos(en, true, 'por id'), { etiqueta: 'Ordenar por' }) +
            ' ' + casilla('entidades.' + i + '.herramientas.' + k + '.descendente', lista[k].descendente === true, 'descendente');
          return '<div class="gen-herr"><label><input type="checkbox" data-accion="simple" data-i="' + i + '" data-tipo="' + t + '"' + (marcado ? ' checked' : '') + '> ' +
            esc(GH.HERRAMIENTAS[t]) + '</label> <span class="gen-metodo">' + esc(GH.nombreHerramienta(n, en, { tipo: t }) + '()') + '</span>' + extra + '</div>';
        }).join('');
        var conParam = lista.map(function (x, k) {
          if (!x || CON_PARAMETROS.indexOf(x.tipo) < 0) return '';
          var r = 'entidades.' + i + '.herramientas.' + k, c = '';
          var campos = opcionesCampos(en, false, '(campo)');
          if (x.tipo === 'modificarCampo') c = selector(r + '.campo', x.campo || '', campos, { etiqueta: 'Campo', rehacer: true });
          if (x.tipo === 'buscarPorCampo') c = selector(r + '.campo', x.campo || '', campos, { etiqueta: 'Campo', rehacer: true }) + ' ' +
            selector(r + '.operador', x.operador || '=', [['=', '='], ['<', '<'], ['>', '>'], ['like', 'contiene (like)']], { etiqueta: 'Operador', rehacer: true }) + ' ' +
            selector(r + '.orden', x.orden || '', opcionesCampos(en, true, 'ordenar por id'), { etiqueta: 'Ordenar por' }) + ' ' + casilla(r + '.descendente', x.descendente === true, 'desc.');
          if (x.tipo === 'buscarConRelacionados') c = selector(r + '.relacion', x.relacion || '', [['', '(colección)']].concat(colecciones.map(function (a) { return [a.nombre, a.nombre + ' (' + a.otra + ')']; })), { etiqueta: 'Colección', rehacer: true });
          if (x.tipo === 'agregado') c = selector(r + '.funcion', x.funcion || 'avg', [['avg', 'media (avg)'], ['sum', 'suma (sum)'], ['max', 'máximo (max)'], ['min', 'mínimo (min)']], { etiqueta: 'Función', rehacer: true }) + ' ' +
            selector(r + '.campo', x.campo || '', campos, { etiqueta: 'Campo', rehacer: true });
          if (x.tipo === 'updateMasivo') c = 'poner ' + selector(r + '.campo', x.campo || '', campos, { etiqueta: 'Campo que cambia', rehacer: true }) + ' donde ' +
            selector(r + '.condicion', x.condicion || '', opcionesCampos(en, true, '(condición)').concat(aUno.map(function (a) { return [a.nombre, a.nombre + ' (' + a.otra + ')']; })), { etiqueta: 'Condición', rehacer: true }) + ' = valor';
          var nombre = GH.nombreHerramienta(n, en, normalizarHerr(x));
          return '<div class="gen-herr" data-ruta="' + r + '"><b>' + esc(GH.HERRAMIENTAS[x.tipo]) + '</b> ' + c +
            ' <span class="gen-metodo">' + esc(nombre ? nombre + '()' : '') + '</span> ' + boton('✕', 'quitarHerr', { i: i, k: k }, 'aria-label="Quitar herramienta"') + '</div>';
        }).join('');
        var anadir = CON_PARAMETROS.map(function (t) {
          if (t === 'buscarConRelacionados' && !colecciones.length) return '';
          return boton('+ ' + GH.HERRAMIENTAS[t], 'anadirHerr', { i: i, tipo: t });
        }).join(' ');
        var contenido = '<div data-ruta="entidades.' + i + '.herramientas">' + simples + '</div><p>' + boton('Marcar todas las básicas', 'todasBasicas', { i: i }) + '</p>' +
          conParam + '<p class="gen-acciones">' + anadir + '</p>';
        h += desplegable('herramientas.' + i, nombreEntidad(e, i) + ' <span class="gen-ayuda">· ' + lista.length + ' herramienta(s)</span>', contenido, true);
      });
      var tec = spec.teclado || [];
      h += desplegable('teclado', 'Teclado', '<div class="gen-rejilla" data-ruta="teclado">' + ['texto', 'entero', 'decimal'].map(function (t) {
        return '<label class="gen-casilla"><input type="checkbox" data-accion="teclado" data-tipo="' + t + '"' + (tec.indexOf(t) >= 0 ? ' checked' : '') + '> ' + esc(GH.TECLADO[t]) + '(mensaje)</label>';
      }).join('') + '</div>', true);
      return h;
    },
    modo: function () {
      return '<fieldset><legend>Cómo queda el main</legend>' +
        '<label><input type="radio" name="gen-modo" checked> Base: <code>main</code> limpio que llama a las herramientas; el ejercicio lo escribes tú</label><br>' +
        '<label class="gen-no"><input type="radio" name="gen-modo" disabled> Completo: <code>main</code> escrito a partir de los pasos <small>(fase 3: aún no disponible)</small></label></fieldset>';
    }
  };

  function normalizarHerr(x) { var o = {}; for (var k in x) o[k] = typeof x[k] === 'string' ? x[k].trim() : x[k]; return o; }
  function indiceTipo(lista, t) { for (var k = 0; k < lista.length; k++) if (lista[k] && lista[k].tipo === t) return k; return -1; }

  function relacionesHtml(n) {
    var h = '<p class="gen-ayuda"><b>Origen</b>: en 1—N, el lado «uno» (Departamento en Departamento 1—N Empleado); en 1—1 y N—M, el que guarda la FK o la tabla intermedia (el propietario).</p>';
    (spec.relaciones || []).forEach(function (r, k) {
      var x = n.relaciones[k], p = 'relaciones.' + k, ed = GH.entidad(n, x.destino);
      var navs = NAV[x.tipo] || NAV['1N'];
      var orden = x.ordenColumna ? 'columna' : x.orden ? 'campo' : '';
      var c = '<div class="gen-rejilla">' +
        campo('Origen', selector(p + '.origen', r.origen || '', opcionesEntidades(n, true), { rehacer: true })) +
        campo('Tipo', selector(p + '.tipo', r.tipo || '1N', [['11', TITULOS_TIPO['11']], ['1N', TITULOS_TIPO['1N']], ['NM', TITULOS_TIPO['NM']]], { rehacer: true })) +
        campo('Destino', selector(p + '.destino', r.destino || '', opcionesEntidades(n, true), { rehacer: true })) +
        campo('Navegación', selector(p + '.navegacion', x.navegacion, navs, { rehacer: true })) + '</div>' +
        '<p class="gen-ayuda">' + explicar(x) + '</p><div class="gen-rejilla">';
      if (!(x.tipo === '1N' && x.navegacion === 'muchos')) c += casilla(p + '.cascada', x.cascada, x.tipo === 'NM' ? 'Cascada (PERSIST y MERGE)' : 'Cascada (ALL)');
      if (x.tipo === '11') c += campo('Cómo se enlazan', selector(p + '.estrategia', x.estrategia, [['fk', 'Columna FK única en el origen'], ['pk', 'Misma clave primaria (apuntes 8.1/8.2)']], { rehacer: true }));
      if (x.tipo === '1N' || (x.tipo === '11' && x.estrategia === 'fk')) c += casilla(p + '.obligatoria', x.obligatoria, 'FK obligatoria (NOT NULL)');
      if (x.tipo !== '11') {
        c += campo('Colección', selector(p + '.coleccion', x.coleccion, [['List', 'List (ArrayList)'], ['Set', 'Set (HashSet)']], { rehacer: true }));
        c += campo('Orden', '<select data-accion="orden" data-k="' + k + '" aria-label="Orden">' + [['', 'sin orden'], ['campo', 'por un campo (@OrderBy)']].concat(x.tipo === '1N' ? [['columna', 'columna de posición (@OrderColumn)']] : [])
          .map(function (o) { return '<option value="' + o[0] + '"' + (o[0] === orden ? ' selected' : '') + '>' + o[1] + '</option>'; }).join('') + '</select>');
        if (orden === 'campo' && ed) c += campo('Campo', selector(p + '.orden', x.orden, opcionesCampos(ed, true))) + casilla(p + '.ordenDescendente', x.ordenDescendente, 'descendente');
        if (orden === 'columna') c += campo('Columna de posición', texto(p + '.ordenColumna', r.ordenColumna, { placeholder: 'idx' }));
      }
      c += '</div><details class="gen-avanzado" data-clave="avanzado.' + k + '"' + (abiertos['avanzado.' + k] ? ' open' : '') + '><summary>Nombres de columnas y atributos (opcional)</summary><div class="gen-rejilla">';
      if (x.tipo === 'NM') c += campo('Tabla intermedia', texto(p + '.tabla', r.tabla, { placeholder: x.tabla })) +
        campo('Columna hacia el origen', texto(p + '.columnaOrigen', r.columnaOrigen, { placeholder: x.columnaOrigen })) +
        campo('Columna hacia el destino', texto(p + '.columnaDestino', r.columnaDestino, { placeholder: x.columnaDestino }));
      else if (!(x.tipo === '11' && x.estrategia === 'pk')) c += campo('Columna FK', texto(p + '.columna', r.columna, { placeholder: x.columna }));
      c += campo('Atributo en ' + (x.origen || 'origen'), texto(p + '.atributoOrigen', r.atributoOrigen, { placeholder: x.atributoOrigen }));
      c += campo('Atributo en ' + (x.destino || 'destino'), texto(p + '.atributoDestino', r.atributoDestino, { placeholder: x.atributoDestino }));
      c += '</div></details><p>' + boton('Quitar esta relación', 'quitarRelacion', { k: k }) + '</p>';
      h += '<fieldset data-ruta="' + p + '"><legend>Relación ' + (k + 1) + '</legend>' + c + '</fieldset>';
    });
    return h + '<p>' + boton('+ Relación', 'anadirRelacion') + '</p>';
  }

  function explicar(x) {
    if (!x.origen || !x.destino) return 'Elige las dos entidades.';
    var o = x.origen, d = x.destino;
    if (x.tipo === '1N') return 'Un ' + o + ' tiene muchos ' + d + '; la FK <code>' + esc(x.columna) + '</code> va en la tabla de ' + d + '.' +
      (x.navegacion === 'bi' ? ' ' + o + ' tiene la lista <code>' + esc(x.atributoOrigen) + '</code> y ' + d + ' la referencia <code>' + esc(x.atributoDestino) + '</code> (mappedBy).' : x.navegacion === 'uno' ? ' Solo ' + o + ' tiene la lista.' : ' Solo ' + d + ' tiene la referencia.');
    if (x.tipo === '11') return x.estrategia === 'pk' ? o + ' y ' + d + ' comparten la clave primaria (<code>@PrimaryKeyJoinColumn</code>): el ' + o + ' 1 va con el ' + d + ' 1.' :
      'Cada ' + o + ' tiene como mucho un ' + d + '; la FK única <code>' + esc(x.columna) + '</code> va en la tabla de ' + o + '.';
    return 'Tabla intermedia <code>' + esc(x.tabla) + '</code>; ' + o + ' es el propietario (<code>@JoinTable</code>)' + (x.navegacion === 'bi' ? ' y ' + d + ' usa mappedBy.' : '.');
  }

  /* ---------------------------------------------------------------- pintar */

  function pintar(excepto) {
    if (!cuerpo.children.length) {
      cuerpo.innerHTML = SECCIONES.map(function (s, k) {
        return '<details class="gen-sec" data-clave="' + s.id + '"' + (abiertos[s.id] ? ' open' : '') + '><summary><span class="gen-num">' + (k + 1) + '</span>' + esc(s.titulo) +
          '<span class="gen-marca" data-marca="' + s.id + '"></span></summary><div class="gen-sec-cuerpo" data-cuerpo="' + s.id + '"></div>' +
          '<div class="gen-pie">' + boton('Hecho →', 'hecho', { clave: s.id }, 'class="gen-hecho"') + '</div></details>';
      }).join('');
    }
    SECCIONES.forEach(function (s) {
      if (s.id === excepto) return;
      var c = cuerpo.querySelector('[data-cuerpo="' + s.id + '"]');
      var foco = document.activeElement && c.contains(document.activeElement) ? document.activeElement.getAttribute('data-ruta') : null;
      c.innerHTML = PINTAR[s.id]();
      if (foco) { var f = c.querySelector('[data-ruta="' + foco + '"]'); if (f) f.focus(); }
    });
    revisar();
  }

  /** Valida y actualiza las marcas ✓ y los errores de los desplegables ya comprobados. */
  function revisar() {
    validacion = GH.validar(spec);
    raiz.querySelectorAll('[data-marca]').forEach(function (m) {
      var clave = m.getAttribute('data-marca'), n = erroresDe(clave).length;
      m.className = 'gen-marca' + (comprobado[clave] ? (n ? ' mal' : ' ok') : '');
      m.textContent = comprobado[clave] ? (n ? '✗ ' + n : '✓') : '';
      m.setAttribute('aria-label', comprobado[clave] ? (n ? n + ' error(es)' : 'correcto') : '');
    });
    raiz.querySelectorAll('.gen-error').forEach(function (x) { x.remove(); });
    raiz.querySelectorAll('[aria-invalid]').forEach(function (x) { x.removeAttribute('aria-invalid'); });
    var avisosPuestos = {};
    validacion.errores.concat(validacion.avisos.map(function (a) { return { ruta: a.ruta, mensaje: a.mensaje, aviso: true }; })).forEach(function (e) {
      var l = lugar(e.ruta);
      if (!comprobado[l.clave] && !comprobado[l.sec]) return;
      var el = buscarControl(e.ruta);
      if (!el) return;
      var msg = document.createElement('span');
      msg.className = e.aviso ? 'gen-error gen-aviso' : 'gen-error';
      msg.textContent = (e.aviso ? 'Aviso: ' : '') + e.mensaje;
      if (e.aviso) { if (avisosPuestos[e.ruta + e.mensaje]) return; avisosPuestos[e.ruta + e.mensaje] = 1; }
      if (/^(INPUT|SELECT)$/.test(el.tagName)) {
        if (!e.aviso) el.setAttribute('aria-invalid', 'true');
        var cont = el.closest('label') && el.closest('label').parentNode !== null && el.closest('.gen-rejilla') ? el.closest('label') : el;
        cont.insertAdjacentElement('afterend', msg);
      } else if (el.tagName === 'TR') {
        el.lastElementChild.appendChild(msg);
      } else if (el.tagName === 'FIELDSET' || el.tagName === 'DIV') {
        el.appendChild(msg);
      } else el.appendChild(msg);
    });
    if (generado) marcarDesfasado();
  }
  function buscarControl(ruta) {
    var r = ruta;
    while (r) {
      var el = /^[\w.$-]+$/.test(r) && raiz.querySelector('[data-ruta="' + r + '"]');
      if (el) return el;
      r = r.indexOf('.') < 0 ? '' : r.slice(0, r.lastIndexOf('.'));
    }
    var l = lugar(ruta);
    return raiz.querySelector('[data-cuerpo="' + l.sec + '"]');
  }

  /* ---------------------------------------------------------------- cambios */

  /** Antes/después de un cambio: renombra lo que depende de nombres (datos, herramientas, relaciones). */
  function instantanea() {
    var n = norm();
    return {
      clases: n.entidades.map(function (e) { return e.clase; }),
      campos: n.entidades.map(function (e) { return [e.id.nombre].concat(e.campos.map(function (c) { return c.nombre; })); }),
      refs: n.entidades.map(function (e) { var o = {}; GH.referenciasDatos(n, e).forEach(function (r) { o[n.relaciones.indexOf(r.rel)] = r.clave; }); return o; }),
      attrs: n.entidades.map(function (e) { var o = {}; GH.atributosRelacion(n, e).forEach(function (a) { o[a.i + a.lado] = a.nombre; }); return o; })
    };
  }
  function sincronizar(a) {
    var d = instantanea();
    if (a.clases.length !== d.clases.length) return;
    // Primero las relaciones (van por nombre de clase); después se recalculan los nombres por defecto.
    (spec.relaciones || []).forEach(function (r) {
      a.clases.forEach(function (c, i) { if (c && c !== d.clases[i]) { if (r.origen === c) r.origen = d.clases[i]; if (r.destino === c) r.destino = d.clases[i]; } });
    });
    d = instantanea();
    (spec.entidades || []).forEach(function (e, i) {
      var renombrar = function (viejo, nuevo) {
        if (!viejo || viejo === nuevo) return;
        (e.datos || []).forEach(function (f) { if (f && Object.prototype.hasOwnProperty.call(f, viejo) && nuevo && !Object.prototype.hasOwnProperty.call(f, nuevo)) { f[nuevo] = f[viejo]; delete f[viejo]; } });
      };
      if (a.campos[i] && d.campos[i] && a.campos[i].length === d.campos[i].length) a.campos[i].forEach(function (v, j) {
        var nu = d.campos[i][j];
        if (!v || v === nu) return;
        renombrar(v, nu);
        (e.herramientas || []).forEach(function (h) { ['campo', 'orden', 'condicion'].forEach(function (k) { if (h && h[k] === v) h[k] = nu; }); });
        (spec.relaciones || []).forEach(function (r) { if (r.destino === d.clases[i] && r.orden === v) r.orden = nu; });
      });
      for (var k in a.refs[i]) if (d.refs[i] && d.refs[i][k] !== undefined) renombrar(a.refs[i][k], d.refs[i][k]);
      for (var x in a.attrs[i]) if (d.attrs[i] && d.attrs[i][x] !== undefined && a.attrs[i][x] !== d.attrs[i][x])
        (e.herramientas || []).forEach(function (h) { ['relacion', 'condicion'].forEach(function (k) { if (h && h[k] === a.attrs[i][x]) h[k] = d.attrs[i][x]; }); });
    });
  }

  function cambio(el) {
    var ruta = el.getAttribute('data-ruta');
    if (!ruta) return;
    var conv = el.getAttribute('data-conv'), v;
    if (conv === 'bool') v = el.checked;
    else if (conv === 'num') v = el.value.trim() === '' ? '' : /^\d+$/.test(el.value.trim()) ? Number(el.value.trim()) : el.value;
    else if (conv === 'datobool') v = el.value === 'true' ? true : el.value === 'false' ? false : el.value;
    else v = el.value;
    var antes = instantanea();
    fijar(spec, ruta, v);
    if (/^entidades\.\d+\.id\.tipo$/.test(ruta) && v === 'texto') obtener(spec, ruta.replace(/\.tipo$/, '')).generado = false;
    if (/^relaciones\.\d+\.tipo$/.test(ruta)) { var r = obtener(spec, ruta.replace(/\.tipo$/, '')); r.navegacion = 'bi'; delete r.ordenColumna; delete r.cascada; }
    if (/^entidades\.\d+\.campos\.\d+\.tipo$/.test(ruta) && v !== 'texto') obtener(spec, ruta.replace(/\.tipo$/, '')).longitud = '';
    sincronizar(antes);
    var nombre = /^entidades\.(\d+)\.clase$/.exec(ruta);
    if (nombre) raiz.querySelectorAll('[data-nombre-entidad="' + nombre[1] + '"]').forEach(function (b) { b.innerHTML = nombreEntidad(spec.entidades[nombre[1]]); });
    guardarLocal();
    return el.hasAttribute('data-rehacer');
  }

  function seccionDe(el) { var c = el.closest('[data-cuerpo]'); return c ? c.getAttribute('data-cuerpo') : null; }

  raiz.addEventListener('input', function (ev) {
    var el = ev.target;
    if (el.classList.contains('gen-sql')) { sqlTexto = el.value; if (origen !== 'db') dbAportado = ''; return; }
    if (el === archivoJson || !el.hasAttribute('data-ruta') || el.type === 'checkbox' || el.tagName === 'SELECT') return;
    cambio(el);
    clearTimeout(temporizador);
    temporizador = setTimeout(function () { pintar(seccionDe(el)); }, 250);
  });
  raiz.addEventListener('change', function (ev) {
    var el = ev.target;
    if (el === archivoJson) { leerArchivo(el); return; }
    if (el.getAttribute('data-accion') === 'origen') { origen = el.value; pintar(); return; }
    if (el.classList.contains('gen-archivo-sql') || el.classList.contains('gen-archivo-db')) { leerOrigen(el); return; }
    if (el.getAttribute('data-accion') === 'orden') { cambiarOrden(Number(el.getAttribute('data-k')), el.value); return; }
    if (el.getAttribute('data-accion') === 'simple') { alternarSimple(Number(el.getAttribute('data-i')), el.getAttribute('data-tipo'), el.checked); return; }
    if (el.getAttribute('data-accion') === 'teclado') { alternarTeclado(el.getAttribute('data-tipo'), el.checked); return; }
    if (!el.hasAttribute('data-ruta')) return;
    var rehacer = cambio(el);
    clearTimeout(temporizador);
    pintar(rehacer || el.type === 'checkbox' || el.tagName === 'SELECT' ? null : seccionDe(el));
  });
  raiz.addEventListener('toggle', function (ev) {
    var d = ev.target;
    if (d.tagName === 'DETAILS' && d.hasAttribute('data-clave')) abiertos[d.getAttribute('data-clave')] = d.open;
  }, true);

  function cambiarOrden(k, modo) {
    var r = spec.relaciones[k], n = norm(), ed = GH.entidad(n, n.relaciones[k].destino);
    delete r.orden; delete r.ordenColumna; delete r.ordenDescendente;
    if (modo === 'campo') r.orden = ed && ed.campos.length ? ed.campos[0].nombre : ed ? ed.id.nombre : '';
    if (modo === 'columna') { r.ordenColumna = 'idx'; r.coleccion = 'List'; }
    guardarLocal(); pintar();
  }
  function alternarSimple(i, tipo, marcado) {
    var lista = spec.entidades[i].herramientas = spec.entidades[i].herramientas || [];
    var k = indiceTipo(lista, tipo);
    if (marcado && k < 0) {
      var pos = 0;   // en el orden de SIMPLES, antes de las de parámetros
      while (pos < lista.length && lista[pos] && SIMPLES.indexOf(lista[pos].tipo) >= 0 && SIMPLES.indexOf(lista[pos].tipo) < SIMPLES.indexOf(tipo)) pos++;
      lista.splice(pos, 0, { tipo: tipo });
    }
    if (!marcado && k >= 0) lista.splice(k, 1);
    guardarLocal(); pintar();
  }
  function alternarTeclado(tipo, marcado) {
    var t = spec.teclado = (spec.teclado || []).filter(function (x) { return x !== tipo; });
    if (marcado) t.push(tipo);
    spec.teclado = ['texto', 'entero', 'decimal'].filter(function (x) { return t.indexOf(x) >= 0; });
    guardarLocal(); pintar();
  }

  /* ---------------------------------------------------------------- acciones */

  var ACCIONES = {
    hecho: function (b) { hecho(b.getAttribute('data-clave')); },
    anadirEntidad: function () {
      spec.entidades.push(entidadVacia());
      var i = spec.entidades.length - 1;
      abiertos['entidades.' + i] = true;
      pintar(); enfocar('entidades.' + i + '.clase');
    },
    quitarEntidad: function (b) {
      var i = Number(b.getAttribute('data-i')), clase = norm().entidades[i].clase;
      spec.entidades.splice(i, 1);
      spec.relaciones = (spec.relaciones || []).filter(function (r) { return !clase || (r.origen !== clase && r.destino !== clase); });
      reindexar('entidades.', i); reindexar('datos.', i); reindexar('herramientas.', i);
      if (!spec.entidades.length) spec.entidades.push(entidadVacia());
      pintar();
    },
    anadirCampo: function (b) {
      var i = Number(b.getAttribute('data-i')), e = spec.entidades[i];
      (e.campos = e.campos || []).push({ nombre: '', tipo: 'texto' });
      pintar(); enfocar('entidades.' + i + '.campos.' + (e.campos.length - 1) + '.nombre');
    },
    quitarCampo: function (b) {
      var i = Number(b.getAttribute('data-i')), j = Number(b.getAttribute('data-j')), e = spec.entidades[i];
      var nombre = norm().entidades[i].campos[j].nombre;
      e.campos.splice(j, 1);
      (e.datos || []).forEach(function (f) { if (f) delete f[nombre]; });
      pintar();
    },
    subirCampo: function (b) {
      var i = Number(b.getAttribute('data-i')), j = Number(b.getAttribute('data-j')), c = spec.entidades[i].campos;
      if (j > 0) { var x = c[j]; c[j] = c[j - 1]; c[j - 1] = x; }
      pintar();
    },
    anadirRelacion: function () {
      var n = norm();
      (spec.relaciones = spec.relaciones || []).push({ tipo: '1N', origen: n.entidades[0] ? n.entidades[0].clase : '', destino: n.entidades[1] ? n.entidades[1].clase : '', navegacion: 'bi' });
      pintar();
    },
    quitarRelacion: function (b) { spec.relaciones.splice(Number(b.getAttribute('data-k')), 1); pintar(); },
    anadirFila: function (b) {
      var i = Number(b.getAttribute('data-i')), e = spec.entidades[i];
      (e.datos = e.datos || []).push({});
      pintar();
      var fila = raiz.querySelector('[data-ruta="entidades.' + i + '.datos.' + (e.datos.length - 1) + '"] input, [data-ruta="entidades.' + i + '.datos.' + (e.datos.length - 1) + '"] select');
      if (fila) fila.focus();
    },
    quitarFila: function (b) { spec.entidades[Number(b.getAttribute('data-i'))].datos.splice(Number(b.getAttribute('data-j')), 1); pintar(); },
    anadirHerr: function (b) {
      var i = Number(b.getAttribute('data-i')), t = b.getAttribute('data-tipo');
      var x = { tipo: t };
      if (t === 'buscarPorCampo') x.operador = '=';
      if (t === 'agregado') x.funcion = 'avg';
      (spec.entidades[i].herramientas = spec.entidades[i].herramientas || []).push(x);
      pintar();
    },
    quitarHerr: function (b) { spec.entidades[Number(b.getAttribute('data-i'))].herramientas.splice(Number(b.getAttribute('data-k')), 1); pintar(); },
    todasBasicas: function (b) {
      var i = Number(b.getAttribute('data-i'));
      SIMPLES.forEach(function (t) { if (indiceTipo(spec.entidades[i].herramientas || [], t) < 0) alternarSimple(i, t, true); });
      pintar();
    },
    guardar: function () {
      descargar('especificacion-hibernate.json', JSON.stringify(spec, null, 2) + '\n', 'application/json');
    },
    abrirCarga: function () { archivoJson.value = ''; archivoJson.click(); },
    abrirSql: function () { var x = raiz.querySelector('.gen-archivo-sql'); x.value = ''; x.click(); },
    importar: importar,
    vaciar: function (b) {
      if (!confirmarDoble(b, '¿Seguro? Pulsa otra vez')) return;
      spec = vacia(); comprobado = {}; abiertos = { origen: true, 'entidades.0': true }; generado = null; avisosImportacion = [];
      resultado.innerHTML = ''; faltas.innerHTML = '';
      guardarLocal(); pintar(); decir('Formulario vacío.');
    },
    generar: generar,
    copiar: function (b) { copiar(generado.archivos[Number(b.getAttribute('data-n'))].contenido, b); },
    descargar: function (b) { var a = generado.archivos[Number(b.getAttribute('data-n'))]; descargar(a.nombre, a.contenido, 'text/plain'); },
    ir: function (b) { abrir(b.getAttribute('data-clave'), true); }
  };

  raiz.addEventListener('click', function (ev) {
    var b = ev.target.closest('button[data-accion]');
    if (!b || !raiz.contains(b)) return;
    var f = ACCIONES[b.getAttribute('data-accion')];
    if (f) { ev.preventDefault(); f(b); guardarLocal(); }
  });

  function confirmarDoble(b, texto) {
    if (b.getAttribute('data-confirmar') === '1') { b.removeAttribute('data-confirmar'); b.textContent = b.getAttribute('data-texto'); return true; }
    b.setAttribute('data-texto', b.textContent); b.setAttribute('data-confirmar', '1'); b.textContent = texto;
    setTimeout(function () { if (b.getAttribute('data-confirmar') === '1') { b.removeAttribute('data-confirmar'); b.textContent = b.getAttribute('data-texto'); } }, 4000);
    return false;
  }
  /** Tras quitar la entidad «quitado», desplaza las claves de abiertos/comprobado (entidades.3 → entidades.2). */
  function reindexar(prefijo, quitado) {
    [abiertos, comprobado].forEach(function (mapa) {
      var claves = Object.keys(mapa).filter(function (k) { return k.indexOf(prefijo) === 0 && /^\d+$/.test(k.slice(prefijo.length)); });
      var valores = claves.map(function (k) { return mapa[k]; });
      claves.forEach(function (k) { delete mapa[k]; });
      claves.forEach(function (k, x) {
        var i = Number(k.slice(prefijo.length));
        if (i < quitado) mapa[k] = valores[x]; else if (i > quitado) mapa[prefijo + (i - 1)] = valores[x];
      });
    });
  }
  function enfocar(ruta) { var el = raiz.querySelector('[data-ruta="' + ruta + '"]'); if (el) el.focus(); }
  function detalles(clave) { return raiz.querySelector('details[data-clave="' + clave + '"]'); }
  function abrir(clave, enfocarResumen) {
    var d = detalles(clave);
    if (!d) return;
    var p = d.parentElement && d.parentElement.closest('details[data-clave]');
    if (p) { p.open = true; abiertos[p.getAttribute('data-clave')] = true; }
    d.open = true; abiertos[clave] = true;
    if (enfocarResumen) { var s = d.querySelector('summary'); s.focus(); if (s.scrollIntoView) s.scrollIntoView({ block: 'nearest' }); }
  }

  /** «Hecho →»: comprueba el desplegable; si está bien, lo cierra con ✓ y abre el siguiente. */
  function hecho(clave) {
    comprobado[clave] = true;
    var esSeccion = SECCIONES.some(function (s) { return s.id === clave; });
    if (esSeccion) raiz.querySelectorAll('[data-cuerpo="' + clave + '"] details[data-clave]').forEach(function (d) { comprobado[d.getAttribute('data-clave')] = true; });
    revisar();
    var errs = erroresDe(clave);
    if (errs.length) {
      var el = buscarControl(errs[0].ruta);
      var d = el && el.closest('details[data-clave]');
      while (d) { d.open = true; abiertos[d.getAttribute('data-clave')] = true; d = d.parentElement.closest('details[data-clave]'); }
      if (el && el.focus) el.focus();
      decir(errs.length + ' error(es) en este apartado.');
      return;
    }
    var det = detalles(clave);
    det.open = false; abiertos[clave] = false;
    var sig = siguiente(clave);
    if (sig === 'generar') { raiz.querySelector('.gen-generar').focus(); decir('Todo listo: pulsa Generar.'); return; }
    if (sig.boton) { var hb = raiz.querySelector('details[data-clave="' + sig.boton + '"] > .gen-pie .gen-hecho'); if (hb) hb.focus(); decir('Hecho. Revisa y pulsa «Hecho →» del apartado.'); return; }
    abrir(sig, true);
    decir('Hecho.');
  }
  function siguiente(clave) {
    var m = /^(entidades|datos|herramientas)\.(\d+)$/.exec(clave);
    if (m) {
      var i = Number(m[2]) + 1;
      if (i < spec.entidades.length) return m[1] + '.' + i;
      if (m[1] === 'herramientas') return 'teclado';
      return { boton: m[1] };
    }
    if (clave === 'teclado') return { boton: 'herramientas' };
    var k = SECCIONES.map(function (s) { return s.id; }).indexOf(clave);
    return k + 1 < SECCIONES.length ? SECCIONES[k + 1].id : 'generar';
  }

  function generar() {
    SECCIONES.forEach(function (s) { comprobado[s.id] = true; });
    raiz.querySelectorAll('details[data-clave]').forEach(function (d) { comprobado[d.getAttribute('data-clave')] = true; });
    revisar();
    var r = GH.generar(spec);
    if (r.errores.length) {
      generado = null;
      resultado.innerHTML = '';
      var por = {};
      r.errores.forEach(function (e) { var l = lugar(e.ruta); (por[l.sec] = por[l.sec] || []).push(e); });
      faltas.innerHTML = '<p>No se ha generado nada: corrige antes estos apartados.</p><ul>' + SECCIONES.filter(function (s) { return por[s.id]; }).map(function (s) {
        return '<li>' + boton(s.titulo, 'ir', { clave: s.id }) + ' ' + por[s.id].length + ' error(es): ' + esc(por[s.id][0].mensaje) + '</li>';
      }).join('') + '</ul>';
      decir('Hay errores: no se ha generado nada.');
      return;
    }
    faltas.innerHTML = '';
    generado = { archivos: r.archivos, json: JSON.stringify(spec) };
    resultado.innerHTML = '<h3>Resultado</h3><p class="gen-ayuda">Coloca cada archivo en la ruta indicada del proyecto y completa el cuerpo de <code>main</code> con las llamadas que pide el enunciado. <span class="gen-desfasado" hidden>Has cambiado el formulario: vuelve a pulsar Generar.</span></p>' +
      (r.avisos.length ? r.avisos.map(function (a) { return '<p class="gen-aviso">Aviso: ' + esc(a.mensaje) + '</p>'; }).join('') : '') +
      r.archivos.map(function (a, n) {
        return '<details class="gen-archivo"' + (n === 0 ? ' open' : '') + '><summary><code>' + esc(a.ruta) + '</code></summary><div class="gen-acciones">' +
          boton('Copiar', 'copiar', { n: n }) + boton('Descargar', 'descargar', { n: n }) + '</div><pre class="gen-codigo"><code>' + esc(a.contenido) + '</code></pre></details>';
      }).join('');
    decir('Generados ' + r.archivos.length + ' archivos.');
    var t = resultado.querySelector('h3'); if (t && t.scrollIntoView) t.scrollIntoView({ block: 'start' });
  }
  function marcarDesfasado() {
    var aviso = resultado.querySelector('.gen-desfasado');
    if (aviso) aviso.hidden = generado.json === JSON.stringify(spec);
  }

  function copiar(texto, b) {
    var ok = function () { decir('Copiado: ' + b.closest('details').querySelector('summary').textContent); };
    var reserva = function () {
      var t = document.createElement('textarea');
      t.value = texto; t.setAttribute('readonly', ''); t.style.position = 'fixed'; t.style.opacity = '0';
      document.body.appendChild(t); t.select();
      var hecho = false; try { hecho = document.execCommand && document.execCommand('copy'); } catch (e) { hecho = false; }
      t.remove();
      if (hecho) ok(); else decir('No se ha podido copiar: selecciona el código y cópialo a mano.');
    };
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(texto).then(ok, reserva);
    else reserva();
  }
  function descargar(nombre, contenido, tipo) {
    if (typeof URL === 'undefined' || !URL.createObjectURL) { decir('Este navegador no permite descargar: usa Copiar.'); return; }
    var url = URL.createObjectURL(new Blob([contenido], { type: tipo + ';charset=utf-8' }));
    var a = document.createElement('a');
    a.href = url; a.download = nombre; a.hidden = true;
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
    decir('Descargado ' + nombre + '.');
  }
  function leerArchivo(input) {
    var f = input.files && input.files[0];
    if (!f) return;
    var lector = new FileReader();
    lector.onload = function () { cargarTexto(String(lector.result), f.name); };
    lector.onerror = function () { decir('No se ha podido leer ' + f.name + '.'); };
    lector.readAsText(f, 'utf-8');
  }
  /** Carga una especificación JSON (texto). Devuelve true si se ha cargado. */
  function cargarTexto(t, nombre) {
    var s;
    try { s = JSON.parse(t); } catch (e) { decir('«' + (nombre || 'el archivo') + '» no es JSON válido: ' + e.message); return false; }
    if (!s || typeof s !== 'object' || Array.isArray(s)) { decir('El JSON debe ser un objeto con la especificación.'); return false; }
    if (s.version !== GH.VERSION) { decir('Versión de formato ' + JSON.stringify(s.version) + ' no soportada (se espera ' + GH.VERSION + ').'); return false; }
    if (!Array.isArray(s.entidades)) s.entidades = [];
    try { prepararBorrador(s); } catch (e) { decir('No se ha cargado el JSON: ' + e.message); return false; }
    spec = s; comprobado = {}; abiertos = { origen: true }; generado = null; resultado.innerHTML = ''; faltas.innerHTML = ''; avisosImportacion = [];
    guardarLocal(); pintar();
    decir('Cargado ' + (nombre || 'el JSON') + ': ' + s.entidades.length + ' entidad(es).');
    return true;
  }

  /** Lee un .sql (texto) o un .db (su esquema) y lo deja en el cuadro de SQL; aún no toca el formulario. */
  function leerOrigen(input) {
    var f = input.files && input.files[0], db = input.classList.contains('gen-archivo-db');
    if (!f) return;
    var leer = function (codificacion) {
      var lector = new FileReader();
      lector.onload = function () {
        var bytes = db && new Uint8Array(lector.result);
        // Un .sql guardado en Windows (ANSI) no es UTF-8: se vuelve a leer como Windows-1252.
        if (!db && codificacion === 'utf-8' && String(lector.result).indexOf('\uFFFD') >= 0) { leer('windows-1252'); return; }
        try { sqlTexto = db ? GH.leerSqlite(bytes) : String(lector.result); } catch (e) { decir('No se ha leído ' + f.name + ': ' + e.message); return; }
        dbAportado = db ? f.name : ''; dbWal = db && bytes[18] === 2; avisosImportacion = [];
        pintar();
        decir('Leído ' + f.name + ': revisa el SQL y pulsa «Importar al formulario».');
      };
      lector.onerror = function () { decir('No se ha podido leer ' + f.name + '.'); };
      if (db) lector.readAsArrayBuffer(f); else lector.readAsText(f, codificacion);
    };
    leer('utf-8');
  }
  /** Importa el SQL del cuadro. Si falla, el formulario no cambia; si hay borrador, pide una segunda pulsación. */
  function importar(b) {
    var r = GH.importarSql(sqlTexto);
    if (r.error) { decir('No se ha importado nada: ' + r.error); return; }
    var hayBorrador = JSON.stringify(spec) !== JSON.stringify(vacia());
    if (hayBorrador && !confirmarDoble(b, '¿Seguro? Sustituye el formulario: pulsa otra vez')) return;
    var s = r.spec, avisos = r.avisos.slice();
    if (origen === 'db' && dbAportado) {
      var nombre = dbAportado.replace(/[^A-Za-z0-9_.-]/g, '_');
      s.base = { archivo: 'datos/' + nombre, esquema: 'update' };   // la base aportada nunca se recrea (create)
      avisos.unshift('Copia ' + dbAportado + ' en el proyecto como datos/' + nombre + '. Sus tablas ya existen: se usa update (añade lo que falte, no borra); validate solo comprueba.');
      if (dbWal) avisos.unshift('La base está en modo WAL: si otro programa la tenía abierta, puede faltar lo último que se guardó. Ciérralo y vuelve a cargarla.');
    }
    if (!cargarTexto(JSON.stringify(s), 'el SQL')) return;
    avisosImportacion = avisos;
    pintar(); abrir('entidades');
    decir('Importadas ' + s.entidades.length + ' entidad(es) y ' + s.relaciones.length + ' relación(es)' + (avisos.length ? ', con ' + avisos.length + ' aviso(s)' : '') + ': revisa el formulario.');
  }

  if (spec.entidades.length === 1 && !spec.entidades[0].clase) abiertos['entidades.0'] = true;
  pintar();

  // Para las pruebas (y por si se quiere usar desde la consola).
  GH.interfaz = { especificacion: function () { return spec; }, cargarTexto: cargarTexto, generar: generar };
})(this.GeneradorHibernate);
