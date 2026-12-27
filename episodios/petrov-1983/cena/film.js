// film.js: "Petrov 1983" (Curiosidade.hist). 26 Sept 1983, bunker Serpukhov-15. Datacentre hall from the library as the control room, wall screen as the story device.
// Rules: STICKVIRAL_UPDATE_v2.1_RULES.md (hook in frame 1, one continuous camera, lip-sync on quoted lines, loop). Timeline: voice Kokoro pm_alex, word times estimated per line.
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
  const D = await DCm.build(ctx, { title: 'SERPUKHOV-15', subtitle: 'OKO', origin: [6000, 0, 2000], beamAt: null, waveAt: null }); D.group.visible = false;   // only its light state and sky light are used
  ctx.setState('datacenter', true, true); ctx.setShadowCenter(ORG[0], ORG[2] - 13);
  const room = await (await import('./sets/bunker.js')).build(ctx, ORG);
  // ── wall screen with a canvas texture, desk, phone, siren ──
  const SW = 1024, SH = 640, cv = document.createElement('canvas'); cv.width = SW; cv.height = SH; const g = cv.getContext('2d');
  const tex = new THREE.CanvasTexture(cv); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 8;
  const scr = new THREE.Mesh(new THREE.PlaneGeometry(4.2, 2.625), new THREE.MeshBasicMaterial({ map: tex, toneMapped: false })); scr.position.set(...W3(0, 2.05, -19.78)); ctx.scene.add(scr);
  const frame = new THREE.Mesh(new THREE.BoxGeometry(4.4, 2.82, .12), new THREE.MeshStandardMaterial({ color: '#15181c', roughness: .5, metalness: .6 })); frame.position.set(...W3(0, 2.05, -19.86)); ctx.scene.add(frame);
  const mat = (c, r = .6, m = 0, e) => new THREE.MeshStandardMaterial({ color: c, roughness: r, metalness: m, ...(e ? { emissive: e, emissiveIntensity: 1.4 } : {}) });
  const box = (w, h, d, m, x, y, z) => { const o = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m); o.position.set(...W3(x, y, z)); o.castShadow = o.receiveShadow = true; ctx.scene.add(o); return o; };
  box(10.4, .78, .8, mat('#5b6068', .5, .3), 0, .39, -19.3); box(10.5, .05, .9, mat('#2a2d33', .4, .2), 0, .8, -19.3);
  for (let i = 0; i < 16; i++) box(.18, .02, .1, mat('#101214', .5), -4.5 + i * .55, .83, -19.0);
  const phone = new THREE.Group(); { const b = new THREE.Mesh(new THREE.BoxGeometry(.24, .09, .17), mat('#c0201a', .35)); b.position.y = .045; const h = new THREE.Mesh(new THREE.BoxGeometry(.2, .035, .045), mat('#a01812', .35)); h.position.y = .105; phone.add(b, h); phone.traverse(m => { m.castShadow = true; }); }
  const PH = V(...W3(3.0, .825, -19.05)); phone.position.copy(PH); ctx.scene.add(phone);
  const sirenMat = new THREE.MeshStandardMaterial({ color: '#400', emissive: '#ff1a10', emissiveIntensity: 0, roughness: .4 });
  const sirens = [-4.2, 4.2].map(x => { const s = new THREE.Mesh(new THREE.SphereGeometry(.22, 20, 14), sirenMat); s.position.set(...W3(x, 3.2, -19.6)); ctx.scene.add(s); return s; });
  const redL = new THREE.PointLight('#ff2a1a', 0, 14, 2); redL.position.set(...W3(0, 2.6, -16.5)); ctx.scene.add(redL);
  // ── missile count: 1 at ~19.7 s (frame 4 shows the first one earlier), +1 every .55 s from line 6 ──
  const hits = [TL(4) + .3, TL(6) + .05, TL(6) + .55, TL(6) + 1.1, TL(6) + 1.65].map(t => Math.round(t * 30) / 30);
  const M = { count: t => t < hits[0] ? (t < 0 ? 0 : 1) : hits.filter(h => t >= h).length, hitAt: t => hits.some(h => t >= h && t < h + .12) };
  M.count = t => hits.filter(h => t >= h).length || (t < TL(4) ? 1 : 0);   // from frame 1 the first one is already on screen (hook)
  const hud = makeHud(ctx.W, ctx.H, M);
  // ── screen content (pure function of t) ──
  const rnd = n => { const x = Math.sin(n * 127.1) * 43758.5453; return x - Math.floor(x); };
  const tF = TL(11), tClear = TL(12), tSun = TL(13), tEnd = TL(14);
  function drawScreen(t) {
    const red = t < tF, pulse = .5 + .5 * Math.sin(t * 9);
    g.fillStyle = red ? `rgb(${40 + 45 * pulse},6,8)` : '#04140c'; g.fillRect(0, 0, SW, SH);
    const font = (s, w = 800) => g.font = `${w} ${s}px CapFont, Montserrat, sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle';
    const T = (s, x, y, sz, c) => { font(sz); g.fillStyle = c; g.fillText(s, x, y); };
    g.strokeStyle = red ? '#ff4636' : '#2fe08a'; g.lineWidth = 6; g.strokeRect(10, 10, SW - 20, SH - 20);
    const n = M.count(t);
    if (t >= tSun && t < tEnd) {   // diagram: the sun, high clouds, the satellite reads the glint as a missile
      g.fillStyle = '#0a1f3a'; g.fillRect(14, 14, SW - 28, SH - 28);
      const u = ss(seg(t, tSun, tSun + 1.5)), u2 = ss(seg(t, tSun + 1.6, tSun + 3));
      g.fillStyle = '#ffd23a'; g.beginPath(); g.arc(160, 120, 62 + 4 * Math.sin(t * 5), 0, 7); g.fill();
      g.strokeStyle = '#ffe9a0'; g.lineWidth = 8; g.beginPath(); g.moveTo(190, 160); g.lineTo(190 + (470 - 190) * u, 160 + (400 - 160) * u); g.stroke();
      g.fillStyle = '#e8f1ff'; for (const [x, y, r] of [[470, 430, 56], [540, 420, 70], [620, 435, 54], [400, 440, 44]]) { g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); }
      g.strokeStyle = '#ffe9a0'; g.beginPath(); g.moveTo(470, 400); g.lineTo(470 + (860 - 470) * u2, 400 - (400 - 130) * u2); g.stroke();
      g.fillStyle = '#9fb0c8'; g.fillRect(840, 90, 70, 36); g.fillRect(815, 98, 20, 20); g.fillRect(915, 98, 20, 20);
      T('NUVENS ALTAS', 540, 520, 40, '#ffffff'); T('SATÉLITE', 880, 70, 36, '#9fb0c8');
      if (u2 > .9) T('MÍSSIL?!', 760, 220, 64, '#ff3b30');
    } else if (t >= TL(9) && t < TL(10)) {   // ground radar sweep: nothing there
      g.fillStyle = '#04140c'; g.fillRect(14, 14, SW - 28, SH - 28); g.strokeStyle = '#2fe08a'; g.lineWidth = 3;
      for (const r of [80, 160, 240]) { g.beginPath(); g.arc(SW / 2, SH / 2, r, 0, 7); g.stroke(); }
      const a = t * 3.4; g.beginPath(); g.moveTo(SW / 2, SH / 2); g.lineTo(SW / 2 + Math.cos(a) * 250, SH / 2 + Math.sin(a) * 250); g.stroke();
      T('RADAR: NADA', SW / 2, 70, 52, '#2fe08a');
    } else if (t >= tClear && t < tSun) {
      T('RADAR: LIMPO', SW / 2, SH / 2, 78, '#2fe08a');
    } else if (t >= tF && t < tClear) {
      T('ALARME FALSO', SW / 2, SH / 2, 86, '#3ddc84');
    } else if (t >= TL(8) && t < TL(9)) {   // 5 dots vs a swarm of hundreds
      T('5', 250, 150, 110, '#ff3b30'); T('x', 500, 150, 70, '#fff'); T('CENTENAS', 760, 150, 70, '#ffd23a');
      for (let i = 0; i < 5; i++) { g.fillStyle = '#ff3b30'; g.beginPath(); g.arc(120 + i * 60, 320, 14, 0, 7); g.fill(); }
      const k = Math.floor(ss(seg(t, TL(8) + 1.2, TL(8) + 3.6)) * 160); g.fillStyle = '#ffd23a';
      for (let i = 0; i < k; i++) { g.beginPath(); g.arc(520 + (i % 20) * 22 + rnd(i) * 6, 280 + Math.floor(i / 20) * 34 + rnd(i + 9) * 6, 8, 0, 7); g.fill(); }
    } else if (t >= TL(5) && t < TL(6)) {
      T('REGRA', SW / 2, 210, 120, '#fff'); T('AVISAR OS CHEFES', SW / 2, 380, 76, '#ffd23a');
    } else if (t >= TL(7) && t < TL(8)) {
      T('RETALIAR?', SW / 2, 230, 110, '#ffd23a'); const left = 16 - (t - TL(7)) * .8; T('0' + Math.floor(left / 60) + ':' + String(Math.floor(left % 60)).padStart(2, '0'), SW / 2, 420, 150, '#fff');
    } else if (t >= TL(10) && t < tF) {
      const left = Math.max(0, 16 - (t - 22.7) * (16 / 14)); T('0' + Math.floor(left / 60) + ':' + String(Math.floor(left % 60)).padStart(2, '0'), SW / 2, 330, 190, '#fff'); T('ORDEM DE REVIDAR', SW / 2, 150, 60, '#ff6b5a');
    } else {   // map with the missile blips (alert)
      g.strokeStyle = '#ff8a7a'; g.lineWidth = 3; g.strokeRect(120, 150, 780, 380); g.beginPath(); g.moveTo(120, 340); g.lineTo(900, 340); g.moveTo(510, 150); g.lineTo(510, 530); g.stroke();
      T('MÍSSEIS', SW / 2, 80, 76, pulse > .5 ? '#fff' : '#ff6b5a');
      for (let i = 0; i < Math.max(1, n); i++) { const h = hits[i] ?? 0, k = Math.min(1, Math.max(0, (t - h) / 6)); g.fillStyle = '#ff3b30'; g.beginPath(); g.arc(200 + i * 34 + 520 * k, 470 - i * 24 - 170 * k, 14 + 3 * pulse, 0, 7); g.fill(); g.strokeStyle = '#ff3b30'; g.beginPath(); g.moveTo(200 + i * 34, 470 - i * 24); g.lineTo(200 + i * 34 + 520 * k, 470 - i * 24 - 170 * k); g.stroke(); }
    }
    tex.needsUpdate = true;
  }
  // ── cast ──
  const pet = R6.make(ctx, CM.officer_su), col = R6.make(ctx, CM.soldier_su);
  const ex = (def, ks, seed) => R6.exprTrack(ks.map(([t, n, d]) => [t, typeof n === 'string' ? exOf(def, n, R6.EX) : n, d ?? .2]), seed);
  const eP = ex(CM.officer_su, [[0, 'deadpan'], [TL(3), 'smug'], [TL(4) + .5, 'think'], [TL(6) + .2, 'worry', .15], [TL(8), 'think'], [TL(10), 'gulp'], [TL(11) - .3, 'effort'], [TL(11) + 1.4, 'smile'], [TL(12) + 1.5, 'proud']], 4);
  const eC = ex(CM.soldier_su, [[0, 'yell'], [TL(3), 'worry'], [TL(6), 'scared'], [TL(9), 'scared'], [TL(10) + 1, 'worry'], [TL(11) + 1.5, 'surprise'], [TL(12) + 1.2, 'smile'], [TL(13), 'laugh']], 5);
  const PP = V(...W3(3.3, 0, -18.3)), CP = V(...W3(-3.3, 0, -18.0)), yP = 1.9, yC = 1.24;
  const talkP = t => (t > word(3, 'é') && t < TE(3)) || (t > word(11, 'alarme') && t < TE(11)), talkC = t => t > word(2, 'avisa') && t < TE(2);
  const HAT = [.26, .24, -.4];
  const hand = PH.clone().add(V(0, .12, .1));
  // ── camera: one continuous spline with keys on line starts; ends where it began (loop) ──
  const K0 = [1.4, 1.5, -14.6, 1.7, 1.4, -18.0, 44];
  const camK = [[0, ...W3(1.4, 1.5, -14.6).slice(0, 3), ...W3(1.7, 1.4, -18.0), 44]];
  const kk = (t, p, l, f) => [t, ...W3(...p), ...W3(...l), f];
  const FD = L.DUR;
  const cam = spline([
    kk(0, [4.5, 1.55, -15.2], [3.3, 1.4, -18.1], 42),
    kk(TL(2), [-4.4, 1.6, -15.0], [-3.3, 1.4, -18.0], 42),
    kk(TL(3), [4.3, 1.55, -15.0], [3.3, 1.4, -18.1], 42),
    kk(TL(4), [0, 2.0, -8.6], [0, 2.1, -19.7], 48),
    kk(TL(5), [4.6, 1.8, -15.4], [3.2, 1.0, -18.7], 46),
    kk(TL(6), [0, 2.1, -9.0], [0, 2.1, -19.7], 48),
    kk(TL(7), [-2.6, 1.8, -11.5], [-2.6, 1.7, -18.3], 46),
    kk(TL(8), [2.2, 1.9, -11.0], [3.0, 2.2, -18.5], 46),
    kk(TL(9), [0, 2.0, -8.8], [0, 2.0, -19.7], 48),
    kk(TL(10), [4.7, 1.4, -15.6], [3.2, 1.0, -18.5], 44),
    kk(TL(11), [4.4, 1.55, -15.0], [3.3, 1.45, -18.3], 40),
    kk(TL(12), [.2, 2.7, -7.2], [0, 1.5, -18.5], 50),
    kk(TL(13), [0, 2.2, -9.2], [0, 2.1, -19.7], 48),
    kk(TL(14), [4.5, 1.55, -15.2], [3.3, 1.4, -18.1], 42),
    kk(FD, [4.5, 1.55, -15.2], [3.3, 1.4, -18.1], 42),
  ], true);
  const camAt = t => { const c = cam(t); c[0] += .02 * Math.sin(t * 1.7); c[1] += .015 * Math.sin(t * 2.3); return c; };   // light handheld drift: never a still camera
  let hP = V(...W3(3.3, 1.45, -18.3)), hC = V(...W3(-3.3, 1.45, -18.0));
  const FT = focusTrack([[0, () => hP], [TL(2), () => hC, { pull: .4 }], [TL(3), () => hP, { pull: .4 }], [TL(4), [...W3(0, 2.1, -19.7)], { look: 'wide', pull: .5 }], [TL(5), phone.position.toArray(), { look: 'close', pull: .5 }],
    [TL(6), [...W3(0, 2.1, -19.7)], { look: 'wide', pull: .4 }], [TL(7), () => hP, { pull: .5 }], [TL(8), [...W3(0, 2.3, -19.7)], { look: 'wide', pull: .5 }], [TL(10), phone.position.toArray(), { look: 'close', pull: .5 }],
    [TL(11), () => hP, { pull: .4 }], [TL(12), [...W3(0, 1.5, -18.5)], { look: 'wide', pull: .6 }], [TL(13), [...W3(0, 2.1, -19.7)], { look: 'wide', pull: .5 }], [TL(14), () => hP, { pull: .4 }]]);
  const pickT0 = TL(10) + .8, pickT1 = TL(11) - .35;
  return {
    dur: FD, camAt, cuts: [], noDof: [], mbMin: () => 4,
    update(ts, tc) {
      const t = tc; place(ctx, camAt(ts)); 
      drawScreen(t); hud.draw(t);
      // siren: pulses until "alarme falso" (frame 1 already red)
      const on = t < tF ? 1 : 0, pu = .5 + .5 * Math.sin(t * 9); sirenMat.emissiveIntensity = on * (.4 + 3.2 * pu); redL.intensity = on * (14 + 60 * pu);
      // ── Petrov ──
      let SP = R6.stand(pet.G, PP.toArray(), yP, t, { seed: 2 });
      if (t < pickT0) SP = A.over(SP, A.hips());
      else if (t < pickT1 + .4) SP = A.over(SP, A.take(seg(t, pickT0, pickT1), { to: hand, side: 'R', at: HAT }));
      else SP = A.over(SP, A.hold({ side: 'R', at: HAT }));
      if (t > TL(3) && t < TL(3) + 1.0) SP = A.over(SP, A.nod(seg(t, TL(3), TL(3) + 1.0), { n: 2, amp: .12 }));
      const e1 = eP(t); let EP = e1.E; if (talkP(t)) EP = { ...EP, ...R6.talkE(t, 1, 3) };
      pet.draw({ ...SP, E: EP, sq: e1.sq, lookAt: t < TL(2) ? [...W3(0.4, 2.0, -19.5)] : t < TL(4) ? [...W3(-3.3, 1.5, -18)] : t < TL(12) ? [...W3(0.4, 2.0, -19.7)] : [...W3(2, 1.5, -14)] }, { t });
      if (pet.J && pet.J.Hc) hP = pet.J.Hc.clone();
      if (SP.holds && t > pickT0 + .35) A.inHand(pet, 'R', phone, SP); else phone.position.copy(PH), phone.rotation.set(0, 0, 0);
      // ── colleague: shouts, points at the screen, panics ──
      let SC = R6.stand(col.G, CP.toArray(), yC, t, { seed: 6 });
      if (t < TL(3)) SC = A.over(SC, A.yell(t, { side: 'R', k: t > TL(2) ? 1 : .6 }));
      else if (t < TL(8)) SC = A.over(SC, A.point([...W3(-1.0, 2.1, -19.7)], { side: 'R' }));
      else if (t < TL(11)) SC = A.over(SC, A.armsUp(.5 + .3 * Math.sin(t * 7)));
      else SC = A.over(SC, A.hips());
      const e2 = eC(t); let EC = e2.E; if (talkC(t)) EC = { ...EC, ...R6.talkE(t, 1, 8) };
      col.draw({ ...SC, E: EC, sq: e2.sq, lookAt: t < TL(4) ? [...W3(3.3, 1.5, -18.2)] : [...W3(-0.4, 2.0, -19.7)] }, { t });
      if (col.J && col.J.Hc) hC = col.J.Hc.clone();
      focus(ctx, FT, tc, camAt(tc));
    },
  };
}
