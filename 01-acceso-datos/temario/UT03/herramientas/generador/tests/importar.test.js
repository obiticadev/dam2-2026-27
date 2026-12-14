// Pruebas del importador de SQL y del lector de .db: node --test "generador/tests/*.test.js"
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const E = require('../especificacion.js');
const I = require('../importar.js');

const sinErrores = spec => { const r = E.validar(spec); assert.deepEqual(r.errores, [], JSON.stringify(r.errores, null, 1)); };
const ent = (spec, clase) => spec.entidades.find(e => e.clase === clase);
const campo = (e, nombre) => e.campos.find(c => c.nombre === nombre);
const hayAviso = (r, trozo) => assert.ok(r.avisos.some(a => a.includes(trozo)), `falta el aviso «${trozo}»; hay:\n${r.avisos.join('\n')}`);

test('SQLite: el script de Profesores da las entidades, la relación 1:N y los datos', () => {
  const sql = fs.readFileSync(path.join(__dirname, '..', 'ejemplos', 'profesores-correos.sql'), 'utf8');
  const r = I.importarSql(sql);
  assert.equal(r.error, undefined);
  const s = r.spec;
  assert.deepEqual(s.entidades.map(e => e.clase), ['Profesor', 'CorreoElectronico']);
  const p = ent(s, 'Profesor'), c = ent(s, 'CorreoElectronico');
  assert.deepEqual(p.id, { nombre: 'id', columna: 'Id', tipo: 'entero', generado: false });
  assert.deepEqual(campo(p, 'ape1'), { nombre: 'ape1', tipo: 'texto', longitud: 50, obligatorio: true, unico: false });
  assert.equal(campo(p, 'ape2').obligatorio, false);
  assert.deepEqual(campo(c, 'direccionCorreo'), { nombre: 'direccionCorreo', columna: 'DireccionCorreo', tipo: 'texto', longitud: 150, obligatorio: true, unico: false });
  assert.equal(campo(c, 'idProfesor'), undefined, 'la FK es relación, no campo');
  assert.deepEqual(s.relaciones, [{ tipo: '1N', origen: 'Profesor', destino: 'CorreoElectronico', navegacion: 'bi', cascada: false, columna: 'IdProfesor', obligatoria: true }]);
  assert.deepEqual(p.datos[0], { id: 1, nombre: 'Ana', ape1: 'García', ape2: 'López' });
  assert.deepEqual(c.datos[3], { idCorreo: 104, direccionCorreo: 'marta.garcia@centro.example', IdProfesor: 3 });
  hayAviso(r, 'navegación y la cascada');
  assert.equal(s.base.esquema, 'update');
  sinErrores(s);
});

test('MySQL: AUTO_INCREMENT, comillas invertidas, tipos, UNIQUE, ON DELETE CASCADE, N:M e ids autonuméricos en los datos', () => {
  const r = I.importarSql(`
    DROP TABLE IF EXISTS alumno_modulo;
    CREATE TABLE \`departamento\` (
      \`id_departamento\` INT(11) NOT NULL AUTO_INCREMENT,
      \`nombre\` VARCHAR(60) NOT NULL UNIQUE,
      \`presupuesto\` DECIMAL(10,2) DEFAULT 0.00,
      PRIMARY KEY (\`id_departamento\`)
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
    CREATE TABLE empleado (
      id_empleado BIGINT AUTO_INCREMENT PRIMARY KEY,
      nombre VARCHAR(50) NOT NULL COMMENT 'nombre completo',
      activo TINYINT(1) NOT NULL DEFAULT 1,
      alta DATETIME,
      nacimiento DATE,
      id_departamento INT NOT NULL,
      KEY idx_dep (id_departamento),
      CONSTRAINT fk_emp_dep FOREIGN KEY (id_departamento) REFERENCES departamento (id_departamento) ON DELETE CASCADE
    ) ENGINE=InnoDB;
    CREATE TABLE modulo (codigo VARCHAR(10) PRIMARY KEY, horas INT);
    CREATE TABLE empleado_modulo (
      id_empleado BIGINT, codigo VARCHAR(10),
      PRIMARY KEY (id_empleado, codigo),
      FOREIGN KEY (id_empleado) REFERENCES empleado(id_empleado),
      FOREIGN KEY (codigo) REFERENCES modulo(codigo)
    );
    INSERT INTO departamento (id_departamento, nombre, presupuesto) VALUES (10, 'Ventas', 1500.5), (20, 'I+D', NULL);
    INSERT INTO empleado VALUES (1, 'Ana O''Neil', 1, '2024-01-15 09:30:00', '1990-02-28', 20);
    INSERT INTO modulo VALUES ('AD', 120), ('DI', 140);
    INSERT INTO empleado_modulo VALUES (1, 'AD'), (1, 'DI');
  `);
  assert.equal(r.error, undefined);
  const s = r.spec, d = ent(s, 'Departamento'), e = ent(s, 'Empleado');
  assert.equal(d.tabla, 'departamento');
  assert.deepEqual(d.id, { nombre: 'idDepartamento', columna: 'id_departamento', tipo: 'entero', generado: true });
  assert.equal(campo(d, 'nombre').unico, true);
  assert.equal(campo(d, 'presupuesto').tipo, 'decimal');
  assert.deepEqual(e.id, { nombre: 'idEmpleado', columna: 'id_empleado', tipo: 'enteroLargo', generado: true });
  assert.deepEqual(['activo', 'alta', 'nacimiento'].map(n => campo(e, n).tipo), ['booleano', 'fechaHora', 'fecha']);
  assert.equal(ent(s, 'Modulo').id.tipo, 'texto');
  assert.equal(ent(s, 'Modulo').id.longitud, 10);
  assert.equal(ent(s, 'EmpleadoModulo'), undefined, 'la tabla intermedia no es entidad');
  assert.deepEqual(s.relaciones, [
    { tipo: '1N', origen: 'Departamento', destino: 'Empleado', navegacion: 'bi', cascada: true, columna: 'id_departamento', obligatoria: true },
    { tipo: 'NM', origen: 'Empleado', destino: 'Modulo', navegacion: 'bi', cascada: false, tabla: 'empleado_modulo', columnaOrigen: 'id_empleado', columnaDestino: 'codigo' }
  ]);
  // ids autonuméricos: no se escriben; las referencias pasan a número de fila
  assert.deepEqual(d.datos, [{ nombre: 'Ventas', presupuesto: 1500.5 }, { nombre: 'I+D' }]);
  assert.deepEqual(e.datos, [{ nombre: "Ana O'Neil", activo: true, alta: '2024-01-15 09:30:00', nacimiento: '1990-02-28', id_departamento: 2, empleado_modulo: ['AD', 'DI'] }]);
  sinErrores(s);
});

test('Oracle: VARCHAR2, NUMBER, IDENTITY, restricciones con nombre, ALTER TABLE, FK única (1:1), TO_DATE y DATE', () => {
  const r = I.importarSql(`
    CREATE TABLE CLIENTE (
      ID_CLIENTE NUMBER(10) GENERATED ALWAYS AS IDENTITY,
      NOMBRE VARCHAR2(80 CHAR) NOT NULL,
      SALDO NUMBER(8,2),
      PUNTOS NUMBER,
      CONSTRAINT PK_CLIENTE PRIMARY KEY (ID_CLIENTE)
    );
    CREATE TABLE TARJETA (
      NUMERO VARCHAR2(20) CONSTRAINT PK_TARJETA PRIMARY KEY,
      CADUCA DATE NOT NULL,
      ID_CLIENTE NUMBER(10) CONSTRAINT UQ_TAR UNIQUE
    );
    ALTER TABLE TARJETA ADD CONSTRAINT FK_TAR_CLI FOREIGN KEY (ID_CLIENTE) REFERENCES CLIENTE (ID_CLIENTE);
    CREATE SEQUENCE SEQ_CLIENTE START WITH 1;
    INSERT INTO CLIENTE (NOMBRE, SALDO) VALUES ('Eva', -12.5);
    INSERT INTO TARJETA VALUES ('4000-1', TO_DATE('2027-05-31', 'YYYY-MM-DD'), 1);
    INSERT INTO TARJETA (NUMERO, CADUCA) VALUES ('4000-2', DATE '2028-01-31');
    COMMIT;
  `);
  assert.equal(r.error, undefined);
  const s = r.spec, c = ent(s, 'Cliente'), t = ent(s, 'Tarjeta');
  assert.equal(c.tabla, 'CLIENTE');
  assert.deepEqual(c.id, { nombre: 'idCliente', columna: 'ID_CLIENTE', tipo: 'enteroLargo', generado: true });
  assert.deepEqual(campo(c, 'nombre'), { nombre: 'nombre', columna: 'NOMBRE', tipo: 'texto', longitud: 80, obligatorio: true, unico: false });
  assert.equal(campo(c, 'saldo').tipo, 'decimal');
  assert.equal(campo(c, 'puntos').tipo, 'entero');
  hayAviso(r, 'PUNTOS');
  assert.equal(campo(t, 'caduca').tipo, 'fecha');
  assert.deepEqual(s.relaciones, [{ tipo: '11', origen: 'Tarjeta', destino: 'Cliente', navegacion: 'bi', cascada: false, columna: 'ID_CLIENTE', obligatoria: false }]);
  assert.deepEqual(c.datos, [{ nombre: 'Eva', saldo: -12.5 }]);
  assert.deepEqual(t.datos, [{ numero: '4000-1', caduca: '2027-05-31', ID_CLIENTE: 1 }, { numero: '4000-2', caduca: '2028-01-31' }]);
  hayAviso(r, 'CREATE SEQUENCE');
  sinErrores(s);
});

test('1:1 por clave primaria compartida: la PK también es FK', () => {
  const r = I.importarSql('CREATE TABLE Profesor (Id INTEGER PRIMARY KEY, nombre TEXT);\nCREATE TABLE Direccion (Id INTEGER PRIMARY KEY REFERENCES Profesor(Id), calle TEXT);');
  assert.deepEqual(r.spec.relaciones, [{ tipo: '11', origen: 'Profesor', destino: 'Direccion', navegacion: 'bi', cascada: false, estrategia: 'pk' }]);
  sinErrores(r.spec);
});

test('lo que no se entiende se avisa; sin CREATE TABLE es un error', () => {
  const r = I.importarSql(`
    CREATE TABLE Nota (alumno INT, modulo INT, nota REAL, PRIMARY KEY (alumno, modulo));
    CREATE TABLE Foto (id INT PRIMARY KEY, datos BLOB, padre INT REFERENCES Foto(id), x GEOMETRY, sin_tipo);
    CREATE VIEW v AS SELECT 1;
    INSERT INTO Desconocida VALUES (1);
    INSERT INTO Foto (id, nada) VALUES (1, 2);
    INSERT INTO Foto SELECT * FROM Foto;
  `);
  assert.equal(r.error, undefined);
  assert.deepEqual(r.spec.entidades.map(e => e.clase), ['Foto']);
  hayAviso(r, 'Nota');                 // clave compuesta
  hayAviso(r, 'datos');                // BLOB
  hayAviso(r, 'padre');                // FK a sí misma: queda como campo
  hayAviso(r, 'GEOMETRY');
  hayAviso(r, 'sin_tipo');
  hayAviso(r, 'CREATE VIEW');
  hayAviso(r, 'Desconocida');
  hayAviso(r, 'nada');
  hayAviso(r, 'SELECT');
  assert.ok(campo(r.spec.entidades[0], 'padre'));
  assert.match(I.importarSql('SELECT 1;').error, /CREATE TABLE/);
  assert.match(I.importarSql("CREATE TABLE t (a INT, b TEXT 'sin cerrar").error, /comilla/);
});

test('revisión: SQL a medias da un error, no una excepción', () => {
  for (const sql of ['CREATE TABLE', 'CREATE TABLE IF', 'ALTER TABLE', 'INSERT INTO', 'CREATE TABLE t(a INT, FOREIGN KEY (a) REFERENCES)', 'CREATE TABLE t(id INT PRIMARY KEY, x INT REFERENCES)']) {
    const r = I.importarSql(sql);
    assert.ok(r.error || r.avisos.length, sql + ' → ' + JSON.stringify(r));
  }
});

test('revisión: ALTER TABLE con varias cláusulas ADD (phpMyAdmin) y lo que no se entiende se avisa', () => {
  const r = I.importarSql(`CREATE TABLE autores(id INT PRIMARY KEY); CREATE TABLE libros(id INT PRIMARY KEY, autor_id INT, editor_id INT, x INT);
    ALTER TABLE libros ADD CONSTRAINT fk1 FOREIGN KEY (autor_id) REFERENCES autores (id), ADD CONSTRAINT fk2 FOREIGN KEY (editor_id) REFERENCES autores (id);
    ALTER TABLE libros MODIFY x INT NOT NULL;`);
  assert.equal(r.spec.relaciones.length, 2);
  hayAviso(r, 'MODIFY');
  sinErrores(r.spec);
});

test('revisión: id que los INSERT no escriben (INTEGER PRIMARY KEY de SQLite) pasa a autonumérico', () => {
  const r = I.importarSql("CREATE TABLE autor(id INTEGER PRIMARY KEY, nombre TEXT NOT NULL); INSERT INTO autor(nombre) VALUES ('Ana'), ('Luis');");
  assert.equal(r.spec.entidades[0].id.generado, true);
  sinErrores(r.spec);
});

test("revisión: \\' de MySQL dentro de una cadena", () => {
  const r = I.importarSql("CREATE TABLE a(id INT PRIMARY KEY, n TEXT) ENGINE=InnoDB; INSERT INTO a VALUES (1, 'O\\'Brien'), (2, 'C:\\\\');");
  assert.deepEqual(r.spec.entidades[0].datos, [{ id: 1, n: "O'Brien" }, { id: 2, n: 'C:\\' }]);
});

test('revisión: dos FK a la misma tabla, o FK que choca con un campo, dan atributos distintos', () => {
  const r = I.importarSql(`CREATE TABLE equipo(id INT PRIMARY KEY);
    CREATE TABLE partido(id INT PRIMARY KEY, local_id INT REFERENCES equipo(id), visitante_id INT REFERENCES equipo(id));
    CREATE TABLE autor(id INT PRIMARY KEY); CREATE TABLE libro(id INT PRIMARY KEY, autor TEXT, autor_id INT REFERENCES autor(id));`);
  sinErrores(r.spec);
});

test('revisión: referencias y N:M sin distinguir mayúsculas; CREATE repetido; ON DUPLICATE KEY; POINT no es entero', () => {
  const r = I.importarSql(`CREATE TABLE a(id INT PRIMARY KEY AUTO_INCREMENT, n TEXT); CREATE TABLE b(id INT PRIMARY KEY, a_id INT REFERENCES a(id), p POINT);
    CREATE TABLE a(otra INT);
    INSERT INTO a(ID, n) VALUES (10, 'x'), (20, 'y'); INSERT INTO b(id, a_id) VALUES (1, 20) ON DUPLICATE KEY UPDATE a_id = 20;`);
  assert.equal(r.spec.entidades.find(e => e.clase === 'B').datos[0].a_id, 2);
  assert.equal(r.spec.entidades.find(e => e.clase === 'B').campos.length, 0);
  hayAviso(r, 'repetida');
  hayAviso(r, 'ON DUPLICATE');
  hayAviso(r, 'POINT');
  sinErrores(r.spec);
});

test('revisión final: volcado de mysqldump (comentarios /*!, LOCK, FULLTEXT, escapes \\" \\n)', () => {
  const r = I.importarSql(`/*!40101 SET NAMES utf8mb4 */;
DROP TABLE IF EXISTS \`cliente\`;
CREATE TABLE \`cliente\` (
  \`id\` int NOT NULL AUTO_INCREMENT,
  \`nombre\` varchar(60) NOT NULL,
  \`nota\` text,
  PRIMARY KEY (\`id\`),
  FULLTEXT KEY \`ft\` (\`nota\`),
  SPATIAL KEY \`sp\` (\`nota\`)
) ENGINE=InnoDB AUTO_INCREMENT=3 DEFAULT CHARSET=utf8mb4;
LOCK TABLES \`cliente\` WRITE;
/*!40000 ALTER TABLE \`cliente\` DISABLE KEYS */;
INSERT INTO \`cliente\` VALUES (1,'Ana \\"la jefa\\"','línea1\\nlínea2\\ttab'),(2,'Luis',NULL);
UNLOCK TABLES;`);
  assert.deepEqual(r.avisos, []);
  assert.deepEqual(r.spec.entidades[0].campos.map(c => c.nombre), ['nombre', 'nota']);
  assert.deepEqual(r.spec.entidades[0].datos, [{ nombre: 'Ana "la jefa"', nota: 'línea1\nlínea2\ttab' }, { nombre: 'Luis' }]);
  sinErrores(r.spec);
});

test('revisión final: sin marcas de MySQL, la barra invertida es literal (SQLite, Oracle)', () => {
  const r = I.importarSql("CREATE TABLE a(id INT PRIMARY KEY, ruta TEXT); INSERT INTO a VALUES (1, 'C:\\temp\\nuevo');");
  assert.equal(r.spec.entidades[0].datos[0].ruta, 'C:\\temp\\nuevo');
});

test('revisión final: restricciones detrás de REFERENCES en línea y CREATE UNIQUE INDEX', () => {
  let r = I.importarSql('CREATE TABLE persona(id INT PRIMARY KEY); CREATE TABLE dni(id INT PRIMARY KEY, persona_id INTEGER REFERENCES persona(id) ON DELETE CASCADE NOT NULL UNIQUE);');
  assert.deepEqual(r.spec.relaciones.map(x => [x.tipo, x.obligatoria]), [['11', true]]);
  r = I.importarSql('CREATE TABLE p(id INT PRIMARY KEY); CREATE TABLE d(id INT PRIMARY KEY, p_id INT REFERENCES p(id)); CREATE UNIQUE INDEX u ON d(p_id); CREATE UNIQUE INDEX v ON d(id, p_id);');
  assert.equal(r.spec.relaciones[0].tipo, '11');
  hayAviso(r, 'v');
});

test('revisión final: phpMyAdmin (PK y AUTO_INCREMENT en ALTER TABLE), disparadores, paréntesis sin cerrar', () => {
  let r = I.importarSql(`CREATE TABLE alumno (id int(11) NOT NULL, nombre varchar(40) NOT NULL) ENGINE=InnoDB;
    INSERT INTO alumno (id, nombre) VALUES (1, 'Ana');
    ALTER TABLE alumno ADD PRIMARY KEY (id), ADD KEY nombre (nombre);
    ALTER TABLE alumno MODIFY id int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=2;
    CREATE TABLE log (id INT PRIMARY KEY, msg TEXT NOT NULL);
    CREATE TRIGGER t AFTER INSERT ON alumno BEGIN INSERT INTO log(msg) VALUES (new.nombre); UPDATE log SET msg = 'x'; END;
    CREATE TABLE z (id int PRIMARY KEY, n varchar(20), m int`);
  assert.equal(r.spec.entidades[0].id.generado, true);
  assert.deepEqual(r.spec.entidades.find(e => e.clase === 'Log').datos, []);
  hayAviso(r, 'TRIGGER');
  hayAviso(r, 'incompleta');
  assert.ok(!r.avisos.some(a => /no tiene tipo|AUTO_INCREMENT=2/.test(a)), r.avisos.join('\n'));
  sinErrores(r.spec);
});

test('revisión final: N:M cuando los INSERT no escriben los ids; clave de tipo no soportado', () => {
  const r = I.importarSql(`CREATE TABLE alumno(id INTEGER PRIMARY KEY, n TEXT); CREATE TABLE modulo(id INTEGER PRIMARY KEY, n TEXT);
    CREATE TABLE matricula(alumno_id INT REFERENCES alumno(id), modulo_id INT REFERENCES modulo(id), PRIMARY KEY (alumno_id, modulo_id));
    INSERT INTO alumno(n) VALUES ('Ana'), ('Luis'); INSERT INTO modulo(n) VALUES ('AD');
    INSERT INTO matricula VALUES (2, 1); CREATE TABLE u(id UUID PRIMARY KEY);`);
  assert.deepEqual(r.spec.entidades[0].datos, [{ n: 'Ana' }, { n: 'Luis', matricula: [1] }]);
  assert.ok(!r.avisos.some(a => a.includes('undefined')), r.avisos.join('\n'));
  sinErrores({ ...r.spec, entidades: r.spec.entidades.filter(e => e.clase !== 'U') });
});

/* ---------------------------------------------------------------- lector de .db */

function crearDb(nombre, sentencias, pageSize) {
  const { DatabaseSync } = require('node:sqlite');
  const f = path.join(fs.mkdtempSync(path.join(os.tmpdir(), 'gen-db-')), nombre);
  const db = new DatabaseSync(f);
  if (pageSize) db.exec('PRAGMA page_size = ' + pageSize);
  db.exec(sentencias);
  db.close();
  return new Uint8Array(fs.readFileSync(f));
}

test('leerSqlite: devuelve los CREATE TABLE guardados en sqlite_master (sin sqlite_sequence ni índices)', () => {
  const sql = fs.readFileSync(path.join(__dirname, '..', 'ejemplos', 'profesores-correos.sql'), 'utf8');
  const leido = I.leerSqlite(crearDb('p.db', sql + 'CREATE TABLE a (id INTEGER PRIMARY KEY AUTOINCREMENT, u TEXT UNIQUE); INSERT INTO a (u) VALUES (\'x\'); CREATE INDEX i ON a(u);'));
  const tablas = [...leido.matchAll(/CREATE TABLE (\w+)/g)].map(m => m[1]);
  assert.deepEqual(tablas, ['Profesor', 'CorreoElectronico', 'a']);
  const r = I.importarSql(leido);
  assert.equal(r.spec.relaciones.length, 1);
  assert.equal(r.spec.entidades.every(e => !e.datos.length), true, 'las filas del .db no se importan');
});

test('leerSqlite: páginas interiores, desbordamiento y página de 512 bytes', () => {
  const largo = Array.from({ length: 60 }, (_, i) => `columna_con_nombre_largo_${i} VARCHAR(100)`).join(', ');
  let sql = `CREATE TABLE Grande (id INTEGER PRIMARY KEY, ${largo});`;
  for (let i = 0; i < 40; i++) sql += `CREATE TABLE T${i} (id INTEGER PRIMARY KEY, nombre TEXT);`;
  const leido = I.leerSqlite(crearDb('g.db', sql, 512));
  assert.equal([...leido.matchAll(/CREATE TABLE/g)].length, 41);
  assert.ok(leido.includes('columna_con_nombre_largo_59 VARCHAR(100)'), 'el CREATE largo se lee entero');
  assert.equal(I.importarSql(leido).spec.entidades.find(e => e.clase === 'Grande').campos.length, 60);
});

test('revisión: leerSqlite lee bases en UTF-16 y avisa de una base sin tablas', () => {
  assert.match(I.leerSqlite(crearDb('u.db', "PRAGMA encoding = 'UTF-16le'; CREATE TABLE Año (id INTEGER PRIMARY KEY);")), /CREATE TABLE Año/);
  assert.throws(() => I.leerSqlite(crearDb('v.db', 'PRAGMA user_version = 1;')), /no tiene tablas/);
});

test('revisión final: leerSqlite incluye los índices únicos; cabecera o desbordamiento dañados dan error', () => {
  assert.match(I.leerSqlite(crearDb('i.db', 'CREATE TABLE p(id INTEGER PRIMARY KEY); CREATE TABLE d(id INTEGER PRIMARY KEY, p_id INT REFERENCES p(id)); CREATE UNIQUE INDEX u ON d(p_id); CREATE INDEX n ON d(id);')),
    /CREATE UNIQUE INDEX u ON d\(p_id\);$/);
  const bueno = crearDb('h.db', 'CREATE TABLE a(id INTEGER PRIMARY KEY);');
  for (const [k, v] of [[16, 0], [17, 1], [16, 3]]) { const b = bueno.slice(); b[k] = v; if (k === 16 && v === 0) b[17] = 0; assert.throws(() => I.leerSqlite(b), /SQLite/, k + '=' + v); }
  const p512 = crearDb('p.db', 'CREATE TABLE a(id INTEGER PRIMARY KEY);', 512); p512[20] = 100;
  assert.throws(() => I.leerSqlite(p512), /SQLite/, 'menos de 480 bytes útiles');
  const largo = Array.from({ length: 300 }, (_, i) => `columna_${i} VARCHAR(100)`).join(', ');
  const g = crearDb('t.db', `CREATE TABLE grande (id INTEGER PRIMARY KEY, ${largo});`, 512);
  assert.throws(() => I.leerSqlite(g.slice(0, Math.floor(g.length / 2))), /SQLite/);
});

test('leerSqlite: un archivo que no es SQLite da error', () => {
  assert.throws(() => I.leerSqlite(new TextEncoder().encode('CREATE TABLE no es una base')), /SQLite/);
  assert.throws(() => I.leerSqlite(new Uint8Array(0)), /SQLite/);
});

test('robustez: ningún trozo inicial del SQL lanza una excepción', () => {
  const sql = fs.readFileSync(path.join(__dirname, '..', 'ejemplos', 'profesores-correos.sql'), 'utf8');
  for (let n = 0; n <= sql.length; n++) {
    const r = I.importarSql(sql.slice(0, n));
    assert.ok(r.error || r.spec, 'longitud ' + n);
  }
});

test('robustez: una .db truncada o con bytes cambiados da un error propio o SQL, nunca otra cosa', () => {
  const sql = fs.readFileSync(path.join(__dirname, '..', 'ejemplos', 'profesores-correos.sql'), 'utf8');
  const bueno = crearDb('r.db', sql, 512);
  let semilla = 7;
  const azar = n => (semilla = (semilla * 1103515245 + 12345) % 2147483648) % n;
  const casos = [];
  for (let n = 0; n < bueno.length; n += 97) casos.push(bueno.slice(0, n));
  for (let k = 0; k < 2000; k++) { const b = bueno.slice(); for (let j = 0; j < 4; j++) b[16 + azar(1100)] = azar(256); casos.push(b); }
  for (const b of casos) {
    let r, error = null;
    try { r = I.leerSqlite(b); } catch (e) { error = e; }
    if (error) assert.match(error.message, /SQLite|tablas/, 'mensaje interno: ' + error.message);
    else assert.equal(typeof r, 'string');
  }
});
