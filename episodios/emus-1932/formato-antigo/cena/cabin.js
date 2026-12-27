// sets/cabin.js (Mincemeat): the lunar module cabin, made for this episode: crinkled gold/silver foil walls, switch panels with lamps, small triangular windows, hoses.
// Room: x -3.4..3.4, z -20..-9, 4.2 m high (stylised and roomier than the real thing, so a vertical camera can frame three people and the panel). API: build(ctx, org) -> { group, setAlarm(k) }.
import * as THREE from 'three';
export async function build(ctx, org) {
  const rng = s => { let a = s; return () => (a = (a * 16807) % 2147483647) / 2147483647; }, r = rng(23);
  const G = new THREE.Group(); G.position.set(org[0], 0, org[2]); ctx.scene.add(G);
  const tex = (w, h, draw, rep) => { const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; t.wrapS = t.wrapT = THREE.RepeatWrapping; if (rep) t.repeat.set(...rep); return t; };
  const M = (c, ro = .7, m = 0, o = {}) => new THREE.MeshStandardMaterial({ color: c, roughness: ro, metalness: m, ...o });
  const box = (w, h, d, m, x, y, z) => { const o = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m); o.position.set(x, y, z); o.castShadow = o.receiveShadow = true; G.add(o); return o; };
  const foilT = tex(512, 512, (g, w, h) => { g.fillStyle = '#9a3b2a'; g.fillRect(0, 0, w, h); for (let k = 0; k < 1400; k++) { const x = r() * w, y = r() * h, l = 12 + r() * 40, a = r() * 6.28; g.strokeStyle = r() < .5 ? 'rgba(190,140,90,.3)' : 'rgba(80,60,20,.35)'; g.lineWidth = 1 + r() * 2; g.beginPath(); g.moveTo(x, y); g.lineTo(x + Math.cos(a) * l, y + Math.sin(a) * l); g.stroke(); }
    g.fillStyle = 'rgba(60,45,20,.5)'; for (let i = 0; i < 4; i++) g.fillRect(i * 128, 0, 3, h); }, [3, 1]);
  const wm = M('#ffffff', .75, .05, { map: foilT });
  box(7, 4.2, .2, wm, 0, 2.1, -20.1); box(7, 4.2, .2, wm, 0, 2.1, -8.9); box(.2, 4.2, 11.2, wm, -3.5, 2.1, -14.5); box(.2, 4.2, 11.2, wm, 3.5, 2.1, -14.5); box(7, .2, 11.2, M('#3d2a1a', .8, .05), 0, 4.3, -14.5);
  const fl = new THREE.Mesh(new THREE.PlaneGeometry(7, 11.2), M('#6a6e72', .6, .5)); fl.rotation.x = -Math.PI / 2; fl.position.set(0, 0, -14.5); fl.receiveShadow = true; G.add(fl);
  // switch panels on both side walls with lamps (instanced look via canvas), triangular windows
  const panT = tex(256, 512, (g, w, h) => { g.fillStyle = '#2a2d30'; g.fillRect(0, 0, w, h); for (let j = 0; j < 14; j++) for (let i = 0; i < 6; i++) { g.fillStyle = r() < .2 ? '#ff5a3a' : r() < .3 ? '#59e08a' : '#caa86a'; g.fillRect(16 + i * 38, 16 + j * 34, 14, 14); g.fillStyle = '#9aa0a6'; g.fillRect(20 + i * 38, 34 + j * 34, 6, 10); } });
  for (const sx of [-1, 1]) { const p = new THREE.Mesh(new THREE.PlaneGeometry(2.6, 2.4), new THREE.MeshStandardMaterial({ map: panT, roughness: .5, emissive: '#ffffff', emissiveMap: panT, emissiveIntensity: .5 })); p.position.set(sx * 3.38, 1.7, -17.2); p.rotation.y = -sx * Math.PI / 2; G.add(p);
    const w = new THREE.Mesh(new THREE.CircleGeometry(.55, 3), new THREE.MeshBasicMaterial({ color: '#0a1424' })); w.position.set(sx * 3.38, 2.6, -12.8); w.rotation.set(0, -sx * Math.PI / 2, sx * Math.PI / 2); G.add(w); }
  // hoses along the floor and ceiling
  const hoseM = M('#c8cdd2', .6, .2); for (const [x0, z0, x1, z1] of [[-3, -12, 2.8, -15], [3, -11, -2.5, -16.5]]) { const cv = new THREE.CatmullRomCurve3([new THREE.Vector3(x0, .12, z0), new THREE.Vector3((x0 + x1) / 2, .2, (z0 + z1) / 2 + .6), new THREE.Vector3(x1, .12, z1)]); const m = new THREE.Mesh(new THREE.TubeGeometry(cv, 24, .07, 8), hoseM); m.castShadow = true; G.add(m); }
  // lights
  const fill = new THREE.PointLight('#fff2d8', 24, 24, 2); fill.position.set(0, 3.8, -12.5); G.add(fill);
  const key = new THREE.SpotLight('#ffffff', 230, 0, 1.2, .8, 2); key.position.set(0, 3.9, -11); key.target.position.set(0, 1, -18); key.castShadow = true; key.shadow.mapSize.set(2048, 2048); key.shadow.bias = -.0004; key.shadow.normalBias = .02; G.add(key, key.target);
  const redA = new THREE.PointLight('#ff2a1a', 0, 14, 2); redA.position.set(-2.6, 3.4, -16); const redB = redA.clone(); redB.position.set(2.6, 3.4, -16); G.add(redA, redB);
  const lampM = new THREE.MeshStandardMaterial({ color: '#400', emissive: '#ff1a10', emissiveIntensity: 0 }); for (const x of [-2.8, 2.8]) { const l = new THREE.Mesh(new THREE.SphereGeometry(.16, 16, 12), lampM); l.position.set(x, 3.9, -19.6); G.add(l); }
  return { group: G, setAlarm(k) { redA.intensity = redB.intensity = 60 * k; lampM.emissiveIntensity = 3.5 * k; } };
}
