# Padrão dos vídeos (aprovado por Rodgger)

**Todo vídeo do canal é feito neste padrão.** Só muda se Rodgger pedir. Referências prontas: os cinco vídeos em `episodios/*/*_reels.mp4`, sendo o piloto das emas o que definiu o estilo.

## Visual
- 3D cartoon: bonecos de cabeça redonda grande, pernas de traço, roupa da época e do país, contorno escuro em tudo.
- Cenários em 3D com céu, chão e fundo. Cores vivas e luz quente.
- 1080x1920, 30 fps, com legenda falada branca entre 62% e 76% da altura.
- Nada importante atrás da legenda.

## Cena
- **Sem painel, quadro ou tela** contando a história. Ela acontece no mundo.
- A ação absurda já está acontecendo no primeiro quadro.
- Lugar ou ângulo novo a cada 1,5 a 3 s, pelo menos 4 lugares por vídeo.
- Câmera sempre em movimento, com primeiro plano, meio e fundo. Bonecos nunca em fila, parados.
- O objeto principal (veículo, arma, animal, máquina) é modelado em 3D e aparece grande.
- Uma piada visual atravessa os planos.
- Explicação técnica com raio X, corte ou o objeto se abrindo, nunca com texto.

## Roteiro e som
- Só fatos confirmados em fonte confiável. Falas inventadas são piada, o fato é real.
- Voz Kokoro pt-BR (narrador `pm_alex`), sem ElevenLabs. Fala entre aspas com outra voz e boca sincronizada.
- Perto do fim: **"Curta, comente e siga para os próximos fatos históricos."**, com coração, balão e botão de seguir (`pecas/cta.js`) surgindo junto com a fala.
- A última frase fica incompleta e emenda na primeira, com a mesma imagem (loop).
- Efeitos e música feitos em `som.py`; volume final de -14 LUFS.

## Metas de conferência (`ambiente/confere.py`)
- Movimento mediano 6 ou mais; quadros quase parados até 14%. Se ficar fora, acrescente ação e lugares antes do render final.

## Passo a passo
1. `sh ambiente/setup.sh` monta o ambiente em `/work/sv` (a skill licenciada fica fora deste repositório).
2. Escreva `episodios/<nome>/cena/roteiro.json` (modelo em `modelo/roteiro.json`).
3. `sh ambiente/novo_episodio.sh <nome>`, depois `python3 tools/voz.py episodes/<nome>/roteiro.json` na raiz do ambiente. A voz define o tempo de tudo.
4. Escreva `film.js` e `som.py` a partir do `modelo/` (um plano por lugar, com `pecas/planos.js`).
5. Veja quadros soltos: `node tools/render.mjs episodes/<nome>/index.html --q "s=.4" --stills "0,2,4" --dir qc/x`.
6. `bash ambiente/render.sh <nome> rascunho` e confira com `python3 ambiente/confere.py video.mp4 folha.jpg`.
7. `python3 episodes/<nome>/som.py` e `bash ambiente/render.sh <nome> final` (2 h ou mais; se parar, rode de novo que continua).
8. Guarde `cena/`, o mp4 (abaixo de 50 MB) e o texto para postar (`instagram.md`) em `episodios/<nome>/`, direto na `main`, como h4child.
