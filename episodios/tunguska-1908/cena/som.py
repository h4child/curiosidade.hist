"""Som da explosão de Tunguska. Uso (na raiz do ambiente): python3 episodes/tunguska-1908/som.py"""
import sys
from pathlib import Path
import numpy as np
AQUI = Path(__file__).resolve().parent
sys.path.insert(0, str(AQUI.parents[1] / "tools"))
from sons import Mix, batida, cai, clique, explosao, foguete, metal, norm, passo, pop, ruido, seno, subida, tempo, vento, zunido

m = Mix(AQUI); T = m.T; D = m.D; C = lambda i: T(i) - .05
def urro(s=.7, f=120): q = tempo(s); fr = f * (1 + .5 * np.sin(np.pi * q / s)); y = 2 * np.pi * np.cumsum(fr) / 48000; return norm(np.tanh(2.5 * (np.sin(y) + .6 * np.sin(2.01 * y) + .4 * np.sin(3 * y))) + .7 * ruido(s, 200, 1800)) * np.sin(np.pi * q / s) ** .6
def viva(s=.9): q = tempo(s); return norm(sum(np.sin(2 * np.pi * f * q * (1 + .02 * np.sin(9 * q + k))) + .4 * np.sin(4 * np.pi * f * q) for k, f in enumerate((210, 262, 318, 390))) + 1.4 * ruido(s, 400, 2600)) * np.sin(np.pi * q / s) ** .7
def risada(s=.8, f=230): q = tempo(s); return norm(np.sin(2 * np.pi * f * q * (1 - .15 * q)) + .5 * np.sin(4 * np.pi * f * q) + .6 * ruido(s, 500, 2500)) * np.maximum(0, np.sin(2 * np.pi * 6 * q)) * np.sin(np.pi * q / s) ** .5
def grito(s=.8, f=420): q = tempo(s); y = 2 * np.pi * np.cumsum(f * (1 + .25 * np.sin(np.pi * q / s) + .03 * np.sin(40 * q))) / 48000; return norm(np.sin(y) + .6 * np.sin(2 * y) + .4 * np.sin(3 * y)) * np.sin(np.pi * q / s) ** .4
def tora(): return norm(ruido(.45, 60, 700) * cai(.45, 10) + ruido(.45, 900, 5000) * cai(.45, 28) * .8 + seno(55, .45) * cai(.45, 9))
def estalo(): return norm(ruido(.12, 700, 7000) * cai(.12, 45))
def chamas(s): return norm(ruido(s, 300, 3500)) * (.5 + .5 * np.abs(np.sin(2 * np.pi * 7 * tempo(s)) * np.sin(2 * np.pi * 3.1 * tempo(s))))
def guizo(): return norm(metal(2400, .22) + metal(3100, .22))
def gole(): q = tempo(.16); return np.sin(2 * np.pi * (260 * q + 1500 * q * q)) * np.sin(np.pi * q / .16)
def bolhas(s): return norm(ruido(s, 250, 1400)) * np.maximum(.1, np.sin(2 * np.pi * 9 * tempo(s)))
def sino(f=196, s=2.2): return norm(metal(f, s) + .6 * metal(f * 1.5, s))
def passaro(): q = tempo(.16); return np.sin(2 * np.pi * (2600 * q + 260 / 40 * np.sin(2 * np.pi * 40 * q) / 6)) * np.sin(np.pi * q / .16)

for c in (7, 12, 15, 18, 23, 26, 30, 37, 42, 46, 51, 55, 59, 65, 74, 79, 85, 91, 95, 96, 104, 109, 113, 118, 123, 126, 130, 135, 138, 143, 147, 153, 160, 164, 175, 180, 187, 193, 200, 205, 214): m.add(zunido(.3), C(c) - .15, .12)
def queda(a, b, por=9, g=.3):   # floresta caindo
    for k, t in enumerate(np.arange(a, b, 1 / por)): m.add(estalo(), t - .12, g * .5, np.sin(k * 4) * .8); m.add(tora(), t + .05 * np.sin(k * 5), g * (.5 + .5 * abs(np.sin(k * 3))), np.sin(k * 2.1) * .8)
corre = lambda a, b, g=.17: m.varios(passo, a, b, 13, g, g)

# abertura e loop: a explosão do último instante emenda no começo
m.add(explosao(2.6), D - .32, .9); m.add(explosao(2.6)[int(.32 * 48000):], 0, .9); m.fundo(lambda s: ruido(s, 30, 260), 0, C(7), .25); queda(.7, C(7), 10, .34); corre(0, C(7)); corre(C(214), D, .1); m.add(urro(), .25, .22); m.add(urro(.6, 150), 1.5, .16)
m.fundo(vento, C(7), C(12), .12); m.add(urro(.4, 170), T(10), .13)
# vila
for k in range(9): m.add(passaro(), C(12) + .2 + .42 * k, .06, np.sin(k * 3) * .7)
for k in range(5): m.add(batida(), C(15) + .1 + .16 * k, .14)
m.add(gole(), T(20) + .3, .2); m.add(gole(), T(20) + .5, .2)
# bola de fogo
m.fundo(foguete, C(23), C(30), .3); m.add(subida(1.3), C(23), .2); m.add(grito(.6, 520), C(26) + .1, .1); m.add(urro(.6, 150), C(26) + .25, .15)
# camisa
m.fundo(chamas, C(30), C(42), .15); corre(C(30), C(37), .12); m.varios(passo, C(37), C(42), 9, .15, .15)
# estrondo
TE = T(45); m.add(subida(.6), TE - .6, .22); m.add(explosao(2.6), TE, 1.0); m.add(explosao(1.8), TE + .1, .5, -.5); m.fundo(lambda s: ruido(s, 60, 700), TE, C(51), .22)
for k in range(5): m.add(metal(1800 + 370 * k, .5), TE + .05 + .06 * k, .1, np.sin(k * 3) * .6)
m.add(grito(1.1, 460), C(46), .15); m.add(urro(.9, 130), C(46) + .1, .16); m.add(batida(), C(51), .7); m.add(norm(ruido(.4, 600, 5000) * cai(.4, 9)), C(51), .3); m.add(gole(), T(52) + .3, .22)
m.add(explosao(3.0), C(55), .45); m.fundo(lambda s: ruido(s, 30, 200), C(55), C(59), .2)
# floresta
m.add(explosao(2.6), C(59), .9); m.fundo(lambda s: ruido(s, 30, 260), C(59), C(65), .24); queda(C(59) + .3, C(65), 12, .36); corre(C(61), C(65)); m.add(urro(.6, 150), T(62), .16)
for k in range(9): m.add(pop(), C(65) + .2 + .06 * k, .2, np.sin(k * 2) * .6); m.add(batida(), C(65) + .24 + .06 * k, .22)
# Londres
for k in range(3): m.add(sino(), C(74) + .1 + .8 * k, .2)
for k in range(3): m.add(norm(ruido(.16, 1500, 8000)) * np.sin(np.pi * tempo(.16) / .16), C(79) + .2 + .5 * k, .08)
TH = T(88) + .12; corre(C(85), TH, .12); m.add(metal(700, .12), TH, .2); m.add(clique(), TH, .8); m.add(batida(), TH, .5); m.add(viva(1.2), TH + .1, .2)
# espera do urso
m.fundo(vento, C(91), C(104), .16); m.add(urro(.6, 100), T(95) + .1, .16)
for k in range(17): m.add(clique(), C(96) + .15 * k + .1, .22, (-1) ** k * .4)
for k in range(2): m.add(zunido(.5, 200, 1800), C(96) + .3 + .9 * k, .16)
# trenó
m.fundo(vento, C(104), C(118), .12); m.fundo(lambda s: norm(ruido(s, 900, 4500)), C(104), C(118), .035)
for k, t in enumerate(np.arange(C(104), C(118), .24)): m.add(guizo(), t, .07, (-1) ** k * .3); m.add(passo(), t + .1, .16)
m.add(viva(.7), T(116), .1)
# centro
m.fundo(vento, C(118), C(138), .13); m.varios(passo, C(118), C(123), 7, .12, .12); m.add(urro(.3, 170), T(125) + .3, .1); corre(C(126), C(130), .14)
for k in range(5): m.add(norm(ruido(.2, 400, 3000)) * np.sin(np.pi * tempo(.2) / .2), C(130) + .1 + .35 * k, .16)
m.add(metal(110, .6), T(136), .14)
# brejo
m.fundo(bolhas, C(138), C(143), .05); m.add(viva(.5), C(138) + .1, .08)
for k in range(6): m.add(gole(), C(143) + .1 + .2 * k, .22, .4)
m.fundo(bolhas, C(143), C(147) + .2, .14); m.add(subida(.5), T(149) - .5, .12); m.add(batida(), T(149), .55); m.add(metal(98, .9), T(150), .2); m.add(risada(.8, 150), T(150) + .1, .18)
# espaço
m.fundo(lambda s: norm(seno(55, s) + .6 * seno(82.5, s) + .5 * ruido(s, 40, 220)), C(153), C(164), .2); m.add(zunido(1.8, 60, 700), C(153) + .4, .3); m.fundo(foguete, C(160), T(165), .32)
TX = T(165) + .02; m.add(subida(.6), TX - .6, .22); m.add(explosao(3.2), TX, 1.0); m.add(explosao(2.6), C(167), .8, -.3); m.add(explosao(2.6), C(171), .6, .3); m.fundo(lambda s: ruido(s, 30, 260), TX, C(175), .26); queda(C(167), C(175), 9, .3); m.add(urro(.6, 150), C(171) + .1, .15)
# sopro
m.add(explosao(2.2), C(175), .6); m.fundo(lambda s: ruido(s, 120, 1100), C(175), C(187), .24); m.add(urro(.6, 160), C(180) + .2, .14); queda(C(187), C(193), 13, .34)
# São Petersburgo
m.fundo(foguete, C(193), C(205), .28); m.add(sino(262, 1.6), C(193), .12); m.add(subida(1.4), C(205) - 1.45, .2); m.add(grito(.7, 520), C(200) + .1, .1); m.add(viva(.8), C(200) + .2, .12); corre(C(200), C(205), .15)
# pedido
for i, lado in ((205, -.4), (206, 0), (208, .4)): m.add(pop(), T(i), .36, lado)
m.varios(passo, C(205), C(214), 6, .1, .12); m.add(urro(.5, 170), T(213), .1); m.add(viva(.9), T(212), .1)
for k in range(3): m.add(passaro(), C(214) + .1 + .3 * k, .08, np.sin(k * 3) * .6)
m.add(subida(.7), D - 1.02, .16)
m.musica(bpm=138, tom=98, riff=(0, 0, 3, 5, 7, 5, 3, 2), calmos=[(C(15), C(23)), (C(51), C(59)), (C(91), C(104)), (C(118), C(126)), (C(138), T(149)), (C(153), TX), (C(214), D - .32)], g=.8); m.fecha(g_fx=.86, g_mus=.36)
