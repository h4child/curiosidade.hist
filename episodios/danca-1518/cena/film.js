// film.js: "A Praga da Dança" (Estrasburgo, 1518). Lugares: rua, cidade do alto, praça dos médicos, praça do palco, estrada, capela de São Vito, mesa do pão, campo seco.
// Piada que atravessa: o guarda que proíbe a dança vai batendo o pé, e no fim dança de sapatos vermelhos.
import * as THREE from 'three';
import * as L from './core/layout.js';
import { seg, ss } from './core/cam.js';
import * as R6 from './cast/figure.js';
import * as A from './cast/acting.js';
import * as K from './props/estrasburgo.js';
import { filme } from './props/planos.js';
import { cta } from './props/cta.js';
const h = K.h, T = L.T, W = i => T(i) - .05, lerp = (a, b, u) => a + (b - a) * u, N = Math.PI / 2;

export async function build(ctx) {
  await import('./world/states_war.js');
  const sky = await (await import('./world/sky_simple.js')).build(ctx);
  for (const s of ['war_night', 'war_dawn', 'steppe_summer']) { ctx.setState(s, false, true); sky.set(L.STATES[s].skyPreset); sky.bake(s); }
  { const [a, b, k] = L.STATES.steppe_summer.hemi; ctx.scene.add(new THREE.HemisphereLight(a, b, k)); }
  const chao = new THREE.Mesh(new THREE.PlaneGeometry(6000, 6000), new THREE.MeshStandardMaterial({ color: '#86b04a', roughness: 1 })); chao.rotation.x = -Math.PI / 2; chao.receiveShadow = true; chao.position.y = -.06; ctx.scene.add(chao);
  let luzAtual = null; const luz = s => () => { if (s === luzAtual) return; luzAtual = s; ctx.setState(s, false, true); sky.set(L.STATES[s].skyPreset); };
  const DIA = luz('steppe_summer'), NOITE = luz('war_night'), TARDE = luz('war_dawn');

  // ── lugares ──
  const RUA = 0, PRACA = 300, MED = 600, ESTR = 900, CAP = 1200, PAO = 1500, SECO = 1800;
  // rua
  K.piso(ctx, RUA, 4, 34, 26); for (let i = 0; i < 9; i++) { K.casa(ctx, RUA - 17 + i * 4.3, -6, 0, i); K.casa(ctx, RUA - 16 + i * 4.3, -11, 0, i + 13); } for (let i = 0; i < 5; i++) { K.casa(ctx, RUA - 14, -2 + i * 4, N, i + 3); K.casa(ctx, RUA + 14, -2 + i * 4, -N, i + 7); } K.catedral(ctx, RUA + 5, -34);
  for (let i = 0; i < 40; i++) K.casa(ctx, RUA - 42 + (i % 10) * 9 + 3 * h(i), -20 - Math.floor(i / 10) * 9, (h(i, 2) - .5) * .4, i + 30);
  // praça do palco
  K.piso(ctx, PRACA, 12, 34, 44, '#c6ad8a'); for (let i = 0; i < 8; i++) K.casa(ctx, PRACA - 15 + i * 4.3, -9, 0, i + 2); for (let i = 0; i < 6; i++) { K.casa(ctx, PRACA - 16, -5 + i * 4.3, N, i); K.casa(ctx, PRACA + 16, -5 + i * 4.3, -N, i + 5); } K.catedral(ctx, PRACA - 8, -32);
  const palco = K.palco(ctx); palco.group.position.set(PRACA, 0, -3);
  // praça dos médicos
  K.piso(ctx, MED, 4, 30, 24, '#a9a9b4'); for (let i = 0; i < 5; i++) K.casa(ctx, MED - 9 + i * 4.4, -6.5, 0, i + 1);
  // estrada e capela
  const terra = new THREE.Mesh(new THREE.PlaneGeometry(200, 3.4), new THREE.MeshStandardMaterial({ color: '#c99a5e', roughness: 1 })); terra.rotation.x = -N; terra.position.set(ESTR, .05, 0); terra.receiveShadow = true; ctx.scene.add(terra);
  for (let i = 0; i < 46; i++) K.arvore(ctx, ESTR - 45 + i * 2.1 + h(i) * 1.5, -4 - 9 * h(i, 3), .8 + .7 * h(i, 4));
  for (let i = 0; i < 8; i++) { const m = new THREE.Mesh(new THREE.SphereGeometry(14 + 10 * h(i), 32, 20), new THREE.MeshStandardMaterial({ color: '#6c9a5c', roughness: 1 })); m.position.set(ESTR - 90 + i * 28, -6, -60 - 20 * h(i, 2)); ctx.scene.add(m); }
  K.piso(ctx, CAP, 4, 18, 20, '#c9bda0'); K.capela(ctx, CAP, -8); K.santo(ctx, CAP, 0, -3.2); for (let i = 0; i < 24; i++) K.arvore(ctx, CAP - 24 + i * 2.1, -14 - 6 * h(i), 1.1 + h(i, 4)); for (const s of [-1, 1]) for (let i = 0; i < 3; i++) K.arvore(ctx, CAP + s * (6 + i), -5 + i * 3, .9);
  // mesa do pão e campo seco
  const mesa = new THREE.Mesh(new THREE.BoxGeometry(5, .2, 2.4), new THREE.MeshStandardMaterial({ color: '#7a4a28', roughness: .8 })); mesa.position.set(PAO, .9, 0); mesa.receiveShadow = true; ctx.scene.add(mesa); K.contorno(mesa, .02); for (let i = 0; i < 6; i++) K.casa(ctx, PAO - 11 + i * 4.3, -9, 0, i + 9);
  const pao = K.pao(ctx); pao.group.position.set(PAO, 1.56, 0);
  const seco = new THREE.Mesh(new THREE.PlaneGeometry(80, 80), new THREE.MeshStandardMaterial({ color: '#b08a58', roughness: 1 })); seco.rotation.x = -N; seco.position.set(SECO, .05, 0); seco.receiveShadow = true; ctx.scene.add(seco);
  { const palha = new THREE.InstancedMesh(new THREE.ConeGeometry(.035, .55, 4), new THREE.MeshStandardMaterial({ color: '#d8b060' }), 900), o = new THREE.Object3D(); palha.frustumCulled = false; for (let i = 0; i < 900; i++) { o.position.set(SECO - 18 + 36 * h(i, 1), .2, -18 + 22 * h(i, 2)); o.rotation.set((h(i, 3) - .5) * 1.4, 0, (h(i, 4) - .5) * 1.4); o.updateMatrix(); palha.setMatrixAt(i, o.matrix); } ctx.scene.add(palha); }
  for (let i = 0; i < 5; i++) K.casa(ctx, SECO - 12 + i * 6, -22, (h(i) - .5), i + 4);

  // ── elenco ──
  const todos = [], novo = def => { const p = R6.make(ctx, def); todos.push(p); return p; };
  const tro = novo(K.MULHER), mar = novo(K.MARIDO), med = novo(K.MEDICO), med2 = novo({ ...K.MEDICO, name: 'medico2', base: '#3a2a3a' }), gd = novo(K.GUARDA), gdv = novo(K.GUARDA_V);
  const pv = Array.from({ length: 18 }, (_, i) => novo(K.povo(i))), pvv = Array.from({ length: 6 }, (_, i) => novo(K.povo(i, { verm: true }))), mus = [0, 1, 2].map(i => novo(K.MUSICO(i))), pro = [0, 1, 2].map(i => novo(K.PRO(i)));
  const tamb = [K.tambor(ctx), K.tambor(ctx)], fl = K.flauta(ctx), fr = K.frasco(ctx), sap = [K.sapato(ctx), K.sapato(ctx)], car = K.carroca(ctx), pedido = cta(ctx);
  const longeR = K.multidao(ctx, 60, i => [RUA - 9 + (i % 12) * 1.6 + h(i) * .7, 0, -2.4 - Math.floor(i / 12) * .55 - h(i, 2) * .3]);
  const longeP = K.multidao(ctx, 340, i => { const col = i % 24, lin = Math.floor(i / 24); return [PRACA - 13 + col * 1.13 + h(i) * .7, 0, 5.2 + lin * 1.05 + h(i, 2) * .6]; });
  const props = [...tamb.map(o => o), fl, fr.group, ...sap, car.group, pedido.group, longeR.group, longeP.group, pao.group];
  for (const p of props) p.visible = false;

  const cara = (q, t, sd = 1, fala = 0) => ({ ...R6.expr({ ...R6.EX[q], blink: R6.blink(t, sd) }), ...(fala ? R6.talkE(t, 1, sd) : {}) });
  const des = (b, S, q, t, sd = 1, f = 0) => { if (b._t === t) { b.mesh.visible = b.prox.visible = true; return; } b._t = t; b.draw({ ...S, E: cara(q, t, sd, f) }, { t }); };
  const limpa = () => { for (const p of todos) p.mesh.visible = p.prox.visible = false; };
  const dan = (b, pos, t, i, o = {}) => des(b, K.danca(b, pos, o.yaw ?? N, t, i, o), o.q ?? ['scared', 'worry', 'tired', 'gulp', 'strain'][i % 5], t, i, o.f);
  const parado = (b, pos, yaw, t, i, q, gesto, o = {}) => { let S = R6.stand(b.G, pos, yaw, t, { seed: i + 1, ...o }); if (gesto) S = A.over(S, gesto); if (o.look) S.lookAt = o.look; des(b, S, q, t, i, o.f); };
  // o guarda: cada vez mais o pé bate
  const guarda = (b, pos, yaw, t, nivel, q = 'angry') => { let S = R6.stand(b.G, pos, yaw, t, { seed: 9 }); const F = new THREE.Vector3(Math.cos(yaw), 0, Math.sin(yaw)), Lv = new THREE.Vector3(0, 1, 0).cross(F), bt = Math.abs(Math.sin(t * 7));
    S.feet.R = { p: new THREE.Vector3(...pos).addScaledVector(Lv, -.14).addScaledVector(F, .12), pitch: -.45 * bt * nivel }; S.bob = .03 * bt * nivel; S.roll = .06 * Math.sin(t * 7) * nivel;
    des(b, A.over(S, A.hips({})), q, t, 9); };
  const mao = (b, k) => b.palm(k);
  const tocaTambor = (b, o, pos, yaw, t, i) => { const F = new THREE.Vector3(Math.cos(yaw), 0, Math.sin(yaw)), Lv = new THREE.Vector3(0, 1, 0).cross(F), P = new THREE.Vector3(...pos), c = P.clone().addScaledVector(F, .42).add(new THREE.Vector3(0, .82, 0)), bat = k => .14 * Math.abs(Math.sin(t * 9 + k * N));
    o.visible = true; o.position.copy(c); o.rotation.set(.35 * Math.sin(yaw), 0, -.35 * Math.cos(yaw));
    const S = R6.stand(b.G, pos, yaw, t, { seed: i }); S.bob = .04 * Math.abs(Math.sin(t * 9)); S.head = { tilt: .2 * Math.sin(t * 4.5), yaw: 0, pitch: 0 };
    des(b, A.over(S, { hands: { L: { grip: c.clone().addScaledVector(Lv, .14).add(new THREE.Vector3(0, .24 + bat(0), 0)), kind: 'fist' }, R: { grip: c.clone().addScaledVector(Lv, -.14).add(new THREE.Vector3(0, .24 + bat(1), 0)), kind: 'fist' } } }), 'grin', t, i); };
  const tocaFlauta = (b, pos, yaw, t, i) => { const F = new THREE.Vector3(Math.cos(yaw), 0, Math.sin(yaw)), P = new THREE.Vector3(...pos), boca = P.clone().add(new THREE.Vector3(0, 1.3, 0)).addScaledVector(F, .42);
    const S = R6.stand(b.G, pos, yaw, t, { seed: i }); S.bob = .05 * Math.abs(Math.sin(t * 6)); S.roll = .1 * Math.sin(t * 3);
    des(b, A.over(S, { hands: { L: { grip: boca.clone().add(new THREE.Vector3(0, -.05, 0)).addScaledVector(F, .02), kind: 'fist' }, R: { grip: boca.clone().add(new THREE.Vector3(0, -.24, 0)).addScaledVector(F, .1), kind: 'fist' } } }), 'puff', t, i);
    fl.visible = true; fl.position.copy(boca).addScaledVector(F, .09).add(new THREE.Vector3(0, -.14 + .03 * Math.sin(t * 6), 0)); fl.lookAt(fl.position.clone().addScaledVector(F, 1)); fl.rotateX(-.5); };

  // ── cena de abertura (e do loop): a rua inteira dançando ──
  const abre = (t, tc) => { limpa(); dan(tro, [0, 0, .7], tc, 1, { f: 2.6, q: 'scared', estilo: 0 });
    [[-1.25, -.5], [1.2, -.3], [-.5, -1.6], [.8, -1.5], [-2.3, -1.3], [2.2, -1.5], [-1.5, -2.2], [1.6, -2.4]].forEach(([x, z], i) => dan(pv[i], [x + .15 * Math.sin(tc + i), 0, z], tc, i + 2, { f: 2.3 }));
    longeR.group.visible = true; longeR.set(t); };
  const roda = (lista, cx, cz, t, raio, i0 = 0, o = {}) => lista.forEach((b, k) => { const n = lista.length, a = k / n * 6.283 + (o.vel ?? .35) * t; dan(b, [cx + Math.cos(a) * raio * (1 + .25 * (k % 3)), o.y ?? 0, cz + Math.sin(a) * raio * .6 * (1 + .25 * (k % 3))], t, k + i0, { yaw: N + .8 * Math.sin(a), ...o }); });
  const cm = (t0, t1, a, b) => [[t0, ...a], [t1, ...b]];
  const em = (X, a) => [a[0] + X, a[1], a[2], a[3] + X, a[4], a[5], a[6]];
  const P = [];
  const plano = (i0, i1, porque, X, a, b, foco, o) => P.push({ t0: typeof i0 === 'number' ? i0 : 0, porque, cam: null, _a: em(X, a), _b: em(X, b), _i1: i1, foco: [foco[0] + X, foco[1], foco[2]], sombra: [X + foco[0], foco[2], o.som ?? 12], tremor: o.tremor ?? .006, luz: o.luz ?? DIA, mostra: o.mostra ?? [], anda: o.anda });

  // 0 abertura
  plano(0, 0, '-', RUA, [1.6, 1.25, 5.6, 0, 1.15, 0, 52], [-.6, 1.7, 5.0, 0, 1.1, -.2, 54], [0, 1.2, .5], { tremor: .014, anda: abre });
  // 1 o marido implora
  plano(W(8), 0, 'o marido implora', RUA, [-1.9, 1.35, 4.4, -.25, 1.2, .3, 46], [-.9, 1.25, 3.7, -.2, 1.2, .4, 44], [0, 1.3, .5], { anda(t, tc) { limpa(); dan(tro, [.35, 0, .5], tc, 1, { f: 2.6, estilo: 1, yaw: N + .2 });
    const k = .5 + .5 * Math.sin(tc * 8); des(mar, A.over(R6.stand(mar.G, [-.8, 0, .95], .1, tc, { seed: 3, crouch: .72 }), { hands: { L: { a: [.85, .08, .15 + .2 * k], kind: 'open' }, R: { a: [.85, .08, .05 + .2 * k], kind: 'open' } } }), 'worry', tc, 3);
    dan(pv[0], [-2.4, 0, -1.8], tc, 2); dan(pv[1], [1.9, 0, -1.6], tc, 3); longeR.group.visible = true; longeR.set(t); } });
  // 2 ela grita
  plano(W(14), 0, 'close: ela grita', RUA, [.25, 1.5, 3.2, 0, 1.38, .7, 40], [-.15, 1.45, 2.5, 0, 1.4, .7, 40], [0, 1.45, .7], { tremor: .016, anda(t, tc) { limpa(); dan(tro, [0, 0, .7], tc, 1, { f: 3, estilo: 0, gira: .15, q: 'yell', f2: 0, ...{} }); tro._t = null; des(tro, K.danca(tro, [0, 0, .7], N, tc, 1, { f: 3, estilo: 2, gira: .15 }), 'scared', tc, 1, 1); dan(pv[2], [-1.6, 0, -1.4], tc, 4); dan(pv[3], [1.5, 0, -1.7], tc, 5); longeR.group.visible = true; longeR.set(t); } });
  // 3 a cidade do alto
  plano(W(18), 0, 'a cidade: Estrasburgo', RUA, [-16, 26, 22, 3, 8, -24, 50], [-6, 13, 17, 2, 6, -18, 50], [1, 3, -12], { som: 40, tremor: .002, anda(t, tc) { limpa(); } });
  // 4 ela sai na rua e começa a dançar
  plano(W(20), 0, 'ela sai na rua', RUA, [3.6, 1.6, 4.6, -.4, 1.1, -.8, 50], [1.8, 1.45, 4.0, .1, 1.15, -.2, 50], [0, 1.1, -.2], { anda(t, tc) { limpa(); const k = ss(seg(tc, W(20), T(26))), comeca = ss(seg(tc, T(26) - .1, T(27) + .1)), z = lerp(-4.2, .3, k);
    if (comeca < .05) { des(tro, R6.stand(tro.G, [-.2, 0, z], N, tc, { seed: 1 }), 'calm', tc, 1); if (k < .97) { tro._t = null; des(tro, A.run(tro.G, s => [-.2, 0, -4.2 + s], 4.5 * k, { lean: .05, amp: .45, stride: 1.2 }), 'calm', tc, 1); } } else dan(tro, [-.2, 0, z], tc, 1, { e: comeca, q: 'surprise', estilo: 0 });
    guarda(gd, [1.7, 0, -1.2], N + .5, tc, 0); parado(pv[0], [-2.1, 0, -1.6], .6, tc, 2, 'surprise', A.hips({})); } });
  // 5 sem música: os pés
  plano(W(29), 0, 'close nos pés', RUA, [1.9, .5, 3.0, 0, .62, .4, 42], [-.6, .42, 2.7, 0, .62, .4, 42], [0, .6, .4], { tremor: .01, anda(t, tc) { limpa(); dan(tro, [0, 0, .4], tc, 1, { f: 3, estilo: 1, q: 'effort' }); dan(pv[4], [-1.8, 0, -1.9], tc, 6, { e: 0 }); } });
  // 6 cai de cansaço
  plano(W(32), 0, 'ela dança até cair', RUA, [-2.8, 2.0, 4.2, 0, .9, .3, 50], [-1.8, 1.5, 3.6, 0, .75, .3, 50], [0, .8, .3], { anda(t, tc) { limpa(); const c = ss(seg(tc, T(35) - .1, T(37) + .2));
    if (c < .02) dan(tro, [0, 0, .3], tc, 1, { f: 3.2, estilo: 2, q: 'tired' }); else { const S = R6.stand(tro.G, [0, 0, .3], N - .3, tc, { seed: 1, crouch: lerp(.97, .3, c) }); des(tro, { ...S, lean: .9 * c, roll: .5 * c, hands: { L: { a: [.5, .4, -.9], kind: 'open' }, R: { a: [.5, .4, -.9], kind: 'open' } } }, 'tired', tc, 1); }
    parado(mar, [-1.4, 0, -.5], .7, tc, 3, 'scared', c > .3 ? { hands: { L: { a: [.8, .2, .3], kind: 'open' }, R: { a: [.8, .2, .3], kind: 'open' } } } : A.hips({})); parado(pv[0], [1.5, 0, -1.2], 2.3, tc, 2, 'worry'); guarda(gd, [2.3, 0, -2.2], N + .5, tc, .1); } });
  // 7 descansa e volta
  plano(W(38), 0, 'descansa e volta', RUA, [1.4, .9, 3.4, 0, .85, .3, 46], [.4, 1.35, 3.7, 0, 1.05, .3, 48], [0, 1, .3], { tremor: .008, anda(t, tc) { limpa(); const c = ss(seg(tc, T(40) - .15, T(40) + .25));
    if (c < .5) des(tro, A.over(R6.stand(tro.G, [0, 0, .3], N, tc, { seed: 1, crouch: lerp(.45, .97, c * 2) }), { hands: { R: { head: [.7, .5, .3], kind: 'open' } } }), 'tired', tc, 1); else dan(tro, [0, 0, .3], tc, 1, { f: 3, estilo: 0, q: 'scared' });
    parado(mar, [-1.3, 0, -.6], .8, tc, 3, c > .5 ? 'scared' : 'smile', c > .5 ? { hands: { L: { head: [.1, 1, .2], kind: 'open' }, R: { head: [.1, 1, .2], kind: 'open' } } } : null); } });
  // 8 uma semana: mais de trinta
  plano(W(43), 0, 'uma semana: trinta', RUA, [-7, 3.0, 8.5, -1, 1.0, -.6, 52], [4, 6.5, 10, 0, .6, -1, 54], [0, 1, 0], { som: 18, anda(t, tc) { limpa(); const n = Math.round(lerp(4, 18, ss(seg(tc, W(43), T(50) + .2))));
    pv.slice(0, n).forEach((b, i) => dan(b, [-4.4 + (i % 6) * 1.7 + (h(i) - .5), 0, -2.0 + Math.floor(i / 6) * 1.7 + (h(i, 2) - .5)], tc, i + 2)); dan(tro, [.2, 0, 1.0], tc, 1, { f: 2.8 }); longeR.group.visible = true; longeR.set(t, Math.round(n * 1.6)); guarda(gd, [-5.6, 0, 1.2], N + .3, tc, .25, 'surprise'); } });
  // 9 os médicos
  plano(W(51), 0, 'novo lugar: os médicos', MED, [3.2, 2.0, 5.2, 0, 1.3, 0, 50], [1.2, 1.7, 4.4, 0, 1.3, 0, 48], [0, 1.3, 0], { anda(t, tc) { limpa(); parado(med, [MED - .45, 0, 0], N - .1, tc, 4, 'think', { hands: { R: { head: [.8, .15, -.75], kind: 'fist' } } }); parado(med2, [MED + .75, 0, -.4], N + .4, tc, 6, 'think', A.hips({})); dan(pv[5], [MED - 1.9, 0, .4], tc, 7, { yaw: .5 }); dan(pv[6], [MED + 2.0, 0, -.9], tc, 8, { yaw: 2.4 }); } });
  // 10 sangue quente
  plano(W(56), 0, 'close: sangue quente', MED, [.55, 1.5, 3.2, 0, 1.45, 0, 42], [-.35, 1.55, 2.7, -.05, 1.45, 0, 42], [0, 1.45, .2], { tremor: .008, anda(t, tc) { limpa(); const c = new THREE.Vector3(MED + .38, 1.22 + .03 * Math.sin(tc * 7), .5);
    fr.group.visible = true; fr.group.position.copy(c); fr.set(t); des(med, A.over(R6.stand(med.G, [MED - .28 - MED, 0, 0].map((v, i) => i ? v : MED - .28), N - .15, tc, { seed: 4 }), { hands: { L: { grip: c.clone().add(new THREE.Vector3(-.05, -.34, 0)), kind: 'open' }, R: { head: [.4, .9, .9], kind: 'point' } } }), 'yell', tc, 4, tc < T(59) ? 1 : 0); if (tc >= T(59)) { med._t = null; des(med, A.over(R6.stand(med.G, [MED - .28, 0, 0], N - .15, tc, { seed: 4 }), { hands: { L: { grip: c.clone().add(new THREE.Vector3(-.05, -.34, 0)), kind: 'open' }, R: { head: [.4, .9, .9 + .2 * Math.sin(tc * 10)], kind: 'point' } } }), 'grin', tc, 4, 1); }
    dan(pv[7], [MED + 1.4, 0, -1.6], tc, 9); } });
  // 11 a cura é dançar mais
  plano(W(62), 0, 'os doentes obedecem', MED, [-2.6, 1.2, 4.2, 0, 1.15, 0, 52], [-3.4, 2.4, 5.0, 0, 1.0, 0, 52], [0, 1.2, 0], { tremor: .014, anda(t, tc) { limpa(); parado(med, [MED, 0, -.6], N - .5, tc, 4, 'grin', A.armsUp(1)); roda(pv.slice(0, 7), MED, .1, tc, 1.9, 2, { f: 2.8, vel: 1.2 }); } });
  // 12 a cidade monta o palco
  plano(W(64), 0, 'novo lugar: o palco sendo montado', PRACA, [-8, 3.6, 8, 0, 1.3, -3, 52], [-4.5, 2.2, 6.4, .3, 1.3, -3, 52], [0, 1.2, -2], { som: 16, tremor: .008, anda(t, tc) { limpa(); palco.set(seg(t, W(64), T(70) + .2)); guarda(gd, [PRACA - 3.4, 0, .9], N - .2, tc, .35, 'deadpan'); parado(med, [PRACA + 2.6, 0, 1.0], N + .4, tc, 4, 'proud', A.point([PRACA, 2, -3])); parado(pv[0], [PRACA + .3, 0, 1.6], -N + .5, tc, 2, 'effort', A.armsUp(.7)); parado(pv[2], [PRACA - 1.4, 0, 1.2], -N - .4, tc, 4, 'effort', A.armsUp(.6)); } });
  // 13 tambores e flautas
  plano(W(71), 0, 'close: tambores e flautas', PRACA, [2.6, 1.9, 2.4, -.2, 1.85, -2.7, 46], [-2.2, 1.8, 2.0, -.2, 1.85, -2.7, 46], [0, 2, -2.6], { tremor: .014, anda(t, tc) { limpa(); palco.set(1); tocaTambor(mus[0], tamb[0], [PRACA - .95, .8, -2.6], N - .1, tc, 2); tocaFlauta(mus[1], [PRACA + .25, .8, -2.9], N, tc, 3); tocaTambor(mus[2], tamb[1], [PRACA + 1.35, .8, -2.5], N + .25, tc, 4); roda(pv.slice(0, 6), PRACA, 1.6, tc, 2.6, 2); } });
  // 14 dançarinos profissionais
  plano(W(75), 0, 'dançarinos profissionais', PRACA, [3.8, 1.3, 3.8, 0, 1.75, -2.4, 52], [1.0, 2.2, 3.4, 0, 1.75, -2.4, 52], [0, 2, -2.4], { tremor: .012, anda(t, tc) { limpa(); palco.set(1); pro.forEach((b, i) => dan(b, [PRACA - 1.5 + i * 1.5, .8, -2.2 - (i % 2) * .5], tc, 20 + i, { f: 3, estilo: i, q: 'grin', gira: 1.6 })); tocaTambor(mus[0], tamb[0], [PRACA - 2.9, .8, -3.2], N - .3, tc, 2); tocaFlauta(mus[1], [PRACA + 2.9, .8, -3.2], N + .3, tc, 3); guarda(gd, [PRACA + 3.0 - PRACA, 0, .2].map((v, i) => i ? v : PRACA + 2.4), N + .2, tc, .55, 'worry'); } });
  const festa = (t, tc, n, noite) => { limpa(); palco.set(1); pro.forEach((b, i) => dan(b, [PRACA - 1.6 + i * 1.6, .8, -2.6], tc, 20 + i, { f: 3, estilo: i, q: noite ? 'tired' : 'grin' })); tocaTambor(mus[0], tamb[0], [PRACA - 3.1, .8, -3.4], N - .2, tc, 2);
    pv.slice(0, 15).forEach((b, i) => dan(b, [PRACA - 3.6 + (i % 5) * 1.8 + (h(i) - .5), 0, -.2 + Math.floor(i / 5) * 1.5], tc, i + 2, { q: noite ? 'tired' : undefined })); longeP.group.visible = true; longeP.set(t, n); };
  // 15 dá tudo errado
  plano(W(77), 0, 'dá tudo errado', PRACA, [-1.5, 2.4, 6.0, 0, 1.1, -.6, 56], [1.5, 4.4, 7.6, 0, .9, -.4, 58], [0, 1.2, 0], { tremor: .02, anda(t, tc) { festa(t, tc, Math.round(lerp(10, 90, seg(tc, W(77), T(83))))); } });
  // 16 mais gente
  plano(W(83), 0, 'mais gente', PRACA, [7, 7, 13, 0, .6, 2, 52], [3, 10, 17, 0, .4, 3, 52], [0, 1, 4], { som: 22, anda(t, tc) { festa(t, tc, Math.round(lerp(90, 190, seg(tc, W(83), T(86))))); } });
  // 17 noite
  plano(W(86), 0, 'dia e noite', PRACA, [-4.5, 2.4, 6.5, 0, 1.3, -1.5, 54], [-2.5, 1.8, 5.8, 0, 1.25, -1.5, 54], [0, 1.2, 0], { luz: NOITE, tremor: .012, anda(t, tc) { festa(t, tc, 190, true); } });
  // 18 quatrocentas
  plano(W(89), 0, 'quatrocentas pessoas', PRACA, [-6, 12, 20, 0, 0, 4, 52], [5, 20, 30, 0, 0, 5, 52], [0, 1, 8], { som: 34, tremor: .004, anda(t, tc) { festa(t, tc, Math.round(lerp(200, 340, seg(tc, W(89), T(92))))); } });
  // 19 dançam até morrer
  plano(W(93), 0, 'exaustos caem', PRACA, [2.8, 1.2, 6.4, 0, .9, 1, 50], [.8, 2.3, 6.0, 0, .6, 1, 50], [0, .9, 1], { luz: TARDE, anda(t, tc) { limpa(); [[-1.3, 1.6, 0], [.3, .9, 1], [1.6, 2.0, 2], [-.3, 2.7, 3]].forEach(([x, z, k]) => { const b = pv[k], t0 = T(97) + k * .28, c = ss(seg(tc, t0, t0 + .4)); if (c < .02) dan(b, [PRACA + x, 0, z], tc, k + 2, { q: 'tired' }); else { const S = R6.stand(b.G, [PRACA + x, 0, z], N, tc, { seed: k, crouch: lerp(.97, .25, c) }); des(b, { ...S, lean: (k % 2 ? -.7 : .9) * c, roll: (k % 2 ? .9 : -.9) * c, hands: { L: { a: [.3, .8, -.5], kind: 'open' }, R: { a: [.3, .8, -.5], kind: 'open' } } }, 'tired', tc, k); } });
    pv.slice(5, 11).forEach((b, i) => dan(b, [PRACA - 3 + i * 1.2, 0, -1.2], tc, i + 7, { q: 'tired', e: .7 })); } });
  // 20 proíbe a música
  plano(W(101), 0, 'a cidade proíbe a música', PRACA, [1.8, 1.7, 5.4, -.1, 1.25, .6, 48], [.6, 1.5, 4.2, -.1, 1.25, .6, 46], [0, 1.25, .8], { tremor: .014, anda(t, tc) { limpa(); palco.set(1); const k = ss(seg(tc, T(104) - .1, T(104) + .15));
    const c = new THREE.Vector3(PRACA + lerp(-.55, .25, k), 1.0 + .5 * Math.sin(Math.PI * k), 1.0); tamb[0].visible = true; tamb[0].position.copy(c); tamb[0].rotation.set(.2, 0, .5 * Math.sin(tc * 9) * (1 - k));
    des(gd, A.over(R6.stand(gd.G, [PRACA + .72, 0, .7], N + .5, tc, { seed: 9 }), { hands: { L: { grip: c.clone().add(new THREE.Vector3(.27, 0, .05)), kind: 'fist' }, R: k > .7 ? { head: [.7, .5, .7 + .15 * Math.sin(tc * 12)], kind: 'point' } : { grip: c.clone().add(new THREE.Vector3(.1, .2, .1)), kind: 'fist' } } }), 'yell', tc, 9, 1);
    parado(mus[0], [PRACA - .95, 0, .6], N - .6, tc, 2, 'scared', { hands: { L: { a: [.7, .1, -.2 + .4 * (1 - k)], kind: 'open' }, R: { a: [.7, .1, -.2 + .4 * (1 - k)], kind: 'open' } } }); parado(mus[1], [PRACA - 2.0, 0, -.2], N - .5, tc, 3, 'gulp'); dan(pv[1], [PRACA + 2.1, 0, -.9], tc, 3); dan(pv[8], [PRACA - .2, 0, -1.3], tc, 10); longeP.group.visible = true; longeP.set(t, 200); } });
  // 21 a carroça
  const levaX = tc => ESTR - 7 + 3.1 * (tc - W(107));
  const naCarroca = (tc) => { const x = levaX(tc); car.group.visible = true; car.group.position.x = x; car.group.position.z = 0; car.set(tc); [[-.8, .15, 0], [0, -.15, 1], [.7, .1, 2]].forEach(([dx, z, k]) => dan(pv[k], [x + dx, .84 + car.group.position.y, z], tc, k + 2, { yaw: N - .3 + .3 * k, f: 2.6, e: .75 })); guarda(gd, [x + 1.55, .95, .35], .25, tc, .75, 'worry'); };
  P.push({ t0: W(107), porque: 'novo lugar: a estrada', cam: null, _a: [ESTR - 3, 2.0, 6.8, ESTR - 6, 1.35, 0, 52], _b: [ESTR - 4.5, 1.6, 6.0, ESTR - 6, 1.35, 0, 52], segue: t => 3.1 * (t - W(107)), foco: t => [levaX(t), 1.6, 0], sombra: t => [levaX(t), 0, 12], tremor: .016, luz: DIA, mostra: [], anda(t, tc) { limpa(); naCarroca(tc); } });
  // 22 a capela
  plano(W(114), 0, 'chegada: capela de São Vito', CAP, [5, 1.3, 12, 0, 5.2, -6, 56], [1.6, 2.2, 8, 0, 3.4, -5, 54], [0, 2, -3], { som: 20, luz: TARDE, tremor: .003, anda(t, tc) { limpa(); roda(pv.slice(0, 5), CAP, .6, tc, 2.2, 2, { f: 2.3 }); guarda(gd, [CAP - 2.3, 0, 1.6], N + .2, tc, .85, 'surprise'); } });
  // 23 sapatos vermelhos
  plano(W(119), 0, 'close: sapatos vermelhos benzidos', CAP, [.8, 1.75, 3.1, 0, 1.0, .1, 40], [-.5, 1.55, 2.7, 0, 1.0, .15, 40], [0, 1.1, .1], { luz: TARDE, anda(t, tc) { limpa(); const k = ss(seg(tc, T(119), T(121) + .2));
    sap.forEach((s, i) => { const sg = i ? 1 : -1; s.visible = true; s.scale.setScalar(1.05); s.position.set(CAP + sg * .1, lerp(1.9, 1.0, k) + sg * .3 + .04 * Math.sin(tc * 4 + i), .25 - sg * .2); s.rotation.set(.1, sg * .12 + 1.3 + (1 - k) * sg * 2.5, .08 * sg); });
    parado(med2, [CAP - .95, 0, -1.0], N - .5, tc, 6, 'proud', { hands: { R: { grip: new THREE.Vector3(CAP - .45, 1.55 + .15 * Math.sin(tc * 8), .1), kind: 'open' } } }); parado(pv[1], [CAP + .95, 0, -1.1], N + .5, tc, 3, 'surprise', { hands: { L: { a: [.6, .1, -.2], kind: 'open' }, R: { a: [.6, .1, -.2], kind: 'open' } } }); } });
  // 24 a dança para
  plano(W(125), 0, 'a dança, enfim, para', CAP, [-3.2, 1.2, 5.0, 0, 1.15, .4, 50], [-1.6, 1.8, 5.6, 0, 1.05, .4, 50], [0, 1.2, .5], { luz: TARDE, anda(t, tc) { limpa(); const e = 1 - ss(seg(tc, T(127), T(129) + .15));
    [[-1.3, .7], [0, .2], [1.3, .8], [-.6, -1], [.8, -1.1]].forEach(([x, z], i) => { if (e > .05) dan(pvv[i], [CAP + x, 0, z], tc, i + 2, { e, q: 'worry' }); else parado(pvv[i], [CAP + x, 0, z], N, tc, i, 'smile', i % 2 ? { hands: { R: { head: [.7, .5, .3], kind: 'open' } } } : null, { crouch: .93 }); }); guarda(gdv, [CAP + 2.5, 0, -.2], N + .4, tc, 1, 'worry'); } });
  // 25 o fungo no pão
  plano(W(130), 0, 'teoria: fungo no pão', PAO, [1.6, 2.6, 4.9, 0, 1.55, 0, 42], [-.5, 2.2, 4.2, 0, 1.55, 0, 42], [0, 1.6, .4], { tremor: .004, anda(t, tc) { limpa(); pao.group.visible = true; pao.set(ss(seg(t, T(132) - .1, T(133) + .35)), t); parado(pv[9], [PAO - 1.5, 0, -1.55], N - .35, tc, 9, 'surprise', A.hips({}), { look: [PAO, 1.6, 0] }); parado(med, [PAO + 1.55, 0, -1.55], N + .35, tc, 4, 'think', { hands: { R: { head: [.8, .15, -.75], kind: 'fist' } } }, { look: [PAO, 1.6, 0] }); } });
  // 26 fome
  plano(W(136), 0, 'teoria: fome e desespero', SECO, [-4.5, 1.3, 4.6, 0, 1.1, -.5, 52], [-1.8, 2.3, 5.8, .2, .9, -1, 52], [0, 1.1, 0], { luz: TARDE, anda(t, tc) { limpa(); [[-1.2, .4], [.2, -.2], [1.4, .5], [-.4, -1.8], [1.0, -2.2]].forEach(([x, z], i) => { const S = R6.stand(pv[i + 10].G, [SECO + x, 0, z], N + .2 * (i - 2), tc, { seed: i, crouch: .82 }); des(pv[i + 10], { ...S, lean: .25, head: { pitch: -.25, tilt: .12 * Math.sin(tc * 2 + i), yaw: 0 }, hands: { L: i % 2 ? { chest: [.2, .05, -.45], kind: 'open' } : { a: [.5, .05, -.55], kind: 'open' }, R: { chest: [.2, -.05, -.45], kind: 'open' } } }, i % 2 ? 'tired' : 'worry', tc, i); }); } });
  // 27 pedido: o guarda de sapatos vermelhos
  plano(W(144), 0, 'curtir, comentar, seguir', CAP, [-1.2, 1.3, 5.8, 0, 1.55, .4, 50], [.9, 1.2, 5.0, 0, 1.55, .4, 50], [0, 1.4, .8], { luz: DIA, anda(t, tc, C) { limpa(); dan(gdv, [CAP, 0, .9], tc, 9, { f: 2.4, estilo: 1, q: 'grin', gira: .3, f2: 0 }); gdv._t = null; des(gdv, K.danca(gdv, [CAP, 0, .9], N, tc, 9, { f: 2.4, estilo: 1, gira: .3 }), 'grin', tc, 9, 1); dan(pvv[0], [CAP - 1.6, 0, -.6], tc, 2, { q: 'laugh' }); dan(pvv[1], [CAP + 1.6, 0, -.7], tc, 3, { q: 'laugh' }); pedido.group.visible = true; pedido.set(C, tc, [T(144), T(145), T(147)], { alto: .52 }); } });
  // 28 volta à primeira imagem (loop)
  plano(W(153), 0, 'volta à primeira imagem (loop)', RUA, [4.2, 2.1, 7.6, 0, 1.1, 0, 52], [1.6, 1.25, 5.6, 0, 1.15, 0, 52], [0, 1.2, .5], { tremor: .014, anda(t, tc) { abre(t - L.DUR, tc - L.DUR); } });

  P.forEach((p, i) => { const t1 = P[i + 1]?.t0 ?? L.DUR; p.cam = [[p.t0, ...p._a], [t1, ...p._b]]; if (p.segue) { p.cam = [[p.t0, ...p._a], [t1, ...p._b]]; } });
  // props e multidões começam escondidos em cada plano; cada anda() mostra o que usa
  P.forEach(p => { const f = p.anda; p.anda = (t, tc, C) => { for (const o of props) o.visible = false; f(t, tc, C); }; });
  return filme(ctx, P, { dur: L.DUR });
}
