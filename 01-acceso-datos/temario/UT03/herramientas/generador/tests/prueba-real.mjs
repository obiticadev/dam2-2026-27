// Prueba real del generador: para cada ejemplo con <caso>.ejercicio.java,
//   1. copia proyecto/ (sin jdk/, target/, ejemplos/ ni bases) a una carpeta temporal; nunca toca el original;
//   2. coloca los archivos generados (modelo/*.java, hibernate.cfg.xml, Main.java);
//   3. ejecuta el Main generado tal cual (debe compilar y arrancar);
//   4. pone el ejercicio en el cuerpo de main y lo ejecuta dos veces: la 1.ª compara con <caso>.salida.txt
//      y la 2.ª con <caso>.salida2.txt (los datos iniciales no se vuelven a insertar).
// Si hay <caso>.sql, se repite el caso importando la especificación (fase 2) en vez de leer el JSON:
//   «<caso>:sql» importa el script; «<caso>:db» crea la base con PrepararBase, lee su esquema y la usa tal cual.
//   En los dos, como haría el usuario al revisar, se copian del JSON las herramientas, el teclado y la colección y
//   cascada de las relaciones (lo que el SQL no dice). Se comparan con las mismas salidas.
// Uso: node prueba-real.mjs [ruta del proyecto] [carpeta temporal] [caso...]
//   Por defecto, el proyecto de dam2-2026-27-ad-labs junto a este repositorio y una carpeta en el temporal del sistema.
//   Necesita el JDK: jdk/ del proyecto (se pasa como JAVA_HOME) o un JAVA_HOME/PATH con JDK 21.
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';

const aqui = path.dirname(fileURLToPath(import.meta.url));
const require = createRequire(import.meta.url);
const G = require('../generar.js');
const I = require('../importar.js');
const EJ = path.join(aqui, '..', 'ejemplos');

const [argProyecto, argTmp, ...argCasos] = process.argv.slice(2);
const proyecto = path.resolve(argProyecto || path.join(aqui, '../../../../../../../dam2-2026-27-ad-labs/tareas/Examen-14-dic/proyecto'));
const tmp = path.resolve(argTmp || path.join(os.tmpdir(), 'prueba-generador'));
const windows = process.platform === 'win32';
if (!fs.existsSync(path.join(proyecto, 'src/main/java/utils/HibernateUtils.java'))) { console.error('No es el proyecto:', proyecto); process.exit(2); }
if (path.resolve(tmp).startsWith(path.resolve(proyecto))) { console.error('La carpeta temporal no puede estar dentro del proyecto'); process.exit(2); }

const casos = (argCasos.length ? argCasos : fs.readdirSync(EJ).filter(f => f.endsWith('.ejercicio.java')).map(f => f.replace('.ejercicio.java', ''))
  .flatMap(c => fs.existsSync(path.join(EJ, c + '.sql')) ? [c, c + ':sql', c + ':db'] : [c]));
const leer = f => fs.existsSync(f) ? fs.readFileSync(f, 'utf8') : null;
// Quita el SQL de show_sql («Hibernate: ...» hasta el fin de línea), también cuando va pegado a una pregunta sin salto de línea.
const limpiar = s => s.replace(/\r\n/g, '\n').replace(/Hibernate: [^\n]*(\n|$)/g, '').split('\n').map(l => l.trimEnd()).join('\n').trim();

function ejecutar(dir, entrada, clase) {
  const env = { ...process.env };
  if (fs.existsSync(path.join(proyecto, 'jdk', 'bin'))) env.JAVA_HOME = path.join(proyecto, 'jdk');
  const r = windows
    ? spawnSync('cmd.exe', ['/d', '/c', '.\\ejecutar.cmd'].concat(clase || []), { cwd: dir, env, input: entrada || '', encoding: 'utf8', timeout: 300000 })
    : spawnSync('bash', ['ejecutar.sh'].concat(clase || []), { cwd: dir, env, input: entrada || '', encoding: 'utf8', timeout: 300000 });
  return { codigo: r.status, salida: r.stdout || '', error: (r.stderr || '') + (r.error ? String(r.error) : '') };
}

function copiar(caso) {
  const dir = path.join(tmp, caso.replace(':', '-'));
  fs.rmSync(dir, { recursive: true, force: true });
  fs.mkdirSync(dir, { recursive: true });
  const fuera = new Set(['jdk', 'target', 'ejemplos', '.git']);
  fs.cpSync(proyecto, dir, {
    recursive: true,
    filter: src => {
      const rel = path.relative(proyecto, src);
      if (!rel) return true;
      if (fuera.has(rel.split(path.sep)[0])) return false;
      return !/\.db(-journal)?$/.test(rel);
    }
  });
  return dir;
}

function colocar(dir, spec) {
  const modelos = path.join(dir, 'src/main/java/modelo');
  fs.mkdirSync(modelos, { recursive: true });
  for (const f of fs.readdirSync(modelos, { withFileTypes: true })) {
    if (f.isFile() && f.name.endsWith('.java')) fs.rmSync(path.join(modelos, f.name));
  }
  const r = G.generar(spec);
  if (r.errores.length) throw new Error('La especificación tiene errores: ' + JSON.stringify(r.errores));
  for (const a of r.archivos) fs.writeFileSync(path.join(dir, a.ruta), a.contenido, 'utf8');
  return r.archivos;
}

/** Especificación importada de <base>.sql (o del .db creado con él), revisada con lo que el SQL no dice. */
function importada(base, modo, dir) {
  const sql = fs.readFileSync(path.join(EJ, base + '.sql'), 'utf8');
  let texto = sql;
  if (modo === 'db') {
    fs.mkdirSync(path.join(dir, 'datos'), { recursive: true });
    fs.writeFileSync(path.join(dir, 'datos', 'inicial.sql'), sql, 'utf8');
    const r = ejecutar(dir, '', 'PrepararBase');
    if (r.codigo !== 0) throw new Error('PrepararBase falló:\n' + r.salida + r.error);
    texto = I.leerSqlite(new Uint8Array(fs.readFileSync(path.join(dir, 'datos', 'base.db'))));
  }
  const imp = I.importarSql(texto);
  if (imp.error) throw new Error(imp.error);
  const spec = imp.spec, json = JSON.parse(fs.readFileSync(path.join(EJ, base + '.json'), 'utf8'));
  for (const e of spec.entidades) e.herramientas = json.entidades.find(x => x.clase === e.clase).herramientas;
  for (const r of spec.relaciones) Object.assign(r, (({ coleccion, cascada }) => ({ coleccion, cascada }))(json.relaciones.find(x => x.origen === r.origen && x.destino === r.destino)));
  spec.teclado = json.teclado;
  if (modo === 'db' && spec.entidades.some(e => e.datos.length)) throw new Error('Del .db no deben importarse filas');
  return spec;
}

function ponerEjercicio(main, ejercicio) {
  const i = main.indexOf('        try {\n'), j = main.indexOf('        } finally {');
  if (i < 0 || j < i) throw new Error('No se encuentra el cuerpo de main');
  const cuerpo = ejercicio.replace(/\r\n/g, '\n').trimEnd().split('\n').map(l => l ? '            ' + l : '').join('\n');
  return main.slice(0, i) + '        try {\n' + cuerpo + '\n' + main.slice(j);
}

/** Forma del modelo: cada anotación y atributo del ejemplo Autor/Libro aparece igual en lo generado.
 *  Única diferencia admitida (y que se muestra): «nullable = false» en un campo primitivo obligatorio, que es
 *  lo mismo, porque Hibernate ya crea NOT NULL las columnas de tipo primitivo. */
function compararForma(dir) {
  const fallos = [], admitidas = [];
  for (const c of ['Autor', 'Libro']) {
    const orig = fs.readFileSync(path.join(proyecto, 'ejemplos/autores-libros/src/main/java/modelo', c + '.java'), 'utf8').replace(/\/\*[\s\S]*?\*\//g, '');
    const gen = fs.readFileSync(path.join(dir, 'src/main/java/modelo', c + '.java'), 'utf8');
    for (const l of orig.split('\n').map(x => x.replace(/\s*\/\/.*$/, '').trimEnd()).filter(x => /^\s*(@|private |public class|package )/.test(x)))
      if (!gen.split('\n').some(g => g.trimEnd() === l)) {
        if (gen.split('\n').some(g => g.trimEnd().replace(', nullable = false', '') === l)) admitidas.push(c + ': «' + l.trim() + '» lleva además nullable = false');
        else fallos.push(c + ': falta «' + l.trim() + '»');
      }
  }
  for (const a of admitidas) console.log('     diferencia admitida: ' + a);
  return fallos;
}

let fallos = 0;
const ok = (b, msg, detalle) => { console.log((b ? 'OK  ' : 'FAIL') + ' ' + msg); if (!b) { fallos++; if (detalle) console.log(detalle); } };

for (const caso of casos) {
  const [base, modo] = caso.split(':');
  console.log('== ' + caso + ' ==');
  const dir = copiar(caso);
  const spec = modo ? importada(base, modo, dir) : JSON.parse(fs.readFileSync(path.join(EJ, caso + '.json'), 'utf8'));
  colocar(dir, spec);
  if (caso === 'autores-libros') { const f = compararForma(dir); ok(!f.length, 'forma de Autor/Libro igual que en el ejemplo', f.join('\n')); }

  // Main generado tal cual
  let r = ejecutar(dir, '');
  ok(r.codigo === 0, 'Main generado sin tocar: compila y se ejecuta', r.salida + r.error);
  if (r.codigo === 0) console.log('     ' + (limpiar(r.salida) || '(sin salida)').split('\n').join('\n     '));

  // Ejercicio, dos veces sobre la misma base
  let ejercicio = leer(path.join(EJ, base + '.ejercicio.java'));
  if (!ejercicio) continue;
  if (modo === 'db') ejercicio = ejercicio.replace('cargarDatosIniciales();\n', '');   // los datos ya están en la base aportada
  else { fs.rmSync(path.join(dir, 'datos'), { recursive: true, force: true }); fs.mkdirSync(path.join(dir, 'datos')); }
  const mainRuta = path.join(dir, 'src/main/java/programas/Main.java');
  fs.writeFileSync(mainRuta, ponerEjercicio(fs.readFileSync(mainRuta, 'utf8'), ejercicio), 'utf8');
  const entrada = leer(path.join(EJ, base + '.entrada.txt')) || '';
  for (const [n, f] of [[1, 'salida.txt'], [2, 'salida2.txt']]) {
    const esperado = leer(path.join(EJ, base + '.' + f));
    r = ejecutar(dir, entrada);
    const obtenido = limpiar(r.salida);
    if (esperado === null) { ok(r.codigo === 0, `ejecución ${n} (sin salida esperada)`, r.salida + r.error); continue; }
    const igual = r.codigo === 0 && obtenido === limpiar(esperado);
    ok(igual, `ejecución ${n}: salida igual a ${base}.${f}`, igual ? '' : diferencias(limpiar(esperado), obtenido) + (r.codigo !== 0 ? '\n--- stderr ---\n' + r.error.slice(-3000) : ''));
  }
}

function diferencias(a, b) {
  const x = a.split('\n'), y = b.split('\n'), out = [];
  for (let i = 0; i < Math.max(x.length, y.length); i++) if (x[i] !== y[i]) out.push(`  línea ${i + 1}\n    esperado: ${x[i] ?? '(nada)'}\n    obtenido: ${y[i] ?? '(nada)'}`);
  return out.slice(0, 15).join('\n');
}

console.log(`${casos.length} casos, ${fallos} fallos (copias en ${tmp})`);
process.exit(fallos ? 1 : 0);
