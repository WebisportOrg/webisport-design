#!/bin/sh
# Refait les captures : sh captures.sh
cd "$(dirname "$0")" || exit 1
for s in 1 2 3 4 5 6 7 8 9; do google-chrome --headless=new --disable-gpu --hide-scrollbars --force-device-scale-factor=1.5 --window-size=1480,1900 --screenshot="$PWD/captures/s$s.png" "file://$PWD/planche.html?s=$s&t=${1:-jaune}" >/dev/null 2>&1; done
python3 - <<'PY'
from PIL import Image, ImageChops
import glob
for f in glob.glob('captures/s?.png'):
    i = Image.open(f).convert('RGB'); b = ImageChops.difference(i, Image.new('RGB', i.size, 'white')).getbbox()
    i.crop((0, 0, i.width, min(i.height, b[3] + 40))).save(f.replace('.png', '.webp'), quality=88)
PY
rm captures/s?.png
