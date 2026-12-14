# Herramientas de la chuleta PMDM (UT03)

Generan `../chuleta-pmdm.html` a partir de `bloques/*.html` y de `otros/Plantilla html/PLANTILLA.html`.

- `bloques/NN-*.html`: fuentes. El código va en crudo entre `@@code LENGUAJE fichero TIPO` y `@@end`
  (LENGUAJE: java, xml, gradle, sh, json; TIPO: file, frag, pseudo, ref; `-` sin nombre de fichero).
  Notas en una línea: `@@nota key|err|ok|go | Título | texto HTML`.
- `python3 -I build.py`: resalta, numera y ensambla la chuleta.
- `python3 -I test_build.py`: pruebas del resaltado y del ensamblado.
- `python3 -I probar.py`: abre la chuleta en Chrome headless (Playwright) y comprueba `consultas.txt`
  (`consulta => id-esperado`, `-` = sin resultados), errores JS y que copiar no arrastra los números de línea.
- `./captura.sh ID [light|dark] [ancho]`: captura `shot.png` del apartado `#ID`.
- Validador del contrato: `python3 ~/.claude/skills/ingestar-chuleta-html/validar_chuleta.py ../chuleta-pmdm.html`.
