# Ambiente de produção (sem ElevenLabs, sem GPU)

`sh ambiente/setup.sh` monta o motor 3D e a voz Kokoro em pt-BR. Depois siga [ESTILO.md](../ESTILO.md).

- `voz.py` narração e tempos · `sons.py` efeitos, música e mixagem · `render.sh` render retomável · `confere.py` quadros, movimento e volume.
- Render final em 720x1280: cerca de 2,5 minutos por segundo de vídeo neste tipo de máquina (3 processos).
- `antigo/`: scripts dos quatro primeiros vídeos (formato rejeitado).
