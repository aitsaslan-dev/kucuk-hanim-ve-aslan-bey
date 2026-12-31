const KH_ = 'KÜÇÜK HANIM', AY_ = 'KOCA AYI', CARP = 9.75, KES = [4, 8.2, 11.3333];
const KLN = [[.45, 3.6, AY_, 'Yeni yıldan ne diliyorsun Küçük Hanım?'], [4.35, 5.25, KH_, 'Sakin…'], [5.25, 6.0, KH_, 'Sakin… olgun…'], [6.0, 7.0, KH_, 'Sakin… olgun… huzurlu bir yıl.'], [8.65, 9.72, AY_, 'Ne kadar güz—'], [12.5, 14.75, AY_, 'Dört saniye sürdü.']];
function kesitCiz(t) {
  ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1; ctx.clearRect(0, 0, W, H); ctx.save();
  if (t < KES[0]) {
    yakinlas(1.04 + .05 * sm(t, 0, 4.4), 640, 430); teras(t); karYag(t, 0, 90);
    const k = { x: 470, y: GY, s: 1.02, dir: 1, t, outfit: 'brown', crown: 1, look: K(t, [[.9, 0], [1.3, 1]]), expr: t > 1.6 ? 'smug' : 'shy', blink: kirp(t, [.5, 1.35, 3.0]), blush: .25, arms: 'down', tilt: .05 * Math.sin(t * 1.5) };
    const a = { x: 800, y: GY + 10, s: .92, dir: -1, t, look: 1, talk: kon(t, .5, 2.7), blink: kirp(t, [1.9, 3.4]), blush: .3, g: .55 };
    golge(k.x, GY, 62); golge(a.x, GY + 8, 84); drawMasha(k); drawBear(a); const e = elAY(a, .55); kupa(e[0] - 4, e[1] - 12, 1.05, t); ell(e[0] + 9, e[1] + 2, 11, 12, B.fur);
  } else if (t < KES[1]) {
    const sy = sm(t, 6.95, 7.15), z = 1 + .03 * sm(t, 4, 7) + .13 * sm(t, 6.93, 7.12);
    ctx.save(); yakinlas(1.75 + (z - 1) * .5, 560, 330); teras(t); karYag(t, 0, 60); ctx.restore();
    if (sy) { const g = ctx.createRadialGradient(620, 420, 60, 620, 420, 800); g.addColorStop(0, `rgba(255,70,40,${.55 * sy})`); g.addColorStop(1, `rgba(70,0,30,${.86 * sy})`); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); }
    yakinlas(z, 640, 380, sy ? Math.sin(t * 60) * 5 * Math.max(0, 1 - (t - 6.95) * 3) : 0);
    const g = sm(t, 7.1, 7.42), m = Math.max(kon(t, 4.4, 4.95), kon(t, 5.3, 5.85), kon(t, 6.05, 6.8));
    const o = { x: 600, y: 1235, s: 2.65, dir: 1, t, outfit: 'brown', crown: 1, look: K(t, [[4, .7], [4.4, .1], [6.9, .1], [7.25, 1]]), expr: sy > .5 ? 'angry' : 'shy', blink: sy > .5 ? 0 : kirp(t, [4.3, 5.1, 5.25, 6.2, 6.9]), blush: .7 * (1 - sy), arms: g > .01 ? 'gesture' : 'down', g, talk: sy > .3 ? 0 : m, tilt: K(t, [[4, 0], [4.6, -.10], [5.4, .10], [6.3, -.05], [6.95, .02], [7.2, .07]]), sparkle: sy > .5 ? 0 : .8 };
    drawMasha(o); if (sy > .3) { basKH(o, seytanAgiz(sm(t, 7.0, 7.2))); }
    if (g > .01) { const q = 2.65 * .84, hx = o.x + q * lerp(54, 104, g), hy = o.y + q * lerp(-180, -320, g); kartopu(hx, hy - 50 + Math.sin(t * 15) * 5 * sm(t, 7.4, 7.5), 47, t * 2); }
    if (sy > .5) sparkle(o.x + 2.65 * .84 * 1.12 * 38, 390, 34 * Math.max(0, 1 - Math.abs(t - 7.40) / .2), 1);
  } else if (t < KES[2]) {
    const d = t - CARP, vur = d < 0 ? 0 : Math.exp(-3.4 * d) * Math.cos(d * 12), sh = d < 0 ? 0 : 20 * Math.exp(-6 * d);
    ctx.save(); yakinlas(1.75 + .03 * sm(t, 8.2, 11.3), 760, 300, sh * Math.sin(d * 70), sh * Math.cos(d * 57)); teras(t); karYag(t, 0, 60); ctx.restore();
    yakinlas(1 + .04 * sm(t, 8.2, 11.3), 640, 360, sh * Math.sin(d * 70), sh * Math.cos(d * 57));
    const nod = d < 0 ? 9 * Math.sin((t - 8.2) * 7) : 0, o = { x: 660, y: 1335 + nod, s: 2.2, dir: -1, t, look: 1, talk: kon(t, 8.7, CARP - .02), blink: d < 0 ? 1 : kirp(t, [CARP + 1.05, CARP + 1.28]), blush: d < 0 ? .7 : 0, g: 0 };
    ctx.save(); ctx.translate(o.x, 900); ctx.rotate(.13 * vur + (d < 0 ? .025 * Math.sin((t - 8.2) * 3.5) : 0)); ctx.translate(-o.x + 26 * vur, -900); drawBear(o);
    const er = sm(t, CARP + .62, CARP + .92);
    if (d >= 0) basAY(o, fx => { duzAgiz(fx); if (er > 0) YIGIN(KAL(fx)); if (er < 1) { ctx.save(); const p = 1 + .16 * Math.exp(-d * 13); ctx.translate(fx, 4); ctx.scale(p, p); ctx.translate(-0, -4); YIGIN(TAM, 215 * er * er); ctx.restore(); } });
    ctx.restore();
    if (d > -.24 && d < 0) { const u = (d + .24) / .24, P = u => [lerp(-80, 640, u), 470 - 150 * Math.sin(u * 2.2) - 10 * u]; for (let i = 5; i > 0; i--) { ctx.globalAlpha = .10 * (6 - i) / 2; ell(...P(Math.max(0, u - i * .05)), 44, 44, '#fff'); } ctx.globalAlpha = 1; kartopu(...P(u), 50, t * 14); }
    if (d >= 0 && d < .8) for (let i = 0; i < 30; i++) { const a = rand(i + 70) * 6.28, v = 330 + 620 * rand(i + 11), r = 5 + 13 * rand(i + 33); ell(650 + Math.cos(a) * v * d, 385 + (Math.sin(a) * v - 240) * d + 1250 * d * d, r, r, '#f8fbff'); }
    txtPop(960, 210, 'ŞLAP!', t, CARP, 92, '#4a8ae0', .75);
  } else {
    let f = 0, c = '#fff'; FIS.concat([[T27, 0, 0, '#ffd24a']]).forEach(q => { const e = t < q[0] ? 0 : Math.exp(-3 * (t - q[0])); if (e > f) { f = e; c = q[3]; } });
    yakinlas(1.10 - .06 * sm(t, 11.3, 13.4), 640, 440); teras(t, true); karYag(t, 0, 90);
    const u = t - KES[2], hop = Math.abs(Math.sin(u * 9.4)) * 11;
    const k = { x: 460, y: GY - hop, s: 1.02, dir: 1, t, outfit: 'brown', crown: 1, look: 1, expr: 'laugh', blush: .5, arms: t % 1.4 < .9 ? 'hip' : 'down', tilt: .09 * Math.sin(u * 9.4) };
    const a = { x: 810, y: GY + 10, s: .92, dir: -1, t, look: K(t, [[12.0, 1], [12.3, 1], [13.6, 1], [13.9, 0]]), talk: kon(t, 12.6, 13.7), blink: kirp(t, [11.9, 13.75, 14.4]), g: .55 };
    golge(k.x, GY, 62 - hop); golge(a.x, GY + 8, 84); drawMasha(k); drawBear(a); basAY(a, fx => { if (a.talk < .05) duzAgiz(fx); YIGIN(KAL(fx)); }); const e = elAY(a, .55); kupa(e[0] - 4, e[1] - 12, 1.05, t); ell(e[0] + 9, e[1] + 2, 11, 12, B.fur);
    ctx.save(); ctx.globalCompositeOperation = 'soft-light'; ctx.globalAlpha = .5 * f; ctx.fillStyle = c; ctx.fillRect(-200, -200, W + 400, H + 400); ctx.restore();
    [[11.4, 'HAHA'], [12.0, 'hahaha'], [13.1, 'HAHAHA'], [14.0, 'haha']].forEach(([a0, m], i) => laughText(i % 2 ? 610 : 320, 335, m, t, a0, 34));
  }
  ctx.restore(); karYag(t, 90, 137);
  KLN.forEach(([a, b, w, m]) => subtitle(t, a, b, w, m));
  
}
