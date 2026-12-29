#!/bin/sh
# Cria um episódio no estilo aprovado. Uso: sh ambiente/novo_episodio.sh nome-do-episodio
# Se o repositório já tiver episodios/<nome>/cena/film.js, usa essa cena; senão, começa pelo modelo.
set -e
EP=${1:?uso: novo_episodio.sh nome}; WS=${SV_WS:-/work/sv}; RAIZ=$(cd "$(dirname "$0")/.." && pwd); D=$WS/episodes/$EP
cd "$WS"
[ -f "$D/main.js" ] || node tools/new-episode.mjs "$EP" --with sets/steppe.js > /dev/null
mkdir -p "$D/props"
for f in "$RAIZ"/pecas/*.js; do case $(basename "$f") in aussie.js|sovieticos.js|astronautas.js|segundaguerra.js) cp "$f" "$D/cast/";; *) cp "$f" "$D/props/";; esac; done
CENA=$RAIZ/episodios/$EP/cena; [ -f "$CENA/film.js" ] || CENA=$RAIZ/modelo
cp "$CENA"/*.js "$D/"
# peças do motor (ficam só no ambiente) que a cena ou as peças importam
for i in 1 2 3; do for n in $(grep -ho "\(from\|import(\) *'\./\(props/\)\?[a-z0-9_]*\.js'" "$D/film.js" "$D"/props/*.js | sed "s/.*\///; s/'//"); do [ -f "$D/props/$n" ] || [ ! -f "engine/props/$n" ] || cp "engine/props/$n" "$D/props/"; done; done
for j in roteiro.json timeline.json; do if [ -f "$CENA/$j" ]; then cp "$CENA/$j" "$D/"; fi; done
if [ -f "$CENA/som.py" ]; then cp "$CENA/som.py" "$D/"; else cp "$RAIZ/modelo/som.py" "$D/"; fi
cp "$RAIZ"/ambiente/*.py tools/
echo "Episódio em $D (cena de $CENA)"
