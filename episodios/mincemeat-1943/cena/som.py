"""Som da Operação Mincemeat. Uso (na raiz do ambiente): python3 episodes/mincemeat/som.py"""
import sys
from pathlib import Path
import numpy as np
AQUI = Path(__file__).resolve().parent
sys.path.insert(0, str(AQUI.parents[1] / "tools"))
from sons import Mix, batida, bipe, cai, clique, explosao, mar, metal, motor, norm, passo, pop, ruido, sala, seno, subida, tempo, vento, zunido

m = Mix(AQUI); T = m.T; FIM = m.D; W = lambda i: T(i) - .05
def splash(s=1.3): return norm(ruido(s, 300, 6000) * cai(s, 3) + .6 * ruido(s, 60, 400) * cai(s, 5))
def papel(s=.16): return norm(ruido(s, 1500, 8000) * cai(s, 18))
def chaleira(s): q = tempo(s); return .4 * np.sin(2 * np.pi * (1900 + 60 * np.sin(2 * np.pi * 6 * q)) * q) + ruido(s, 2500, 8000)
def foto(): return np.r_[norm(ruido(.05, 1500, 9000) * cai(.05, 60)), np.zeros(1200), norm(ruido(.5, 3000, 9000) * cai(.5, 9)) * .5]
def telegrafo(): return bipe(820, .05)
def gaivota(): q = tempo(.35); return np.sin(2 * np.pi * (1500 * q - 900 * q * q)) * np.sin(np.pi * q / .35) ** .5
def bolha(): q = tempo(.08); return np.sin(2 * np.pi * (380 * q + 2500 * q * q)) * cai(.08, 30)
cortes = (6, 12, 16, 24, 28, 35, 41, 47, 53, 58, 67, 73, 79, 84, 88, 92, 96, 99, 104, 111, 115, 119, 124, 128, 132, 135, 140, 144, 153, 160)
for c in cortes: m.add(zunido(.3), W(c) - .15, .13)
for a, b in ((0, W(12)), (W(84), W(88)), (W(160), FIM)): m.fundo(mar, a, b, .17); m.fundo(vento, a, b, .06)
m.add(zunido(.6, 200, 1400), .55, .3); m.add(splash(), .1 + .75 + .62, .55); m.add(metal(800, .4), .3, .12)
# Londres
for a, b in ((12, 79), (119, 128)): m.fundo(lambda s: sala(s, 90), W(a), W(b), .035)
m.add(batida(), T(12), .3); m.varios(telegrafo, W(16), W(24), 6, .035, .05); m.add(pop(), T(21), .3); [m.add(pop(), T(i) + .1, .26, p) for i, p in ((28, -.3), (30, .3), (32, 0))]
m.add(norm(sum(seno(f, 1) for f in (784, 988, 1175))) * cai(1, 3), T(40), .18); m.add(batida(), T(46), .3)
[m.add(papel(.25), W(47) + .25 * i, .28) for i in range(6)]; m.add(batida(), T(54), .45); m.add(papel(), T(54), .3)
for t in (T(58) + .05, T(61), T(64)): m.add(batida(), t, .40); m.add(papel(), t, .35)
m.add(papel(.3), W(67) + .1, .3); m.add(batida(), T(72), .3); m.add(papel(.4), T(75), .3); m.add(clique(), T(77) + .15, .6); m.add(metal(700, .35), T(77) + .15, .2)
m.add(subida(T(83) - W(79)), W(79), .16)
# mar da Espanha
m.add(splash(1.6), T(86) + .68, .5); m.fundo(lambda s: norm(ruido(s, 30, 260)), W(88), W(92), .16); m.varios(bolha, W(88), W(92), 9, .10, .10); m.fundo(motor, W(88), W(92), .04)
m.fundo(mar, W(92), W(99), .15); [m.add(gaivota(), W(92) + t, .10, p) for t, p in ((.3, -.5), (.75, .4), (2.0, .2))]; m.add(pop(), T(95) + .05, .32); m.add(batida(), T(98), .25)
# espiões e quartel
m.fundo(lambda s: sala(s, 55), W(99), W(115), .06); m.fundo(chaleira, W(99), W(104), .045); m.add(papel(.35), T(102), .35); [m.add(foto(), t, .42) for t in (T(105), T(105) + .35, T(106) + .1)]; m.add(clique(), T(108) + .2, .6); m.add(metal(600, .35), T(108) + .2, .18)
m.add(papel(.3), W(111) + .1, .25); m.add(batida(), T(113) - .05, .5)
# tanques, notícia, desembarque
m.fundo(motor, W(115), W(119), .22); [m.add(metal(190, .25), W(115) + .11 * i, .07, (-1) ** i * .3) for i in range(12)]
m.varios(passo, W(119), T(121), 9, .16, .16); m.varios(telegrafo, W(119), W(124), 9, .05, .06); m.add(norm(sum(seno(f, 1.3) for f in (523, 659, 784))) * cai(1.3, 2.2), T(124), .16); [m.add(batida(), T(124) + .449 * i, .3) for i in range(3)]
m.fundo(mar, W(128), W(135), .17); m.fundo(motor, W(128), W(132), .10); m.add(metal(120, 1.0), W(132) + .2, .35); m.add(batida(), W(132) + .22, .5); m.varios(passo, W(132) + .3, W(135), 14, .16, .16); [m.add(explosao(1.4), t, .20, p) for t, p in ((T(130), -.6), (T(133), .6))]
m.fundo(vento, W(135), W(160), .06); m.add(pop(), T(137) + .1, .35); [m.add(gaivota(), W(140) + .5 + .5 * i, .08) for i in range(2)]
m.add(norm(sum(seno(f, 3.5) for f in (262, 330, 392))) * cai(3.5, .9), W(153), .11); [m.add(batida(), T(156), .2)]
[m.add(pop(), T(i), .34, p) for i, p in ((144, -.4), (145, 0), (147, .4))]
m.musica(bpm=124, tom=92, riff=(0, 0, 3, 5, 0, 7, 5, 3), calmos=[(W(53), W(73)), (W(88), W(92)), (W(99), W(111)), (W(140), W(160))]); m.fecha()
