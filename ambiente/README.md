# Ambiente de produção (StickViral, sem ElevenLabs)

1. `sh ambiente/setup.sh` monta tudo em `/work/sv` (skill, motor 3D, voz offline em Kokoro pt-BR).
2. `export CHROME_PATH=/tmp/chrome-ns.sh` e trabalhe em `/work/sv` seguindo as skills `sz-*` e o arquivo `STICKVIRAL_UPDATE_v2.1_RULES.md`.
3. Voz: `python3 tools/gerar_voz.py linhas.json saida.wav pm_alex`.

A skill é licenciada e fica só na pasta privada do projeto, nunca neste repositório.
Limites: sem GPU o render é lento (WebGL por software); sem biblioteca de música licenciada (use faixas livres/geradas).

## Medido neste container (sem GPU, WebGL por software)
- Instalação: ~3 min. Quadro de teste (motor 3D) renderizado com sucesso.
- Render de prévia (`s=.5`): ~3,7 s por quadro, então 60 s de vídeo (1800 quadros) ≈ 1h50.
- Qualidade final (`s=2` + desfoque de movimento) é bem mais lenta: precisa de GPU (computador do Rodgger) ou blocos de ~10 s em várias sessões.
- Voz Kokoro offline (pt-BR: pm_alex, pm_santa, pf_dora): roda na CPU, sem tags de emoção como o ElevenLabs.
