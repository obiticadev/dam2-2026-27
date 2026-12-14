// Prueba real del generador: para cada ejemplo con <caso>.ejercicio.java,
//   1. copia proyecto/ (sin jdk/, target/, ejemplos/ ni bases) a una carpeta temporal; nunca toca el original;
//   2. sustituye los modelos de muestra por lo generado (modelo/*.java, hibernate.cfg.xml, Main.java);
//   3. ejecuta el Main generado tal cual (debe compilar y arrancar);
//   4. pone el ejercicio en el cuerpo de main y lo ejecuta dos veces: la 1.ª compara con <caso>.salida.txt
//      y la 2.ª con <caso>.salida2.txt (los datos iniciales no se vuelven a insertar).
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
const EJ = path.join(aqui, '..', 'ejemplos');

const [argProyecto, argTmp, ...argCasos] = process.argv.slice(2);
const proyecto = path.resolve(argProyecto || path.join(aqui, '../../../../../../../dam2-2026-27-ad-labs/tareas/Examen-14-dic/proyecto'));
const tmp = path.resolve(argTmp || path.join(os.tmpdir(), 'prueba-generador'));
const windows = process.platform === 'win32';
if (!fs.existsSync(path.join(proyecto, 'src/main/java/utils/HibernateUtils.java'))) { console.error('No es el proyecto:', proyecto); process.exit(2); }
if (path.resolve(tmp).startsWith(path.resolve(proyecto))) { console.error('La carpeta temporal no puede estar dentro del proyecto'); process.exit(2); }

const casos = (argCasos.length ? argCasos : fs.readdirSync(EJ).filter(f => f.endsWith('.ejercicio.java')).map(f => f.replace('.ejercicio.java', '')));
const leer = f => fs.existsSync(f) ? fs.readFileSync(f, 'utf8') : null;
// Quita el SQL de show_sql («Hibernate: ...» hasta el fin de línea), también cuando va pegado a una pregunta sin salto de línea.
const limpiar = s => s.replace(/\r\n/g, '\n').replace(/Hibernate: [^\n]*(\n|$)/g, '').split('\n').map(l => l.trimEnd()).join('\n').trim();

function ejecutar(dir, entrada) {
  const env = { ...process.env };
  if (fs.existsSync(path.join(proyecto, 'jdk', 'bin'))) env.JAVA_HOME = path.join(proyecto, 'jdk');
  const r = windows
    ? spawnSync('cmd.exe', ['/d', '/c', '.\\ejecutar.cmd'], { cwd: dir, env, input: entrada || '', encoding: 'utf8', timeout: 300000 })
    : spawnSync('bash', ['ejecutar.sh'], { cwd: dir, env, input: entrada || '', encoding: 'utf8', timeout: 300000 });
  return { codigo: r.status, salida: r.stdout || '', error: (r.stderr || '') + (r.error ? String(r.error) : '') };
}

function preparar(caso, spec) {
  const dir = path.join(tmp, caso);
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
  for (const f of fs.readdirSync(path.join(dir, 'src/main/java/modelo'))) fs.rmSync(path.join(dir, 'src/main/java/modelo', f));
  const r = G.generar(spec);
  if (r.errores.length) throw new Error('La especificación tiene errores: ' + JSON.stringify(r.errores));
  for (const a of r.archivos) fs.writeFileSync(path.join(dir, a.ruta), a.contenido, 'utf8');
  return { dir, archivos: r.archivos };
}

function ponerEjercicio(main, ejercicio) {
  const i = main.indexOf('        try {\n'), j = main.indexOf('        } finally {');
  if (i < 0 || j < i) throw new Error('No se encuentra el cuerpo de main');
  const cuerpo = ejercicio.replace(/\r\n/g, '\n').trimEnd().split('\n').map(l => l ? '            ' + l : '').join('\n');
  return main.slice(0, i) + '        try {\n' + cuerpo + '\n' + main.slice(j);
}

/** Forma del proyecto: cada anotación y atributo de la muestra Autor/Libro aparece igual en lo generado.
 *  Única diferencia admitida (y que se muestra): «nullable = false» en un campo primitivo obligatorio, que es
 *  lo mismo, porque Hibernate ya crea NOT NULL las columnas de tipo primitivo. */
function compararForma(dir) {
  const fallos = [], admitidas = [];
  for (const c of ['Autor', 'Libro']) {
    const orig = fs.readFileSync(path.join(proyecto, 'src/main/java/modelo', c + '.java'), 'utf8').replace(/\/\*[\s\S]*?\*\//g, '');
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
  const spec = JSON.parse(fs.readFileSync(path.join(EJ, caso + '.json'), 'utf8'));
  console.log('== ' + caso + ' ==');
  const { dir } = preparar(caso, spec);
  if (caso === 'autores-libros') { const f = compararForma(dir); ok(!f.length, 'forma de Autor/Libro igual que en el proyecto', f.join('\n')); }

  // Main generado tal cual
  let r = ejecutar(dir, '');
  ok(r.codigo === 0, 'Main generado sin tocar: compila y se ejecuta', r.salida + r.error);
  if (r.codigo === 0) console.log('     ' + (limpiar(r.salida) || '(sin salida)').split('\n').join('\n     '));

  // Ejercicio, dos veces sobre la misma base
  const ejercicio = leer(path.join(EJ, caso + '.ejercicio.java'));
  if (!ejercicio) continue;
  fs.rmSync(path.join(dir, 'datos'), { recursive: true, force: true }); fs.mkdirSync(path.join(dir, 'datos'));
  const mainRuta = path.join(dir, 'src/main/java/programas/Main.java');
  fs.writeFileSync(mainRuta, ponerEjercicio(fs.readFileSync(mainRuta, 'utf8'), ejercicio), 'utf8');
  const entrada = leer(path.join(EJ, caso + '.entrada.txt')) || '';
  for (const [n, f] of [[1, 'salida.txt'], [2, 'salida2.txt']]) {
    const esperado = leer(path.join(EJ, caso + '.' + f));
    r = ejecutar(dir, entrada);
    const obtenido = limpiar(r.salida);
    if (esperado === null) { ok(r.codigo === 0, `ejecución ${n} (sin salida esperada)`, r.salida + r.error); continue; }
    const igual = r.codigo === 0 && obtenido === limpiar(esperado);
    ok(igual, `ejecución ${n}: salida igual a ${caso}.${f}`, igual ? '' : diferencias(limpiar(esperado), obtenido) + (r.codigo !== 0 ? '\n--- stderr ---\n' + r.error.slice(-3000) : ''));
  }
}

function diferencias(a, b) {
  const x = a.split('\n'), y = b.split('\n'), out = [];
  for (let i = 0; i < Math.max(x.length, y.length); i++) if (x[i] !== y[i]) out.push(`  línea ${i + 1}\n    esperado: ${x[i] ?? '(nada)'}\n    obtenido: ${y[i] ?? '(nada)'}`);
  return out.slice(0, 15).join('\n');
}

console.log(`${casos.length} casos, ${fallos} fallos (copias en ${tmp})`);
process.exit(fallos ? 1 : 0);
