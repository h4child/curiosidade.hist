#!/bin/sh
# usage: chunk2.sh episode_dir out_prefix k total_seconds
cd /tmp/sv_ws2; export CHROME_PATH=/tmp/chrome-ns.sh
ep=$1; pre=$2; k=$3; tot=$4; t0=$((k*5)); t1=$((k*5+5)); [ $t1 -gt $tot ] && t1=$tot
f=out/${pre}_$(printf %02d $k).mp4
[ -s $f ] && { echo skip $f; exit 0; }
node tools/render.mjs episodes/$ep/index.html --q "s=1" --crf 22 --out $f.part.mp4 --t0 $t0 --t1 $t1 2>&1 | tail -2 && mv $f.part.mp4 $f && echo done $f
