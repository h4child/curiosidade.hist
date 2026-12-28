// cta.js: ícones 3D de "curtir, comentar e seguir" que saltam na tela junto com a fala.
// const c = cta(ctx); no plano: mostra: [..., c.group], anda(t, tc, C) { c.set(C, tc, [tCurtir, tComentar, tSeguir]) }
import * as THREE from 'three';

export function cta(ctx) {
  const g = new THREE.Group(); ctx.scene.add(g);
  const mat = (cor, side) => new THREE.MeshBasicMaterial({ color: new THREE.Color(cor), side, toneMapped: false });
  const peca = (shape, cor, prof = .28) => {
    const o = new THREE.Group(), geo = new THREE.ExtrudeGeometry(shape, { depth: prof, bevelEnabled: true, bevelSize: .06, bevelThickness: .06, bevelSegments: 3, curveSegments: 32 });
    geo.center();
    const borda = new THREE.Mesh(geo, mat('#141018', THREE.BackSide)); borda.scale.set(1.16, 1.16, 1.3);
    o.add(borda, new THREE.Mesh(geo, [mat(cor), mat(new THREE.Color(cor).multiplyScalar(.6))])); g.add(o); return o;
  };
  const enfeite = (o, geo, x, y) => { const m = new THREE.Mesh(geo, mat('#ffffff')); m.position.set(x, y, .26); o.add(m); };

  const h = new THREE.Shape(); h.moveTo(0, -.8); h.bezierCurveTo(-1.5, .2, -.9, 1.25, 0, .55); h.bezierCurveTo(.9, 1.25, 1.5, .2, 0, -.8);
  const b = new THREE.Shape(); b.moveTo(-.85, .65); b.lineTo(.85, .65); b.quadraticCurveTo(1.1, .65, 1.1, .4); b.lineTo(1.1, -.3); b.quadraticCurveTo(1.1, -.55, .85, -.55); b.lineTo(-.25, -.55); b.lineTo(-.75, -1.0); b.lineTo(-.65, -.55); b.lineTo(-.85, -.55); b.quadraticCurveTo(-1.1, -.55, -1.1, -.3); b.lineTo(-1.1, .4); b.quadraticCurveTo(-1.1, .65, -.85, .65);
  const s = new THREE.Shape(); s.absarc(0, 0, .95, 0, Math.PI * 2);
  const itens = [peca(h, '#ff2d55'), peca(b, '#2f9bff'), peca(s, '#22b85c')];
  for (const x of [-.45, 0, .45]) enfeite(itens[1], new THREE.SphereGeometry(.15, 20, 14), x, .12);
  enfeite(itens[2], new THREE.BoxGeometry(1.05, .26, .12), 0, 0); enfeite(itens[2], new THREE.BoxGeometry(.26, 1.05, .12), 0, 0);

  const V = (a, i) => new THREE.Vector3(a[i], a[i + 1], a[i + 2]);
  return {
    group: g,
    // C = câmera do plano [x, y, z, ax, ay, az, fov]; os ícones ficam presos à tela, no alto
    set(C, t, quando, { alto = .46 } = {}) {
      const p = V(C, 0), f = V(C, 3).sub(p), d = f.length() * .7; f.normalize();
      const r = new THREE.Vector3().crossVectors(f, new THREE.Vector3(0, 1, 0)).normalize(), u = new THREE.Vector3().crossVectors(r, f);
      const meiaA = d * Math.tan(C[6] * Math.PI / 360), meiaL = meiaA * 9 / 16;
      itens.forEach((o, i) => {
        const k = Math.max(0, Math.min(1, (t - quando[i]) / .3));
        o.visible = k > 0;
        const salto = 1 + 2.2 * Math.pow(k - 1, 3) + 1.2 * Math.pow(k - 1, 2);
        o.position.copy(p).addScaledVector(f, d).addScaledVector(r, (i - 1) * .6 * meiaL).addScaledVector(u, alto * meiaA + .02 * meiaA * Math.sin(t * 5 + i * 2));
        o.lookAt(p); o.rotateY(.25 * Math.sin(t * 3 + i)); o.scale.setScalar(.22 * meiaL * salto * (1 + .06 * Math.sin(t * 9 + i)));
      });
    },
  };
}
