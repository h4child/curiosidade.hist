"""Som do modelo. Uso (na raiz do ambiente): python3 episodes/nome/som.py"""
import sys
from pathlib import Path
import numpy as np
AQUI = Path(__file__).resolve().parent
sys.path.insert(0, str(AQUI.parents[1] / "tools"))
from sons import Mix, passo, tiro, vento, zunido

m = Mix(AQUI); c2 = m.L("l2") - .06
for s in np.arange(0, c2, 1 / 9): m.add(tiro(), s, .36, .25)
m.varios(passo, 0, m.D, 26, .1, .16)
m.add(zunido(.3), c2 - .15, .16); m.fundo(vento, 0, m.D, .045)
m.musica(calmos=[(c2, m.D)]); m.fecha()
