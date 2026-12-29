"""Som do Grande Fedor. Uso (na raiz do ambiente): python3 episodes/fedor-1858/som.py"""
import sys
from pathlib import Path
import numpy as np
AQUI = Path(__file__).resolve().parent
sys.path.insert(0, str(AQUI.parents[1] / "tools"))
from sons import Mix, batida, cai, explosao, filtro, mar, metal, norm, passo, pop, ruido, seno, subida, tempo, vento, zunido

m = Mix(AQUI); T = m.T; D = m.D; C = lambda i: T(i) - .05
def bolha(k=1.): q = tempo(.13); return np.sin(2 * np.pi * (220 * k * q + 1500 * q * q)) * np.sin(np.pi * q / .13)
def ploft(k=1.): q = tempo(.26); return norm(ruido(.26, 80, 900) * cai(.26, 17) + np.sin(2 * np.pi * (190 * q - 330 * q * q) * k) * cai(.26, 14))
def rugido(s=1.1, f=68): q = tempo(s); y = np.tanh(3 * np.sin(2 * np.pi * f * q * (1 + .18 * np.sin(np.pi * q / s)) + 2.5 * np.sin(2 * np.pi * 27 * q))); return norm(filtro(y + .6 * ruido(s, 80, 900), 50, 1100)) * np.sin(np.pi * np.minimum(1, q / s)) ** .5
def viva(s=.9): q = tempo(s); return norm(sum(np.sin(2 * np.pi * f * q * (1 + .02 * np.sin(9 * q + k))) for k, f in enumerate((210, 262, 318, 390))) + 1.4 * ruido(s, 400, 2600)) * np.sin(np.pi * q / s) ** .7
def grito(s=.5, f=520): q = tempo(s); y = 2 * np.pi * f * (q + .12 * np.sin(np.pi * q / s) * s); return norm(np.sin(y) + .6 * np.sin(2 * y) + .4 * np.sin(3 * y)) * np.sin(np.pi * q / s) ** .5
def agua(s): return norm(ruido(s, 300, 3500)) * (.7 + .3 * np.sin(2 * np.pi * 3 * tempo(s)))
def buzina(): return norm(seno(392, .28) + seno(494, .28)) * np.minimum(1, np.minimum(tempo(.28), .28 - tempo(.28)) * 60)
def casco(): return norm(ruido(.09, 500, 2600) * cai(.09, 50) + seno(420, .09) * cai(.09, 45))
def pa(): return norm(ruido(.2, 600, 4500) * cai(.2, 16))
def sino(f=196, s=2.4): return norm(sum(seno(f * k, s) * cai(s, 1.4 + i) / (i + 1) for i, k in enumerate((1, 2, 2.4, 3, 4.2))))
def corre(a, b, g=.17): m.varios(passo, a, b, 13, g, g)
def ferve(a, b, por=12, g=.13): m.varios(lambda: bolha(.7 + 1.1 * np.random.rand()), a, b, por, g, g)

for c in (7, 12, 16, 21, 27, 33, 37, 45, 49, 53, 60, 62, 65, 72, 74, 82, 84, 89, 96, 99, 103, 107, 113, 117, 120, 126, 131, 142, 145, 147, 154, 158, 160, 166, 169, 178): m.add(zunido(.3), C(c) - .15, .12)
# abertura e loop
for a, b in ((0, C(7)), (C(178), D)): corre(a, b, .19); m.add(rugido(1.2), a + .15, .3)
for k in range(3): m.add(grito(.45, 430 + 90 * k), .15 + .4 * k, .1, (k - 1) * .5)
m.add(explosao(1.2), C(7), .3); m.add(rugido(1.0, 58), T(9), .4); m.fundo(agua, C(7), C(12), .07)
# rio
m.fundo(mar, C(12), C(27), .1); m.add(sino(), C(12), .2); ferve(C(16), C(21), 9); m.add(ploft(1.4), C(16) + .05, .3); m.add(ploft(.9), C(16) + 1.1, .3)
m.fundo(agua, C(21), C(27), .1)
for k in range(9): m.add(ploft(.8 + .1 * k), C(21) + .15 + .22 * k, .24, (k % 3 - 1) * .5)
# privada
for i, f in enumerate((523, 659, 784, 1047)): m.add(metal(f, .9), T(31) + .07 * i, .09)
m.add(batida(), C(30) + .3, .25); m.add(metal(900, .4), C(33), .2); m.fundo(agua, T(33), C(45), .16)
for k in range(8): m.add(bolha(.6 + .12 * k), C(37) + .2 * k, .22)
for k in range(5): m.add(ploft(1.1), T(41) + .2 * k, .25)
# calor
m.fundo(lambda s: norm(seno(3900, s) + seno(4130, s)) * (.5 + .5 * np.sin(2 * np.pi * 11 * tempo(s))), C(45), C(49), .03); ferve(C(49), C(53), 26, .2); m.fundo(mar, C(45), C(65), .07)
# rainha
for k in range(4): m.add(ploft(.7), C(53) + .25 + .5 * k, .14)
for i, f in enumerate((392, 523, 659, 523, 784)): m.add(norm(sum(seno(f * k, .22) / k for k in range(1, 7))) * cai(.22, 8), C(53) + .15 + .16 * i, .07)
m.add(rugido(1.1), C(60) + .1, .22); m.fundo(agua, C(62), C(65), .2)
for k in range(10): m.add(ploft(.8), C(62) + .12 * k, .16)
# cortinas, cal
m.fundo(agua, C(65), C(72), .1); m.add(ploft(.8), T(67), .3); m.add(ploft(1), T(69), .3); m.add(batida(), C(72), .5); m.add(rugido(1.0), C(72) + .1, .42); m.add(metal(330, .7), C(72) + .4, .2)
for k in range(8): m.add(pa(), C(74) + .1 + .25 * k, .2, (k % 3 - 1) * .5)
m.add(subida(.28), C(82), .25); m.add(explosao(1.0), C(82) + .28, .6)
# Disraeli
corre(C(84), C(96), .19); m.add(rugido(1.0), T(86), .22); m.add(rugido(.8, 80), T(92), .18)
for k in range(12): m.add(metal(1500 + 260 * (k % 4), .35), C(96) + .08 * k, .1, (k % 3 - 1) * .5)
# estrada
for k in range(16): m.add(casco(), C(99) + .155 * k, .17, .2 * (-1) ** k)
m.add(rugido(1.0, 60), C(103) + .2, .25)
# lei
m.add(viva(1.2), C(107), .15); m.add(viva(1.1), C(113), .24); m.add(batida(), T(115), .5)
for i, f in enumerate((523, 659, 784, 1047)): m.add(metal(f, 1.0), T(115) + .07 * i, .1, (i - 1.5) * .3)
# obra e túneis
for k in range(7): m.add(pa(), C(117) + .1 + .22 * k, .22, (k % 3 - 1) * .5)
for k in range(24): m.add(batida(), C(120) + .1 * k, .1 + .08 * (k % 3), (k % 5 - 2) * .3)
corre(C(120), C(126), .1)
for k in range(26): m.add(batida(), C(126) + .07 * k, .2, (k % 5 - 2) * .3)
# cólera
m.add(rugido(.8, 95), T(136), .12); m.add(metal(196, .8), C(142), .3); m.add(metal(185, .8), C(142) + .22, .3); ferve(C(142), C(147), 20, .2)
m.fundo(lambda s: zunido(s, 200, 1800), C(147), C(154), .28); m.add(rugido(1.6, 90), C(147) + .3, .22); m.add(pop(), C(154) - .05, .5)
m.add(viva(1.3), C(154), .26); m.add(ploft(1.2), C(154) + .9, .2); m.add(pop(), C(158), .3); m.add(pop(), C(158) + .2, .3)
# hoje
m.add(buzina(), C(160) + .2, .14); m.add(buzina(), C(160) + .55, .14); m.fundo(agua, C(160), C(169), .1); ferve(C(166), C(169), 10, .14); m.add(sino(262, 2), C(165), .1)
for i, lado in ((169, -.4), (170, 0), (172, .4)): m.add(pop(), T(i), .36, lado)
m.add(viva(1.0), T(176), .12)
m.musica(bpm=138, tom=98, riff=(0, 7, 3, 7, 0, 5, 3, 2), calmos=[(C(27), C(33)), (C(53), C(60)), (C(131), C(147)), (C(158), C(160))], g=.8); m.fecha(g_fx=.84, g_mus=.36)
