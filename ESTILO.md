# Como fazer um vídeo (estilo aprovado)

## Regras
- Sem painel, quadro ou tela. A história acontece no mundo.
- A ação absurda já está acontecendo no primeiro quadro.
- Lugar ou ângulo novo a cada 1,5 a 3 s, pelo menos 4 lugares por vídeo.
- Câmera sempre em movimento, com primeiro plano, meio e fundo.
- O objeto principal (veículo, arma, animal, máquina) é modelado em 3D e aparece grande.
- Uma piada visual atravessa os planos.
- Fala entre aspas com outra voz e boca sincronizada.
- Legenda entre 62% e 76% da altura; nada importante atrás dela.
- Explicação técnica com raio X, corte ou o objeto se abrindo, nunca com texto.
- Só fatos confirmados em fonte confiável. Falas inventadas são piada, o fato é real.

## Passo a passo
1. `sh ambiente/setup.sh` monta o ambiente em `/work/sv` (a skill licenciada fica fora deste repositório).
2. Escreva `episodios/<nome>/cena/roteiro.json` (modelo em `modelo/roteiro.json`). Perto do fim, antes da frase que emenda no começo, inclua o pedido de curtir, comentar e seguir (ver `LESSONS.md`).
3. `sh ambiente/novo_episodio.sh <nome>`, depois `python3 tools/voz.py episodes/<nome>/roteiro.json` na raiz do ambiente. A voz define o tempo de tudo.
4. Escreva `film.js` (um plano por lugar, com `pecas/planos.js`) e `som.py` (com `ambiente/sons.py`).
5. Veja quadros soltos: `node tools/render.mjs episodes/<nome>/index.html --q "s=.4" --stills "0,2,4" --dir qc/x`.
6. `bash ambiente/render.sh <nome> rascunho`, confira com `python3 ambiente/confere.py video.mp4 folha.jpg`.
7. `python3 episodes/<nome>/som.py` e `bash ambiente/render.sh <nome> final`.
8. Guarde `cena/`, o mp4 e o kit de publicação em `episodios/<nome>/`, direto na `main`, como h4child.
