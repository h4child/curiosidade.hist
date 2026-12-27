"""Som da Guerra das Emas. Uso (na raiz do ambiente): python3 episodes/emus/som.py"""
import sys
from pathlib import Path
import numpy as np
AQUI = Path(__file__).resolve().parent
sys.path.insert(0, str(AQUI.parents[1] / "tools"))
from sons import Mix, batida, cai, filtro, metal, motor, norm, passo, pop, ruido, seno, tempo, tiro, vento, zunido, clique

m = Mix(AQUI); T = m.T
def ema(f=58): q = tempo(.4); return norm(np.sin(2 * np.pi * (f * q + 3 * (1 - np.exp(-18 * q)))) * cai(.4, 9) + .25 * ruido(.4, 80, 400) * cai(.4, 30))   # ronco grave da ema
def ricochete(): q = tempo(.35); return norm(np.sin(2 * np.pi * (2600 * q - 2400 * q * q)) * cai(.35, 9))
def toque(): return norm((seno(1180, .5) + seno(1480, .5)) * np.sign(seno(18, .5)) * .5 + seno(1330, .5) * .4) * cai(.5, 2)
def riso(f=220): return np.concatenate([norm(np.sin(2 * np.pi * (f * (1.25 - .06 * i)) * tempo(.13)) + .5 * np.sin(4 * np.pi * f * (1.25 - .06 * i) * tempo(.13))) * np.sin(np.pi * tempo(.13) / .13) for i in range(5)])
def rajada(a, b, g=.3, lado=0.): [m.add(tiro(), s, g, lado) for s in np.arange(a, b, 1 / 9)]

# cortes (iguais aos de film.js)
C2, C3, C4, C5, FIM = T(3) - .03, T(8) - .08, T(15) - .1, T(58) - .05, m.D
cortes = [C2, C3, C4] + [T(i) - .06 for i in (21, 23, 28, 31, 36, 40, 44, 47, 52, 58, 69, 72, 78, 84, 87, 94, 101, 103, 110, 115, 122, 127)]
for c in cortes: m.add(zunido(.3), c - .15, .15)

# abertura e roubo do chapéu
rajada(0, .92, .36, .25); rajada(C2 - .3, C2 + .55, .32, .2)
m.varios(passo, 0, C2, 26, .10, .14); m.varios(passo, C2, C3, 44, .12, .3)
for s, p in [(.62, .6), (1.12, .4), (C2 + .95, -.3), (C2 + 1.45, .4)]: m.add(zunido(), s, .28, p)
for s, g, p in [(C2 + .3, .3, .3), (C3 + 1, .16, .4), (T(13) + .1, .18, .4), (C4 + .05, .34, 0), (T(18), .3, 0)]: m.add(ema(), s, g, p)
m.add(pop(), T(14) + .33, .3, .2); m.fundo(lambda s: motor(s, 27), C3, C4, .05)
# invasão
m.varios(passo, T(21), T(28), 40, .1, .32); m.varios(clique, T(28), T(31), 9, .14, .14); m.add(ema(64), T(28), .3); m.add(ema(52), T(30), .26, .3)
m.varios(passo, T(31), T(36), 30, .22, .14); [m.add(toque(), s, .1, .2) for s in (T(35) - .2, T(36) - .05)]; m.add(clique(), T(36) + .15, .3); m.add(ema(70), T(39), .3, .3)
# soldados
m.fundo(motor, T(40) - .05, T(44), .14); [m.add(metal(300 + 60 * i), T(44) + .1 + .12 * i, .34, -.2 + .4 * i) for i in (0, 1)]; [m.add(batida(), T(44) + .1 + .12 * i, .4) for i in (0, 1)]
# correria
m.varios(passo, T(47), T(52), 46, .24, .24); [m.add(zunido(), s, .26, p) for s, p in ((T(48), -.5), (T(50), .5))]
rajada(T(52) + .1, T(55), .2, -.3); m.varios(passo, T(52), T(58), 40, .24, .1); [m.add(batida(), T(52) + .2 + .11 * i, .2) for i in range(8)]
rajada(C5 + .02, T(60) + .3, .25, -.15); rajada(T(62), T(65), .25, -.15); m.varios(passo, C5, T(69), 34, .18, .26); m.fundo(motor, C5, T(69), .13)
# arma emperrada e caminhão pulando
rajada(T(69) - .05, T(69) + .3, .3); m.add(metal(250), T(69) + .32, .34); [m.add(clique(), T(69) + .4 + .1 * i, .3) for i in range(3)]; [m.add(metal(520, .4), T(69) + .55 + .35 * i, .28) for i in range(3)]; m.add(ema(56), T(71) + .1, .34, .4)
rajada(T(72), T(78) - .1, .22, .2); m.fundo(motor, T(72), T(78), .16); [m.add(batida(), T(72) + .22 + .436 * i, .36) for i in range(int((T(78) - T(72)) / .436))]
# primeira semana, recuo, volta
[m.add(metal(900 + 130 * (i % 4), .3), T(78) + .15 + .27 * i, .07, (i % 3 - 1) * .5) for i in range(7)]; m.varios(passo, T(78), T(84), 7, .14, .14); m.add(ema(60), T(82), .26, .4)
m.fundo(motor, T(84) - .05, T(87), .13); m.varios(passo, T(84), T(87), 34, .24, .24); m.add(ema(74), T(85), .3)
m.varios(passo, T(87), T(94), 20, .06, .3); m.fundo(lambda s: motor(s, 31), T(89), T(94), .07); m.add(ema(48), T(91), .34)
# tanques
rajada(T(101) - .05, T(103), .3, -.2); [m.add(ricochete(), T(101) + .06 + .17 * i, .15, (i % 3 - 1) * .5) for i in range(6)]; [m.add(batida(), T(101) + .1 + .36 * i, .3) for i in range(3)]
# jornal, riso, vitória
m.add(ruido(.3, 1500, 8000) * cai(.3, 9), T(103), .2); [m.add(riso(f), T(110) + d, .12, p) for f, d, p in ((210, 0, 0), (330, .12, .5), (270, .3, -.5), (210, .8, 0), (330, .95, .5))]
m.add(ema(50), T(116), .36); m.add(ema(58), T(119), .28, .3); m.varios(passo, T(122), T(123) + .4, 16, .22, .3)
c = T(122) - .04 + .52; m.add(batida(), c, .5); m.add(metal(230), c + .05, .4); m.add(batida(), c + .3, .5); m.add(metal(340), c + .32, .3)
# volta ao começo: a rajada final emenda na primeira
rajada(FIM - 1.111, FIM - .01, .36, .25); m.varios(passo, T(127), FIM, 26, .06, .10)

m.fundo(vento, 0, FIM, .045)
m.musica(calmos=[(C3, C4 - .05), (T(35), T(40)), (T(78), T(84)), (T(94), T(101) - .1), (T(115), T(122))]); m.fecha()
