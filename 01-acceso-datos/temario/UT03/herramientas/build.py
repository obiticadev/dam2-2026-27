"""Ensambla la chuleta: resalta y numera el código de los bloques y los inserta en la plantilla.
Produce dos archivos: chuleta-ad.html (para compartir, sin generador) y chuleta-ad-personal.html
(con el generador de entregables al final, fuera de <article>: no entra en el índice ni en el buscador).
Uso: python3 -I build.py   (fuentes en bloques/*.html, sinonimos.txt y generador/)"""
import html, re, sys, pathlib

AQUI = pathlib.Path(__file__).parent
PLANTILLA = AQUI.parent / 'plantilla/PLANTILLA.html'   # copia local del proyecto de plantilla
DESTINO = AQUI.parent / 'chuleta-ad.html'
PERSONAL = AQUI.parent / 'chuleta-ad-personal.html'
GENERADOR = AQUI / 'generador'
TITULO = 'Chuleta AD · UT03 ORM Hibernate'

esc = lambda s: html.escape(s, quote=False)
span = lambda cls, s: f'<span class="{cls}">{esc(s)}</span>'

KW = set('abstract boolean break byte case catch char class continue default do double else enum extends final finally float for if implements import instanceof int interface long new package private protected public return short static super switch synchronized this throw throws try void volatile while var val fun'.split())
LIT = set('true false null'.split())
JAVA = [  # (regex, clase o función)
    (r'//.*', 'hljs-comment'),
    (r'"(?:\\.|[^"\\])*"', 'hljs-string'),
    (r"'(?:\\.|[^'\\])*'", 'hljs-string'),
    (r'@[A-Za-z_]\w*', 'hljs-meta'),
    (r'\b\d+(?:\.\d+)?[fFLd]?\b', 'hljs-number'),
    (r'[A-Za-z_]\w*(?=\s*\()', lambda m: 'hljs-keyword' if m in KW else 'hljs-title function_'),
    (r'[A-Za-z_]\w*', lambda m: 'hljs-keyword' if m in KW else 'hljs-literal' if m in LIT else 'hljs-type' if m[0].isupper() and not m.isupper() else None),
]
XML = [
    (r'<\?.*?\?>', 'hljs-meta'),
    (r'</?[\w.:-]+', 'TAG'),
    (r'/?>', 'hljs-tag'),
    (r'[\w.:-]+(?==)', 'hljs-attr'),
    (r'"[^"]*"', 'hljs-string'),
]
SH = [
    (r'#.*', 'hljs-comment'),
    (r'"[^"]*"|\'[^\']*\'', 'hljs-string'),
    (r'(?:(?<=^)|(?<=\| )|(?<=&& ))(?:sudo|curl|npm|npx|json-server|dnf|cd|mkdir|echo|cat)\b', 'hljs-built_in'),
    (r'\s--?[\w-]+', 'hljs-attr'),
]
JSON = [
    (r'"[^"]*"(?=\s*:)', 'hljs-attr'),
    (r'"[^"]*"', 'hljs-string'),
    (r'-?\b\d+(?:\.\d+)?\b', 'hljs-number'),
    (r'\b(?:true|false|null)\b', 'hljs-literal'),
]
SQLKW = set('select from where and or not in is null like between order by group having asc desc distinct as join inner left right outer full on fetch update set delete insert into values count sum avg min max upper lower concat trim substring length abs sqrt exists all any some case when then else end new with'.split())
SQL = [
    (r'--.*', 'hljs-comment'),
    (r"'(?:''|[^'])*'", 'hljs-string'),
    (r':[A-Za-z_]\w*|\?\d*', 'hljs-variable'),
    (r'\b\d+(?:\.\d+)?(?:E\d+)?[LFD]?\b', 'hljs-number'),
    (r'[A-Za-z_]\w*', lambda m: 'hljs-keyword' if m.lower() in SQLKW else 'hljs-type' if m[0].isupper() and not m.isupper() else None),
]
REGLAS = {'java': (JAVA, [('/*', '*/', 'hljs-comment'), ('"""', '"""', 'hljs-string')]), 'xml': (XML, [('<!--', '-->', 'hljs-comment')]),
          'sql': (SQL, [('/*', '*/', 'hljs-comment')]), 'json': (JSON, []), 'text': ([], [])}
ETIQ = {'java': ('Java', 'programacion'), 'xml': ('XML', 'marcado'), 'sql': ('HQL / SQL', 'programacion'), 'json': ('JSON', 'marcado'), 'text': ('Texto', 'marcado')}
KIND = {'file': 'Archivo completo', 'frag': 'Fragmento', 'pseudo': 'Pseudocódigo', 'ref': 'Referencia'}


def lex(line, reglas):
    out, i, plain = [], 0, ''
    rx = [(re.compile(r), c) for r, c in reglas]
    while i < len(line):
        for r, c in rx:
            m = r.match(line, i)
            if m and m.end() > i:
                t = m.group(0)
                cls = c(t) if callable(c) else c
                if out is not None and plain: out.append(esc(plain)); plain = ''
                if cls == 'TAG':
                    p = 2 if t.startswith('</') else 1
                    out.append(span('hljs-tag', t[:p]) + span('hljs-name', t[p:]))
                else:
                    out.append(span(cls, t) if cls else esc(t))
                i = m.end(); break
        else:
            plain += line[i]; i += 1
    if plain: out.append(esc(plain))
    return ''.join(out)


def highlight(lang, src):
    """Código crudo → lista de líneas HTML resaltadas. Los tramos multilínea (comentarios de bloque,
    bloques de texto Java) se cierran y reabren en cada línea para que cada .ln sea HTML válido."""
    reglas, pares = REGLAS[lang]
    res, dentro = [], None          # dentro = (fin, clase) del tramo multilínea abierto
    for line in src.split('\n'):
        h, i = '', 0
        while True:
            if dentro:
                fin, cls = dentro
                j = line.find(fin, i)
                if j < 0: h += span(cls, line[i:]) if line[i:] else ''; break
                h += span(cls, line[i:j + len(fin)]); i = j + len(fin); dentro = None
            else:
                # inicio de tramo más cercano; se ignora si antes hay un comentario de línea (// o --)
                cands = [(line.find(a, i), a, b, c) for a, b, c in pares if line.find(a, i) >= 0]
                if not cands: h += lex(line[i:], reglas); break
                j, a, b, c = min(cands)
                antes = line[i:j]
                if ('//' in antes and lang == 'java') or ('--' in antes and lang == 'sql'): h += lex(line[i:], reglas); break
                h += lex(antes, reglas)
                k = line.find(b, j + len(a))   # ¿se cierra en la misma línea?
                if k >= 0: h += span(c, line[j:k + len(b)]); i = k + len(b)
                else: h += span(c, line[j:]); dentro = (b, c); break
        res.append(h)
    return res


def render_snippet(lang, fname, kind, src):
    nombre, tipo = ETIQ[lang]
    lineas = ''.join(f'<span class="ln">{l}</span>\n' for l in highlight(lang, src)).rstrip('\n')
    cls = {'file': ' is-file', 'pseudo': ' is-pseudo', 'ref': ' is-ref'}.get(kind, '')
    fn = f'<span class="fname">{esc(fname)}</span>' if fname != '-' else ''
    return (f'<figure class="snippet{cls}">\n  <figcaption><span class="lang {tipo}">{nombre}</span>{fn}'
            f'<span class="kind k-{kind}">{KIND[kind]}</span></figcaption>\n  <pre><code>{lineas}</code></pre>\n</figure>')


MARCA = re.compile(r'^@@code (\w+) (\S+) (\w+)\n(.*?)\n@@end$', re.S | re.M)
ICONO = {'key': '<circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16v.5"/>', 'err': '<path d="M12 3 2 21h20Z"/><path d="M12 10v5M12 18v.5"/>',
         'ok': '<circle cx="12" cy="12" r="9"/><path d="m8 12 3 3 5-6"/>', 'go': '<circle cx="12" cy="12" r="9"/><path d="M8 12h8M13 8l4 4-4 4"/>'}
NOTA = re.compile(r'^@@nota (key|err|ok|go) \| (.*?) \| (.*)$', re.M)
nota = lambda t, b, p: (f'<aside class="note {t}"><svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" '
                        f'stroke-linecap="round" stroke-linejoin="round">{ICONO[t]}</svg><b>{b}</b><p>{p}</p></aside>')
SCRIPT = re.compile(r'^@@script (\S+)$', re.M)


def script(ruta, base):
    """<script> con el contenido de un .js (ruta relativa a base). «</script» se escribe «<\\/script» para no cerrar la etiqueta."""
    codigo = (base / ruta).read_text(encoding='utf-8').rstrip('\n')
    return '<script>\n' + re.sub(r'</(script)', r'<\\/\1', codigo, flags=re.I) + '\n</script>'


def expand(s, base=AQUI):
    s = NOTA.sub(lambda m: nota(*m.groups()), MARCA.sub(lambda m: render_snippet(*m.groups()), s))
    return SCRIPT.sub(lambda m: script(m.group(1), base), s)


CSS = ('.snippet pre code{counter-reset:ln}\n.snippet .ln{counter-increment:ln}\n'
       '.snippet .ln::before{content:counter(ln);display:inline-block;width:2.1em;margin-right:1em;padding-right:.5em;'
       'border-right:1px solid #3a3d44;text-align:right;color:#7d8089;-webkit-user-select:none;user-select:none}\n'
       '@media print{.snippet .ln::before{color:#888;border-right-color:#ccc}}\n')


def assemble(plantilla, bloques, sinonimos, extra='', css_extra=''):
    """extra: HTML que va después de </article> (fuera del índice y del buscador); css_extra: su estilo."""
    out = plantilla.replace('<title>Plantilla de chuleta</title>', f'<title>{TITULO}</title>', 1)
    out = out.replace('</style>', CSS + css_extra + '</style>', 1)
    out = re.sub(r'(<!-- INICIO DE LOS BLOQUES[^\n]*-->\n)', lambda m: m.group(1) + bloques + '\n', out, count=1)
    if extra:
        if '</article>\n</main>' not in out: raise ValueError('la plantilla no tiene </article> seguido de </main>')
        out = out.replace('</article>\n</main>', '</article>\n' + extra + '\n</main>', 1)
    return out.replace('const SINONIMOS = ``;', f'const SINONIMOS = `{sinonimos}`;', 1)


def construir():
    """{nombre de archivo: HTML} de las dos versiones."""
    fuentes = sorted((AQUI / 'bloques').glob('*.html'))
    bloques = '\n'.join(expand(f.read_text(encoding='utf-8')) for f in fuentes)
    sin = (AQUI / 'sinonimos.txt').read_text(encoding='utf-8').strip() if (AQUI / 'sinonimos.txt').exists() else ''
    plantilla = PLANTILLA.read_text(encoding='utf-8')
    generador = expand((GENERADOR / 'generador.html').read_text(encoding='utf-8')).rstrip('\n')
    css = (GENERADOR / 'generador.css').read_text(encoding='utf-8')
    return {DESTINO.name: assemble(plantilla, bloques, sin),
            PERSONAL.name: assemble(plantilla, bloques, sin, extra=generador, css_extra=css)}


if __name__ == '__main__':
    for nombre, html_ in construir().items():
        (AQUI.parent / nombre).write_text(encoding='utf-8', newline='\n', data=html_)
        print(f'{AQUI.parent / nombre} ({len(html_) // 1024} KB)')
