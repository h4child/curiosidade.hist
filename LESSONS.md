# Lições dos vídeos (ciclo: analisar, aplicar no próximo)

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
