// cast/sovieticos.js: militares soviéticos dos anos 1960 a 1980 para os bonecos: túnica verde, dragonas, gravata, quepe de aba. PETROV, COLEGA, OPERADOR, SOLDADO, GENERAL.
import { CAST_MILITARY as CM } from './costumes_military.js';
const OUT = '#1d1722', ouro = '#e2b24a';
const tunica = (col, esc, o = {}) => B => {
  B.band(0, 1, col); B.poly([[-.16, 1], [.16, 1], [.02, .62], [-.02, .62]], o.camisa || '#d9cfa8', OUT, .007); B.poly([[-.045, .97], [.045, .97], [.06, .72], [0, .64], [-.06, .72]], o.gravata || '#3b4630', OUT, .006);
  for (const s of [-1, 1]) { B.poly([[s * .16, 1], [s * .34, .97], [s * .36, .84], [s * .03, .6]], esc, OUT, .007); B.poly([[s * .2, .96], [s * .29, .94], [s * .28, .88], [s * .2, .89]], '#c8382c', OUT, .004); const q = (p, v, w, a) => { B.poly([[s * p - w, v], [s * p + w, v], [s * p + w, v - a], [s * p - w, v - a]], esc, OUT, .006); }; q(.55, .72, .17, .1); q(.6, .26, .22, .13); B.band; }
  B.vline(0, .05, .6, .01, 'rgba(20,24,12,.55)'); for (const v of [.55, .45, .24, .14]) for (const s of o.duplo ? [-1, 1] : [.4]) B.spot(s * .13, v, c => { c.beginPath(); c.arc(0, 0, .02, 0, 6.283); c.fillStyle = ouro; c.fill(); c.lineWidth = .006; c.strokeStyle = OUT; c.stroke(); });
  if (o.cinto) { B.band(.335, .42, OUT); B.band(.343, .412, '#5a3a22'); B.spot(0, .378, c => { c.fillStyle = ouro; c.fillRect(-.036, -.032, .072, .064); c.lineWidth = .007; c.strokeStyle = OUT; c.strokeRect(-.036, -.032, .072, .064); }); }
  for (let i = 0; i < (o.medalhas || 0); i++) { const p = .4 + (i % 4) * .12, v = .84 - Math.floor(i / 4) * .11; B.poly([[p, v], [p + .08, v], [p + .08, v - .035], [p, v - .035]], ['#c8382c', '#2f6fb8', '#e2b24a', '#3f8a4a'][i % 4], OUT, .004); B.spot(p + .04, v - .062, c => { c.beginPath(); c.arc(0, 0, .024, 0, 6.283); c.fillStyle = ouro; c.fill(); c.lineWidth = .006; c.strokeStyle = OUT; c.stroke(); }); }
};
const O = CM.officer_su, S = CM.soldier_su, bota = { col: '#26232a', sole: '#0f0d12', lace: null };
const base = (d, name, c) => ({ name, base: c, browMin: 1, mouthY: -.54, G: d.G, bodyW: d.bodyW, top: d.top, flare: d.flare, boot: bota, hand: ['#fcfbf7'], hat: O.hat });
export const PETROV = { ...base(O, 'petrov', '#6d7350'), hairCol: '#5a4632', brow: '#3e2e20', hair: O.hair, costume: tunica('#6d7350', '#5a6041') };
export const COLEGA = { ...base(O, 'colega', '#7b7f59'), bodyW: 1.0, hairCol: '#d6a04a', brow: '#a5702a', hat: CM.tank_crew.hat, costume: tunica('#7b7f59', '#646946') };
export const OPERADOR = { ...base(S, 'operador', '#666d4a'), hairCol: '#2b1f1a', brow: '#1d1722', hat: CM.tank_crew.hat, costume: tunica('#666d4a', '#535a3b', { cinto: 1 }) };
export const SOLDADO = { ...base(S, 'soldado', '#7d7a50'), hairCol: '#8a4a22', brow: '#6a3414', costume: tunica('#7d7a50', '#66633e', { cinto: 1 }) };
export const GENERAL = { ...base(O, 'general', '#59624a'), hairCol: '#d8d4cc', brow: '#8f8a82', bodyW: 1.75, mouthY: -.6, faceY: -.06, costume: tunica('#59624a', '#474f39', { duplo: 1, medalhas: 8, gravata: '#26262c' }), face(c) {
  c.beginPath(); c.moveTo(0, -.3); c.bezierCurveTo(.2, -.2, .42, -.28, .56, -.34); c.bezierCurveTo(.5, -.5, .3, -.5, 0, -.4); c.bezierCurveTo(-.3, -.5, -.5, -.5, -.56, -.34); c.bezierCurveTo(-.42, -.28, -.2, -.2, 0, -.3); c.closePath(); c.fillStyle = '#d8d4cc'; c.fill(); c.lineWidth = .05; c.strokeStyle = OUT; c.stroke(); } };
