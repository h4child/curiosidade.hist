"""Som do gato espião. Uso (na raiz do ambiente): python3 episodes/gato-1967/som.py"""
import sys
from pathlib import Path
import numpy as np
AQUI = Path(__file__).resolve().parent
sys.path.insert(0, str(AQUI.parents[1] / "tools"))
from sons import Mix, batida, bipe, cai, clique, explosao, metal, motor, norm, passo, pop, ruido, seno, subida, tempo, zunido

m = Mix(AQUI); T = m.T; D = m.D; C = lambda i: T(i) - .05
def miau(s=.55, f=620, sobe=.45):   # vogal que abre e fecha: "mi-a-u"
    q = tempo(s); u = q / s; fr = f * (1 + sobe * np.sin(np.pi * np.minimum(1, u * 1.25)) - .3 * u) * (1 + .012 * np.sin(2 * np.pi * 7 * q)); y = 2 * np.pi * np.cumsum(fr) / 48000; a = np.sin(np.pi * u) ** 1.5
    return norm(np.sin(y) + (.25 + .7 * a) * np.sin(2 * y) + .6 * a * np.sin(3 * y) + .3 * a * np.sin(4 * y) + .04 * ruido(s, 1500, 6000)) * np.sin(np.pi * u) ** .5
def ronrom(s): q = tempo(s); return norm(ruido(s, 60, 500) * (.5 + .5 * np.sin(2 * np.pi * 25 * q)) ** 2) * (.65 + .35 * np.sin(2 * np.pi * .7 * q))
def viva(s=.9): q = tempo(s); return norm(sum(np.sin(2 * np.pi * f * q * (1 + .02 * np.sin(9 * q + k))) + .4 * np.sin(4 * np.pi * f * q) for k, f in enumerate((210, 262, 318, 390))) + 1.4 * ruido(s, 400, 2600)) * np.sin(np.pi * q / s) ** .7
def risada(s=.8, f=300): q = tempo(s); return norm(np.sin(2 * np.pi * f * q * (1 - .15 * q)) + .5 * np.sin(4 * np.pi * f * q) + .6 * ruido(s, 500, 2500)) * np.maximum(0, np.sin(2 * np.pi * 6 * q)) * np.sin(np.pi * q / s) ** .5
def freada(s=.6): q = tempo(s); return norm(np.sin(2 * np.pi * 900 * q + 3 * np.sin(2 * np.pi * 70 * q)) + ruido(s, 700, 3000)) * np.minimum(1, (s - q) * 6)
def buzina(): return norm(seno(392, .28) + seno(494, .28) + .5 * seno(784, .28)) * np.minimum(1, np.minimum(tempo(.28), .28 - tempo(.28)) * 60)
def caco(): return norm(metal(1900, .5) + ruido(.5, 2500, 9000) * cai(.5, 12))
def palma(): return norm(ruido(.05, 900, 5000) * cai(.05, 70))
def passaro(f=2900): q = tempo(.16); return np.sin(2 * np.pi * (f * q + 2600 * q * q)) * np.sin(np.pi * q / .16)
def radio(s): return ruido(s, 900, 3200) * (.4 + .6 * (np.sin(2 * np.pi * 3.1 * tempo(s)) > 0))
def fanfarra(t, g=.1):
    for i, f in enumerate((523, 659, 784, 1047)): m.add(metal(f, .9), t + .08 * i, g, (i - 1.5) * .3)
def corre(a, b, g=.17): m.varios(passo, a, b, 12, g, g)

for c in (6, 12, 17, 23, 27, 31, 36, 40, 43, 47, 51, 54, 60, 66, 69, 74, 76, 80, 84, 88, 94, 97, 98, 102, 107, 111, 116, 118, 123, 126, 127, 132, 137, 140, 146, 147, 150, 154, 158, 164, 168, 172, 176, 180, 184, 193): m.add(zunido(.3), C(c) - .15, .12)
# abertura e loop: a perseguição do fim continua no começo
corre(0, C(6)); corre(C(193), D); m.add(miau(.45, 700), .5, .13); m.add(viva(.8), .9, .08); m.add(viva(.8), D - 1.2, .1); m.fundo(lambda s: ruido(s, 80, 500), 0, C(6), .03)
m.add(batida(), T(8), .45); fanfarra(T(9), .12); m.add(viva(1.0), T(9), .15); m.add(miau(.5, 600), T(11) + .1, .12)
m.varios(passo, C(12), C(17), 5, .07, .09); m.add(pop(), C(12) + .5, .25)
m.add(miau(.4, 760), C(17) + .1, .15); m.add(batida(), C(17) + .85, .35); m.add(risada(.7, 330), T(22), .08); corre(C(19), C(23), .1)
# Washington e a embaixada
m.fundo(lambda s: motor(s, 44), C(23), C(27), .1); m.add(buzina(), C(23) + .5, .1, -.4); m.add(buzina(), C(23) + .85, .1, -.4)
m.varios(passo, C(27), C(31), 4, .16, .18); m.fundo(radio, C(31), C(36), .05); m.add(bipe(1300), C(31) + .2, .06); m.add(pop(), C(31) + .3, .3); m.add(pop(), C(31) + .5, .3, .4)
m.fundo(lambda s: ruido(s, 250, 900) * (.5 + .5 * np.sin(2 * np.pi * 5 * tempo(s))), C(36), C(40), .05)
m.varios(passo, C(40), C(43), 5, .05, .06); m.add(miau(.65, 660), T(46) + .5, .2); m.fundo(ronrom, C(43), C(47), .12)
# clínica: raio-x e aparelhos
m.add(metal(1500, .6), C(47) + .3, .08); m.add(miau(.4, 560, .2), C(47) + .7, .09)
for i in (51, 54, 60): m.fundo(lambda s: seno(118, s) + .5 * seno(236, s), C(i), C(i) + .9, .06)
for i in (53, 56, 59, 65): m.add(bipe(1500), T(i), .1); m.add(bipe(1900), T(i) + .14, .1)
m.add(subida(T(68) - C(66)), C(66), .18); m.add(clique(), T(68), .4); m.add(bipe(2100, .25), T(68) + .05, .12)
# o projeto
fanfarra(T(72), .13); m.add(viva(1.0), T(72), .13); m.add(batida(), C(69) + .1, .4); m.add(batida(), T(74), .5); m.add(metal(780, .7), T(75) + .1, .1)
# o treino
m.fundo(ronrom, C(76), C(80), .1); q = T(83) + .12
m.varios(clique, C(80), q, 7, .08, .1); m.add(zunido(.25, 600, 4000), q, .15); m.add(batida(), q + .38, .4); m.add(caco(), q + .38, .4)
m.add(miau(.35, 700, .2), T(88) - .3, .08); m.varios(clique, C(88), C(94), 5, .05, .06)
corre(C(94), C(97), .11); m.add(miau(.5, 720), C(94) + .1, .13); m.add(miau(.75, 420, .6), C(97) + .05, .13)
m.varios(passo, C(98), C(102), 4, .1, .06); m.add(norm(seno(300, .5) * cai(.5, 5) + seno(220, .5) * cai(.5, 5)), T(101), .06)
m.add(zunido(.6, 300, 3000), C(102) + .45, .26); m.add(viva(1.0), C(102) + .6, .14); m.add(batida(), C(107) - .15, .3); m.varios(palma, C(102), C(107), 14, .06, .1)
# a missão
m.fundo(lambda s: motor(s, 40), C(107), C(111), .2); m.add(freada(.4), T(110), .06)
for k in range(6): m.add(passaro(2700 + 300 * (k % 3)), C(111) + .15 + .24 * k, .05, (-1) ** k * .5)
m.fundo(radio, C(116), C(118), .06); m.add(bipe(1300), C(116) + .1, .08); m.add(bipe(1700), C(116) + .3, .08)
m.add(metal(140, .9), T(119), .14); m.add(norm(ruido(.45, 120, 1400)), T(119), .16); m.add(batida(), T(121), .45); m.add(pop(), T(122), .2); m.add(batida(), C(123) + .02, .3)
m.varios(passo, C(123), C(126), 5, .07, .08); m.add(subida(.9), T(126) - .5, .16)
m.add(buzina(), T(126) + .15, .2); m.add(buzina(), T(126) + .5, .22); m.add(freada(.8), T(126) + .3, .24)
# duas versões
m.fundo(lambda s: motor(s, 48), C(132), T(134), .16); m.add(freada(.6), T(134) - .1, .22); m.add(batida(), T(135), .6); m.add(explosao(1.0), T(135), .28)
for k in range(4): m.add(metal(1500 - 160 * k, .4), T(135) + .35 + .17 * k, .08, (k - 1.5) * .4)
m.fundo(radio, C(137), C(140), .1); m.add(bipe(400, .5), T(139), .08)
m.add(miau(.5, 640), C(140) + .5, .17); m.add(metal(620, .5), T(144), .08); m.add(batida(), T(146), .5)
for k, x in enumerate((.4, .6, .85)): m.add(pop(), T(147) + x, .32, (k - 1) * .4); m.add(metal(1300 + 250 * k, .4), T(147) + x + .75, .09, (k - 1) * .4)
m.fundo(ronrom, C(150), C(154), .22); fanfarra(T(154), .12); m.add(viva(1.2), T(154), .16)
for k in range(4): m.add(risada(.7, 260 + 50 * k), C(154) + .15 + .24 * k, .08, (k - 1.5) * .4)
# cancelado e a conquista
tb = T(163) + .1; m.add(subida(1.0), tb - 1.02, .18); m.add(batida(), tb, 1.); m.add(explosao(.8), tb, .4)
m.add(viva(1.0), C(164) + .1, .11); m.varios(palma, C(164), C(172), 14, .07, .12); fanfarra(T(169), .14); m.add(viva(1.3), T(169), .16)
m.fundo(lambda s: norm(np.sign(np.sin(2 * np.pi * 13 * tempo(s))) * ruido(s, 500, 4000)), C(172), C(176), .05)
for k in range(3): m.add(batida(), T(176) + .2 + (T(179) - T(176)) / 3 * k, .42); m.add(bipe(660 + 110 * k, .1), T(176) + .2 + (T(179) - T(176)) / 3 * k, .08)
m.add(viva(1.4), T(180), .16); fanfarra(T(182), .12); m.add(miau(.45, 620), T(183) + .35, .14)
for i, l in ((184, -.4), (185, 0), (187, .4)): m.add(pop(), T(i), .36, l)
m.fundo(ronrom, C(188), C(193), .1); m.add(miau(.5, 680), C(193) - .25, .12)
m.musica(bpm=126, tom=98, riff=(0, 3, 7, 6, 5, 3, 0, -2), calmos=[(C(40), C(47)), (C(74), C(80)), (C(97), C(102)), (C(116), C(127)), (C(137), C(140)), (C(158), tb + .4), (C(172), C(180))], g=.8); m.fecha(g_fx=1.05, g_mus=.44)
