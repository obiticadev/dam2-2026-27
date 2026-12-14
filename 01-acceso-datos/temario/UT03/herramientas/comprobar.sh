#!/usr/bin/env bash
# Regenera la chuleta (las dos versiones) y pasa todas las pruebas. jsdom está en ./node_modules.
# La prueba real del generador (compila y ejecuta Java) va aparte: node generador/tests/prueba-real.mjs
set -eo pipefail
export PYTHONIOENCODING=utf-8 PYTHONUTF8=1
cd "$(dirname "$0")"
python -I -X utf8 test_build.py > /dev/null || { python -I -X utf8 test_build.py; exit 1; }
python -I -X utf8 build.py
python -I -X utf8 ../plantilla/ingestar-chuleta-html/validar_chuleta.py ../chuleta-ad.html ../chuleta-ad-personal.html
node probar.mjs ../chuleta-ad.html | tail -1
node probar.mjs ../chuleta-ad-personal.html | tail -1
node --test --test-reporter=dot "generador/tests/*.test.js"
echo "Todo en verde."
