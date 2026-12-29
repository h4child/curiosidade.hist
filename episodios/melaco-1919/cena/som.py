"""Som da inundação de melaço. Uso (na raiz do ambiente): python3 episodes/melaco-1919/som.py"""
import sys
from pathlib import Path
import numpy as np
AQUI = Path(__file__).resolve().parent
sys.path.insert(0, str(AQUI.parents[1] / "tools"))
from sons import Mix, batida, cai, clique, explosao, mar, metal, motor, norm, passo, pop, ruido, seno, subida, tempo, vento, zunido

m = Mix(AQUI); T = m.T; D = m.D; C = lambda i: T(i) - .05
def ploft(k=1.): q = tempo(.3); return norm(ruido(.3, 70, 700) * cai(.3, 15) + np.sin(2 * np.pi * (150 * q - 220 * q * q) * k) * cai(.3, 12))
def bolha(k=1.): q = tempo(.16); return np.sin(2 * np.pi * (170 * q + 1500 * q * q) * k) * np.sin(np.pi * q / .16)
def onda(s): q = tempo(s); return norm(ruido(s, 25, 420) * (.8 + .2 * np.sin(2 * np.pi * 1.3 * q)) + .35 * ruido(s, 300, 1500))
def grito(s=.9): q = tempo(s); return norm(sum(np.sin(2 * np.pi * f * q * (1 + .05 * np.sin(11 * q + k))) + .4 * np.sin(4 * np.pi * f * q) for k, f in enumerate((330, 415, 520, 640))) + 1.2 * ruido(s, 600, 3200)) * np.sin(np.pi * q / s) ** .7
def gemido(s=1.2, f=70): q = tempo(s); return norm(np.tanh(3 * np.sin(2 * np.pi * (f * q + 14 * np.sin(2 * np.pi * 1.1 * q) / 6))) + .7 * np.sin(2 * np.pi * (f * 3.1 * q + 2 * np.sin(5 * q)))) * np.sin(np.pi * q / s)
def miau(s=.45, f=620): q = tempo(s); fr = f * (1 + .5 * np.sin(np.pi * q / s)); y = 2 * np.pi * np.cumsum(fr) / 48000; return norm(np.sin(y) + .5 * np.sin(2 * y) + .35 * np.sin(3 * y)) * np.sin(np.pi * q / s) ** .7
def casco(): return norm(ruido(.07, 500, 2600) * cai(.07, 60) + seno(240, .07) * cai(.07, 50))
def freio(s=1.2): q = tempo(s); return norm(np.sin(2 * np.pi * 1700 * q + 2 * np.sin(2 * np.pi * 43 * q)) + .6 * np.sin(2 * np.pi * 2310 * q) + .5 * ruido(s, 2000, 7000)) * np.minimum(1, (s - q) * 3)
def gaivota(s=.34, f=1050): q = tempo(s); fr = f * (1 + .55 * np.sin(np.pi * np.minimum(1, q / s * 1.15)) - .25 * q / s); y = 2 * np.pi * np.cumsum(fr) / 48000; return norm(np.sin(y) + .6 * np.sin(2 * y)) * np.sin(np.pi * q / s) ** .6
def agua(s): return ruido(s, 900, 6500)
def risada(s=.8, f=300): q = tempo(s); return norm(np.sin(2 * np.pi * f * q * (1 - .15 * q)) + .5 * np.sin(4 * np.pi * f * q) + .5 * ruido(s, 500, 2500)) * np.maximum(0, np.sin(12 * np.pi * q)) * np.sin(np.pi * q / s) ** .5
def sino(f=523, s=1.6): return norm(seno(f, s) * cai(s, 3) + .5 * seno(f * 2.4, s) * cai(s, 5))

for c in (8, 13, 15, 19, 26, 35, 42, 46, 50, 57, 59, 64, 70, 74, 79, 82, 85, 97, 103, 106, 111, 116, 122, 128, 134, 148, 155, 159, 162, 165, 168, 175, 181, 188): m.add(zunido(.3), C(c) - .15, .11)
corre = lambda a, b, g=.17: m.varios(passo, a, b, 13, g, g)
def cavalo(a, b, v=5, g=.12):
    for k, s in enumerate(np.arange(a, b, 1 / v)): m.add(casco(), s + (.05 if k % 2 else 0), g, .3 * (-1) ** k)
def borbulha(a, b, por=6, g=.1):
    for k, s in enumerate(np.arange(a, b, 1 / por)): m.add(bolha(.7 + .6 * abs(np.sin(k * 7))), s + .05 * np.sin(k * 5), g, np.sin(k * 2.3) * .6)
# abertura e loop
m.fundo(onda, 0, C(13), .3); m.fundo(onda, C(197), D, .3); corre(0, C(8)); corre(C(197), D); m.add(grito(1.1), .1, .13, -.3); m.add(grito(.9), 1.3, .1, .4); m.add(grito(), C(8) + .2, .12); m.add(grito(), C(197) + .3, .12)
for k in range(5): m.add(ploft(), .4 + .8 * k, .2, np.sin(k * 3) * .6)
m.fundo(onda, C(13), C(15), .12); m.add(miau(), C(13) + .4, .14, .4); cavalo(C(15), C(19), 7)
# o tanque
cavalo(C(19), C(26), 4, .08); m.add(gaivota(), C(20), .08, .5); m.add(gaivota(.3, 1180), C(22), .07, -.5); borbulha(C(26), C(35), 9, .15); m.fundo(onda, C(26), C(35), .12)
for k in range(8): m.add(metal(1300 + 260 * (k % 3), .3), C(35) + .1 + .24 * k, .07, (k % 3 - 1) * .5)
m.fundo(lambda s: motor(s, 38), C(35), C(42), .13)
for k in range(7): m.add(metal(260 + 40 * (k % 3), .6), C(42) + .05 + .15 * k, .17, (k % 3 - 1) * .5)
for k in range(4): m.add(metal(1900 + 170 * k, .35), C(46) + .15 + .28 * k, .08, (k - 1.5) * .4)
m.add(zunido(.35, 400, 3000), C(51), .18); m.add(batida(), C(54) + .15, .4); m.add(miau(.35, 760), C(55), .1)
m.fundo(agua, C(50), C(57), .025); borbulha(C(57), C(70), 7, .11)
for k in range(12): m.add(ploft(.9), C(57) + .2 + .36 * k, .1, np.sin(k * 2) * .6)
m.add(risada(.8, 430), C(65), .1, -.3); m.add(risada(.8, 480), C(67), .1, .3); m.add(miau(), C(62), .1, .4)
m.varios(passo, C(70), C(74), 8, .15, .17)
for k in range(9): m.add(norm(ruido(.2, 400, 2600) * np.sin(np.pi * tempo(.2) / .2)), C(74) + .1 + .15 * k, .13, (-1) ** k * .4)
m.add(risada(.7, 190), C(78), .09); m.add(ploft(), C(81) - .1, .3); m.add(ploft(.8), C(81) + .1, .22)
# 15 de janeiro
m.fundo(vento, C(82), C(85), .06); cavalo(C(82), C(85), 4, .08); m.add(subida(1.1), C(87), .11)
for k in range(8): m.add(bolha(1.5), C(86) + .3 * k, .06, np.sin(k * 3) * .6)
m.add(gemido(1.4, 62), C(90), .3); m.add(gemido(1.3, 48), C(92), .36)
TB = C(94) - .05
for k in range(14): m.add(metal(700 + 330 * (k % 4), .3), C(91) + .2 + .13 * k, .12, np.sin(k * 5) * .7)
m.add(subida(1.0), TB - 1.0, .22); m.add(explosao(2.6), TB, .95); m.add(metal(110, 2.0), TB + .02, .45); m.add(metal(163, 1.6), TB + .15, .3, .5); m.add(explosao(2.0), TB + .15, .5, -.4)
m.fundo(onda, TB, C(128), .34); corre(TB, C(111), .16)
for k, c in enumerate((95, 97, 101, 104, 107, 110)): m.add(grito(.9 - .05 * k), C(c) + .1, .12, (-1) ** k * .4)
for k in range(24): m.add(ploft(.7 + .4 * abs(np.sin(k))), TB + .3 + .4 * k, .2, np.sin(k * 2.7) * .7)
cavalo(C(103), C(106), 11, .17)
# casas, trem, quartel
for k in range(5): m.add(norm(ruido(.35, 120, 1800) * cai(.35, 9)), C(111) + .15 + .26 * k, .26, np.sin(k * 3) * .5)
m.add(explosao(1.0), C(112), .32); m.add(freio(1.5), C(116) + .1, .11, .3); m.add(metal(130, 1.6), C(118), .5); m.add(metal(196, 1.2), C(118) + .14, .3, -.4); m.add(gemido(1.0, 80), C(118), .22)
m.add(explosao(1.6), C(123) + .1, .5); m.add(sino(620, 1.2), C(123) + .2, .16)
for k in range(7): m.add(norm(ruido(.3, 100, 1500) * cai(.3, 11)), C(124) + .18 * k, .24, np.sin(k * 4) * .6)
# presos: só vento e bolhas
m.fundo(vento, C(128), C(148), .06); borbulha(C(128), C(138), 3, .1); m.add(ploft(.7), C(130), .2); m.add(ploft(.6), C(135), .24)
for i, c in enumerate((138, 142, 146)): m.add(sino(392 - 40 * i, 2.2), C(c) + .05, .15)
m.fundo(mar, C(138), C(148), .05)
# tribunal
m.fundo(lambda s: ruido(s, 2500, 9000), C(148), C(155), .035); m.add(risada(.7, 260), C(152), .07, .4)
for w in (160, 161): m.add(batida(), T(w), .6); m.add(norm(ruido(.08, 600, 3500) * cai(.08, 50)), T(w), .35)
for k in range(4): m.add(batida(), C(159) + .4 + .16 * k, .28, (k - 1.5) * .3); m.add(metal(1700 + 150 * k, .4), C(159) + .42 + .16 * k, .1, (k - 1.5) * .3)
# limpeza e porto
m.fundo(agua, C(162), C(168), .07); m.fundo(mar, C(165), C(175), .08); m.fundo(lambda s: motor(s, 30), C(165), C(168), .12)
for k in range(5): m.add(gaivota(.3 + .04 * (k % 3), 980 + 120 * np.sin(k * 2.3)), C(168) + .15 + .33 * k, .1, np.sin(k * 3) * .6)
# verão e pedido
cavalo(C(175), C(181), 4, .07); m.add(norm(ruido(.45, 900, 3500)) * np.linspace(0, 1, int(.45 * 48000)), C(181) + .1, .1); m.add(norm(ruido(.5, 900, 3500)) * np.linspace(0, 1, int(.5 * 48000)), C(184), .1); m.add(miau(), C(186), .12)
for i, lado in ((188, -.4), (189, 0), (191, .4)): m.add(pop(), T(i), .36, lado)
m.add(miau(.4, 700), C(193), .1); m.add(risada(.8, 380), C(194), .08, -.3)
m.musica(bpm=138, tom=104, riff=(0, 0, 3, 0, 7, 5, 3, -2), calmos=[(C(57), C(64)), (C(82), TB), (C(128), C(148)), (C(155), C(159)), (C(175), C(188))], g=.8); m.fecha(g_fx=.84, g_mus=.34)
