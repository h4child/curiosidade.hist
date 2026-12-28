# Estado dos vídeos no estilo novo

| Episódio | Cena, roteiro e som | Vídeo final |
|---|---|---|
| emus-1932 | prontos | pronto: `emus_1932_reels.mp4` |
| petrov-1983 | prontos | falta renderizar; o mp4 na pasta é do formato antigo |
| arkhipov-1962 | prontos | falta renderizar; o mp4 na pasta é do formato antigo |
| apollo13-1970 | prontos | falta renderizar; o mp4 na pasta é do formato antigo |
| mincemeat-1943 | prontos | falta renderizar; o mp4 na pasta é do formato antigo |

Para terminar um deles: monte o ambiente (`ambiente/setup.sh`, `ambiente/novo_episodio.sh`), copie a pasta `cena/`, gere a voz e o som e rode `ambiente/render.sh <nome> final`. Leva cerca de 2 horas ou mais por vídeo sem placa de vídeo. Depois troque o mp4, apague `render/` e os textos antigos, e mova `cena/instagram-novo.md` para `instagram.md`.

**Antes de renderizar os quatro que faltam:** incluir no roteiro, na voz, na cena e no som o pedido de curtir, comentar e seguir (regra em `LESSONS.md`). O vídeo das emas foi feito antes dessa regra e só tem o pedido na legenda.
