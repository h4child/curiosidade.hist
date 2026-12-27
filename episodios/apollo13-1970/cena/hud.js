// hud.js (Apollo 13): labels inside Instagram's safe area (nothing above 14 % or below 65 % of the height).
export function makeHud(W, H, ev) {
  const c = document.createElement('canvas'); c.width = W; c.height = H; c.style.zIndex = 4; document.body.appendChild(c); const g = c.getContext('2d');
  const txt = (s, x, y, size, fill, k = 1) => { g.save(); g.translate(x, y); g.scale(k, k); g.font = `800 ${size}px CapFont, Montserrat, sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineJoin = 'round';
    g.strokeStyle = '#0b0b0d'; g.lineWidth = size * .2; g.strokeText(s, 0, 0); g.fillStyle = fill; g.fillText(s, 0, 0); g.restore(); };
  const pop = (t, t0) => { const u = Math.max(0, Math.min(1, (t - t0) / .12)); return 1 + (1 - u) * .18; };
  return { draw(t) {
    g.clearRect(0, 0, W, H);
    if (t < 3.6) { const fade = t > 3.2 ? 1 - (t - 3.2) / .4 : 1; g.globalAlpha = fade; txt('QUADRADO NO REDONDO?!', W / 2, H * .17, 70, '#ffd23a', pop(t, 0)); txt('APOLLO 13', W / 2, H * .22, 56, '#ffffff', pop(t, .1)); g.globalAlpha = 1; }
    for (const [t0, s, col] of ev.flashes) if (t >= t0 && t < t0 + 1.4) txt(s, W / 2, H * .2, 110, col, pop(t, t0));
  } };
}
