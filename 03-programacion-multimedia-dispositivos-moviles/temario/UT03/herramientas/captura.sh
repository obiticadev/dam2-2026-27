#!/bin/bash
# uso: captura.sh ID [tema] → shot.png (copia de la chuleta desplazada a #ID)
H=$(cd "$(dirname "$0")" && pwd); D=$H/../chuleta-pmdm.html
T=${2:-light}
sed "s#</body>#<script>document.documentElement.dataset.theme='$T';addEventListener('load',()=>{const e=document.getElementById('$1');document.querySelector('article').style.transform='translateY(-'+(e.getBoundingClientRect().top-70)+'px)'})</script></body>#" $D > $H/captura.html
~/.cache/ms-playwright/chromium_headless_shell-1259/chrome-headless-shell-linux64/chrome-headless-shell --headless --no-sandbox --window-size=${3:-1280},1000 --run-all-compositor-stages-before-draw --screenshot=$H/shot.png file://$H/captura.html 2>/dev/null
