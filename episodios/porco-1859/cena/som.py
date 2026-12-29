"""Som da Guerra do Porco. Uso (na raiz do ambiente): python3 episodes/porco-1859/som.py"""
import sys
from pathlib import Path
import numpy as np
AQUI = Path(__file__).resolve().parent
sys.path.insert(0, str(AQUI.parents[1] / "tools"))
from sons import Mix, batida, cai, clique, explosao, mar, metal, norm, passo, pop, ruido, seno, subida, tempo, tiro, zunido

m = Mix(AQUI); T = m.T; D = m.D; C = lambda i: T(i) - .05
def ronco(s=.28, f=105):   # oinc: ruído nasal em pulsos
    q = tempo(s); p = np.abs(np.sin(2 * np.pi * (f * .33) * q)) ** 3; return norm((ruido(s, 250, 1700) + .8 * np.tanh(3 * np.sin(2 * np.pi * f * q + 3 * np.sin(2 * np.pi * 31 * q)))) * (.25 + p)) * np.sin(np.pi * q / s) ** .5
def guincho(s=.5, f=900):
    q = tempo(s); fr = f * (1 + .5 * np.sin(np.pi * q / s) + .06 * np.sin(2 * np.pi * 38 * q)); y = 2 * np.pi * np.cumsum(fr) / 48000; return norm(np.sin(y) + .6 * np.sin(2 * y) + .4 * np.sin(3 * y) + .4 * ruido(s, 900, 4500)) * np.sin(np.pi * q / s) ** .5
def nhac(): return norm(ruido(.13, 500, 5200) * cai(.13, 30) + .6 * ruido(.13, 150, 900) * cai(.13, 20))
def viva(s=.9): q = tempo(s); return norm(sum(np.sin(2 * np.pi * f * q * (1 + .02 * np.sin(9 * q + k))) + .4 * np.sin(4 * np.pi * f * q) for k, f in enumerate((140, 175, 212, 262, 318))) + 1.5 * ruido(s, 400, 2600)) * np.sin(np.pi * q / s) ** .7
def risada(s=.8, f=230): q = tempo(s); return norm(np.sin(2 * np.pi * f * q * (1 - .15 * q)) + .5 * np.sin(4 * np.pi * f * q) + .6 * ruido(s, 500, 2500)) * np.maximum(0, np.sin(2 * np.pi * 6 * q)) * np.sin(np.pi * q / s) ** .5
def coro(s=1.3): q = tempo(s); return norm(sum(np.sin(2 * np.pi * f * q + .3 * np.sin(2 * np.pi * 5 * q)) / (1 + .3 * k) for k, f in enumerate((523, 659, 784, 1047)))) * np.minimum(1, q * 9) * np.minimum(1, (s - q) * 3)
def apito(s=.7): q = tempo(s); return norm(seno(440, s) + seno(554, s) + .7 * seno(659, s) + .5 * ruido(s, 600, 3000)) * np.minimum(1, np.minimum(q, s - q) * 14)
def corneta(notas, d=.13): return np.concatenate([norm(sum(seno(f * k, d) / k for k in range(1, 7))) * np.minimum(1, np.minimum(tempo(d), d - tempo(d)) * 60) for f in notas])
def gaivota(s=.3, f=1050): q = tempo(s); fr = f * (1 + .55 * np.sin(np.pi * np.minimum(1, q / s * 1.15)) - .25 * q / s); y = 2 * np.pi * np.cumsum(fr) / 48000; return norm(np.sin(y) + .5 * np.sin(2 * y)) * np.sin(np.pi * q / s) ** .6
def brinde(): return norm(metal(2100, .5) + .7 * metal(2650, .5))
def rangido(s=.5): q = tempo(s); return norm(np.tanh(3 * np.sin(2 * np.pi * (90 * q + 40 * q * q)) * np.sin(2 * np.pi * 13 * q)) + .4 * ruido(s, 300, 1500)) * np.sin(np.pi * q / s)

cortes = (6, 12, 14, 19, 21, 27, 32, 35, 38, 42, 48, 53, 57, 59, 62, 65, 70, 74, 77, 82, 90, 93, 98, 102, 105, 111, 114, 118, 123, 127, 131, 134, 138, 141, 144, 149, 152, 155, 159, 162, 168, 171, 175, 179, 183, 186, 189, 194, 197, 206)
for c in cortes: m.add(zunido(.3), C(c) - .15, .11)
def corre(a, b, g=.17, n=15): m.varios(passo, a, b, n, g, g)
def roncos(a, b, p=.45, g=.17):
    for k, t in enumerate(np.arange(a, b - .2, p)): m.add(ronco(.24 + .06 * (k % 2), 95 + 14 * (k % 3)), t, g, np.sin(k * 2) * .3)
for a, b in ((21, 42), (93, 144), (144, 155), (186, 189)): m.fundo(mar, C(a), C(b), .06)
# abertura e loop
corre(0, C(6), .2); m.add(guincho(.5), .12, .2); m.add(guincho(.4, 1050), 1.05, .15); m.add(viva(1.6), .1, .13); corre(C(206), D, .2); m.add(guincho(.4), D - .55, .17); m.add(viva(1.0), C(206), .12)
for k in range(5): m.add(metal(900 + 130 * (k % 3), .3), C(6) + .1 + .13 * k, .09, (-1) ** k * .5)
m.add(clique(), C(12) + .1, .5, -.5); m.add(clique(), C(12) + .22, .5, .5); m.add(ronco(.4), T(13) + .15, .25)
m.add(coro(1.6), C(16), .13); m.add(ronco(.3, 130), C(19) + .3, .2)
# ilha
for k in range(3): m.add(gaivota(), C(21) + .3 + .4 * k, .07, (k - 1) * .5)
for k in range(6): m.add(rangido(.42), C(27) + .1 + .57 * k, .15, (-1) ** k * .4)
m.add(batida(), C(38) + .22, .5); m.add(batida(), C(38) + .3, .5); m.add(viva(.8), C(38), .13); m.add(ronco(.25), T(41) + .1, .16)
# horta
m.varios(passo, C(42), C(48), 5, .12, .14); roncos(C(48), C(57)); m.varios(nhac, C(48), C(57), 9, .13, .2)
m.add(batida(), T(57), .4); m.varios(passo, C(59), C(62), 11, .3, .36); m.add(clique(), T(62) + .1, .6); m.add(metal(1500, .2), T(62) + .12, .1); roncos(C(62), C(64) + .3, .4, .12)
TF = C(64) + .32; m.add(tiro(), TF, .9); m.add(explosao(1.0), TF, .4); m.add(guincho(.28, 1150), TF + .06, .2)
for k in range(8): m.add(batida(), TF + .4 + .08 * k, .12, np.sin(k * 3) * .6)
m.add(coro(.9), TF + .42, .17)
# dono e dinheiro
corre(C(65), C(65) + 1.0, .2, 12); m.add(batida(), C(70) + .1, .4)
for k in range(5): m.add(metal(2300 + 170 * (k % 3), .25), C(74) + .3 + .16 * k, .07)
m.varios(lambda: metal(1900 + 90 * int(np.random.default_rng(1).integers(9)), .3), C(79) - .1, C(82), 24, .06, .1)
for k in range(6): m.add(metal(1500 + 170 * k, .5), C(82) + .12 + .2 * k, .13, (k - 2.5) * .25); m.add(clique(), C(82) + .12 + .2 * k, .3)
corre(C(90), C(93), .2); m.add(viva(.9), C(90), .1); m.add(guincho(.3, 1000), C(91), .07)
# soldados, navios, números
corre(C(93), C(98), .2, 20); m.add(corneta((392, 523, 659, 784, 659, 784)), C(93) + .05, .13); m.add(viva(1.2), C(94), .11)
m.add(norm(ruido(1.2, 80, 700)) * np.sin(np.pi * tempo(1.2) / 1.2), C(98), .2); m.add(rangido(.7), C(99), .11)
for i in range(9): m.add(explosao(.9), C(103) + i * .1, .3 if i % 3 else .55, (i - 4) * .15)
m.varios(passo, C(105), C(111), 14, .1, .13); m.add(corneta((523, 523, 659, 784)), C(105) + .1, .1)
for k in range(5): m.add(batida(), C(111) + .1 + .28 * k, .3, (-1) ** k * .3)
for k in range(3): m.add(gaivota(), C(114) + .2 + .4 * k, .07)
corre(C(118), C(123), .22, 26); m.add(viva(1.5), C(118) + .1, .15)
# almirante
m.fundo(lambda s: norm(ruido(s, 60, 400)), C(123), C(144), .05); m.varios(passo, C(123), C(125) + .6, 5, .25, .25); m.add(rangido(.6), C(123) + .2, .09); m.add(batida(), T(127) + .1, .5); m.add(metal(700, .5), T(127) + .1, .08)
m.add(batida(), T(131), .3); m.add(batida(), T(134), .3); m.add(batida(), T(138), .3); m.add(ronco(.3, 120), T(143) + .28, .3)
# passeio
for k in range(4): m.add(risada(.8, 190 + 35 * k), C(144) + .1 + .25 * k, .11, (k - 1.5) * .4)
m.varios(passo, C(144), C(149), 9, .14, .14); m.add(apito(.75), C(149) + .05, .14); m.add(viva(1.2), C(152), .13)
for k in range(4): m.add(brinde(), C(155) + .15 + .42 * k, .12, (k % 2 - .5) * .4)
for k in range(3): m.add(norm(np.sin(2 * np.pi * (170 * tempo(.12) + 900 * tempo(.12) ** 2))) * cai(.12, 18), C(159) + .25 + .22 * k, .14)
m.add(risada(.9, 170), T(161), .14); m.add(risada(.8, 210), T(161) + .15, .12, .4)
m.varios(passo, C(162), C(168), 9, .16, .16); m.add(corneta((523, 659, 784, 1047)), C(162) + .05, .09)
for k in range(2): m.add(rangido(.42), C(168) + .1 + .45 * k, .14)
m.add(risada(.7), C(168) + .1, .1)
m.add(corneta((392, 392, 523, 659, 784, 1047), .12), C(171) + .02, .13); m.add(coro(.8), T(176), .07)
m.add(subida(.9), T(183) - .95, .15); m.add(batida(), T(184), .7); m.add(metal(1047, .8), T(184), .1); m.add(viva(1.4), C(186), .19)
m.add(risada(.8, 200), C(189) + .1, .12, -.3); m.add(risada(.8, 240), C(190), .12, .3); m.varios(passo, C(189), C(194), 6, .13, .13)
m.add(coro(.9), T(194), .13); m.add(ronco(.32, 120), T(196) + .42 - .05, .25)
for i, lado in ((197, -.4), (198, 0), (200, .4)): m.add(pop(), T(i), .36, lado)
roncos(C(202), C(206), .6, .12); m.varios(passo, C(197), C(206), 6, .1, .12)
m.musica(bpm=132, tom=104, riff=(0, 0, 7, 0, 5, 4, 2, 7), calmos=[(C(59), TF + 1.1), (C(123), C(144)), (C(175), T(184)), (C(194), C(197))], g=.8); m.fecha(g_fx=.86, g_mus=.4)
