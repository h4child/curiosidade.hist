#!/bin/bash
# Renderiza um episódio em pedaços de 1,2 s, 3 por vez, e junta com o som. Se parar no meio, rode de novo: os pedaços prontos são mantidos.
# Uso: bash ambiente/render.sh nome rascunho|final [versao]     (mude a versão, por exemplo v2, para refazer depois de alterar a cena)
set -e
export EP=${1:?nome} CHROME_PATH=${CHROME_PATH:-/tmp/chrome-ns.sh}; Q=${2:-rascunho}; WS=${SV_WS:-/work/sv}; cd "$WS"
case $Q in rascunho) export QS="${QS:-s=.6667&mb=1}";; final) export QS='s=.6667&mb=3&mbmax=4&sh=.6';; *) echo "use rascunho ou final"; exit 1;; esac
NOME=$EP-$Q${3:+-$3}; export OUT=out/$NOME; mkdir -p "$OUT"
export DUR=$(python3 -c "import json; print(json.load(open('episodes/$EP/timeline.json'))['film_dur'])")
N=$(python3 -c "import math; print(math.ceil(round($DUR/1.2, 4)))")
um() { f=$OUT/$(printf %03d $1).mp4; [ -s $f ] && return 0
  a=$(python3 -c "print(round($1*1.2,3))"); b=$(python3 -c "print(min($DUR, round(($1+1)*1.2,3)))")
  node tools/render.mjs episodes/$EP/index.html --q "$QS" --out $f.part.mp4 --t0 $a --t1 $b --crf 16 > $f.log 2>&1 && mv $f.part.mp4 $f && echo "pedaço $1 pronto"; }
export -f um; seq 0 $((N-1)) | xargs -P 3 -I{} bash -c 'um {}' || true
[ "$(ls $OUT/[0-9][0-9][0-9].mp4 | wc -l)" = "$N" ] || { echo "faltam pedaços; rode de novo"; exit 1; }
for f in $OUT/[0-9][0-9][0-9].mp4; do echo "file '$(basename $f)'"; done > $OUT/lista.txt
S=episodes/$EP/mix.wav; if [ -s $S ]; then SOM="-i $S -map 0:v -map 1:a -c:a aac -b:a 192k"; else SOM=; fi
ffmpeg -v error -y -f concat -safe 0 -i $OUT/lista.txt $SOM -c:v libx264 -crf 19 -preset fast -pix_fmt yuv420p -r 30 -movflags +faststart out/$NOME.mp4
echo "$WS/out/$NOME.mp4"
