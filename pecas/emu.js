// props/emu.js: a flock of cartoon emus with a run cycle, drawn as instanced parts (one draw call per part for the whole flock).
//   flock(ctx, { n = 60, k = 1 (feather detail; .2 for a crowd of hundreds seen from afar) }) → { group, set(list), beak(e) }
//   e = { p: [x, y, z] ground point, yaw (0 = +X, + toward +Z), s = 1 (scale), run 0–1, ph (cycle phase = distance / STRIDE), neck 0–1 (upright → stretched forward), lean (body pitch),
//         hy / hp (head yaw / pitch relative to the bird), lid 0–1 (angry eyelid), jaw 0–1 (open beak), tint (brightness) }
//   beak(e) → world point at the tip of the beak (to hang an object in it) and crown(e) → { p, q } on top of the head (a hat). Pure functions of their arguments.
import * as THREE from 'three';
import * as M from '../kit/mat.js';
const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z), TAU = Math.PI * 2, clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x)), lerp = (a, b, u) => a + (b - a) * u;
const h = (i, k) => { const s = Math.sin(i * 127.1 + k * 311.7) * 43758.5453; return s - Math.floor(s); };
export const STRIDE = 2.6;
const L1 = .47, L2 = .56, HIP = [-.04, -.17, .13], BODY_Y = 1.14, NB = [.40, .20, 0], NLEN = .74, NEND = [.12, NLEN, 0], HS = 1.42;

const colored = (g, fn) => { g = g.index ? g.toNonIndexed() : g; const p = g.attributes.position, c = new Float32Array(p.count * 3), q = new THREE.Color(); for (let i = 0; i < p.count; i++) { q.set(fn(p.getX(i), p.getY(i), p.getZ(i))); c.set([q.r, q.g, q.b], i * 3); } g.setAttribute('color', new THREE.BufferAttribute(c, 3)); g.deleteAttribute('uv'); return g; };
const mix = (a, b, u) => '#' + new THREE.Color(a).lerp(new THREE.Color(b), clamp(u)).getHexString();

function bodyG(Q) { const NF = Math.round(780 * Q), W = 1 / Math.sqrt(Q);
  const out = [colored(new THREE.SphereGeometry(1, 28, 18).scale(.56, .36, .33), (x, y) => mix('#3a2a20', '#6d4e35', y / .36 * .5 + .5))];
  for (let i = 0; i < NF; i++) {                                                   // shaggy feathers: flat blades that hang back and down
    const a = Math.acos(1 - 2 * (i + .5) / NF), b = i * 2.39996, n = V(Math.cos(a), Math.sin(a) * Math.sin(b), Math.sin(a) * Math.cos(b)); 
    const L = (.24 + .2 * h(i, 1) + (n.x < -.45 ? .14 : 0)) * (n.x > .7 ? .6 : 1), p = V(n.x * .53, n.y * .34, n.z * .31), d = V(-1.0 + .35 * h(i, 21) + (n.x > .5 ? .7 : 0), -.55 - .5 * Math.abs(n.z) - .4 * h(i, 22), n.z * .3 + .5 * (h(i, 23) - .5)).addScaledVector(n, .26).normalize(), c0 = mix('#5b4130', '#96704c', .25 + .5 * h(i, 2) + .25 * n.y), c1 = mix('#a88258', '#dcb482', h(i, 3));
    const g = new THREE.ConeGeometry(.034 * W, L, Q < 1 ? 3 : 5, Q < 1 ? 1 : 2).scale(1, 1, .5).translate(0, L * .42, 0).applyQuaternion(new THREE.Quaternion().setFromUnitVectors(V(0, 1, 0), d)).translate(p.x, p.y, p.z);
    out.push(colored(g, (x, y, z) => mix(c0, c1, V(x, y, z).sub(p).dot(d) / L))); }
  const g = M.G.merge(out); return g;
}
function neckG(Q) {
  const c = new THREE.CatmullRomCurve3([V(-.10, -.14, 0), V(0, .06, 0), V(.10, .26, 0), V(.06, .5, 0), V(...NEND)]), g = new THREE.TubeGeometry(c, 22, 1, 14), p = g.attributes.position, uv = g.attributes.uv, q = V();
  for (let i = 0; i < p.count; i++) { const u = uv.getX(i), a = c.getPoint(u), r = lerp(.165, .062, Math.pow(u, .6)); q.fromBufferAttribute(p, i).sub(a).multiplyScalar(r).add(a); p.setXYZ(i, q.x, q.y, q.z); }
  g.computeVertexNormals(); const out = [colored(g, (x, y) => mix(mix('#5b4130', '#7f95ab', (y - .12) / .3), '#9dbdd2', (y - .4) / .3))];
  for (let i = 0; i < 90 * Q; i++) { const u = .02 + .42 * h(i, 4), a = c.getPoint(u), t = i * 2.4, r = lerp(.165, .062, Math.pow(u, .6)), L = .16 + .08 * h(i, 5), d = V(-.35 + .2 * h(i, 6), -1, Math.sin(t) * .3).normalize(), o = V(Math.cos(t) * r * .9, 0, Math.sin(t) * r * .9).add(a);
    out.push(colored(new THREE.ConeGeometry(.019, L, 5).translate(0, L * .4, 0).applyQuaternion(new THREE.Quaternion().setFromUnitVectors(V(0, 1, 0), d)).translate(o.x, o.y, o.z), () => mix('#4a3324', '#8d6a47', h(i, 7)))); }
  return M.G.merge(out);
}
function headG() {
  const out = [colored(new THREE.SphereGeometry(1, 22, 16).scale(.135, .108, .098), (x, y) => mix('#9dbdd2', '#4b3a30', (y + .01) / .07))];
  const bk = new THREE.SphereGeometry(1, 18, 10).scale(.15, .036, .055).translate(.15, -.012, 0); { const p = bk.attributes.position; for (let i = 0; i < p.count; i++) { const u = clamp((p.getX(i) - .06) / .24); p.setZ(i, p.getZ(i) * (1 - .55 * u)); p.setY(i, p.getY(i) - .035 * u * u + .016); } bk.computeVertexNormals(); }
  out.push(colored(bk, x => mix('#57504c', '#2c2829', (x - .1) / .18)));
  for (let i = 0; i < 26; i++) { const a = i * 2.4, r = .055 * Math.sqrt(h(i, 8)), L = .09 + .07 * h(i, 9), d = V(-.55 + .5 * h(i, 10), 1, Math.sin(a) * .8).normalize(); out.push(colored(new THREE.ConeGeometry(.012, L, 4).translate(0, L * .4, 0).applyQuaternion(new THREE.Quaternion().setFromUnitVectors(V(0, 1, 0), d)).translate(-.03 + Math.cos(a) * r, .09, Math.sin(a) * r), () => '#2b1f1a')); }
  return M.G.merge(out);
}
const jawG = () => { const g = new THREE.SphereGeometry(1, 16, 8).scale(.13, .02, .045).translate(.13, 0, 0), p = g.attributes.position; for (let i = 0; i < p.count; i++) p.setZ(i, p.getZ(i) * (1 - .55 * clamp((p.getX(i) - .04) / .22))); g.computeVertexNormals(); return colored(g, () => '#423b3a'); };
const thighG = () => { const out = [colored(new THREE.CylinderGeometry(.075, .15, L1 * 1.02, 12, 3).translate(0, L1 / 2, 0).rotateX(Math.PI).translate(0, 0, 0), (x, y) => mix('#6d4e35', '#4a3324', -y / L1))];
  for (let i = 0; i < 34; i++) { const a = i * 2.4, y = -L1 * (.05 + .7 * h(i, 11)), r = lerp(.14, .08, -y / L1), L = .17; out.push(colored(new THREE.ConeGeometry(.035, L, 4).rotateX(Math.PI).translate(Math.cos(a) * r, y - L * .3, Math.sin(a) * r), () => mix('#5b4130', '#a07a52', h(i, 12)))); } return M.G.merge(out); };
const shankG = () => M.G.merge([colored(new THREE.CylinderGeometry(.03, .038, L2, 9).translate(0, -L2 / 2, 0), (x, y) => mix('#6e655c', '#857a6c', -y / L2)), colored(new THREE.SphereGeometry(.05, 10, 8), () => '#5e564f')]);
const footG = () => M.G.merge([[0, .25, .036], [.62, .19, .03], [-.62, .19, .03]].map(([a, L, r]) => colored(new THREE.CapsuleGeometry(r, L, 4, 8).rotateZ(-Math.PI / 2).scale(1, .8, 1).translate(L * .5, .0, 0).rotateY(a), x => mix('#857a6c', '#3a3330', (x - .14) / .1))));

export function flock(ctx, { n = 60, k: Q = 1, outline = .011 } = {}) {
  const group = new THREE.Group(); group.name = 'emus'; ctx.scene.add(group);
  const std = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .82, envMapIntensity: .6 }), white = new THREE.MeshPhysicalMaterial({ color: '#fffdf4', roughness: .2, clearcoat: 1, envMapIntensity: .8 }), black = new THREE.MeshPhysicalMaterial({ color: '#0c0a0d', roughness: .15, clearcoat: 1 });
  const ink = new THREE.MeshBasicMaterial({ color: '#1d1722', side: THREE.BackSide }); ink.onBeforeCompile = s => { s.vertexShader = s.vertexShader.replace('#include <begin_vertex>', `vec3 transformed = position + normalize(normal) * ${outline.toFixed(4)};`); };
  const P = {}, add = (k, g, m, c, ol = true) => { const a = new THREE.InstancedMesh(g, m, c); a.frustumCulled = false; a.castShadow = a.receiveShadow = true; group.add(a); const L = [a]; if (ol) { const b = new THREE.InstancedMesh(g, ink, c); b.frustumCulled = false; b.instanceMatrix = a.instanceMatrix; group.add(b); L.push(b); } P[k] = { m: a, all: L, i: 0 }; };
  add('body', bodyG(Q), std, n, false); add('neck', neckG(Q), std, n); add('head', headG(), std, n); add('jaw', jawG(), std, n);
  add('thigh', thighG(), std, n * 2); add('shank', shankG(), std, n * 2); add('foot', footG(), std, n * 2);
  { const g = new THREE.SphereGeometry(1, 24, 16).scale(.6, .4, .37), b = new THREE.InstancedMesh(g, ink, n); b.frustumCulled = false; b.instanceMatrix = P.body.m.instanceMatrix; group.add(b); P.body.all.push(b); }
  add('eye', new THREE.SphereGeometry(.062, 18, 14), white, n * 2); add('pupil', new THREE.SphereGeometry(.03, 12, 10), black, n * 2, false);
  add('lid', colored(new THREE.SphereGeometry(.0665, 18, 8, 0, TAU, 0, Math.PI / 2), () => '#4b3a30'), std, n * 2, false);
  const mat = (p, rz = 0, ry = 0, rx = 0, s = 1) => new THREE.Matrix4().compose(V(...p), new THREE.Quaternion().setFromEuler(new THREE.Euler(rx, ry, rz, 'YZX')), V(s, s, s));
  const frames = e => {
    const r = e.run ?? 0, ph = (e.ph ?? 0) * TAU, s = e.s ?? 1, bob = r * .055 * Math.cos(ph * 2 + .6) + (1 - r) * 0, root = mat(e.p, 0, -(e.yaw || 0), 0, s);
    const B = root.clone().multiply(mat([0, BODY_Y - r * .05 + bob, 0], (e.lean ?? 0) - r * .06 + r * .05 * Math.sin(ph * 2)));
    const nk = e.neck ?? r * .75, na = lerp(-.12, -1.0, nk) + r * .10 * Math.sin(ph * 2 + 1.2), N = B.clone().multiply(mat(NB, na)), hp = V(...NEND).applyMatrix4(N);
    const H = root.clone().setPosition(hp).multiply(mat([.05 * HS, .06 * HS, 0], e.hp ?? 0, -(e.hy ?? 0), 0, HS)); return { root, B, N, H, r, ph, s }; };
  const put = (k, m) => { const q = P[k]; q.m.setMatrixAt(q.i++, m); };
  function draw(e) {
    const { root, B, N, H, r, ph } = frames(e); put('body', B); put('neck', N); put('head', H); put('jaw', H.clone().multiply(mat([.03, -.035, 0], -.05 - .6 * (e.jaw ?? 0))));
    const lid = e.lid ?? .35; for (const sg of [1, -1]) { const c = [.062, .052, sg * .066]; put('eye', H.clone().multiply(mat(c))); const lx = e.lookX ?? 0; put('pupil', H.clone().multiply(mat([c[0] + .042, c[1] - .004 + (e.lookY ?? 0) * .02, c[2] + sg * .006 + lx * .02])));
      put('lid', H.clone().multiply(mat(c, lerp(.75, -.55, lid), 0, sg * lerp(.1, .55, lid)))); }
    const Bi = root.clone().invert().multiply(B);
    for (const [j, sg] of [[0, 1], [1, -1]]) {                                        // two-segment leg: the "knee" we see is the ankle and bends backwards
      const hip = V(HIP[0], HIP[1], sg * HIP[2]).applyMatrix4(Bi), u = (((e.ph ?? 0) + j * .5) % 1 + 1) % 1, st = .34; let fx, fy, pit;
      if (u < st) { const q = u / st; fx = lerp(.46, -.46, q); fy = .055; pit = q > .7 ? -(q - .7) * 2.4 : 0; } else { const q = (u - st) / (1 - st), k = q * q * (3 - 2 * q); fx = lerp(-.46, .46, k); fy = .055 + .46 * Math.sin(Math.PI * Math.pow(q, .8)); pit = -1.3 * Math.sin(Math.PI * Math.min(1, q * 1.15)) * (q < .87 ? 1 : 0); }
      fx = lerp(sg * .05 + .02, fx, r); fy = lerp(.055, fy, r); pit *= r;
      const T = V(fx, fy, sg * lerp(.14, .09, r)), d = T.clone().sub(hip); let D = clamp(d.length(), .2, L1 + L2 - .004); d.normalize(); const a = (L1 * L1 - L2 * L2 + D * D) / (2 * D), hh = Math.sqrt(Math.max(0, L1 * L1 - a * a)), pole = V(-1, 0, 0).addScaledVector(d, d.x).normalize(), K = hip.clone().addScaledVector(d, a).addScaledVector(pole, hh), F = hip.clone().addScaledVector(d, D);
      const seg = (A, Bq) => new THREE.Matrix4().compose(A, new THREE.Quaternion().setFromUnitVectors(V(0, -1, 0), Bq.clone().sub(A).normalize()), V(1, 1, 1));
      put('thigh', root.clone().multiply(seg(hip, K))); put('shank', root.clone().multiply(seg(K, F))); put('foot', root.clone().multiply(mat([F.x, F.y - .02, F.z], pit))); }
  }
  return { group, set(list) { for (const k in P) P[k].i = 0; for (const e of list.slice(0, n)) draw(e); for (const k in P) { for (const m of P[k].all) m.count = P[k].i; P[k].m.instanceMatrix.needsUpdate = true; } },
    beak: e => V(.27, -.03, 0).applyMatrix4(frames(e).H), crown: e => { const H = frames(e).H.clone().multiply(mat([-.012, .078, 0], .12)), p = V(), q = new THREE.Quaternion(), s = V(); H.decompose(p, q, s); return { p, q }; } };
}
