"""Som do Sinal Wow!. Uso (na raiz do ambiente): python3 episodes/wow-1977/som.py"""
import sys
from pathlib import Path
import numpy as np
AQUI = Path(__file__).resolve().parent
sys.path.insert(0, str(AQUI.parents[1] / "tools"))
from sons import Mix, batida, bipe, cai, clique, explosao, foguete, metal, motor, norm, passo, pop, ruido, sala, seno, subida, tempo, vento, zunido

m = Mix(AQUI); T = m.T; D = m.D; C = lambda i: T(i) - .05; PI2 = 2 * np.pi
def mu(s=.9, f=150): q = tempo(s); fr = f * (1 + .28 * np.sin(np.pi * np.minimum(1, q / s * 1.3)) - .1 * q / s); y = PI2 * np.cumsum(fr) / 48000; return norm(sum(np.sin(k * y) / k ** .8 for k in range(1, 9)) + .08 * ruido(s, 300, 1500)) * np.minimum(1, np.minimum(tempo(s) * 14, (s - q) * 6))
def fone(s=.7): q = tempo(s); return norm(np.sign(np.sin(PI2 * 22 * q)) * .3 * seno(1250, s) + seno(1250, s) + .9 * seno(1570, s) + .4 * seno(2900, s)) * np.minimum(1, (s - q) * 9)
def sinal(s): q = tempo(s); return norm(np.sin(PI2 * 520 * q + 5 * np.sin(PI2 * 9 * q)) + .6 * np.sin(PI2 * 1040 * q + 3 * np.sin(PI2 * 13 * q)) + .5 * np.sin(PI2 * 65 * q)) * (.75 + .25 * np.sin(PI2 * 16 * q))
def disco(s): q = tempo(s); return np.sin(PI2 * np.cumsum(620 + 190 * np.sin(PI2 * 5.5 * q)) / 48000)
def papel(s=.3): q = tempo(s); return norm(ruido(s, 1800, 9000) * np.abs(np.sin(PI2 * 17 * q)) ** .5) * np.sin(np.pi * q / s) ** .5
def pia(s=.13, f=2900): q = tempo(s); return np.sin(PI2 * (f * q + 3500 * q * q)) * np.sin(np.pi * q / s)
def dot(s=.05): return norm(ruido(s, 900, 6000) + .5 * seno(480, s)) * cai(s, 45)
def risco(s=.35): return norm(ruido(s, 1200, 5200)) * np.sin(np.pi * tempo(s) / s) ** .4
def freada(s=.4): q = tempo(s); return norm(np.sin(PI2 * 900 * q + 3 * np.sin(PI2 * 70 * q)) + ruido(s, 700, 3000)) * np.minimum(1, (s - q) * 6)
def tom(f, s=.35): return (seno(f, s) + .4 * seno(2 * f, s) + .2 * seno(3 * f, s)) * cai(s, 7)
def grilo(s): q = tempo(s); return seno(4300, s) * np.maximum(0, np.sin(PI2 * 28 * q)) * (np.sin(PI2 * 1.6 * q) > .1)

for c in (5, 11, 15, 17, 23, 25, 29, 32, 35, 37, 41, 46, 53, 60, 62, 66, 70, 73, 79, 81, 82, 87, 95, 99, 103, 107, 108, 109, 111, 112, 113, 114, 115, 118, 123, 127, 130, 134, 136, 139, 142, 144, 150, 159): m.add(zunido(.3), C(c) - .15, .12)
# abertura e loop: o sinal continua do fim para o começo
m.fundo(sinal, 0, C(5), .1); m.fundo(sinal, C(159), D, .1); m.varios(passo, 0, C(5), 12, .16, .2); m.varios(passo, C(159), D, 12, .16, .2); m.add(mu(1.0, 190), .15, .17); m.add(mu(.9, 180), C(159) + .5, .14)
for k in range(2): m.add(fone(.75), C(5) + .05 + .95 * k, .17)
m.varios(dot, C(5), C(11), 24, .06, .1)
# fazenda
m.fundo(vento, C(11), C(25), .05); m.add(mu(1.1), C(11) + .3, .12)
for k in range(5): m.add(pia(), C(11) + .2 + .31 * k, .06, np.sin(k * 3) * .6)
m.varios(passo, C(15), C(23), 9, .12, .15); m.add(metal(140, 1.2), C(15) + .2, .1)
m.add(batida(), T(20) - .15, .5); m.add(batida(), T(20) + .35, .35); m.add(mu(.4, 230), T(20) + .4, .16)
m.fundo(disco, C(23) + .2, C(25), .05)
# noite
m.fundo(grilo, C(25), C(35), .02); m.fundo(sala, C(29), C(32), .05)
for k in range(6): m.add(dot(), C(29) + .1 + .16 * k, .1)
m.add(subida(1.1), C(35) - 1.1, .22)
# o sinal
m.add(explosao(2.0), C(35), .75); m.fundo(sinal, C(35), C(46), .13); m.add(metal(90, 1.4), C(35) + .5, .25); m.add(mu(.9, 210), C(35) + .3, .15)
m.add(batida(), C(37), .5); m.add(mu(1.0, 240), C(37) + .1, .14)
for k in range(8): m.add(metal(260 + 40 * (k % 3), .3), C(37) + .14 * k, .09, (-1) ** k * .5)
m.varios(dot, C(41), C(46), 40, .12, .2); m.add(fone(.7), C(41) + .1, .13); m.varios(papel, C(41), C(46), 7, .08, .13); m.add(mu(.8, 220), C(41) + .5, .1)
# Terra gira
m.fundo(lambda s: foguete(s) * .5, C(46), C(60), .08); a, b = C(46), C(60); m.fundo(lambda s: sinal(s) * np.exp(-((tempo(s) / s - .5) / .2) ** 2), a, b, .15); m.fundo(disco, C(53), C(60), .03)
for k in range(int((b - a) * 4)): m.add(clique(), a + k / 4, .12)
m.fundo(grilo, C(60) + .2, C(62), .035); m.add(bipe(440, .22), C(61) + .1, .08); m.add(bipe(440, .22), C(61) + .5, .08)
# papelada
m.fundo(lambda s: motor(s, 44), C(62), C(66), .17); m.varios(papel, C(62), C(73), 7, .08, .14); m.add(freada(), C(66) - .3, .1); m.add(batida(), C(66) + .45, .4)
m.varios(papel, C(73), C(79), 9, .08, .14); m.varios(dot, C(73), C(79), 8, .03, .06); m.add(mu(.5, 170), C(73) + .8, .07)
m.add(bipe(1300, .1), C(80), .13); m.add(subida(.7), C(81) - .7, .16)
for k in range(6): m.add(tom((262, 330, 440, 523, 392, 247)[k], .3), C(81) + .06 + .1 * k, .13)
# torres
for i in range(6): m.add(batida(), C(82) + .12 + .15 * i, .5, (i - 2.5) * .25); m.add(tom((262, 330, 440, 523, 392, 247)[i], .4), C(82) + .14 + .15 * i, .14, (i - 2.5) * .25)
for i, t in enumerate((C(87), C(89), C(91), C(92) + .1, C(93), C(94))): m.add(tom((262, 330, 440, 587, 392, 247)[i], .5), t + .4, .18); m.add(pop(), t + .02, .16)
m.add(mu(.7, 230), C(92) + .5, .13); m.fundo(disco, C(87), C(95), .02)
# caneta e Uau
m.add(metal(1500, .4), C(96) + .1, .1); m.add(risco(T(101) - C(99) - .1), C(99), .2)
for k in range(5): m.add(risco(.13), C(101) + .02 + .17 * k, .22)
z = C(102) + .8 * 0 + .12; m.add(explosao(1.3), z, .4); m.varios(papel, z, C(103), 14, .1, .16); m.add(mu(.6, 230), z + .3, .1)
for i, f in enumerate((523, 659, 784, 1047)): m.add(metal(f, .9), z + .06 * i, .09, (i - 1.5) * .3)
# procuram de novo
m.fundo(grilo, C(103), C(107), .02); m.fundo(vento, C(107), C(118), .045)
for c in (107, 108, 109): m.add(clique(), C(c), .4); m.add(bipe(520, .14), C(c) + .15, .08)
m.add(batida(), C(111) + .3, .6); m.add(mu(.8, 120), C(111) + .1, .15)
for k in range(4): m.add(bipe(1700, .06), C(112) + .05 + .13 * k, .1)
m.fundo(lambda s: motor(s, 92), C(113), C(114), .2); m.add(zunido(.7, 500, 6000), C(114), .24)
k0 = C(116) + .1
for i in range(3): m.add(batida(), k0 - .3 + .1 * i, .35, i - 1); m.add(np.sin(PI2 * (900 * tempo(.6) - 480 * tempo(.6) ** 2)) * .7, k0 + .16 * i, .1, i - 1); m.add(batida(), k0 + .72 + .16 * i, .5, i - 1)
# nuvem
m.fundo(lambda s: vento(s), C(118), C(123), .12)
for k in range(16): m.add(metal(2600 + 300 * (k % 4), .12), C(118) + .08 * k + .1, .05, np.sin(k * 2) * .6)
m.add(subida(.5), C(124) - .5, .2); m.add(explosao(1.8), C(124), .6); m.fundo(sinal, C(125), C(127), .13); m.fundo(disco, C(127), C(130), .035); m.add(bipe(300, .25), C(127) + .3, .06)
# tuítes
for k, t in enumerate(np.arange(C(130), C(139), .055)): m.add(pia(.12, 2500 + 900 * abs(np.sin(k * 7))), t, .05 + .05 * (t > C(134)), np.sin(k * 2.1) * .8)
m.add(explosao(1.2), C(134), .4); m.fundo(sinal, C(134), C(136), .09); m.varios(pop, C(136), C(139), 9, .08, .14); m.add(fone(.8), C(136) + .2, .13)
# golfe e demolição
m.add(zunido(.25, 600, 5000), C(139) + .28, .25); m.add(clique(), C(139) + .4, .8); m.add(metal(1900, .25), C(139) + .4, .16)
TB = C(143) + .02; m.add(subida(.6), TB - .6, .16); m.add(explosao(2.4), TB, .95)
for k in range(9): m.add(metal(120 + 60 * (k % 5), .7), TB + .1 + .13 * k, .16, np.sin(k * 2) * .7)
m.varios(passo, C(142), C(144), 11, .12, .16); m.add(mu(.7, 230), C(142) + .2, .13)
m.add(clique(), C(144) + .15, .5); m.add(pop(), C(148), .3)
for i, f in enumerate((659, 784, 1047)): m.add(metal(f, .7), C(148) + .08 * i, .09)
# pedido
for i, lado in ((150, -.4), (151, 0), (153, .4)): m.add(pop(), T(i), .36, lado)
m.fundo(disco, C(150), C(159), .018); m.add(mu(.6, 200), C(154), .1); m.add(subida(.6), C(159) - .55, .16); m.add(explosao(1.6), C(159), .35)
m.musica(bpm=132, tom=104, riff=(0, 7, 3, 10, 7, 3, 5, 2), calmos=[(C(25), C(35)), (C(60), C(62)), (C(79), C(82)), (C(118), C(124)), (C(107), C(112))], g=.8); m.fecha(g_fx=.86, g_mus=.36)
