// film.js: "Operação Mincemeat" (Curiosidade.hist), for Instagram Reels. Lessons of the Arkhipov review applied: the panel is narrow and sits directly above three characters standing shoulder to shoulder,
// so every wide shot shows panel + all three people inside a 3.8 m wide frame; no text is cut at the edges; no empty ceiling; close-ups always keep a character in view; loop = first frame.
import * as THREE from 'three';
import * as L from './core/layout.js';
import { spline, place, seg, ss, focusTrack, focus } from './core/cam.js';
import * as R6 from './cast/figure.js';
import * as A from './cast/acting.js';
import { exOf } from './cast/costumes.js';
import { CAST_MILITARY as CM } from './cast/costumes_military.js';
import { makeHud } from './hud.js';

const V = (x, y, z) => new THREE.Vector3(x, y, z);
const ORG = [6000, 0, 9000], W3 = (x, y, z) => [ORG[0] + x, y, ORG[2] + z];
const TL = L.TL_, TE = L.TLE;
const word = (n, w, k = 0) => { let c = 0; for (let i = L.LINE(n); i < L.WORDS.length && L.WORDS[i].line === 'l' + n; i++) if (L.WORDS[i].w.toLowerCase().replace(/[^a-zà-ú]/g, '') === w && c++ === k) return L.T(i); return TL(n); };

export async function build(ctx) {
  const DCm = await import('./sets/datacenter.js');
  const D = await DCm.build(ctx, { origin: [6000, 0, 2000], beamAt: null, waveAt: null }); D.group.visible = false;
  ctx.setState('datacenter', true, true); ctx.setShadowCenter(ORG[0], ORG[2] - 14);
  const cab = await (await import('./sets/cabin.js')).build(ctx, ORG);
  const BOOM = [TL(5) + .3, TL(11) + .8, TL(12) + .8].map(t => Math.round(t * 30) / 30);
  const boomK = t => { let k = 0; for (const b of BOOM) if (t >= b && t < b + .7) k = Math.max(k, Math.exp(-(t - b) * 6)); return k; };
  const tFan = word(12, 'cai'), tFall = word(13, 'desembarcam');
  const co2 = t => 0;
  // panel above the three people
  const SW = 1024, SH = 640, cv = document.createElement('canvas'); cv.width = SW; cv.height = SH; const g = cv.getContext('2d');
  const tex = new THREE.CanvasTexture(cv); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 8;
  const scr = new THREE.Mesh(new THREE.PlaneGeometry(3.2, 2.0), new THREE.MeshBasicMaterial({ map: tex, toneMapped: false })); scr.position.set(...W3(0, 3.0, -19.82)); ctx.scene.add(scr);
  const fr = new THREE.Mesh(new THREE.BoxGeometry(3.36, 2.16, .12), new THREE.MeshStandardMaterial({ color: '#16191c', roughness: .5, metalness: .6 })); fr.position.set(...W3(0, 3.0, -19.9)); ctx.scene.add(fr);
  const flashes = [[tFall - .05, 'DEU CERTO!', '#3ddc84']]; const hud = makeHud(ctx.W, ctx.H, { flashes });
  const MODES = ['body','body','hitler','map','target','idea','plan','card','sub','letters','greece','troops','landing','body'];
  const mode = t => { for (let n = 14; n >= 1; n--) if (t >= (n === 1 ? 0 : TL(n))) return MODES[n - 1]; return 'body'; };
  function drawPanel(t) {
    const md = mode(t), pulse = .5 + .5 * Math.sin(t * 9), kb = boomK(t);
    g.fillStyle = '#10223a'; g.fillRect(0, 0, SW, SH); g.strokeStyle = '#d6b45a'; g.lineWidth = 10; g.strokeRect(8, 8, SW - 16, SH - 16);
    g.textAlign = 'center'; g.textBaseline = 'middle'; const T = (s, x, y, sz, c) => { g.font = `800 ${sz}px CapFont, Montserrat, sans-serif`; const mw = g.measureText(s).width, lim = 880; if (mw > lim) { sz = Math.floor(sz * lim / mw); g.font = `800 ${sz}px CapFont, Montserrat, sans-serif`; } g.fillStyle = c; g.fillText(s, Math.max(x, 40 + g.measureText(s).width / 2 + 20) > SW - 60 - g.measureText(s).width / 2 ? SW - 60 - g.measureText(s).width / 2 : Math.max(x, 60 + g.measureText(s).width / 2), y); };
    const R = (x, y, w, h, c) => { g.fillStyle = c; g.fillRect(x, y, w, h); }, C = (x, y, r, c) => { g.fillStyle = c; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); };
    const sea = y => { R(40, y, SW - 80, SH - y - 30, '#1b5f8f'); g.strokeStyle = '#8fd0ff'; g.lineWidth = 6; for (let k = 0; k < 6; k++) { g.beginPath(); for (let x = 60; x < SW - 60; x += 10) g.lineTo(x, y + 14 + 12 * Math.sin(x / 38 + t * 3 + k)); g.stroke(); y += 26; } };
    const sicily = (x, y, s, c) => { g.fillStyle = c; g.beginPath(); g.moveTo(x - 140 * s, y - 60 * s); g.lineTo(x + 130 * s, y - 90 * s); g.lineTo(x + 170 * s, y + 20 * s); g.lineTo(x + 40 * s, y + 90 * s); g.lineTo(x - 120 * s, y + 20 * s); g.closePath(); g.fill(); };
    if (md === 'body') { sea(330); const bob = 8 * Math.sin(t * 3); g.save(); g.translate(430, 300 + bob); g.rotate(-.1); R(-170, -26, 340, 52, '#9aa56a'); C(190, 0, 38, '#e8c8a0'); g.restore(); R(600, 300 + bob, 120, 80, '#6b4a2b'); R(630, 280 + bob, 60, 24, '#3a2814'); T('CADÁVER + MALETA', SW / 2, 120, 76, '#ffd23a'); T('NO MAR', SW / 2, 210, 70, '#fff');
    } else if (md === 'hitler') { T('ENGANAR', SW / 2, 190, 140, '#ffffff'); T('O INIMIGO', SW / 2, 360, 120, '#ff6b5a'); T('VIDA OU MORTE', SW / 2, 520, 60, '#9fb0c8');
    } else if (md === 'map') { sicily(SW / 2, 300, 2.0, '#cdbb8a'); T('1943', 190, 110, 100, '#ffd23a'); T('SICÍLIA', SW / 2, 300, 90, '#2b3a22'); T('INVASÃO ALIADA', SW / 2, 540, 60, '#fff');
    } else if (md === 'target') { sicily(SW / 2, 300, 2.0, '#cdbb8a'); const r = 150 + 12 * Math.sin(t * 6) + 60 * kb; g.strokeStyle = '#ff3b30'; g.lineWidth = 16; g.beginPath(); g.arc(SW / 2, 300, r, 0, 7); g.stroke(); g.beginPath(); g.moveTo(SW / 2 - r - 30, 300); g.lineTo(SW / 2 + r + 30, 300); g.moveTo(SW / 2, 300 - r - 30); g.lineTo(SW / 2, 300 + r + 30); g.stroke(); T('ALVO ÓBVIO', SW / 2, 540, 90, '#ff6b5a');
    } else if (md === 'idea') { const s = 1 + .06 * Math.sin(t * 8); C(SW / 2, 270, 150 * s, '#ffd23a'); R(SW / 2 - 50, 400, 100, 70, '#9aa0a6'); T('IDEIA', SW / 2, 270, 90, '#10223a'); T('MALUCA', SW / 2, 540, 100, '#ffffff');
    } else if (md === 'plan') { const u = ss(seg(t, TL(7), TL(7) + 2.2)); R(130, 220, 340, 90, u < .5 ? '#c8cdd2' : '#2e4a7a'); C(500, 265, 52, '#e8c8a0'); g.strokeStyle = '#ffd23a'; g.lineWidth = 12; g.beginPath(); g.moveTo(560, 265); g.lineTo(760, 265); g.lineTo(730, 235); g.moveTo(760, 265); g.lineTo(730, 295); g.stroke(); R(810, 200, 120, 130, '#2e4a7a'); C(870, 170, 42, '#e8c8a0'); T('MORTO', 300, 130, 70, '#c8cdd2'); T('OFICIAL', 870, 130, 70, '#2e4a7a'); T('FAZER O MAR ENTREGAR', SW / 2, 520, 60, '#ffd23a');
    } else if (md === 'card') { R(150, 60, 724, 330, '#e9e2c8'); R(190, 100, 150, 190, '#8a8f94'); T('MAJOR', 600, 120, 56, '#2b2b2b'); T('WILLIAM MARTIN', 600, 200, 60, '#2b2b2b'); T('Nº 148228', 600, 285, 44, '#6b6b6b'); const it = ['CARTA DA NOIVA', 'INGRESSO DE TEATRO'], c = ['#e87a9a', '#ffd23a']; it.forEach((s, i) => { if (t < TL(8) + 1 + i * 1.5) return; R(150, 420 + i * 80, 60, 55, c[i]); T(s, 560, 448 + i * 80, 58, '#fff'); });
    } else if (md === 'sub') { sea(360); const x = 150 + 600 * ss(seg(t, TL(9), TL(9) + 3.5)); R(x - 150, 300, 300, 70, '#59616a'); R(x - 40, 250, 80, 60, '#59616a'); R(x + 10, 220, 10, 40, '#59616a'); R(780, 250, 200, 110, '#d9c27e'); T('ESPANHA', 880, 200, 56, '#ffd23a'); T('SUBMARINO', SW / 2, 120, 66, '#fff'); if (t > TL(9) + 3.6) { C(660, 420, 22, '#e8c8a0'); }
    } else if (md === 'letters') { for (let i = 0; i < 3; i++) { const dy = 22 * Math.sin(t * 6 + i); R(150 + i * 260, 160 + dy, 220, 150, '#e9e2c8'); g.fillStyle = '#9a9a9a'; for (let k = 0; k < 4; k++) g.fillRect(170 + i * 260, 190 + dy + k * 28, 180, 8); } T('ESPIÕES COPIAM AS CARTAS', SW / 2, 420, 66, '#ffd23a'); T('PLANOS FALSOS', SW / 2, 520, 70, '#ff6b5a');
    } else if (md === 'greece') { sicily(260, 380, 1.0, '#5a6a4a'); T('SICÍLIA', 260, 380, 40, '#ddd'); R(720, 150, 220, 150, '#cdbb8a'); T('GRÉCIA', 830, 225, 56, '#10223a'); const u = ss(seg(t, TL(11), TL(11) + 1.5)); g.strokeStyle = '#ff3b30'; g.lineWidth = 18; g.beginPath(); g.moveTo(380, 330); g.lineTo(380 + 330 * u, 330 - 105 * u); g.stroke(); T('O ATAQUE SERIA AQUI?', SW / 2, 520, 62, '#fff');
    } else if (md === 'troops') { R(150, 160, 300, 220, '#cdbb8a'); T('GRÉCIA', 300, 270, 60, '#10223a'); for (let i = 0; i < 5; i++) { const x = 560 + ((t * 120 + i * 90) % 420); C(x, 270 + 8 * Math.sin(t * 9 + i), 24, '#9aa56a'); } T('TROPAS INDO', SW / 2, 100, 62, '#ffd23a'); T('PARA O LUGAR ERRADO', SW / 2, 520, 58, '#ff6b5a');
    } else if (md === 'landing') { const u = ss(seg(t, TL(13), TL(13) + 1.6)); sicily(SW / 2, 300, 2.0, '#cdbb8a'); sea(450); for (let i = 0; i < 6; i++) { const x = 220 + i * 120; C(x, 470 - 130 * u, 22, '#6f7f45'); } T('SICÍLIA', SW / 2, 120, 80, '#ffd23a'); T('DESEMBARQUE!', SW / 2, 530, 76, '#ffffff'); }
    tex.needsUpdate = true;
  }
  // ── prop: the briefcase of fake documents ──
  const SC = new THREE.Group(); const gm = (c, r = .6, m = 0, o = {}) => new THREE.MeshStandardMaterial({ color: c, roughness: r, metalness: m, ...o });
  SC.add(new THREE.Mesh(new THREE.BoxGeometry(.5, .34, .14), gm('#5a3a1e', .5, .1)));
  const hnd = new THREE.Mesh(new THREE.TorusGeometry(.07, .015, 6, 12, Math.PI), gm('#2a1a0a')); hnd.position.y = .17; SC.add(hnd);
  const lock = new THREE.Mesh(new THREE.BoxGeometry(.06, .05, .16), gm('#d6b45a', .3, .8)); lock.position.set(0, .1, 0); SC.add(lock); ctx.scene.add(SC);
  const bag = { visible: 1 }, card = { visible: 1 }, hose = { visible: 1 }, tapes = [];
  const parts = t => ({ tape: 1, bag: 1, card: 1, hose: 1 });
  // ── cast: three people shoulder to shoulder under the panel ──
  const hz = R6.make(ctx, CM.officer_navy), sw = R6.make(ctx, CM.craftsman), lv = R6.make(ctx, CM.airman);
  const ex = (def, ks, seed) => R6.exprTrack(ks.map(([t, n, d]) => [t, typeof n === 'string' ? exOf(def, n, R6.EX) : n, d ?? .2]), seed);
  const eH = ex(CM.officer_navy, [[0, 'yell'], [TL(3), 'worry'], [TL(5), 'scared'], [TL(7), 'scared'], [TL(9), 'yell'], [TL(11), 'worry'], [tFan, 'surprise'], [tFall, 'laugh']], 4);
  const eS = ex(CM.craftsman, [[0, 'grin'], [TL(2), 'think'], [TL(4), 'worry'], [TL(8), 'effort'], [TL(11), 'think'], [tFan - .2, 'effort'], [tFall, 'grin'], [TL(14), 'effort']], 5);
  const eL = ex(CM.airman, [[0, 'worry'], [TL(3), 'deadpan'], [TL(6), 'worry'], [TL(10), 'scared'], [tFan, 'surprise'], [tFall, 'proud']], 6);
  const PH = V(...W3(-1.05, 0, -18)), PS = V(...W3(0, 0, -18.1)), PL = V(...W3(1.05, 0, -18)), yH = 1.33, yS = 1.57, yL = 1.81;
  const talkH = t => t > word(2, 'chefe') && t < TE(2), talkS = t => t > TL(6) && t < TE(6), talkL = t => t > word(11, 'engenheiros') - 1 && false;
  const hv = [V(...W3(-1.05, 1.45, -18)), V(...W3(0, 1.45, -18.1)), V(...W3(1.05, 1.45, -18))];
  const KINDS = ['flinch', 'duck', 'jump', 'lean'];
  const reactS = (S, kind, t, t0) => { const o = A.react(S, kind, t, t0); if (o !== S && o.E) { o._E = o.E; delete o.E; } return o; };
  const booms = (S, who, t) => { for (let i = 0; i < BOOM.length; i++) if (t >= BOOM[i] && t < BOOM[i] + .9) S = reactS(S, KINDS[(i + who) % 4], t, BOOM[i] + (who + 1) / 30); return S; };
  const slot = (t, who, n) => Math.floor(t / 1.1 + who * .43) % n;
  const panic = (S, t, who) => { const k = slot(t, who, 5), side = who % 2 ? 'L' : 'R';
    return [A.over(S, A.armsUp(.55 + .35 * Math.sin(t * 8))), A.over(S, A.yell(t, { side, k: .9 })), A.over(S, A.point([...W3(0, 3.0, -19.8)], { side })), A.over(S, A.hips()), A.over(S, A.wave(t, { side, hz: 2.4, low: true }))][k]; };
  const calm = (S, t) => { const k = slot(t, 2, 4), u = (t / 1.1 + .86) % 1; return [A.over(S, A.hips()), A.over(S, A.tipHat(Math.min(1, u * 1.4), {})), A.over(S, A.pocket()), A.over(S, A.hips())][k]; };
  // ── camera: library of shots; two keys per line (start and middle), first = last (loop) ──
  const kk = (t, p, l, f) => [t, ...W3(...p), ...W3(...l), f];
  const SHOT = { wideA: [[.8, 2.3, -10.8], [0, 2.6, -18.5], 40], wideB: [[-.8, 2.4, -10.4], [0, 2.65, -18.5], 40], panelA: [[-.3, 2.8, -10.4], [0, 3.0, -19.8], 47], panelB: [[.4, 2.7, -10.2], [0, 2.95, -19.8], 47],
    cL: [[-2.2, 1.6, -14.4], [-1, 1.6, -18], 40], cLp: [[-1.5, 1.5, -13], [-1, 1.65, -18], 34], cC: [[.3, 1.7, -14.2], [0, 1.6, -18], 40], cCp: [[0, 1.55, -13], [0, 1.65, -18], 34], cR: [[2.2, 1.6, -14.4], [1, 1.6, -18], 40], cRp: [[1.5, 1.5, -13], [1, 1.65, -18], 34] };
  const PLAN = [['wideA', 'wideB'], ['cL', 'cLp'], ['wideB', 'panelA'], ['panelA', 'panelB'], ['wideA', 'cRp'], ['cR', 'wideB'], ['panelB', 'panelA'], ['panelA', 'cC'], ['cC', 'panelB'], ['wideA', 'cCp'], ['panelB', 'panelA'], ['cC', 'cCp'], ['panelA', 'wideB'], ['cC', 'wideA']];
  const FD = L.DUR, keys = [];
  PLAN.forEach(([a, b], i) => { const t0 = i === 0 ? 0 : TL(i + 1), t1 = i + 2 <= 14 ? TL(i + 2) : FD, tm = (t0 + t1) / 2; keys.push(kk(t0, ...SHOT[a]), kk(tm, ...SHOT[b])); });
  keys.push(kk(FD, ...SHOT.wideA));
  const cam = spline(keys, true);
  const camAt = t => { const c = cam(t), k = boomK(t); c[0] += .02 * Math.sin(t * 1.7) + .05 * k * Math.sin(t * 90); c[1] += .015 * Math.sin(t * 2.3) + .05 * k * Math.cos(t * 83); return c; };
  const FT = focusTrack([[0, () => hv[1]], ...PLAN.map(([a], i) => [TL(i + 1) + .01, a.startsWith('panel') ? [...W3(0, 3.0, -19.8)] : a.startsWith('wide') ? [...W3(0, 2.0, -18.3)] : a === 'cL' ? () => hv[0] : a === 'cR' ? () => hv[2] : () => hv[1], { pull: .4, look: a.startsWith('c') ? 'full' : 'wide' }]).slice(1)]);
  return {
    dur: FD, camAt, cuts: [], noDof: [], mbMin: () => 4,
    update(ts, tc) {
      const t = tc; place(ctx, camAt(ts), .035 * boomK(ts) * Math.sin(ts * 70) + .02 * Math.sin(ts * .8)); drawPanel(t); hud.draw(t);
      cab.setAlarm(.5 * boomK(t));
      // Haise (left): argues, panics
      let SHz = R6.stand(hz.G, PH.toArray(), yH, t, { seed: 2 });
      SHz = t < TL(3) ? A.over(SHz, A.yell(t, { side: 'R', k: .9 })) : (t >= tFall - .1 && t < tFall + 1.5 ? A.over(SHz, A.armsUp(ss(seg(t, tFall - .1, tFall + .3)) * (.75 + .1 * Math.sin(t * 9)))) : panic(SHz, t, 0)); SHz = booms(SHz, 0, t);
      const e1 = eH(t); let EH = e1.E; if (talkH(t)) EH = { ...EH, ...R6.talkE(t, 1, 3) };
      hz.draw({ ...SHz, E: SHz._E ? { ...EH, ...SHz._E } : EH, sq: e1.sq, lookAt: t < TL(2) ? [...W3(0, 1.5, -18)] : [...W3(0.3, 2.2, -19.6)] }, { t }); if (hz.J && hz.J.Hc) hv[0] = hz.J.Hc.clone();
      // Swigert (centre): holds and builds the scrubber, taps it, turns on the fan
      let SS = R6.stand(sw.G, PS.toArray(), yS, t, { seed: 3 }); SS = A.over(SS, A.hold({ side: 'R', at: [.3, .2, -.1] })); SS = booms(SS, 1, t);
      const e2 = eS(t); let ES = e2.E; if (talkS(t)) ES = { ...ES, ...R6.talkE(t, 1, 8) };
      sw.draw({ ...SS, E: SS._E ? { ...ES, ...SS._E } : ES, sq: e2.sq, lookAt: t < TL(2) ? [...W3(0.3, 1.2, -17.3)] : t > TL(7) && t < TL(9) ? [...W3(.2, 1.3, -17.4)] : [...W3(0, 2.2, -19.6)] }, { t }); if (sw.J && sw.J.Hc) hv[1] = sw.J.Hc.clone();
      A.inHand(sw, 'R', SC, { ...SS, holds: true }); const pr = parts(t); bag.visible = pr.bag; card.visible = pr.card; hose.visible = pr.hose; tapes.forEach(m => m.visible = pr.tape); SC.rotation.z += .15 * Math.sin(t * 7) * (t > TL(7) && t < TL(9) ? 1 : 0);
      // Lovell (right): worried, calm, steady
      let SL = R6.stand(lv.G, PL.toArray(), yL, t, { seed: 4 }); SL = t >= tFall ? A.over(SL, A.armsUp(.6 + .15 * Math.sin(t * 8))) : calm(SL, t); SL = booms(SL, 2, t);
      const e3 = eL(t); let EL = e3.E; if (talkL(t)) EL = { ...EL, ...R6.talkE(t, 1, 11) };
      lv.draw({ ...SL, E: SL._E ? { ...EL, ...SL._E } : EL, sq: e3.sq, lookAt: t < TL(3) ? [...W3(0.2, 1.5, -18)] : [...W3(0, 2.4, -19.6)] }, { t }); if (lv.J && lv.J.Hc) hv[2] = lv.J.Hc.clone();
      focus(ctx, FT, tc, camAt(tc));
    },
  };
}
