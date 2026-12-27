"""Confere um vídeo pronto: folha de quadros, movimento e volume. Uso: python3 confere.py video.mp4 folha.jpg"""
import re, subprocess, sys
import numpy as np
v, folha = sys.argv[1:3]
r = subprocess.run(["ffmpeg", "-v", "error", "-i", v, "-vf", "scale=90:160,format=gray", "-f", "rawvideo", "-"], capture_output=True, check=True).stdout
a = np.frombuffer(r, np.uint8).reshape(-1, 160, 90).astype(np.int16)
d = np.abs(np.diff(a, axis=0)).mean((1, 2))
print(f"quadros {len(a)} | movimento mediano {np.median(d):.1f} (meta: 6 ou mais) | quase parados {100 * (d < 3).mean():.0f}% (meta: até 14%)")
passo = max(1, -(-len(a) // 40))
subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", v, "-vf", f"select='not(mod(n,{passo}))',scale=200:-1,tile=10x4", "-frames:v", "1", "-fps_mode", "vfr", "-update", "1", folha], check=True)
e = subprocess.run(["ffmpeg", "-hide_banner", "-nostats", "-i", v, "-af", "ebur128=peak=true:framelog=quiet", "-f", "null", "-"], capture_output=True, text=True).stderr
i, p = re.findall(r"I:\s+(-?[\d.]+) LUFS", e), re.findall(r"Peak:\s+(-?[\d.]+) dBFS", e)
print(f"volume {i[-1]} LUFS (meta: -14) | pico {p[-1]} dBFS (meta: até -1)" if i and p else "sem áudio")
