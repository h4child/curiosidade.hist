"""Sons gerados por código e mixagem final: nada de banco de sons, nada de direito autoral.
Uso no som.py de cada episódio:
    from sons import Mix, tiro, passo, vento
    m = Mix("episodes/nome"); m.add(tiro(), m.T(2), .36, .25); m.musica(); m.fecha()
m.T(i) = início da palavra i; m.L("l2") = início da frase l2. add(som, tempo, volume, lado) com lado de -1 (esquerda) a 1 (direita)."""
import json, subprocess, sys, wave
from pathlib import Path
import numpy as np

SR = 48000
R = np.random.default_rng(3)
tempo = lambda s: np.arange(int(s * SR)) / SR
cai = lambda s, k: np.exp(-tempo(s) * k)
norm = lambda x: x / (np.abs(x).max() + 1e-9)

def filtro(x, lo, hi):
    f = np.fft.rfftfreq(len(x), 1 / SR)
    return np.fft.irfft(np.fft.rfft(x) / (1 + (lo / np.maximum(f, 1)) ** 4) / (1 + (f / hi) ** 4), len(x))
ruido = lambda s, lo, hi: norm(filtro(R.normal(size=int(s * SR)), lo, hi))
seno = lambda f, s: np.sin(2 * np.pi * f * tempo(s))

# impactos
def tiro(): return norm(ruido(.28, 250, 6500) * cai(.28, 30) + ruido(.28, 60, 500) * cai(.28, 16) * .9 + seno(75, .28) * cai(.28, 20) * .8)
def explosao(s=1.6): return norm(ruido(s, 30, 900) * cai(s, 3.2) + ruido(s, 500, 5000) * cai(s, 14) * .6 + np.sin(2 * np.pi * (38 * tempo(s) + 4 * (1 - np.exp(-12 * tempo(s))))) * cai(s, 4))
def batida(): return norm(ruido(.3, 50, 700) * cai(.3, 22) + seno(62, .3) * cai(.3, 14))
def metal(f=420, s=.9): return norm(sum(seno(f * k, s) * cai(s, 4 + 2.5 * i) / (i + 1) for i, k in enumerate([1, 2.76, 5.4, 8.93])) + ruido(s, 2000, 9000) * cai(s, 60) * .5)
def passo(): return norm(ruido(.12, 60, 380) * cai(.12, 38) + .5 * seno(75, .12) * cai(.12, 30))
def pop(): q = tempo(.09); return np.sin(2 * np.pi * (500 * q + 4500 * q * q)) * cai(.09, 25)
def clique(): return norm(ruido(.04, 1500, 9000) * cai(.04, 140))
# passagem e tensão
def zunido(s=.45, lo=300, hi=2600): x = ruido(s, lo, hi); return x * np.sin(np.pi * np.linspace(0, 1, len(x))) ** 2
def subida(s=1.2): q = tempo(s); return norm(np.sin(2 * np.pi * (180 * q + 260 * q * q / s)) * .5 + ruido(s, 800, 6000)) * (q / s) ** 2
def bipe(f=1200, s=.12): return seno(f, s) * np.minimum(1, np.minimum(tempo(s), s - tempo(s)) * 200)
def alarme(s=1.0, f1=880, f2=660, vel=3): q = tempo(s); return norm(np.tanh(3 * np.sin(2 * np.pi * np.cumsum(np.where((q * vel) % 1 < .5, f1, f2)) / SR)))
def coracao(): return np.r_[seno(55, .16) * cai(.16, 20), np.zeros(int(.09 * SR)), seno(48, .18) * cai(.18, 18) * .8]
# fundos contínuos (duram s segundos)
def vento(s): return ruido(s, 150, 700) * (.6 + .4 * np.sin(2 * np.pi * .23 * tempo(s)))
def mar(s): return ruido(s, 60, 900) * (.55 + .45 * np.sin(2 * np.pi * .16 * tempo(s)))
def motor(s, hz=46): return norm(filtro(np.sign(np.sin(2 * np.pi * hz * tempo(s) + 1.2 * np.sin(2 * np.pi * 5 * tempo(s)))) * .5 + ruido(s, 50, 240), 40, 900))
def foguete(s): return norm(ruido(s, 25, 420) + .35 * ruido(s, 400, 3000))
def sala(s, hz=60): return norm(seno(hz, s) + .5 * seno(hz * 2, s) + .7 * ruido(s, 80, 500))

class Mix:
    def __init__(self, pasta):
        self.p = Path(pasta); tl = json.loads((self.p / "timeline.json").read_text(encoding="utf-8"))
        self.D, self.W = tl["film_dur"], tl["words"]; self.n = int(self.D * SR); self.fx = np.zeros((self.n, 2)); self.mus = np.zeros(self.n)
        w = wave.open(str(self.p / "vo.wav")); a = np.frombuffer(w.readframes(w.getnframes()), np.int16) / 32768; r = w.getframerate()
        v = filtro(np.interp(np.arange(int(len(a) * SR / r)) * r / SR, np.arange(len(a)), a), 90, 9000)[:self.n]
        self.vo = np.zeros(self.n); self.vo[:len(v)] = np.tanh(v * 1.7) * .72
    def T(self, i): return self.W[i]["t0"]
    def L(self, ln): return next(w["t0"] for w in self.W if w["line"] == ln)
    def fim(self, ln): return [w["t1"] for w in self.W if w["line"] == ln][-1]
    def add(self, x, t, g=.3, lado=0.):
        i = int(t * SR)
        if i < 0: x, i = x[-i:], 0
        m = min(len(x), self.n - i)
        if m > 0: self.fx[i:i + m, 0] += x[:m] * g * min(1, 1 - lado); self.fx[i:i + m, 1] += x[:m] * g * min(1, 1 + lado)
    def fundo(self, som, a, b, g=.06):   # som = função de duração, por exemplo vento
        x = som(b - a); q = tempo(b - a)[:len(x)]; self.add(x * np.minimum(1, np.minimum(q, (b - a) - q) * 8), a, g)
    def varios(self, som, a, b, por_s, g0=.1, g1=.2):   # muitos sons espalhados: passos, cascos, cápsulas
        for s in np.sort(R.uniform(a, b, int((b - a) * por_s))): self.add(som() * R.uniform(.5, 1), s, g0 + (g1 - g0) * (s - a) / (b - a), R.uniform(-.7, .7))
    def musica(self, bpm=140, tom=98, riff=(0, 0, 3, 0, 5, 3, 0, -2), calmos=(), g=1.):
        """Marcha gerada (caixa, bumbo e metal grave). calmos = [(a, b), …] trechos só com notas curtas, para suspense."""
        b = 60 / bpm; cx = ruido(.13, 900, 7000) * cai(.13, 32); bb = norm(np.sin(2 * np.pi * (50 * tempo(.4) + 3 * (1 - np.exp(-18 * tempo(.4))))) * cai(.4, 9)); pat = [1, 0, .4, .4, .9, 0, .4, 0]
        nota = lambda f, s: norm(sum(seno(f * k, s) / k * (1 if k < 6 else .4) for k in range(1, 9))) * np.minimum(1, tempo(s) * 40) * cai(s, 3.2)
        def poe(x, t, v):
            i = int(t * SR); m = min(len(x), self.n - i)
            if m > 0: self.mus[i:i + m] += x[:m] * v * g
        for k in range(int(self.D / (b / 2)) + 1):
            t = k * b / 2; calmo = any(x <= t < y for x, y in calmos); semi = lambda n: 2 ** (n / 12)
            if calmo:
                if k % 2 == 0: poe(nota(tom * 2 * semi([0, 3, 7, 3][k // 2 % 4]), .16), t, .18)
                continue
            if pat[k % 8]: poe(cx, t, .22 * pat[k % 8])
            if k % 2 == 0: poe(bb, t, .5); poe(nota(tom * semi(riff[k // 2 % len(riff)]), b * .9), t, .34)
    def fecha(self, g_fx=.78, g_mus=.33):
        env = np.convolve(np.abs(self.vo), np.ones(4800) / 4800, "same"); base = self.fx * (g_fx / (1 + 3.2 * env))[:, None] + (self.mus * g_mus / (1 + 5 * env))[:, None]; fala = env > .05
        print(f"voz acima do fundo: {20 * np.log10(np.sqrt((self.vo[fala] ** 2).mean()) / np.sqrt((base[fala] ** 2).mean() + 1e-12)):.1f} dB (meta: 7 a 10)")
        y = np.tanh((base + self.vo[:, None] * .95) * .95); pre = self.p / "pre.wav"
        with wave.open(str(pre), "wb") as o: o.setnchannels(2); o.setsampwidth(2); o.setframerate(SR); o.writeframes((np.clip(y, -1, 1) * 32000).astype(np.int16).tobytes())
        ln = "loudnorm=I=-14:TP=-1.5:LRA=7"; e = subprocess.run(["ffmpeg", "-hide_banner", "-nostats", "-i", str(pre), "-af", ln + ":print_format=json", "-f", "null", "-"], capture_output=True, text=True).stderr; j = json.loads(e[e.rindex("{"):e.rindex("}") + 1])
        subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", str(pre), "-af", f"{ln}:measured_I={j['input_i']}:measured_TP={j['input_tp']}:measured_LRA={j['input_lra']}:measured_thresh={j['input_thresh']}:offset={j['target_offset']}", "-ar", str(SR), str(self.p / "mix.wav")], check=True)
        print(self.p / "mix.wav")
