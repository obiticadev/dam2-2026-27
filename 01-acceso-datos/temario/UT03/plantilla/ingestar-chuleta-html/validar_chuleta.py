#!/usr/bin/env python3
"""Comprueba que una chuleta creada con PLANTILLA.html cumple el contrato de SKILL.md.

Uso: python3 validar_chuleta.py CHULETA.html [...]
Solo usa la biblioteca estándar. Sale con 1 si hay errores; los avisos no bloquean.
No sustituye a abrir la chuleta en el navegador: revisa la estructura, no la búsqueda.
"""
import re
import sys
import unicodedata
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import unquote

VOID = {"area", "base", "br", "col", "embed", "hr", "img", "input", "link", "meta", "source", "track", "wbr"}
HEADINGS = {"h2", "h3", "h4"}
INICIO = "<!-- INICIO DE LOS BLOQUES"
FIN = "<!-- FIN DE LOS BLOQUES -->"


class Node:
    def __init__(self, tag, attrs, parent, line):
        self.tag, self.attrs, self.parent, self.line = tag, dict(attrs), parent, line
        self.children, self.text = [], []

    @property
    def classes(self):
        return set((self.attrs.get("class") or "").split())

    def elements(self):
        return [c for c in self.children if isinstance(c, Node)]

    def walk(self):
        for c in self.elements():
            yield c
            yield from c.walk()

    def content(self):
        return "".join(c if isinstance(c, str) else c.content() for c in self.children)


class Tree(HTMLParser):
    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.root = self.cur = Node("#doc", {}, None, 0)

    def handle_starttag(self, tag, attrs):
        node = Node(tag, attrs, self.cur, self.getpos()[0])
        self.cur.children.append(node)
        if tag not in VOID:
            self.cur = node

    def handle_startendtag(self, tag, attrs):
        self.cur.children.append(Node(tag, attrs, self.cur, self.getpos()[0]))

    def handle_endtag(self, tag):
        node = self.cur
        while node is not self.root and node.tag != tag:
            node = node.parent
        if node is not self.root:
            self.cur = node.parent

    def handle_data(self, data):
        self.cur.children.append(data)


def plain(s):
    return "".join(c for c in unicodedata.normalize("NFD", s) if not unicodedata.combining(c))


def check(path):
    errors, warnings = [], []
    err = lambda line, msg: errors.append(f"{path}:{line}: {msg}")
    warn = lambda line, msg: warnings.append(f"{path}:{line}: {msg}")
    source = path.read_text(encoding="utf-8")

    if source.count(INICIO) != 1 or source.count(FIN) != 1:
        err(0, "debe haber exactamente un comentario INICIO y uno FIN DE LOS BLOQUES")
    elif source.index(INICIO) > source.index(FIN):
        err(0, "el comentario INICIO aparece después de FIN")

    tree = Tree()
    tree.feed(source)
    nodes = list(tree.root.walk())
    article = next((n for n in nodes if n.tag == "article"), None)
    if article is None:
        err(0, "no hay <article>")
        return errors, warnings
    blocks = [n for n in article.elements() if n.tag == "section" and "block" in n.classes]

    title = next((n.content().strip() for n in nodes if n.tag == "title"), "")
    if blocks and title == "Plantilla de chuleta":
        err(0, "cambia el <title>: sigue siendo «Plantilla de chuleta»")

    # Anclas únicas
    ids = {}
    for n in nodes:
        if "id" in n.attrs:
            i = n.attrs["id"]
            if i in ids:
                err(n.line, f"id repetido «{i}» (ya en la línea {ids[i]})")
            ids.setdefault(i, n.line)

    # Bloques y encabezados
    for b in blocks:
        kids = b.elements()
        h2s = [k for k in kids if k.tag == "h2"]
        if not kids or kids[0].tag != "h2" or len(h2s) != 1:
            err(b.line, "cada section.block debe empezar por un único h2")
    for n in article.walk():
        if n.tag in HEADINGS:
            if not (n.parent.tag == "section" and "block" in n.parent.classes):
                err(n.line, f"<{n.tag}> «{n.content().strip()[:40]}» debe ser hijo directo de section.block, si no el índice y el buscador no lo ven")
            if not n.attrs.get("id"):
                warn(n.line, f"<{n.tag}> «{n.content().strip()[:40]}» sin id: no saldrá en el índice ni en la búsqueda por apartados")
            elif not re.fullmatch(r"[a-z0-9]+(-[a-z0-9]+)*", n.attrs["id"]):
                warn(n.line, f"id «{n.attrs['id']}» no es un slug en minúsculas sin tildes")
            for k in n.walk():
                if k.tag in {"a", "button", "input", "details"}:
                    err(n.line, f"<{n.tag}> contiene <{k.tag}>; los títulos se reutilizan en índice y resultados")

    # Apartados vacíos: un encabezado seguido de otro de igual o mayor nivel sin contenido
    for b in blocks:
        kids = [k for k in b.children if isinstance(k, Node) or k.strip()]
        for a, nxt in zip(kids, kids[1:] + [None]):
            if isinstance(a, Node) and a.tag in {"h3", "h4"}:
                if nxt is None or (isinstance(nxt, Node) and nxt.tag in HEADINGS and nxt.tag <= a.tag):
                    warn(a.line, f"apartado vacío «{a.content().strip()[:40]}»")

    # Enlaces internos y recursos externos
    for n in nodes:
        h = n.attrs.get("href")
        if h and h.startswith("#") and len(h) > 1 and unquote(h[1:]) not in ids:
            err(n.line, f"enlace roto {h}")
        for attr in ("src", "href", "data", "poster"):
            v = (n.attrs.get(attr) or "").strip()
            if re.match(r"(https?:)?//", v) and not (n.tag == "a" and attr == "href"):
                err(n.line, f"<{n.tag} {attr}> carga un recurso externo; la chuleta debe funcionar sin red")
        if n.tag == "style" and re.search(r"(@import|url\()\s*['\"]?(https?:)?//", n.content()):
            err(n.line, "el CSS carga un recurso externo")

    # Mapas de tareas
    for t in article.walk():
        if t.tag == "table" and t.attrs.get("data-busqueda") == "mapa":
            links = [a for a in t.walk() if a.tag == "a"]
            if not links:
                err(t.line, "la tabla data-busqueda=\"mapa\" no enlaza a ningún apartado")
            for a in links:
                if not (a.attrs.get("href") or "").startswith("#"):
                    err(a.line, "las filas del mapa deben enlazar a anclas internas")
    if blocks and not any(n.attrs.get("data-busqueda") == "entrada" for n in article.walk()):
        warn(article.line, "ningún encabezado con data-busqueda=\"entrada\": una búsqueda sin resultados no ofrecerá rutas")

    # Código y notas
    for f in article.walk():
        if f.tag == "figure" and "snippet" in f.classes:
            kids = f.elements()
            ok = len(kids) == 2 and kids[0].tag == "figcaption" and kids[1].tag == "pre" \
                and [k.tag for k in kids[1].elements()] == ["code"]
            if not ok:
                err(f.line, "figure.snippet debe ser figcaption + pre > code")
            elif not any("lang" in k.classes for k in kids[0].walk()):
                warn(f.line, "figure.snippet sin .lang en el figcaption")
        if f.tag == "aside" and "note" in f.classes:
            tags = [k.tag for k in f.elements()]
            if tags[:3] != ["svg", "b", "p"] or f.elements()[0].attrs.get("aria-hidden") != "true":
                err(f.line, "aside.note debe ser svg[aria-hidden=\"true\"] + b + p")

    # Sinónimos
    m = re.search(r"const SINONIMOS = `([^`]*)`", source)
    if not m:
        err(0, "no se encuentra const SINONIMOS")
    else:
        seen = {}
        for line in m.group(1).splitlines():
            words = line.split()
            if not words:
                continue
            if len(words) < 2:
                warn(0, f"SINONIMOS: el grupo «{line.strip()}» tiene una sola palabra")
            for w in words:
                if w != plain(w).lower():
                    err(0, f"SINONIMOS: «{w}» debe ir en minúsculas y sin tildes")
                if w in seen:
                    warn(0, f"SINONIMOS: «{w}» aparece en dos grupos («{seen[w]}» y «{line.strip()}»)")
                seen[w] = line.strip()

    if not blocks:
        warnings.append(f"{path}: sin bloques todavía (correcto solo para la plantilla vacía)")
    return errors, warnings


def main():
    if len(sys.argv) < 2:
        sys.exit(__doc__.strip())
    failed = False
    for arg in sys.argv[1:]:
        path = Path(arg)
        errors, warnings = check(path)
        for e in errors:
            print("ERROR", e)
        for w in warnings:
            print("AVISO", w)
        failed |= bool(errors)
        print(f"{path}: {len(errors)} errores, {len(warnings)} avisos")
    sys.exit(1 if failed else 0)


if __name__ == "__main__":
    main()
