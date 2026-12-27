"""Narração offline com Piper. Uso: python3 gerar_voz.py linhas.json saida.wav [pt|en]
linhas.json: lista de frases. Escreve também saida.times.json com início/fim de cada frase."""
import sys, json, wave, glob
import numpy as np
from piper import PiperVoice
src, out = sys.argv[1], sys.argv[2]
lang = sys.argv[3] if len(sys.argv) > 3 else "pt"
d = {"pt": "voices/vits-piper-pt_BR-faber-medium", "en": "voices/vits-piper-en_US-ryan-high"}[lang]
onnx = glob.glob(d + "/*.onnx")[0]
v = PiperVoice.load(onnx, config_path=onnx + ".json")
lines = json.load(open(src))
pause, t, chunks, times = 0.18, 0.0, [], []
sr = v.config.sample_rate
for s in lines:
    a = np.concatenate([c.audio_int16_array for c in v.synthesize(s)])
    n = len(a) / sr
    times.append({"text": s, "start": round(t, 3), "end": round(t + n, 3)})
    chunks += [a, np.zeros(int(pause * sr), dtype=np.int16)]
    t += n + pause
w = wave.open(out, "wb"); w.setnchannels(1); w.setsampwidth(2); w.setframerate(sr)
w.writeframes(np.concatenate(chunks).tobytes()); w.close()
json.dump(times, open(out.replace(".wav", ".times.json"), "w"), ensure_ascii=False, indent=1)
print(out, round(t, 1), "s")
