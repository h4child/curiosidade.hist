"""Som da Praga da Dança. Uso (na raiz do ambiente): python3 episodes/danca-1518/som.py"""
import sys
from pathlib import Path
import numpy as np
AQUI = Path(__file__).resolve().parent
sys.path.insert(0, str(AQUI.parents[1] / "tools"))
from sons import Mix, batida, cai, clique, metal, norm, passo, pop, ruido, seno, tempo, vento, zunido, motor

m = Mix(AQUI); T = m.T; D = m.D
def tambor(f=90): q = tempo(.3); return norm(np.sin(2 * np.pi * (f * q + 2.5 * (1 - np.exp(-25 * q)))) * cai(.3, 14) + .3 * ruido(.3, 200, 2500) * cai(.3, 35))
def flauta(f, s=.22): q = tempo(s); return norm(np.sin(2 * np.pi * f * q + .5 * np.sin(2 * np.pi * 5.5 * q)) + .18 * np.sin(4 * np.pi * f * q) + .06 * ruido(s, 1500, 6000)) * np.minimum(1, np.minimum(q, s - q) * 40)
def casco(): return norm(ruido(.09, 300, 1800) * cai(.09, 45))
def sino(f=520): return metal(f, 1.8)
def borbulha(): q = tempo(.09); return np.sin(2 * np.pi * (260 * q + 2600 * q * q)) * cai(.09, 30)

def festa(a, b, g=1.0):   # dança: pés, tambor e flauta
    m.varios(passo, a, b, 9, .09 * g, .16 * g)
    notas = [0, 2, 3, 5, 7, 5, 3, 2]; i = 0; t = a
    while t < b - .1:
        m.add(tambor(90 if i % 4 == 0 else 130), t, (.2 if i % 2 == 0 else .12) * g, -.2)
        m.add(flauta(587 * 2 ** (notas[i % 8] / 12)), t, .075 * g, .3); t += .214; i += 1

C = lambda i: T(i) - .05
for c in [C(i) for i in (8, 14, 18, 20, 29, 32, 38, 43, 51, 56, 62, 64, 71, 75, 77, 83, 86, 89, 93, 101, 107, 114, 119, 125, 130, 136, 144, 153)]: m.add(zunido(.3), c - .15, .14)
m.varios(passo, 0, C(20), 14, .12, .12); festa(.0, C(8), .55)
m.add(sino(330), C(18), .12); m.fundo(vento, C(18), C(20), .06)
m.varios(passo, C(20), T(26), 5, .14, .14); m.varios(passo, T(27), C(32), 8, .16, .2)
for k in range(5): m.add(passo(), C(29) + .25 + .36 * k, .3)
m.add(batida(), T(37) + .15, .45); m.varios(passo, T(41), C(43), 8, .18, .2)
m.varios(passo, C(43), C(51), 16, .1, .24)
for t in np.arange(C(56), C(64), .09): m.add(borbulha(), t, .1 if t < C(62) else .04, .3)
m.add(pop(), T(57), .3); m.varios(passo, C(62), C(64), 16, .18, .2)
for i in range(14): m.add(batida(), C(64) + .15 + i * .15, .2, (i % 3 - 1) * .5); m.add(clique(), C(64) + .22 + i * .15, .2)
festa(C(71), C(77), 1.0); festa(C(77), C(93), 1.25); m.varios(passo, C(83), C(93), 30, .06, .12)
for k in range(4): m.add(batida(), T(97) + k * .28 + .3, .4, (k - 1.5) * .3)
m.add(sino(220), C(93), .14)
festa(C(101), T(104) - .1, .9); m.add(clique(), T(104), .4); m.add(batida(), T(104) + .05, .4); m.add(metal(200), T(104) + .1, .22)
for t in np.arange(C(107), C(114), .23): m.add(casco(), t, .3, .2); m.add(casco(), t + .07, .22, .2)
m.fundo(lambda s: motor(s, 17), C(107), C(114), .05)
for i, f in enumerate((440, 440, 523)): m.add(sino(f), C(114) + i * .75, .16)
for i, f in enumerate((880, 1174, 1320)): m.add(metal(f, 1.2), T(122) + i * .12, .12, (i - 1) * .5)
m.varios(passo, C(125), T(127), 10, .14, .1); m.add(sino(392), T(129), .2)
m.add(batida(), T(132) - .05, .3); m.add(zunido(.5), T(132), .25)
for k in range(9): m.add(borbulha(), T(133) + .1 + .13 * k, .2, (k % 3 - 1) * .3)
m.fundo(vento, C(136), C(144), .09)
for i, lado in ((144, -.4), (145, 0), (147, .4)): m.add(pop(), T(i), .34, lado)
festa(C(144), C(153), .5); festa(C(153), D, .55)
m.fundo(vento, 0, D, .03)
m.musica(bpm=132, tom=110, riff=(0, 3, 5, 3, 7, 5, 3, 2), calmos=[(C(32), C(43)), (C(51), C(62)), (C(93), C(101)), (C(125), C(144))], g=.8); m.fecha(g_fx=1.15, g_mus=.46)
