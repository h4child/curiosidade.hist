// film.js: pilot of "A Guerra das Emas" (Australia, 1932): five places and shots, all outdoors, the story happens in the world (no panel).
//   1 gun nest on the road, birds storm past · 2 the pack runs the gunners down · 3 the major laughs, an emu takes his hat · 4 the heads rise out of the wheat · 5 the truck chase.
import * as THREE from 'three';
import * as L from './core/layout.js';
import { spline, place, seg, ss, focusTrack, focus } from './core/cam.js';
import * as R6 from './cast/figure.js';
import * as A from './cast/acting.js';
import { MAJOR, GUNNER, LOADER, DRIVER } from './cast/aussie.js';
import { flock, STRIDE } from './props/emu.js';
import { build as lewis, burst } from './props/lewis.js';
import { build as truck, BED, SEAT } from './props/truck30.js';
import { impact, trail } from './kit/dust.js';
import * as M from './kit/mat.js';

const V = (x, y, z) => new THREE.Vector3(x, y, z), T = L.T, lerp = (a, b, u) => a + (b - a) * u, clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const h = (i, k = 0) => { const s = Math.sin(i * 127.1 + k * 311.7) * 43758.5453; return s - Math.floor(s); };
const C2 = T(3) - .03, C3 = T(8) - .08, C4 = T(15) - .1, C5 = T(21) - .05, END = L.DUR, N = Math.PI / 2;

function hatMesh() {   // the major's felt hat as a real object (it changes heads)
  const g = new THREE.Group(), felt = M.matte('#b3925c', .9), ink = new THREE.MeshBasicMaterial({ color: '#1d1722', side: THREE.BackSide }); ink.onBeforeCompile = s => { s.vertexShader = s.vertexShader.replace('#include <begin_vertex>', 'vec3 transformed = position + normalize(normal) * .012;'); };
  const add = (q, m) => { const a = M.G.mesh(q, m); a.add(new THREE.Mesh(q, ink)); g.add(a); };
  add(M.G.lathe([[0, -.012], [.3, -.03], [.385, -.005], [.385, .008], [.3, -.008], [.21, .012], [.2, .14], [.165, .2], [.08, .2], [0, .175]], 40), felt); g.add(M.G.mesh(M.G.lathe([[.214, .012], [.21, .062], [.2, .062], [.2, .012]], 40), M.matte('#c8283a', .8))); return g;
}

export async function build(ctx) {
  await import('./world/states_war.js');
  const W = await (await import('./sets/steppe.js')).build(ctx), sky = await (await import('./world/sky_simple.js')).build(ctx), ST = 'steppe_summer';
  ctx.setState(ST, false, true); sky.set('summer'); sky.bake(ST); ctx.setState(ST, false, true); W.set({ season: 'summer', t: 0 });
  { const [a, b, k] = ctx.L.STATES[ST].hemi; ctx.scene.add(new THREE.HemisphereLight(a, b, k)); }
  const birds = flock(ctx, { n: 64 }), gun = await lewis(ctx), gun2 = await lewis(ctx, { legs: .92 }), trk = await truck(ctx), hat = hatMesh(); ctx.scene.add(hat);
  // sandbag nest
  const nest = new THREE.Group(); ctx.scene.add(nest); { const L0 = [], pw = (v, e) => Math.sign(v) * Math.pow(Math.abs(v), e), bag = (() => { const g = new THREE.SphereGeometry(1, 20, 12), p = g.attributes.position; for (let i = 0; i < p.count; i++) p.setXYZ(i, pw(p.getX(i), .6) * .33, pw(p.getY(i), .75) * .095, pw(p.getZ(i), .65) * .18); g.computeVertexNormals(); return g; })();
    for (const [x0, z0, x1, z1, rows] of [[.95, -1.5, .95, 1.15, 4], [.9, 1.25, -.7, 1.75, 3], [.9, -1.6, -.8, -2.0, 3]]) { const len = Math.hypot(x1 - x0, z1 - z0), n = Math.round(len / .6); for (let r = 0; r < rows; r++) for (let i = 0; i < n - r % 2; i++) { const u = (i + .5 + (r % 2) * .5) / n; L0.push([lerp(x0, x1, u) + .05 * (h(i + r * 9 + z0 * 7) - .5), .085 + r * .158, lerp(z0, z1, u), -Math.atan2(z1 - z0, x1 - x0) + .16 * (h(i, r + z0) - .5), h(i * 3 + r, z0)]); } }
    const im = (m, sh) => { const q = new THREE.InstancedMesh(bag, m, L0.length), o = new THREE.Object3D(); q.frustumCulled = false; q.castShadow = q.receiveShadow = sh; L0.forEach(([x, y, z, r, k], i) => { o.position.set(x, y, z); o.rotation.set(0, r, (k - .5) * .1); o.updateMatrix(); q.setMatrixAt(i, o.matrix); if (sh) q.setColorAt(i, new THREE.Color('#d3b88a').multiplyScalar(.82 + .3 * k)); }); nest.add(q); };
    im(new THREE.MeshStandardMaterial({ roughness: .95 }), true); { const k = new THREE.MeshBasicMaterial({ color: '#1d1722', side: THREE.BackSide }); k.onBeforeCompile = s => { s.vertexShader = s.vertexShader.replace('#include <begin_vertex>', 'vec3 transformed = position + normalize(normal) * .011;'); }; im(k, false); }
    for (const [x, z, r] of [[-1.3, 1.0, .3], [-1.75, -.9, -.2]]) { const b = M.G.mesh(M.G.boxUV(M.G.rbox(.62, .32, .4, .02)), M.timber('#7d8a4a', { tile: .8 }), x, .16, z, 0, r, 0); nest.add(b); } }
  const gn = R6.make(ctx, GUNNER), ld = R6.make(ctx, LOADER), mj = R6.make(ctx, MAJOR), dr = R6.make(ctx, DRIVER), all = [gn, ld, mj, dr];
  const xt = (keys, seed) => { const k = R6.exprTrack(keys, seed); return t => k(t); };
  const eG = xt([[0, 'effort'], [.95, 'scared'], [C2, 'yell'], [C2 + .75, 'scared'], [C5, 'effort'], [T(23), 'worry'], [T(27), 'scared']], 2), eL = xt([[0, 'yell'], [.8, 'scared'], [C2 + .6, 'scared'], [C5, 'yell'], [T(26), 'scared']], 5), eM = xt([[C3, 'laugh'], [T(11), 'smug'], [T(14) + .12, 'laugh'], [T(14) + .27, 'surprise', .06], [C5, 'yell']], 3), eD = xt([[C5, 'effort'], [T(26), 'surprise'], [T(27), 'scared']], 9);
  const dst = impact(ctx, { max: 26, per: 10, col: '#d9b27c' }), dust = trail(ctx, { n: 1500, col: '#e0bd8a', solids: 200 });
  const draw = (p, S, e, t, talk = 0, seed = 0) => { const q = e(t); let E = q.E; if (talk) E = { ...E, ...R6.talkE(t, 1, seed), squint: 0 }; p.draw({ ...S, E: S.Eo ? { ...E, ...S.Eo } : E, sq: S.sq ?? q.sq }, { t }); };

  // ── cameras (one spline per shot; every one of them moves) ──
  const cams = [
    [0, spline([[0, 4.7, 1.15, 3.5, .15, 1.12, -.15, 49], [C2 * .6, 3.7, 1.12, 3.15, .05, 1.12, -.1, 50], [C2, 3.2, 1.35, 3.0, 0, 1.15, -.1, 53]], true)],
    [C2, spline([[C2, -3.3, 1.9, 1.0, 9, .9, -1.0, 54], [C2 + .85, -4.5, 1.4, 1.35, 4, 1.15, -.5, 55], [C3, -10.5, 1.1, 1.35, -2, 1.45, -.1, 57]], true)],
    [C3, spline([[C3, -55.6, 1.25, 6.6, -58.4, 1.5, 1.6, 45], [T(11), -56.7, 1.5, 5.5, -58.2, 1.6, 2.2, 43], [C4, -57.6, 1.75, 5.35, -58.0, 1.85, 2.3, 44]], true)],
    [C4, spline([[C4, 37.75, 2.25, -6.5, 37.0, 2.22, -9.4, 40], [T(18), 38.1, 2.4, -5.6, 37.0, 2.05, -9.6, 46], [C5, 38.9, 3.3, -2.9, 36.9, 1.35, -11, 55]], true)],
  ];
  const tx = t => 70 + 9.5 * (t - C5), rel = spline([[C5, 4.3, .62, 3.5, -.2, 1.45, -.2, 58], [T(23), 5.6, .95, 4.3, .2, 1.45, -.1, 52], [T(26), 6.5, 1.2, 4.7, .7, 1.45, 0, 49], [T(29), 7.0, 1.55, 4.9, 1.6, 1.55, .7, 50], [END, 7.7, 1.8, 4.2, 4.1, 1.8, 1.9, 54]], true);
  const shot = t => t < C2 ? 0 : t < C3 ? 1 : t < C4 ? 2 : t < C5 ? 3 : 4;
  const camAt = t => { const s = shot(t); if (s < 4) return cams[s][1](t); const c = rel(t), x = tx(t); return [c[0] + x, c[1], c[2], c[3] + x, c[4], c[5], c[6]]; };
  const jolt = (t, C) => { const s = shot(t), k = s === 0 ? .016 : s === 1 ? .03 * ss(seg(t, C2 + .7, C3)) + .008 : s === 4 ? .02 : .003, n = (a, f) => Math.sin(t * f + a) * .6 + Math.sin(t * f * 1.7 + a * 3) * .4; return [C[0], C[1] + n(1, 31) * k, C[2] + n(2, 27) * k, C[3], C[4] + n(3, 29) * k * 1.4, C[5] + n(4, 23) * k * 1.4, C[6]]; };

  // ── birds of each shot ──
  const run = (p, dir, v, t, o = {}) => ({ p, yaw: Math.atan2(dir[1], dir[0]), run: 1, ph: (o.d0 ?? 0) + v * t / STRIDE / (o.s ?? 1), lid: .7, ...o });
  const jumpY = (x, a, b, hh) => x > a || x < b ? 0 : hh * Math.sin(Math.PI * (a - x) / (a - b));
  const herd = {
    0: t => { const o = []; for (let i = 0; i < 26; i++) { const x = 6 - 52 * h(i, 1) - 8.5 * (t - .4) + (i % 3) * 4, z = i % 4 ? -3.2 - 9 * h(i, 2) : -2.7; if (x < 3.4 || z < -4.5) o.push(run([x, z < -3.6 ? .12 : 0, z], [-1, .05], 8.5, t, { d0: h(i, 3), s: 1.0 + .16 * h(i, 4), neck: .55 + .3 * h(i, 5) })); }
      const xa = 2.4 - 8.8 * (t - .78); if (xa < 8) o.push(run([xa, jumpY(xa, 2.6, -2.2, .55), 1.15 + .02 * xa], [-1, .02], 8.8, t, { s: 1.12, neck: .7, jaw: .8, hy: .5 })); const xb = 1.6 - 8.8 * (t - 1.28); if (xb < 9) o.push(run([xb, jumpY(xb, 3.0, -3.0, 1.0), -.95], [-1, 0], 8.8, t, { d0: .4, s: 1.14, neck: .8, jaw: 1 })); return o; },
    1: t => { const o = [], u = t - C2; for (let i = 0; i < 46; i++) { const row = Math.floor(i / 5), z0 = (i % 5 - 2) * 1.55 + (h(i, 6) - .5) * .9, x = 10.5 + row * 2.6 + h(i, 7) * 1.9 - 8.9 * u, s = 1.02 + .18 * h(i, 8); const y = Math.abs(z0) < 2.1 ? jumpY(x, 2.4, -1.2, 1.0 + .25 * h(i, 9)) : 0; o.push(run([x, y, z0 + .05 * Math.sin(t * 3 + i)], [-1, .06 * (h(i, 10) - .5)], 9.6, t, { d0: h(i, 11), s, neck: .5 + .4 * h(i, 12), jaw: h(i, 13) > .5 ? .5 + .5 * Math.sin(t * 9 + i) : 0, hy: .3 * (h(i, 14) - .5), lid: .8 })); }
      for (let i = 0; i < 12; i++) o.push(run([14 + 26 * h(i, 15) - 9 * u, .12, -8.8 - 8 * h(i, 16)], [-1, .12], 9, t, { d0: h(i, 17), s: 1.1 })); return o; },
    2: t => [thief(t), ...[0, 1, 2, 3, 4].map(i => { const u = t - C3; return { p: [-50.5 - i * 5.1 + .55 * u * (i % 2 ? 1 : -1), .12, -6.6 - 1.7 * h(i, 20)], yaw: (i % 2 ? 0 : Math.PI) + .4, s: 1.05, ph: u * .24, run: .22, neck: .15 + .5 * ss(.5 + .5 * Math.sin(t * 1.7 + i * 2)), lid: .3, hy: .6 * Math.sin(t * 1.1 + i) }; })],
    3: t => { const o = [], lead = ss(seg(t, T(20) + .12, C5)); o.push(leadE(t)); for (let i = 0; i < 34; i++) { const x = 37 + (i % 9 - 4) * 1.45 + (h(i, 21) - .5) * .9, z = -11.2 - Math.floor(i / 9) * 2.5 - h(i, 22) * 1.3, t0 = T(17) - .28 + .85 * h(i, 23), k = seg(t, t0, t0 + .26), up = k < 1 ? ss(k) * 1.12 - .12 * ss(seg(k, .6, 1)) : 1; o.push({ p: [x, lerp(-1.75, .1, up), z + lead * 1.2], yaw: N - .18 * (x - 38.4) / 4 + (1 - ss(seg(t, t0 + .3, t0 + .55))) * (i % 2 ? .9 : -.9), s: 1.0 + .15 * h(i, 24), run: lead * .7, ph: lead * .5 + h(i, 25) * lead, neck: .02 + .4 * lead, lid: lerp(.3, .85, ss(seg(t, T(19), T(19) + .3))), jaw: lead * .5 * h(i, 3), hp: .06 * Math.sin(t * 5 + i) }); } return o; },
    4: t => { const o = [], u = t - C5, X = tx(t); o.push(racer(t)); for (let i = 0; i < 22; i++) { const v = i === 3 || i === 4 ? 14.6 : 11.8 + 2.4 * h(i, 31), z = i < 3 ? -.9 + .8 * i : i < 5 ? 3.0 + .25 * (i - 3) : i < 9 ? -2.35 - .5 * (i % 3) : -8.6 - 6 * h(i, 32), x = X - (i < 3 ? -4.6 - 1.5 * i : i < 5 ? 3.4 + 4.6 * (i - 3) : i < 9 ? 1 + 2 * (i % 4) : 3 + 13 * h(i, 33)) + (v - 9.5) * u;  o.push(run([x, z < -3.6 ? .12 : 0, z], [1, 0], v, t, { d0: h(i, 34), s: 1.02 + .16 * h(i, 35), neck: .55 + .35 * h(i, 36), jaw: i % 3 ? 0 : .6 })); } return o; },
  };
  // shot 3: the thief walks in behind the major, leans over him and takes the hat
  const MJ = [-58.2, 0, 2.5], tHat = T(14) + .3, thief = t => { const a = ss(seg(t, T(10), T(13))), g = ss(seg(t, T(13), tHat)), r = ss(seg(t, tHat, tHat + .3)); return { p: [lerp(-56.6, -57.42, a), 0, lerp(-.2, 1.72, a)], yaw: lerp(1.9, 2.28, a), s: 1.12, run: .3 * (1 - ss(seg(t, T(12), T(13)))), ph: a * .9, neck: lerp(.05, .23, g) - .22 * r, hp: lerp(.05, -.32, g) + .42 * r, hy: lerp(-.4, 0, a) - .75 * ss(seg(t, tHat + .1, tHat + .35)), jaw: (g > .3 && t < tHat) ? .9 * Math.sin(Math.PI * seg(t, T(13) + .1, tHat)) : .15, lid: .55 + .3 * r }; };
  const leadE = t => { const c = ss(seg(t, T(20) + .1, C5)); return { p: [37.0, .1, -9.45 + 1.1 * c * c], yaw: N - .12, s: 1.12, run: c * .8, ph: c * .6, neck: .04 + .1 * ss(seg(t, T(18), T(19))) + .3 * c, hy: lerp(-1.15, .02, ss(seg(t, T(15) + .05, T(15) + .34))), hp: .05 - .16 * ss(seg(t, T(18) - .05, T(18) + .2)) + .1 * Math.sin(t * 24) * ss(seg(t, T(18), T(18) + .1)) * (1 - ss(seg(t, T(19), T(19) + .1))) * .4, lid: lerp(.25, .95, ss(seg(t, T(18) - .1, T(18) + .12))), jaw: .9 * ss(seg(t, T(20), T(20) + .15)), hat: 1 }; };
  const racer = t => { const u = t - C5, X = tx(t), f = ss(seg(t, T(27), END)), dx = lerp(-3.6, 1.2, ss(seg(t, C5, T(27)))) + 2.75 * f, ds = X + dx - (tx(C5) - 3.6); return { p: [X + dx, 0, 2.05 + .28 * f], yaw: .04 + .0 * u, s: 1.12, run: 1, ph: ds / STRIDE, neck: .55 - .28 * f, hy: -.55 * ss(seg(t, T(26), T(27))) * (1 - f) + .62 * ss(seg(t, T(28), T(30))), jaw: .2 + .7 * ss(seg(t, T(29), T(31))), lid: .75, hat: 1 }; };
  const shots1 = [...burst(0, .92), ...burst(C2 - .3, C2 + .55)], shots5 = [...burst(C5 + .02, T(23) + .3), ...burst(T(25), T(28))];
  const hits5 = shots5.filter((_, i) => i % 2 === 0).map((s, i) => ({ t0: s + .05, p: [tx(s) + 6 + 5 * h(i, 41), 0, -2.6 - 3.2 * h(i, 42)] })), hits1 = shots1.filter((_, i) => i % 2).map((s, i) => ({ t0: s + .06, p: [5 + 8 * h(i, 43), 0, -2.8 + 4.6 * h(i, 44)] }));
  const FT = [focusTrack([[0, [-.3, 1.2, 0], { look: 'full' }]]), focusTrack([[C2, [5, 1.2, -.5], { look: 'full' }], [C2 + .7, t => [-1.2 - 4.8 * Math.max(0, t - C2 - .62), 1.3, .2], { pull: .3 }]]), focusTrack([[C3, [-58.2, 1.6, 2.5]]]), focusTrack([[C4, [37, 2, -9.2], { look: 'close' }], [T(17), [37, 2, -11], { pull: .5 }]]), focusTrack([[C5, t => [tx(t) + .6, 1.6, .2]], [T(28), t => racer(t).p.map((q, i) => i === 1 ? 2 : q), { pull: .4 }]])];
  const gripS = (G, g, base, w = 1) => A.over(base, { hands: { R: { grip: g.gripR, kind: 'fist' }, L: { grip: g.gripL, kind: 'fist' } } });

  return {
    dur: L.DUR, camAt, mbMin: () => 3,
    cuts: [{ t: C2, why: 'reverse angle: we see what the gun is firing at' }, { t: C3, why: 'new place: the major at the truck' }, { t: C4, why: 'new place: the birds in the wheat' }, { t: C5, why: 'new place: the chase on the road' }], noDof: [],
    update(ts, tc) {
      const s = shot(tc), t = clamp(ts, [0, C2, C3, C4, C5][s], [C2, C3, C4, C5, END + 1][s] - 1e-4), C = jolt(t, camAt(t)); place(ctx, C, s === 1 ? .03 * Math.sin(t * 2) : s === 4 ? .025 : 0);
      const cx = [0, 2, -58, 37, tx(tc) + 1][s], cz = [-2, -1, -1, -10, -2][s]; ctx.setShadow({ cx, cz, half: s === 1 ? 26 : 20 }); W.set({ season: 'summer', t });
      const list = herd[s](t); birds.set(list); nest.visible = s < 2; trk.group.visible = s === 2 || s === 4; hat.visible = false; for (const p of all) p.mesh.visible = false;
      const on = (...p) => p.forEach(q => { q.mesh.visible = true; });
      const wear = e => { const c = birds.crown(e); hat.position.copy(c.p); hat.quaternion.copy(c.q); hat.scale.setScalar(.8 * (e.s || 1)); hat.visible = true; };
      gun.set(t, { pos: [.42, .93, 0], yaw: -.05 + .1 * Math.sin(t * 4), pitch: .0, shots: shots1, on: s < 2 });
      if (s < 2) {
        const duck = Math.max(R6.bump(tc, .98, 1.75), 0), esc = C2 + .55, flee = s === 1 && tc > esc, du = Math.max(0, tc - esc);
        on(gn, ld);
        if (!flee) { let G = R6.stand(gn.G, [-.42, 0, .02], -.03, tc, { seed: 3, crouch: .86 }); G = gripS(gn.G, gun, { ...G, lean: .2 + .08 * duck, hipOff: [-.1, 0], head: { yaw: 0, pitch: -.05, tilt: .04 * Math.sin(tc * 30) }, bob: .008 * Math.sin(tc * 57) * (tc < .95 || s ? 1 : 0) }); if (s === 0) { G.crouch = .86 - .22 * duck; G.lookAt = duck > .4 ? [1, 2.6, 1] : [6, 1.1, 2.4]; } draw(gn, G, eG, tc);
          let Q = R6.stand(ld.G, [-.75, 0, -.92], .35, tc, { seed: 8, crouch: .95 - .4 * duck }); Q = A.over(Q, s === 0 && duck < .3 ? A.point([8, 1.6, 2.4], { side: 'L', k: 1 }) : A.armsUp(duck * .9, {})); Q.lookAt = s ? [8, 1.4, 0] : [5, 1.7, 3]; draw(ld, Q, eL, tc, s === 0 && tc < .8 ? 1 : 0, 4); }
        else { const pg = q => [-.42 - q, 0, .12 + .15 * q], pl = q => [-.75 - q, 0, -.92 + .12 * q], sp = 4.5 * Math.max(0, du - .1) + .3 * du, a = gn, turn = ss(seg(du, 0, .22));
          for (const [p, path, e, k, sd] of [[gn, pg, eG, 0, 1], [ld, pl, eL, .5, 2]]) { let G = A.run(p.G, path, sp + k * .1, { lean: .22 }); G.yaw = lerp(0, Math.PI, turn); G = A.over(G, { hands: { L: { a: [.25 + .1 * Math.sin(tc * 21 + sd), .55, .95 + .12 * Math.sin(tc * 26 + sd)], kind: 'open' }, R: { a: [.25 + .1 * Math.sin(tc * 23), .55, .95 + .12 * Math.cos(tc * 25 + sd)], kind: 'open' } } }); G.lookAt = [C[0], C[1] + .1, C[2]]; draw(p, G, e, tc, 0, sd); } }
      }
      if (s === 2) { trk.set({ pos: [-60.4, 0, -.9], t, shake: .25 }); on(mj, dr);
        const talk = tc > T(11) && tc < T(14) + .22, lost = tc > tHat, lk = ss(seg(tc, tHat + .08, tHat + .28)); let Q = R6.stand(mj.G, MJ, N - .42, tc, { seed: 4 });
        Q = A.over(Q, tc < T(11) - .05 ? A.laugh(tc, { belly: 1 }) : lost ? A.armsUp(.0) : A.over(A.hips({}), A.point([-61.5, 1.7, 5.0], { side: 'R', k: ss(seg(tc, T(11) - .05, T(11) + .15)) * (1 - ss(seg(tc, T(13), T(14)))) })));
        if (lost) Q = A.over(R6.stand(mj.G, MJ, N - .42, tc, { seed: 4 }), { hands: { L: { head: [.1, .75, 1.0 + .15 * (1 - lk)], kind: 'open' }, R: { head: [.1, .75, 1.0 + .15 * (1 - lk)], kind: 'open' } } });
        if (!lost) Q.hatTilt = -.05; Q.hatOff = lost; Q.lookAt = lost ? [-57.2, 2.6, 3.6] : [C[0], C[1], C[2]]; draw(mj, Q, eM, tc, talk ? 1 : 0, 6);
        const S = R6.sit(dr.G, trk.P(SEAT[0], 0, SEAT[2]).toArray(), .25, SEAT[1]); S.lookAt = [-57, 1.8, 4]; draw(dr, S, xt([[C3, 'grin'], [tHat, 'surprise']], 8), tc);
        if (lost) { const e = list[0], b = birds.beak(e); hat.position.copy(b).add(V(0, -.03, 0)); hat.rotation.set(.25 + .3 * Math.sin(tc * 14) * (1 - seg(tc, tHat, C4)), 0, .5); hat.scale.setScalar(.8); hat.visible = true; } }
      if (s === 3) wear(list[0]);
      if (s === 4) { const X = tx(t); trk.set({ pos: [X, 0, -.35], dist: X, t, shake: 1 }); wear(list[0]);
        const gp = trk.P(-.95, BED + .92, .2); gun2.set(t, { pos: gp.toArray(), yaw: -.42 + .28 * Math.sin((t - C5) * 3.2), pitch: -.03, shots: shots5, vel: 9.5 }); on(gn, ld, mj, dr);
        const bz = trk.P(-1.75, BED, .2), panic = ss(seg(tc, T(26), T(27))); let G = R6.stand(gn.G, bz.toArray(), -.2, tc, { seed: 3, crouch: .92 }); G = gripS(gn.G, gun2, { ...G, lean: .3 }); G.lookAt = panic > .5 ? [X + 3, 1.9, 2.2] : [X + 9, 1.6, .8]; draw(gn, G, eG, tc);
        const lz = trk.P(-2.62, BED, .5); let Q = R6.stand(ld.G, lz.toArray(), .55, tc, { seed: 7, crouch: .9 }); Q = A.over(Q, panic > .5 ? A.armsUp(.9) : A.point([X + 5, 1.5, 3], { side: 'R', k: 1 })); Q.lookAt = [X + 4, 1.8, 3]; Q.lean = .06 * Math.sin(tc * 12); draw(ld, Q, eL, tc);
        const mz = trk.P(-2.25, BED, -.45); let H = R6.stand(mj.G, mz.toArray(), .45, tc, { seed: 5, crouch: .93 }); H = A.over(H, A.yell(tc, { side: 'L' })); H.hatOff = true; H.lookAt = racer(tc).p.map((q, i) => i === 1 ? 2.1 : q); H.roll = .05 * Math.sin(tc * 11); draw(mj, H, eM, tc, tc < T(27) ? 1 : 0, 2);
        const S = R6.sit(dr.G, trk.P(SEAT[0], 0, SEAT[2]).toArray(), .1, SEAT[1]); S.hands = { L: { grip: trk.P(.4, 1.5, .5), kind: 'fist' }, R: { grip: trk.P(.4, 1.5, .16), kind: 'fist' } }; S.lookAt = panic > .4 ? racer(tc).p.map((q, i) => i === 1 ? 2 : q) : [X + 9, 1.4, 1.5]; draw(dr, S, eD, tc);
      } else gun2.set(t, { on: false, pos: [0, 0, 0] });
      const hs = (s === 4 ? hits5 : s < 2 ? hits1 : []).filter(e => t - e.t0 > -.05 && t - e.t0 < 1.3).map(e => ({ t0: e.t0, pos: e.p, r: .75, k: 1.5 }));
      if (s === 1 || s === 0 || s === 4) list.forEach((e, i) => { if (e.p[1] > .2 || hs.length > 24) return; if (i % 3 === 0) { const st = Math.floor(e.ph) * 1, dt = (e.ph - st) * STRIDE / 9.5, d = [Math.cos(e.yaw), Math.sin(e.yaw)]; hs.push({ t0: t - dt, pos: [e.p[0] - d[0] * 9.5 * dt, 0, e.p[2] - d[1] * 9.5 * dt], r: .5, k: 1.2 }); } });
      dst.mesh.visible = s !== 2 && s !== 3; dst.set(t, hs);
      const E = s === 4 ? [{ at: q => ({ p: V(tx(q), 0, -.35), dir: V(1, 0, 0), v: 9.5 }), gauge: 1.6, back: 1.6, k: .8, life: 2.6, dt: .1 }] : s === 1 || s === 0 ? [{ at: q => ({ p: V((s ? 12 - 9.6 * (q - C2) : -9 - 8.5 * q), 0, s ? 0 : -6), dir: V(-1, 0, 0), v: 9 }), gauge: 4, back: .5, k: .55, life: 2.2, dt: .12 }] : [];
      dust.mesh.visible = E.length > 0; if (E.length) dust.set(t, E);
      focus(ctx, FT[s], tc, camAt(tc));
    },
  };
}
