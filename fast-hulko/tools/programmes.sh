#!/bin/sh
# Rebuilds src/js/programmes.js (FAST's bachelor's programmes) from VUT's pages: the programme lists (cs, en) for the names, then every
# programme and specialisation page that tools/programmes.json names, in Czech and English. Check the lines it prints:
# every specialisation must have courses in every semester, and compulsory credits + PV minimums against the total.
set -e
cd "$(dirname "$0")/.."
D=$(mktemp -d)
curl -sfL -o $D/list-cs.html https://www.vut.cz/studenti/programy
curl -sfL -o $D/list-en.html https://www.vut.cz/en/students/programmes
for id in $(python3 -I -c 'import json;print(" ".join(str(p["id"]) for p in json.load(open("tools/programmes.json"))["progs"]))'); do
  curl -sfL -o $D/p$id.html https://www.vut.cz/studenti/programy/program/$id
  curl -sfL -o $D/e$id.html https://www.vut.cz/en/students/programmes/programme/$id
done
for id in $(python3 -I -c 'import json;print(" ".join(sorted({str(i) for p in json.load(open("tools/programmes.json"))["progs"] for s in p.get("specs",[]) for i in s["pages"]})))'); do
  curl -sfL -o $D/o$id.html https://www.vut.cz/studenti/programy/obor/$id
  curl -sfL -o $D/eo$id.html https://www.vut.cz/en/students/programmes/branch/$id
done
python3 -I tools/programmes.py $D tools/programmes.json src/js/programmes.js
rm -rf $D
