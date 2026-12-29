"""Som da epidemia de risos. Uso (na raiz do ambiente): python3 episodes/risos-1962/som.py
As gargalhadas são feitas com as vozes do Kokoro (sem banco de sons) e guardadas em risadas.npz."""
import sys
from pathlib import Path
import numpy as np
AQUI = Path(__file__).resolve().parent
sys.path.insert(0, str(AQUI.parents[1] / "tools"))
from sons import Mix, SR, batida, cai, clique, explosao, mar, metal, motor, norm, passo, pop, ruido, seno, subida, tempo, zunido

ARQ = AQUI / "risadas.npz"
if not ARQ.exists():
    from kokoro_onnx import Kokoro
    k = Kokoro("voices/kokoro-v1.0.onnx", "voices/voices-v1.0.bin"); R = {}
    for n, (voz, txt, tom, vel) in enumerate([("pf_dora", "Ha ha ha ha ha!", 1.22, 1.25), ("af_bella", "Hahahaha! Ha ha ha!", 1.18, 1.2), ("af_sky", "Hee hee hee, ha ha ha!", 1.25, 1.2), ("af_nicole", "Ha ha ha ha!", 1.3, 1.2), ("pf_dora", "Hi hi hi hi! Ha ha!", 1.3, 1.25), ("pm_santa", "Ho ho, ha ha ha ha!", 1.0, 1.2), ("pm_alex", "Ha ha ha ha ha!", 1.08, 1.25), ("af_bella", "Aha ha ha ha!", 1.08, 1.15)]):
        a, sr = k.create(txt, voice=voz, speed=vel, lang="pt-br" if voz[0] == "p" else "en-us"); e = np.where(np.abs(a) > .02)[0]; a = a[e[0]:e[-1]]
        R[f"r{n}"] = norm(np.interp(np.arange(int(len(a) * SR / sr / tom)) * sr * tom / SR, np.arange(len(a)), a))
    np.savez(ARQ, **R)
Z = np.load(ARQ); RIS = [Z[f"r{i}"] for i in range(8)]

m = Mix(AQUI); T = m.T; D = m.D; C = lambda i: T(i) - .05
def rir(t, n=3, g=.16, passo_=.23, so=None, s=0):   # n gargalhadas espalhadas
    L = so or (0, 1, 2, 3, 4, 7)
    for k in range(n): x = RIS[L[(k + s) % len(L)]]; m.add(x, t + passo_ * k, g * (.75 + .25 * np.sin(k * 3 + s)), .7 * np.sin(k * 2.3 + s))
def turma(a, b, g=.09, por=4, s=0, so=None): rir(a, max(1, int((b - a) * por)), g, 1 / por, so, s)
def sino(g=.2, f=620): return norm(metal(f, 1.6) + .5 * metal(f * 1.5, 1.6))
def cabra(s=.55, f=430): q = tempo(s); fr = f * (1 + .06 * np.sign(np.sin(2 * np.pi * 9 * q))); y = 2 * np.pi * np.cumsum(fr) / SR; return norm(np.sin(y) + .6 * np.sin(2 * y) + .5 * np.sin(3 * y) + .3 * np.sin(5 * y)) * (.55 + .45 * np.sin(2 * np.pi * 9 * q)) * np.sin(np.pi * q / s) ** .5
def boing(f=240, s=.2): q = tempo(s); return np.sin(2 * np.pi * (f * q + f * 2.2 * q * q)) * cai(s, 9)
def porta(): return norm(batida() * 1.2) + .0
def grilo(s): q = tempo(s); return np.sin(2 * np.pi * 4300 * q) * np.maximum(0, np.sin(2 * np.pi * 24 * q)) * (np.sin(2 * np.pi * 2.2 * q) > .1)
def choro(s=.7, f=620): q = tempo(s); y = 2 * np.pi * np.cumsum(f * (1 + .12 * np.sin(2 * np.pi * 4 * q) - .3 * q / s)) / SR; return norm(np.sin(y) + .5 * np.sin(2 * y) + .3 * np.sin(3 * y)) * np.sin(np.pi * q / s) ** .5
def fogo(s): return norm(ruido(s, 60, 500) * .5 + ruido(s, 1500, 7000) * (np.random.default_rng(4).random(int(s * SR)) > .9993).cumsum() % 2 * .2)
def tranca(t, g=.7): m.add(porta(), t, g); m.add(explosao(.7), t, .22); m.add(metal(300, .6), t + .2, .22); m.add(clique(), t + .24, .5)

for c in (7, 13, 16, 19, 23, 28, 32, 34, 38, 45, 48, 54, 61, 66, 72, 75, 78, 83, 86, 88, 92, 95, 101, 106, 108, 112, 114, 118, 121, 126, 130, 133, 136, 141, 148, 150, 153, 156, 159, 162, 170, 172, 174, 181, 190): m.add(zunido(.3), C(c) - .15, .11)
# abertura, com cauda do loop
turma(0, C(7), .15, 5); tranca(C(4) + .22, .8); m.varios(passo, 0, C(7), 10, .1, .14); m.add(cabra(), .9, .1, .5)
turma(C(190), D - .5, .15, 5, 2); m.varios(passo, C(190), D, 10, .1, .14); m.add(sino(), C(190), .12)
# estrada, lago, pátio, aula
turma(C(7), C(13), .13, 5, 3); m.varios(passo, C(7), C(13), 12, .1, .12); m.add(cabra(), C(7) + .3, .14); m.add(cabra(.4, 480), C(7) + 1.0, .12)
m.fundo(mar, C(13), C(16), .1)
for k in range(3): m.add(sino(), C(13) + .3 + .75 * k, .1, -.3)
m.varios(passo, C(16), C(23), 7, .12, .12)
for k in range(3): m.add(batida(), C(19) + .4 + .4 * k, .12, .4)
for k, s in enumerate((4, 2, 0)): m.add(RIS[s], C(23) + .4 + .42 * k, .2, (k - 1) * .4)
turma(C(28), C(38), .1, 3, 1); m.add(batida(), T(31), .2)
# contágio
for k in range(7): m.add(boing(220 + 28 * k), C(38) + .26 + .37 * k, .26, -.6 + .2 * k); rir(C(38) + .3 + .37 * k, 1, .16, s=k)
m.add(subida(.7), C(47) - .7, .16); m.add(pop(), C(47) + .02, .4); rir(C(47) + .05, 2, .2)
m.add(subida(.9), C(51) - .9, .14); turma(C(51) - .2, C(54), .13, 9, 2)
# rir e chorar; dia e noite
rir(C(54), 2, .2); m.add(choro(), C(56), .13); m.add(choro(.5, 700), C(56) + .35, .1, .4); rir(C(57), 3, .18, s=2)
for k in range(5):
    a = C(61) + .62 * k; m.add(clique(), a, .35); m.add(metal(900 if k % 2 else 1300, .3), a, .06)
    if a + .6 < C(66): (m.fundo(grilo, a, a + .6, .035) if k % 2 else rir(a + .05, 2, .13, s=k))
turma(C(66), C(72), .11, 4, 3)
# professores e guarda-chuva
for k, t in enumerate(np.arange(C(72), C(78), .13)): m.add(pop(), t, .1 + .05 * np.sin(k * 3), .6 * np.sin(k * 2))
turma(C(72), C(77), .07, 3)
# médicos
m.varios(passo, C(78), C(78) + 1.0, 14, .14, .14); m.add(batida(), C(80), .25)
for k in range(3): m.add(metal(1900 + 200 * k, .3), T(85) + .12 * k, .1)
for k in range(4): m.add(np.sin(2 * np.pi * (500 + 160 * (k % 2)) * tempo(.09)) * cai(.09, 20), T(87) + .1 * k, .16)
m.add(norm(ruido(.7, 200, 3500) * cai(.7, 6)), T(89) + .15, .35); m.add(subida(.7), T(94) - .72, .12); m.add(pop(), T(94) + .1, .35); rir(T(94) + .3, 2, .16); m.add(cabra(), T(94) + .15, .12, .5)
# março
turma(C(95), C(98), .07, 3); tranca(C(99) + .1); m.fundo(lambda s: motor(s, 44), C(101), C(112), .16); turma(C(101), C(112), .12, 4, 1)
buz = norm(seno(330, .25) + seno(415, .25)) * np.minimum(1, np.minimum(tempo(.25), .25 - tempo(.25)) * 60)
m.add(buz, C(101) + .15, .12); m.add(buz, C(108) + .1, .12); m.add(cabra(), C(109), .11, -.5)
# aldeia
rir(C(112) + .3, 3, .13); m.add(subida(.8), C(114) - .7, .12); turma(C(114), C(121), .11, 9, 2, (0, 5, 1, 6, 2, 7, 5, 3)); m.add(cabra(), C(118) + .2, .2)
# maio
for k in range(2): m.add(sino(), C(121) + .25 + .7 * k, .1)
m.add(norm(ruido(.5, 200, 900) * np.sin(np.pi * tempo(.5) / .5)), C(124), .1); m.varios(passo, C(121), C(126), 9, .1, .1)
turma(C(126), C(133), .14, 7, 1); m.fundo(lambda s: ruido(s, 30, 200), C(126), C(130), .22); m.add(sino(), C(126), .1); tranca(C(133) + .26, .9)
# mapa
for i in range(14): t = C(138) - .45 + i * .115 + .2; m.add(batida(), t, .3, (i % 5 - 2) * .25); m.add(metal(420 + 45 * i, .35), t, .11, (i % 5 - 2) * .25)
turma(C(141), C(148), .11, 7, 3, (0, 5, 1, 6, 2, 7, 3))
# panela
m.fundo(fogo, C(148), C(172), .05); rir(C(150), 2, .13)
for i, o in ((156, -.1), (156, .18), (157, 0), (158, 0), (158, .14), (158, .28), (158, .42), (160, 0)): m.add(batida(), T(i) + o, .34); m.add(metal(260, .5), T(i) + o, .12)
turma(C(159) + .1, C(162), .05, 2, 0, (6, 5)); TX = C(166) + .12
m.fundo(lambda s: ruido(s, 2500, 9000) * np.linspace(.1, 1, int(s * SR)) ** 2, C(162), TX, .12); m.add(subida(1.4), TX - 1.4, .24)
for k, t in enumerate(TX - np.geomspace(1.4, .05, 16)): m.add(clique(), t, .25)
m.add(explosao(1.8), TX, .75); m.add(metal(190, 1.4), TX, .3); turma(TX + .05, C(172), .17, 9, 1)
# fim de tarde, pedido
turma(C(172), C(172) + .6, .05, 2); m.fundo(grilo, C(172), C(181), .018)
for k in range(5): m.add(metal(1047 * 2 ** ([0, 4, 7, 12, 16][k] / 12), .9), C(177) + .16 * k, .05, (k - 2) * .3)
for i, lado in ((181, -.4), (182, 0), (184, .4)): m.add(pop(), T(i), .36, lado)
rir(C(184) + .1, 1, .2, so=(7,)); turma(C(184) + .5, C(190), .1, 5, 2); rir(C(181), 2, .07)
m.musica(bpm=138, tom=117, riff=(0, 4, 7, 4, 5, 9, 7, 4), calmos=[(C(28), C(38)), (C(61), C(72)), (C(78), C(95)), (C(148), TX), (C(172), C(181))], g=.75); m.fecha(g_fx=.95, g_mus=.36)
