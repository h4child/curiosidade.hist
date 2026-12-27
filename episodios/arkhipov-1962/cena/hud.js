// hud.js (Arkhipov 1962): labels inside Instagram's safe area (top 14 % and bottom 35 % stay free of text; sides 6 %). Title and vote flashes at 17-24 % of the height.
export function makeHud(W, H, ev) {
  const c = document.createElement('canvas'); c.width = W; c.height = H; c.style.zIndex = 4; document.body.appendChild(c); const g = c.getContext('2d');
  const txt = (s, x, y, size, fill, k = 1) => { g.save(); g.translate(x, y); g.scale(k, k); g.font = `800 ${size}px CapFont, Montserrat, sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineJoin = 'round';
    g.strokeStyle = '#0b0b0d'; g.lineWidth = size * .2; g.strokeText(s, 0, 0); g.fillStyle = fill; g.fillText(s, 0, 0); g.restore(); };
  const pop = (t, t0) => { const u = Math.max(0, Math.min(1, (t - t0) / .12)); return 1 + (1 - u) * .18; };
  return { draw(t) {
    g.clearRect(0, 0, W, H);
    if (t < 3.6) { const fade = t > 3.2 ? 1 - (t - 3.2) / .4 : 1; g.globalAlpha = fade; txt('SÓ ELE DISSE NÃO', W / 2, H * .18, 78, '#ffd23a', pop(t, 0)); txt('TORPEDO ATÔMICO', W / 2, H * .235, 56, '#ffffff', pop(t, .1)); g.globalAlpha = 1; }
    for (const [t0, s, col] of ev.flashes) if (t >= t0 && t < t0 + 1.1) txt(s, W / 2, H * .2, 120, col, pop(t, t0));
  } };
}
