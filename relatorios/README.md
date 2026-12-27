# Análise de vídeos 3D virais

Quatro vídeos verticais em inglês, enviados em 27/12/2026, desmontados plano a plano para servir de modelo ao Curiosidade.hist.

| Relatório | Tema | Duração | Ideia central para copiar |
|---|---|---|---|
| [1. Morteiro](01-morteiro.md) | Bomba presa no tubo | 47 s | Relógio na tela + raio-X |
| [2. Avião](02-aviao.md) | Estol | 62 s | Tela dividida "você × ele" + câmera que atravessa paredes |
| [3. Metralhadora](03-metralhadora.md) | Rajada × tiro contínuo | 60 s | Objeto que esquenta e muda a luz da cena |
| [4. Ônibus](04-onibus-tower-bridge.md) | Salto na Tower Bridge, 1952 | 63 s | Começar no clímax + cortes por semelhança |

Para produzir: [Guia de produção](guia-de-producao.md).

## O que os quatro têm em comum

1. **O perigo está no frame 0.** Explosão, queda ou ônibus no ar. Não há logo, saudação nem introdução.
2. **A primeira frase é uma contradição.** Pegar a bomba com a mão, apontar o avião para o chão, parar de atirar, acelerar rumo ao vão. A explicação é a recompensa por ficar.
3. **Alguém diz o que o público está pensando.** Nos vídeos 1 a 3, um personagem grita "Are you crazy?" ou "Are you nuts?". No 4 não há esse personagem.
4. **Há um medidor na tela** (vídeos 1 a 3): relógio, velocidade, altitude, tiros. O número muda de cor com o perigo.
5. **A câmera quase nunca para.** Em vez de cortar, ela gira, atravessa ou usa fumaça.
6. **Raio-X explica o mecanismo** (vídeos 1 a 3): azul para "como funciona", vermelho para "como dá errado".
7. **Uma analogia do dia a dia** perto do fim (vídeos 2 e 3): mão na janela do carro, corrida.
8. **O final emenda no começo.** Frase aberta nos vídeos 2 e 3, fusão no 4.
9. **Personagem de desenho em mundo 3D.** Contorno preto grosso só nos personagens.
10. **Legenda de 1 a 3 palavras**, sempre no mesmo lugar, a cerca de 70% da altura.

## Comparativo

| | 1. Morteiro | 2. Avião | 3. Metralhadora | 4. Ônibus |
|---|---|---|---|---|
| Ponto de vista | "Você" | "Você" | "Você" | "Ele" (história real) |
| Palavras por minuto | ~180 | ~165 | ~175 | ~215 |
| Cortes visíveis | ~0 | ~0 | ~1 | ~15 |
| Picos de movimento | 14 | 27 | 11 | 25 |
| Volume (LUFS) | −14,2 | −14,1 | −14,1 | −14,2 |
| Silêncio dramático | Não | Não | Sim, 41 s | Sim, 40 s |
| Botão "Follow" animado | 22,5 s | 32 s | Não vi | Não; pede comentário |
| Força do loop | Fraca | Forte | Muito forte | Forte |
| Dificuldade de produzir (minha opinião) | Média | Alta | Média | Muito alta |

## Estrutura de tempo que se repete

| Trecho | Função |
|---|---|
| 0–3 s | Imagem impossível + contradição |
| 3–8 s | Reação, ou dado que aumenta o risco |
| 8–18 s | A regra do jogo: como funciona e o que está em disputa |
| 18–40 s | Piora em degraus, cada um com um visual novo |
| 40–45 s | Clímax, com silêncio ou contagem zerada |
| 45–55 s | Solução ou consequência |
| Últimos 5 s | Analogia, piada ou frase aberta que volta ao início |

## O que eu faria no Curiosidade.hist

- Usar o **vídeo 4 como modelo de história** (fato real, humor humano) e o **vídeo 1 como modelo de produção** (um cenário, poucos personagens). Dá o melhor resultado pelo menor trabalho.
- Mostrar **nome, data e lugar** na tela. O vídeo 4 omite tudo isso, e num canal de história essa informação dá credibilidade.
- Em português, escrever **130 a 160 palavras por minuto de vídeo**. As frases ficam mais longas que em inglês; é uma estimativa minha, ajuste ouvindo.
- Criar personagem, marca e trilha próprios. A técnica pode ser estudada livremente; copiar os personagens ou a marca SEGMENT ZERO, não.

## Como esta análise foi feita

**Eu não assisti aos vídeos nem ouvi o áudio.** Trabalhei com:

- 464 imagens extraídas a cada 0,5 s, mais sequências de 10 a 15 imagens por segundo em trechos de transição e alguns frames maiores;
- comparação automática entre todos os 6.958 frames, para achar cortes e picos de movimento;
- legendas lidas a cada 0,25 s, com reforço onde faltava palavra;
- medições do som: volume, energia por faixa de frequência e andamento.

| Confiança | O que está nela |
|---|---|
| **Medido** | Duração, resolução, fps, volume, horário dos picos, quedas de som |
| **Visto nos frames** | Enquadramento, textos, cores, ordem das ações, transições |
| **Estimado** | Lente em mm, graus de inclinação, materiais, como cada efeito foi feito |
| **Não sei** | Timbre da voz, se é humana ou sintética, instrumentos da música, quais efeitos exatos tocam, programa usado pelos autores |

Os arquivos são cópias recomprimidas em 720p. O original pode ter resolução maior. As imagens dos vídeos não foram incluídas aqui porque são de terceiros e este repositório é público.
