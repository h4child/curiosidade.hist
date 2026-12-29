// pecas/urso.js: urso pardo em pé, estilo desenho: pelo em tufos, focinho, orelhas, olhos com pálpebra, boca que fala, braços e pernas com dobra. Medidas em metros (adulto = 2,1 m), função pura do estado.
//   urso(ctx) → { group, draw(S), P(parte) }
//   S = { pos, yaw (0 = +X), s = 1 (escala; filhote .5), cria = 0..1 (cabeça e olhos maiores), lean, roll, giro, bob, senta = 0..1,
//         passo = null | fase (1 volta = 2 passos), amp = 1 (tamanho do passo),
//         mao: { L, R } = [frente, altura, para fora] a partir do ombro, em metros · { mundo: Vector3 } = ponto no mundo,
//         cab: { yaw, pitch, tilt }, boca 0..1, palpebra 0..1, olho: [lado, alto], bravo 0..1, orelha 0..1 (em pé),
//         chapeu: null | 'casquete' | 'capacete', divisa: 0 | 1 (divisa de cabo no braço), molhado 0..1 }
//   P('maoL' | 'maoR' | 'boca' | 'cabeca' | 'peito') → ponto no mundo depois do draw
import * as THREE from 'three';
import * as M from '../kit/mat.js';
const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z), OUT = '#1d1722', TAU = Math.PI * 2, clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x)), lerp = (a, b, u) => a + (b - a) * u, UP = V(0, 1, 0);
const h = (i, k = 0) => { const s = Math.sin(i * 127.1 + k * 311.7) * 43758.5453; return s - Math.floor(s); };
const mix = (a, b, u) => '#' + new THREE.Color(a).lerp(new THREE.Color(b), clamp(u)).getHexString();
const pinta = (g, fn) => { g = g.index ? g.toNonIndexed() : g; const p = g.attributes.position, c = new Float32Array(p.count * 3), q = new THREE.Color(); for (let i = 0; i < p.count; i++) { q.set(fn(p.getX(i), p.getY(i), p.getZ(i))); c.set([q.r, q.g, q.b], i * 3); } g.setAttribute('color', new THREE.BufferAttribute(c, 3)); g.deleteAttribute('uv'); return g; };
const ESC = '#54301a', MED = '#85502a', CLA = '#b87a42', FOC = '#e3b678';
// tufos sobre um elipsoide: n pontos, raio r, pelo cai para baixo
function tufos(n, c, r, L, cor, o = {}) { const out = []; for (let i = 0; i < n; i++) { const a = Math.acos(1 - 2 * (i + .5) / n), b = i * 2.39996, nn = V(Math.sin(a) * Math.cos(b), Math.cos(a), Math.sin(a) * Math.sin(b)); if (o.pula && o.pula(nn)) continue;
  const p = V(c[0] + nn.x * r[0] * .93, c[1] + nn.y * r[1] * .93, c[2] + nn.z * r[2] * .93), d = V(-.12 + .3 * (h(i, 5) - .5), -1, .3 * (h(i, 6) - .5)).addScaledVector(nn, .55 + .25 * h(i, 7)).normalize(), l = L * (.75 + .5 * h(i, 1));
  const g = new THREE.ConeGeometry(L * .34, l, 5, 1).scale(1, 1, .55).translate(0, l * .32, 0).applyQuaternion(new THREE.Quaternion().setFromUnitVectors(UP, d)).translate(p.x, p.y, p.z), k = h(i, 2); out.push(pinta(g, (x, y, z) => mix(mix(cor[0], cor[1], k), mix(cor[1], cor[2], k), V(x, y, z).sub(p).dot(d) / l))); } return out; }
const elip = (c, r, fn, n = 32) => pinta(new THREE.SphereGeometry(1, n, Math.round(n * .65)).scale(...r).translate(...c), fn);
const membro = (L, r0, r1, n, cor) => { const pts = []; for (let i = 0; i <= 12; i++) { const u = i / 12; pts.push([lerp(r0, r1, u) * (1 + .08 * Math.sin(u * Math.PI)), -L * u]); } const g = [pinta(M.G.lathe([[0, r0 * .8], [r0 * .72, r0 * .55], ...pts, [r1 * .7, -L - r1 * .6], [0, -L - r1 * .8]].reverse(), 20), (x, y) => mix(cor[1], cor[0], -y / L))];
  for (let i = 0; i < n; i++) { const a = i * 2.39996, u = (i + .5) / n, r = lerp(r0, r1, u) * .95, l = .1 * (.8 + .5 * h(i, 8)), d = V(Math.cos(a) * .45, -1, Math.sin(a) * .45).normalize(), p = V(Math.cos(a) * r, -L * u + .03, Math.sin(a) * r); g.push(pinta(new THREE.ConeGeometry(.034, l, 5).scale(1, 1, .6).translate(0, l * .3, 0).applyQuaternion(new THREE.Quaternion().setFromUnitVectors(UP, d)).translate(p.x, p.y, p.z), () => mix(cor[1], cor[2], h(i, 9)))); } return M.G.merge(g); };

export function urso(ctx) {
  const root = new THREE.Group(), corpo = new THREE.Group(), cab = new THREE.Group(); ctx.scene.add(root); root.add(corpo); corpo.add(cab);
  const pelo = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .85, envMapIntensity: .6 }), ink = new THREE.MeshBasicMaterial({ color: OUT, side: THREE.BackSide });
  const inkK = k => { const m = ink.clone(); m.onBeforeCompile = s => { s.vertexShader = s.vertexShader.replace('#include <begin_vertex>', `vec3 transformed = position + normalize(normal) * ${k.toFixed(4)};`); }; m.customProgramCacheKey = () => 'urso' + k; return m; }, i1 = inkK(.02), i2 = inkK(.012);
  const add = (p, geo, mat, k = i1, casca) => { const m = M.G.mesh(geo, mat); p.add(m); if (k) m.add(new THREE.Mesh(casca || geo, k)); return m; };
  const cor = [ESC, MED, CLA], preto = new THREE.MeshPhysicalMaterial({ color: '#0f0b0c', roughness: .18, clearcoat: 1 }), branco = new THREE.MeshPhysicalMaterial({ color: '#fffdf4', roughness: .2, clearcoat: 1, envMapIntensity: .8 });
  // tronco: barriga larga, peito com mancha clara
  const forma = (x, y) => mix(ESC, MED, .5 + y * .4), Cb = [.0, .46, 0], Rb = [.43, .62, .47];
  add(corpo, M.G.merge([elip(Cb, Rb, forma), ...tufos(300, Cb, Rb, .17, cor, { pula: n => n.x > .72 && n.y < .55 && n.y > -.6 }), ...tufos(70, [.05, .98, 0], [.3, .2, .36], .14, cor)]), pelo, i1, elip([-.0, .44, 0], [.465, .67, .505], forma));
  add(corpo, M.G.merge([elip([.12, .4, 0], [.345, .47, .35], () => '#c98f55'), elip([.12, .4, 0], [.3455, .4701, .3], () => '#dba76a'), ...tufos(60, [.12, .4, 0], [.34, .47, .35], .1, ['#c98f55', '#dba76a', '#edc488'], { pula: n => n.x < .3 })]), pelo, null);
  add(corpo, elip([-.44, .12, 0], [.1, .1, .1], () => MED, 14), pelo, i2);
  // cabeça
  const C0 = [0, .2, 0], RC = [.33, .315, .36], pulaRosto = n => n.x > .45; cab.position.set(.08, 1.08, 0);
  add(cab, M.G.merge([elip(C0, RC, (x, y) => mix(MED, '#9a6034', .5 + (y - .2))), ...tufos(130, C0, RC, .11, [MED, '#9a6034', CLA], { pula: pulaRosto }), ...[-1, 1].flatMap(s => tufos(26, [.02, .1, s * .27], [.13, .16, .11], .12, [MED, '#a5693a', CLA], { pula: n => n.x > .6 }))]), pelo, i1, elip([0, .19, 0], [.345, .345, .39], () => OUT));
  const orelhas = [-1, 1].map(s => { const g = new THREE.Group(); cab.add(g); g.position.set(-.02, .43, s * .25); add(g, elip([0, .06, 0], [.06, .115, .12], () => MED, 20), pelo, i1); add(g, elip([.035, .06, 0], [.045, .075, .08], () => '#dba76a', 16), pelo, null); return g; });
  add(cab, M.G.merge([elip([.30, .11, 0], [.2, .13, .175], () => FOC), elip([.24, .2, 0], [.16, .1, .12], () => FOC, 20)]), pelo, i1);
  const nariz = add(cab, new THREE.SphereGeometry(1, 24, 16).scale(.06, .058, .09).translate(.475, .185, 0), preto, i2);
  add(cab, new THREE.SphereGeometry(.014, 10, 8).translate(.525, .215, .028), new THREE.MeshBasicMaterial({ color: '#ffffff' }), null);
  const mand = new THREE.Group(); cab.add(mand); mand.position.set(.16, .06, 0);
  add(mand, elip([.12, -.02, 0], [.19, .06, .135], () => FOC, 24), pelo, i2); add(mand, elip([.135, .012, 0], [.16, .045, .11], () => '#7a1f24', 20), pelo, null); add(mand, elip([.16, .035, 0], [.12, .028, .07], () => '#e8707a', 18), pelo, null);
  for (const s of [-1, 1]) add(mand, new THREE.ConeGeometry(.016, .05, 8).translate(.25, .065, s * .07), branco, null);
  const olhos = [-1, 1].map(s => { const g = new THREE.Group(); cab.add(g); g.position.set(.245, .305, s * .125); add(g, new THREE.SphereGeometry(.083, 24, 18), branco, i2); const p = add(g, new THREE.SphereGeometry(.043, 18, 14).scale(.6, 1, 1), preto, null), b = add(g, new THREE.SphereGeometry(.013, 8, 8), new THREE.MeshBasicMaterial({ color: '#ffffff' }), null), l = add(g, pinta(new THREE.SphereGeometry(.0885, 24, 10, 0, TAU, 0, Math.PI / 2), () => MED), pelo, null), sb = add(g, M.G.rbox(.035, .032, .15, .014), M.matte('#3a2010'), null); return { g, p, b, l, sb, s }; });
  // braços e pernas
  const LB = .34, LP = .27, braco = membro(LB, .155, .12, 34, cor), ante = membro(LB, .125, .11, 34, cor), coxa = membro(LP, .2, .17, 24, cor), perna = membro(LP, .17, .14, 20, cor);
  const garra = (n, r, x, e) => Array.from({ length: n }, (_, i) => { const u = (i / (n - 1) - .5) * 2; return pinta(new THREE.ConeGeometry(.018, .09, 7).rotateZ(-Math.PI / 2 - .35).translate(x, -.02, u * r), () => '#2a1c16'); });
  const pata = () => M.G.merge([elip([.03, -.02, 0], [.14, .115, .13], () => ESC, 22), elip([.05, -.06, 0], [.09, .085, .085], () => '#c98f55', 16)]), gm = M.G.merge(garra(4, .085, .16).map(g => g.applyQuaternion(new THREE.Quaternion().setFromAxisAngle(V(0, 0, 1), -.9)))), gp = M.G.merge(garra(5, .1, .29));
  const pe = () => M.G.merge([elip([.07, .075, 0], [.215, .085, .135], () => ESC, 24)]);
  const pecas = {}; for (const k of ['L', 'R']) pecas[k] = { b: add(corpo, braco, pelo, i1), a: add(corpo, ante, pelo, i1), m: add(corpo, pata(), pelo, i1), c: add(root, coxa, pelo, i1), p: add(root, perna, pelo, i1), f: add(root, pe(), pelo, i1) }; for (const k of ['L', 'R']) { add(pecas[k].m, gm, pelo, null); add(pecas[k].f, gp, pelo, null).position.y = .06; }
  // divisa de cabo (dois V) presa ao braço
  const div = [1, -1].map(sg => { const g = new THREE.Group(); (sg > 0 ? pecas.L : pecas.R).b.add(g); g.position.set(.0, -.17, -sg * .15); g.rotation.y = sg > 0 ? Math.PI : 0; add(g, M.G.rbox(.24, .22, .02, .02), M.matte('#6a6238'), i2); for (const y of [.035, -.045]) for (const s of [-1, 1]) { const q = add(g, M.G.rbox(.115, .034, .02, .006), M.matte('#fff3c8'), null); q.position.set(s * .045, y - .0, .012); q.rotation.z = s * .55; } return g; });
  // chapéus
  const cap = new THREE.Group(), cq = new THREE.Group(), cinta = M.matte('#3a3a26'); cab.add(cap, cq);
  { add(cap, M.G.lathe([[.3, -.045], [.445, -.075], [.44, -.055], [.31, -.02], [.3, .02], [.24, .13], [.12, .19], [.0, .2]], 40), M.matte('#6f7348', .8), i1); cap.position.set(-.02, .47, 0); cap.rotation.z = .1; add(cap, M.G.tube([[-.05, -.05, -.32], [.03, -.3, -.34], [.12, -.47, -.17], [.14, -.5, 0], [.12, -.47, .17], [.03, -.3, .34], [-.05, -.05, .32]], .014, 8), cinta, null); }
  { const s = new THREE.Shape(); s.moveTo(-.27, 0); s.lineTo(.27, 0); s.quadraticCurveTo(.3, .1, .2, .16); s.quadraticCurveTo(0, .25, -.22, .17); s.quadraticCurveTo(-.31, .1, -.27, 0); add(cq, new THREE.ExtrudeGeometry(s, { depth: .19, bevelEnabled: true, bevelSize: .025, bevelThickness: .05, bevelSegments: 4 }).translate(0, 0, -.095), M.matte('#8c7b46', .85), i1); add(cq, M.G.rbox(.57, .07, .32, .03), M.matte('#6e5f34', .85), i2).position.set(0, .03, 0); const a = add(cq, new THREE.SphereGeometry(.04, 16, 12).scale(.4, 1, 1), M.brass(.25), i2); a.position.set(.3, .1, 0); cq.position.set(.0, .5, .05); cq.rotation.set(.22, 0, .06); }
  const q1 = new THREE.Quaternion(), liga = (m, A, B, gira = 0) => { m.position.copy(A); m.quaternion.setFromUnitVectors(V(0, -1, 0), B.clone().sub(A).normalize()); };
  const ik = (A, T, l1, l2, polo) => { const d = T.clone().sub(A), D = clamp(d.length(), .08, l1 + l2 - .005); d.normalize(); const a = (l1 * l1 - l2 * l2 + D * D) / (2 * D), hh = Math.sqrt(Math.max(0, l1 * l1 - a * a)), p = polo.clone().addScaledVector(d, -polo.dot(d)).normalize(); return { m: A.clone().addScaledVector(d, a).addScaledVector(p, hh), e: A.clone().addScaledVector(d, D) }; };
  const REPOUSO = [.16, -.5, .14], ALT = .6;
  return { group: root,
    draw(S) {
      const s = S.s ?? 1, cria = S.cria ?? 0, sn = S.senta ?? 0, ph = S.passo == null ? null : S.passo * TAU, amp = S.amp ?? 1; root.visible = true;
      root.position.set(...S.pos); root.rotation.set(0, -(S.yaw ?? 0) + (S.giro ?? 0), 0); root.scale.setScalar(s);
      const by = ALT - .36 * sn + (S.bob ?? 0) + (ph == null ? 0 : .045 * amp * Math.abs(Math.cos(ph)));
      corpo.position.set(0, by, 0); corpo.rotation.set((S.roll ?? 0) + (ph == null ? 0 : .09 * amp * Math.sin(ph)), 0, -(S.lean ?? 0), 'YZX');
      const c = S.cab ?? {}; cab.rotation.set((c.tilt ?? 0), -(c.yaw ?? 0), (c.pitch ?? 0) + (S.lean ?? 0) * .6, 'YZX'); cab.scale.setScalar(1 + .32 * cria);
      mand.rotation.z = -.06 - .55 * (S.boca ?? 0); const lid = S.palpebra ?? .22, bravo = S.bravo ?? 0, [ox, oy] = S.olho ?? [0, 0];
      for (const o of olhos) { o.g.scale.setScalar(1 + .3 * cria); o.p.position.set(.058, oy * .035, ox * .035 - o.s * .012); o.b.position.set(.086, .018 + oy * .035, .012 + ox * .035 - o.s * .012); o.l.rotation.set(0, 0, lerp(1.0, -.9, clamp(lid)) + .1); o.sb.position.set(.05, .115 - .03 * bravo - .05 * lid + .02 * (S.surpresa ?? 0), 0); o.sb.rotation.set(-o.s * lerp(-.22, .5, bravo), 0, 0); }
      orelhas.forEach((g, i) => { g.rotation.set((i ? 1 : -1) * lerp(.45, .1, S.orelha ?? .6), 0, 0); g.scale.setScalar(1 + .15 * (S.orelha ?? .6)); });
      cap.visible = S.chapeu === 'capacete'; cq.visible = S.chapeu === 'casquete'; div.forEach(g => { g.visible = !!S.divisa; });
      root.updateMatrixWorld(true);
      for (const [k, sg] of [['L', -1], ['R', 1]]) { const p = pecas[k], om = V(.04, .84, sg * .37); let T = S.mao?.[k] ?? (ph == null ? REPOUSO : [.12 + .3 * amp * Math.sin(ph + (sg > 0 ? 0 : Math.PI)), -.46, .13]);
        T = T.mundo ? corpo.worldToLocal(T.mundo.clone()) : V(om.x + T[0], om.y + T[1], om.z + sg * T[2]);
        const r = ik(om, T, LB, LB, V(-.5, -.65, sg * .8)); liga(p.b, om, r.m); liga(p.a, r.m, r.e); p.m.position.copy(r.e); p.m.quaternion.copy(p.a.quaternion).multiply(q1.setFromAxisAngle(V(0, 0, 1), 0)); p.m.rotateZ(-.0);
        // perna
        const hp = V(-.02, by + .02, sg * .2).applyAxisAngle(V(1, 0, 0), 0), u = ph == null ? 0 : ph + (sg > 0 ? Math.PI : 0), fx = ph == null ? .03 : .24 * amp * Math.sin(u), fy = ph == null ? 0 : Math.max(0, .2 * amp * Math.cos(u)); const pe0 = S.pes?.[k];
        const F = pe0 ? V(...pe0) : V(lerp(fx, .52, sn), lerp(fy, .06, sn), sg * lerp(.2, .3, sn)), r2 = ik(hp, F.clone().add(V(0, .12, 0)), LP, LP, V(1, .1, sg * .35)); liga(p.c, hp, r2.m); liga(p.p, r2.m, r2.e); p.f.position.copy(F); p.f.rotation.set(0, -sg * .22, ph == null ? 1.15 * sn : -.5 * amp * Math.max(0, -Math.sin(u) * Math.cos(u) * 2)); }
      root.updateMatrixWorld(true);
    },
    P(k) { const w = (o, v) => o.localToWorld(v); return k === 'maoL' ? w(pecas.L.m, V(.02, -.06, 0)) : k === 'maoR' ? w(pecas.R.m, V(.02, -.06, 0)) : k === 'boca' ? w(cab, V(.42, .06, 0)) : k === 'cabeca' ? w(cab, V(0, .55, 0)) : w(corpo, V(.45, .55, 0)); } };
}
