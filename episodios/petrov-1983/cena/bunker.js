// sets/bunker.js (Petrov 1983): the control room of the early-warning bunker, built for this episode in the engine's style (canvas textures, emissive strips, real lights).
// Room: x -6..6, z -20..-5 (local), 4.2 m high, the wall screen is on z = -20. Rows of mainframe cabinets with blinking lamps on both side walls, a linoleum floor, ceiling strip lights.
import * as THREE from 'three';
export async function build(ctx, org) {
  const { util } = ctx, rng = util.rng || (s => { let a = s; return () => (a = (a * 16807) % 2147483647) / 2147483647; });
  const G = new THREE.Group(); G.position.set(org[0], 0, org[2]); ctx.scene.add(G);
  const tex = (w, h, draw, rep) => { const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; t.wrapS = t.wrapT = THREE.RepeatWrapping; if (rep) t.repeat.set(...rep); return t; };
  const M = (c, r = .8, m = 0, o = {}) => new THREE.MeshStandardMaterial({ color: c, roughness: r, metalness: m, ...o });
  const box = (w, h, d, m, x, y, z, cast = true) => { const o = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m); o.position.set(x, y, z); o.castShadow = cast; o.receiveShadow = true; G.add(o); return o; };
  const r = rng(7);
  // floor: dark-green and cream linoleum squares, worn
  const floorT = tex(256, 256, (g, w, h) => { for (let j = 0; j < 4; j++) for (let i = 0; i < 4; i++) { g.fillStyle = (i + j) % 2 ? '#8a9a86' : '#c8c3a8'; g.fillRect(i * 64, j * 64, 64, 64); } for (let k = 0; k < 500; k++) { g.fillStyle = `rgba(40,40,30,${.05 + r() * .08})`; g.fillRect(r() * w, r() * h, 2 + r() * 8, 1 + r() * 2); } }, [3, 4]);
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(12, 15), M('#ffffff', .55, 0, { map: floorT })); floor.rotation.x = -Math.PI / 2; floor.position.set(0, 0, -12.5); floor.receiveShadow = true; G.add(floor);
  // walls: pale green paint with a dark lower band and panel seams; ceiling: grey with strip lights
  const wallT = tex(512, 512, (g, w, h) => { g.fillStyle = '#b9c8b4'; g.fillRect(0, 0, w, h); g.fillStyle = '#4c5a4a'; g.fillRect(0, h * .62, w, h * .38); g.fillStyle = '#e9efe3'; g.fillRect(0, h * .615, w, 5); for (let k = 0; k < 700; k++) { g.fillStyle = `rgba(30,40,30,${r() * .06})`; g.fillRect(r() * w, r() * h, 1 + r() * 14, 1 + r() * 3); } g.fillStyle = 'rgba(60,70,60,.35)'; for (let i = 0; i <= 4; i++) g.fillRect(i * 128, 0, 3, h); }, [4, 1]);
  const wm = M('#ffffff', .85, 0, { map: wallT });
  box(12, 4.2, .2, wm, 0, 2.1, -20.1); box(12, 4.2, .2, wm, 0, 2.1, -4.9); box(.2, 4.2, 15, wm, -6.1, 2.1, -12.5); box(.2, 4.2, 15, wm, 6.1, 2.1, -12.5);
  box(12, .2, 15, M('#8e969a', .9), 0, 4.3, -12.5);
  // ceiling strip lights (emissive) and real lights
  for (const z of [-18, -14.5, -11, -7.5]) for (const x of [-3, 3]) { box(.3, .06, 2.4, new THREE.MeshBasicMaterial({ color: new THREE.Color(5, 5.4, 5) }), x, 4.18, z, false); }
  const key = new THREE.SpotLight('#fff3dc', 260, 0, 1.15, .7, 2); key.position.set(0, 4.0, -13.5); key.target.position.set(0, 1, -18); key.castShadow = true; key.shadow.mapSize.set(2048, 2048); key.shadow.bias = -.0004; key.shadow.normalBias = .02; G.add(key, key.target);
  const fillL = new THREE.PointLight('#cfe0ff', 22, 22, 2); fillL.position.set(0, 3.7, -9); G.add(fillL);
  const fillB = new THREE.PointLight('#fff0d8', 16, 16, 2); fillB.position.set(0, 3.5, -17.6); G.add(fillB);
  // mainframe cabinets on both side walls: tall grey cabinets with tape reels, lamp panels (a few blink)
  const cabT = tex(256, 512, (g, w, h) => { g.fillStyle = '#9aa3a0'; g.fillRect(0, 0, w, h); g.fillStyle = '#6f7774'; g.fillRect(0, 0, w, 10); g.fillRect(0, h - 14, w, 14);
    for (let k = 0; k < 2; k++) { g.fillStyle = '#23272a'; g.beginPath(); g.arc(64 + k * 128, 110, 44, 0, 7); g.fill(); g.fillStyle = '#d7dad6'; g.beginPath(); g.arc(64 + k * 128, 110, 18, 0, 7); g.fill(); }
    g.fillStyle = '#1b1e20'; g.fillRect(24, 200, 208, 120); for (let j = 0; j < 6; j++) for (let i = 0; i < 12; i++) { g.fillStyle = r() < .4 ? '#ff6a3a' : r() < .5 ? '#ffd25a' : '#3a2a22'; g.fillRect(34 + i * 16.5, 212 + j * 17, 9, 9); }
    g.fillStyle = '#c9cdc9'; g.fillRect(24, 350, 208, 90); g.fillStyle = '#394043'; for (let i = 0; i < 6; i++) g.fillRect(36 + i * 34, 362, 22, 30); }, null);
  for (const sx of [-1, 1]) for (let i = 0; i < 6; i++) { const z = -19 + i * 2.3; box(.9, 2.3, 1.7, M('#ffffff', .6, .1, { map: cabT }), sx * 5.4, 1.15, z); const lamp = new THREE.PointLight('#ff6a3a', 1.2, 3, 2); lamp.position.set(sx * 4.8, 1.5, z); G.add(lamp); }
  // wall clock and the poster
  const clockT = tex(256, 256, (g, w, h) => { g.fillStyle = '#f2f0e6'; g.beginPath(); g.arc(128, 128, 120, 0, 7); g.fill(); g.strokeStyle = '#222'; g.lineWidth = 10; g.stroke(); g.lineWidth = 6; for (let k = 0; k < 12; k++) { const a = k * Math.PI / 6; g.beginPath(); g.moveTo(128 + Math.cos(a) * 100, 128 + Math.sin(a) * 100); g.lineTo(128 + Math.cos(a) * 112, 128 + Math.sin(a) * 112); g.stroke(); } g.lineWidth = 9; g.beginPath(); g.moveTo(128, 128); g.lineTo(128, 56); g.stroke(); g.beginPath(); g.moveTo(128, 128); g.lineTo(176, 150); g.stroke(); });
  const clk = new THREE.Mesh(new THREE.CircleGeometry(.4, 40), new THREE.MeshBasicMaterial({ map: clockT })); clk.position.set(-3.6, 3.4, -19.95); G.add(clk);
  return { group: G };
}
