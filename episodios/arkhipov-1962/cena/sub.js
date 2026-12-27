// sets/sub.js (Arkhipov 1962): the central post of a Soviet diesel submarine: dark green-grey riveted steel, ceiling pipes, valve wheels, red emergency lights, grating floor.
// Room: x -6..6, z -20..-5 (local), 3.8 m high. API: build(ctx, org) -> { group, setAlarm(k) }.
import * as THREE from 'three';
export async function build(ctx, org) {
  const rng = s => { let a = s; return () => (a = (a * 16807) % 2147483647) / 2147483647; }, r = rng(11);
  const G = new THREE.Group(); G.position.set(org[0], 0, org[2]); ctx.scene.add(G);
  const tex = (w, h, draw, rep) => { const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; t.wrapS = t.wrapT = THREE.RepeatWrapping; if (rep) t.repeat.set(...rep); return t; };
  const M = (c, ro = .7, m = 0, o = {}) => new THREE.MeshStandardMaterial({ color: c, roughness: ro, metalness: m, ...o });
  const box = (w, h, d, m, x, y, z) => { const o = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m); o.position.set(x, y, z); o.castShadow = o.receiveShadow = true; G.add(o); return o; };
  const cyl = (rad, len, m, x, y, z, axis = 'x') => { const o = new THREE.Mesh(new THREE.CylinderGeometry(rad, rad, len, 20), m); o.position.set(x, y, z); if (axis === 'x') o.rotation.z = Math.PI / 2; if (axis === 'z') o.rotation.x = Math.PI / 2; o.castShadow = o.receiveShadow = true; G.add(o); return o; };
  const steelT = tex(512, 512, (g, w, h) => { g.fillStyle = '#566259'; g.fillRect(0, 0, w, h); for (let k = 0; k < 900; k++) { g.fillStyle = `rgba(20,28,22,${r() * .12})`; g.fillRect(r() * w, r() * h, 1 + r() * 18, 1 + r() * 3); }
    g.fillStyle = 'rgba(15,20,16,.55)'; for (let i = 0; i <= 4; i++) g.fillRect(i * 128, 0, 4, h); for (let y = 0; y < h; y += 128) g.fillRect(0, y, w, 4);
    g.fillStyle = '#7d887f'; for (let i = 0; i < 4; i++) for (let y = 10; y < h; y += 22) { g.beginPath(); g.arc(i * 128 + 16, y, 3, 0, 7); g.fill(); g.beginPath(); g.arc(i * 128 + 112, y, 3, 0, 7); g.fill(); }
    g.fillStyle = 'rgba(120,70,40,.18)'; for (let k = 0; k < 40; k++) g.fillRect(r() * w, r() * h, 3, 40 + r() * 80); }, [4, 1]);
  const wm = M('#ffffff', .8, .2, { map: steelT });
  box(12, 3.8, .2, wm, 0, 1.9, -20.1); box(12, 3.8, .2, wm, 0, 1.9, -4.9); box(.2, 3.8, 15, wm, -6.1, 1.9, -12.5); box(.2, 3.8, 15, wm, 6.1, 1.9, -12.5); box(12, .2, 15, M('#3a423c', .8, .2), 0, 3.85, -12.5);
  const gratT = tex(256, 256, (g, w, h) => { g.fillStyle = '#2a2f2b'; g.fillRect(0, 0, w, h); g.strokeStyle = '#6b746c'; g.lineWidth = 6; for (let i = 0; i <= 8; i++) { g.beginPath(); g.moveTo(i * 32, 0); g.lineTo(i * 32, h); g.stroke(); g.beginPath(); g.moveTo(0, i * 32); g.lineTo(w, i * 32); g.stroke(); } }, [4, 5]);
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(12, 15), M('#ffffff', .6, .3, { map: gratT })); floor.rotation.x = -Math.PI / 2; floor.position.set(0, 0, -12.5); floor.receiveShadow = true; G.add(floor);
  // ceiling pipes and valve wheels
  const pipeM = M('#8a5a3a', .55, .5), pipeB = M('#4a6a82', .55, .5), pipeR = M('#9a2a22', .55, .4);
  for (const [y, z, m, rad] of [[3.55, -19.2, pipeM, .12], [3.4, -18.7, pipeB, .09], [3.6, -9, pipeR, .1], [3.45, -14, pipeM, .14]]) cyl(rad, 12, m, 0, y, z, 'x');
  for (const x of [-5.2, 5.2]) cyl(.1, 3.8, pipeB, x, 1.9, -19.7, 'y');
  const wheelM = M('#c0382a', .45, .5); for (const [x, y] of [[-4.9, 1.5], [-3.8, 2.2], [4.3, 1.4], [5.2, 2.3], [-1.0, 3.0]]) { const t = new THREE.Mesh(new THREE.TorusGeometry(.2, .03, 8, 20), wheelM); t.position.set(x, y, -19.9); G.add(t); for (let k = 0; k < 3; k++) { const s = new THREE.Mesh(new THREE.BoxGeometry(.4, .03, .03), wheelM); s.position.set(x, y, -19.9); s.rotation.z = k * Math.PI / 3; G.add(s); } }
  // hatches and gauges on side walls
  for (const sx of [-1, 1]) { const h = new THREE.Mesh(new THREE.TorusGeometry(.62, .07, 10, 28), M('#6a746b', .5, .5)); h.position.set(sx * 5.95, 1.35, -12); h.rotation.y = Math.PI / 2; G.add(h); const d = new THREE.Mesh(new THREE.CircleGeometry(.6, 28), M('#3c453f', .7, .4)); d.position.set(sx * 5.97, 1.35, -12); d.rotation.y = -sx * Math.PI / 2; G.add(d);
    for (let i = 0; i < 3; i++) { const gg = new THREE.Mesh(new THREE.CircleGeometry(.16, 22), new THREE.MeshBasicMaterial({ color: '#f3e8c8' })); gg.position.set(sx * 5.97, 2.4, -17 + i * 1.0); gg.rotation.y = -sx * Math.PI / 2; G.add(gg); } }
  // lights: dim cold fill + red emergency that pulses with the alarm
  const fill = new THREE.PointLight('#9fb8c8', 26, 24, 2); fill.position.set(0, 3.5, -11); G.add(fill);
  const key = new THREE.SpotLight('#ffe6c0', 220, 0, 1.2, .8, 2); key.position.set(0, 3.5, -12.5); key.target.position.set(0, 1, -18); key.castShadow = true; key.shadow.mapSize.set(2048, 2048); key.shadow.bias = -.0004; key.shadow.normalBias = .02; G.add(key, key.target);
  const redA = new THREE.PointLight('#ff2a1a', 0, 14, 2); redA.position.set(-3.5, 3.2, -16.5); const redB = redA.clone(); redB.position.set(3.5, 3.2, -16.5); G.add(redA, redB);
  const lampM = new THREE.MeshStandardMaterial({ color: '#400', emissive: '#ff1a10', emissiveIntensity: 0 }); for (const x of [-5, 5]) { const l = new THREE.Mesh(new THREE.SphereGeometry(.18, 16, 12), lampM); l.position.set(x, 3.4, -19.5); G.add(l); }
  return { group: G, setAlarm(k) { redA.intensity = redB.intensity = 70 * k; lampM.emissiveIntensity = 3.5 * k; } };
}
