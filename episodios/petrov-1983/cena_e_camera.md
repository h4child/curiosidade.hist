# Petrov 1983: cena, câmera e configuração (StickViral)

Segue as skills `sz-*` e as regras `STICKVIRAL_UPDATE_v2.1_RULES.md`. `Path: catalog` (lugares e figurinos prontos da biblioteca).

## Design

- **Núcleo:** um homem sozinho se recusa a obedecer a regra com o mundo em jogo.
- **DNA da história (v2.1 §2):** paradoxo no 1º segundo (ele não avisa), perigo vindo na direção dele (a ordem de revidar), ciência visível (contador 1→5, raio-X do satélite lendo o sol na nuvem), relógio com algo em jogo.
- **Mundo:** `datacenter` (`sets/datacenter.js`): fileiras de racks com LEDs piscando, luz própria; trocar o letreiro por "SERPUKHOV-15" e pintar o LED de vermelho na sirene. Alternativa: `war_room` para o plano do bunker. Adereços: `office_props` (mesa), telefone novo (copiar o mais próximo), `cab` não se aplica.
- **Elenco (`cast_military`):** Petrov (oficial soviético, quepe) e o colega (rival, oficial mais jovem). Máximo 2 personagens em quadro.
- **Luz:** estado `studio` copiado para bunker: luz fria fluorescente, pulso vermelho da sirene (0,5 s), mais um corte de luz do dia para a cena do satélite (nuvens + sol). Sem céu no bunker; o céu aparece só no raio-X.
- **Legendas:** 1-2 palavras, na faixa 62-76% da altura. Título de abertura "NÃO AVISOU?!" (v2.1 §5). Contador no topo, "5 MÍSSEIS" em vermelho.

## Plano de câmera (uma câmera contínua; cortes secos só nos impactos)

| Frase | Tempo | Quadro e movimento | Foco |
|---|---|---|---|
| 1 | 0.0-3.8 | Quadro 1 já com sirene vermelha e a tela piscando "MÍSSEIS". Plano único: começa no rosto de Petrov (braços cruzados, imóvel), recua até o conjunto e gira para o colega gritando. Tremor leve. Petrov grande e nítido | Petrov |
| 2 | 3.9-6.3 | Continua o plano: órbita até o colega, plano médio, boca sincronizada | Colega |
| 3 | 6.4-9.0 | Volta a Petrov, empurra para o rosto; ele balança a cabeça | Petrov |
| 4 | 9.2-15.6 | Recuo mostra a sala toda; a tela mostra 1 ponto no mapa que se move | Tela |
| 5 | 15.8-19.5 | Passa por cima do ombro de Petrov até o telefone vermelho; texto "REGRA: AVISAR" | Telefone |
| 6 | 19.7-22.6 | Corte seco no impacto: contador sobe 1,2,3,4,5 a cada ~0,5 s, flash vermelho | Contador |
| 7 | 22.7-25.2 | Órbita completa em volta da mesa, sirene pulsando; relógio na parede à esquerda | Relógio |
| 8 | 25.3-30.4 | Balão de pensamento sobre a cabeça dele: 5 mísseis vs. centenas (enxame de pontos) | Balão |
| 9 | 30.6-32.6 | Raio-X rápido: antena de radar girando fora do bunker, tela dele sem nada | Radar |
| 10 | 32.7-36.5 | Empurra para a mão dele indo ao telefone; a mão do colega sobe e aponta | Mão |
| 11 | 36.6-39.9 | Close médio, ele fala "alarme falso", boca sincronizada; respira | Rosto |
| 12 | 40.0-42.6 | Recuo lento da sala em silêncio, 1 s sem música antes (v2.1: silêncio antes do impacto) | Geral |
| 13 | 42.7-47.4 | Raio-X para o céu: o sol bate nas nuvens, linha de luz até o satélite, que vira "míssil" | Satélite |
| 14 | 47.5-50.3 | Volta ao quadro de abertura (loop): Petrov de braços cruzados diante da tela | Petrov |

Cuidados da v2.1: nunca câmera parada; cada personagem sempre do mesmo lado da tela (Petrov à direita, colega à esquerda); rostos sempre visíveis; gesto novo a cada 1-2 s; fumaça de cigarro e quepe só se movem em momentos-chave.

## Áudio (sem ElevenLabs)

- **Voz:** Kokoro pt-BR `pm_alex`, velocidade 1,05, arquivo `/mnt/project-files/petrov-1983/petrov_vo.wav` (50,5 s), tempos de cada frase em `petrov_vo.times.json`. Kokoro não aceita tags de emoção; a energia vem da velocidade e do texto, e pode ser trocada por `pm_santa` ou `pf_dora`.
- **Música:** nenhuma licenciada aqui. Opções: faixa livre da Biblioteca de Áudio do YouTube, ou música gerada em código (tensão com sintetizador) numa próxima etapa. Não repetir faixa entre vídeos; registrar em `STATUS.md`.
- **Efeitos:** sirene, bipe de alerta, telefone, passo no silêncio; gerados em código (ffmpeg) ou da biblioteca livre.
- **Mix:** voz 8-10 dB acima da música, final em -14 LUFS, pico -1 dBTP (comando no guia de produção).

## O que falta e onde roda

1. Montar a cena e o animatic (prévia a 540x960, sem desfoque): possível aqui, cerca de 3,7 s por quadro (52 s ≈ 1.560 quadros ≈ 1h35 de render).
2. Música e efeitos.
3. Render final em qualidade máxima: no seu computador com GPU, ou aqui em blocos de 10 s ao longo de várias sessões.
Os três pontos de aprovação da skill (quadro de look, animatic, final) continuam valendo: vou parar em cada um para você dar notas.
