#!/bin/bash
# Pose sur la pile locale le Thème résolu v2 du Thème de référence $1 (vecteurs du plugin 1.2.50).
# usage : PLUGIN=../plugin-webisport ./set-theme.sh vert-blanc
V="${PLUGIN:-../../../../../plugin-webisport}/assets/vendor/webisport-design/derivation/vecteurs.json"
python3 -c "import json,sys;d=json.load(open(sys.argv[2]));t=[x for x in d['themes'] if x['id']==sys.argv[1]][0]['theme'];print(json.dumps(t))" "$1" "$V" \
  | docker exec -i webisport-demo-club-1 wp webisport club-theme set -
