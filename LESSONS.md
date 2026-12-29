# Lições dos vídeos (ciclo: analisar, aplicar no próximo)

## REGRA PRINCIPAL (Rodgger, 27/12/2026): o formato "painel na sala" foi rejeitado
Rodgger comparou os quatro primeiros vídeos (Petrov, Arkhipov, Apollo 13, Mincemeat) com os exemplos do Instagram e disse: "Está apenas um cenário, está muito longe de algo parecido". As regras abaixo **valem sobre as lições antigas** deste arquivo quando houver conflito.

**Proibido**
- Painel, quadro, lousa ou tela na parede contando a história.
- Bonecos em fila, parados, de frente para a câmera.
- O vídeo inteiro em um só cenário.

**Obrigatório**
- A história acontece no mundo: se o texto fala de tiros, a metralhadora atira; se fala de pássaros, eles correm em cena.
- A ação absurda já está acontecendo no quadro 1.
- Lugar ou ângulo novo a cada 1,5 a 3 s, com pelo menos 4 lugares diferentes por vídeo.
- Câmera sempre em movimento, com primeiro plano, meio e fundo.
- O objeto principal da história (veículo, arma, animal, máquina) é modelado em 3D e aparece grande. Se o catálogo não tem, construir.
- Explicação técnica com corte, raio X ou o próprio objeto se abrindo, nunca com texto em painel.
- Uma piada visual que atravessa planos (no piloto, a ema rouba o chapéu do major e passa a usá-lo).
- Fala entre aspas com voz diferente do narrador e boca sincronizada.
- **Pedir para curtir, comentar e seguir** (Rodgger, 28/12/2026, vale sobre a regra v2.1 que proibia). Uma frase curta falada perto do fim, com cerca de 3 s, convidando a seguir para os próximos fatos históricos. Exemplo: "Curta, comente e siga para os próximos fatos históricos."
  - Ela entra depois do desfecho e **antes** da última frase, para que a última frase continue emendando na primeira (loop).
  - Tem cena própria com ação e um personagem da história fazendo o pedido. Nada de painel ou tela parada.
  - O mesmo pedido vai na legenda do Instagram.
- Medida de controle: a diferença média entre quadros dos exemplos tem mediana de 6,6 a 10,8; os vídeos antigos ficaram em 3,4 a 7,8, com 21% a 46% de quadros quase parados (exemplos: 3% a 14%).

**Processo**
- Antes de renderizar um vídeo inteiro, enviar um piloto de 8 a 12 s e esperar a aprovação do Rodgger.
- Referência no formato novo: `modelo/`, `pecas/` e `ESTILO.md`.

## Onoda 1974 -> próximo vídeo
- Mãos dos bonecos: `a: [frente, PARA FORA, ALTURA]` a partir do ombro; `head: [frente, para fora, altura]` a partir do rosto. Trocar altura por lado esconde o papel atrás do corpo. **Regra:** conferir em quadro solto todo plano em que alguém segura algo; mão na boca é `head: [1.08, .12, -.7]`.
- Clarão de tiro (`impact`) perto da câmera cobre o rosto: usar intensidade perto de .26.
- Plano de despedida com câmera quase parada ficou abaixo da meta de movimento. **Regra:** quando o personagem fica no lugar, a câmera precisa dar meia volta nele.
- Tema com mortes reais: uma cena curta de luto, sem piada, logo depois do trecho engraçado.
- Peças novas em `pecas/onoda.js`: selva, macaco, panfletos caindo, avião, espada, livraria, palácio, panda e homem das neves (feitos a partir do urso).

## Baleia explosiva 1970 -> próximo vídeo
- `A.armsUp(1)` deixa os braços abaixados (1 é o fim do gesto) e `A.armsUp(.5)` esconde as mãos atrás da cabeça. **Regra:** para comemorar, usar o gesto `alto(t)` do `film.js` da baleia.
- Asfalto e mar piscavam ou sumiam sobre o chão. **Regra:** chão grande com `PlaneGeometry(14000, 14000, 140, 140)`; mar subindo um pouco com a distância.
- Quadro vertical é estreito: a 10 m da câmera cabem só uns 6 m de largura. Veículo mais personagem pede câmera a 13 a 15 m, ou ângulo inclinado.
- Texto em placas: carregar a fonte antes de desenhar (ver `Placa` em `pecas/baleia.js`) e não jogar confete na frente.
- Sangue nunca aparece: gordura rosa de desenho, em blocos arredondados.

## Trégua de Natal 1914 -> próximo vídeo
- Soldado atrás de sacos de areia some da câmera baixa. **Regra:** câmera acima de 0,8 m e degrau de tiro alto (`DEG` em `pecas/tregua.js`), para o rosto aparecer inteiro.
- Arame, árvores e bandeiras cruzavam na frente dos rostos. **Regra:** cada plano desliga o que atrapalha (`semFio`, `semArv`, `some`).
- Voo de câmera sobre chão vazio fica sem assunto. **Regra:** manter o horizonte no quadro e pôr uma ação no meio (uma explosão, por exemplo).
- Conferir a época de cada objeto: o telefone vermelho de disco não serve antes dos anos 1930.
- Música de época em domínio público pode ser cantada por um coro gerado (`coro()` em `episodios/tregua-1914/cena/som.py`).

---
As lições abaixo são do formato antigo. As de legenda, bordas e render continuam úteis; as de painel e enquadramento fixo foram substituídas.

## Petrov 1983 -> Arkhipov 1962
- Painel largo cortava texto e deixava os personagens fora do quadro. **Regra:** painel estreito, em cima dos personagens, tudo cabendo em um quadro vertical.
- Legenda e título dentro das faixas que o Instagram cobre. **Regra:** nada acima de 14% nem abaixo de 65% da altura.
- Planos com só um boneco, mesmo havendo três na história. **Regra:** closes sempre com vizinho visível; planos abertos mostram painel e todos.
- Bonecos parados. **Regra:** reação a cada explosão (`A.react`) e novo gesto a cada ~1 s.

## Arkhipov 1962 -> Apollo 13
- Teto vazio em muitos quadros e texto cortado nas bordas. **Regra:** câmera a ~8 m com fov 40-46, painel de 3,2 m, personagens ombro a ombro (x = -1, 0, 1).
- Cenário agora de cabine com folha dourada (mais cor que o submarino cinza).
- Render com desfoque de movimento (mb=3, mbmax=6), a pedido do Rodgger ("pode demorar").
- Bug conhecido: `chunk2.sh` não aceita total fracionado (usar `chunk3.sh`).

## Apollo 13 -> próximo vídeo (revisão dos quadros)
- Melhorou: painel + 3 personagens quase sempre juntos, cabine colorida, bonecos reagindo.
- Ainda falha: título do gancho se sobrepõe ao painel nos primeiros quadros; legenda cobre o painel em alguns planos; selo "FUNCIONOU!" colide com o texto "CO2" do painel; painel cortado em dois closes.
- **Regras novas:** título/selos num bloco só, fora da área do painel (ou painel desce quando há título); legenda sempre abaixo do painel (y >= 62%); closes de painel com margem de 8% nas bordas; conferir uma folha de quadros (a cada ~4 s) antes de enviar o render completo.
- Render em mb=3/mbmax=6: ~11-12 s/quadro, 3 blocos em paralelo, ~3 h para 51 s.

## Sinal Wow! (1977)
- Um pedaço do render pode sair corrompido ("Error writing trailer") e o `render.sh` o aceita: conferir se o vídeo final tem `duração x 30` quadros; se faltar, apagar os pedaços sem 36 quadros e rodar de novo.
- O rosto do ET fica em +X: com a câmera em +z, usar `yaw: +N`.
