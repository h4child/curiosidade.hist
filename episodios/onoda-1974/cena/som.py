"""Som do Hiroo Onoda. Uso (na raiz do ambiente): python3 episodes/onoda-1974/som.py"""
import sys
from pathlib import Path
import numpy as np
AQUI = Path(__file__).resolve().parent
sys.path.insert(0, str(AQUI.parents[1] / "tools"))
from sons import Mix, batida, cai, clique, mar, metal, motor, norm, passo, pop, ruido, seno, subida, tempo, tiro, vento, zunido

m = Mix(AQUI); T = m.T; D = m.D; C = lambda i: T(i) - .05
def macaco(n=3, f=720):   # guinchos curtos do macaco
    y = []
    for k in range(n): q = tempo(.11); y += [norm(np.sin(2 * np.pi * (f * q + 1900 * q * q)) + .5 * np.sin(4 * np.pi * (f * q + 1900 * q * q))) * np.sin(np.pi * q / .11), np.zeros(int(.035 * 48000))]
    return np.concatenate(y)
def papel(): return norm(ruido(.16, 1800, 9000) * np.abs(np.sin(2 * np.pi * 23 * tempo(.16))) * cai(.16, 9))
def rasga(): return norm(ruido(.38, 1200, 8000) * (.4 + .6 * np.abs(np.sin(2 * np.pi * 31 * tempo(.38)))) * np.linspace(.4, 1, int(.38 * 48000)))
def viva(s=.9): q = tempo(s); return norm(sum(np.sin(2 * np.pi * f * q * (1 + .02 * np.sin(9 * q + k))) for k, f in enumerate((210, 262, 318, 390))) + 1.4 * ruido(s, 400, 2600)) * np.sin(np.pi * q / s) ** .7
def urro(s=.9): q = tempo(s); return norm(np.tanh(3 * np.sin(2 * np.pi * (95 * q - 14 * q * q) + 3 * np.sin(2 * np.pi * 27 * q))) + ruido(s, 100, 900)) * np.sin(np.pi * q / s) ** .6
def grilos(s): q = tempo(s); return norm(np.sin(2 * np.pi * 3900 * q) * (np.sin(2 * np.pi * 21 * q) > .2) * (np.sin(2 * np.pi * 1.3 * q) > -.3) + .5 * np.sin(2 * np.pi * 3100 * q) * (np.sin(2 * np.pi * 17 * q + 1) > .4))
def passaro(): q = tempo(.3); return np.sin(2 * np.pi * (1500 * q + 300 * np.sin(2 * np.pi * 9 * q) / 9)) * np.sin(np.pi * q / .3)
def sino(f=440, s=2.4): return norm(sum(seno(f * k, s) * cai(s, 1.6 + i) / (i + 1) for i, k in enumerate((1, 2.0, 2.98, 4.2))))

cortes = (7, 13, 17, 20, 25, 28, 32, 35, 41, 47, 51, 56, 58, 62, 66, 70, 74, 76, 80, 84, 85, 107, 118, 122, 126, 129, 130, 132, 138, 141, 144, 148, 152, 155, 158, 164, 170, 174, 178, 183, 185, 191, 195, 200, 209)
for c in cortes: m.add(zunido(.28), C(c) - .14, .11)
SELVA = ((0, 17), (47, 85), (107, 118), (126, 132), (138, 155), (164, 191), (200, None))
for a, b in SELVA: m.fundo(grilos, C(a) if a else 0, C(b) if b else D, .022)
for a in (0, 47, 66, 107, 138, 164, 200): m.add(passaro(), (C(a) if a else 0) + .5, .05, .6); m.add(passaro(), (C(a) if a else 0) + .85, .04, -.5)
for a, b in ((17, 47), (118, 126)): m.fundo(mar, C(a), C(b), .09)
# abertura e loop
for t in (.28, .85): m.add(tiro(), t, .42, .15)
for t in (D - 1.35, D - .75): m.add(tiro(), t, .36, .15)
m.varios(passo, 0, C(7), 11, .15, .2); m.varios(passo, C(209), D, 11, .15, .2); m.add(macaco(), 1.3, .1, .5); m.add(macaco(3, 800), D - 1.6, .09, .5); m.varios(papel, 0, C(17), 6, .05, .09)
m.add(tiro(), C(7) + .25, .32); m.add(batida(), C(10) + .1, .45); m.add(papel(), C(10) + .1, .4); m.add(macaco(5, 660), C(13) + .15, .15, .5)
# praia
m.varios(passo, C(17), C(25), 8, .1, .13); m.fundo(lambda s: motor(s, 52), C(17), C(20), .1); m.add(clique(), C(22) + .3, .3); m.add(batida(), C(28), .25)
m.fundo(lambda s: motor(s, 34), C(35), C(41), .2); m.add(pop(), C(43) + .2, .25); m.fundo(lambda s: motor(s, 55), C(41), C(47), .1)
for i in (49, 53, 54, 55): m.add(pop(), T(i), .3, (i - 52) * .15); m.add(papel(), T(i), .12)
# avião e papéis
m.fundo(lambda s: motor(s, 58), C(56), C(58) + .2, .42); m.fundo(lambda s: ruido(s, 80, 700), C(56), C(58), .2); m.varios(papel, C(56), C(76), 9, .07, .11); m.add(macaco(4), C(58) + .1, .13)
m.add(rasga(), C(63), .3); m.add(papel(), T(70), .25); m.add(zunido(.3, 600, 4000), T(74) + .1, .2); m.add(macaco(2, 480), T(75), .1, .5)
# anos, comida, aldeia
for k in range(3): m.add(pop(), C(76) + .32 * k, .22); m.varios(passo, C(76), C(80), 6, .12, .12)
for k in range(4): m.add(norm(ruido(.07, 300, 2500) * cai(.07, 50)), C(80) + .15 + .24 * k, .22)
m.add(batida(), C(84) + .18, .7); m.add(metal(240, .4), C(84) + .18, .15); m.varios(passo, C(85), C(92), 15, .15, .19); m.add(viva(1.0), C(85), .16); m.add(viva(.9), C(88), .12); m.add(macaco(4), C(87), .1, .5)
# luto: só vento e sino
m.fundo(vento, C(92), C(107), .1); m.add(sino(294), C(92) + .1, .16); m.add(sino(262), C(99), .14); m.add(sino(220), C(111), .15); m.fundo(vento, C(111), C(118), .12)
m.varios(passo, C(107), C(111), 4, .1, .1)
# 1974
m.add(viva(.7), C(122), .06); m.varios(passo, C(118), C(129), 5, .1, .1); m.add(macaco(3), C(119), .1, .5)
for i in (129, 131): m.add(pop(), T(i), .34)
m.add(metal(880, .8), T(131), .1); m.add(urro(1.0), C(132) + .05, .34); m.varios(passo, C(132), C(138), 11, .16, .2); m.fundo(vento, C(132), C(138), .15)
m.add(subida(.7), C(141) - .7, .12); m.add(clique(), C(141), .5); m.add(clique(), C(141) + .12, .4); m.add(clique(), C(146) + .1, .5); m.add(batida(), T(148), .3)
# livraria
for i, f in enumerate((523, 659, 784)): m.add(metal(f, .8), C(155) + .1 * i, .09)
m.varios(passo, C(155), C(158), 9, .12, .12)
for k in range(12): m.add(batida(), C(163) + .12 + .035 * k, .22, np.sin(k * 3) * .6); m.add(papel(), C(163) + .1 + .04 * k, .13)
# a ordem e as armas
m.varios(passo, C(164), C(170), 6, .12, .12); m.add(papel(), T(170), .3); m.add(batida(), T(174), .5); m.add(sino(330), C(176), .12)
m.add(metal(1250, 1.2), C(181) + .02, .24); m.add(batida(), C(181) + .02, .3)
for k in range(4): m.add(batida(), C(182) + .02 + .06 * k, .28, (k - 1.5) * .3)
for k in range(34): m.add(metal(1900 + 700 * np.sin(k * 2.3), .22), C(183) + .1 + .026 * k, .06, np.sin(k * 1.7) * .7)
for k, t in enumerate((C(189) + .05, C(190) + .1)): m.add(tiro(), t, .6); m.add(viva(.5), t + .12, .1); m.add(batida(), t + .6, .3, .4)
m.add(viva(1.4), C(191), .2); m.add(viva(1.3), C(195), .22); m.varios(clique, C(191), C(200), 24, .08, .13)
for i, lado in ((200, -.4), (201, 0), (203, .4)): m.add(pop(), T(i), .36, lado)
m.add(macaco(4), C(204), .12); m.add(viva(1.0), C(206), .1)
m.musica(bpm=132, tom=104, riff=(0, 0, 3, 5, 7, 5, 3, 0), calmos=[(C(47), C(56)), (C(92), C(118)), (C(138), C(155)), (C(170), C(178))], g=.8); m.fecha(g_fx=.86, g_mus=.34)
