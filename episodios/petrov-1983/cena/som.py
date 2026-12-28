"""Som do Petrov. Uso (na raiz do ambiente): python3 episodes/petrov/som.py"""
import sys
from pathlib import Path
import numpy as np
AQUI = Path(__file__).resolve().parent
sys.path.insert(0, str(AQUI.parents[1] / "tools"))
from sons import Mix, alarme, batida, bipe, cai, clique, coracao, explosao, foguete, metal, norm, passo, pop, ruido, sala, seno, subida, tempo, vento, zunido

m = Mix(AQUI); T = m.T; FIM = m.D; W = lambda i: T(i) - .05
def campainha(): return norm((seno(1180, .42) + seno(1480, .42)) * np.sign(seno(20, .42)) * .5) * cai(.42, 1.5)
def bip(g=.08): return bipe(980, .09)
cortes = [6, 11, 15, 19, 22, 25, 31, 37, 43, 52, 55, 63, 71, 75, 78, 82, 85, 90, 94, 101, 107, 114, 123, 130]
for c in cortes: m.add(zunido(.3), W(c) - .15, .14)
# mísseis no céu, sirene no bunker
m.fundo(foguete, 0, W(6), .30); m.add(zunido(1.2, 120, 900), .7, .35, .4)
for a, b in ((6, 19), (37, 43), (52, 63), (71, 78)): m.fundo(alarme, W(a), W(b), .045); m.fundo(sala, W(a), W(b), .05); m.varios(passo, W(a), W(b), 9, .12, .12); m.varios(bip, W(a), W(b), 4, .05, .05)
m.add(batida(), T(11), .2)
# noite, satélite, lançamentos
m.fundo(vento, W(19), W(22), .07); m.varios(passo, W(19), W(22), 3, .12, .12); m.fundo(lambda s: sala(s, 42), W(22), W(25), .07); [m.add(bipe(1500, .1), T(24) + .16 * i, .16) for i in range(4)]; m.add(metal(700, .5), T(23) - .05, .12)
m.add(metal(120, 1.6), W(25) + .15, .30); m.add(explosao(1.8), T(28) - .12, .5); m.fundo(foguete, T(28) - .1, W(37), .3); [m.add(explosao(1.4), t, .42, p) for t, p in ((T(32), -.5), (T(35), .5), (T(35) + .22, 0), (T(35) + .44, .6))]
# telefone toca, explosão imaginada
[m.add(campainha(), W(37) + .5 * i, .22, .2) for i in range(3)]; m.add(explosao(2.4), W(43), .62); m.fundo(foguete, W(43) + .1, W(52), .26)
# cubos de açúcar, radar, telefone
[m.add(clique(), T(56) + .24 * i + .15, .5, -.4 + .2 * i) for i in range(5)]; [m.add(batida(), T(56) + .24 * i + .15, .16) for i in range(5)]
m.fundo(vento, W(63), W(71), .07); m.fundo(lambda s: sala(s, 55), W(63), W(71), .07); [m.add(bipe(620, .16), W(63) + .7 * i, .10, .3) for i in range(3)]
m.add(metal(900, .3), T(72) + .25, .22); m.add(clique(), T(72) + .25, .4); m.add(batida(), T(77) + .4, .36, -.4)
# espera, relógio, nada cai
m.fundo(sala, W(78), W(85), .06); [m.add(coracao(), W(78) + .62 * i, .42) for i in range(5)]; [m.add(clique(), s, .22) for s in np.arange(W(82), W(85), .125)]
m.fundo(vento, W(85), W(90), .06); m.add(pop(), T(85) + .78, .3, .3); m.add(batida(), T(85) + .92, .34, .3)
# sol, satélite de óculos
m.add(subida(T(93) - W(90)), W(90), .16); m.add(norm(sum(seno(f, 1.4) for f in (523, 659, 784))) * cai(1.4, 2.2), T(93), .16); m.varios(bip, W(94), T(99), 9, .07, .07); m.add(pop(), T(99) + .1, .3); m.add(metal(1200, .6), T(100), .16)
# bronca, diário, chá ao amanhecer, volta ao começo
m.fundo(vento, W(101), W(123), .05); m.add(batida(), T(105) - .05, .42); m.add(batida(), W(107) + .2, .4); [m.add(batida(), T(109) + .224 * i, .22) for i in range(int((T(113) - T(109)) / .224))]
m.fundo(vento, W(123), W(130), .06); m.add(clique(), T(125), .2)
m.fundo(foguete, W(130), FIM, .30)
[m.add(pop(), T(i), .34, p) for i, p in ((114, -.4), (115, 0), (117, .4))]
m.musica(bpm=132, tom=87, riff=(0, 0, 3, 0, 7, 5, 3, 2), calmos=[(W(15), W(25)), (W(52), W(71)), (W(78), W(90)), (W(123), W(130))]); m.fecha()
