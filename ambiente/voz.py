"""Narração com várias vozes (Kokoro, sem internet) e linha do tempo das legendas.
Uso: python3 voz.py episodio/roteiro.json     (rodar na raiz do ambiente, onde fica voices/)
Escreve ao lado do roteiro: vo.wav (24 kHz) e timeline.json. A voz define o tempo de todos os planos.
"fala" (opcional) troca só o que a voz lê, para acertar a pronúncia de nomes; a legenda continua com "texto".
O tempo de cada palavra é estimado pelo tamanho dela, porque o Kokoro só informa a duração da frase."""
import json, sys, wave
from pathlib import Path
import numpy as np
from kokoro_onnx import Kokoro

SR = 24000
src = Path(sys.argv[1])
rot = json.loads(src.read_text(encoding="utf-8"))
k = Kokoro("voices/kokoro-v1.0.onnx", "voices/voices-v1.0.bin")
t, som, linhas, palavras = .05, [np.zeros(int(.05 * SR), np.float32)], {}, []
for ln in rot["linhas"]:
    voz, vel = rot["vozes"][ln["voz"]]
    a, sr = k.create(ln.get("fala", ln["texto"]), voice=voz, speed=ln.get("velocidade", vel), lang="pt-br")
    assert sr == SR
    e = np.where(np.abs(a) > .012)[0]                       # corta o silêncio das pontas
    a = a[max(0, e[0] - 240):e[-1] + 1200]
    a = (a / np.abs(a).max() * .85).astype(np.float32)
    dur, pausa, ws = len(a) / SR, ln.get("pausa", .15), ln["texto"].split()
    peso = np.array([len(w) + 1.6 + (2.5 if w[-1] in ",:" else 0) for w in ws])
    c = np.r_[0, np.cumsum(peso)] / peso.sum() * dur
    for i, w in enumerate(ws):
        palavras.append(dict(i=len(palavras), w=w, t0=round(t + c[i], 3), t1=round(t + c[i + 1] - .02, 3), line=ln["id"]))
    linhas[ln["id"]] = (linhas.get(ln["id"], "") + " " + ln["texto"]).strip()
    print(f'{t:6.2f} a {t + dur:6.2f}  {ln["id"]:4} {ln["texto"]}')
    som += [a, np.zeros(int(pausa * SR), np.float32)]
    t += dur + pausa
fim = round((t + .12) * 30) / 30
(src.parent / "timeline.json").write_text(json.dumps(dict(dur=round(t, 3), film_dur=fim, lines=[dict(id=i, text=x) for i, x in linhas.items()], words=palavras), ensure_ascii=False, indent=1), encoding="utf-8")
with wave.open(str(src.parent / "vo.wav"), "wb") as w:
    w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR)
    w.writeframes((np.concatenate(som) * 32767).astype(np.int16).tobytes())
print(f"total {fim:.2f} s")
