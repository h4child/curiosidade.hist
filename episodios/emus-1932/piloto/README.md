# Piloto da Guerra das Emas (11,4 s)

Cinco planos no estilo dos vídeos de exemplo: ninho de metralhadora, estouro das emas, o major e o chapéu, as emas no trigo e a perseguição do caminhão. Sem painel.

Aguardando aprovação do Rodgger. Nenhum vídeo inteiro deve ser feito neste formato antes disso.

## Remontar
1. `sh ambiente/setup.sh` e `node tools/new-episode.mjs emus --add sets/steppe` no motor.
2. Copiar `cena/film.js` e `cena/timeline.json` para a pasta do episódio, `emu.js`, `lewis.js` e `truck30.js` para `props/`, `aussie.js` para `cast/`.
3. Render em pedaços de 1,2 s com `--q "s=.6667&mb=3&mbmax=4&sh=.6"` (720x1280, como os exemplos).
4. `gerar_voz_piloto.py` e `mix_audio_piloto.py` geram a voz (Kokoro) e a mixagem. Os caminhos no topo dos scripts são os da máquina de teste.

## Peças novas reaproveitáveis
- `emu.js`: bando de até 64 emas com ciclo de corrida, pescoço, bico e pálpebras animados.
- `lewis.js`: metralhadora com clarão, traçantes e cápsulas.
- `truck30.js`: caminhão militar aberto de 1930.
- `aussie.js`: major, atirador, municiador e motorista.
