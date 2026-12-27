// film.js: "Arkhipov 1962" (Curiosidade.hist), made for Instagram Reels: text only between 14 % and 65 % of the height, hook and headline in frame 1, loop (lamp state of frame 1 = last frame).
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
  ctx.setState('datacenter', true, true); ctx.setShadowCenter(ORG[0], ORG[2] - 13);
  const sub = await (await import('./sets/sub.js')).build(ctx, ORG);
  // explosions of the practice depth charges: camera jolt + red flash
  const BOOM = [TL(3) + 1.6, TL(3) + 3.8, TL(4) + .9, TL(7) + .3, TL(10) + .2, TL(10) + 1.3, TL(10) + 2.4, TL(11) + .4].map(t => Math.round(t * 30) / 30);
  const boomK = t => { let k = 0; for (const b of BOOM) if (t >= b && t < b + .6) k = Math.max(k, Math.exp(-(t - b) * 7)); return k; };
  // vote panel (canvas texture) above the three officers
  const SW = 1280, SH = 400, cv = document.createElement('canvas'); cv.width = SW; cv.height = SH; const g = cv.getContext('2d');
  const tex = new THREE.CanvasTexture(cv); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 8;
  const scr = new THREE.Mesh(new THREE.PlaneGeometry(5.2, 1.625), new THREE.MeshBasicMaterial({ map: tex, toneMapped: false })); scr.position.set(...W3(0, 3.0, -19.82)); ctx.scene.add(scr);
  const fr = new THREE.Mesh(new THREE.BoxGeometry(5.4, 1.82, .12), new THREE.MeshStandardMaterial({ color: '#16191c', roughness: .5, metalness: .6 })); fr.position.set(...W3(0, 3.0, -19.9)); ctx.scene.add(fr);
  const tSimA = word(9, 'sim', 0), tSimB = word(9, 'sim', 1), tNo = word(12, 'não'), tUp = TL(13);
  const lamps = t => t < TL(2) ? [1, 1, 2] : t < TL(9) ? [0, 0, 0] : t >= TL(14) ? [1, 1, 2] : [t >= tSimA ? 1 : 0, t >= tSimB ? 1 : 0, t >= tNo ? 2 : (t >= TL(10) ? 3 : 0)];
  const flashes = [[tSimA - .05, 'SIM', '#3ddc84'], [tSimB - .05, 'SIM', '#3ddc84'], [tNo - .05, 'NÃO!', '#ff3b30']];
  const hud = makeHud(ctx.W, ctx.H, { flashes });
  const rnd = n => { const x = Math.sin(n * 127.1) * 43758.5453; return x - Math.floor(x); };
  const mode = t => t < TL(2) || (t >= TL(8) && t < TL(11)) || (t >= TL(12) && t < TL(13)) || t >= TL(14) ? 'lamps' : t < TL(3) ? 'title' : t < TL(4) ? 'ships' : t < TL(5) ? 'q' : t < TL(6) ? 'heat' : t < TL(7) ? 'radio' : t < TL(8) ? 'fire' : t < TL(12) ? 'hull' : 'surface';
  function drawPanel(t) {
    const pulse = .5 + .5 * Math.sin(t * 9), md = mode(t), alarm = t < TL(13);
    g.fillStyle = alarm ? `rgb(${24 + 30 * boomK(t) + 12 * pulse},8,10)` : '#06182a'; g.fillRect(0, 0, SW, SH);
    g.strokeStyle = alarm ? '#ff5a46' : '#4fc3ff'; g.lineWidth = 8; g.strokeRect(8, 8, SW - 16, SH - 16);
    g.textAlign = 'center'; g.textBaseline = 'middle';
    const T = (s, x, y, sz, c) => { g.font = `800 ${sz}px CapFont, Montserrat, sans-serif`; g.fillStyle = c; g.fillText(s, x, y); };
    if (md === 'lamps') {
      const st = lamps(t), nm = ['CAPITÃO', 'POLÍTICO', 'ARKHIPOV'];
      T('TORPEDO ATÔMICO: 3 CHAVES', SW / 2, 56, 52, '#ffd23a');
      st.forEach((s, i) => { const x = 240 + i * 400, col = s === 1 ? '#3ddc84' : s === 2 ? '#ff3b30' : s === 3 ? (pulse > .5 ? '#ffd23a' : '#6b5a1a') : '#2a2f33';
        g.fillStyle = col; g.beginPath(); g.arc(x, 200, 78, 0, 7); g.fill(); g.strokeStyle = '#d7dadc'; g.lineWidth = 6; g.stroke();
        T(s === 1 ? 'SIM' : s === 2 ? 'NÃO' : s === 3 ? '?' : '', x, 200, 52, '#04110a'); T(nm[i], x, 330, 44, '#ffffff'); });
    } else if (md === 'title') { T('B-59 · OUTUBRO 1962', SW / 2, 130, 84, '#ffffff'); T('CRISE DOS MÍSSEIS DE CUBA', SW / 2, 270, 58, '#ffd23a');
    } else if (md === 'ships') {
      g.fillStyle = '#0a3a63'; g.fillRect(14, 140, SW - 28, SH - 154); g.fillStyle = '#9fb0c8'; for (const x of [260, 640, 1020]) { g.fillRect(x - 90, 90, 180, 34); g.fillRect(x - 30, 60, 60, 34); }
      for (let k = 0; k < 6; k++) { const u = ((t * 1.1 + k * .37) % 1), x = 260 + (k % 3) * 380, y = 130 + u * 200; g.fillStyle = '#ffd23a'; g.beginPath(); g.arc(x + (k > 2 ? 40 : -30), y, 12, 0, 7); g.fill(); }
      g.fillStyle = '#6f7c70'; g.fillRect(540, 330, 200, 44); T('BOMBAS DE TREINO', SW / 2, 40, 48, '#ffffff');
    } else if (md === 'q') { T('É TREINO?', SW / 2, SH / 2, 150, '#ffffff'); T('ELES NÃO SABEM', SW / 2, 350, 46, '#ff6b5a');
    } else if (md === 'heat') { const deg = Math.round(32 + 18 * ss(seg(t, TL(5), TL(6)))); g.fillStyle = '#ff3b30'; g.fillRect(180, 330 - 270 * ss(seg(t, TL(5), TL(6))), 70, 270 * ss(seg(t, TL(5), TL(6))) + 6); g.strokeStyle = '#fff'; g.lineWidth = 6; g.strokeRect(180, 60, 70, 276);
      T(deg + '°C', 700, 200, 190, deg > 44 ? '#ff6b5a' : '#fff'); T('AR IRRESPIRÁVEL', 700, 340, 46, '#ffd23a');
    } else if (md === 'radio') { for (let i = 0; i < 900; i++) { g.fillStyle = `rgba(255,255,255,${rnd(i + Math.floor(t * 24) * 7) * .7})`; g.fillRect(16 + rnd(i * 3 + Math.floor(t * 24)) * (SW - 32), 16 + rnd(i * 5) * (SH - 32), 8, 5); } T('RÁDIO: SEM SINAL', SW / 2, SH / 2, 110, '#ff3b30');
    } else if (md === 'fire') { T('FOGO!', SW / 2, SH / 2, 220, pulse > .5 ? '#ff3b30' : '#ffd23a');
    } else if (md === 'hull') { g.strokeStyle = '#3ddc84'; g.lineWidth = 12; g.beginPath(); g.ellipse(SW / 2, 200, 330, 90, 0, 0, 7); g.stroke(); T('CASCO INTACTO', SW / 2, 200, 70, '#3ddc84'); T('NÃO É ATAQUE', SW / 2, 345, 50, '#ffffff');
    } else { const u = ss(seg(t, TL(13), TL(13) + 2.5)); g.fillStyle = '#0a5a8c'; g.fillRect(14, 230, SW - 28, SH - 244); g.fillStyle = '#3a4a3a'; g.fillRect(500, 270 - 90 * u, 280, 50); g.fillStyle = '#9fb0c8'; g.fillRect(950, 175, 200, 40);
      for (let k = 0; k < 4; k++) { T('♪', 940 + k * 60, 110 - ((t * 60 + k * 30) % 80), 52, '#ffd23a'); } T('JAZZ', 1050, 250, 46, '#ffffff'); }
    tex.needsUpdate = true;
  }
  // ── cast ──
  const cap = R6.make(ctx, CM.officer_navy), pol = R6.make(ctx, CM.craftsman), ark = R6.make(ctx, CM.officer_su);
  const ex = (def, ks, seed) => R6.exprTrack(ks.map(([t, n, d]) => [t, typeof n === 'string' ? exOf(def, n, R6.EX) : n, d ?? .2]), seed);
  const eK = ex(CM.officer_navy, [[0, 'yell'], [TL(2), 'angry'], [TL(4), 'scared'], [TL(7), 'yell'], [TL(8), 'angry'], [tSimA, 'smug'], [TL(10), 'angry'], [tNo, 'surprise'], [TL(13), 'smile']], 4);
  const eQ = ex(CM.craftsman, [[0, 'yell'], [TL(2), 'worry'], [TL(4), 'scared'], [TL(7), 'worry'], [tSimB, 'grin'], [TL(10), 'worry'], [tNo, 'surprise'], [TL(13), 'smile']], 5);
  const eA = ex(CM.officer_su, [[0, 'angry'], [TL(2), 'deadpan'], [TL(5), 'worry'], [TL(8), 'think'], [TL(10), 'strain'], [TL(11), 'think'], [tNo - .3, 'effort'], [tNo + 1.2, 'smile'], [TL(14), 'angry']], 6);
  const PK = V(...W3(-2.2, 0, -18)), PQ = V(...W3(0, 0, -18.1)), PA = V(...W3(2.2, 0, -18));
  const talkK = t => (t > word(1, 'lança') && t < TE(1)) || (t > word(7, 'vamos') && t < TE(7)) || (t >= tSimA - .05 && t < tSimA + .5);
  const talkQ = t => (t > word(1, 'lança') && t < TE(1)) || (t >= tSimB - .05 && t < tSimB + .5);
  const talkA = t => (t > word(1, 'não') && t < word(1, 'não') + .5) || (t > tNo - .05 && t < TE(12));
  const hv = [V(...W3(-2.2, 1.45, -18)), V(...W3(0, 1.45, -18.1)), V(...W3(2.2, 1.45, -18))];
  const kk = (t, p, l, f) => [t, ...W3(...p), ...W3(...l), f];
  const FD = L.DUR;
  const P1 = [3.4, 1.55, -14.6], LA = [2.2, 1.6, -18], PN = (x, y, z) => [x, y, z];
  const cam = spline([
    kk(0, [3.7, 1.5, -15.4], LA, 40), kk(1.8, [1.0, 1.7, -13.8], [0, 1.6, -18], 44), kk(3.4, [-1.6, 1.6, -14.4], [-1.1, 1.6, -18], 40),
    kk(TL(2), [-1.2, 1.9, -11.2], [-1.1, 2.0, -18.5], 44), kk(7.0, [-.3, 1.5, -12.8], [-.5, 1.7, -18], 42),
    kk(TL(3), [-.8, 2.5, -11.4], [0, 3.1, -19.8], 42), kk(12.0, [.8, 2.4, -10.4], [0, 2.9, -19.8], 40),
    kk(TL(4), [-3.4, 1.6, -14.2], [-2.2, 1.6, -18], 42), kk(16.8, [-1.0, 1.3, -13.0], [-2.2, 1.7, -18], 38),
    kk(TL(5), [.3, 2.5, -11.4], [0, 3.1, -19.8], 42),
    kk(TL(6), [3.6, 1.6, -14.4], [1.0, 1.8, -18.5], 44), kk(22.9, [1.5, 1.5, -13.0], [0, 1.7, -18], 40),
    kk(TL(7), [-3.4, 1.5, -14.2], [-2.2, 1.55, -18], 42), kk(26.2, [-2.0, 1.4, -13.2], [-2.2, 1.65, -18], 36),
    kk(TL(8), [0, 2.5, -11.4], [0, 3.1, -19.8], 42), kk(29.4, [-.6, 2.5, -10.6], [0, 3.0, -19.8], 40),
    kk(TL(9), [-1.2, 1.7, -13], [-.8, 1.6, -18], 44), kk(32.4, [.6, 1.7, -13.2], [.6, 1.6, -18], 44),
    kk(TL(10), [3.2, 1.55, -14.6], [2.2, 1.55, -18], 42), kk(35.6, [2.2, 1.5, -13.2], [2.2, 1.6, -18], 34),
    kk(TL(11), [.4, 2.5, -11.4], [0, 3.1, -19.8], 42), kk(40.0, [1.0, 2.3, -10.6], [.5, 2.9, -19.8], 40),
    kk(TL(12), [2.6, 1.5, -14.0], [2.2, 1.6, -18], 40), kk(44.2, [2.4, 1.5, -12.8], [2.2, 1.6, -18], 34),
    kk(TL(13), [0, 2.5, -11.4], [0, 3.1, -19.8], 42), kk(47.5, [-.4, 2.4, -10.8], [0, 2.8, -19.8], 40),
    kk(TL(14), [3.4, 1.55, -14.6], [2.2, 1.6, -18], 42), kk(FD, [3.7, 1.5, -15.4], LA, 40),
  ], true);
  const camAt = t => { const c = cam(t), k = boomK(t), s = Math.sin(t * 90); c[0] += .02 * Math.sin(t * 1.7) + .05 * k * s; c[1] += .015 * Math.sin(t * 2.3) + .05 * k * Math.cos(t * 83); return c; };
  const FT = focusTrack([[0, () => hv[2]], [TL(2), [...W3(0, 2, -18.5)], { look: 'wide', pull: .5 }], [TL(3), [...W3(0, 2.9, -19.8)], { look: 'wide', pull: .5 }], [TL(4), () => hv[0], { pull: .4 }], [TL(5), [...W3(0, 2.7, -19.5)], { look: 'wide', pull: .5 }],
    [TL(6), () => hv[2], { pull: .4 }], [TL(7), () => hv[0], { pull: .4 }], [TL(8), [...W3(0, 2.8, -19.6)], { look: 'wide', pull: .5 }], [TL(9), () => hv[1], { pull: .4 }], [TL(10), () => hv[2], { pull: .4 }],
    [TL(11), [...W3(0, 2.8, -19.6)], { look: 'wide', pull: .5 }], [TL(12), () => hv[2], { pull: .4 }], [TL(13), [...W3(0, 2.7, -19.6)], { look: 'wide', pull: .5 }], [TL(14), () => hv[2], { pull: .4 }]]);
  const KINDS = ['flinch', 'duck', 'jump', 'lean'];
  const reactS = (S, kind, t, t0) => { const o = A.react(S, kind, t, t0); if (o !== S && o.E) { o._E = o.E; delete o.E; } return o; };
  const booms = (S, who, t) => { for (let i = 0; i < BOOM.length; i++) if (t >= BOOM[i] && t < BOOM[i] + .9) S = reactS(S, KINDS[(i + who) % 4], t, BOOM[i] + (who + 1) / 30); return S; };
  const slot = (t, who, n) => Math.floor(t / 1.1 + who * .43) % n;
  const panic = (S, t, who) => { const k = slot(t, who, 5), u = (t / 1.1 + who * .43) % 1; const side = who % 2 ? 'L' : 'R';
    return [A.over(S, A.armsUp(.55 + .35 * Math.sin(t * 8))), A.over(S, A.yell(t, { side, k: .9 })), A.over(S, A.point([...W3(0, 2.8, -19.8)], { side })), A.over(S, A.hips()), A.over(S, A.wave(t, { side, hz: 2.4, low: true }))][k]; };
  const calm = (S, t) => { const k = slot(t, 2, 4), u = (t / 1.1 + .86) % 1; return [A.over(S, A.hips()), A.over(S, A.tipHat(Math.min(1, u * 1.4), {})), A.over(S, A.pocket()), A.over(S, A.hips())][k]; };
  const eMerge = (e, S) => S._E ? { ...e.E, ...S._E } : e.E;
  const yK = 1.26, yQ = 1.57, yA = 1.88;
  return {
    dur: FD, camAt, cuts: [], noDof: [], mbMin: () => 4,
    update(ts, tc) {
      const t = tc; place(ctx, camAt(ts), .035 * boomK(ts) * Math.sin(ts * 70) + .02 * Math.sin(ts * .8)); drawPanel(t); hud.draw(t);
      const al = t < TL(13) ? (.45 + .25 * Math.sin(t * 7) + .9 * boomK(t)) : 0; sub.setAlarm(al);
      const look = (t0, who) => t < TL(2) ? [...W3(-1, 1.5, -15)] : t < TL(8) || t >= TL(13) ? [...W3(0, 2.4, -19.8)] : [...W3(who, 1.5, -18)];
      // captain: shouts, points at the panel, orders
      let SK = R6.stand(cap.G, PK.toArray(), yK, t, { seed: 2 });
      if (t < TL(2)) SK = A.over(SK, A.yell(t, { side: 'R', k: .9 })); else if (t >= tSimA - .1 && t < tSimA + .8) SK = A.over(SK, A.nod(seg(t, tSimA - .1, tSimA + .8), { n: 1, amp: .14 })); else SK = panic(SK, t, 0); SK = booms(SK, 0, t);
      const e1 = eK(t); let EK = e1.E; if (talkK(t)) EK = { ...EK, ...R6.talkE(t, 1, 3) };
      cap.draw({ ...SK, E: SK._E ? { ...EK, ...SK._E } : EK, sq: e1.sq, lookAt: t < TL(9) ? [...W3(0.6, 1.6, -18)] : [...W3(2.2, 1.5, -18)] }, { t }); if (cap.J && cap.J.Hc) hv[0] = cap.J.Hc.clone();
      // political officer: shouts with him, nods yes, sweats
      let SQ = R6.stand(pol.G, PQ.toArray(), yQ, t, { seed: 3 });
      if (t < TL(2)) SQ = A.over(SQ, A.yell(t, { side: 'L', k: .9 })); else if (t >= tSimB - .1 && t < tSimB + .8) SQ = A.over(SQ, A.nod(seg(t, tSimB - .1, tSimB + .8), { n: 1, amp: .14 })); else SQ = panic(SQ, t, 1); SQ = booms(SQ, 1, t);
      const e2 = eQ(t); let EQ = e2.E; if (talkQ(t)) EQ = { ...EQ, ...R6.talkE(t, 1, 8) };
      pol.draw({ ...SQ, E: SQ._E ? { ...EQ, ...SQ._E } : EQ, sq: e2.sq, lookAt: t < TL(9) ? [...W3(2.2, 1.6, -18)] : [...W3(2.2, 1.5, -18)] }, { t }); if (pol.J && pol.J.Hc) hv[1] = pol.J.Hc.clone();
      // Arkhipov: alone, calm, hands on hips, wipes the sweat, says no
      let SA = R6.stand(ark.G, PA.toArray(), yA, t, { seed: 4 });
      if (t > tNo - .3 && t < tNo + .6) SA = A.over(SA, A.nod(seg(t, tNo - .3, tNo + .6), { n: 1, amp: .18 })); else SA = calm(SA, t); SA = booms(SA, 2, t);
      const e3 = eA(t); let EA = e3.E; if (talkA(t)) EA = { ...EA, ...R6.talkE(t, 1, 11) };
      ark.draw({ ...SA, E: SA._E ? { ...EA, ...SA._E } : EA, sq: e3.sq, lookAt: t < TL(2) ? [...W3(-1.2, 1.55, -17)] : t >= TL(8) && t < TL(12) ? [...W3(-0.8, 1.5, -18)] : [...W3(0, 2.0, -19.8)] }, { t }); if (ark.J && ark.J.Hc) hv[2] = ark.J.Hc.clone();
      focus(ctx, FT, tc, camAt(tc));
    },
  };
}
