#!/bin/sh
# usage: chunk3.sh episode prefix k total_seconds "quality query"   (skips existing chunks; resumable)
cd /tmp/sv_ws2; export CHROME_PATH=/tmp/chrome-ns.sh
ep=$1; pre=$2; k=$3; tot=$4; q=$5; t0=$((k*5)); t1=$(awk -v a=$t0 -v t=$tot 'BEGIN{b=a+5; if (b>t) b=t; print b}')
f=out/${pre}_$(printf %02d $k).mp4
[ -s $f ] && { echo skip $f; exit 0; }
node tools/render.mjs episodes/$ep/index.html --q "$q" --crf 20 --out $f.part.mp4 --t0 $t0 --t1 $t1 2>&1 | tail -2 && mv $f.part.mp4 $f && echo done $f
