// film.js: "Guerra das Emas" (Curiosidade.hist), for Instagram Reels. Lessons of the Arkhipov review applied: the panel is narrow and sits directly above three characters standing shoulder to shoulder,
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
  const BOOM = [TL(6) + .3, TL(9) + .5, TL(11) + .5].map(t => Math.round(t * 30) / 30);
  const boomK = t => { let k = 0; for (const b of BOOM) if (t >= b && t < b + .7) k = Math.max(k, Math.exp(-(t - b) * 6)); return k; };
  const tFan = word(11, 'desistem'), tFall = word(11, 'voltam');
  const co2 = t => 0;
  // panel above the three people
  const SW = 1024, SH = 640, cv = document.createElement('canvas'); cv.width = SW; cv.height = SH; const g = cv.getContext('2d');
  const tex = new THREE.CanvasTexture(cv); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 8;
  const scr = new THREE.Mesh(new THREE.PlaneGeometry(3.2, 2.0), new THREE.MeshBasicMaterial({ map: tex, toneMapped: false })); scr.position.set(...W3(0, 3.0, -19.82)); ctx.scene.add(scr);
  const fr = new THREE.Mesh(new THREE.BoxGeometry(3.36, 2.16, .12), new THREE.MeshStandardMaterial({ color: '#16191c', roughness: .5, metalness: .6 })); fr.position.set(...W3(0, 3.0, -19.9)); ctx.scene.add(fr);
  const flashes = [[tFall - .05, 'EMAS VENCEM!', '#3ddc84']]; const hud = makeHud(ctx.W, ctx.H, { flashes });
  const MODES = ['emu','emu','emu','wheat','farmers','guns','scatter','chase','jam','score','back','tank','news','emu'];
  const mode = t => { for (let n = 14; n >= 1; n--) if (t >= (n === 1 ? 0 : TL(n))) return MODES[n - 1]; return 'body'; };
  function drawPanel(t) {
    const md = mode(t), kb = boomK(t);
    g.fillStyle = '#2a1c10'; g.fillRect(0, 0, SW, SH); g.strokeStyle = '#e0b04a'; g.lineWidth = 10; g.strokeRect(8, 8, SW - 16, SH - 16);
    g.textAlign = 'center'; g.textBaseline = 'middle'; const T = (s, x, y, sz, c) => { g.font = `800 ${sz}px CapFont, Montserrat, sans-serif`; const mw = g.measureText(s).width, lim = 880; if (mw > lim) { sz = Math.floor(sz * lim / mw); g.font = `800 ${sz}px CapFont, Montserrat, sans-serif`; } const w = g.measureText(s).width; g.fillStyle = c; g.fillText(s, Math.min(SW - 60 - w / 2, Math.max(60 + w / 2, x)), y); };
    const R = (x, y, w, h, c) => { g.fillStyle = c; g.fillRect(x, y, w, h); }, C = (x, y, r, c) => { g.fillStyle = c; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); };
    const emu = (x, y, s, c = '#6b5a45') => { g.save(); g.translate(x, y); g.scale(s, s); C(0, 0, 40, c); g.fillStyle = c; g.fillRect(-8, -110, 16, 80); C(0, -115, 16, c); g.fillStyle = '#e0b04a'; g.beginPath(); g.moveTo(14, -115); g.lineTo(44, -110); g.lineTo(14, -106); g.fill(); g.strokeStyle = '#3a2a18'; g.lineWidth = 8; g.beginPath(); g.moveTo(-12, 36); g.lineTo(-14 + 8 * Math.sin(t * 14), 90); g.moveTo(12, 36); g.lineTo(14 - 8 * Math.sin(t * 14), 90); g.stroke(); g.restore(); };
    const gun = (x, y, s) => { g.save(); g.translate(x, y); g.scale(s, s); R(-70, -14, 150, 28, '#8d9298'); R(-90, -8, 30, 16, '#555'); R(-20, 14, 14, 40, '#555'); R(20, 14, 14, 40, '#555'); g.restore(); };
    if (md === 'emu') { emu(260, 340, 2.0); gun(720, 360, 1.7); T('VS', SW / 2, 330, 90, '#ff6b5a'); T('EMAS CONTRA EXÉRCITO', SW / 2, 540, 60, '#ffd23a');
    } else if (md === 'wheat') { for (let i = 0; i < 18; i++) R(60 + i * 52, 340 + 10 * Math.sin(t * 3 + i), 12, 130, '#e0b04a'); for (let i = 0; i < 6; i++) emu(140 + i * 150 + 14 * Math.sin(t * 4 + i), 330, .6 + (i % 2) * .1); T('AUSTRÁLIA 1932', SW / 2, 90, 76, '#ffd23a'); T('20.000 EMAS', SW / 2, 190, 70, '#fff');
    } else if (md === 'farmers') { for (let i = 0; i < 3; i++) { C(250 + i * 260, 280, 60, '#e8c8a0'); R(190 + i * 260, 340, 120, 140, '#5a7a3a'); R(170 + i * 260, 205, 160, 24, '#7a5a30'); } T('FAZENDEIROS PEDEM AJUDA', SW / 2, 120, 66, '#ffd23a'); T('VETERANOS DE GUERRA', SW / 2, 540, 56, '#fff');
    } else if (md === 'guns') { gun(300, 300, 2.2); gun(720, 300, 2.2); T('2 METRALHADORAS', SW / 2, 110, 76, '#ffd23a'); T('+ SOLDADOS', SW / 2, 520, 72, '#fff'); if (kb > .1) { C(SW / 2, 300, 40 + 100 * kb, 'rgba(255,200,60,.7)'); }
    } else if (md === 'scatter') { for (let i = 0; i < 12; i++) { const a = i * .52, u = ss(seg(t, TL(7), TL(7) + 2.5)); C(SW / 2 + Math.cos(a) * 380 * u, 300 + Math.sin(a) * 200 * u, 22, '#8a6f4a'); } T('GRUPOS PEQUENOS', SW / 2, 540, 70, '#ffd23a'); T('ESPALHADAS', SW / 2, 90, 66, '#fff');
    } else if (md === 'chase') { const u = ss(seg(t, TL(8), TL(8) + 4.5)); R(80 + 520 * u, 330, 220, 90, '#5a6a4a'); C(120 + 520 * u, 440, 32, '#222'); C(260 + 520 * u, 440, 32, '#222'); emu(960 - 80 * (1 - u) - 40 + 120 * u, 340, 1.3); T('EMA > CAMINHÃO', SW / 2, 110, 76, '#ff6b5a'); T('TIROS ERRAM', SW / 2, 540, 66, '#fff');
    } else if (md === 'jam') { gun(300, 300, 2.4); const sh = 6 * Math.sin(t * 40) * (t < TL(9) + 1.5 ? 1 : 0); T('EMPERROU!', 300 + sh, 130, 80, '#ff3b30'); R(560, 380, 400, 110, '#6b4a2b'); T('LAMA', 760, 435, 60, '#c9a066'); R(620, 280, 240, 70, '#5a6a4a'); T('ATOLADA', 740, 540, 60, '#fff');
    } else if (md === 'score') { T('SEMANA 1', SW / 2, 110, 76, '#fff'); T('EMAS ABATIDAS', SW / 2, 230, 60, '#9fb0c8'); T('QUASE NENHUMA', SW / 2, 380, 92, '#ff6b5a'); T('VITÓRIA: EMAS', SW / 2, 520, 66, '#59e08a');
    } else if (md === 'back') { for (let i = 0; i < 18; i++) R(60 + i * 52, 380, 12, 100, '#e0b04a'); for (let i = 0; i < 5; i++) emu(120 + i * 190 + 10 * Math.sin(t * 5 + i), 330, .7); T('AS EMAS VOLTAM', SW / 2, 100, 76, '#ffd23a');
    } else if (md === 'tank') { R(260, 300, 500, 110, '#5a6a4a'); R(380, 230, 220, 80, '#5a6a4a'); R(600, 255, 220, 22, '#444'); for (let i = 0; i < 6; i++) C(290 + i * 90, 430, 32, '#222'); T('EMA = TANQUE?', SW / 2, 110, 80, '#ffd23a'); T('BALA NÃO PARA', SW / 2, 540, 66, '#fff');
    } else if (md === 'news') { R(130, 70, 764, 460, '#e9e2c8'); T('GUERRA DAS EMAS', SW / 2, 160, 70, '#2b2b2b'); R(190, 230, 640, 8, '#2b2b2b'); R(190, 270, 640, 8, '#888'); R(190, 300, 640, 8, '#888'); emu(512, 450, .9); T('NOTÍCIA NO MUNDO', SW / 2, 570, 46, '#ffd23a'); }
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
  const hz = R6.make(ctx, CM.officer_su), sw = R6.make(ctx, CM.soldier_su), lv = R6.make(ctx, CM.craftsman);
  const ex = (def, ks, seed) => R6.exprTrack(ks.map(([t, n, d]) => [t, typeof n === 'string' ? exOf(def, n, R6.EX) : n, d ?? .2]), seed);
  const eH = ex(CM.officer_su, [[0, 'yell'], [TL(3), 'worry'], [TL(5), 'scared'], [TL(7), 'scared'], [TL(9), 'yell'], [TL(11), 'worry'], [tFan, 'surprise'], [tFall, 'laugh']], 4);
  const eS = ex(CM.soldier_su, [[0, 'grin'], [TL(2), 'think'], [TL(4), 'worry'], [TL(8), 'effort'], [TL(11), 'think'], [tFan - .2, 'effort'], [tFall, 'grin'], [TL(14), 'effort']], 5);
  const eL = ex(CM.craftsman, [[0, 'worry'], [TL(3), 'deadpan'], [TL(6), 'worry'], [TL(10), 'scared'], [tFan, 'surprise'], [tFall, 'proud']], 6);
  const PH = V(...W3(-1.05, 0, -18)), PS = V(...W3(0, 0, -18.1)), PL = V(...W3(1.05, 0, -18)), yH = 1.33, yS = 1.57, yL = 1.81;
  const talkH = t => t > word(2, 'major') && t < TE(2), talkS = t => t > TL(12) && t < TE(12), talkL = t => t > word(11, 'engenheiros') - 1 && false;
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
