// pecas/estrasburgo.js: Estrasburgo, 1518: gente da época, dança, casas enxaimel, catedral, palco, instrumentos, carroça, capela, sapatos vermelhos, pão com fungo e multidão distante.
import * as THREE from 'three';
import * as M from '../kit/mat.js';
import * as R6 from '../cast/figure.js';
const G = M.G, V = (x, y, z) => new THREE.Vector3(x, y, z), OUT = '#1d1722', TAU = Math.PI * 2;
export const h = (i, k = 0) => { const s = Math.sin(i * 127.1 + k * 311.7) * 43758.5453; return s - Math.floor(s); };

// ── roupas ──
const BOTA = { col: '#5a3a26', sole: '#22150e', lace: null }, VERM = { col: '#d8231c', sole: '#6a0c08', lace: '#f6d36a' };
const gente = (name, col, o) => ({ name, base: col, browMin: 1, mouthY: -.54, boot: BOTA, hand: ['#fcfbf7'], hairCol: o.cor || '#5a3a22', brow: '#3a2416', bodyW: 1.05, ...o });
const roupaH = (col, esc, cinto = '#5a3a22') => B => { B.band(0, 1, col); B.band(0, .2, esc); B.poly([[-.16, 1], [.16, 1], [0, .7]], '#efe6cf', OUT, .007); for (const v of [.66, .57, .5]) B.poly([[-.07, v], [.07, v - .04], [.07, v - .055], [-.07, v - .015]], OUT); B.band(.33, .42, OUT); B.band(.338, .412, cinto); B.spot(0, .375, c => { c.fillStyle = '#e2b24a'; c.fillRect(-.035, -.03, .07, .06); }); };
const roupaM = (col, esc, avental) => B => { B.band(0, 1, col); for (let i = 0; i < 12; i++) B.vline(i / 12 * TAU + .3, 0, .42, .009, esc); B.poly([[-.42, .46], [.42, .46], [.55, .04], [-.55, .04]], avental, OUT, .008); B.band(.44, .51, esc); B.poly([[-.2, 1], [.2, 1], [0, .76]], '#f6efe0', OUT, .007); for (const v of [.6, .68]) B.poly([[-.08, v], [.08, v + .05], [.08, v + .035], [-.08, v - .015]], '#f6efe0'); };
const cap = (col, colD, o = {}) => ({ e0: .52, h: .36, r0: .92, r1: .72, dome: .5, col, colD, colL: col, tilt: .08, k: .2, ...o });
const lenco = (col, colD) => ({ e0: .48, h: .4, r0: 1.02, r1: .84, dome: .75, col, colD, colL: '#ffffff', tilt: .04, k: .25 });
const cabeloM = col => Hd => { Hd.side(-1, -.75, .7, .3, col); Hd.side(1, -.75, .7, .3, col); };
const cabeloH = col => Hd => { Hd.side(-1, -.25, .7, .2, col); Hd.side(1, -.25, .7, .2, col); };
const mulher = (name, col, esc, av, hair, chapeu) => gente(name, col, { cor: hair, G: { th: .31, sh: .31, TL: .57 }, top: .72, flare: 1.42, bodyW: 1.18, hat: chapeu, costume: roupaM(col, esc, av), hairBack: Hd => Hd.frame(c => { c.beginPath(); c.arc(0, -.12, 1.13, 0, TAU); c.fillStyle = hair; c.fill(); c.lineWidth = .08; c.strokeStyle = OUT; c.stroke(); }), });
const homem = (name, col, esc, hair, chapeu, o = {}) => gente(name, col, { cor: hair, top: .82, flare: 1.12, hat: chapeu, costume: roupaH(col, esc), hair: cabeloH(hair), ...o });
export const MULHER = mulher('troffea', '#c23b4a', '#8a2030', '#f4efe2', '#e2a33a', undefined);
const bigode = col => c => { c.beginPath(); c.moveTo(0, -.28); c.bezierCurveTo(.2, -.18, .42, -.26, .55, -.38); c.bezierCurveTo(.3, -.46, .15, -.4, 0, -.38); c.bezierCurveTo(-.15, -.4, -.3, -.46, -.55, -.38); c.bezierCurveTo(-.42, -.26, -.2, -.18, 0, -.28); c.fillStyle = col; c.fill(); c.lineWidth = .045; c.strokeStyle = OUT; c.stroke(); };
export const MARIDO = homem('marido', '#5a7a3a', '#3f5a28', '#8a4a22', cap('#8a5a30', '#5a3818'), { face: bigode('#8a4a22') });
export const MEDICO = homem('medico', '#2c2630', '#1a161e', '#cfc9bd', { e0: .55, h: .62, r0: .82, r1: .9, brim: 1.45, col: '#231f2a', colD: '#121016', colL: '#4a4456', brimCol: '#2a2632', band: '#8f2a24', bandH: .12, tilt: -.04, k: .2 }, { bodyW: 1.4, face(c) { c.beginPath(); c.moveTo(-.55, -.62); c.quadraticCurveTo(0, -1.55, .55, -.62); c.quadraticCurveTo(0, -.78, -.55, -.62); c.fillStyle = '#e8e4da'; c.fill(); c.lineWidth = .05; c.strokeStyle = OUT; c.stroke(); for (const s of [-1, 1]) { c.beginPath(); c.arc(s * .29, -.1, .2, 0, TAU); c.lineWidth = .04; c.strokeStyle = '#a8823a'; c.stroke(); } } });
const elmo = { e0: .5, h: .42, r0: .98, r1: .6, dome: .7, brim: 1.45, brimCol: '#aab2bd', col: '#b9c1cc', colD: '#6c7480', colL: '#eef2f6', band: '#c8283a', bandH: .12, tilt: .06, k: .2 };
export const GUARDA = homem('guarda', '#2f4a7a', '#22365a', '#2b1f1a', elmo, { bodyW: 1.45, mouthY: -.62, face: bigode('#2b1f1a') });
export const GUARDA_V = { ...GUARDA, name: 'guardav', boot: VERM };
const PAL = [['#d9772b', '#a5541a'], ['#3f78a8', '#2a567c'], ['#7a4f9a', '#58366f'], ['#4f8f52', '#356538'], ['#b8423a', '#85291f'], ['#c9a23a', '#96761f'], ['#2f8f8a', '#1f6561'], ['#a8566e', '#7c374c']];
const CAB = ['#5a3a22', '#e2a33a', '#2b1f1a', '#b5561f', '#8a4a22', '#d8d4cc'];
export const povo = (i, o = {}) => { const [c, e] = PAL[i % PAL.length], hair = CAB[(i * 5 + 1) % CAB.length];
  const d = i % 2 ? mulher('povo' + i, c, e, ['#efe6cf', '#c9d8e8', '#f0d9a0'][i % 3], hair, i % 4 === 1 ? lenco('#f4f2ec', '#c9c4cf') : undefined) : homem('povo' + i, c, e, hair, i % 4 ? cap(PAL[(i + 3) % 8][0], PAL[(i + 3) % 8][1]) : undefined);
  return o.verm ? { ...d, name: d.name + 'v', boot: VERM } : d; };
export const MUSICO = i => homem('musico' + i, ['#c8383a', '#e0a020', '#3a9a5a'][i % 3], '#5a2a1a', CAB[i % 6], cap(['#3f5fa8', '#c8383a', '#7a4f9a'][i % 3], '#2a2a40', { h: .55, r1: .35 }), { bodyW: 1.1 });
export const PRO = i => { const d = povo(i * 2 + 3); return { ...d, name: 'pro' + i, base: ['#ffd23a', '#ff5a7a', '#38c8c0'][i % 3], costume: roupaM(['#ffd23a', '#ff5a7a', '#38c8c0'][i % 3], '#8a2a4a', '#ffffff') }; };

// ── dança: pés pulando, braços no ar, giro. e = intensidade 0..1, cansa = 0..1 ──
export function danca(b, pos, yaw, t, i, o = {}) {
  const Gd = b.G, e = o.e ?? 1, f = (o.f ?? 2.2) * (.9 + .25 * h(i, 3)), ph = t * f + h(i, 7), s = Math.sin(ph * Math.PI), a = Math.abs(s), lado = Math.floor(ph) % 2 ? 1 : -1, estilo = o.estilo ?? Math.floor(h(i, 11) * 3);
  const y = yaw + (o.gira ?? (estilo === 2 ? .9 : .35)) * Math.sin(t * f * 1.1 + i) * e;
  const F = V(Math.cos(y), 0, Math.sin(y)), Lv = V(0, 1, 0).cross(F), P = V(...pos).addScaledVector(Lv, .12 * lado * a * e);
  const S = R6.stand(Gd, [P.x, P.y, P.z], y, t, { seed: i + 1 });
  const chute = .34 * a * e;
  S.feet = { L: { p: P.clone().addScaledVector(Lv, .14).addScaledVector(F, lado > 0 ? chute * .8 : 0), lift: lado > 0 ? chute : .02 * a, pitch: lado > 0 ? .7 * a : 0, yaw: y - .3 }, R: { p: P.clone().addScaledVector(Lv, -.14).addScaledVector(F, lado < 0 ? chute * .8 : 0), lift: lado < 0 ? chute : .02 * a, pitch: lado < 0 ? .7 * a : 0, yaw: y + .3 } };
  const w = Math.sin(ph * Math.PI * 2);
  const maos = estilo === 0 ? { L: { a: [.2, .55 + .2 * w, .75], kind: 'wave' }, R: { a: [.2, .55 - .2 * w, .75], kind: 'wave' } }
    : estilo === 1 ? { L: { a: [.35, .5, lado > 0 ? .85 : -.35], kind: 'open' }, R: { a: [.35, .5, lado < 0 ? .85 : -.35], kind: 'open' } }
      : { L: { a: [.5 + .2 * w, .75, .25], kind: 'open' }, R: { a: [.5 - .2 * w, .75, .25], kind: 'open' } };
  return { ...S, bob: .1 * a * e - .03, lean: -.04 + .08 * s * (estilo === 1 ? 1 : .3), roll: .14 * lado * a * e, twist: .2 * w * e, hands: e > .15 ? maos : undefined, head: { tilt: .22 * lado * a * e, yaw: .2 * w, pitch: .08 * s } };
}

// ── desenho em 3D ──
const tinta = (col, rough = .8) => M.matte(col, rough);
const bordas = new Map();
export const contorno = (g, k = .02) => { if (!bordas.has(k)) { const m = new THREE.MeshBasicMaterial({ color: OUT, side: THREE.BackSide }); m.onBeforeCompile = s => { s.vertexShader = s.vertexShader.replace('#include <begin_vertex>', `vec3 transformed = position + normalize(normal) * ${k.toFixed(4)};`); }; m.customProgramCacheKey = () => 'ct' + k; bordas.set(k, m); }
  const L = []; g.traverse(o => { if (o.isMesh && !o.isInstancedMesh && !o.userData.sem && o.material.type !== 'MeshBasicMaterial') L.push(o); }); for (const o of L) { const c = new THREE.Mesh(o.geometry, bordas.get(k)); c.userData.sem = true; o.add(c); } return g; };
const add = (g, geo, mat, ...p) => { const m = G.mesh(geo, mat, ...p); g.add(m); return m; };
const cx = (w, ht, d, r = .02) => G.rbox(w, ht, d, r), cl = (a, b, ht, n = 20) => new THREE.CylinderGeometry(a, b, ht, n), bola = r => new THREE.SphereGeometry(r, 24, 16);
const tela = (w, ht, draw) => { const c = document.createElement('canvas'); c.width = w; c.height = ht; draw(c.getContext('2d'), w, ht); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t; };
const paredes = new Map();
const parede = k => { if (!paredes.has(k)) paredes.set(k, new THREE.MeshStandardMaterial({ roughness: .95, map: tela(512, 768, (c, w, H) => {
  c.fillStyle = ['#f3e2bd', '#f0c9a0', '#e8ecd8', '#f6d58a'][k]; c.fillRect(0, 0, w, H); c.fillStyle = 'rgba(120,90,50,.12)'; for (let i = 0; i < 900; i++) c.fillRect(h(i, k) * w, h(i, k + 9) * H, 5, 3);
  c.strokeStyle = '#6a3a20'; c.lineWidth = 22; for (const y of [12, 256, 512, 756]) { c.beginPath(); c.moveTo(0, y); c.lineTo(w, y); c.stroke(); } for (const x of [12, 170, 342, 500]) { c.beginPath(); c.moveTo(x, 0); c.lineTo(x, H); c.stroke(); }
  c.lineWidth = 15; for (const [x0, y0, x1, y1] of [[12, 512, 170, 268], [342, 268, 500, 512], [12, 256, 170, 12], [342, 12, 500, 256]]) { c.beginPath(); c.moveTo(x0, y0); c.lineTo(x1, y1); c.stroke(); }
  for (const [x, y] of [[206, 70], [206, 325], [42, 590], [370, 590]]) { c.fillStyle = '#4a2a18'; c.fillRect(x - 10, y - 10, 120, 140); c.fillStyle = '#7fb3d8'; c.fillRect(x, y, 100, 120); c.fillStyle = '#4a2a18'; c.fillRect(x + 45, y, 10, 120); c.fillRect(x, y + 55, 100, 10); c.fillStyle = ['#3f7a4a', '#a83a2a', '#2f5f8a', '#7a4a2a'][k]; c.fillRect(x - 42, y, 30, 120); c.fillRect(x + 112, y, 30, 120); }
  c.fillStyle = '#4a2a18'; c.fillRect(200, 560, 112, 208); c.fillStyle = '#8a5a30'; c.fillRect(212, 572, 88, 196); c.fillStyle = '#e2b24a'; c.fillRect(276, 668, 14, 14); }) })); return paredes.get(k); };
const telhas = col => new THREE.MeshStandardMaterial({ roughness: .9, map: tela(256, 256, (c, w) => { c.fillStyle = col; c.fillRect(0, 0, w, w); c.strokeStyle = 'rgba(60,20,10,.45)'; c.lineWidth = 4; for (let y = 0; y < w; y += 32) for (let x = -32; x < w; x += 32) { c.beginPath(); c.arc(x + 16 + (y / 32 % 2) * 16, y, 17, 0, Math.PI); c.stroke(); } }) });
let TELHA;
export function casa(ctx, x, z, ry, i, o = {}) {
  TELHA ??= [telhas('#c4512f'), telhas('#8a4a3a'), telhas('#5a6a8a')];
  const g = new THREE.Group(), w = 3.2 + h(i, 1) * .9, ht = 4.2 + h(i, 2) * 1.6, d = 3, th = 1.4 + h(i, 3) * .8; ctx.scene.add(g); g.position.set(x, 0, z); g.rotation.y = ry;
  add(g, new THREE.BoxGeometry(w, ht, d), parede(i % 4), 0, ht / 2, 0);
  const s = new THREE.Shape(); s.moveTo(-w / 2 - .25, 0); s.lineTo(0, th); s.lineTo(w / 2 + .25, 0); s.closePath();
  const geo = new THREE.ExtrudeGeometry(s, { depth: d + .4, bevelEnabled: false }), uv = geo.attributes.uv; for (let k = 0; k < uv.count; k++) uv.setXY(k, uv.getX(k) * .5, uv.getY(k) * .5);
  add(g, geo, TELHA[i % 3], 0, ht, -d / 2 - .2);
  add(g, cx(.4, 1, .4), tinta('#8a5040'), w * .28, ht + th * .75, -.4);
  return contorno(g, .035);
}
export function catedral(ctx, x, z) {
  const g = new THREE.Group(), p = tinta('#d98d6e'), p2 = tinta('#b96a52'); ctx.scene.add(g); g.position.set(x, 0, z);
  add(g, cx(12, 16, 6, .2), p, 0, 8, 0); add(g, cx(5, 12, 5, .2), p, -3.4, 21, 0); add(g, cl(1.9, 2.4, 7, 8), p2, -3.4, 30, 0); add(g, new THREE.ConeGeometry(2.1, 14, 8), p, -3.4, 40.5, 0); add(g, bola(.55), M.brass(.2), -3.4, 48, 0);
  add(g, cl(2.6, 2.6, .5, 40).rotateX(Math.PI / 2), M.paint('#4a6ab0'), 1.5, 11, 3.1); add(g, new THREE.TorusGeometry(2.6, .28, 12, 48), p2, 1.5, 11, 3.3); for (let i = 0; i < 6; i++) add(g, cx(.18, 5, .2), p2, 1.5, 11, 3.45, 0, 0, i * Math.PI / 6);
  for (const x0 of [-4, 1.5, 4.8]) { add(g, cx(1.7, 3.6, .3, .1), tinta('#5a3226'), x0, 1.8, 3.05); add(g, cl(.85, .85, .3, 24).rotateX(Math.PI / 2), tinta('#5a3226'), x0, 3.6, 3.05); }
  for (const x0 of [-6.2, -.7, 6.2]) { add(g, cx(.7, 18, .7), p2, x0, 9, 3); add(g, new THREE.ConeGeometry(.6, 3, 6), p2, x0, 19.5, 3); }
  return contorno(g, .08);
}
export function piso(ctx, x, z, w, d, cor = '#b9a58a') {
  const tx = tela(512, 512, (c, s) => { c.fillStyle = '#6e5f4e'; c.fillRect(0, 0, s, s); for (let j = 0; j < 10; j++) for (let i = -1; i < 10; i++) { const px = (i + (j % 2) * .5) * 51.2, py = j * 51.2, k = .8 + .35 * h(i + 3, j); c.fillStyle = cor; c.globalAlpha = 1; c.beginPath(); c.roundRect(px + 3, py + 3, 45, 45, 14); c.fill(); c.fillStyle = k > 1 ? 'rgba(255,240,210,.25)' : 'rgba(60,40,20,.22)'; c.fill(); } });
  tx.wrapS = tx.wrapT = THREE.RepeatWrapping; tx.repeat.set(w / 5, d / 5);
  const m = new THREE.Mesh(new THREE.PlaneGeometry(w, d), new THREE.MeshStandardMaterial({ map: tx, roughness: .95 })); m.rotation.x = -Math.PI / 2; m.position.set(x, .05, z); m.receiveShadow = true; ctx.scene.add(m); return m;
}
export function palco(ctx) {   // tábuas que caem e se montam: set(k 0..1)
  const g = new THREE.Group(), P = []; ctx.scene.add(g);
  for (let i = 0; i < 14; i++) P.push(add(g, cx(.55, .16, 4.2), M.wood({ col: i % 2 ? '#c2925a' : '#b07f48', boards: 2, tile: 1.4 }), -3.9 + i * .6, .72, 0));
  for (const x of [-4, -1.35, 1.35, 4]) for (const z of [-1.9, 1.9]) add(g, cx(.24, .66, .24), M.timber('#6a4a2a'), x, .33, z);
  for (const x of [-4.1, 4.1]) { add(g, cx(.16, 3.6, .16), M.timber('#6a4a2a'), x, 2.4, -2); add(g, new THREE.ConeGeometry(.34, .8, 3), tinta('#d8382a'), x + Math.sign(x) * -.36, 4, -2, 0, 0, -Math.sign(x) * Math.PI / 2); }
  for (let i = 0; i < 16; i++) add(g, new THREE.ConeGeometry(.2, .42, 3), tinta(['#e8402a', '#ffd23a', '#2f9bff', '#3ab060'][i % 4]), -3.8 + i * .505, 3.9 - .28 * Math.sin(i / 15 * Math.PI), -2, Math.PI, 0, 0);
  contorno(g, .016);
  return { group: g, set(k) { P.forEach((m, i) => { const u = Math.max(0, Math.min(1, (k * 1.5 - i / 28) * 2)); m.position.y = .72 + (1 - u * u) * 6; m.rotation.z = (1 - u) * (i % 2 ? .9 : -.9); m.visible = u > 0; }); } };
}
export function tambor(ctx) { const g = new THREE.Group(); ctx.scene.add(g); add(g, cl(.27, .27, .34, 32), M.paint('#c8282a', { rough: .35 })); for (const y of [-.18, .18]) { add(g, cl(.285, .285, .05, 32), M.brass(.3), 0, y, 0); add(g, cl(.25, .25, .012, 32), tinta('#f4e9cc'), 0, y * 1.18, 0); } for (let i = 0; i < 10; i++) add(g, cx(.015, .36, .015, .004), tinta('#f4e9cc'), .28 * Math.cos(i * TAU / 10), 0, .28 * Math.sin(i * TAU / 10), 0, 0, i % 2 ? .35 : -.35); return contorno(g, .012); }
export function flauta(ctx) { const g = new THREE.Group(); ctx.scene.add(g); add(g, cl(.028, .04, .55, 14), M.wood({ col: '#c9853a', boards: 1, tile: .5 })); for (let i = 0; i < 5; i++) add(g, bola(.014), tinta('#1d1722'), 0, -.15 + i * .07, .033); return contorno(g, .008); }
export function frasco(ctx) {   // balão de vidro com sangue fervendo
  const g = new THREE.Group(), bolhas = []; ctx.scene.add(g);
  add(g, bola(.3), new THREE.MeshStandardMaterial({ color: '#e0201c', emissive: '#7a0806', roughness: .2 })); add(g, cl(.08, .09, .3), new THREE.MeshStandardMaterial({ color: '#cfe8ee', roughness: .1 }), 0, .38, 0); add(g, cl(.11, .11, .06), M.brass(.3), 0, .55, 0);
  contorno(g, .016);
  for (let i = 0; i < 18; i++) { const b = add(g, bola(.06), new THREE.MeshBasicMaterial({ color: '#ff6a50' }), 0, 0, 0); b.userData.sem = true; bolhas.push(b); }
  return { group: g, set(t) { bolhas.forEach((b, i) => { const u = (t * 1.3 + i / 18) % 1; b.position.set(.16 * Math.sin(i * 7) * u, .55 + u * .75, .16 * Math.cos(i * 5) * u); b.scale.setScalar(.35 + u * .9 * (1 - u * .6)); }); } };
}
export function sapato(ctx) {   // sapato vermelho com cruz dourada, grande
  const g = new THREE.Group(), v = M.paint('#d8201a', { rough: .25 }), o = M.brass(.2); ctx.scene.add(g);
  // sola com salto, bico baixo e comprido, calcanhar alto, boca aberta, tira com fivela e cruz no bico
  add(g, cx(.28, .045, .72, .02), tinta('#3a160c'), 0, .07, .02); add(g, cx(.24, .1, .18, .02), tinta('#3a160c'), 0, .02, -.24);
  const bico = add(g, bola(.16), v, 0, .13, .2); bico.scale.set(.88, .48, 1.55);
  const calc = add(g, bola(.155), v, 0, .17, -.23); calc.scale.set(.9, .8, .9); add(g, new THREE.TorusGeometry(.085, .025, 10, 28), v, 0, .27, -.2, Math.PI / 2); for (const sx of [-.115, .115]) add(g, cx(.045, .11, .3, .02), v, sx, .14, -.04);
  add(g, cx(.2, .012, .34, .004), tinta('#4a0c08'), 0, .1, -.05);
  add(g, cx(.29, .035, .07, .012), v, 0, .22, -.03); add(g, cx(.07, .02, .07, .006), o, .13, .235, -.03);
  add(g, cx(.035, .025, .17, .006), o, 0, .215, .22, .2); add(g, cx(.12, .025, .035, .006), o, 0, .218, .2, .2);
  return contorno(g, .012);
}
export function pao(ctx) {   // pão que se abre e mostra o fungo (esporão do centeio)
  const g = new THREE.Group(), meias = [], esp = []; ctx.scene.add(g);
  const casca = M.paint('#a86420', { rough: .8, coat: 0 }), miolo = tinta('#f3dfae');
  for (const s of [-1, 1]) { const m = new THREE.Group(); g.add(m); const c = add(m, new THREE.SphereGeometry(.7, 40, 24, s < 0 ? -Math.PI / 2 : Math.PI / 2, Math.PI), casca); c.scale.set(1.25, .8, .85); const f = add(m, new THREE.CircleGeometry(.7, 40), miolo, 0, 0, 0, 0, s * -Math.PI / 2, 0); f.scale.set(.85, .8, 1); contorno(m, .025);
    for (let i = 0; i < 10; i++) { const e = add(m, new THREE.CapsuleGeometry(.06, .19, 4, 10), new THREE.MeshStandardMaterial({ color: '#4a1a6a', emissive: '#2a0848', roughness: .5 }), -s * .035, (h(i, s) - .5) * .7, (h(i, s + 5) - .5) * .8, (h(i, 8) - .5) * 1.6, 0, (h(i, 9) - .5)); esp.push(e); } meias.push(m); }
  return { group: g, set(k, t) { meias.forEach((m, i) => { const s = i ? 1 : -1; m.position.x = s * .56 * k; m.rotation.y = s * 1.15 * k; }); esp.forEach((e, i) => e.scale.setScalar(Math.max(.01, Math.min(1, k * 2 - 1 + h(i, 2))) * (1 + .2 * Math.sin(t * 9 + i)))); } };
}
export function carroca(ctx) {
  const g = new THREE.Group(), rodas = [], pernas = []; ctx.scene.add(g);
  const mad = M.wood({ col: '#b07f48', boards: 3, tile: 1.2 }), esc = M.timber('#6a4a2a');
  add(g, cx(2.6, .16, 1.5), mad, 0, .75, 0); for (const z of [-.75, .75]) add(g, cx(2.6, .5, .1), mad, 0, 1.05, z); add(g, cx(.1, .5, 1.5), mad, -1.3, 1.05, 0);
  for (const x of [-.75, .75]) for (const z of [-.9, .9]) { const r = new THREE.Group(); g.add(r); r.position.set(x, .5, z); add(r, new THREE.TorusGeometry(.46, .07, 10, 32), esc); for (let i = 0; i < 4; i++) add(r, cx(.9, .06, .06), esc, 0, 0, 0, 0, 0, i * Math.PI / 4); add(r, cl(.1, .1, .14).rotateX(Math.PI / 2), M.iron()); rodas.push(r); }
  add(g, cx(1.6, .07, .07), esc, 2, .8, .42); add(g, cx(1.6, .07, .07), esc, 2, .8, -.42);
  const pelo = tinta('#8a5028'), crina = tinta('#3a2012'), cav = new THREE.Group(); g.add(cav); cav.position.x = 2.9;
  add(cav, new THREE.CapsuleGeometry(.4, .8, 8, 20).rotateZ(Math.PI / 2), pelo, 0, 1.05, 0); add(cav, new THREE.CapsuleGeometry(.2, .55, 6, 16), pelo, .65, 1.45, 0, 0, 0, -.6); const cab = new THREE.Group(); cav.add(cab); cab.position.set(.85, 1.78, 0); add(cab, new THREE.CapsuleGeometry(.18, .4, 6, 16).rotateZ(Math.PI / 2), pelo, .18, -.02, 0, 0, 0, -.35);
  for (const s of [-1, 1]) { add(cab, new THREE.ConeGeometry(.07, .2, 10), pelo, 0, .24, s * .1); add(cab, bola(.045), tinta('#140c08'), .24, .06, s * .16); } add(cab, cx(.1, .6, .1, .04), crina, -.18, -.1, 0, 0, 0, -.6); add(cav, new THREE.ConeGeometry(.13, .8, 10), crina, -.95, .95, 0, 0, 0, -.5);
  for (const [x, z] of [[-.45, -.22], [-.45, .22], [.45, -.22], [.45, .22]]) { const p = new THREE.Group(); cav.add(p); p.position.set(x, .9, z); add(p, cl(.09, .065, .85), pelo, 0, -.42, 0); add(p, cl(.085, .1, .12), crina, 0, -.86, 0); pernas.push(p); }
  contorno(g, .018);
  return { group: g, set(t, v = 1) { rodas.forEach(r => { r.rotation.z = -t * 3.4 * v; }); pernas.forEach((p, i) => { p.rotation.z = .42 * v * Math.sin(t * 7 + [0, Math.PI, Math.PI * .6, Math.PI * 1.6][i]); }); cab.position.y = 1.78 + .07 * v * Math.sin(t * 7); g.position.y = .03 * v * Math.abs(Math.sin(t * 9)); } };
}
export function capela(ctx, x, z) {
  const g = new THREE.Group(), p = tinta('#f4ecd8'), t = tinta('#a8452f'); ctx.scene.add(g); g.position.set(x, 0, z);
  add(g, cx(6, 4.4, 4, .1), p, 0, 2.2, 0); const s = new THREE.Shape(); s.moveTo(-3.4, 0); s.lineTo(0, 2.4); s.lineTo(3.4, 0); s.closePath(); add(g, new THREE.ExtrudeGeometry(s, { depth: 4.6, bevelEnabled: false }), t, 0, 4.4, -2.3);
  add(g, cx(1.8, 3, 1.8, .06), p, 0, 7.2, .8); add(g, new THREE.ConeGeometry(1.45, 3.6, 4), t, 0, 10.5, .8, 0, Math.PI / 4); add(g, cx(.14, 1.2, .14), M.brass(.2), 0, 12.8, .8); add(g, cx(.7, .14, .14), M.brass(.2), 0, 13, .8);
  add(g, cx(1.5, 2.2, .2, .06), tinta('#5a3226'), 0, 1.1, 2.05); add(g, cl(.75, .75, .2, 24).rotateX(Math.PI / 2), tinta('#5a3226'), 0, 2.2, 2.05); add(g, cl(.55, .55, .15, 32).rotateX(Math.PI / 2), M.paint('#e0b23a'), 0, 3.6, 2.05);
  return contorno(g, .04);
}
export function santo(ctx, x, y, z) {   // imagem de São Vito sobre um pedestal
  const g = new THREE.Group(), o = M.brass(.3); ctx.scene.add(g); g.position.set(x, y, z);
  add(g, cx(1, .9, .8, .05), tinta('#cfc7b4'), 0, .45, 0); add(g, new THREE.ConeGeometry(.42, 1.15, 24), M.paint('#c8282a'), 0, 1.47, 0); add(g, bola(.25), tinta('#fcfbf7'), 0, 2.2, 0); add(g, new THREE.TorusGeometry(.36, .035, 10, 40), o, 0, 2.38, -.12);
  for (const s of [-1, 1]) { add(g, bola(.035), tinta('#1d1722'), s * .09, 2.22, .23); add(g, new THREE.CapsuleGeometry(.07, .4, 4, 10), M.paint('#c8282a'), s * .34, 1.6, .1, 0, 0, s * .9); }
  add(g, cx(.06, .8, .06), o, .56, 1.9, .14); add(g, cx(.34, .06, .06), o, .56, 2.14, .14);
  return contorno(g, .016);
}
export function arvore(ctx, x, z, k = 1) { const g = new THREE.Group(); ctx.scene.add(g); g.position.set(x, 0, z); g.scale.setScalar(k); add(g, cl(.18, .26, 1.6), M.timber('#6a4a2a'), 0, .8, 0); for (const [dx, dy, r] of [[0, 2.4, 1.05], [-.6, 1.9, .7], [.65, 2, .72], [.1, 3.15, .68]]) add(g, bola(r), tinta('#4f9a3a'), dx, dy, .1 * dx); return contorno(g, .035); }
// multidão distante (barata): boneco simples instanciado, pulando
export function multidao(ctx, n, onde) {
  const g = new THREE.Group(); ctx.scene.add(g); const inst = (geo, mat) => { const m = new THREE.InstancedMesh(geo, mat, n); m.frustumCulled = false; m.castShadow = true; g.add(m); return m; };
  const corpo = new THREE.ConeGeometry(.34, .95, 14), cabeca = new THREE.SphereGeometry(.26, 16, 12), braco = new THREE.CapsuleGeometry(.04, .5, 3, 6).translate(0, .25, 0);
  const tx = new THREE.MeshBasicMaterial({ color: OUT, side: THREE.BackSide });
  const C = inst(corpo, new THREE.MeshStandardMaterial({ roughness: .9 })), H = inst(cabeca, new THREE.MeshStandardMaterial({ color: '#fcfbf7', emissive: '#555055', roughness: .9 })), B1 = inst(braco, new THREE.MeshStandardMaterial({ color: OUT })), B2 = inst(braco, B1.material), O1 = inst(corpo, tx), O2 = inst(cabeca, tx);
  const P = Array.from({ length: n }, (_, i) => onde(i)), o = new THREE.Object3D(), col = new THREE.Color();
  P.forEach((_, i) => C.setColorAt(i, col.set(PAL[i % PAL.length][0])));
  return { group: g, set(t, quantos = n, k = 1) { P.forEach((p, i) => { const v = i < quantos ? 1 : 0, ph = t * (2 + h(i, 4)) + h(i, 5), a = Math.abs(Math.sin(ph * Math.PI)) * k, l = Math.floor(ph) % 2 ? 1 : -1, y = p[1] + .22 * a, x = p[0] + .1 * l * a;
    const set = (m, px, py, pz, rz, s) => { o.position.set(px, py, pz); o.rotation.set(0, 0, rz); o.scale.setScalar(s * v); o.updateMatrix(); m.setMatrixAt(i, o.matrix); };
    set(C, x, y + .5, p[2], .12 * l * a, 1); set(O1, x, y + .5, p[2], .12 * l * a, 1.1); set(H, x - .08 * l * a, y + 1.2, p[2], 0, 1); set(O2, x - .08 * l * a, y + 1.2, p[2], 0, 1.11);
    set(B1, x - .18, y + .8, p[2], .5 + .5 * Math.sin(ph * 6.3), 1); set(B2, x + .18, y + .8, p[2], -.5 + .5 * Math.sin(ph * 6.3), 1); });
    for (const m of [C, H, B1, B2, O1, O2]) m.instanceMatrix.needsUpdate = true; } };
}
