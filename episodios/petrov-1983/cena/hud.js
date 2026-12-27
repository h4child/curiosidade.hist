// hud.js (Petrov 1983): top-of-screen labels (title, missile counter, clock, "ALARME FALSO") on a 2D canvas above the 3D scene (z-index 4, captions are 5).
// Pure function of time: draw(t).
export function makeHud(W, H, M) {
  const c = document.createElement('canvas'); c.width = W; c.height = H; c.style.zIndex = 4; document.body.appendChild(c); const g = c.getContext('2d');
  const txt = (s, x, y, size, fill, k = 1) => { g.save(); g.translate(x, y); g.scale(k, k); g.font = `800 ${size}px CapFont, Montserrat, sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineJoin = 'round';
    g.strokeStyle = '#0b0b0d'; g.lineWidth = size * .2; g.strokeText(s, 0, 0); g.fillStyle = fill; g.fillText(s, 0, 0); g.restore(); };
  const pop = (t, t0) => { const u = Math.max(0, Math.min(1, (t - t0) / .12)); return 1 + (1 - u) * .18; };
  return { draw(t) {
    g.clearRect(0, 0, W, H);
    if (t < 3.6) { const fade = t > 3.2 ? 1 - (t - 3.2) / .4 : 1; g.globalAlpha = fade; txt('NÃO AVISOU?!', W / 2, H * .12, 92, '#ffd23a', pop(t, 0)); txt('ALARME DE MÍSSEIS', W / 2, H * .17, 52, '#ffffff', pop(t, .1)); g.globalAlpha = 1; }
    const n = M.count(t); if (n > 0 && t < 39.5) txt(`MÍSSEIS: ${n}`, W / 2, H * (t < 3.6 ? .24 : .12), 88, '#ff3b30', 1 + (M.hitAt(t) ? .12 : 0));
    if (t >= 22.7 && t < 36.4) { const left = Math.max(0, 16 - (t - 22.7) * (16 / 14)); txt('0' + Math.floor(left / 60) + ':' + String(Math.floor(left % 60)).padStart(2, '0'), W * .22, H * .2, 54, '#ffffff', 1); }
    if (t >= 38.6 && t < 42.6) txt('ALARME FALSO', W / 2, H * .12, 86, '#3ddc84', pop(t, 38.6));
    if (t >= 42.9 && t < 47.4) txt('RAIO-X', W * .8, H * .2, 50, '#4fc3ff', pop(t, 42.9));
  } };
}
