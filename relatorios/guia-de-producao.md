# Guia de produção: como fazer um vídeo nesse estilo

Os valores abaixo são **pontos de partida meus**, escolhidos para chegar ao visual que aparece nos frames. Não são as configurações dos autores, que não conheço.

## 1. Ferramentas

| Etapa | Sugestão | Observação |
|---|---|---|
| 3D e render | Blender com EEVEE | Gratuito e rápido. A versão 5.3 (novembro de 2026) trouxe [controle de luz no material do EEVEE](https://80.lv/articles/blender-5-3-has-finally-arrived), útil para visual de desenho |
| Edição e legendas | DaVinci Resolve ou CapCut | Qualquer um com legenda palavra a palavra |
| Som | Reaper, Audacity ou o próprio editor | |
| Alternativa em código | Three.js + gravação quadro a quadro + ffmpeg | Boa para repetir o formato em série; mais difícil para luz e fumaça |

## 2. Ordem de trabalho

1. Pesquisar o fato em duas fontes.
2. Escrever o roteiro e gravar a voz. **A voz define o tempo de tudo.**
3. Marcar no tempo o início de cada frase.
4. Animatic: cubos cinza e câmera final. Se não prender em cinza, não vai prender renderizado.
5. Modelar só o que a câmera vê.
6. Animar câmera, depois objetos, depois rostos.
7. Luz, partículas e render.
8. Legendas, medidores, som e loop.

## 3. Roteiro

Modelo para preencher:

> **[Personagem] está prestes a [ação absurda].** [Reação: "Você está louco?"]. [Como a coisa funciona, em uma frase]. Mas [o que deu errado]. Se ele [solução óbvia], [desastre 1]. E piora: [desastre 2]. Só que [detalhe do passado dele]. Então ele [ação]. [Silêncio]. [Consequência]. [Fato real curioso]. [Frase aberta que volta ao início].

- Frases de até 10 palavras, um fato por frase.
- Cada frase precisa de uma imagem própria. Se não tem, corte a frase.

## 4. Personagem

- Cabeça redonda e corpo em forma de sino; braços e pernas como linhas pretas grossas; mãos e botas maiores que o natural.
- **Rosto em textura:** folha com cerca de 6 olhos (normal, arregalado, fechado, bravo, feliz, apertado) e 6 bocas. Troque por quadro. Nos vídeos o rosto muda a cada 0,5–1 s.
- **Contorno (casco invertido):**
  1. Modificador *Solidify*, espessura −0,02 a −0,04 m, *Flip Normals* ligado, *Material Offset* 1.
  2. Segundo material: *Emission* preta, com *Backface Culling* ligado.
  3. Não aplique no cenário.
- Material do corpo: cor pintada + sombra suave de 2 tons (*Shader to RGB* + *Color Ramp*).
- Animação: antecipação de 3–4 frames, exagero, assentamento de 6–8 frames.

## 5. Câmera

| Movimento | Como fazer | Duração |
|---|---|---|
| Aproximação lenta | 5–10% de avanço, curva suave | 1,5–3 s |
| Chicote | Giro de 60–120°, aceleração forte, passa 3–5° do alvo e volta | 10–18 frames |
| Atravessar parede | Avanço reto; esconder a parede no frame do contato | 6–10 frames |
| Cortina | Um objeto ou fumaça tapa 100% do quadro; trocar a cena ali | 2–4 frames cobertos |
| Corte por semelhança | Mesma posição, tamanho e pose nas duas cenas | 1 frame |
| Tremor de impacto | Ruído na rotação, 1–2°, caindo a zero | 8–12 frames |
| Câmera na mão | Ruído de 0,1–0,3° em baixa frequência | Sempre ligado |

- Lente: 20–24 mm para interior e peso; 35 mm para gerais; 50–70 mm para detalhe.
- Desfoque de movimento: *shutter* 0,5. Suba para 0,8–1,0 só nos chicotes.
- Profundidade de campo: f/2,8–4 nos closes; quase desligada nos gerais.
- Mude de plano ou de ideia visual a cada 2–3 s.

### Mapa da tela (720×1280)

| Altura | Uso |
|---|---|
| 0–8% | Vazio (interface do Instagram) |
| 8–18% | Título do gancho, contador central |
| 20–25% | Relógio à esquerda, "X-RAY" à direita |
| 25–65% | Ação |
| ~69–72% | Legenda |
| 80–100% | Vazio (descrição e botões) |

## 6. Luz e cor

| Clima | Luz principal | Preenchimento | Exemplo |
|---|---|---|---|
| Guerra ao pôr do sol | Sol 3000 K, baixo, lateral | Céu roxo-azulado | 1 e 3 |
| Tempestade | Azul fria fraca + vermelho pulsante | Quase nada | 2 |
| Hora azul | Lua atrás + lâmpadas 2800 K | Céu azul-violeta | 4 |
| Analogia ou alívio | Sol branco alto | Céu azul claro | 2 (carro) |

- Uma cor pertence só ao herói da cena (o vermelho do ônibus).
- Névoa separando os planos. Escureça as bordas de leve.
- Finalização: *bloom* suave, contraste médio-alto, vinheta fraca, sem grão pesado.

## 7. Raio-X

1. Duplique o objeto. Material: *Emission* ciano + *Transparent*, misturados por *Layer Weight / Fresnel*.
2. Peça interna importante continua sólida e colorida.
3. Escureça o resto em 40–50% e puxe para o azul.
4. Entrada e saída em 6–8 frames, com um som próprio.
5. Vermelho em vez de azul quando for o cenário de desastre.

## 8. Texto na tela

- Fonte pesada geométrica, parecida com **Montserrat ExtraBold** (gratuita).
- Legenda: ~48–52 px em 720p, branca, contorno preto de 4–6 px, 1–3 palavras, centralizada.
- Entrada: a palavra nasce ~15% maior e assenta em 3–4 frames.
- Título do gancho: 2 linhas, branca e amarela, some até 3 s.
- Cores: amarelo = destaque, vermelho = perigo, verde = seguro, azul = explicação.

## 9. Som

Camadas, da mais alta para a mais baixa:

1. **Voz:** centro, comprimida, sem pausas longas. Referência: −16 LUFS sozinha.
2. **Impactos:** explosão, freada, metal. Sempre no frame exato.
3. **Sopros** em todo chicote e travessia.
4. **Ambiente:** chuva, vento, motor. Muda junto com o lugar.
5. **Música:** 12–18 dB abaixo da voz, crescendo até o clímax.

- **Silêncio:** 1 a 1,5 s antes do maior impacto, sem voz nem música.
- Mixagem: os quatro vídeos estão em **−14 LUFS**. Limite o pico em **−1 dBTP**.
- O estéreo é discreto (laterais ~12 dB abaixo do centro). Confira no alto-falante do celular.

```bash
ffmpeg -i video.mp4 -c:v copy -af loudnorm=I=-14:TP=-1:LRA=3 -ar 48000 -c:a aac -b:a 192k final.mp4
```

## 10. Render e exportação

| Item | Valor |
|---|---|
| Resolução | 1080×1920 (os arquivos analisados têm 720×1280) |
| Quadros | 30 fps constantes |
| Duração | 45–63 s |
| Vídeo | H.264 High, yuv420p, BT.709, 10–15 Mb/s |
| Áudio | AAC 192 kb/s, 48 kHz |

```bash
ffmpeg -framerate 30 -i render/%04d.png -i audio.wav -c:v libx264 -profile:v high -crf 17 -preset slow \
  -pix_fmt yuv420p -colorspace bt709 -color_primaries bt709 -color_trc bt709 \
  -c:a aac -b:a 192k -movflags +faststart -shortest final.mp4
```

## 11. Conferência antes de publicar

- [ ] O frame 0 já mostra o perigo e funciona como capa?
- [ ] A contradição está clara em até 3 s, sem som?
- [ ] Há algo novo na tela a cada 2–3 s?
- [ ] O objeto principal é legível num celular pequeno?
- [ ] O clímax tem silêncio antes?
- [ ] A última frase emenda na primeira?
- [ ] Nome, data e fonte do fato foram conferidos?
- [ ] Pico abaixo de −1 dBTP e volume perto de −14 LUFS?
