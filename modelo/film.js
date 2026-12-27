// film.js (modelo do estilo aprovado): dois planos ao ar livre, com ação desde o primeiro quadro. Copie, troque o lugar, as peças e os planos.
import * as THREE from 'three';
import * as L from './core/layout.js';
import * as R6 from './cast/figure.js';
import * as A from './cast/acting.js';
import { GUNNER, MAJOR } from './cast/aussie.js';
import { flock, STRIDE } from './props/emu.js';
import { build as lewis, burst } from './props/lewis.js';
import { filme, corre } from './props/planos.js';
const h = i => { const s = Math.sin(i * 127.1) * 43758.5453; return s - Math.floor(s); };

export async function build(ctx) {
  // ── lugar e luz ──
  await import('./world/states_war.js');
  const W = await (await import('./sets/steppe.js')).build(ctx), sky = await (await import('./world/sky_simple.js')).build(ctx), ST = 'steppe_summer';
  ctx.setState(ST, false, true); sky.set('summer'); sky.bake(ST); ctx.setState(ST, false, true); W.set({ season: 'summer', t: 0 });
  { const [a, b, k] = ctx.L.STATES[ST].hemi; ctx.scene.add(new THREE.HemisphereLight(a, b, k)); }
  // ── peças e elenco ──
  const emas = flock(ctx, { n: 40 }), arma = await lewis(ctx), atirador = R6.make(ctx, GUNNER), major = R6.make(ctx, MAJOR);
  const C2 = L.TL_(2) - .06, tiros = burst(0, C2);
  const rosto = (nome, t) => R6.expr({ ...R6.EX[nome], blink: R6.blink(t, 3) });
  const bando = (t, x0, v) => Array.from({ length: 30 }, (_, i) => ({ ...corre(x0 + (i % 6) * 2.6 + 3 * h(i), -4 + (i % 5) * 1.9 - 4 * h(i + 50), v, t, STRIDE), s: 1 + .16 * h(i + 9), neck: .5 + .4 * h(i + 20), lid: .8 }));
  // ── planos: cada um é um lugar ou ângulo novo ──
  return filme(ctx, [
    { t0: 0, foco: [-.3, 1.2, 0], tremor: .016, sombra: [0, -2], mostra: [atirador, emas],
      cam: [[0, 4.7, 1.15, 3.5, .15, 1.12, -.15, 49], [C2, 3.2, 1.35, 3.0, 0, 1.15, -.1, 53]],
      anda(t, tc) {
        W.set({ season: 'summer', t }); arma.set(t, { pos: [.42, .93, 0], yaw: .1 * Math.sin(t * 4), shots: tiros }); emas.set(bando(t, -4, 8.5).filter(e => e.p[2] < -2.4));
        let S = R6.stand(atirador.G, [-.42, 0, .02], 0, tc, { seed: 3, crouch: .86 }); S = A.over({ ...S, lean: .2 }, { hands: { R: { grip: arma.gripR, kind: 'fist' }, L: { grip: arma.gripL, kind: 'fist' } } });
        atirador.draw({ ...S, lookAt: [6, 1.1, 2.4], E: rosto('effort', tc) }, { t: tc });
      } },
    { t0: C2, porque: 'outro lugar: o major', foco: [30, 1.6, 2.5], tremor: .004, sombra: [30, 0], mostra: [major, emas],
      cam: [[C2, 32.6, 1.25, 6.6, 29.8, 1.5, 1.6, 45], [L.DUR, 30.6, 1.75, 5.2, 30.1, 1.7, 2.3, 44]],
      anda(t, tc, C) {
        W.set({ season: 'summer', t }); arma.set(t, { on: false, pos: [0, 0, 0] }); emas.set(bando(t - C2, 30, 7).filter(e => e.p[2] < -1));
        const S = A.over(R6.stand(major.G, [30, 0, 2.5], Math.PI / 2 - .4, tc, { seed: 4 }), A.hips({}));
        major.draw({ ...S, lookAt: C.slice(0, 3), E: { ...rosto('smug', tc), ...R6.talkE(tc, 1, 6) } }, { t: tc });   // talkE = boca falando
      } },
  ], { dur: L.DUR });
}
