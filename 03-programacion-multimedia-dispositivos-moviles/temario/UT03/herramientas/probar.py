"""Prueba real en Chrome headless: consultas de consultas.txt (`consulta => id` o `=> -`), errores JS y copia sin números."""
import json, re, subprocess, sys, pathlib, html
sys.path.insert(0, str(pathlib.Path(__file__).parent))
from build import DESTINO
AQUI = pathlib.Path(__file__).parent
CHROME = sorted((pathlib.Path.home() / '.cache/ms-playwright').glob('chromium_headless_shell-*/chrome-headless-shell-linux64/chrome-headless-shell'))[-1]  # la más reciente instalada

casos = [tuple(x.strip() for x in l.split('=>')) for l in (AQUI / 'consultas.txt').read_text().splitlines() if '=>' in l and not l.startswith('#')]
src = DESTINO.read_text()
pre = '<script>window.__err=[];addEventListener("error",e=>__err.push(e.message));</script>'
post = '''<script>setTimeout(()=>{const r={hits:{}};for(const q of %s){try{r.hits[q]=searchSections(q,false).hits.slice(0,3).map(h=>h.n.id)}catch(e){r.hits[q]=['ERR '+e]}}
r.err=__err;r.copia=[...document.querySelectorAll('.snippet pre')].filter(p=>p.innerText.replace(/\\n$/,'')!==p.textContent.replace(/\\n$/,'')).length;
r.ids=[...document.querySelectorAll('[id]')].map(e=>e.id);const o=document.createElement('pre');o.id='__r';o.textContent=JSON.stringify(r);document.body.append(o)},800)</script>''' % json.dumps([q for q, _ in casos])
prueba = AQUI / 'prueba.html'
prueba.write_text(src.replace('<head>', '<head>' + pre, 1).replace('</body>', post + '</body>', 1))
dom = subprocess.run([str(CHROME), '--headless', '--disable-gpu', '--no-sandbox', '--virtual-time-budget=5000', '--dump-dom', prueba.as_uri()], capture_output=True, text=True, timeout=60).stdout
m = re.search(r'<pre id="__r">(.*?)</pre>', dom, re.S)
if not m: print('FAIL sin resultado del navegador'); sys.exit(1)
r = json.loads(html.unescape(m.group(1)))
fallos = 0
for q, esp in casos:
    got = r['hits'][q]
    ok = (not got) if esp == '-' else (got[:1] == [esp])
    if esp != '-' and esp not in r['ids']: ok = False; got = got + ['(ancla no existe)']
    fallos += not ok; print('OK  ' if ok else 'FAIL', f'{q!r:45} → {got}  (esperado {esp})')
for e in r['err']: fallos += 1; print('FAIL error JS:', e)
if r['copia']: fallos += 1; print(f"FAIL {r['copia']} bloques copian distinto de su texto (¿números de línea?)")
print(f'{len(casos)} consultas, {fallos} fallos'); sys.exit(1 if fallos else 0)
