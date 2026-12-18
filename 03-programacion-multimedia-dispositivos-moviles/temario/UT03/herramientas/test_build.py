import sys; sys.path.insert(0, __import__('os').path.dirname(__file__))
from build import highlight, render_snippet, assemble, expand
import build

def test_escapa_genericos_y_and():
    h = '\n'.join(highlight('java', 'List<String> a = x && y;'))
    assert '&lt;' in h and '&amp;&amp;' in h and '<String>' not in h

def test_cadena_con_barras_y_comentario():
    h = highlight('java', 'String u = "http://x"; // c')[0]
    assert '<span class="hljs-string">"http://x"</span>' in h
    assert '<span class="hljs-comment">// c</span>' in h

def test_comentario_multilinea_por_linea():
    a, b = highlight('java', '/* a\nb */ int x;')
    assert a == '<span class="hljs-comment">/* a</span>'
    assert b.startswith('<span class="hljs-comment">b */</span>')
    assert '<span class="hljs-keyword">int</span>' in b

def test_anotacion_y_llamada():
    h = highlight('java', '@Override void f() { g(1); }')[0]
    assert '<span class="hljs-meta">@Override</span>' in h
    assert '<span class="hljs-title function_">g</span>' in h
    assert '<span class="hljs-number">1</span>' in h

def test_xml():
    h = highlight('xml', '<TextView android:id="@+id/t" />')[0]
    assert '<span class="hljs-name">TextView</span>' in h
    assert '<span class="hljs-attr">android:id</span>' in h
    assert '<span class="hljs-string">"@+id/t"</span>' in h
    a, b = highlight('xml', '<!-- x\ny -->')
    assert 'hljs-comment' in a and 'hljs-comment' in b

def test_marca_nombres_genericos():
    s = render_snippet('java', '-', 'frag', 'TuModelo m = new TuModelo(tu_texto); i.putExtra("tu_clave", TU_EXTRA); int tuyo = 1;')
    assert s.count('<span class="ph">') == 5
    assert '<span class="ph">tu_clave</span>' in s and 'tuyo' in s and '<span class="ph">tuyo' not in s

def test_numeracion_una_ln_por_linea():
    s = render_snippet('java', 'A.java', 'file', 'a\nb\nc')
    assert s.count('class="ln"') == 3
    assert 'figure class="snippet is-file"' in s and '<span class="fname">A.java</span>' in s

def test_expand_marcador():
    out = expand('<p>x</p>\n@@code xml - frag\n<a/>\n@@end\n')
    assert '@@' not in out and 'class="snippet"' in out and 'fname' not in out

def test_assemble():
    t = '<title>Plantilla de chuleta</title><style>.snippet code{x}\n</style>\n<!-- INICIO DE LOS BLOQUES: z -->\n<!-- FIN DE LOS BLOQUES -->\nconst SINONIMOS = ``;'
    out = assemble(t, '<section>B</section>', 'a b')
    assert '<title>Chuleta PMDM · UT03 Android</title>' in out
    assert out.index('INICIO') < out.index('<section>B') < out.index('FIN DE')
    assert '.ln::before' in out and 'const SINONIMOS = `a b`;' in out

def test_nota():
    out = expand('@@nota err | Ojo | texto <code>x</code>\n')
    assert out.startswith('<aside class="note err"><svg aria-hidden="true"')
    assert '<b>Ojo</b><p>texto <code>x</code></p></aside>' in out

def test_xml_etiqueta_con_guion():
    h = highlight('xml', '<uses-permission android:name="x" />')[0]
    assert '<span class="hljs-name">uses-permission</span>' in h

def test_imagen_incrustada():
    import base64, pathlib, tempfile
    with tempfile.TemporaryDirectory() as d:
        (pathlib.Path(d) / 'img').mkdir(); (pathlib.Path(d) / 'img' / 'x.webp').write_bytes(b'RIFF')
        viejo, build.AQUI = build.AQUI, pathlib.Path(d)
        try: h = expand('@@img x | Un toast | Pie <code>Toast</code> | https://d.a/t')
        finally: build.AQUI = viejo
    assert h.startswith('<figure class="ilustracion doc"><img src="data:image/webp;base64,' + base64.b64encode(b'RIFF').decode())
    assert 'alt="Un toast"' in h and '<figcaption>Pie <code>Toast</code> <a href="https://d.a/t">' in h

def test_barra_asterisco_en_cadena_no_abre_comentario():
    a, b = highlight('java', 'f.launch(new String[]{"audio/*"}); // tipo "x/*"\nint y;')
    assert '<span class="hljs-string">"audio/*"</span>' in a and '<span class="hljs-comment">// tipo "x/*"</span>' in a
    assert b == '<span class="hljs-keyword">int</span> y;'
    assert highlight('java', 's = "a"; /* c */ int z;')[0].startswith('s = <span class="hljs-string">"a"</span>; <span class="hljs-comment">/* c */</span>')

def test_toml_y_reglas_firestore():
    h = '\n'.join(highlight('toml', '[versions]\nfirebaseBom = "35.3.0"  # BoM'))
    assert '<span class="hljs-section">[versions]</span>' in h
    assert '<span class="hljs-attr">firebaseBom</span>' in h and '<span class="hljs-string">"35.3.0"</span>' in h
    assert '<span class="hljs-comment"># BoM</span>' in h
    assert '<span class="lang marcado">TOML</span>' in render_snippet('toml', 'gradle/libs.versions.toml', 'frag', 'a = 1')
    assert '<span class="lang programacion">Reglas de Firestore</span>' in render_snippet('reglas', '-', 'ref', 'allow read;')

if __name__ == '__main__':
    fails = 0
    for n, f in list(globals().items()):
        if n.startswith('test_'):
            try: f(); print('OK  ', n)
            except Exception as e: fails += 1; print('FAIL', n, repr(e))
    sys.exit(fails)
