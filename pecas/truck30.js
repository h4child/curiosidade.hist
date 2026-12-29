// props/truck30.js: a cartoon open army truck of about 1930: long bonnet, round headlamps, swept wings, open cab, wooden flatbed with side boards.
//   build(ctx) → { group, set({ pos, yaw, dist, t, shake }), P(x, y, z) → world point, BED (floor height), SEAT }. Front = +X, origin on the ground between the axles. Length ≈ 5 m.
import * as THREE from 'three';
import * as M from '../kit/mat.js';
const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z);
export const BED = 1.02, SEAT = [.18, .95, .36];
export async function build(ctx, { numero = '1932' } = {}) {
  const group = new THREE.Group(), body = new THREE.Group(); ctx.scene.add(group); group.add(body);
  const pnt = M.paint('#5f7040', { rough: .4 }), pntD = M.paint('#46552f', { rough: .45 }), blk = M.paint('#24242a', { rough: .45 }), chrome = M.steel(.22), wood = M.timber('#a8713f', { tile: .9 }), lea = M.paint('#6b3d22', { rough: .5 }), tyre = M.matte('#26252a', .92), ink = new THREE.MeshBasicMaterial({ color: '#1d1722', side: THREE.BackSide });
  ink.onBeforeCompile = s => { s.vertexShader = s.vertexShader.replace('#include <begin_vertex>', 'vec3 transformed = position + normalize(normal) * .014;'); };
  const add = (g, m, ol = true, p = body) => { const a = M.G.mesh(g, m); p.add(a); if (ol) a.add(new THREE.Mesh(g, ink)); return a; };
  add(M.G.rbox(4.7, .14, .74, .03).translate(-.1, .62, 0), blk);
  // bonnet (tapered) and radiator
  { const s = new THREE.Shape(); s.moveTo(-.44, 0); s.lineTo(-.44, .4); s.quadraticCurveTo(-.42, .68, 0, .7); s.quadraticCurveTo(.42, .68, .44, .4); s.lineTo(.44, 0); const g = new THREE.ExtrudeGeometry(s, { depth: 1.15, bevelEnabled: true, bevelSize: .03, bevelThickness: .03, bevelSegments: 3, steps: 1, curveSegments: 16 }).rotateY(Math.PI / 2), p = g.attributes.position; for (let i = 0; i < p.count; i++) { const u = p.getX(i) / 1.15; p.setZ(i, p.getZ(i) * (1.08 - .24 * u)); p.setY(i, p.getY(i) * (1.06 - .1 * u)); } g.computeVertexNormals(); add(g.translate(.72, .72, 0), pnt); }
  add(M.G.rbox(.1, .78, .74, .05).translate(1.94, 1.06, 0), chrome); add(M.G.rbox(.05, .64, .6, .03).translate(1.98, 1.05, 0), blk, false); for (let i = 0; i < 9; i++) add(new THREE.CylinderGeometry(.011, .011, .62, 8).translate(2.01, 1.05, -.26 + i * .065), chrome, false);
  add(M.G.lathe([[0, 0], [.05, 0], [.05, .03], [.025, .06], [.04, .1], [0, .12]], 18).translate(1.94, 1.45, 0), chrome);
  for (let i = 0; i < 8; i++) for (const s of [-1, 1]) add(M.G.rbox(.03, .3, .02, .008).translate(.95 + i * .1, 1.03, s * (.475 - i * .011)), pntD, false);
  for (const s of [-1, 1]) { add(M.G.lathe([[0, -.14], [.07, -.13], [.15, -.03], [.165, .03], [.165, .05]], 26).rotateZ(-Math.PI / 2).translate(2.0, 1.2, s * .56), pntD); add(new THREE.SphereGeometry(.15, 20, 10, 0, 6.283, 0, Math.PI / 2).scale(1, .35, 1).rotateZ(-Math.PI / 2).translate(2.04, 1.2, s * .56), M.paint('#fff4cf', { rough: .1, env: 1.2 }), false);
    // front wing: a swept band over the wheel, running board and rear wing
    const wing = (cx, a0, a1, r, tail) => { const pts = []; for (let i = 0; i <= 14; i++) { const a = a0 + (a1 - a0) * i / 14; pts.push([cx + Math.cos(a) * r, .47 + Math.sin(a) * r]); } if (tail) pts.push(...tail); const w = .34, pos = [], idx = []; pts.forEach(([x, y], i) => { for (const [dz, dy] of [[-w / 2, -.05], [-w / 2 + .05, .0], [w / 2 - .05, .0], [w / 2, -.05], [w / 2 - .04, -.05], [-w / 2 + .04, -.05]]) pos.push(x, y + dy, dz); if (i) for (let k = 0; k < 6; k++) { const a = (i - 1) * 6 + k, b = (i - 1) * 6 + (k + 1) % 6; idx.push(a, b, a + 6, b, b + 6, a + 6); } }); const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx); const q = g.toNonIndexed(); q.computeVertexNormals(); return q.translate(0, 0, s * .8); };
    const m = M.paint('#46552f', { rough: .4 }).clone(); m.side = THREE.DoubleSide; add(wing(1.52, .15, 2.75, .56, [[.8, .5], [.6, .46], [-.4, .46]]), m, false); add(wing(-1.5, .3, 2.84, .55), m, false); }
  // open cab: dashboard, windscreen frame, seat, wheel, back wall, roof canvas on hoops
  add(M.G.rbox(.12, .5, 1.24, .05).translate(.68, 1.32, 0), pnt); for (const s of [-1, 1]) { add(M.G.rbox(.05, .66, .05, .02).rotateZ(.12).translate(.62, 1.86, s * .56), pntD); add(M.G.rbox(.95, .34, .05, .03).translate(.18, 1.0, s * .6), pnt); } add(M.G.rbox(.05, .05, 1.17, .02).translate(.58, 2.18, 0), pntD);
  add(M.G.rbox(.46, .16, 1.1, .05).translate(.12, .98, 0), lea); add(M.G.rbox(.12, .56, 1.1, .05).rotateZ(.1).translate(-.18, 1.3, 0), lea); add(new THREE.TorusGeometry(.19, .018, 8, 28).rotateY(Math.PI / 2).rotateZ(-.5).translate(.42, 1.42, .32), blk);
  // flatbed
  add(M.G.boxUV(M.G.rbox(2.55, .1, 1.72, .02).translate(-1.55, BED - .05, 0)), wood); for (const s of [-1, 1]) for (const y of [.13, .32]) add(M.G.boxUV(M.G.rbox(2.55, .13, .04, .012).translate(-1.55, BED + y, s * .85)), wood); for (const x of [-2.8, -.32]) for (const y of [.13, .32]) add(M.G.boxUV(M.G.rbox(.04, .13, 1.66, .012).translate(x, BED + y, 0)), wood);
  for (const x of [-2.78, -1.95, -1.15, -.34]) for (const s of [-1, 1]) add(M.G.rbox(.06, .5, .05, .012).translate(x, BED + .2, s * .885), pntD);
  // white star-less army number on the door
  const cv = document.createElement('canvas'); cv.width = 256; cv.height = 96; { const c = cv.getContext('2d'); c.font = '800 74px CapFont, Montserrat, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = '#f3ecd6'; c.fillText(numero, 128, 50); } const tx = new THREE.CanvasTexture(cv); tx.colorSpace = THREE.SRGBColorSpace;
  { const m = new THREE.Mesh(new THREE.PlaneGeometry(.6, .22), new THREE.MeshStandardMaterial({ map: tx, transparent: true, alphaTest: .4, roughness: .6 })); m.position.set(.18, 1.0, .63); body.add(m); }
  // wheels
  const wheels = [], R = .47; for (const x of [1.52, -1.5]) for (const s of [-1, 1]) { const w = new THREE.Group(); w.position.set(x, R, s * .8); group.add(w); wheels.push(w); add(new THREE.TorusGeometry(R - .085, .085, 14, 36), tyre, true, w); add(new THREE.TorusGeometry(R - .17, .022, 8, 32), pnt, false, w); add(new THREE.CylinderGeometry(.09, .09, .16, 18).rotateX(Math.PI / 2), pnt, true, w); for (let i = 0; i < 12; i++) add(M.G.rbox(.3, .035, .035, .01).translate(.2, 0, 0).rotateZ(i / 12 * 6.283), pnt, false, w);
    for (let i = 0; i < 26; i++) { const a = i / 26 * 6.283; add(M.G.rbox(.03, .05, .12, .008).translate(0, R - .008, 0).rotateZ(a), tyre, false, w); } }
  const q = V(); return { group, body, set({ pos, yaw = 0, dist = 0, t = 0, shake = 0 }) { group.position.set(...pos); group.rotation.y = -yaw; for (const w of wheels) w.rotation.z = -dist / R; body.position.y = shake * (.035 * Math.sin(t * 19) + .022 * Math.sin(t * 31 + 1)); body.rotation.z = shake * (.014 * Math.sin(t * 13 + .7) + .008 * Math.sin(t * 23)); body.rotation.x = shake * .014 * Math.sin(t * 16 + 2); group.updateMatrixWorld(true); },
    P: (x, y, z) => body.localToWorld(q.set(x, y, z)).clone() };
}
