// Pruebas de la especificación: node --test generador/tests
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const E = require('../especificacion.js');

const ejemplo = n => JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'ejemplos', n + '.json'), 'utf8'));
const EJEMPLOS = ['autores-libros', 'profesores-correos', 'empresa', 'apuntes'];
const rutas = r => r.errores.map(e => e.ruta);
const mensajes = r => r.errores.map(e => e.ruta + ': ' + e.mensaje).join('\n');
// Devuelve el ejemplo autores-libros cambiado por f, validado.
const con = f => { const s = ejemplo('autores-libros'); f(s); return E.validar(s); };
const tieneError = (r, ruta, trozo) =>
  assert.ok(r.errores.some(e => e.ruta === ruta && (!trozo || e.mensaje.includes(trozo))),
    `se esperaba un error en ${ruta}${trozo ? ' con «' + trozo + '»' : ''}; hay:\n${mensajes(r)}`);

test('los ejemplos son válidos', () => {
  for (const n of EJEMPLOS) {
    const r = E.validar(ejemplo(n));
    assert.equal(r.errores.length, 0, n + ':\n' + mensajes(r));
  }
});

test('plural en español por palabras', () => {
  assert.equal(E.plural('Autor'), 'Autores');
  assert.equal(E.plural('Libro'), 'Libros');
  assert.equal(E.plural('CorreoElectronico'), 'CorreosElectronicos');
  assert.equal(E.plural('Direccion'), 'Direcciones');
  assert.equal(E.plural('Luz'), 'Luces');
  assert.equal(E.plural('Pais'), 'Paises');
  assert.equal(E.plural('Ley'), 'Leyes');
});

test('normalizar rellena los valores por defecto', () => {
  const n = E.normalizar(ejemplo('empresa'));
  const dep = n.entidades[0];
  assert.equal(dep.tabla, 'Departamento');
  assert.equal(dep.campos[0].columna, 'nombre');
  const [r1, r2, r3] = n.relaciones;
  assert.equal(r1.atributoOrigen, 'empleados');
  assert.equal(r1.atributoDestino, 'departamento');
  assert.equal(r2.atributoOrigen, 'proyectos');
  assert.equal(r2.atributoDestino, 'empleados');
  assert.equal(r2.columnaOrigen, 'IdEmpleado');
  assert.equal(r2.columnaDestino, 'IdProyecto');
  assert.equal(r3.atributoOrigen, 'despacho');
  // No se modifica la entrada
  const s = ejemplo('empresa'); E.normalizar(s); assert.equal(s.entidades[0].tabla, undefined);
  // Columna FK y tabla intermedia por defecto
  const m = E.normalizar({ version: 1, entidades: [{ clase: 'A', id: { nombre: 'id' } }, { clase: 'B', id: { nombre: 'id' } }],
    relaciones: [{ tipo: '1N', origen: 'A', destino: 'B' }, { tipo: 'NM', origen: 'A', destino: 'B', atributoOrigen: 'otros', atributoDestino: 'otrosA' }] });
  assert.equal(m.relaciones[0].columna, 'IdA');
  assert.equal(m.relaciones[0].navegacion, 'bi');
  assert.equal(m.relaciones[0].coleccion, 'List');
  assert.equal(m.relaciones[1].tabla, 'AB');
  assert.equal(m.base.archivo, 'datos/base.db');
  assert.equal(m.base.esquema, 'update');
  assert.equal(m.modo, 'base');
});

test('nombres de las herramientas: concretos, como en el proyecto', () => {
  const n = E.normalizar(ejemplo('autores-libros'));
  const nombres = n.entidades.flatMap(e => e.herramientas.map(h => E.nombreHerramienta(n, e, h)));
  assert.deepEqual(nombres, ['insertarAutor', 'buscarAutor', 'eliminarAutor', 'buscarAutorConLibros',
    'buscarLibro', 'listarLibros', 'modificarPrecioLibro', 'actualizarLibro', 'contarLibros',
    'buscarLibrosPrecioMenorQue', 'mediaPrecioLibros', 'cambiarDisponibleLibrosPorAutor']);
  const e = E.normalizar(ejemplo('empresa'));
  const emp = e.entidades[1];
  assert.deepEqual(emp.herramientas.map(h => E.nombreHerramienta(e, emp, h)).slice(3, 9),
    ['buscarEmpleadosNombreContiene', 'buscarEmpleadosSalarioMayorQue', 'mediaSalarioEmpleados',
      'maximoSalarioEmpleados', 'sumaSalarioEmpleados', 'cambiarSalarioEmpleadosPorDepartamento']);
  const prof = E.normalizar(ejemplo('profesores-correos'));
  assert.equal(E.nombreHerramienta(prof, prof.entidades[0], prof.entidades[0].herramientas[6]), 'buscarProfesoresPorApe1');
});

test('orden de inserción: primero aquello a lo que se apunta', () => {
  const n = E.normalizar(ejemplo('empresa'));
  const orden = E.ordenInsercion(n).map(e => e.clase);
  assert.ok(orden.indexOf('Departamento') < orden.indexOf('Empleado'));
  assert.ok(orden.indexOf('Proyecto') < orden.indexOf('Empleado'));
  assert.ok(orden.indexOf('Despacho') < orden.indexOf('Empleado'));
  assert.deepEqual(E.ordenInsercion(E.normalizar(ejemplo('autores-libros'))).map(e => e.clase), ['Autor', 'Libro']);
});

test('nombres Java inválidos, reservados y con minúscula', () => {
  tieneError(con(s => { s.entidades[0].clase = '1Autor'; }), 'entidades.0.clase', 'no es un nombre válido');
  tieneError(con(s => { s.entidades[0].clase = 'Mi Autor'; }), 'entidades.0.clase', 'no es un nombre válido');
  tieneError(con(s => { s.entidades[0].clase = 'autor'; }), 'entidades.0.clase', 'mayúscula');
  tieneError(con(s => { s.entidades[0].clase = 'String'; }), 'entidades.0.clase', 'choca');
  tieneError(con(s => { s.entidades[0].clase = 'Main'; }), 'entidades.0.clase', 'choca');
  tieneError(con(s => { s.entidades[0].campos[0].nombre = 'class'; }), 'entidades.0.campos.0.nombre', 'reservada');
  tieneError(con(s => { s.entidades[0].campos[0].nombre = 'Nombre'; }), 'entidades.0.campos.0.nombre', 'minúscula');
  tieneError(con(s => { s.entidades[0].campos[0].nombre = 'sesion'; }), 'entidades.0.campos.0.nombre', 'código generado');
  tieneError(con(s => { s.entidades[0].campos[0].nombre = 'autor'; }), 'entidades.0.campos.0.nombre', 'código generado');
  tieneError(con(s => { s.entidades[0].tabla = 'Mi tabla'; }), 'entidades.0.tabla');
  tieneError(con(s => { s.entidades[0].tabla = 'Order'; }), 'entidades.0.tabla', 'reservada');
  tieneError(con(s => { s.entidades[1].campos[0].columna = 'ti-tulo'; }), 'entidades.1.campos.0.columna');
});

test('duplicados', () => {
  tieneError(con(s => { s.entidades[1].clase = 'autor'; }), 'entidades.1.clase');
  tieneError(con(s => { s.entidades[1].clase = 'Autor'; }), 'entidades.1.clase', 'repetida');
  tieneError(con(s => { s.entidades[1].tabla = 'autor'; }), 'entidades.1.tabla', 'repetida');
  tieneError(con(s => { s.entidades[0].campos[1].nombre = 'nombre'; }), 'entidades.0.campos.1.nombre', 'repetido');
  tieneError(con(s => { s.entidades[0].campos[0].nombre = 'id'; }), 'entidades.0.campos.0.nombre', 'repetido');
  tieneError(con(s => { s.entidades[0].campos[0].nombre = 'libros'; }), 'relaciones.0.atributoOrigen', 'ya lo usa el campo 1');
  tieneError(con(s => { s.entidades[1].campos[1].columna = 'TITULO'; }), 'entidades.1.campos.1.columna', 'repetida');
  tieneError(con(s => { s.entidades[1].campos[1].columna = 'IdAutor'; }), 'relaciones.0.columna', 'ya la usa el campo 2');
  tieneError(con(s => { s.entidades[1].herramientas.push({ tipo: 'contar' }); }), 'entidades.1.herramientas.8', 'repetida');
});

test('entidades, id y campos', () => {
  tieneError(con(s => { s.entidades = []; }), 'entidades', 'al menos una');
  tieneError(con(s => { delete s.entidades[0].id; }), 'entidades.0.id.nombre', 'id');
  tieneError(con(s => { s.entidades[0].id.nombre = ''; }), 'entidades.0.id.nombre', 'id');
  tieneError(con(s => { s.entidades[0].id.tipo = 'texto'; s.entidades[0].id.generado = true; }), 'entidades.0.id.generado', 'autonumérico');
  tieneError(con(s => { s.entidades[0].id.tipo = 'fecha'; }), 'entidades.0.id.tipo');
  tieneError(con(s => { s.entidades[0].campos[0].tipo = 'BigDecimal'; }), 'entidades.0.campos.0.tipo', 'no soportado');
  tieneError(con(s => { s.entidades[0].campos[0].longitud = -3; }), 'entidades.0.campos.0.longitud');
  tieneError(con(s => { s.entidades[0].campos[0].longitud = 'abc'; }), 'entidades.0.campos.0.longitud');
});

test('relaciones', () => {
  tieneError(con(s => { s.relaciones[0].destino = 'Editorial'; }), 'relaciones.0.destino', 'no existe');
  tieneError(con(s => { s.relaciones[0].origen = ''; }), 'relaciones.0.origen');
  tieneError(con(s => { s.relaciones[0].tipo = '1:N'; }), 'relaciones.0.tipo');
  tieneError(con(s => { s.relaciones[0].destino = 'Autor'; }), 'relaciones.0.destino', 'consigo misma');
  tieneError(con(s => { s.relaciones[0].coleccion = 'Set'; s.relaciones[0].ordenColumna = 'idx'; }), 'relaciones.0.ordenColumna', 'List');
  tieneError(con(s => { s.relaciones[0].orden = 'precioo'; }), 'relaciones.0.orden', 'no es un campo');
  tieneError(con(s => { s.relaciones[0].navegacion = 'uni'; }), 'relaciones.0.navegacion');
  tieneError(con(s => { s.relaciones[0].atributoOrigen = 'nombre'; }), 'relaciones.0.atributoOrigen', 'repetido');
  tieneError(con(s => { s.relaciones.push({ tipo: 'NM', origen: 'Autor', destino: 'Libro', tabla: 'Libro' }); }), 'relaciones.1.tabla', 'repetida');
  // 1:1 por clave primaria compartida: ids manuales del mismo tipo
  tieneError(con(s => { s.relaciones = [{ tipo: '11', origen: 'Autor', destino: 'Libro', estrategia: 'pk' }];
    s.entidades[1].datos = []; s.entidades[1].herramientas = []; }), 'relaciones.0.estrategia', 'autonumérico');
});

test('base y modo', () => {
  tieneError(con(s => { s.base.esquema = 'create'; }), 'base.esquema', 'BORRA');
  assert.equal(con(s => { s.base.esquema = 'create'; s.base.confirmarCreate = true; }).errores.length, 0);
  tieneError(con(s => { s.base.esquema = 'borrar'; }), 'base.esquema');
  tieneError(con(s => { s.base.archivo = ''; }), 'base.archivo');
  tieneError(con(s => { s.base.archivo = 'datos/mi"base.db'; }), 'base.archivo');
  tieneError(con(s => { s.modo = 'completo'; }), 'modo', 'fase 3');
  tieneError(con(s => { s.version = 2; }), 'version');
  const r = con(s => { s.base.esquema = 'validate'; });
  assert.equal(r.errores.length, 0);
  assert.ok(r.avisos.some(a => a.ruta === 'base.esquema'));
  tieneError(con(s => { s.teclado = ['binario']; }), 'teclado');
});

test('herramientas con parámetros', () => {
  tieneError(con(s => { s.entidades[1].herramientas[2].campo = 'peso'; }), 'entidades.1.herramientas.2.campo', 'no existe');
  tieneError(con(s => { s.entidades[1].herramientas[2] = { tipo: 'volar' }; }), 'entidades.1.herramientas.2.tipo');
  tieneError(con(s => { s.entidades[1].herramientas[5].operador = '<>'; }), 'entidades.1.herramientas.5.operador');
  tieneError(con(s => { s.entidades[1].herramientas[5].operador = 'like'; }), 'entidades.1.herramientas.5.operador', 'texto');
  tieneError(con(s => { s.entidades[1].herramientas[6].campo = 'titulo'; }), 'entidades.1.herramientas.6.campo', 'numérico');
  tieneError(con(s => { s.entidades[1].herramientas[7].condicion = 'editorial'; }), 'entidades.1.herramientas.7.condicion');
  tieneError(con(s => { s.entidades[0].herramientas[3].relacion = 'autor'; }), 'entidades.0.herramientas.3.relacion', 'colección');
  tieneError(con(s => { s.entidades[1].herramientas[1].orden = 'peso'; }), 'entidades.1.herramientas.1.orden');
});

test('datos iniciales', () => {
  tieneError(con(s => { s.entidades[1].datos[0].paginas = 'muchas'; }), 'entidades.1.datos.0.paginas', 'entero');
  tieneError(con(s => { s.entidades[1].datos[0].precio = '12,5'; }), 'entidades.1.datos.0.precio', 'decimal');
  tieneError(con(s => { s.entidades[0].datos[0].fechaNacimiento = '1927-13-06'; }), 'entidades.0.datos.0.fechaNacimiento', 'fecha');
  tieneError(con(s => { s.entidades[0].datos[0].fechaNacimiento = '06/03/1927'; }), 'entidades.0.datos.0.fechaNacimiento', 'AAAA-MM-DD');
  tieneError(con(s => { s.entidades[1].datos[0].titulo = ''; }), 'entidades.1.datos.0.titulo', 'obligatorio');
  tieneError(con(s => { s.entidades[1].datos[1].titulo = s.entidades[1].datos[0].titulo; }), 'entidades.1.datos.1.titulo', 'único');
  tieneError(con(s => { s.entidades[0].datos.push({ id: 1, nombre: 'Otro' }); }), 'entidades.0.datos.1.id', 'repetido');
  tieneError(con(s => { delete s.entidades[0].datos[0].id; }), 'entidades.0.datos.0.id', 'obligatorio');
  tieneError(con(s => { s.entidades[1].datos[0].IdAutor = 7; }), 'entidades.1.datos.0.IdAutor', 'No hay');
  tieneError(con(s => { s.entidades[1].datos[0].IdAutor = ''; }), 'entidades.1.datos.0.IdAutor', 'obligatori');
  tieneError(con(s => { s.entidades[1].datos[0].id = 5; }), 'entidades.1.datos.0.id', 'autonumérico');
  tieneError(con(s => { s.entidades[0].datos[0].nombre = 'x'.repeat(51); }), 'entidades.0.datos.0.nombre', '50');
  tieneError(con(s => { s.entidades[0].datos[0].edad = 3; }), 'entidades.0.datos.0.edad', 'no es');
  tieneError(con(s => { s.entidades[1].datos[0].disponible = 'quizá'; }), 'entidades.1.datos.0.disponible', 'sí/no');
  // N:M: lista de ids existentes
  const r = (() => { const s = ejemplo('empresa'); s.entidades[1].datos[0].EmpleadoProyecto = ['P-09']; return E.validar(s); })();
  tieneError(r, 'entidades.1.datos.0.EmpleadoProyecto', 'P-09');
  // Valores ya convertidos al tipo
  const n = E.normalizar(ejemplo('empresa'));
  assert.equal(E.valorDato(n.entidades[1], 'salario', '1850.75'), 1850.75);
});

test('validar no lanza con entradas raras', () => {
  for (const s of [null, 5, 'x', {}, { entidades: 'no' }, { entidades: [null, 3, { campos: 'x' }] },
    { version: 1, entidades: [{ clase: 'A', id: { nombre: 'id' }, campos: [null], datos: [null, 3], herramientas: [null, 'x'] }], relaciones: [null, 'x'] }]) {
    const r = E.validar(s);
    assert.ok(r.errores.length > 0, JSON.stringify(s));
  }
});

test('avisos: @OrderColumn con mappedBy (como en los apuntes 8.4) y cascada sin colección', () => {
  const s = ejemplo('apuntes');
  const r = E.validar(s);
  assert.equal(r.errores.length, 0);
  assert.ok(r.avisos.some(a => a.ruta === 'relaciones.1.ordenColumna' && a.mensaje.includes('HHH160246')), JSON.stringify(r.avisos));
  const m = con(x => { x.relaciones[0].navegacion = 'muchos'; x.entidades[0].herramientas.pop(); });
  assert.equal(m.errores.length, 0, mensajes(m));
  assert.ok(m.avisos.some(a => a.ruta === 'relaciones.0.cascada'), JSON.stringify(m.avisos));
});
