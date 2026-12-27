// cast/aussie.js: Australian soldiers of 1932 for the character rig: khaki tunic with brass buttons and pockets, leather belt, wide felt hat with a turned-up look (flat brim), brown boots.
import { CAST_MILITARY as CM } from './costumes_military.js';
const OUT = '#1d1722';
const tunic = (col, dk, o = {}) => B => {
  B.band(0, 1, col); B.vline(0, .05, .9, .011, 'rgba(40,28,10,.55)'); B.vline(Math.PI, .05, .85, .007, 'rgba(40,28,10,.4)');
  for (const s of [-1, 1]) { const q = (p, v, w, hh) => { B.poly([[s * p - w, v], [s * p + w, v], [s * p + w, v - hh], [s * p - w, v - hh]], dk, OUT, .007); B.poly([[s * p - w * 1.1, v + .012], [s * p + w * 1.1, v + .012], [s * p + w * 1.1, v - .045], [s * p, v - .075], [s * p - w * 1.1, v - .045]], col, OUT, .006); }; q(.5, .74, .2, .14); q(.6, .27, .25, .16); }
  for (const v of [.84, .73, .62, .51, .22]) B.spot(.04, v, c => { c.beginPath(); c.arc(0, 0, .018, 0, 6.283); c.fillStyle = '#e2b24a'; c.fill(); c.lineWidth = .006; c.strokeStyle = OUT; c.stroke(); });
  if (o.strap) { B.curve([[-.75, .9], [-.4, .75], [-.05, .6], [.3, .45]], .045, OUT); B.curve([[-.75, .9], [-.4, .75], [-.05, .6], [.3, .45]], .032, '#8a4f28'); }
  B.band(.345, .435, OUT); B.band(.353, .427, '#8a4f28'); B.spot(0, .39, c => { c.fillStyle = '#e2b24a'; c.fillRect(-.036, -.032, .072, .064); c.lineWidth = .007; c.strokeStyle = OUT; c.strokeRect(-.036, -.032, .072, .064); });
  if (o.ribbons) B.poly([[.32, .81], [.66, .81], [.66, .775], [.32, .775]], '#c8283a', OUT, .005);
};
const hat = (o = {}) => ({ e0: .52, h: .46, r0: .84, r1: .7, dome: .34, col: '#a58552', colD: '#6f5630', colL: '#cbae78', brim: 1.52, brimCol: '#b3925c', brimLine: 'rgba(80,56,24,.6)', band: o.band || '#5a3a20', bandH: .13, k: .2, tilt: o.tilt ?? .05 });
const BOOT = { col: '#6b3d22', sole: '#2a1810', lace: '#c79a68' }, base = (d, n, c) => ({ name: n, base: c, browMin: 1, legCol: undefined, G: d.G, bodyW: d.bodyW, top: d.top, flare: d.flare, boot: BOOT, hand: ['#7a4a2a'], glove: { col: '#7a4a2a', cuff: '#54301a', flare: .25 } });
const O = CM.officer_fi, S = CM.soldier_fi;
export const MAJOR = { ...base(O, 'major', '#a98d55'), hairCol: '#7a3f1c', brow: '#5a2c12', mouthY: -.6, faceY: -.06, hat: hat({ band: '#c8283a', tilt: -.05 }), hair: undefined, bodyW: 1.45, face(c, E) {   // big ginger moustache
    c.beginPath(); c.moveTo(0, -.3); c.bezierCurveTo(.2, -.2, .42, -.3, .58, -.14); c.bezierCurveTo(.6, -.42, .3, -.52, 0, -.4); c.bezierCurveTo(-.3, -.52, -.6, -.42, -.58, -.14); c.bezierCurveTo(-.42, -.3, -.2, -.2, 0, -.3); c.closePath(); c.fillStyle = '#b5561f'; c.fill(); c.lineWidth = .05; c.strokeStyle = OUT; c.stroke(); },
  costume: tunic('#a98d55', '#8f7441', { strap: 1, ribbons: 1 }) };
export const GUNNER = { ...base(S, 'gunner', '#9a8050'), hairCol: '#3e2a1a', brow: '#2c2018', hat: hat(), costume: tunic('#9a8050', '#7f683d') };
export const LOADER = { ...base(S, 'loader', '#b09765'), hairCol: '#d6a04a', brow: '#a5702a', hat: hat({ tilt: -.09, band: '#46552f' }), costume: tunic('#b09765', '#94804f'), bodyW: 1.0 };
export const DRIVER = { ...base(S, 'driver', '#8c7a4c'), hairCol: '#2b1f1a', brow: '#1d1722', hat: hat({ tilt: .1 }), costume: tunic('#8c7a4c', '#6f6038') };
