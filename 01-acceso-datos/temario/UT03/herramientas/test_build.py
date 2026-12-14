import sys; sys.path.insert(0, __import__('os').path.dirname(__file__))
from build import highlight, render_snippet, assemble, expand, construir
import tempfile, pathlib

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
    assert '<title>Chuleta AD · UT03 ORM Hibernate</title>' in out
    assert out.index('INICIO') < out.index('<section>B') < out.index('FIN DE')
    assert '.ln::before' in out and 'const SINONIMOS = `a b`;' in out

def test_nota():
    out = expand('@@nota err | Ojo | texto <code>x</code>\n')
    assert out.startswith('<aside class="note err"><svg aria-hidden="true"')
    assert '<b>Ojo</b><p>texto <code>x</code></p></aside>' in out

def test_xml_etiqueta_con_guion():
    h = highlight('xml', '<uses-permission android:name="x" />')[0]
    assert '<span class="hljs-name">uses-permission</span>' in h

def test_sql_hql():
    h = highlight('sql', "select p from Profesor p where p.ape1 = :apellido and p.nombre = 'l''x' -- c")[0]
    assert '<span class="hljs-keyword">select</span>' in h and '<span class="hljs-keyword">where</span>' in h
    assert '<span class="hljs-variable">:apellido</span>' in h
    assert '<span class="hljs-string">\'l\'\'x\'</span>' in h
    assert '<span class="hljs-comment">-- c</span>' in h

def test_sql_mayusculas_y_posicional():
    h = highlight('sql', 'SELECT COUNT(*) FROM Ciclo c WHERE c.horas > ?1')[0]
    assert '<span class="hljs-keyword">SELECT</span>' in h and '<span class="hljs-keyword">FROM</span>' in h
    assert '<span class="hljs-variable">?1</span>' in h

def test_text_sin_resaltado():
    assert highlight('text', 'a < b & c') == ['a &lt; b &amp; c']

def test_java_text_block():
    a, b, c = highlight('java', 'String q = """\n  select p\n  """;')
    assert 'hljs-string' in b and 'hljs-string' in c

def test_script_incrusta_archivo():
    with tempfile.TemporaryDirectory() as d:
        pathlib.Path(d, 'a.js').write_text('var x = "<b>";\nif (a < b && c) f();\n', encoding='utf-8')
        out = expand('<p>x</p>\n@@script a.js\n<p>y</p>', base=pathlib.Path(d))
        assert out == '<p>x</p>\n<script>\nvar x = "<b>";\nif (a < b && c) f();\n</script>\n<p>y</p>'

def test_script_escapa_cierre_de_script():
    with tempfile.TemporaryDirectory() as d:
        pathlib.Path(d, 'a.js').write_text("var s = '</script>'; var t = '</SCRIPT';", encoding='utf-8')
        out = expand('@@script a.js', base=pathlib.Path(d))
        assert out.count('</script>') == 1 and out.endswith('</script>')
        assert "'<\\/script>'" in out and "'<\\/SCRIPT'" in out

def test_script_inexistente_falla():
    try:
        expand('@@script no-existe.js', base=pathlib.Path(tempfile.gettempdir()))
    except FileNotFoundError:
        return
    raise AssertionError('debería fallar')

def test_assemble_extra_fuera_del_article():
    t = '<title>Plantilla de chuleta</title><style>.a{}\n</style>\n<article>\n<!-- INICIO DE LOS BLOQUES: z -->\n<!-- FIN DE LOS BLOQUES -->\n</article>\n</main>\nconst SINONIMOS = ``;'
    sin = assemble(t, '<section>B</section>', '')
    con = assemble(t, '<section>B</section>', '', extra='<section class="gen">G</section>', css_extra='.gen{x:y}\n')
    assert 'class="gen"' not in sin and '.gen{x:y}' not in sin
    assert con.index('</article>') < con.index('<section class="gen">G</section>') < con.index('</main>')
    assert con.index('.gen{x:y}') < con.index('</style>')

def test_construir_dos_salidas():
    salidas = construir()
    assert set(salidas) == {'chuleta-ad.html', 'chuleta-ad-personal.html'}
    publica, personal = salidas['chuleta-ad.html'], salidas['chuleta-ad-personal.html']
    assert 'GeneradorHibernate' not in publica and 'id="generador"' not in publica and '@@' not in publica
    assert 'GeneradorHibernate' in personal and 'id="generador"' in personal and '@@' not in personal
    # Lo de dentro de <article> (índice y buscador) es idéntico en las dos
    art = lambda h: h[h.index('<article>'):h.index('</article>')]
    assert art(publica) == art(personal)
    assert personal.index('</article>') < personal.index('id="generador"') < personal.index('</main>')

if __name__ == '__main__':
    fails = 0
    for n, f in list(globals().items()):
        if n.startswith('test_'):
            try: f(); print('OK  ', n)
            except Exception as e: fails += 1; print('FAIL', n, repr(e))
    sys.exit(fails)
