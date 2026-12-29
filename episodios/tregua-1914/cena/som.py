"""Som da Trégua de Natal. Uso (na raiz do ambiente): python3 episodes/tregua-1914/som.py
Noite Feliz (Gruber, 1818, domínio público) é sintetizada aqui: primeiro o coro alemão à esquerda, depois o inglês à direita."""
import sys
from pathlib import Path
import numpy as np
AQUI = Path(__file__).resolve().parent
sys.path.insert(0, str(AQUI.parents[1] / "tools"))
from sons import Mix, batida, cai, clique, explosao, metal, norm, passo, pop, ruido, seno, tempo, tiro, vento, zunido

m = Mix(AQUI); T = m.T; D = m.D; C = lambda i: T(i) - .05
def chute(): return norm(ruido(.22, 60, 500) * cai(.22, 24) + seno(88, .22) * cai(.22, 20) + .3 * ruido(.22, 900, 4000) * cai(.22, 60))
def viva(s=.9): q = tempo(s); return norm(sum(np.sin(2 * np.pi * f * q * (1 + .02 * np.sin(9 * q + k))) + .4 * np.sin(4 * np.pi * f * q) for k, f in enumerate((210, 262, 318, 390))) + 1.4 * ruido(s, 400, 2600)) * np.sin(np.pi * q / s) ** .7
def tesoura(): return np.r_[metal(3100, .07) * .7, metal(2500, .09)]
def murcha(s=.9): q = tempo(s); return norm(ruido(s, 900, 6000) + .8 * np.sin(2 * np.pi * (620 * q - 210 * q * q) + 5 * np.sin(2 * np.pi * 23 * q))) * np.exp(-1.6 * q) * np.minimum(1, q * 60)
def voz(f, s, k=0):
    q = tempo(s); vib = f * (1 + .006 * np.sin(2 * np.pi * (5.1 + .3 * k) * q + k)); fase = 2 * np.pi * np.cumsum(vib) / 48000
    x = sum(np.sin(h * fase) / h * (1.6 if 500 < h * f < 1000 else 1.) for h in range(1, 9)) + .12 * ruido(s, 300, 1800)
    return norm(x) * np.minimum(1, np.minimum(q * 14, (s - q) * 9))
def coro(notas, t, col, g, lado, base):
    for n, d in notas:
        s = d * col
        for k, (dn, v) in enumerate(((0, 1), (-12, .7), (.12, .6))): m.add(voz(base * 2 ** ((n + dn) / 12), s * 1.03, k), t, g * v, lado + .15 * (k - 1))
        t += s
    return t

cortes = (5, 8, 12, 15, 17, 21, 28, 33, 36, 41, 53, 60, 64, 72, 77, 80, 83, 86, 87, 90, 93, 96, 106, 110, 116, 122, 131, 133, 136, 146, 155, 160, 164, 170)
for c in cortes: m.add(zunido(.3), C(c) - .15, .12)
# abertura e loop: correria e bola
def correria(a, b, n=16, g=.17): m.varios(passo, a, b, n, g, g + .05)
correria(0, C(8)); m.add(viva(1.2), .05, .22); m.add(viva(1.3), D - 1.25, .2); correria(C(183), D)
for k, t in enumerate((.3, .55, .8, 1.15)): m.add(metal(300 + 60 * k, .3), t + .62, .1, (k - 1.5) * .3)
m.add(chute(), T(6) + .07, .75); m.add(viva(1.3), T(7) + .2, .26); correria(C(8), C(12), 12, .12)
for t in (T(8) + .3, T(9) + .4): m.add(chute(), t, .28)
# frio
m.fundo(vento, C(12), C(24), .15); 
for k in range(14): m.add(clique(), C(15) + .09 * k, .05, .2)
for t, g, l in ((T(12) + .2, .12, -.5), (T(14), .1, .5), (T(19), .12, .5)): m.add(explosao(1.2), t, g, l)
m.add(explosao(1.4), C(21) + .3, .36, .3); m.add(explosao(1.4), C(22) + .2, .32, -.4)
# noite
m.fundo(vento, C(24), C(67), .06)
for k in range(8): m.add(metal(1200 + 130 * k, .7), C(28) + .25 + .12 * k, .045, (k - 4) * .15)
m.varios(passo, C(33), C(36), 14, .14, .2); m.varios(clique, C(33), C(35), 5, .2, .3)
for i, f in enumerate((784, 988, 1175, 1568)): m.add(metal(f, 1.1), T(37) + .07 * i, .07, (i - 1.5) * .3)
for i in (42, 43): m.add(pop(), T(i), .16)
c1 = (T(49) - C(44)) / 12
coro([(7, 3), (9, 1), (7, 2), (4, 6)], C(44), c1, .075, -.45, 196)
c2 = (C(57) - T(49)) / 12
fim = coro([(14, 4), (14, 2), (11, 6)], T(49), c2, .075, .4, 196); coro([(7, 4), (7, 2), (2, 6)], T(49), c2, .05, -.4, 196)
coro([(12, 4), (12, 2), (7, 6)], C(57), .3, .035, .1, 196)
m.varios(passo, C(55), C(59), 5, .16, .2)
# manhã
m.fundo(vento, C(67), C(77), .1); m.add(batida(), C(72), .22); m.add(pop(), T(74), .24)
for k in range(3): m.add(metal(420, .25), C(75) + .4 + .12 * k, .09, (k - 1) * .4)
m.varios(passo, C(77), C(83), 16, .15, .22); m.add(viva(1.4), T(77) + .1, .24); m.add(viva(1.4), T(80), .24)
# trocas
for i in (85, 86, 87): m.add(pop(), T(i), .32)
m.add(metal(1900, .5), T(87) + .15, .1); m.add(zunido(.35, 500, 3500), T(90) + .1, .22); m.add(pop(), T(92) + .1, .34); m.add(viva(.6), T(92) + .15, .14)
t = C(93) + .1
while t < C(99) - .1: m.add(tesoura(), t, .15, .15); t += .23
# enterro: vento, pá e um sino
m.fundo(vento, C(99), C(106), .14); m.add(metal(196, 2.6), C(99) + .05, .16); m.add(metal(196, 2.2), T(103), .13)
for t in (T(100) + .2, T(102) + .15, T(104) + .1): m.add(ruido(.28, 700, 5000) * cai(.28, 11), t, .13, .2)
# jogo
m.add(zunido(.4, 500, 3000), T(107), .16); m.add(chute(), T(108) + .05, .5); m.add(chute(), T(109) + .1, .28); m.add(viva(1.), T(109) + .1, .22)
correria(C(106), C(116), 10, .1); m.add(chute(), T(112), .7); m.add(viva(1.5), T(113), .3)
for i in (122, 124): m.add(pop(), T(i), .28)
m.add(tiro(), T(124) - .03, .22); m.add(murcha(), T(124), .2, .2)
# quartel-general
m.add(metal(900, .3), T(127) + .35, .07); m.add(ruido(.3, 700, 6000) * cai(.3, 10), T(130) + .15, .34); m.add(metal(1500, .5), T(130) + .3, .1)
m.fundo(lambda s: ruido(s, 2500, 9000), C(131), C(133), .06)
for i in (133, 135, 138): m.add(batida(), T(i) + .05, .5); m.add(metal(1100, .3), T(i) + .07, .06)
# fim da trégua: 3 tiros, 2 tiros, guerra
m.fundo(vento, C(139), C(170), .1); m.varios(passo, C(139), T(142), 4, .12, .16)
for t in (T(150) + .05, T(151) + .1, T(152) + .15): m.add(tiro(), t, .55, .15); m.add(tiro(), t + .19, .1, -.5)
m.add(ruido(.3, 300, 2500) * cai(.3, 9), T(156), .24); m.add(ruido(.3, 300, 2500) * cai(.3, 9), T(162), .24)
for t in (T(165) + .08, T(166) + .12): m.add(tiro(), t, .55, -.15); m.add(tiro(), t + .19, .1, .5)
for t, g, l in ((C(170) - .05, .4, .4), (C(171) - .02, .42, -.5), (C(171) + .22, .5, 0), (C(173) + .05, .4, .4), (C(173) + .4, .36, -.3)): m.add(explosao(1.3), t, g, l)
m.varios(tiro, C(171), C(174) - .1, 7, .08, .14)
# pedido
for i, l in ((174, -.4), (175, 0), (177, .4)): m.add(pop(), T(i), .36, l)
m.add(viva(.9), T(180), .13); correria(C(174), C(183), 5, .1)
m.musica(bpm=120, tom=98, riff=(0, 0, 4, 5, 7, 5, 4, 2), calmos=[(C(12), C(24)), (C(33), C(37)), (C(67), C(77)), (C(139), C(170))], g=.8)
q = np.arange(m.n) / 48000   # sem música durante o coro e o enterro
for a, b in ((C(43), C(60)), (C(99) - .2, C(106)), (C(24), C(33))): m.mus *= 1 - np.clip(np.minimum(q - a, b - q) * 5, 0, 1)
m.fecha(g_fx=1.08, g_mus=.46)
