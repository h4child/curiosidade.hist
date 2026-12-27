#!/bin/sh
# usage: chunk.sh k  -> renders 5 s chunk k (skips if exists)
cd /tmp/sv_ws2; export CHROME_PATH=/tmp/chrome-ns.sh
k=$1; t0=$((k*5)); t1=$((k*5+5)); [ $t1 -gt 50 ] && t1=50.53
f=out/petrov_$(printf %02d $k).mp4; mkdir -p out
[ -s $f ] && { echo skip $f; exit 0; }
node tools/render.mjs episodes/petrov/index.html --q "s=1" --crf 22 --out $f.part.mp4 --t0 $t0 --t1 $t1 2>&1 | tail -2 && mv $f.part.mp4 $f && echo done $f
