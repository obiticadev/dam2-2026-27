"""Ensambla chuleta-pmdm.html: resalta y numera el código de los bloques y los inserta en la plantilla.
Uso: python3 -I build.py   (fuentes en bloques/*.html, sinonimos.txt)"""
import html, re, sys, pathlib

AQUI = pathlib.Path(__file__).parent
PLANTILLA = AQUI.parents[3] / 'otros/Plantilla html/PLANTILLA.html'   # raíz del repo
DESTINO = AQUI.parent / 'chuleta-pmdm.html'
TITULO = 'Chuleta PMDM · UT03 Android'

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
REGLAS = {'java': (JAVA, '/*', '*/'), 'gradle': (JAVA, '/*', '*/'), 'xml': (XML, '<!--', '-->'), 'sh': (SH, None, None), 'json': (JSON, None, None)}
ETIQ = {'java': ('Java', 'programacion'), 'gradle': ('Gradle (kts)', 'programacion'), 'xml': ('XML', 'marcado'), 'sh': ('Shell', 'programacion'), 'json': ('JSON', 'marcado')}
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
    """Código crudo → lista de líneas HTML resaltadas; los comentarios de bloque se abren y cierran en cada línea."""
    reglas, ini, fin = REGLAS[lang]
    res, dentro = [], False
    for line in src.split('\n'):
        h, i = '', 0
        while True:
            if dentro:
                j = line.find(fin, i)
                if j < 0: h += span('hljs-comment', line[i:]) if line[i:] else ''; break
                h += span('hljs-comment', line[i:j + len(fin)]); i = j + len(fin); dentro = False
            else:
                j = line.find(ini, i) if ini else -1
                # shortcut: no detecta un inicio de comentario dentro de una cadena, basta para estos ejemplos
                if j < 0 or ('//' in line[i:j] and lang != 'xml'): h += lex(line[i:], reglas); break
                h += lex(line[i:j], reglas); i = j; dentro = True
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
expand = lambda s: NOTA.sub(lambda m: nota(*m.groups()), MARCA.sub(lambda m: render_snippet(*m.groups()), s))

CSS = ('.snippet pre code{counter-reset:ln}\n.snippet .ln{counter-increment:ln}\n'
       '.snippet .ln::before{content:counter(ln);display:inline-block;width:2.1em;margin-right:1em;padding-right:.5em;'
       'border-right:1px solid #3a3d44;text-align:right;color:#7d8089;-webkit-user-select:none;user-select:none}\n'
       '@media print{.snippet .ln::before{color:#888;border-right-color:#ccc}}\n')


def assemble(plantilla, bloques, sinonimos):
    out = plantilla.replace('<title>Plantilla de chuleta</title>', f'<title>{TITULO}</title>', 1)
    out = out.replace('</style>', CSS + '</style>', 1)
    out = re.sub(r'(<!-- INICIO DE LOS BLOQUES[^\n]*-->\n)', lambda m: m.group(1) + bloques + '\n', out, count=1)
    return out.replace('const SINONIMOS = ``;', f'const SINONIMOS = `{sinonimos}`;', 1)


if __name__ == '__main__':
    fuentes = sorted((AQUI / 'bloques').glob('*.html'))
    bloques = '\n'.join(expand(f.read_text()) for f in fuentes)
    sin = (AQUI / 'sinonimos.txt').read_text().strip() if (AQUI / 'sinonimos.txt').exists() else ''
    DESTINO.write_text(assemble(PLANTILLA.read_text(), bloques, sin))
    print(f'{DESTINO} ← {len(fuentes)} bloques')
