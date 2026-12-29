"""Som do Cher Ami. Uso (na raiz do ambiente): python3 episodes/cherami-1918/som.py"""
import re, sys
from pathlib import Path
import numpy as np
AQUI = Path(__file__).resolve().parent
sys.path.insert(0, str(AQUI.parents[1] / "tools"))
from sons import Mix, batida, cai, clique, explosao, metal, norm, passo, pop, ruido, seno, subida, tempo, tiro, vento, zunido

m = Mix(AQUI); T = m.T; D = m.D; C = lambda i: T(i) - .05
def asa(): return norm(ruido(.13, 120, 1300)) * np.sin(np.pi * np.linspace(0, 1, int(.13 * 48000))) ** 1.5
def voa(a, b, hz=9, g=.2):
    for k, t in enumerate(np.arange(a, b, 1 / hz)): m.add(asa(), t, g * (.8 + .4 * (k % 2)), .2 * (-1) ** k)
def arrulho(s=.55, f=310): q = tempo(s); return norm(np.sin(2 * np.pi * f * q + 5 * np.sin(2 * np.pi * 17 * q)) + .35 * np.sin(4 * np.pi * f * q)) * np.sin(np.pi * q / s) ** .7
def pio(s=.2, f=900): q = tempo(s); return norm(np.sin(2 * np.pi * (f * q - 1500 * q * q)) + .4 * np.sin(4 * np.pi * f * q)) * np.sin(np.pi * q / s) ** .5
def viva(s=.9): q = tempo(s); return norm(sum(np.sin(2 * np.pi * f * q * (1 + .02 * np.sin(9 * q + k))) + .4 * np.sin(4 * np.pi * f * q) for k, f in enumerate((210, 262, 318, 390))) + 1.4 * ruido(s, 400, 2600)) * np.sin(np.pi * q / s) ** .7
def risada(s=.8, f=300): q = tempo(s); return norm(np.sin(2 * np.pi * f * q * (1 - .15 * q)) + .5 * np.sin(4 * np.pi * f * q) + .6 * ruido(s, 500, 2500)) * np.maximum(0, np.sin(2 * np.pi * 6 * q)) * np.sin(np.pi * q / s) ** .5
def assobio(s=1.0): q = tempo(s); return np.sin(2 * np.pi * (1900 * q - 640 * q * q)) * (q / s) ** 1.5
def bala(): q = tempo(.2); return norm(np.sin(2 * np.pi * (3600 * q - 7000 * q * q)) * .6 + ruido(.2, 1500, 7000)) * np.sin(np.pi * q / .2)
def balas(a, b, n, g=.1):
    for k in range(int((b - a) * n)): m.add(bala(), a + (k + .5 * abs(np.sin(k * 7))) / n, g * (.6 + .5 * abs(np.sin(k * 3))), .9 * np.sin(k * 2.3))
def fuzis(a, b, n, g=.2):
    for k in range(int((b - a) * n)): m.add(tiro(), a + (k + .4 * abs(np.sin(k * 5))) / n, g * (.7 + .4 * abs(np.sin(k * 3))), .7 * np.sin(k * 2.1))
def folhas(a, b, g=.12): m.fundo(lambda s: ruido(s, 1800, 8000) * (.5 + .5 * np.sin(2 * np.pi * 9 * tempo(s))), a, b, g)

for c in sorted({int(x) for x in re.findall(r"plano\(W\((\d+)\)", (AQUI / "film.js").read_text())}): m.add(zunido(.3), C(c) - .15, .11)
# abertura e loop
for a, b in ((0, C(8)), (C(185), D)): m.fundo(vento, a, b, .12); voa(a + .05, b); balas(a, b, 7)
for t in (.15, .55, .95, 1.35): m.add(explosao(1.1), t, .2, np.sin(t * 9))
m.add(bala(), T(4) - .12, .3); m.add(batida(), T(4) + .02, .8); m.add(pio(.3, 1300), T(4) + .06, .22)
m.add(batida(), C(8) + .42, .6); m.add(metal(900, .7), C(8) + .45, .14); m.add(metal(900, .7), C(8) + .75, .1); m.add(viva(.7), C(8) + .4, .1)
# bolsão
for t in (C(11) + .2, C(11) + .7, C(12) + .1): m.add(explosao(1.4), t, .3, np.sin(t * 5))
fuzis(C(13), C(21), 6, .2); balas(C(18), C(21), 4)
for t in (C(14) + .1, C(16), C(17)): m.add(explosao(1.3), t, .26, np.sin(t * 5))
m.add(risada(.8, 220), C(18) + .2, .1)
for k in range(4): m.add(metal(1100 + 200 * (k % 2), .3), C(21) + .15 + .22 * k, .1)
for k in range(2): m.add(pop(), C(23) + .45 + .6 * k, .16)
for k in range(3): m.add(assobio(.9), C(26) + .25 * k, .09, (k - 1) * .6)
for t in (T(29) + .1, T(30) + .15, T(31) + .05, T(32) - .05, T(32) + .4, T(33) + .05): m.add(explosao(1.3), t, .5, .5 * np.sin(t * 7)); m.add(metal(140, .5), t + .03, .12)
for t in (C(34) + .12, C(35) + .05, C(36) - .02, C(37), C(38) + .15, C(39) + .2): m.add(assobio(.5), t - .5, .08); m.add(explosao(1.6), t, .55, .5 * np.sin(t * 7))
m.varios(passo, C(34), C(38), 14, .16, .2)
# o pombo
m.add(metal(500, .3), C(41) + .1, .08); m.add(arrulho(), C(43), .2); voa(C(43) + .1, C(46), 7, .13); m.add(clique(), C(44), .3); m.add(metal(1600, .4), C(46) - .3, .1)
m.add(arrulho(.5, 340), C(47) + .1, .2); m.add(metal(620, .7), C(50), .22); m.add(arrulho(.4, 380), C(51), .16)
m.add(pio(.25, 1200), C(52) + .2, .16); m.add(risada(.8, 170), C(52) + .3, .12); m.add(metal(1700, .4), C(53), .09)
m.add(clique(), T(57), .4); m.add(metal(1300, .5), C(59) + .15, .13); m.add(pop(), C(61), .3); m.add(zunido(.6, 500, 4000), C(61), .16)
for t in (C(65), C(67) + .1, C(69), C(71) - .1, C(73), C(74) + .1): m.add(explosao(1.3), t, .24, .6 * np.sin(t * 7))
# árvore
voa(C(77) + .25, C(80) + .15, 11, .22); m.add(viva(.6), C(77) + .2, .09); m.add(batida(), C(80) + .05, .25); folhas(C(80), C(80) + .4)
for t in (C(82), C(84)): m.add(explosao(1.3), t, .2, .6 * np.sin(t * 7))
m.add(arrulho(.6, 290), T(85) - .1, .26); m.add(viva(.9), C(86), .1)
for k in range(6): m.add(batida(), C(88) + .15 + .35 * k, .2, (-1) ** k * .3)
folhas(C(94), C(98), .26)
for k in range(12): m.add(norm(ruido(.07, 200, 1800) * cai(.07, 40)), C(94) + .1 * k, .14)
m.add(pio(.35, 1300), C(95), .2)
# decolagem e tiro
m.fundo(vento, C(98), C(101), .12); voa(C(98), C(101), 11, .24); balas(C(98), C(101), 12, .13); fuzis(C(101), C(104), 9, .28)
ti = T(106) + .02; m.fundo(vento, C(104), C(116), .1); m.add(subida(1.0), ti - .95, .2)
for k in range(3): m.add(np.r_[seno(55, .16) * cai(.16, 20), np.zeros(4300), seno(48, .18) * cai(.18, 18) * .8], C(104) + .25 * k, .35)
m.add(batida(), ti, 1.0); m.add(tiro(), ti - .03, .4); m.add(pio(.4, 1400), ti + .05, .24)
voa(C(109), C(116), 8, .2); balas(C(109), C(113), 7, .12)
for k in range(3): m.add(metal(1900, .3), C(109) + .15 + .35 * k, .07)
for i, f in enumerate((392, 523, 659, 784)): m.add(metal(f, 1.2), C(113) + .1 * i, .09, (i - 1.5) * .3)
# pombal e silêncio
m.add(batida(), C(116) + .42, .6)
for k in range(4): m.add(metal(900, .7), C(116) + .1 + .24 * k, .13)
m.add(arrulho(.5, 280), C(119) + .1, .18); m.add(metal(1500, .4), T(121), .1)
m.varios(passo, C(123), C(123) + 1, 9, .18, .2); m.add(metal(260, 1.4), T(127), .16); m.add(vento(1.0), T(126), .1)
# resgate
m.varios(passo, C(128), C(141), 9, .13, .16); m.add(viva(1.2), C(128) + .1, .17); m.add(viva(1.2), C(132), .13); m.add(viva(1.1), C(138), .1)
# medalha e perninha
m.add(arrulho(.5, 330), C(141) + .15, .2)
for i, f in enumerate((523, 659, 784, 1047)): m.add(metal(f, 1.0), C(145) + .15 + .08 * i, .12, (i - 1.5) * .3)
m.add(viva(1.0), C(145) + .1, .15); m.varios(clique, C(145), C(148), 14, .08, .12)
for k in range(5): m.add(norm(ruido(.06, 500, 3500) * cai(.06, 50) + seno(420, .06) * cai(.06, 45)), C(148) + .1 + .26 * k, .4)
m.add(risada(.8, 210), C(150), .12)
# suspeitos
for k in range(8): m.add(arrulho(.35, 270 + 40 * (k % 4)), C(153) + .15 + .24 * k, .13, .6 * np.sin(k * 2))
m.varios(passo, C(153), C(159), 4, .12, .14)
for k in range(9): m.add(pio(.18, 800 + 120 * (k % 4)), C(159) + .1 + .17 * k, .13, .7 * np.sin(k * 2.3))
voa(C(159) + .1, C(165), 12, .14)
# pedido e museu
for i, lado in ((166, -.4), (167, 0), (169, .4)): m.add(pop(), T(i), .36, lado)
m.add(arrulho(.5, 330), T(171), .16); voa(C(166), C(175), 5, .08); m.add(viva(1.0), T(173), .12)
m.add(metal(1047, 1.4), C(175) + .1, .1); m.add(metal(1319, 1.4), C(175) + .22, .08); m.add(arrulho(.5, 300), C(183), .18)
m.musica(bpm=138, tom=98, riff=(0, 0, 7, 5, 3, 5, 7, 10), calmos=[(C(21), C(29)), (C(41), C(64)), (C(80), C(88)), (C(104), C(113)), (C(119), C(128)), (C(141), C(144)), (C(153), C(166)), (C(175), C(185))]); m.fecha()
