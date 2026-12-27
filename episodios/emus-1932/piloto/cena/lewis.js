// props/lewis.js: a cartoon 1914-pattern light machine gun (fat cooling jacket, pan magazine on top, wooden stock) on a tripod, with muzzle flash, tracers and flying cases.
//   build(ctx) → { group, set(t, { pos, yaw, pitch, shots: [t0…], spin }), muzzle, gripR, gripL (world points after set) }. Barrel along local +X, pivot at the origin (h = .92 above the feet).
import * as THREE from 'three';
import * as M from '../kit/mat.js';
import { additive } from '../kit/light.js';
const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z), h = (i, k) => { const s = Math.sin(i * 127.1 + k * 311.7) * 43758.5453; return s - Math.floor(s); };
export async function build(ctx, { legs = .92, tracers = 26 } = {}) {
  const group = new THREE.Group(), gun = new THREE.Group(); ctx.scene.add(group); group.add(gun);
  const iron = M.paint('#3a3f47', { rough: .38, metal: .55 }), dark = M.paint('#23262c', { rough: .45, metal: .5 }), wood = M.paint('#8a4f28', { rough: .45 }), ink = new THREE.MeshBasicMaterial({ color: '#1d1722', side: THREE.BackSide });
  ink.onBeforeCompile = s => { s.vertexShader = s.vertexShader.replace('#include <begin_vertex>', 'vec3 transformed = position + normalize(normal) * .011;'); };
  const add = (p, g, m) => { const a = M.G.mesh(g, m); p.add(a); const b = new THREE.Mesh(g, ink); a.add(b); return a; };
  add(gun, new THREE.CylinderGeometry(.075, .075, .86, 22).rotateZ(-Math.PI / 2).translate(.62, 0, 0), iron);
  for (let i = 0; i < 7; i++) gun.add(M.G.mesh(new THREE.TorusGeometry(.078, .008, 6, 22).rotateY(Math.PI / 2).translate(.26 + i * .12, 0, 0), dark));
  add(gun, new THREE.CylinderGeometry(.045, .06, .16, 18).rotateZ(-Math.PI / 2).translate(1.12, 0, 0), dark);
  add(gun, M.G.rbox(.52, .13, .1, .025), iron).position.set(-.02, -.01, 0);
  const pan = add(gun, M.G.lathe([[0, .0], [.2, 0], [.225, .02], [.225, .065], [.19, .085], [.05, .09], [0, .09]], 36), dark); pan.position.set(.06, .07, 0); for (let i = 0; i < 16; i++) { const a = i / 16 * 6.283; pan.add(M.G.mesh(new THREE.BoxGeometry(.13, .012, .016).translate(.13, .088, 0).rotateY(a), iron)); }
  add(gun, new THREE.CapsuleGeometry(.045, .3, 5, 12).rotateZ(Math.PI / 2).scale(1, 1.35, .8).translate(-.46, -.05, 0), wood);
  add(gun, new THREE.CapsuleGeometry(.028, .12, 5, 10).rotateZ(-.35).translate(-.2, -.15, 0), wood);
  gun.add(M.G.mesh(new THREE.BoxGeometry(.012, .07, .012).translate(1.02, .1, 0), dark)); gun.add(M.G.mesh(new THREE.TorusGeometry(.03, .006, 6, 16).rotateY(Math.PI / 2).translate(-.16, .16, 0), dark));
  if (legs) { for (const a of [.5, 2.6, -1.6]) { const e = V(Math.cos(a) * .48, -legs, Math.sin(a) * .48), g = new THREE.CylinderGeometry(.022, .026, e.length(), 10).translate(0, -e.length() / 2, 0).applyQuaternion(new THREE.Quaternion().setFromUnitVectors(V(0, -1, 0), e.clone().normalize())); add(group, g, dark); } add(group, new THREE.SphereGeometry(.06, 14, 10).translate(0, -.09, 0), dark); }
  // muzzle flash: a drawn star on three crossed planes
  const cv = document.createElement('canvas'); cv.width = cv.height = 256; { const c = cv.getContext('2d'), g = c.createRadialGradient(128, 128, 4, 128, 128, 124); g.addColorStop(0, '#fff'); g.addColorStop(.25, '#ffe9a0'); g.addColorStop(.55, 'rgba(255,150,40,.75)'); g.addColorStop(1, 'rgba(255,90,10,0)'); c.fillStyle = g; c.beginPath(); for (let i = 0; i < 18; i++) { const a = i / 18 * 6.283, r = i % 2 ? 46 : 122 - 34 * h(i, 3); c.lineTo(128 + Math.cos(a) * r, 128 + Math.sin(a) * r); } c.fill(); }
  const ft = new THREE.CanvasTexture(cv); ft.colorSpace = THREE.SRGBColorSpace; const fm = additive(new THREE.MeshBasicMaterial({ map: ft, side: THREE.DoubleSide, color: new THREE.Color(5, 3.6, 1.8) })), flash = new THREE.Group(); gun.add(flash); flash.position.x = 1.28;
  for (const [ry, rx, sx] of [[0, 0, 1.5], [0, Math.PI / 2, 1.5], [Math.PI / 2, 0, 1]]) { const m = new THREE.Mesh(new THREE.PlaneGeometry(.75 * sx, .62), fm); m.rotation.set(rx, ry, 0); if (sx > 1) m.position.x = .22; m.renderOrder = 9; flash.add(m); }
  const pl = new THREE.PointLight('#ffb45a', 0, 7, 1.8); gun.add(pl); pl.position.set(1.4, .1, 0);
  const tr = new THREE.InstancedMesh(new THREE.CylinderGeometry(.013, .013, 1, 6).rotateZ(Math.PI / 2), additive(new THREE.MeshBasicMaterial({ color: new THREE.Color(7, 4.6, 1.6) })), tracers), cs = new THREE.InstancedMesh(new THREE.CylinderGeometry(.013, .013, .07, 8), M.brass(), 40); for (const m of [tr, cs]) { m.frustumCulled = false; ctx.scene.add(m); } cs.castShadow = true;
  const o = new THREE.Object3D(), api = { group, gun, muzzle: V(), gripR: V(), gripL: V(), set(t, { pos, yaw = 0, pitch = 0, shots = [], vel = 0, on = true }) {
    group.visible = tr.visible = cs.visible = on; if (!on) { pl.intensity = 0; return; }
    let last = -9; shots.forEach(s => { if (s <= t) last = Math.max(last, s); }); const age = t - last, kick = Math.exp(-age * 26), nshot = shots.filter(s => s <= t).length;
    group.position.set(...pos); group.rotation.set(0, -yaw, 0); gun.rotation.z = pitch + kick * .025; gun.position.x = -.055 * kick; pan.rotation.y = nshot * .39 + .39 * (1 - kick);
    const f = age < .055; flash.visible = f; pl.intensity = f ? 26 : 0; flash.scale.setScalar(.85 + .5 * h(nshot, 5)); flash.rotation.x = h(nshot, 6) * 6.28; group.updateMatrixWorld(true);
    gun.localToWorld(api.muzzle.set(1.2, 0, 0)); gun.localToWorld(api.gripR.set(-.2, -.15, .02)); gun.localToWorld(api.gripL.set(-.32, .0, -.03));
    const D = V(1, 0, 0).applyQuaternion(gun.getWorldQuaternion(new THREE.Quaternion())), S = V().crossVectors(D, V(0, 1, 0)); let a = 0, b = 0;
    for (let i = shots.length - 1; i >= 0; i--) { const g = t - shots[i]; if (g < 0) continue;
      if (g < .6 && a < tracers) { const d = D.clone().addScaledVector(S, (h(i, 7) - .5) * .09).addScaledVector(V(0, 1, 0), (h(i, 8) - .35) * .05).normalize(), dist = .3 + g * 95; o.position.copy(api.muzzle).addScaledVector(d, dist + 1.1); o.quaternion.setFromUnitVectors(V(1, 0, 0), d); o.scale.set(2.2, 1, 1); o.updateMatrix(); tr.setMatrixAt(a++, o.matrix); }
      if (g < .9 && b < 40) { const q = g, bx = V(pos[0] - vel * g, pos[1], pos[2]); o.position.copy(bx).addScaledVector(D, .05).addScaledVector(S, .1 + q * (1.3 + h(i, 9))).addScaledVector(V(0, 1, 0), q * (2 + h(i, 10)) - 4.9 * q * q); o.rotation.set(q * 20, i, q * 13); o.scale.setScalar(1.3); o.updateMatrix(); if (o.position.y > .02) cs.setMatrixAt(b++, o.matrix); } }
    tr.count = a; cs.count = b; tr.instanceMatrix.needsUpdate = cs.instanceMatrix.needsUpdate = true; } };
  return api;
}
export const burst = (a, b, rate = 9) => { const o = []; for (let t = a; t < b; t += 1 / rate) o.push(t); return o; };
