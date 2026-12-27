// film.js: "Apollo 13" (Curiosidade.hist), for Instagram Reels. Lessons of the Arkhipov review applied: the panel is narrow and sits directly above three characters standing shoulder to shoulder,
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
  const BOOM = [TL(5) + .3, TL(7) + 1.5, TL(10) + 1.5].map(t => Math.round(t * 30) / 30);
  const boomK = t => { let k = 0; for (const b of BOOM) if (t >= b && t < b + .7) k = Math.max(k, Math.exp(-(t - b) * 6)); return k; };
  const tFan = word(13, 'liga'), tFall = word(13, 'começa');
  const co2 = t => t < TL(7) ? 6 : t < TL(10) ? 6 + 4.5 * ss(seg(t, TL(7), TL(8))) + 1.2 * ss(seg(t, TL(8), TL(10))) : t < tFan ? 11.7 + 3.2 * ss(seg(t, TL(10), tFan)) : 14.9 - 13 * ss(seg(t, tFall, TL(14) + 2));
  // panel above the three people
  const SW = 1024, SH = 640, cv = document.createElement('canvas'); cv.width = SW; cv.height = SH; const g = cv.getContext('2d');
  const tex = new THREE.CanvasTexture(cv); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 8;
  const scr = new THREE.Mesh(new THREE.PlaneGeometry(3.2, 2.0), new THREE.MeshBasicMaterial({ map: tex, toneMapped: false })); scr.position.set(...W3(0, 3.0, -19.82)); ctx.scene.add(scr);
  const fr = new THREE.Mesh(new THREE.BoxGeometry(3.36, 2.16, .12), new THREE.MeshStandardMaterial({ color: '#16191c', roughness: .5, metalness: .6 })); fr.position.set(...W3(0, 3.0, -19.9)); ctx.scene.add(fr);
  const flashes = [[tFall - .05, 'FUNCIONOU!', '#3ddc84']]; const hud = makeHud(ctx.W, ctx.H, { flashes });
  const mode = t => t < TL(3) || t >= TL(14) ? 'filter' : t < TL(4) ? 'three' : t < TL(5) ? 'title' : t < TL(6) ? 'two' : t < TL(7) ? 'three' : t < TL(8) ? 'gauge' : t < TL(9) ? 'filters' : t < TL(10) ? 'shapes' : t < TL(11) ? 'gauge' : t < TL(12) ? 'parts' : t < TL(13) ? 'mailbox' : 'gauge';
  function drawPanel(t) {
    const md = mode(t), pulse = .5 + .5 * Math.sin(t * 9), v = co2(t), warn = v > 10 && t < tFall;
    g.fillStyle = warn ? `rgb(${24 + 40 * pulse},8,10)` : '#06182a'; g.fillRect(0, 0, SW, SH); g.strokeStyle = warn ? '#ff5a46' : '#4fc3ff'; g.lineWidth = 10; g.strokeRect(8, 8, SW - 16, SH - 16);
    g.textAlign = 'center'; g.textBaseline = 'middle'; const T = (s, x, y, sz, c) => { g.font = `800 ${sz}px CapFont, Montserrat, sans-serif`; g.fillStyle = c; g.fillText(s, x, y); };
    const R = (x, y, w, h, c) => { g.fillStyle = c; g.fillRect(x, y, w, h); };
    if (md === 'filter') { const u = ss(seg(t < TL(3) ? t : 0, .2, 2.4)); g.strokeStyle = '#59e08a'; g.lineWidth = 14; g.beginPath(); g.arc(660, 300, 120, 0, 7); g.stroke(); R(150 + 320 * u, 200, 200, 200, '#c8cdd2'); g.strokeStyle = '#ff3b30'; g.lineWidth = 10; g.strokeRect(150 + 320 * u, 200, 200, 200);
      T('QUADRADO', 250, 470, 54, '#c8cdd2'); T('REDONDO', 660, 470, 54, '#59e08a'); for (let k = 0; k < 4; k++) R(170 + 320 * u + k * 44, 190, 26, 220, 'rgba(180,185,190,.55)'); T('+ FITA', SW / 2, 570, 60, '#ffd23a');
    } else if (md === 'three') { for (let i = 0; i < 3; i++) { g.fillStyle = '#e8ecef'; g.beginPath(); g.arc(250 + i * 260, 250, 70, 0, 7); g.fill(); R(190 + i * 260, 320, 120, 150, '#e8ecef'); } T('3 HOMENS', SW / 2, 120, 90, '#ffffff'); T('O AR ACABA', SW / 2, 570, 66, '#ff6b5a');
    } else if (md === 'title') { g.fillStyle = '#d7d2c4'; g.beginPath(); g.arc(820, 160, 90, 0, 7); g.fill(); T('APOLLO 13', 400, 250, 120, '#ffffff'); T('ABRIL DE 1970', 400, 410, 62, '#ffd23a'); T('A CAMINHO DA LUA', 400, 510, 52, '#9fb0c8');
    } else if (md === 'two') { const b = Math.max(0, 1 - boomK(t) * .3); T('FEITO PARA 2', SW / 2, 200, 120, '#ffd23a'); for (let i = 0; i < 3; i++) { g.fillStyle = i < 2 ? '#e8ecef' : '#ff6b5a'; g.beginPath(); g.arc(300 + i * 210, 440, 60 * b, 0, 7); g.fill(); } T('3', 870, 440, 100, '#ff6b5a');
    } else if (md === 'gauge') { const f = Math.min(1, v / 15); R(120, 80, 110, 470, '#1b2630'); R(120, 550 - 470 * f, 110, 470 * f, v > 12 ? '#ff3b30' : v > 9 ? '#ffd23a' : '#59e08a'); g.strokeStyle = '#fff'; g.lineWidth = 8; g.strokeRect(120, 80, 110, 470);
      T('CO₂', 560, 160, 80, '#ffffff'); T(v.toFixed(1), 560, 330, 170, v > 12 ? '#ff6b5a' : v > 9 ? '#ffd23a' : '#59e08a'); T('mmHg · LIMITE 15', 560, 470, 46, '#9fb0c8'); if (warn) T('PERIGO', 560, 560, 64, pulse > .5 ? '#ff3b30' : '#fff');
    } else if (md === 'filters') { const f = 1 - ss(seg(t, TL(8), TL(9))); T('FILTROS DO MÓDULO LUNAR', SW / 2, 130, 56, '#fff'); R(120, 240, 780, 110, '#1b2630'); R(120, 240, 780 * f, 110, f > .3 ? '#59e08a' : '#ff3b30'); g.strokeStyle = '#fff'; g.lineWidth = 8; g.strokeRect(120, 240, 780, 110); T(f > .05 ? 'ACABANDO' : 'ACABOU', SW / 2, 470, 90, '#ff6b5a');
    } else if (md === 'shapes') { R(150, 170, 240, 240, '#c8cdd2'); g.strokeStyle = '#59e08a'; g.lineWidth = 16; g.beginPath(); g.arc(700, 300, 120, 0, 7); g.stroke(); T('≠', SW / 2, 300, 150, '#ff3b30'); T('QUADRADO', 270, 490, 54, '#c8cdd2'); T('REDONDO', 700, 490, 54, '#59e08a');
    } else if (md === 'parts') { const items = ['SACO PLÁSTICO', 'PAPELÃO', 'MANGUEIRA', 'FITA'], cols = ['#e8ecef', '#c9a066', '#9fb0c8', '#9aa0a6']; items.forEach((s, i) => { if (t < TL(11) + .5 + i * .8) return; const y = 120 + i * 120; R(110, y - 40, 80, 80, cols[i]); T(s, 590, y, 66, '#ffffff'); });
    } else if (md === 'mailbox') { R(240, 230, 540, 220, '#c8cdd2'); g.fillStyle = '#c8cdd2'; g.beginPath(); g.arc(510, 230, 270, Math.PI, 0); g.fill(); g.strokeStyle = '#8a8f94'; g.lineWidth = 8; for (let k = 0; k < 5; k++) { g.beginPath(); g.moveTo(240 + k * 110, 200); g.lineTo(240 + k * 110, 450); g.stroke(); } T('CAIXA DE CORREIO', SW / 2, 540, 64, '#ffd23a'); }
    tex.needsUpdate = true;
  }
  // ── prop: the improvised scrubber (square canister + bag + cardboard arch + tape + hose) ──
  const SC = new THREE.Group(); const gm = (c, r = .6, m = 0, o = {}) => new THREE.MeshStandardMaterial({ color: c, roughness: r, metalness: m, ...o });
  const can = new THREE.Mesh(new THREE.BoxGeometry(.34, .34, .16), gm('#a9afb5', .5, .4)); SC.add(can);
  const bag = new THREE.Mesh(new THREE.BoxGeometry(.4, .4, .22), gm('#ffffff', .2, 0, { transparent: true, opacity: .45 })); SC.add(bag);
  const card = new THREE.Mesh(new THREE.CylinderGeometry(.2, .2, .3, 14, 1, true, 0, Math.PI), gm('#c9a066', .8, 0, { side: THREE.DoubleSide })); card.rotation.z = Math.PI / 2; card.position.set(0, .2, 0); SC.add(card);
  const tapes = [-.12, 0, .12].map(x => { const m = new THREE.Mesh(new THREE.BoxGeometry(.045, .38, .24), gm('#8d9298', .4, .3)); m.position.x = x; SC.add(m); return m; });
  const hose = new THREE.Mesh(new THREE.TorusGeometry(.25, .035, 8, 20, Math.PI * 1.3), gm('#d94a3a', .6)); hose.position.set(.2, .2, .1); SC.add(hose); ctx.scene.add(SC);
  const parts = t => { const h = t < TL(3) || t >= TL(14); return { tape: h || t >= TL(11) + 3.2, bag: h || t >= TL(11) + .5, card: h || t >= TL(11) + 1.3, hose: h || t >= TL(11) + 2.4 }; };
  // ── cast: three people shoulder to shoulder under the panel ──
  const hz = R6.make(ctx, CM.airman), sw = R6.make(ctx, CM.sniper_white), lv = R6.make(ctx, CM.airman_fly);
  const ex = (def, ks, seed) => R6.exprTrack(ks.map(([t, n, d]) => [t, typeof n === 'string' ? exOf(def, n, R6.EX) : n, d ?? .2]), seed);
  const eH = ex(CM.airman, [[0, 'yell'], [TL(3), 'worry'], [TL(5), 'scared'], [TL(7), 'scared'], [TL(9), 'yell'], [TL(11), 'worry'], [tFan, 'surprise'], [tFall, 'laugh']], 4);
  const eS = ex(CM.sniper_white, [[0, 'effort'], [TL(2), 'strain'], [TL(4), 'worry'], [TL(8), 'effort'], [TL(11), 'think'], [tFan - .2, 'effort'], [tFall, 'grin'], [TL(14), 'effort']], 5);
  const eL = ex(CM.airman_fly, [[0, 'worry'], [TL(3), 'deadpan'], [TL(6), 'worry'], [TL(10), 'scared'], [tFan, 'surprise'], [tFall, 'proud']], 6);
  const PH = V(...W3(-1.05, 0, -18)), PS = V(...W3(0, 0, -18.1)), PL = V(...W3(1.05, 0, -18)), yH = 1.33, yS = 1.57, yL = 1.81;
  const talkH = t => t > word(2, 'isso') && t < TE(2), talkS = t => t > word(13, 'liga') && t < word(13, 'liga') + .6, talkL = t => t > word(11, 'engenheiros') - 1 && false;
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
  const SHOT = { wideA: [[.8, 2.1, -10.8], [0, 2.3, -18.5], 46], wideB: [[-.8, 2.2, -10.4], [0, 2.4, -18.5], 46], panelA: [[-.3, 2.8, -11.2], [0, 3.1, -19.8], 42], panelB: [[.4, 2.7, -10.6], [0, 3.0, -19.8], 40],
    cL: [[-2.2, 1.6, -14.4], [-1, 1.6, -18], 40], cLp: [[-1.5, 1.5, -13], [-1, 1.65, -18], 34], cC: [[.3, 1.7, -14.2], [0, 1.6, -18], 40], cCp: [[0, 1.55, -13], [0, 1.65, -18], 34], cR: [[2.2, 1.6, -14.4], [1, 1.6, -18], 40], cRp: [[1.5, 1.5, -13], [1, 1.65, -18], 34] };
  const PLAN = [['cC', 'wideA'], ['cL', 'cLp'], ['wideB', 'panelA'], ['panelA', 'panelB'], ['wideA', 'cRp'], ['cR', 'wideB'], ['panelB', 'panelA'], ['panelA', 'cC'], ['cC', 'panelB'], ['wideA', 'cCp'], ['panelB', 'panelA'], ['cC', 'cCp'], ['panelA', 'wideB'], ['cC', 'cC']];
  const FD = L.DUR, keys = [];
  PLAN.forEach(([a, b], i) => { const t0 = i === 0 ? 0 : TL(i + 1), t1 = i + 2 <= 14 ? TL(i + 2) : FD, tm = (t0 + t1) / 2; keys.push(kk(t0, ...SHOT[a]), kk(tm, ...SHOT[b])); });
  keys.push(kk(FD, ...SHOT.cC));
  const cam = spline(keys, true);
  const camAt = t => { const c = cam(t), k = boomK(t); c[0] += .02 * Math.sin(t * 1.7) + .05 * k * Math.sin(t * 90); c[1] += .015 * Math.sin(t * 2.3) + .05 * k * Math.cos(t * 83); return c; };
  const FT = focusTrack([[0, () => hv[1]], ...PLAN.map(([a], i) => [TL(i + 1) + .01, a.startsWith('panel') ? [...W3(0, 3.0, -19.8)] : a.startsWith('wide') ? [...W3(0, 2.0, -18.3)] : a === 'cL' ? () => hv[0] : a === 'cR' ? () => hv[2] : () => hv[1], { pull: .4, look: a.startsWith('c') ? 'full' : 'wide' }]).slice(1)]);
  return {
    dur: FD, camAt, cuts: [], noDof: [], mbMin: () => 4,
    update(ts, tc) {
      const t = tc; place(ctx, camAt(ts), .035 * boomK(ts) * Math.sin(ts * 70) + .02 * Math.sin(ts * .8)); drawPanel(t); hud.draw(t);
      cab.setAlarm(co2(t) > 10 && t < tFall ? .5 + .4 * Math.sin(t * 8) + .9 * boomK(t) : .9 * boomK(t));
      // Haise (left): argues, panics
      let SHz = R6.stand(hz.G, PH.toArray(), yH, t, { seed: 2 });
      SHz = t < TL(3) ? A.over(SHz, A.yell(t, { side: 'R', k: .9 })) : (t >= tFall - .1 && t < tFall + 1.5 ? A.over(SHz, A.armsUp(ss(seg(t, tFall - .1, tFall + .3)) * (.75 + .1 * Math.sin(t * 9)))) : panic(SHz, t, 0)); SHz = booms(SHz, 0, t);
      const e1 = eH(t); let EH = e1.E; if (talkH(t)) EH = { ...EH, ...R6.talkE(t, 1, 3) };
      hz.draw({ ...SHz, E: SHz._E ? { ...EH, ...SHz._E } : EH, sq: e1.sq, lookAt: t < TL(2) ? [...W3(0, 1.5, -18)] : [...W3(0.3, 2.2, -19.6)] }, { t }); if (hz.J && hz.J.Hc) hv[0] = hz.J.Hc.clone();
      // Swigert (centre): holds and builds the scrubber, taps it, turns on the fan
      let SS = R6.stand(sw.G, PS.toArray(), yS, t, { seed: 3 }); SS = A.over(SS, A.hold({ side: 'R', at: [.3, .2, -.1] })); SS = booms(SS, 1, t);
      const e2 = eS(t); let ES = e2.E; if (talkS(t)) ES = { ...ES, ...R6.talkE(t, 1, 8) };
      sw.draw({ ...SS, E: SS._E ? { ...ES, ...SS._E } : ES, sq: e2.sq, lookAt: t < TL(2) ? [...W3(0.3, 1.2, -17.3)] : t > TL(11) && t < tFan ? [...W3(.2, 1.3, -17.4)] : [...W3(0, 2.2, -19.6)] }, { t }); if (sw.J && sw.J.Hc) hv[1] = sw.J.Hc.clone();
      A.inHand(sw, 'R', SC, { ...SS, holds: true }); const pr = parts(t); bag.visible = pr.bag; card.visible = pr.card; hose.visible = pr.hose; tapes.forEach(m => m.visible = pr.tape); SC.rotation.z += .2 * Math.sin(t * 7) * (t > TL(11) && t < tFan ? 1 : 0);
      // Lovell (right): worried, calm, steady
      let SL = R6.stand(lv.G, PL.toArray(), yL, t, { seed: 4 }); SL = t >= tFall ? A.over(SL, A.armsUp(.6 + .15 * Math.sin(t * 8))) : calm(SL, t); SL = booms(SL, 2, t);
      const e3 = eL(t); let EL = e3.E; if (talkL(t)) EL = { ...EL, ...R6.talkE(t, 1, 11) };
      lv.draw({ ...SL, E: SL._E ? { ...EL, ...SL._E } : EL, sq: e3.sq, lookAt: t < TL(3) ? [...W3(0.2, 1.5, -18)] : [...W3(0, 2.4, -19.6)] }, { t }); if (lv.J && lv.J.Hc) hv[2] = lv.J.Hc.clone();
      focus(ctx, FT, tc, camAt(tc));
    },
  };
}
