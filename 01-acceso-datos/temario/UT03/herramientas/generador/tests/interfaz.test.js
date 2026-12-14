// Pruebas del formulario dentro de chuleta-ad-personal.html, con jsdom (sin navegador).
// Requiere haber ejecutado build.py antes. node --test "generador/tests/*.test.js"
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { pathToFileURL } = require('node:url');
const { JSDOM, VirtualConsole } = require('jsdom');
const G = require('../generar.js');

const HTML = path.join(__dirname, '..', '..', '..', 'chuleta-ad-personal.html');
const ejemplo = n => fs.readFileSync(path.join(__dirname, '..', 'ejemplos', n + '.json'), 'utf8');

function abrir(url) {
  const errores = [];
  const vc = new VirtualConsole();
  vc.on('jsdomError', e => errores.push(String(e.message || e)));
  vc.on('error', e => errores.push(String(e)));
  const dom = new JSDOM(fs.readFileSync(HTML, 'utf8'), {
    runScripts: 'dangerously', pretendToBeVisual: true, virtualConsole: vc, url: url || pathToFileURL(HTML).href,
    beforeParse(w) {
      w.matchMedia = q => ({ matches: false, media: q, addEventListener() {}, removeEventListener() {}, addListener() {}, removeListener() {} });
      w.scrollTo = () => {};
      w.Element.prototype.scrollIntoView = () => {};
      w.addEventListener('error', e => errores.push(e.message));
      // Descargas y portapapeles: se capturan en vez de ejecutarse.
      w.__descargas = [];
      w.URL.createObjectURL = blob => { w.__ultimoBlob = blob; return 'blob:prueba'; };
      w.URL.revokeObjectURL = () => {};
      w.HTMLAnchorElement.prototype.click = function () { w.__descargas.push({ nombre: this.download, blob: w.__ultimoBlob }); };
      w.__copiado = null;
      Object.defineProperty(w.navigator, 'clipboard', { value: { writeText: t => { w.__copiado = t; return Promise.resolve(); } } });
    }
  });
  const w = dom.window, d = w.document, raiz = d.getElementById('generador');
  const $ = s => raiz.querySelector(s), $$ = s => [...raiz.querySelectorAll(s)];
  const ruta = r => { const el = $(`[data-ruta="${r}"]`); assert.ok(el, 'no existe el control ' + r); return el; };
  const escribir = (r, v) => { const el = ruta(r); el.value = v; el.dispatchEvent(new w.Event('input', { bubbles: true })); el.dispatchEvent(new w.Event('change', { bubbles: true })); };
  const marcar = (el, v) => { el.checked = v; el.dispatchEvent(new w.Event('change', { bubbles: true })); };
  const pulsar = el => { assert.ok(el, 'botón inexistente'); el.click(); };
  const boton = (accion, datos = {}) => $(`button[data-accion="${accion}"]` + Object.entries(datos).map(([k, v]) => `[data-${k}="${v}"]`).join(''));
  const hecho = clave => pulsar($(`details[data-clave="${clave}"] > .gen-pie .gen-hecho`));
  const det = clave => $(`details[data-clave="${clave}"]`);
  const marca = clave => $(`[data-marca="${clave}"]`).textContent;
  const GH = w.GeneradorHibernate;
  return { dom, w, d, raiz, $, $$, ruta, escribir, marcar, pulsar, boton, hecho, det, marca, GH, errores };
}
const esperar = ms => new Promise(r => setTimeout(r, ms));
// Los objetos de jsdom son de otro «realm»: se comparan pasando por JSON.
const plano = x => JSON.parse(JSON.stringify(x));

test('carga sin errores, fuera de <article>, del índice y del buscador', () => {
  const p = abrir();
  assert.deepEqual(p.errores, []);
  assert.ok(p.raiz, 'no está el generador');
  assert.equal(p.raiz.closest('article'), null);
  assert.ok(p.d.querySelector('article').compareDocumentPosition(p.raiz) & p.w.Node.DOCUMENT_POSITION_FOLLOWING, 'debe ir después del artículo');
  assert.equal(p.raiz.querySelector('details.gen-raiz').open, false, 'plegado al principio');
  // índice: ningún enlace del panel apunta al generador
  assert.ok(![...p.d.querySelectorAll('#indice-nav a')].some(a => /generador|gen-/.test(a.getAttribute('href') || '')));
  // buscador: palabras que solo están en el generador no dan resultados
  for (const q of ['hbm2ddl.auto autonumérico confirmo', 'Empezar de cero', 'Generador de entregables']) {
    const r = p.w.searchSections(q, false);
    assert.ok(!r.hits.some(h => p.raiz.contains(h.n.el)), q);
  }
  p.w.close();
});

test('siete secciones desplegables, en orden; Origen abierta', () => {
  const p = abrir();
  const secs = p.$$('.gen-secciones > details.gen-sec').map(x => x.getAttribute('data-clave'));
  assert.deepEqual(secs, ['origen', 'base', 'entidades', 'relaciones', 'datos', 'herramientas', 'modo']);
  assert.equal(p.det('origen').open, true);
  assert.equal(p.det('base').open, false);
  // SQL y .db ya se pueden elegir; el modo completo sigue desactivado y explicado
  assert.deepEqual(p.$$('[data-cuerpo="origen"] input[name="gen-origen"]').map(x => x.disabled), [false, false, false]);
  assert.ok(p.$('[data-cuerpo="modo"]').textContent.includes('fase 3'));
  p.w.close();
});

test('«Hecho →» cierra con ✓ y abre el siguiente; con errores, se queda abierto y los muestra junto al campo', () => {
  const p = abrir();
  p.hecho('origen');
  assert.equal(p.det('origen').open, false);
  assert.equal(p.marca('origen'), '✓');
  assert.equal(p.det('base').open, true);
  p.escribir('base.archivo', 'datos/mi base.db');
  p.hecho('base');
  assert.equal(p.det('base').open, true);
  assert.equal(p.marca('base'), '✗ 1');
  const campo = p.ruta('base.archivo');
  assert.equal(campo.getAttribute('aria-invalid'), 'true');
  const err = campo.closest('label').nextElementSibling;
  assert.ok(err && err.classList.contains('gen-error') && err.textContent.includes('sin espacios'), 'error junto al campo');
  // al corregir, el error desaparece solo (ya estaba comprobado) y Hecho avanza
  p.escribir('base.archivo', 'datos/mibase.db');
  assert.equal(p.marca('base'), '✓');
  assert.equal(p.$$('.gen-error').length, 0);
  p.hecho('base');
  assert.equal(p.det('entidades').open, true);
  // create sin confirmar: error; aparece la casilla de confirmación
  p.escribir('base.esquema', 'create');
  p.hecho('base');
  assert.ok(p.marca('base').startsWith('✗'));
  p.marcar(p.ruta('base.confirmarCreate'), true);
  assert.equal(p.marca('base'), '✓');
  p.w.close();
});

test('construir una especificación entera desde el formulario y generar', async () => {
  const p = abrir();
  const { escribir, ruta, pulsar, boton, hecho, marcar, $, $$ } = p;
  hecho('origen'); hecho('base');
  // Entidad 1: Departamento (id autonumérico) con nombre obligatorio y único
  assert.equal(p.det('entidades.0').open, true);
  escribir('entidades.0.clase', 'Departamento');
  escribir('entidades.0.id.columna', 'IdDepartamento');
  marcar(ruta('entidades.0.id.generado'), true);
  pulsar(boton('anadirCampo', { i: 0 }));
  assert.equal(p.d.activeElement.getAttribute('data-ruta'), 'entidades.0.campos.0.nombre', 'foco en el nuevo atributo');
  escribir('entidades.0.campos.0.nombre', 'nombre');
  escribir('entidades.0.campos.0.longitud', '60');
  marcar(ruta('entidades.0.campos.0.obligatorio'), true);
  marcar(ruta('entidades.0.campos.0.unico'), true);
  assert.equal($('[data-nombre-entidad="0"]').textContent, 'Departamento', 'el título del desplegable sigue al nombre');
  hecho('entidades.0');
  assert.equal(p.marca('entidades.0'), '✓');
  assert.equal(p.det('entidades.0').open, false);
  // Entidad 2: Empleado, con un error primero (nombre de atributo reservado)
  pulsar(boton('anadirEntidad'));
  assert.equal(p.det('entidades.1').open, true);
  escribir('entidades.1.clase', 'Empleado');
  pulsar(boton('anadirCampo', { i: 1 }));
  escribir('entidades.1.campos.0.nombre', 'class');
  hecho('entidades.1');
  assert.ok(p.marca('entidades.1').startsWith('✗'));
  assert.ok(ruta('entidades.1.campos.0.nombre').parentElement.querySelector('.gen-error').textContent.includes('reservada'));
  escribir('entidades.1.campos.0.nombre', 'salario');
  escribir('entidades.1.campos.0.tipo', 'decimal');
  assert.equal(ruta('entidades.1.campos.0.longitud').disabled, true, 'la longitud solo para texto');
  marcar(ruta('entidades.1.campos.0.obligatorio'), true);
  hecho('entidades.1');
  assert.equal(p.marca('entidades.1'), '✓');
  hecho('entidades');
  assert.equal(p.marca('entidades'), '✓');
  assert.equal(p.det('relaciones').open, true);
  // Relación 1:N Departamento → Empleado (sale con las dos primeras entidades)
  pulsar(boton('anadirRelacion'));
  assert.equal(ruta('relaciones.0.origen').value, 'Departamento');
  assert.equal(ruta('relaciones.0.destino').value, 'Empleado');
  assert.ok($('[data-cuerpo="relaciones"]').textContent.includes('IdDepartamento'), 'explica dónde va la FK');
  marcar(ruta('relaciones.0.obligatoria'), true);
  const orden = $('select[data-accion="orden"]');
  orden.value = 'campo'; orden.dispatchEvent(new p.w.Event('change', { bubbles: true }));
  assert.equal(ruta('relaciones.0.orden').value, 'salario');
  hecho('relaciones');
  assert.equal(p.marca('relaciones'), '✓');
  // Datos: una fila en cada una; la referencia es la columna FK
  assert.equal(p.det('datos').open, true);
  p.det('datos.0').open = true;
  pulsar(boton('anadirFila', { i: 0 }));
  escribir('entidades.0.datos.0.nombre', 'Ventas');
  pulsar(boton('anadirFila', { i: 1 }));
  const cabeceras = $$('details[data-clave="datos.1"] th').map(t => t.textContent);
  assert.deepEqual(cabeceras.slice(0, 3), ['id (id)', 'salario *', 'IdDepartamento → Departamento']);
  escribir('entidades.1.datos.0.id', '7');
  escribir('entidades.1.datos.0.salario', '1500,5');
  escribir('entidades.1.datos.0.IdDepartamento', '1');
  hecho('datos');
  assert.ok(p.marca('datos').startsWith('✗'));
  assert.ok(ruta('entidades.1.datos.0.salario').parentElement.querySelector('.gen-error').textContent.includes('punto'));
  escribir('entidades.1.datos.0.salario', '1500.5');
  hecho('datos');
  assert.equal(p.marca('datos'), '✓');
  // Herramientas: casillas con el nombre del método a la vista
  assert.equal(p.det('herramientas').open, true);
  p.det('herramientas.1').open = true;
  const casillaContar = $('input[data-accion="simple"][data-i="1"][data-tipo="contar"]');
  assert.ok(casillaContar.closest('.gen-herr').textContent.includes('contarEmpleados()'));
  p.marcar(casillaContar, true);
  pulsar(boton('anadirHerr', { i: 1, tipo: 'modificarCampo' }));
  escribir('entidades.1.herramientas.1.campo', 'salario');
  assert.ok($('[data-ruta="entidades.1.herramientas.1"]').textContent.includes('modificarSalarioEmpleado()'));
  pulsar(boton('todasBasicas', { i: 0 }));
  p.marcar($('input[data-accion="teclado"][data-tipo="entero"]'), true);
  hecho('herramientas');
  assert.equal(p.marca('herramientas'), '✓');
  hecho('modo');
  assert.equal(p.marca('modo'), '✓');
  assert.equal(p.d.activeElement, $('.gen-generar'), 'al final, el foco va a Generar');
  // La especificación resultante
  const spec = p.GH.interfaz.especificacion();
  assert.deepEqual(plano(spec.relaciones[0]), { tipo: '1N', origen: 'Departamento', destino: 'Empleado', navegacion: 'bi', obligatoria: true, orden: 'salario' });
  assert.deepEqual(plano(spec.entidades[1].datos), [{ id: '7', salario: '1500.5', IdDepartamento: '1' }]);
  assert.deepEqual(plano(spec.entidades[1].herramientas), [{ tipo: 'contar' }, { tipo: 'modificarCampo', campo: 'salario' }]);
  assert.deepEqual(plano(spec.entidades[0].herramientas.map(h => h.tipo)), ['insertar', 'buscar', 'listar', 'contar', 'eliminar', 'actualizar']);
  assert.deepEqual(plano(spec.teclado), ['entero']);
  // Generar: un desplegable por archivo, igual que generar() de Node
  pulsar(boton('generar'));
  const archivos = $$('.gen-resultado details.gen-archivo');
  assert.deepEqual(archivos.map(a => a.querySelector('summary').textContent),
    ['src/main/java/modelo/Departamento.java', 'src/main/java/modelo/Empleado.java', 'src/main/resources/hibernate.cfg.xml', 'src/main/java/programas/Main.java']);
  const esperado = G.generar(JSON.parse(JSON.stringify(spec)));
  archivos.forEach((a, n) => assert.equal(a.querySelector('pre').textContent, esperado.archivos[n].contenido));
  assert.ok(archivos[3].textContent.includes('$filasDepartamento[0].agregarEmpleado(empleado1);'));
  // Copiar y Descargar
  pulsar(archivos[1].querySelector('button[data-accion="copiar"]'));
  await esperar(10);
  assert.equal(p.w.__copiado, esperado.archivos[1].contenido);
  pulsar(archivos[3].querySelector('button[data-accion="descargar"]'));
  const des = p.w.__descargas.at(-1);
  assert.equal(des.nombre, 'Main.java');
  assert.equal(await des.blob.text(), esperado.archivos[3].contenido);
  // Si se cambia el formulario, el resultado se marca como desfasado
  assert.equal($('.gen-desfasado').hidden, true);
  escribir('entidades.1.campos.0.nombre', 'sueldo');
  assert.equal($('.gen-desfasado').hidden, false);
  // ... y el renombrado se propaga a los datos, a las herramientas y al orden de la relación
  const s2 = p.GH.interfaz.especificacion();
  assert.deepEqual(plano(s2.entidades[1].datos[0]), { id: '7', IdDepartamento: '1', sueldo: '1500.5' });
  assert.equal(s2.entidades[1].herramientas[1].campo, 'sueldo');
  assert.equal(s2.relaciones[0].orden, 'sueldo');
  assert.deepEqual(p.errores, []);
  p.w.close();
});

test('Generar con errores: no genera y dice qué apartados corregir', () => {
  const p = abrir();
  p.pulsar(p.boton('generar'));
  assert.equal(p.$$('.gen-resultado details').length, 0);
  const faltas = p.$('.gen-faltas').textContent;
  assert.ok(faltas.includes('No se ha generado nada') && faltas.includes('Entidades'), faltas);
  p.pulsar(p.$('.gen-faltas button[data-accion="ir"][data-clave="entidades"]'));
  assert.equal(p.det('entidades').open, true);
  assert.ok(p.$('[data-ruta="entidades.0.clase"]').getAttribute('aria-invalid'));
  p.w.close();
});

test('cargar y guardar JSON; renombrar una clase actualiza las relaciones', async () => {
  const p = abrir();
  assert.equal(p.GH.interfaz.cargarTexto('{ no es json', 'x.json'), false);
  assert.ok(p.$('.gen-estado').textContent.includes('no es JSON'));
  assert.equal(p.GH.interfaz.cargarTexto('{"version": 9}', 'x.json'), false);
  assert.ok(p.$('.gen-estado').textContent.includes('no soportada'));
  assert.equal(p.GH.interfaz.cargarTexto(ejemplo('empresa'), 'empresa.json'), true);
  assert.equal(p.$$('[data-cuerpo="entidades"] details.gen-sub').length, 4);
  assert.equal(p.$$('[data-cuerpo="relaciones"] fieldset[data-ruta^="relaciones."]').length, 3);
  p.pulsar(p.boton('generar'));
  assert.equal(p.$$('.gen-resultado details.gen-archivo').length, 6);
  // Guardar devuelve el mismo JSON
  p.pulsar(p.boton('guardar'));
  const g = p.w.__descargas.at(-1);
  assert.equal(g.nombre, 'especificacion-hibernate.json');
  assert.deepEqual(JSON.parse(await g.blob.text()), JSON.parse(ejemplo('empresa')));
  // Renombrar Proyecto → Tarea: relaciones y nombres por defecto siguen
  p.escribir('entidades.2.clase', 'Tarea');
  const s = p.GH.interfaz.especificacion();
  assert.equal(s.relaciones[1].destino, 'Tarea');
  assert.equal(p.ruta('relaciones.1.destino').value, 'Tarea');
  assert.ok(p.$('[data-cuerpo="herramientas"]').textContent.includes('buscarTarea()'));
  // la herramienta buscarConRelacionados de Empleado apuntaba a «proyectos» (nombre por defecto): ahora «tareas»
  assert.equal(s.entidades[1].herramientas[9].relacion, 'tareas');
  assert.equal(p.GH.validar(s).errores.length, 0, JSON.stringify(p.GH.validar(s).errores));
  assert.deepEqual(p.errores, []);
  p.w.close();
});

test('un JSON con estructura incorrecta no sustituye el borrador guardado', () => {
  const p = abrir('http://localhost/chuleta-ad-personal.html');
  p.escribir('entidades.0.clase', 'Alumno');
  const clave = p.w.localStorage.key(0);
  const guardado = p.w.localStorage.getItem(clave);
  for (const json of ['{"version":1,"entidades":[null]}', '{"version":1,"entidades":[{"datos":[null]}]}']) {
    assert.equal(p.GH.interfaz.cargarTexto(json), false);
    assert.equal(p.w.localStorage.getItem(clave), guardado);
    assert.equal(p.ruta('entidades.0.clase').value, 'Alumno');
  }
  p.w.close();
});

test('un dato sin campo se conserva y bloquea la generación', () => {
  const p = abrir();
  const s = JSON.parse(ejemplo('autores-libros'));
  s.entidades[0].datos[0].nombe = 'Texto que no se debe perder';
  assert.equal(p.GH.interfaz.cargarTexto(JSON.stringify(s)), true);
  p.pulsar(p.boton('generar'));
  assert.equal(p.GH.interfaz.especificacion().entidades[0].datos[0].nombe, 'Texto que no se debe perder');
  assert.equal(p.$$('.gen-resultado details.gen-archivo').length, 0);
  assert.match(p.$('[data-ruta="entidades.0.datos.0"]').textContent, /nombe/);
  p.w.close();
});

test('quitar entidad, quitar campo y empezar de cero (con doble pulsación)', () => {
  const p = abrir();
  p.GH.interfaz.cargarTexto(ejemplo('autores-libros'), 'a.json');
  p.pulsar(p.boton('quitarCampo', { i: 0, j: 1 }));
  const s = p.GH.interfaz.especificacion();
  assert.deepEqual(plano(s.entidades[0].campos.map(c => c.nombre)), ['nombre', 'fechaNacimiento']);
  assert.ok(!('pais' in s.entidades[0].datos[0]));
  p.pulsar(p.boton('quitarEntidad', { i: 0 }));
  assert.deepEqual(plano(s.entidades.map(e => e.clase)), ['Libro']);
  assert.equal(s.relaciones.length, 0, 'se quitan sus relaciones');
  const v = p.boton('vaciar');
  p.pulsar(v);
  assert.equal(p.GH.interfaz.especificacion().entidades[0].clase, 'Libro', 'la primera pulsación solo pregunta');
  assert.ok(v.textContent.includes('Seguro'));
  p.pulsar(v);
  assert.equal(p.GH.interfaz.especificacion().entidades[0].clase, '');
  assert.deepEqual(p.errores, []);
  p.w.close();
});

test('se guarda solo en localStorage (para no perderlo al recargar)', () => {
  // jsdom no da localStorage a file:// (Chrome y Firefox sí); aquí se simula con una URL http.
  const p = abrir('http://localhost/chuleta-ad-personal.html');
  p.escribir('entidades.0.clase', 'Alumno');
  const claves = []; for (let i = 0; i < p.w.localStorage.length; i++) claves.push(p.w.localStorage.key(i));
  const k = claves.find(x => x.startsWith('generador-hibernate:'));
  assert.ok(k);
  assert.equal(JSON.parse(p.w.localStorage.getItem(k)).entidades[0].clase, 'Alumno');
  p.w.close();
});

/* ---------------------------------------------------------------- importar SQL y .db (fase 2) */

const SQL_PROFESORES = fs.readFileSync(path.join(__dirname, '..', 'ejemplos', 'profesores-correos.sql'), 'utf8');
function elegirOrigen(p, valor) { p.marcar(p.$(`input[name="gen-origen"][value="${valor}"]`), true); }
async function subir(p, selector, contenido, nombre) {
  const input = p.$(selector);
  assert.ok(input, 'no existe ' + selector);
  Object.defineProperty(input, 'files', { value: [new p.w.File([contenido], nombre)], configurable: true });
  p.$('.gen-estado').textContent = '';
  input.dispatchEvent(new p.w.Event('change', { bubbles: true }));
  for (let i = 0; i < 100 && !/Leído|No se ha/.test(p.$('.gen-estado').textContent); i++) await esperar(5);
}

test('SQL: cargar un .sql rellena el formulario, avisa y se puede generar', async () => {
  const p = abrir();
  elegirOrigen(p, 'sql');
  await subir(p, '.gen-archivo-sql', SQL_PROFESORES, 'inicial.sql');
  assert.match(p.$('.gen-sql').value, /CREATE TABLE Profesor/);
  p.pulsar(p.boton('importar'));      // el borrador está vacío: no pide confirmación
  const s = plano(p.GH.interfaz.especificacion());
  assert.deepEqual(s.entidades.map(e => e.clase), ['Profesor', 'CorreoElectronico']);
  assert.equal(s.entidades[1].datos.length, 4);
  assert.equal(s.base.esquema, 'update');
  assert.equal(p.ruta('entidades.1.clase').value, 'CorreoElectronico');
  assert.match(p.$('[data-cuerpo="origen"] .gen-avisos').textContent, /navegación y la cascada/);
  assert.equal(p.det('entidades').open, true, 'se abre Entidades para revisar');
  p.pulsar(p.boton('generar'));
  assert.equal(p.$$('.gen-resultado details.gen-archivo').length, 4);
  assert.deepEqual(p.errores, []);
  p.w.close();
});

test('SQL: una importación fallida no sustituye el borrador; con borrador, pide confirmación', () => {
  const p = abrir();
  p.escribir('entidades.0.clase', 'Alumno');
  elegirOrigen(p, 'sql');
  const t = p.$('.gen-sql');
  t.value = 'SELECT 1;'; t.dispatchEvent(new p.w.Event('input', { bubbles: true }));
  p.pulsar(p.boton('importar'));      // si el SQL no vale, se dice ya, sin preguntar
  assert.match(p.$('.gen-estado').textContent, /CREATE TABLE/);
  assert.equal(p.GH.interfaz.especificacion().entidades[0].clase, 'Alumno');
  assert.equal(p.$('.gen-sql').value, 'SELECT 1;', 'el SQL escrito se conserva');
  // con un SQL válido, la segunda pulsación sí lo sustituye
  const t2 = p.$('.gen-sql');
  t2.value = SQL_PROFESORES; t2.dispatchEvent(new p.w.Event('input', { bubbles: true }));
  const b = p.boton('importar');
  p.pulsar(b);
  assert.ok(b.textContent.includes('Seguro'), 'con borrador, la primera pulsación solo pregunta');
  assert.equal(p.GH.interfaz.especificacion().entidades[0].clase, 'Alumno');
  p.pulsar(b);
  assert.equal(p.GH.interfaz.especificacion().entidades[0].clase, 'Profesor');
  p.w.close();
});

test('.db: lee el esquema, apunta la URL al archivo, usa update y no importa filas', async () => {
  const { DatabaseSync } = require('node:sqlite');
  const os = require('node:os');
  const f = path.join(fs.mkdtempSync(path.join(os.tmpdir(), 'gen-db-')), 'x.db');
  const db = new DatabaseSync(f); db.exec(SQL_PROFESORES); db.close();
  const p = abrir();
  elegirOrigen(p, 'db');
  await subir(p, '.gen-archivo-db', new TextEncoder().encode('no soy una base'), 'malo.db');
  assert.match(p.$('.gen-estado').textContent, /No se ha.*SQLite/);
  await subir(p, '.gen-archivo-db', fs.readFileSync(f), 'Mi Base.db');
  assert.match(p.$('.gen-sql').value, /CREATE TABLE CorreoElectronico/);
  elegirOrigen(p, 'descripcion'); elegirOrigen(p, 'db');      // ir y volver no olvida el archivo
  p.pulsar(p.boton('importar'));
  const s = plano(p.GH.interfaz.especificacion());
  assert.deepEqual(s.base, { archivo: 'datos/Mi_Base.db', esquema: 'update' });
  assert.ok(s.entidades.every(e => !e.datos.length));
  assert.match(p.$('[data-cuerpo="origen"] .gen-avisos').textContent, /datos\/Mi_Base\.db/);
  p.pulsar(p.boton('generar'));
  const cfg = p.$$('.gen-resultado pre').map(x => x.textContent).find(x => x.includes('hibernate.connection.url'));
  assert.match(cfg, /jdbc:sqlite:datos\/Mi_Base\.db\?foreign_keys=on/);
  assert.match(cfg, /hbm2ddl.auto">update</);
  assert.deepEqual(p.errores, []);
  p.w.close();
});

test('revisión final: borrador solo con cambios en Base; .db olvidada al editar el SQL; .sql en Latin-1; .db en modo WAL', async () => {
  const { DatabaseSync } = require('node:sqlite');
  const os = require('node:os');
  const p = abrir();
  p.escribir('base.archivo', 'datos/otra.db');
  elegirOrigen(p, 'sql');
  await subir(p, '.gen-archivo-sql', Buffer.from(SQL_PROFESORES, 'latin1'), 'latin1.sql');
  assert.match(p.$('.gen-sql').value, /García/, 'un .sql en Latin-1 se lee bien');
  const b = p.boton('importar');
  p.pulsar(b);
  assert.ok(b.textContent.includes('Seguro'), 'cambiar solo Base ya es un borrador');
  // .db leída, se pasa a SQL y se escribe otro script: al volver a .db no se usa el nombre de la .db anterior
  const f = path.join(fs.mkdtempSync(path.join(os.tmpdir(), 'gen-db-')), 'x.db');
  const db = new DatabaseSync(f); db.exec('PRAGMA journal_mode = WAL;' + SQL_PROFESORES); db.close();
  elegirOrigen(p, 'db');
  await subir(p, '.gen-archivo-db', fs.readFileSync(f), 'a.db');
  assert.match(p.$('[data-cuerpo="origen"]').textContent, /Base leída: a\.db/, 'se ve qué .db se ha leído');
  p.pulsar(p.boton('importar')); p.pulsar(p.boton('importar'));
  assert.match(p.$('[data-cuerpo="origen"] .gen-avisos').textContent, /WAL/);
  elegirOrigen(p, 'sql');
  const t = p.$('.gen-sql'); t.value = 'CREATE TABLE Otra (id INT PRIMARY KEY);'; t.dispatchEvent(new p.w.Event('input', { bubbles: true }));
  elegirOrigen(p, 'db');
  assert.doesNotMatch(p.$('[data-cuerpo="origen"]').textContent, /Base leída/);
  p.pulsar(p.boton('importar')); p.pulsar(p.boton('importar'));
  assert.equal(p.GH.interfaz.especificacion().base.archivo, 'datos/base.db');
  assert.deepEqual(p.errores, []);
  p.w.close();
});
