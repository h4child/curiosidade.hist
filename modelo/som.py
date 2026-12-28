"""Som do modelo. Uso (na raiz do ambiente): python3 episodes/nome/som.py"""
import sys
from pathlib import Path
import numpy as np
AQUI = Path(__file__).resolve().parent
sys.path.insert(0, str(AQUI.parents[1] / "tools"))
from sons import Mix, passo, pop, tiro, vento, zunido

m = Mix(AQUI); c2 = m.L("l2") - .06
for s in np.arange(0, c2, 1 / 9): m.add(tiro(), s, .36, .25)
m.varios(passo, 0, m.D, 26, .1, .16)
m.add(zunido(.3), c2 - .15, .16); m.fundo(vento, 0, m.D, .045)
P = 10   # índice da 1ª palavra do pedido (o mesmo do film.js)
for i, lado in ((P, -.4), (P + 1, 0), (P + 3, .4)): m.add(pop(), m.T(i), .34, lado)
m.musica(calmos=[(c2, m.D)]); m.fecha()
