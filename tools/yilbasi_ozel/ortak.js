const GY = 668;
const sm = (t, a, b) => { const k = clamp((t - a) / (b - a), 0, 1); return k * k * (3 - 2 * k); };
const K = (t, p) => { if (t <= p[0][0]) return p[0][1]; for (let i = 1; i < p.length; i++) if (t <= p[i][0]) return lerp(p[i - 1][1], p[i][1], sm(t, p[i - 1][0], p[i][0])); return p[p.length - 1][1]; };
const kon = (t, a, b) => talkAmt(t, a, b);
const kirp = (t, l) => Math.max(0, ...l.map(z => 1 - Math.abs(t - z) / .09));

// ---------------- arka plan ----------------
const PEN = []; for (let i = 0; i < 26; i++) PEN.push([i * 54 - 30 + rand(i) * 14, 44 + rand(i + 7) * 30, 70 + rand(i + 21) * 130]);
function cam(x, base, s, t) {
  ctx.save(); ctx.translate(x, base); ctx.scale(s, s); ctx.fillStyle = '#6b4630'; ctx.fillRect(-11, -40, 22, 42);
  [[96, -36, 110], [80, -100, 100], [60, -160, 88], [40, -214, 74]].forEach(([w, y, h], i) => { poly([[-w, y], [w, y], [0, y - h]], i % 2 ? '#2f7a56' : '#286b4b'); ctx.fillStyle = '#eef5ff'; ctx.beginPath(); ctx.moveTo(-w * .42, y - h * .58); ctx.lineTo(0, y - h); ctx.lineTo(w * .42, y - h * .58); ctx.quadraticCurveTo(w * .28, y - h * .46, w * .14, y - h * .58); ctx.quadraticCurveTo(0, y - h * .44, -w * .14, y - h * .58); ctx.quadraticCurveTo(-w * .28, y - h * .46, -w * .42, y - h * .58); ctx.fill(); });
  const R = ['#ff5f8f', '#ffd24a', '#6fd3ff', '#ff8a3c']; [[-60, -50], [-20, -44], [26, -52], [66, -48], [-46, -112], [0, -104], [44, -116], [-28, -172], [22, -168], [0, -226]].forEach(([a, b], i) => { const f = .55 + .45 * Math.sin(t * 4 + i * 1.9); ell(a, b, 15, 15, `rgba(255,230,150,${.20 * f})`); ell(a, b, 6.5, 6.5, R[i % 4]); ell(a - 2, b - 2, 2, 2, 'rgba(255,255,255,.8)'); });
  ctx.fillStyle = '#ffe27a'; ctx.shadowColor = '#ffd24a'; ctx.shadowBlur = 22; ctx.beginPath(); for (let k = 0; k < 10; k++) { const a = Math.PI * k / 5 - Math.PI / 2, r = k % 2 ? 9 : 22; ctx.lineTo(Math.cos(a) * r, -296 + Math.sin(a) * r); } ctx.fill(); ctx.restore();
}
function hediye(x, y, w, h, c, k) { ctx.fillStyle = c; ctx.beginPath(); ctx.roundRect(x, y - h, w, h, 5); ctx.fill(); ctx.fillStyle = k; ctx.fillRect(x + w / 2 - 6, y - h, 12, h); ctx.fillRect(x, y - h * .62, w, 11); ell(x + w / 2 - 13, y - h - 7, 13, 8, k, .35); ell(x + w / 2 + 13, y - h - 7, 13, 8, k, -.35); ell(x + w / 2, y - h - 4, 6, 6, k); }
function teras(t, fis) {
  const g = ctx.createLinearGradient(0, 0, 0, 480); g.addColorStop(0, '#141138'); g.addColorStop(.55, '#3a2868'); g.addColorStop(1, '#b8618a'); ctx.fillStyle = g; ctx.fillRect(-200, -200, W + 400, H + 400);
  for (let i = 0; i < 80; i++) ell(rand(i) * 1400 - 60, rand(i + 90) * 330 - 30, 1.6, 1.6, `rgba(255,250,230,${.25 + .6 * Math.abs(Math.sin(t * 1.6 + i))})`);
  ell(1150, 118, 92, 92, 'rgba(255,243,200,.10)'); ell(1150, 118, 44, 44, '#fff3c8'); ell(1136, 108, 8, 8, 'rgba(210,190,150,.4)'); ell(1164, 132, 5, 5, 'rgba(210,190,150,.4)');
  if (fis) fisek(t);
  [['#4a2f6e', 1.25, 0], ['#2f1f52', .85, 40]].forEach(([c, k, dx], q) => PEN.forEach(([x, w, h], i) => { const y = 486 - h * k * (q ? .9 : 1), X = x + dx; ctx.fillStyle = c; ctx.fillRect(X, y, w, 300); for (let a = 0; a < 3; a++) for (let b = 0; b < 9; b++) { if (y + 12 + b * 17 > 480) break; if (rand(i * 31 + a * 7 + b * 3 + q * 97) > .52) { ctx.fillStyle = `rgba(255,${200 + 40 * rand(i + a + b)},130,${(q ? .85 : .5) * (.8 + .2 * Math.sin(t * .9 + i * a + b))})`; ctx.fillRect(X + 8 + a * (w - 18) / 3, y + 12 + b * 17, 7, 9); } } }));
  // korkuluk + kar
  ctx.fillStyle = '#6a4a72'; ctx.fillRect(-200, 492, W + 400, 80); ctx.fillStyle = '#5a3d64'; for (let x = -190; x < W + 200; x += 74) ctx.fillRect(x, 512, 5, 60); ctx.fillRect(-200, 560, W + 400, 12);
  ctx.fillStyle = '#f4f8ff'; ctx.beginPath(); ctx.moveTo(-200, 474); for (let x = -200; x < W + 200; x += 80) ctx.quadraticCurveTo(x + 40, 464, x + 80, 474); ctx.lineTo(W + 200, 500); for (let i = 0, x = W + 200; x > -200; x -= 46, i++) ctx.quadraticCurveTo(x - 23, 508 + rand(i) * 26, x - 46, 499); ctx.closePath(); ctx.fill();
  const z = ctx.createLinearGradient(0, 566, 0, H); z.addColorStop(0, '#cfd6f4'); z.addColorStop(1, '#f3f7ff'); ctx.fillStyle = z; ctx.fillRect(-200, 568, W + 400, 360);
  [[180, 610, 150], [620, 596, 210], [1050, 616, 170], [420, 700, 240], [940, 704, 260]].forEach(([x, y, r]) => ell(x, y, r, 9, 'rgba(150,165,215,.28)'));
  // isik ipi
  ctx.strokeStyle = '#1c1430'; ctx.lineWidth = 3; const Y = x => 34 + 62 * Math.sin(Math.PI * (((x + 640) % 640) / 640)); ctx.beginPath(); for (let x = -200; x <= W + 200; x += 10) ctx.lineTo(x, Y(x)); ctx.stroke();
  const R = ['#ffd98a', '#ff9ac0', '#ffd98a', '#9ae0ff']; for (let i = -2; i < 20; i++) { const x = 32 + i * 72, f = .7 + .3 * Math.sin(t * 3 + i * 1.3); ctx.globalAlpha = .26 * f; ell(x, Y(x) + 14, 24, 24, R[(i + 4) % 4]); ctx.globalAlpha = 1; ell(x, Y(x) + 14, 7.5, 9.5, R[(i + 4) % 4]); ell(x - 2, Y(x) + 11, 2.4, 3, '#fff'); }
  cam(138, 640, 1.15, t); hediye(205, 668, 74, 58, '#e24e7a', '#ffe27a'); hediye(38, 676, 62, 48, '#4a8ae0', '#fff'); hediye(1140, 650, 84, 66, '#7a52c8', '#ffd24a'); hediye(1106, 668, 54, 42, '#ff8a3c', '#fff');
}
// ---------------- kar + havai fisek ----------------
function karYag(t, k0, k1) { for (let i = k0; i < k1; i++) { const r = i < 90 ? 2 + rand(i) * 2 : i < 125 ? 3.6 + rand(i) * 2.4 : 9 + rand(i) * 6, v = 34 + r * 17, x = ((rand(i + 3) * 1400 + t * v * .25 + Math.sin(t * 1.2 + i) * 14) % 1400) - 60, y = ((rand(i + 60) * 800 + t * v) % 800) - 40; ell(x, y, r, r, `rgba(255,255,255,${i < 125 ? .85 : .38})`); } }
let FIS = [[11.45, 330, 170, '#ff6fa8', 1], [11.95, 1010, 150, '#ffd24a', .95], [12.5, 600, 150, '#7fdcff', 1], [12.8, 210, 120, '#c69aff', .75], [13.95, 1090, 170, '#ff6fa8', .9], [14.25, 250, 150, '#ffa04a', .9]];
let T27 = 13.25; let N27 = null;
function fisek(t) {
  ctx.save(); ctx.lineCap = 'round';
  FIS.forEach(([t0, x, y, c, o], n) => {
    if (t > t0 - .4 && t < t0) { const u = (t - t0 + .4) / .4; line([[x, lerp(480, y, u)], [x, lerp(480, y, Math.max(0, u - .22))]], 4, c); }
    const d = t - t0; if (d < 0 || d > 1.7) return; const e = u => (1 - Math.exp(-2.7 * u)) / 2.7;
    if (d < .7) { const R = 120 + 260 * d, g = ctx.createRadialGradient(x, y, 0, x, y, R); g.addColorStop(0, c); g.addColorStop(1, 'rgba(255,255,255,0)'); ctx.globalAlpha = .55 * (1 - d / .7); ell(x, y, R, R, g); }
    for (let h = 0; h < 3; h++) for (let i = 0; i < 20; i++) { const a = i / 20 * 6.2832 + h * .16 + n, v = [430, 300, 165][h] * o * (.94 + .12 * rand(i + h * 40 + n)), k = clamp(1 - d / (1.25 + .4 * rand(i + n * 9)), 0, 1); if (k <= 0) continue; const P = u => [x + Math.cos(a) * v * e(u), y + Math.sin(a) * v * e(u) + 50 * u * u]; ctx.globalAlpha = Math.min(1, k * 1.8); line([P(Math.max(0, d - .10)), P(d)], 2.5 + 3 * k, h === 1 ? '#fff6dc' : c); }
    ctx.globalAlpha = 1;
  });
  if (t >= T27) {
    if (!N27) { const o = document.createElement('canvas'); o.width = 600; o.height = 170; const q = o.getContext('2d'); q.font = `bold 170px ${FONT}`; q.textAlign = 'center'; q.fillText('2027', 300, 148); const D = q.getImageData(0, 0, 600, 170).data; N27 = []; for (let yy = 4; yy < 170; yy += 11) for (let xx = 4; xx < 600; xx += 11) if (D[(yy * 600 + xx) * 4 + 3] > 128) N27.push([xx - 300, yy - 85]); }
    const d = t - T27, u = 1 - Math.pow(1 - clamp(d / .42, 0, 1), 3); ctx.shadowColor = '#ffb52e'; ctx.shadowBlur = 16;
    N27.forEach(([a, b], i) => { const f = .75 + .25 * Math.sin(d * 11 + i * 2.1); ell(445 + a * .80 * u, 168 + b * .80 * u, 4.4 * f + 2 * Math.max(0, 1 - d * 2), 4.4 * f + 2 * Math.max(0, 1 - d * 2), i % 3 ? '#ffd860' : '#fff6d0'); });
  }
  ctx.restore();
}
// ---------------- karakter ustu ifadeler (yalniz ust cizim) ----------------
function kartopu(x, y, r, a) { ctx.save(); ctx.translate(x, y); ctx.rotate(a); ell(0, 0, r, r, '#f6faff'); ctx.beginPath(); ctx.arc(0, 0, r, .2, 2.2); ctx.quadraticCurveTo(r * .1, r * .55, r, r * .2); ctx.fillStyle = '#cfdcf6'; ctx.fill(); [[-.4, -.35, .16], [.2, -.5, .10], [-.1, .1, .12]].forEach(([p, q, z]) => ell(p * r, q * r, z * r, z * r * .8, '#dfe9fb')); ctx.restore(); }
function basKH(o, f) { ctx.save(); ctx.translate(o.x, o.y); ctx.scale(o.s * (o.dir || 1) * .84, o.s * .84); ctx.translate(0, -392); ctx.rotate(o.tilt || 0); ctx.scale(1.12, 1.12); f((o.look == null ? 1 : o.look) * 9); ctx.restore(); }
function basAY(o, f) { ctx.save(); ctx.translate(o.x, o.y); ctx.scale(o.s * (o.dir || 1), o.s); ctx.translate(0, -428); f((o.look == null ? 1 : o.look) * 8); ctx.restore(); }
function seytanAgiz(k) { return fx => { const x = fx + 2, y = 33, w = 21 * k; ell(x, 35, 14, 7, M.skin); const yol = () => { ctx.beginPath(); ctx.moveTo(x - w, y - 5 * k); ctx.quadraticCurveTo(x, y + 6, x + w, y - 8 * k); ctx.quadraticCurveTo(x + w * .3, y + 24 * k, x - w, y - 5 * k); ctx.closePath(); }; yol(); ctx.fillStyle = '#7a2420'; ctx.fill(); ctx.save(); ctx.clip(); ctx.fillStyle = '#fff'; ctx.fillRect(x - w, y - 10, w * 2, 12 + 4 * k); for (let i = -3; i <= 3; i++) line([[x + i * 6, y - 8], [x + i * 6, y + 8]], .9, '#d8c8c0'); ctx.restore(); yol(); ctx.lineWidth = 2.8; ctx.strokeStyle = M.lip; ctx.lineJoin = 'round'; ctx.stroke(); }; }
function duzAgiz(fx) { ell(fx, 36, 20, 10, B.muz); line([[fx - 11, 36], [fx + 11, 35]], 3, '#3a2216'); }
const YIGIN = (l, dy = 0) => l.forEach(([x, y, r]) => ell(x, y + dy + 2.5, r, r * .86, '#c9d8f4')) || l.forEach(([x, y, r]) => ell(x, y + dy, r, r * .84, '#f8fbff'));
const TAM = []; for (let i = 0; i < 34; i++) { const a = i * 2.4, r = 46 * Math.sqrt(i / 34); TAM.push([Math.cos(a) * r, 4 + Math.sin(a) * r * .92, 13 + rand(i) * 8]); } for (let i = 0; i < 11; i++) { const a = i / 11 * 6.28; TAM.push([Math.cos(a) * (58 + rand(i) * 12), 4 + Math.sin(a) * (52 + rand(i + 5) * 14), 5 + rand(i + 9) * 6]); }
const KAL = fx => [[fx - 30, -37, 7], [fx - 21, -39, 8], [fx - 12, -37, 6], [fx + 13, -38, 7], [fx + 23, -41, 8], [fx + 33, -38, 6], [fx - 5, -1, 8], [fx + 5, -2, 8], [fx, -7, 7], [-52, 10, 9], [-45, 19, 7], [50, 14, 8], [fx + 20, 38, 6], [-14, -84, 9], [2, -90, 8], [14, -84, 7]];
function kupa(x, y, s, t) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.lineWidth = 5; ctx.strokeStyle = '#d83a4a'; ctx.beginPath(); ctx.ellipse(-20, 0, 9, 11, 0, 0, 7); ctx.stroke(); ctx.fillStyle = '#d83a4a'; ctx.beginPath(); ctx.roundRect(-17, -19, 34, 38, 6); ctx.fill(); ell(0, -19, 17, 5, '#5a2c16'); ell(-5, -20, 4, 2.6, '#fff'); ell(5, -19, 4, 2.6, '#fff'); ctx.lineCap = 'round'; for (let k = 0; k < 2; k++) { ctx.globalAlpha = .5; ctx.beginPath(); for (let i = 0; i < 9; i++) ctx.lineTo(-6 + k * 12 + Math.sin(i * .9 + t * 4 + k) * 4, -28 - i * 4); ctx.lineWidth = 3; ctx.strokeStyle = '#fff'; ctx.stroke(); } ctx.restore(); }
const elAY = (o, g) => [o.x + o.s * (o.dir || 1) * lerp(84, 140, g), o.y + o.s * lerp(-196, -330, g)];
const golge = (x, y, r) => ell(x, y, r, 11, 'rgba(90,95,150,.30)');
function yakinlas(z, cx, cy, dx = 0, dy = 0) { ctx.translate(cx + dx, cy + dy); ctx.scale(z, z); ctx.translate(-cx, -cy); }

function txtPop(x, y, txt, t, t0, size, col, dur = .9) { if (t < t0 || t > t0 + dur) return; const k = seg(t, t0, t0 + .12); ctx.save(); ctx.translate(x, y - 20 * seg(t, t0, t0 + dur)); ctx.rotate(-.1); ctx.scale(.6 + .4 * k, .6 + .4 * k); ctx.globalAlpha = 1 - seg(t, t0 + dur - .25, t0 + dur); ctx.font = `bold ${size}px ${FONT}`; ctx.textAlign = 'center'; ctx.lineWidth = 14; ctx.lineJoin = 'round'; ctx.strokeStyle = '#fff'; ctx.fillStyle = col; ctx.strokeText(txt, 0, 0); ctx.fillText(txt, 0, 0); ctx.restore(); }
