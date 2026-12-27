"""Narração offline com Kokoro (pt-BR). Uso: python3 gerar_voz.py linhas.json saida.wav [voz] [velocidade]
Vozes pt-BR: pm_alex (padrão, masculina), pm_santa, pf_dora. Escreve saida.times.json com início/fim de cada frase."""
import sys, json, wave
import numpy as np
from kokoro_onnx import Kokoro
src, out = sys.argv[1], sys.argv[2]
voz = sys.argv[3] if len(sys.argv) > 3 else "pm_alex"
spd = float(sys.argv[4]) if len(sys.argv) > 4 else 1.0
k = Kokoro("voices/kokoro-v1.0.onnx", "voices/voices-v1.0.bin")
t, chunks, times = 0.0, [], []
for s in json.load(open(src)):
    a, sr = k.create(s, voice=voz, speed=spd, lang="pt-br")
    n = len(a) / sr
    times.append({"text": s, "start": round(t, 3), "end": round(t + n, 3)})
    chunks += [a, np.zeros(int(0.15 * sr), dtype=np.float32)]
    t += n + 0.15
y = (np.clip(np.concatenate(chunks), -1, 1) * 32767).astype(np.int16)
w = wave.open(out, "wb"); w.setnchannels(1); w.setsampwidth(2); w.setframerate(sr); w.writeframes(y.tobytes()); w.close()
json.dump(times, open(out.replace(".wav", ".times.json"), "w"), ensure_ascii=False, indent=1)
print(out, round(t, 1), "s")
