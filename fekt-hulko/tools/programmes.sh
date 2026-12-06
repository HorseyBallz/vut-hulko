#!/bin/sh
# Rebuilds src/js/programmes.js (FEKT's twelve bachelor's programmes) from VUT's curriculum pages: downloads each
# programme page (and the specialisation pages of BPC-AUD and BPA-ELE) in Czech and English, then parses them.
# Check the lines it prints: compulsory credits and the PV groups' minima against what each programme page states.
set -e
cd "$(dirname "$0")/.."
D=$(mktemp -d)
for id in 9838 9839 9840 9841 9842 9843 9844 9845 9846 9847 9848 9849; do
  curl -sfL -o $D/p$id.html https://www.vut.cz/studenti/programy/program/$id
  curl -sfL -o $D/e$id.html https://www.vut.cz/en/students/programmes/programme/$id
done
for id in 18303 18304 18307 18308; do
  curl -sfL -o $D/o$id.html https://www.vut.cz/studenti/programy/obor/$id
  curl -sfL -o $D/eo$id.html https://www.vut.cz/en/students/programmes/branch/$id
done
python3 -I tools/programmes.py $D src/js/programmes.js
rm -rf $D
