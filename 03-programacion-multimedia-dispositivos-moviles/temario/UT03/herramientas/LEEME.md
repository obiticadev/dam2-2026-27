# Herramientas de la chuleta PMDM (UT03)

Generan `../chuleta-pmdm.html` a partir de `bloques/*.html` y de `otros/Plantilla html/PLANTILLA.html`.

- `bloques/NN-*.html`: fuentes. El código va en crudo entre `@@code LENGUAJE fichero TIPO` y `@@end`
  (LENGUAJE: java, xml, gradle, sh, json, toml, reglas; TIPO: file, frag, pseudo, ref; `-` sin nombre de fichero).
  Notas en una línea: `@@nota key|err|ok|go | Título | texto HTML`.
  Imágenes en una línea, justo bajo el título del apartado: `@@img fichero | alt | pie HTML | URL de la página oficial`. El fichero es `img/fichero.webp` y se incrusta en base64; para varias pequeñas, enciérralas en `<div class="galeria">`.
- `python3 -I build.py`: resalta, numera y ensambla la chuleta.
- `python3 -I test_build.py`: pruebas del resaltado y del ensamblado.
- `python3 -I probar.py`: abre la chuleta en Chrome headless (Playwright) y comprueba `consultas.txt`
  (`consulta => id-esperado`, `-` = sin resultados), errores JS y que copiar no arrastra los números de línea.
- `./captura.sh ID [light|dark] [ancho]`: captura `shot.png` del apartado `#ID`.
- Validador del contrato: `python3 "../../../../otros/Plantilla html/ingestar-chuleta-html/validar_chuleta.py" ../chuleta-pmdm.html`.
