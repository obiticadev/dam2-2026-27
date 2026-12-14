#!/usr/bin/env bash
# Regenera la chuleta y pasa las tres pruebas. NODE_PATH debe apuntar a un node_modules con jsdom.
set -e
export PYTHONIOENCODING=utf-8 PYTHONUTF8=1
cd "$(dirname "$0")"
python -I -X utf8 test_build.py > /dev/null || { python -I -X utf8 test_build.py; exit 1; }
python -I -X utf8 build.py
python -I -X utf8 ../plantilla/ingestar-chuleta-html/validar_chuleta.py ../chuleta-ad.html
node probar.mjs
