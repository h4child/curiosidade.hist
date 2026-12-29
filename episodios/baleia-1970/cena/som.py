"""Som da baleia explosiva. Uso (na raiz do ambiente): python3 episodes/baleia-1970/som.py"""
import sys
from pathlib import Path
import numpy as np
AQUI = Path(__file__).resolve().parent
sys.path.insert(0, str(AQUI.parents[1] / "tools"))
from sons import Mix, batida, cai, clique, explosao, mar, metal, motor, norm, passo, pop, ruido, seno, subida, tempo, zunido

m = Mix(AQUI); T = m.T; D = m.D; C = lambda i: T(i) - .05
def ploft(k=1.): q = tempo(.26); return norm(ruido(.26, 80, 900) * cai(.26, 17) + np.sin(2 * np.pi * (190 * q - 330 * q * q) * k) * cai(.26, 14) + .5 * ruido(.26, 1200, 5000) * cai(.26, 45))
def gaivota(s=.34, f=1050): q = tempo(s); fr = f * (1 + .55 * np.sin(np.pi * np.minimum(1, q / s * 1.15)) - .25 * q / s); y = 2 * np.pi * np.cumsum(fr) / 48000; return norm(np.sin(y) + .6 * np.sin(2 * y) + .35 * np.sin(3 * y)) * np.sin(np.pi * q / s) ** .6
def bando(t, n, g=.08):
    for k in range(n): m.add(gaivota(.26 + .05 * (k % 3), 980 + 130 * np.sin(k * 2.3)), t + .3 * k + .05 * np.sin(k * 5), g, np.sin(k * 3) * .7)
def viva(s=.9): q = tempo(s); return norm(sum(np.sin(2 * np.pi * f * q * (1 + .02 * np.sin(9 * q + k))) + .4 * np.sin(4 * np.pi * f * q) for k, f in enumerate((210, 262, 318, 390))) + 1.4 * ruido(s, 400, 2600)) * np.sin(np.pi * q / s) ** .7
def risada(s=.8, f=300): q = tempo(s); return norm((np.sin(2 * np.pi * f * q * (1 - .15 * q)) + .5 * np.sin(4 * np.pi * f * q) + .6 * ruido(s, 500, 2500))) * np.maximum(0, np.sin(2 * np.pi * 6 * q)) * np.sin(np.pi * q / s) ** .5
def assobio(s=1.1): q = tempo(s); return np.sin(2 * np.pi * (1900 * q - 620 * q * q)) * (q / s) ** 1.5
def moscas(s): q = tempo(s); return norm(np.tanh(2 * np.sin(2 * np.pi * 190 * q + 6 * np.sin(2 * np.pi * 1.7 * q)))) * (.6 + .4 * np.sin(2 * np.pi * 2.3 * q))
def freada(s=.5): q = tempo(s); return norm(np.sin(2 * np.pi * 900 * q + 3 * np.sin(2 * np.pi * 70 * q)) + ruido(s, 700, 3000)) * np.minimum(1, (s - q) * 6)
def buzina(): return norm(seno(392, .28) + seno(494, .28) + .5 * seno(784, .28)) * np.minimum(1, np.minimum(tempo(.28), .28 - tempo(.28)) * 60)
def lata(): return norm(metal(210, .8) + metal(330, .8) + ruido(.8, 300, 5000) * cai(.8, 9) * 1.2)

cortes = (5, 10, 16, 20, 26, 29, 34, 37, 41, 45, 49, 52, 56, 60, 64, 66, 70, 72, 78, 80, 85, 89, 94, 97, 99, 102, 107, 115, 120, 125, 129, 132, 139, 145, 151, 154, 157, 163, 169, 178)
for c in cortes: m.add(zunido(.3), C(c) - .15, .12)
def chove(a, b, por, g=.24):
    for k, t in enumerate(np.arange(a, b, 1 / por)): m.add(ploft(.8 + .5 * abs(np.sin(k * 7))), t + .06 * np.sin(k * 5), g * (.6 + .4 * abs(np.sin(k * 3))), np.sin(k * 2.1) * .7)
def corre(a, b, g=.17): m.varios(passo, a, b, 13, g, g)
# mar ao fundo nas cenas da praia
for a, b in ((0, 10), (16, 64), (64, 99), (139, 157), (169, None)): m.fundo(mar, C(a) if a else 0, C(b) if b else D, .06)
# abertura e loop (a explosão do fim emenda no começo)
m.add(explosao(2.2), D - .95, .5); m.add(explosao(1.8)[int(.95 * 48000):] if 0 else explosao(1.6), 0, .2); corre(0, C(5)); corre(D - 1.8, D); bando(.2, 4, .1); chove(.2, C(5), 4, .2); m.add(viva(.8), D - .8, .1)
m.add(subida(1.1), T(9) - 1.05, .2); m.add(explosao(1.8), T(9) + .02, .55)
chove(C(10), C(16), 7, .28); m.add(viva(.9), C(10) + .2, .1); bando(C(10) + .5, 3, .09)
# a baleia na praia
bando(C(16), 5, .09); m.fundo(moscas, C(20), C(34), .035); bando(C(20) + .5, 3, .08)
for k in range(3): m.add(ploft(1.3), C(20) + .4 + .6 * k, .12)
m.varios(passo, C(26), C(29), 7, .13, .16); m.add(batida(), T(33) + .55, .4)
# estradas
m.fundo(lambda s: motor(s, 42), C(34), C(37), .2); m.add(buzina(), C(34) + .1, .13); m.add(buzina(), C(34) + .45, .13)
m.add(batida(), T(39), .5); m.add(metal(520, .6), T(39), .14); m.add(viva(.7), T(40), .1); m.add(risada(.8, 210), T(43) + .1, .14)
for k in range(4): m.add(metal(1500 + 200 * (k % 2), .3), C(45) + .2 + .35 * k, .07, (k % 3 - 1) * .5)
bando(C(45) + .1, 6, .1)
# dinamite
corre(C(52), C(56), .19)
for i in range(12): m.add(batida(), C(56) + .2 + i * .13, .3, (i % 4 - 1.5) * .3)
m.fundo(lambda s: motor(s, 48), C(60), C(62), .18); m.add(freada(), T(61) + .1, .12); m.add(buzina(), C(60) + .05, .12); m.add(pop(), T(62) + .1, .3); m.add(batida(), T(62) + .3, .3)
m.add(zunido(.25, 600, 4000), T(66) + .2, .14); m.add(zunido(.25, 600, 4000), T(68), .14); m.add(gaivota(.4, 700), T(71), .1)
m.varios(passo, C(72), C(78), 10, .13, .15); m.add(viva(.8), C(72) + .2, .07)
# detonador e explosão
TE = C(79) + .7; m.add(subida(1.0), TE - 1.0, .2); m.add(clique(), C(79) + .5, .6); m.add(batida(), C(79) + .52, .5)
m.add(explosao(3.2), TE, 1.0); m.add(explosao(2.4), TE + .12, .6, -.4); m.add(explosao(2.4), TE + .22, .6, .4); m.fundo(lambda s: ruido(s, 30, 260), TE, C(85), .2)
bando(C(85), 4, .12); m.add(zunido(1.4, 200, 1500), C(85), .2)
for k in range(5): m.add(risada(.8, 230 + 45 * k), C(89) + .1 + .25 * k, .12, (k - 2) * .3)
m.varios(clique, C(89), T(95), 26, .1, .16); m.add(viva(1.1), C(89), .13)
for k in range(5): m.add(assobio(.9), C(97) + .3 * k, .05, np.sin(k * 3) * .6)
# chuva e carro
chove(C(102), C(107), 9, .32); corre(C(102), C(107), .2); m.add(viva(1.0), C(102), .12); bando(C(102) + .3, 4, .09)
TI = C(111) + .12; m.add(assobio(1.15), TI - 1.15, .17); m.add(batida(), TI, .9); m.add(lata(), TI, .5); m.add(ploft(.6), TI + .02, .7); m.add(explosao(.8), TI, .3)
for k in range(4): m.add(metal(700 - 90 * k, .4), TI + .3 + .17 * k, .09, (k - 1.5) * .4)
corre(C(115), C(115) + 1.0, .2); chove(C(115), C(120), 2.5, .14); m.add(batida(), T(121), .4); m.add(metal(120, .8), T(124), .16)
# loja
m.add(viva(1.1), C(125), .18)
for i, f in enumerate((523, 659, 784, 1047)): m.add(metal(f, .9), C(125) + .08 * i, .09, (i - 1.5) * .3)
for k in range(4): m.add(metal(1800 + 150 * (k % 2), .25), C(129) + .2 + .16 * k, .09)
m.fundo(lambda s: motor(s, 44), C(132), C(139), .13); m.add(buzina(), C(133), .12); m.add(buzina(), C(133) + .33, .12); m.add(viva(.8), C(136), .1)
# gaivotas, enterro
m.add(gaivota(.3, 700), T(140), .1); m.add(explosao(1.5), C(141), .55); bando(C(141) + .1, 6, .15)
for k in range(3): m.add(metal(1300 + 220 * k, .5), C(141) + .55 + .13 * k, .13, (k - 1) * .5)
m.fundo(lambda s: motor(s, 30), C(145), C(151), .22)
for k in range(5): m.add(norm(ruido(.22, 500, 4500) * cai(.22, 13)), C(151) + .12 + .24 * k, .2, (-1) ** k * .3)
# parque e pedido
for k in range(4): m.add(risada(.7, 250 + 50 * k), C(154) + .1 + .22 * k, .1, (k - 1.5) * .4)
bando(C(157), 4, .07); bando(C(163), 6, .1); m.add(viva(1.0), T(168), .14)
for i, lado in ((169, -.4), (170, 0), (172, .4)): m.add(pop(), T(i), .36, lado)
bando(C(173), 3, .1); m.varios(passo, C(169), C(178), 6, .1, .12)
m.musica(bpm=134, tom=110, riff=(0, 0, 7, 5, 4, 5, 7, 9), calmos=[(C(20), C(34)), (C(60), C(72)), (C(78), TE + .9), (C(94), C(102)), (C(115), C(125)), (C(145), C(154))], g=.8); m.fecha(g_fx=.86, g_mus=.36)
