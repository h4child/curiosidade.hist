"""Som do Arkhipov. Uso (na raiz do ambiente): python3 episodes/arkhipov/som.py"""
import sys
from pathlib import Path
import numpy as np
AQUI = Path(__file__).resolve().parent
sys.path.insert(0, str(AQUI.parents[1] / "tools"))
from sons import Mix, alarme, batida, bipe, cai, clique, coracao, explosao, filtro, mar, metal, motor, norm, passo, pop, ruido, sala, seno, subida, tempo, vento, zunido

m = Mix(AQUI); T = m.T; FIM = m.D; W = lambda i: T(i) - .05
def fundo_mar(s): return norm(ruido(s, 30, 260) + .25 * seno(41, s))
def sonar(): q = tempo(1.3); return norm((np.sin(2 * np.pi * 1150 * q) + .4 * np.sin(2 * np.pi * 1156 * q)) * cai(1.3, 3.2))
def carga(s=1.8): return norm(ruido(s, 25, 320) * cai(s, 2.6) + seno(38, s) * cai(s, 3) + .25 * ruido(s, 300, 1800) * cai(s, 9))
def rangido(s=1.0): q = tempo(s); return norm(filtro(np.sign(np.sin(2 * np.pi * np.cumsum(95 + 40 * np.sin(2 * np.pi * 1.3 * q)) / 48000)), 200, 1600) * np.sin(np.pi * q / s))
def bolhas(): f = 300 + 500 * np.random.default_rng(3).random(); q = tempo(.08); return np.sin(2 * np.pi * (f * q + 2500 * q * q)) * cai(.08, 30)
def vapor(s): return ruido(s, 2500, 9000)
def chuva(s=1.6): return norm(ruido(s, 400, 6000) * cai(s, 1.8))
for c in (7, 12, 16, 17, 23, 28, 34, 37, 41, 44, 51, 55, 61, 67, 73, 76, 80, 86, 92, 96, 100, 102, 108, 113, 117, 123, 128, 137, 142): m.add(zunido(.3), W(c) - .15, .13)
# sala de torpedos: alarme, metal arrastando
for a, b, g in ((0, 16, .05), (80, 100, .045)): m.fundo(alarme, 0 if a == 0 else W(a), W(b), g); m.fundo(sala, 0 if a == 0 else W(a), W(b), .06)
[m.add(rangido(.8), .1 + .75 * i, .16) for i in range(3)]; m.varios(passo, 0, W(7), 8, .14, .14); m.add(batida(), T(11), .35); m.add(batida(), T(16) - .03, .45); m.fundo(sala, W(16), W(17), .05)
# fundo do mar, navios por cima
for a, b in ((17, 28), (41, 44), (51, 55)): m.fundo(fundo_mar, W(a), W(b), .16); m.varios(bolhas, W(a), W(b), 7, .10, .10)
m.add(sonar(), W(17) + .2, .22); m.add(sonar(), W(21), .18); m.fundo(motor, W(23), W(28), .10); m.add(sonar(), W(25), .16)
for a, b in ((28, 37), (37, 41)): m.fundo(mar, W(a), W(b), .16); m.fundo(vento, W(a), W(b), .06); m.fundo(motor, W(a), W(b), .06)
[m.add(metal(150, .7), W(37) + .15 + .2 * i, .22) for i in range(5)]; [m.add(chuva(.6), W(38) + .2 + .22 * i, .16) for i in range(4)]
# cargas de aviso
for t, g in ((W(41) + .55, .6), (W(41) + .95, .6), (W(44) + .5, .5), (W(47) + .1, .5), (W(51) + .12, .65), (W(52) + .1, .65), (W(53) + .2, .6), (W(58), .28), (T(63), .24), (T(76), .32), (T(79) + .1, .32), (W(100) + .1, .3)): m.add(carga(), t, g); m.add(metal(110, 1.2), t + .05, g * .35); m.add(rangido(.9), t + .15, g * .22)
m.fundo(alarme, W(44), W(51), .05); m.varios(clique, W(44), W(51), 9, .16, .16)
# calor, desmaios, rádio mudo, o capitão ferve, bate na mesa
for a, b in ((44, 51), (55, 76)): m.fundo(sala, W(a), W(b), .06); m.fundo(vapor, W(a), W(b), .035)
[m.add(coracao(), W(55) + .8 * i, .22) for i in range(6)]; [m.add(batida(), T(64) + .34 * i + .34, .42, -.4 + .4 * i) for i in range(3)]
[m.add(clique(), W(67) + .25 * i, .16) for i in range(5)]; m.add(bipe(480, .5), T(69), .12)
m.add(subida(T(75) - W(73)), W(73), .2); m.fundo(vapor, W(74), W(76), .12); [m.add(batida(), T(76) + .449 * i, .5) for i in range(3)]
m.add(metal(90, 1.6), T(85) - .05, .35); m.add(batida(), T(94), .42); m.add(batida(), T(98), .42); [m.add(coracao(), W(100) + .5 * i, .45) for i in range(3)]; m.fundo(sala, W(100), W(108), .05); m.add(pop(), T(106), .3)
# sobe, cercado, volta para casa, volta ao começo
m.add(chuva(2.2), W(108) + .15, .6); m.add(explosao(1.6), W(108) + .15, .3); m.fundo(mar, W(108), W(123), .16); m.fundo(vento, W(108), W(123), .06); m.fundo(motor, W(113), W(123), .05)
m.add(norm(sum(seno(f, 1.6) for f in (311, 370, 466))) * cai(1.6, 2), W(113), .12); m.fundo(sala, W(123), W(137), .06); m.add(batida(), T(125), .3); m.fundo(mar, W(137), W(142), .16); m.fundo(vento, W(137), W(142), .06)
m.fundo(alarme, W(142), FIM, .05); m.fundo(sala, W(142), FIM, .06); m.add(rangido(.8), W(142) + .1, .16)
[m.add(pop(), T(i), .34, p) for i, p in ((128, -.4), (129, 0), (131, .4))]
m.musica(bpm=126, tom=82, riff=(0, 0, 3, 0, 6, 5, 3, 1), calmos=[(W(16), W(28)), (W(55), W(73)), (W(100), W(108)), (W(123), W(142))]); m.fecha()
