// pecas/planos.js: monta um filme a partir de uma lista de planos (um por lugar ou ângulo). Tudo é função pura do tempo.
//   filme(ctx, planos, { dur }) → objeto que o film.js devolve ao motor (dur, camAt, cuts, noDof, mbMin, update)
//   plano = {
//     t0,                         início do plano em segundos (use L.T(i) - .05: o corte cai no começo de uma palavra)
//     porque,                     motivo do corte (o motor exige)
//     cam: [[t, x, y, z, ax, ay, az, fov], …]   chaves da câmera (posição, alvo, lente); no mínimo 2 e nunca paradas
//     segue: t => x,              opcional: a câmera e o alvo andam junto com um veículo no eixo X
//     foco: [x, y, z] | t => [x, y, z],   quem fica nítido
//     tremor: .003 a .03 ou t => valor,  câmera na mão (forte em tiro, correria e veículo)
//     sombra: [x, z, metade] | t => [x, z, metade],   centro e tamanho da área com sombra (20 é um bom começo)
//     luz: () => …,               opcional: troca de lugar ou de luz (chame ctx.setState só quando mudar)
//     mostra: [objetos],          só estes ficam visíveis (THREE.Object3D, peça com .group ou boneco)
//     anda(t, tc, C),             posiciona tudo do plano; t = tempo do desfoque, tc = tempo do quadro (bonecos usam tc), C = câmera
//   }
import { spline, place, focusTrack, focus } from '../core/cam.js';
const obj = o => o.mesh || o.group || o;
export function filme(ctx, planos, { dur }) {
  const P = planos.map((p, i) => ({ ...p, t1: planos[i + 1]?.t0 ?? dur + 1, cam: spline(p.cam, true), FT: focusTrack([[p.t0, p.foco]]) }));
  const todos = [...new Set(P.flatMap(p => p.mostra || []))].map(obj);
  const plano = t => { let i = 0; while (i < P.length - 1 && t >= P[i + 1].t0) i++; return P[i]; };
  const camAt = t => { const p = plano(t), c = p.cam(t), x = p.segue ? p.segue(t) : 0; return [c[0] + x, c[1], c[2], c[3] + x, c[4], c[5], c[6]]; };
  const treme = (t, C, k) => { const n = (a, f) => Math.sin(t * f + a) * .6 + Math.sin(t * f * 1.7 + a * 3) * .4; return [C[0], C[1] + n(1, 31) * k, C[2] + n(2, 27) * k, C[3], C[4] + n(3, 29) * k * 1.4, C[5] + n(4, 23) * k * 1.4, C[6]]; };
  return { dur, camAt, noDof: [], mbMin: () => 3, cuts: P.slice(1).map(p => ({ t: p.t0, why: p.porque })),
    update(ts, tc) {
      const p = plano(tc), t = Math.max(p.t0, Math.min(p.t1 - 1e-4, ts)), C = treme(t, camAt(t), typeof p.tremor === 'function' ? p.tremor(tc) : p.tremor ?? .004); place(ctx, C); if (p.luz) p.luz();
      const s = typeof p.sombra === 'function' ? p.sombra(tc) : p.sombra || [C[3], C[5], 20]; ctx.setShadow({ cx: s[0], cz: s[1], half: s[2] ?? 20 });
      const on = new Set((p.mostra || []).map(obj)); for (const o of todos) o.visible = on.has(o);
      p.anda(t, tc, C); focus(ctx, p.FT, tc, camAt(tc));
    } };
}
// corrida em linha reta: posição e fase do ciclo combinam, e o pé não escorrega
export const corre = (x0, z, v, t, stride = 2.6, dir = -1) => ({ p: [x0 + dir * v * t, 0, z], yaw: dir > 0 ? 0 : Math.PI, run: 1, ph: v * t / stride });
