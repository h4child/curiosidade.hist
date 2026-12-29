"""Som do Wojtek. Uso (na raiz do ambiente): python3 episodes/wojtek-1944/som.py"""
import sys
from pathlib import Path
import numpy as np
AQUI = Path(__file__).resolve().parent
sys.path.insert(0, str(AQUI.parents[1] / "tools"))
from sons import Mix, batida, bipe, cai, clique, explosao, metal, mar, motor, norm, passo, pop, ruido, seno, tempo, vento, zunido

m = Mix(AQUI); T = m.T; D = m.D; C = lambda i: T(i) - .05
def rugido(s=.7, f=95): q = tempo(s); e = np.sin(np.pi * np.minimum(1, q / s) ** .6) ** 1.2; return norm(np.tanh(3 * (np.sin(2 * np.pi * f * q + 2.5 * np.sin(2 * np.pi * 27 * q)) + .5 * np.sin(4 * np.pi * f * q)) + 1.2 * ruido(s, 150, 1400))) * e
def grunhido(): return rugido(.32, 130)
def patada(): return norm(ruido(.2, 40, 320) * cai(.2, 24) + seno(58, .2) * cai(.2, 18))
def goles(): q = tempo(.13); return np.sin(2 * np.pi * (170 * q + 900 * q * q)) * cai(.13, 18)
def viva(s=.9): q = tempo(s); return norm(sum(np.sin(2 * np.pi * f * q * (1 + .02 * np.sin(9 * q + k))) + .4 * np.sin(4 * np.pi * f * q) for k, f in enumerate((210, 262, 318, 390))) + 1.4 * ruido(s, 400, 2600)) * np.sin(np.pi * q / s) ** .7
def chuva(s): return ruido(s, 1200, 8000)
def apito(s=1.3): q = tempo(s); return norm(np.sin(2 * np.pi * 116 * q) + .8 * np.sin(2 * np.pi * 146 * q) + .3 * ruido(s, 100, 900)) * np.minimum(1, np.minimum(q, s - q) * 9)
def assobio(s=.5): q = tempo(s); return np.sin(2 * np.pi * (1500 * q - 900 * q * q)) * (q / s) ** 2

cortes = (4, 9, 15, 19, 22, 24, 26, 30, 37, 44, 48, 50, 53, 58, 61, 68, 72, 76, 79, 82, 84, 89, 97, 102, 106, 109, 112, 117, 123, 128, 132, 135, 139, 144, 148, 151, 156, 165)
for c in cortes: m.add(zunido(.3), C(c) - .15, .12)
def bombas(L):
    for t, k in L:
        if 0 <= t < D: m.add(assobio(.35), t - .35, .05, .4); m.add(explosao(1.4), t, .34 * k, np.sin(t * 9) * .4)
def anda(a, b, por=.5, g=.3):
    t = a
    while t < b: m.add(patada(), t, g); t += por
# abertura e loop
B0 = [(-.35, 1), (.35, 1), (1.05, 1.1)]; bombas(B0); m.add(explosao(1.2), 0, .22); bombas([(D + t, .9) for t, _ in [(-1.4, 1), (-.35, 1)]])
anda(.1, C(9), .33, .26); m.add(rugido(.8), C(4) + .3, .2); bombas([(C(4) + .1, 1), (C(4) + .55, .8), (C(7) - .1, .9), (C(8) - .1, 1.1)])
# marcha
for t in np.arange(C(9), C(19), .28): m.add(passo(), t, .24, -.2); m.add(passo(), t + .015, .2, .3)
m.add(batida(), T(21) + .02, .5); m.add(clique(), T(21) + .1, .4)
# irã
m.fundo(lambda s: motor(s, 38), C(22), C(24), .16); m.fundo(vento, C(22), C(37), .05)
for k in range(4): m.add(ruido(.12, 400, 3000) * cai(.12, 20), C(24) + .1 + .14 * k, .12)
m.add(pop(), T(25) + .15, .4); m.add(rugido(.35, 260), T(25) + .25, .2); m.add(viva(), T(26) + .2, .2); m.add(rugido(.4, 240), T(28), .16)
for k in range(8): m.add(goles(), C(30) + .3 + .3 * k, .26)
# acampamento
anda(C(37), C(44), .3, .2)
for i in (38, 40, 42): m.add(pop(), T(i), .34)
m.add(rugido(.7), T(44) + .1, .26); m.add(viva(1.1), T(45), .16); m.add(rugido(.4, 120), T(47), .16)
for k in range(4): m.add(patada(), C(44) + .35 * k, .32)
m.add(clique(), T(48) + .22, .4); m.add(grunhido(), T(49), .16)
for k in range(3): m.add(goles(), T(50) + .1 + .22 * k, .34)
m.add(metal(900, .4), T(52) + .3, .12); m.add(grunhido(), T(52) + .38, .16)
# chuveiro
anda(C(53), T(55), .2, .2); m.add(metal(600, .5), T(57), .3); m.fundo(chuva, T(57), T(64) + .1, .11); m.add(rugido(.6, 110), T(59), .12)
for k, t in enumerate((T(65), T(66) + .1, T(67) + .1)): m.add(pop(), t, .22)
m.add(viva(.7), T(66), .12)
# porto
m.fundo(mar, C(68), C(97), .08); m.add(apito(), C(68) + .05, .2); m.varios(passo, C(72), C(76), 7, .14, .18); m.add(patada(), T(77), .3)
m.add(rugido(.5, 80), T(83) + .1, .1); m.add(pop(), T(88) + .1, .4); m.add(viva(1.0), T(88) + .15, .24)
m.add(ruido(.25, 900, 6000) * cai(.25, 12), T(89), .22); m.add(batida(), T(94) + .12, .75); m.add(metal(180, .4), T(94) + .12, .14)
# batalha
for k, (t, l) in enumerate(((T(97) + .05, -.4), (T(98) + .05, 0), (T(100), .4), (T(101) + .1, -.4))): m.add(explosao(1.1), t, .42, l); m.add(metal(140, .5), t + .06, .12, l)
for k in range(4): m.add(explosao(1.3), C(97) + .3 + k * .45, .1, .6)
m.varios(passo, C(97), C(109), 7, .12, .16); bombas([(C(102) + .2, .7), (C(104) + .3, .7), (C(106) + .3, .7), (C(110), .7), (C(111) + .1, .8)])
m.add(grunhido(), T(107), .1); m.add(rugido(1.0, 85), T(110) + .1, .32); m.add(patada(), T(111) + .05, .5)
anda(C(112), C(117), .3, .28); anda(C(117), C(123), .33, .28)
bombas([(C(112) + .1, .8), (C(113), .8), (C(114) + .15, .7), (C(115) + .1, .8), (C(117) + .05, .9), (C(119), .9), (C(120) + .05, 1), (C(121) + .1, .9), (C(122) + .12, 1), (C(123) + .12, 1.2), (C(126), .8)])
m.add(zunido(.7, 500, 3500), T(124), .28); m.add(batida(), T(126), .7); m.add(metal(260, .5), T(126), .16); m.add(rugido(.5), T(127), .22)
# promoção e símbolo
m.add(clique(), T(131), .4)
for i, f in enumerate((523, 659, 784, 1047)): m.add(metal(f, 1.0), T(131) + .08 * i, .1, (i - 1.5) * .3)
m.add(viva(1.2), T(131) + .1, .28); m.fundo(lambda s: motor(s, 34), C(132), C(135), .16); m.add(rugido(.5), T(134), .18); m.fundo(lambda s: ruido(s, 200, 1200) * (.5 + .5 * np.sin(2 * np.pi * 5 * tempo(s))), C(135), C(139), .06)
# zoológico
for k in range(9): f = 2300 + 500 * np.sin(k * 3); m.add(bipe(f, .07), C(139) + .3 + .55 * k, .05, np.sin(k * 2) * .7); m.add(bipe(f * 1.2, .06), C(139) + .4 + .55 * k, .04, np.sin(k * 2) * .7)
m.add(viva(.6), C(148) + .1, .1); m.add(rugido(.7, 100), T(150) + .1, .3); m.varios(patada, T(150), C(151), 6, .2, .2); m.add(rugido(.5, 120), T(153), .16)
for i, lado in ((156, -.4), (157, 0), (159, .4)): m.add(pop(), T(i), .36, lado)
m.varios(passo, C(156), C(165), 7, .12, .14); m.add(viva(.9), T(163), .14); anda(C(165), D, .33, .24)
m.musica(bpm=126, tom=98, riff=(0, 0, 5, 3, 7, 5, 3, 2), calmos=[(C(24), C(37)), (C(76), C(86)), (C(102), C(109)), (C(139), C(148))], g=.8); m.fecha(g_fx=.86, g_mus=.38)
