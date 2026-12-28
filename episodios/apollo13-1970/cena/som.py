"""Som da Apollo 13. Uso (na raiz do ambiente): python3 episodes/apollo/som.py"""
import sys
from pathlib import Path
import numpy as np
AQUI = Path(__file__).resolve().parent
sys.path.insert(0, str(AQUI.parents[1] / "tools"))
from sons import Mix, alarme, batida, bipe, cai, clique, coracao, explosao, filtro, foguete, mar, metal, norm, passo, pop, ruido, sala, seno, subida, tempo, vento, zunido

m = Mix(AQUI); T = m.T; FIM = m.D; W = lambda i: T(i) - .05
def fita(s=.28): q = tempo(s); return norm(ruido(s, 1800, 9000) * (.5 + .5 * np.sign(np.sin(2 * np.pi * 95 * q))) * np.minimum(1, q * 30))
def quindar(f=2525): return bipe(f, .22)
def respira(s=1.1): return norm(ruido(s, 500, 2600) * np.sin(np.pi * tempo(s) / s) ** 2)
def plastico(s=.4): return norm(ruido(s, 2500, 9000) * (np.random.default_rng(5).random(int(s * 48000)) > .9) * cai(s, 5))
def chiado(s): return ruido(s, 900, 5200)
def tecla(): return norm(ruido(.05, 1200, 6000) * cai(.05, 90))
cortes = (6, 13, 17, 23, 30, 37, 41, 48, 55, 63, 67, 73, 81, 86, 92, 100, 106, 114, 119, 121, 124, 131, 136, 142, 151, 156, 159)
for c in cortes: m.add(zunido(.3), W(c) - .15, .13)
# cabine: alarme, ventilador, fita
for a, b, g in ((0, 17, .045), (37, 48, .05), (66, 81, .035), (114, 121, .035)): m.fundo(alarme, 0 if a == 0 else W(a), W(b), g)
for a, b in ((0, 17), (37, 81), (114, 124)): m.fundo(sala, 0 if a == 0 else W(a), W(b), .06)
[m.add(metal(340, .35), .15 + .42 * i, .16) for i in range(5)]; [m.add(fita(), W(6) + .1 + .36 * i, .30) for i in range(5)]
# espaço: grave distante, tanque treme e explode
m.fundo(lambda s: sala(s, 44), W(17), W(30), .09); m.add(norm(sum(seno(f, 3.2) for f in (196, 247, 294))) * cai(3.2, .9), W(17), .10); m.fundo(foguete, W(30), T(36) - .1, .07); [m.add(metal(140, .4), T(32) + .28 * i, .16 + .04 * i) for i in range(4)]
m.add(explosao(2.6), T(36) - .12, .75); m.add(metal(95, 1.8), T(36) - .05, .35); m.fundo(chiado, T(36), W(41), .04)
m.add(quindar(), W(37) - .02, .07); m.add(quindar(2475), T(40) + .55, .07)
[m.add(zunido(.5), T(i) - .1, .25) for i in (42, 43, 46)]; [m.add(batida(), T(i) + .55, .30) for i in (42, 43, 46)]; m.add(pop(), T(51), .3)
# ar pesado, ponteiro sobe, encaixe redondo, batidas do quadrado
[m.add(respira(), W(55) + .9 * i, .20, (-1) ** i * .4) for i in range(4)]; m.add(subida(T(66) - T(64)), T(64), .2); m.add(bipe(880, .3), T(66) + .1, .22); m.add(clique(), T(72), .5); m.add(metal(620, .4), T(72), .18)
[m.add(batida(), T(76) + .286 + .571 * i, .5) for i in range(3)]; [m.add(metal(260, .4), T(76) + .286 + .571 * i, .2) for i in range(3)]
# Houston
for a, b in ((81, 110), (131, 136)): m.fundo(lambda s: sala(s, 120), W(a), W(b), .035); m.varios(tecla, W(a), W(b), 7, .06, .10); m.varios(lambda: bipe(1350, .06), W(a), W(b), 2, .03, .03)
m.add(batida(), T(91), .25); m.add(plastico(), T(100) + .08, .4); [m.add(batida(), t, .40) for t in (T(100) + .1, T(102) + .05, T(103) + .05, T(105) + .05)]
m.add(quindar(), W(106), .08); m.add(quindar(2475), W(114) - .2, .08); m.fundo(chiado, W(106), W(114), .03); [m.add(pop(), T(i), .28) for i in (111, 113)]; m.add(plastico(), T(111), .25)
[m.add(fita(), W(114) + .32 * i, .30) for i in range(5)]; m.add(clique(), T(120) + .32, .6); m.fundo(lambda s: sala(s, 90), T(120) + .35, W(124), .09); m.add(subida(.9)[::-1].copy(), T(122), .22)
m.add(norm(sum(seno(f, 1.2) for f in (523, 659, 784))) * cai(1.2, 2.2), T(123), .18)
# reentrada, silêncio, paraquedas, mar, volta ao começo
m.fundo(foguete, W(124), W(131), .34); m.fundo(chiado, W(131), T(135) + .3, .05); [m.add(coracao(), W(131) + .55 * i, .42) for i in range(3)]
[m.add(batida(), T(138) + .32 * i, .45, -.5 + .5 * i) for i in range(3)]; [m.add(zunido(.5, 200, 1500), T(138) - .1 + .32 * i, .35) for i in range(3)]; m.fundo(vento, W(136), W(151), .09); m.add(explosao(1.3), T(141) + .35, .32); m.add(norm(ruido(1.2, 400, 6000) * cai(1.2, 2)), T(141) + .35, .4)
m.fundo(mar, T(141) + .1, W(156), .16); m.add(norm(sum(seno(f, 1.6) for f in (523, 659, 784, 1046))) * cai(1.6, 1.8), W(151), .12); m.fundo(lambda s: sala(s, 44), W(156), W(159), .09)
m.fundo(alarme, W(159), FIM, .045); m.fundo(sala, W(159), FIM, .06)
[m.add(pop(), T(i), .34, p) for i, p in ((142, -.4), (143, 0), (145, .4))]
m.musica(bpm=128, tom=98, riff=(0, 0, 7, 0, 5, 3, 0, 3), calmos=[(W(17), W(30)), (W(55), W(63)), (W(106), W(114)), (W(131), W(136)), (W(156), W(159))]); m.fecha()
