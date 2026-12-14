// Prueba la búsqueda real de chuleta-ad.html sin abrir ningún navegador: carga la página en jsdom,
// ejecuta su searchSections() con cada línea de consultas.txt («consulta => id» o «consulta => -»)
// y comprueba también errores de JavaScript, anclas inexistentes y enlaces internos rotos.
// Uso: node probar.mjs [archivo]   (por defecto ../chuleta-ad.html; jsdom se resuelve desde ./node_modules o NODE_PATH)
import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { fileURLToPath, pathToFileURL } from 'node:url';
import path from 'node:path';

const aqui = path.dirname(fileURLToPath(import.meta.url));
const require = createRequire(import.meta.url);
let JSDOM, VirtualConsole;
try { ({ JSDOM, VirtualConsole } = require('jsdom')); }
catch { ({ JSDOM, VirtualConsole } = require(require.resolve('jsdom', { paths: (process.env.NODE_PATH || '').split(path.delimiter) }))); }

const archivo = path.resolve(aqui, process.argv[2] || path.join('..', 'chuleta-ad.html'));
const html = readFileSync(archivo, 'utf8');
const casos = readFileSync(path.join(aqui, 'consultas.txt'), 'utf8').split(/\r?\n/)
  .filter(l => l.includes('=>') && !l.startsWith('#')).map(l => l.split('=>').map(s => s.trim()));

const errores = [];
const vc = new VirtualConsole();
vc.on('jsdomError', e => errores.push(String(e.message || e)));
vc.on('error', e => errores.push(String(e)));
const dom = new JSDOM(html, {
  runScripts: 'dangerously', pretendToBeVisual: true, virtualConsole: vc,
  url: pathToFileURL(archivo).href,
  beforeParse(w) {
    w.matchMedia = q => ({ matches: false, media: q, addEventListener() {}, removeEventListener() {}, addListener() {}, removeListener() {} });
    w.scrollTo = () => {};
    w.Element.prototype.scrollIntoView = () => {};
    w.addEventListener('error', e => errores.push(e.message));
  }
});
const w = dom.window;
await new Promise(r => setTimeout(r, 300));

let fallos = 0;
const ids = new Set([...w.document.querySelectorAll('[id]')].map(e => e.id));
for (const [q, esp] of casos) {
  let got;
  try { got = w.searchSections(q, false).hits.slice(0, 3).map(h => h.n.id); }
  catch (e) { got = ['ERR ' + e.message]; }
  let ok = esp === '-' ? got.length === 0 : got[0] === esp;
  if (esp !== '-' && !ids.has(esp)) { ok = false; got.push('(ancla no existe)'); }
  if (!ok) fallos++;
  console.log(ok ? 'OK  ' : 'FAIL', JSON.stringify(q).padEnd(48), '→', JSON.stringify(got), esp === got[0] ? '' : `(esperado ${esp})`);
}
for (const a of w.document.querySelectorAll('article a[href^="#"]')) {
  const id = decodeURIComponent(a.getAttribute('href').slice(1));
  if (!ids.has(id)) { fallos++; console.log('FAIL enlace roto:', '#' + id, '«' + a.textContent.trim() + '»'); }
}
for (const e of errores) { fallos++; console.log('FAIL error JS:', e); }
console.log(`${path.basename(archivo)}: ${casos.length} consultas, ${fallos} fallos`);
w.close();
process.exit(fallos ? 1 : 0);
