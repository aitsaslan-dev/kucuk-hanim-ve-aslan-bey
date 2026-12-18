// Küçük Hanım ve Ayı Avrupa'da — Bölüm 1: Yunanistan (≈10 dk, altyazılı, seslendirmesiz)
Object.assign(SPK, { 'ZEUS': '#ffd24a', 'KÜÇÜK HANIM': '#ff9a3c', 'ZEUS': '#9fd6ff', 'POSEIDON': '#7fe0d0', 'DIONYSOS': '#d9a0ff', 'ÖKÜZ': '#ffd24a', 'KOCA AYI': '#f1e2c2' });
const GY = 690;
const LN = [], SC = [], FX = [];
let T = 0, cur = null;
const rnd = i => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
const K = (t, pts) => { if (t <= pts[0][0]) return pts[0][1]; for (let i = 1; i < pts.length; i++) if (t <= pts[i][0]) { const [a, va] = pts[i - 1], [b, vb] = pts[i]; const k = (t - a) / (b - a); const e = k * k * (3 - 2 * k); return va + (vb - va) * e; } return pts[pts.length - 1][1]; };
function S(name, mood) { cur = { name, mood: mood || 'greek', a: T, draw: () => { }, pad: 0 }; SC.push(cur); return cur; }
function say(who, txt, gap = 0.45) { const d = Math.max(2.4, txt.length * 0.071 + 0.95); const a = T; LN.push([a, a + d, who, txt]); T += d + gap; return a; }
function beat(d) { const a = T; T += d; return a; }
function fx(name, t) { FX.push([name, t]); }
function endS(sc) { sc.b = T; }
const talkOf = (t, who) => { let m = 0; for (const [a, b, w] of LN) if (w === who && t >= a && t <= b - 0.1) m = Math.max(m, talkAmt(t, a, b - 0.1)); return m; };
const OXR = []; const isOx = t => OXR.some(([a, b]) => t >= a && t < b);
const AY = 'KOCA AYI', KHN = 'KÜÇÜK HANIM';

// ---------------- arka planlar ----------------
function bgHotel(t) {
  ctx.fillStyle = '#f1e1c9'; ctx.fillRect(0, 0, W, H);
  for (let x = 0; x < W; x += 90) { ctx.fillStyle = 'rgba(205,170,125,0.22)'; ctx.fillRect(x, 0, 44, 600); }
  ctx.fillStyle = '#a77a50'; ctx.fillRect(0, 600, W, 120);
  ctx.fillStyle = '#946a42'; for (let x = 0; x < W; x += 110) ctx.fillRect(x, 600, 3, 120);
  ctx.fillStyle = '#7a5434'; ctx.fillRect(0, 596, W, 8);
  // pencere
  const g = ctx.createLinearGradient(0, 90, 0, 300); g.addColorStop(0, '#8fd0f0'); g.addColorStop(1, '#ffe6bd');
  ctx.fillStyle = g; ctx.fillRect(530, 90, 230, 210);
  poly([[540, 290], [650, 215], [750, 290]], '#dcc08a'); for (let i = 0; i < 5; i++) { ctx.fillStyle = '#f6ead0'; ctx.fillRect(580 + i * 26, 232, 12, 56); }
  poly([[575, 232], [645, 200], [715, 232]], '#f0e2c0');
  ctx.strokeStyle = '#fffaf0'; ctx.lineWidth = 12; ctx.strokeRect(530, 90, 230, 210); line([[645, 90], [645, 300]], 8, '#fffaf0');
  ctx.fillStyle = '#c85a5a'; ctx.fillRect(500, 80, 36, 240); ctx.fillRect(754, 80, 36, 240);
  // yataklar
  [[60, 1], [1000, -1]].forEach(([x]) => {
    ctx.fillStyle = '#7a4e30'; ctx.fillRect(x, 430, 220, 170); ctx.fillStyle = '#fffaf0'; ctx.beginPath(); ctx.roundRect(x + 14, 480, 192, 70, 14); ctx.fill();
    ctx.fillStyle = '#6aa6d8'; ctx.beginPath(); ctx.roundRect(x + 14, 520, 192, 50, 12); ctx.fill(); ell(x + 60, 480, 40, 18, '#fff');
  });
  // lamba + resim
  line([[930, 470], [930, 380]], 6, '#5a4030'); poly([[900, 380], [960, 380], [945, 330], [915, 330]], '#ffe39a'); ctx.fillStyle = '#e8b96a'; ctx.fillRect(310, 200, 100, 70); ctx.strokeStyle = '#7a5434'; ctx.lineWidth = 8; ctx.strokeRect(310, 200, 100, 70);
}
function bgPlaza(t) { atina(t); }
function bgTaverna(t) {
  const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#2a1d3e'); g.addColorStop(1, '#4a2f3a'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  ctx.fillStyle = '#5a3c2a'; for (let x = 0; x < W; x += 160) ctx.fillRect(x, 0, 14, 600);
  ctx.fillStyle = '#6b4630'; ctx.fillRect(0, 600, W, 120); ctx.fillStyle = '#563620'; for (let x = 0; x < W; x += 100) ctx.fillRect(x, 600, 3, 120);
  ctx.fillStyle = '#4a2c1c'; ctx.fillRect(0, 594, W, 10);
  // pencere + ay
  ctx.fillStyle = '#17204a'; ctx.fillRect(540, 90, 200, 170); ell(650, 160, 26, 26, '#fff3b0'); ctx.strokeStyle = '#8a6a48'; ctx.lineWidth = 10; ctx.strokeRect(540, 90, 200, 170);
  // fıçılar + masalar
  ell(120, 560, 70, 20, '#6a4426'); ctx.fillStyle = '#7a4e2e'; ctx.fillRect(50, 480, 140, 80); ell(120, 480, 70, 20, '#8a5a36');
  [[1120, 0], [1000, 1]].forEach(([x, k]) => { ctx.fillStyle = k ? '#3a6aa8' : '#c64a4a'; ctx.fillRect(x - 70, 500, 140, 14); line([[x - 50, 514], [x - 56, 600]], 7, '#5a3a22'); line([[x + 50, 514], [x + 56, 600]], 7, '#5a3a22'); });
  // ışık ipi
  ctx.strokeStyle = '#2a1a14'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(0, 60); ctx.quadraticCurveTo(320, 150, 640, 70); ctx.quadraticCurveTo(960, 150, 1280, 60); ctx.stroke();
  for (let i = 0; i < 22; i++) { const u = i / 21; const x = u * W; const y = (u < 0.5 ? 60 + 90 * Math.sin(u * 2 * Math.PI) * 0.5 + 15 : 60 + 90 * Math.sin((u - 0.5) * 2 * Math.PI) * 0.5 + 15) + 6; const f = 0.75 + 0.25 * Math.sin(t * 3 + i); ell(x, y + 10, 16, 16, `rgba(255,214,120,${0.22 * f})`); ell(x, y + 10, 6, 7, `rgba(255,228,150,${f})`); }
  // mavi-beyaz flama
  for (let i = 0; i < 14; i++) { const x = 40 + i * 92; poly([[x, 170], [x + 40, 170], [x + 20, 214]], i % 2 ? '#fff' : '#3a78c8'); }
}
function bgBeach(t) {
  const g = ctx.createLinearGradient(0, 0, 0, 440); g.addColorStop(0, '#0a1230'); g.addColorStop(1, '#4a4a88'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, 440);
  for (let i = 0; i < 70; i++) { const tw = 0.5 + 0.5 * Math.sin(t * 2 + i); ell(rnd(i) * W, rnd(i + 90) * 300, 1.6, 1.6, `rgba(255,255,240,${0.4 + 0.5 * tw})`); }
  ell(980, 150, 100, 100, 'rgba(255,243,176,0.12)'); ell(980, 150, 48, 48, '#fff3b0');
  ctx.fillStyle = '#1e2c5e'; ctx.fillRect(0, 420, W, 190);
  for (let r = 0; r < 6; r++) for (let i = 0; i < 12; i++) { const x = (i * 130 + r * 47 + t * 14 * (r % 2 ? 1 : -1)) % (W + 130) - 40; line([[x, 440 + r * 28], [x + 70, 440 + r * 28]], 3, `rgba(255,243,176,${0.10 + 0.04 * r})`); }
  ell(980, 520, 20, 100, 'rgba(255,243,176,0.10)');
  ctx.fillStyle = '#c7ad84'; ctx.fillRect(0, 600, W, 120); ctx.fillStyle = '#b8996a'; for (let i = 0; i < 40; i++) ell(rnd(i + 5) * W, 610 + rnd(i + 70) * 100, 14, 3, 'rgba(120,90,50,0.25)');
  line([[60, 640], [260, 625]], 22, '#6a4c30'); // kütük
}
function crowd(t) { const cols = ['#c64a4a', '#3a78c8', '#5aa05a', '#d9a02e', '#9a5ac8', '#e87aa8']; for (let i = 0; i < 8; i++) { const x = ((rnd(i) * 1500 + t * (14 + 10 * rnd(i + 3)) * (i % 2 ? 1 : -1)) % 1500 + 1500) % 1500 - 110; const y = 668 + rnd(i + 7) * 14; ctx.save(); ctx.translate(x, y); ctx.globalAlpha = 0.9; line([[-8, -6], [-8, -62]], 14, '#3a3a4a'); line([[8, -6], [8, -62]], 14, '#3a3a4a'); poly([[-24, -56], [24, -56], [20, -130], [-20, -130]], cols[i % 6]); ell(0, -154, 20, 22, '#e8c49a'); ell(0, -170, 21, 12, i % 2 ? '#3a2a1a' : '#d9b060'); line([[18, -116], [34, -160]], 5, '#e8c49a'); ctx.fillStyle = '#222'; ctx.fillRect(28, -176, 14, 22); ctx.restore(); } }
function bgCard(t, a, b, c, d) {
  const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#13204a'); g.addColorStop(1, '#2d1a3a'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  ctx.strokeStyle = '#d9b34a'; ctx.lineWidth = 6; ctx.strokeRect(50, 50, W - 100, H - 100); ctx.lineWidth = 2; ctx.strokeRect(66, 66, W - 132, H - 132);
  for (let i = 0; i < 24; i++) { const x = 100 + i * 47; line([[x, 96], [x + 18, 96], [x + 18, 110], [x + 36, 110]], 3, '#d9b34a'); line([[x, H - 96], [x + 18, H - 96], [x + 18, H - 110], [x + 36, H - 110]], 3, '#d9b34a'); }
  ctx.textAlign = 'center'; ctx.fillStyle = '#ffd24a'; ctx.font = `bold 34px ${FONT}`; ctx.fillText(a, W / 2, 270);
  ctx.fillStyle = '#fffaf0'; ctx.font = `bold 72px ${FONT}`; ctx.fillText(b, W / 2, 370);
  ctx.fillStyle = '#9fd6ff'; ctx.font = `bold 40px ${FONT}`; ctx.fillText(c, W / 2, 450);
  if (d) { ctx.fillStyle = '#c9b8e8'; ctx.font = `28px ${FONT}`; ctx.fillText(d, W / 2, 520); }
}

// ---------------- karakterler / sahne malzemeleri ----------------
function KH(t, o) {
  const x = o.x, y = o.y == null ? GY : o.y;
  ctx.save(); if (o.rot) { ctx.translate(x, y); ctx.rotate(o.rot); ctx.translate(-x, -y); }
  drawMasha({ x, y, s: o.s || 1, dir: o.dir || 1, t, look: o.look == null ? 1 : o.look, outfit: 'brown', crown: 1, expr: o.expr || 'smug', talk: talkOf(t, KHN), blink: blinkAmt(t, 2), blush: o.blush == null ? 0.25 : o.blush, arms: o.arms || 'down', g: o.g == null ? 0.6 : o.g, tilt: o.tilt || 0, walk: o.walk, sweat: o.sweat, wink: o.wink, sparkle: o.sparkle });
  ctx.restore();
}
function AYI(t, o) {
  const dir = o.dir || 1;
  if (o.ox) drawOx({ x: o.x, y: GY + 2, s: 0.95, dir, t, walk: o.walk, look: 1, talk: talkOf(t, 'ÖKÜZ'), laugh: o.laugh || 0, blink: blinkAmt(t, 4), arms: o.arms });
  else drawBear({ x: o.x, y: GY + 12, s: 0.86, dir, t, look: o.look == null ? 1 : o.look, talk: talkOf(t, AY), laugh: o.laugh || 0, blink: blinkAmt(t, 3), blush: o.blush == null ? 0.3 : o.blush, confused: o.conf, g: o.g == null ? 0.5 : o.g, tilt: o.tilt || 0, walk: o.walk, arms: o.arms });
}
const mvx = (f, t) => Math.abs(f(t + 0.1) - f(t - 0.1)) > 1;
function suitcase(x, y, rot) { ctx.save(); ctx.translate(x, y); ctx.rotate(rot || 0); ctx.fillStyle = '#ff8ec0'; ctx.beginPath(); ctx.roundRect(-46, -140, 92, 134, 14); ctx.fill(); ctx.strokeStyle = '#d95e96'; ctx.lineWidth = 4; ctx.stroke(); line([[-20, -140], [-20, -6]], 3, '#e86aa8'); line([[20, -140], [20, -6]], 3, '#e86aa8'); line([[-18, -140], [-18, -180], [18, -180], [18, -140]], 6, '#6a3a52'); ell(-26, -4, 8, 8, '#333'); ell(26, -4, 8, 8, '#333'); ctx.restore(); }
function bottle(x, y, rot, col) { ctx.save(); ctx.translate(x, y); ctx.rotate(rot || 0); ctx.fillStyle = col || '#9a6ad8'; ctx.beginPath(); ctx.roundRect(-12, -36, 24, 36, 6); ctx.fill(); ctx.fillStyle = '#f3e8ff'; ctx.fillRect(-7, -48, 14, 14); ctx.fillStyle = '#ddd'; ctx.fillRect(-9, -52, 18, 6); ctx.restore(); }
function bug(x, y, s, t, ang) { ctx.save(); ctx.translate(x, y); ctx.rotate(ang || 0); ctx.scale(s, s); for (let i = -1; i <= 1; i++) { const w = Math.sin(t * 22 + i * 2) * 4; line([[i * 8, 2], [i * 8 + w - 4, 14]], 2.4, '#2a1a10'); line([[i * 8, -2], [i * 8 + w - 4, -14]], 2.4, '#2a1a10'); } ell(0, 0, 18, 10, '#4a2a14'); ell(-14, 0, 8, 7, '#3a200e'); line([[-20, -2], [-34, -12]], 1.8, '#2a1a10'); line([[-20, 2], [-34, 12]], 1.8, '#2a1a10'); ell(2, -3, 10, 3, 'rgba(255,255,255,0.18)'); ctx.restore(); }
function puffs(x, y, t, t0, dur, n) { if (t < t0 || t > t0 + dur) return; const k = (t - t0) / dur; const cols = ['#d9a0ff', '#ff9ac8', '#ffe48a', '#9ae0ff', '#b6ffa0']; for (let i = 0; i < n; i++) { const a = rnd(i) * 6.28, r = 30 + 150 * k * (0.5 + rnd(i + 9)); ctx.globalAlpha = (1 - k) * 0.6; ell(x + Math.cos(a) * r, y + Math.sin(a) * r * 0.7 - 40 * k, 26 + 24 * k, 22 + 18 * k, cols[i % 5]); } ctx.globalAlpha = 1; }
function txtPop(x, y, txt, t, t0, size, col, dur = 0.9) { if (t < t0 || t > t0 + dur) return; const k = seg(t, t0, t0 + 0.12); ctx.save(); ctx.translate(x, y - 20 * seg(t, t0, t0 + dur)); ctx.rotate(-0.1); ctx.scale(0.6 + 0.4 * k, 0.6 + 0.4 * k); ctx.globalAlpha = 1 - seg(t, t0 + dur - 0.25, t0 + dur); ctx.font = `bold ${size}px ${FONT}`; ctx.textAlign = 'center'; ctx.lineWidth = 9; ctx.strokeStyle = '#fff'; ctx.fillStyle = col || '#e24e4e'; ctx.strokeText(txt, 0, 0); ctx.fillText(txt, 0, 0); ctx.restore(); }
function plate(x, y, rot) { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ell(0, 0, 30, 9, '#f6f6ff'); ell(0, 0, 30, 9, null); ctx.strokeStyle = '#3a78c8'; ctx.lineWidth = 3; ctx.beginPath(); ctx.ellipse(0, 0, 24, 6, 0, 0, 7); ctx.stroke(); ctx.restore(); }
function shards(cx, y, k, seed) { for (let i = 0; i < 7; i++) { const a = rnd(seed + i) * 3.14 - 3.14 * 0.5; const d = 20 + rnd(seed + i + 20) * 60; ctx.fillStyle = i % 2 ? '#f6f6ff' : '#cfe0ff'; ctx.save(); ctx.translate(cx + Math.sin(a) * d * k * 2, y - 20 + Math.cos(a) * 10 - 40 * Math.sin(k * 3.14) + 40 * k); ctx.rotate(i + k * 4); ctx.fillRect(-6, -3, 12, 6); ctx.restore(); } }
function vignette(a, col) { const g = ctx.createRadialGradient(W / 2, H / 2, 200, W / 2, H / 2, 760); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, col || `rgba(60,10,40,${a})`); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); }
const GOD = {
  pos: { robe: '#7ec8e8', edge: '#4a98c0', hair: '#c9eef0', skin: '#f0c4a0', leaf: '#4aa0a0' },
  dio: { robe: '#a06ac8', edge: '#7a4aa0', hair: '#4a2a3a', skin: '#f0c4a0', leaf: '#7a2a5a' }
};

// ---------------- yeni arka planlar / malzemeler ----------------
function skyDay() { const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#9fd6f2'); g.addColorStop(0.55, '#ffe9c4'); g.addColorStop(1, '#f1d09a'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); ell(1120, 110, 52, 52, '#fff3b0'); }
function column(x, base, h, ang, w = 56) {
  ctx.save(); ctx.translate(x, base); ctx.rotate(ang);
  ctx.fillStyle = '#f2e6c8'; ctx.fillRect(-w / 2, -h, w, h); ctx.fillStyle = '#dccfae'; ctx.fillRect(w / 2 - 12, -h, 12, h);
  for (let k = -2; k <= 2; k++) line([[k * 10, -h + 6], [k * 10, -4]], 2, 'rgba(160,140,100,0.45)');
  ctx.fillStyle = '#e9dcb8'; ctx.fillRect(-w / 2 - 8, -h - 14, w + 16, 14); ctx.fillStyle = '#d8c9a2'; ctx.fillRect(-w / 2 - 8, -8, w + 16, 8);
  ctx.restore();
}
function bgAkropol(t, ang, hts, roofY, restore) {
  skyDay(); ctx.fillStyle = '#e8cfa0'; ctx.fillRect(0, 420, W, 300);
  poly([[0, 470], [300, 360], [900, 380], [1280, 470]], '#dcc08a');
  ctx.fillStyle = '#d9b87c'; ctx.fillRect(0, 620, W, 100); ctx.fillStyle = '#c8a468'; for (let x = 0; x < W; x += 110) ctx.fillRect(x, 620, 4, 100);
  const xs = [250, 400, 550, 700, 850, 1000, 1150];
  for (let i = 0; i < 7; i++) column(xs[i], 640, hts[i], ang[i]);
  if (roofY < 900) { ctx.save(); ctx.translate(0, roofY); ctx.fillStyle = '#efe2c2'; ctx.fillRect(190, 244, 1010, 28); poly([[170, 244], [695, 150], [1230, 244]], '#f4e8cc', '#cdbd94', 3); ell(695, 215, 60, 14, '#dcc890'); ctx.restore(); }
}
function bgRuins(t) {
  skyDay(); ctx.fillStyle = '#d6c08c'; ctx.fillRect(0, 400, W, 320); poly([[0, 430], [260, 340], [560, 410], [900, 330], [1280, 420]], '#c9b07a');
  [[110, 260], [300, 170], [520, 300]].forEach(([x, h]) => column(x, 620, h, 0, 50)); column(760, 640, 120, 0.12, 50);
  ctx.fillStyle = '#c2a468'; ctx.fillRect(0, 620, W, 100);
  line([[1210, 640], [1215, 470]], 18, '#6a4c30'); ell(1215, 450, 80, 46, '#7a9a5a');
}
function bgSanto(t, k) {
  const g = ctx.createLinearGradient(0, 0, 0, 520); g.addColorStop(0, `rgb(${Math.round(250 - 60 * k)},${Math.round(160 - 40 * k)},${Math.round(110 + 30 * k)})`); g.addColorStop(1, '#ffd9a0'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  ell(640, 300, 90, 90, 'rgba(255,230,160,0.9)'); ctx.fillStyle = '#2d5a9a'; ctx.fillRect(0, 380, W, 150);
  for (let r = 0; r < 4; r++) for (let i = 0; i < 12; i++) { const x = (i * 130 + r * 53 + t * 10) % (W + 100) - 30; line([[x, 400 + r * 30], [x + 60, 400 + r * 30]], 3, 'rgba(255,230,170,0.35)'); }
  // beyaz evler
  const cubes = [[40, 440, 150, 110], [210, 400, 120, 100], [340, 460, 110, 90], [900, 430, 130, 110], [1040, 390, 150, 130], [1180, 450, 100, 90]];
  cubes.forEach(([x, y, w, h], i) => { ctx.fillStyle = '#fffaf0'; ctx.fillRect(x, y, w, h); ctx.fillStyle = '#e8dcc4'; ctx.fillRect(x + w - 14, y, 14, h); ctx.fillStyle = '#3a78c8'; ctx.fillRect(x + 18, y + 24, 26, 34); if (i % 2 === 0) { ctx.beginPath(); ctx.arc(x + w / 2, y, 34, Math.PI, 0); ctx.fillStyle = '#3a78c8'; ctx.fill(); } });
  ctx.fillStyle = '#efe2c8'; ctx.fillRect(0, 610, W, 110); ctx.fillStyle = '#d8c8a8'; for (let x = 0; x < W; x += 100) ctx.fillRect(x, 610, 3, 110);
}
function drawDonkey(o) {
  const { x, y, s, dir = 1, t = 0 } = o; const walk = o.walk == null ? 0 : Math.sin(o.walk); const hop = o.hop || 0;
  ctx.save(); ctx.translate(x, y - hop); ctx.scale(s * dir, s);
  const body = '#9a8a7a', dk = '#6a5a4a';
  [[-60, -1], [-30, 1], [40, -1], [70, 1]].forEach(([lx, sg], i) => line([[lx, -110], [lx + walk * sg * 18, -8]], 16, i % 2 ? dk : body));
  [[-60, -1], [-30, 1], [40, -1], [70, 1]].forEach(([lx, sg]) => ell(lx + walk * sg * 18 + 4, -6, 14, 8, '#3a2a1a'));
  ell(0, -150, 96, 52, body); ell(10, -130, 70, 30, '#cbbba8');
  line([[-92, -160], [-118, -120], [-112, -80]], 10, dk); ell(-112, -76, 10, 12, '#2a1a10');
  // boyun + kafa
  line([[70, -170], [116, -228]], 38, body); ell(140, -236, 40, 30, body, -0.3); ell(166, -224, 20, 15, '#cbbba8');
  ell(160, -224, 3, 3, '#3a2a1a'); ell(172, -222, 3, 3, '#3a2a1a');
  poly([[110, -250], [96, -316], [128, -256]], body, dk, 2); poly([[126, -256], [124, -322], [150, -258]], body, dk, 2);
  ell(132, -244, 8, 8, '#fff'); ell(134 + (o.look || 0) * 2, -244, 4, 4, o.heart ? '#e24e7a' : '#222');
  if (o.heart) { ctx.font = `bold 30px ${FONT}`; ctx.fillStyle = '#e24e7a'; ctx.textAlign = 'center'; ctx.fillText('♥', 138 + Math.sin(t * 6) * 6, -276 - ((t * 40) % 50)); }
  ell(166, -214 + (o.talk || 0) * 4, 12, 4 + (o.talk || 0) * 6, '#5a2a2a');
  ctx.restore();
}
function bags(x, y, k) { [[0, 0, '#3a78c8'], [34, -42, '#c64a4a'], [-6, -86, '#5aa05a']].forEach(([dx, dy, c]) => { ctx.fillStyle = c; ctx.beginPath(); ctx.roundRect(x + dx - 34, y + dy - 80, 68, 80, 8); ctx.fill(); line([[x + dx - 12, y + dy - 80], [x + dx - 12, y + dy - 96], [x + dx + 12, y + dy - 96], [x + dx + 12, y + dy - 80]], 5, '#222'); }); }
function wheel(x, y, rot) { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.strokeStyle = '#222'; ctx.lineWidth = 8; ctx.beginPath(); ctx.arc(0, 0, 30, 0, 7); ctx.stroke(); line([[-30, 0], [30, 0]], 6, '#222'); line([[0, 0], [0, 30]], 6, '#222'); ell(0, 0, 7, 7, '#c9a42e'); ctx.restore(); }
function slipper(x, y, rot) { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ell(0, 0, 46, 18, '#e8668a'); ell(6, -4, 28, 10, '#f48aaa'); ell(-14, 2, 12, 8, '#c84a6a'); ctx.restore(); }
function people(t, list) { // list: [x,y,col,rot,dy]
  list.forEach(([x, y, c, rot, dy]) => { ctx.save(); ctx.translate(x, y + (dy || 0)); ctx.rotate(rot || 0); line([[-8, -6], [-8, -62]], 14, '#3a3a4a'); line([[8, -6], [8, -62]], 14, '#3a3a4a'); poly([[-24, -56], [24, -56], [20, -130], [-20, -130]], c); ell(0, -154, 20, 22, '#e8c49a'); ell(0, -170, 21, 12, '#3a2a1a'); line([[18, -116], [34, -160]], 5, '#e8c49a'); ctx.fillStyle = '#222'; ctx.fillRect(28, -176, 14, 22); ctx.restore(); });
}
function sign(x, y, txt, w = 180) { ctx.save(); ctx.translate(x, y); ctx.fillStyle = '#fffaf0'; ctx.beginPath(); ctx.roundRect(-w / 2, -50, w, 50, 8); ctx.fill(); ctx.strokeStyle = '#c64a4a'; ctx.lineWidth = 4; ctx.stroke(); ctx.fillStyle = '#c64a4a'; ctx.font = `bold 24px ${FONT}`; ctx.textAlign = 'center'; ctx.fillText(txt, 0, -16); ctx.restore(); }
function stoneOn(on) { ctx.filter = on ? 'grayscale(1) contrast(1.15) brightness(1.05)' : 'none'; }
function shake(t, a, b, amp) { if (t > a && t < b) { ctx.translate((Math.random() - 0.5) * amp, (Math.random() - 0.5) * amp); } }
Object.assign(SPK, { 'MEDUSA': '#8fe0a0', 'EROS': '#ff9ac8', 'GÖREVLİ': '#ffb0a0', 'HERA': '#ff8ec0' });
const align = x => { if (T < x) beat(x - T); };
const PGUARD = { robe: '#fffaf0', edge: '#d8d0c0', hair: '#8a1a1a', skin: '#f0c4a0', leaf: '#8a1a1a' };
const PMED = { robe: '#6ab08a', edge: '#4a8a6a', hair: '#3a8a3a', skin: '#9ed8a0', leaf: '#3a8a3a' };
const PEROS = { robe: '#ffe0f0', edge: '#e8a0c0', hair: '#ffd24a', skin: '#f6cfa8', leaf: '#ff7aa8' };
const PDON = { robe: '#a06ac8', edge: '#7a4aa0', hair: '#4a2a3a', skin: '#f0c4a0', leaf: '#7a2a5a' };
const PPOS = { robe: '#7ec8e8', edge: '#4a98c0', hair: '#c9eef0', skin: '#f0c4a0', leaf: '#4aa0a0' };

// ======================= GÜN 2: İTALYA =======================
function say(who, txt, gap = 0.25) { const d = Math.max(2.2, txt.length * 0.066 + 0.9); const a = T; LN.push([a, a + d, who, txt]); T += d + gap; return a; }
function clampv(k) { return Math.max(0, Math.min(1, k)); }
Object.assign(SPK, { 'GLADYATÖR': '#ff8a6a', 'SEZAR': '#e0a0ff', 'İTALYAN': '#9ae0a0', 'NEPTÜN': '#7fe0d0', 'BAŞKAN': '#b0c0ff', 'TURİST': '#ffe48a', 'GONDOLCU': '#ff9a9a', 'PİZZACI': '#ffb070' });
const GL = 'GLADYATÖR', SZ = 'SEZAR', IT = 'İTALYAN', NP = 'NEPTÜN', BK = 'BAŞKAN', TR = 'TURİST', GN = 'GONDOLCU', PZ = 'PİZZACI';
const PGL = { robe: '#b8453a', edge: '#7a2a22', hair: '#3a2a1a', skin: '#e8b890', leaf: '#c9a42e' };
const PSZ = { robe: '#8a2a6a', edge: '#5a1a44', hair: '#6a5a4a', skin: '#f0c4a0', leaf: '#c9a42e' };
const PIT = { robe: '#f4f0e0', edge: '#c64a4a', hair: '#1a1a1a', skin: '#e8b890', leaf: '#1a1a1a' };
const PNP = { robe: '#7ec8e8', edge: '#4a98c0', hair: '#c9eef0', skin: '#f0c4a0', leaf: '#4aa0a0' };
const PBK = { robe: '#4a5a8a', edge: '#2a3a6a', hair: '#8a8a8a', skin: '#f0c4a0', leaf: '#8a8a8a' };
const PGN = { robe: '#ffffff', edge: '#c64a4a', hair: '#1a1a1a', skin: '#e8b890', leaf: '#c64a4a' };
const PPZ = { robe: '#fffaf0', edge: '#d8d0c0', hair: '#3a2a1a', skin: '#f0c4a0', leaf: '#3a2a1a' };
function NPC(t, x, pal, who, o) { drawZeus(Object.assign({ x, y: GY, s: 0.9, dir: -1, t, alive: 1, talk: who ? talkOf(t, who) : 0, look: -1, pal, nobeard: true, prop: 'none', bolt: -1 }, o || {})); }
function flashT(t, c, w = 0.3) { const k = Math.max(0, 1 - Math.abs(t - c) / w); if (k > 0) { ctx.fillStyle = `rgba(255,255,255,${k})`; ctx.fillRect(0, 0, W, H); } }
function dust(x, y, t, t0, dur, n) { if (t < t0 || t > t0 + dur) return; const k = (t - t0) / dur; for (let i = 0; i < n; i++) { ctx.globalAlpha = 0.6 * (1 - k); ell(x + (rnd(i) - 0.5) * 220 * (0.3 + k), y - 20 - 70 * k * rnd(i + 3), 24 + 30 * k, 18 + 20 * k, '#e8d8b0'); } ctx.globalAlpha = 1; }
function thumb(x, y, ang) { ctx.save(); ctx.translate(x, y); ell(0, 0, 22, 18, '#f6cfa8'); ctx.translate(0, -8); ctx.rotate(ang); line([[0, 0], [0, -34]], 14, '#f6cfa8'); ctx.restore(); }
function lion(x, y, s, dir, t, o) {
  o = o || {}; ctx.save(); ctx.translate(x, y); ctx.scale(s * dir, s);
  const wg = Math.sin(t * 8) * 8;
  [-60, -30, 40, 70].forEach((l, i) => line([[l, -70], [l + (o.walk ? Math.sin(t * 12 + i * 1.6) * 16 : 0), -6]], 18, '#c8943c'));
  ell(0, -100, 90, 44, '#d9a44a'); line([[-88, -110], [-132, -96 + wg], [-140, -56]], 8, '#c8943c'); ell(-140, -50, 11, 13, '#7a4a1a');
  ell(88, -138, 64, 64, '#8a4a1a'); for (let i = 0; i < 14; i++) { const a = i / 14 * 6.28; ell(88 + Math.cos(a) * 58, -138 + Math.sin(a) * 58, 18, 18, '#8a4a1a'); }
  ell(94, -136, 42, 40, '#e8b860'); ell(80, -146, 6, 6, '#fff'); ell(108, -146, 6, 6, '#fff'); ell(82, -146, 3, 3, '#222'); ell(110, -146, 3, 3, '#222');
  ell(98, -122, 14, 9, '#5a2a1a');
  if (o.cry) { for (let k = 0; k < 2; k++) ell(80 + k * 28, -132 + ((t * 120 + k * 20) % 40), 3.5, 6, '#7ac8ff'); }
  ctx.restore();
}
// ---- arka planlar
function bgColo(t) {
  skyDay(); ctx.fillStyle = '#d6b98a'; ctx.fillRect(0, 150, W, 470); ctx.fillStyle = '#caa876'; ctx.fillRect(0, 150, W, 14);
  for (let tr = 0; tr < 3; tr++) for (let x = 20; x < W; x += 110) { const y = 180 + tr * 140; ctx.fillStyle = '#6a4a30'; ctx.fillRect(x, y + 50, 64, 90); ctx.beginPath(); ctx.arc(x + 32, y + 50, 32, Math.PI, 0); ctx.fill(); }
  for (let i = 0; i < 26; i++) { const bob = Math.sin(t * 6 + i) * 4; ell(30 + i * 50, 140 + bob, 11, 12, ['#e87aa8', '#3a78c8', '#5aa05a', '#d9a02e'][i % 4]); }
  ctx.fillStyle = '#e6cf98'; ctx.fillRect(0, 600, W, 120); ctx.fillStyle = '#d6bd80'; for (let i = 0; i < 30; i++) ell(rnd(i + 11) * W, 615 + rnd(i + 5) * 95, 18, 3, 'rgba(160,120,60,0.3)');
}
function bgTrevi(t) {
  skyDay(); ctx.fillStyle = '#e8dcc0'; ctx.fillRect(150, 110, 980, 430); ctx.fillStyle = '#d6c8a4'; ctx.fillRect(150, 110, 980, 24);
  poly([[130, 110], [640, 40], [1150, 110]], '#f0e4c6', '#cdbd94', 3);
  [220, 380, 900, 1060].forEach(x => column(x, 540, 340, 0, 60));
  ctx.fillStyle = '#9a8a6a'; ctx.beginPath(); ctx.roundRect(520, 190, 240, 350, [120, 120, 0, 0]); ctx.fill();
  ctx.fillStyle = '#d9b87c'; ctx.fillRect(0, 600, W, 120); ctx.fillStyle = '#c8a468'; for (let x = 0; x < W; x += 90) ctx.fillRect(x, 600, 4, 120);
  ctx.fillStyle = '#d8ccb0'; ctx.beginPath(); ctx.roundRect(100, 520, 1080, 110, 18); ctx.fill();
  ctx.fillStyle = '#58b8e0'; ctx.beginPath(); ctx.roundRect(116, 536, 1048, 80, 12); ctx.fill();
  for (let i = 0; i < 9; i++) { const x = (i * 140 + t * 30) % 1080 + 110; line([[x, 560 + (i % 3) * 18], [x + 60, 560 + (i % 3) * 18]], 3, 'rgba(255,255,255,0.55)'); }
}
function pisaTower(x, base, ang, s) {
  ctx.save(); ctx.translate(x, base); ctx.rotate(ang);
  for (let i = 0; i < 8; i++) { const y = -i * 50 * s; ctx.fillStyle = i % 2 ? '#f2ecdc' : '#e6dfca'; ctx.fillRect(-46 * s, y - 50 * s, 92 * s, 50 * s); for (let k = -2; k <= 2; k++) ell(k * 17 * s, y - 25 * s, 6 * s, 14 * s, '#8a7a5a'); }
  ctx.fillStyle = '#cfc4a8'; ctx.fillRect(-36 * s, -400 * s - 34 * s, 72 * s, 34 * s); ctx.fillStyle = '#8a7a5a'; ctx.fillRect(-12 * s, -400 * s - 28 * s, 24 * s, 22 * s);
  ctx.restore();
}
function house(x, base, w, h, ang, col) { ctx.save(); ctx.translate(x, base); ctx.rotate(ang); ctx.fillStyle = col; ctx.fillRect(-w / 2, -h, w, h); poly([[-w / 2 - 8, -h], [0, -h - 50], [w / 2 + 8, -h]], '#b8553a'); for (let i = 0; i < 2; i++) { ctx.fillStyle = '#4a6a8a'; ctx.fillRect(-w / 2 + 14 + i * (w / 2), -h + 24, 22, 30); } ctx.restore(); }
function bgPisa(t) { skyDay(); ctx.fillStyle = '#7ab05a'; ctx.fillRect(0, 560, W, 160); ctx.fillStyle = '#6a9a4a'; for (let i = 0; i < 30; i++) ell(rnd(i + 3) * W, 575 + rnd(i + 9) * 130, 30, 4, 'rgba(60,110,40,0.5)'); }
function bgVenice(t) {
  const g = ctx.createLinearGradient(0, 0, 0, 440); g.addColorStop(0, '#f6a070'); g.addColorStop(1, '#ffd9a8'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  ell(640, 330, 80, 80, 'rgba(255,240,190,0.9)');
  const cols = ['#e8a890', '#e8d090', '#a8c8d8', '#d8a0b0', '#c8d8a0'];
  for (let i = 0; i < 9; i++) { const x = i * 150 - 20, h = 160 + rnd(i + 1) * 120; ctx.fillStyle = cols[i % 5]; ctx.fillRect(x, 460 - h, 140, h); poly([[x - 6, 460 - h], [x + 70, 460 - h - 30], [x + 146, 460 - h]], '#b8553a'); for (let k = 0; k < 3; k++) { ctx.fillStyle = '#5a4a5a'; ctx.beginPath(); ctx.roundRect(x + 18 + k * 40, 460 - h + 30, 22, 40, [11, 11, 0, 0]); ctx.fill(); } }
  ctx.fillStyle = '#3a78a8'; ctx.fillRect(0, 460, W, 260);
  for (let r = 0; r < 7; r++) for (let i = 0; i < 9; i++) { const x = (i * 160 + r * 61 + t * 12 * (r % 2 ? 1 : -1)) % (W + 160) - 60; line([[x, 480 + r * 34], [x + 70, 480 + r * 34]], 3, 'rgba(255,230,190,0.28)'); }
}
function hull(x, y, sink) { ctx.save(); ctx.translate(x, y); poly([[-270, -100], [-235, 0], [-150, 36], [150, 36], [235, 0], [270, -100], [205, -62], [-205, -62]], '#14141c', '#c9a42e', 3); ctx.restore(); }
function bgNapoli(t, rage, er, calm) {
  const g = ctx.createLinearGradient(0, 0, 0, 520); g.addColorStop(0, '#7fc8f0'); g.addColorStop(1, '#ffe0b0'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  ctx.fillStyle = '#3a78c8'; ctx.fillRect(0, 440, W, 40);
  poly([[200, 520], [560, 150], [720, 150], [1080, 520]], '#7a6a5a'); poly([[640, 150], [720, 150], [1080, 520], [760, 520]], '#6a5a4a'); ell(640, 150, 80, 15, '#3a2a22');
  const sm = er > 0 && calm < 1 ? 1 : 0.5;
  for (let i = 0; i < 8; i++) { const k = ((t * 0.25 + i / 8) % 1); const c = calm > 0.5 ? '#f0f0f0' : (er > 0 ? '#4a3a3a' : '#9a9a9a'); ctx.globalAlpha = (1 - k) * 0.7 * sm; ell(640 + Math.sin(i * 2 + t) * 30 + k * 40, 130 - k * 150, 36 + k * 50, 28 + k * 36, c); } ctx.globalAlpha = 1;
  if (er > 0) { const L = er * (1 - calm); ctx.save(); ctx.strokeStyle = '#ff6a1a'; ctx.lineCap = 'round'; ctx.lineWidth = 18; ctx.beginPath(); ctx.moveTo(640, 155); ctx.lineTo(640 + 300 * L, 155 + 400 * L); ctx.stroke(); ctx.beginPath(); ctx.moveTo(660, 155); ctx.lineTo(660 - 340 * L, 155 + 380 * L); ctx.stroke(); ctx.restore(); for (let i = 0; i < 12; i++) { const k = (t * 1.3 + i / 12) % 1; ctx.globalAlpha = L; ell(640 + (i - 6) * 26 * k, 150 - 260 * Math.sin(k * 3.14) * rnd(i + 2) - 20, 9, 9, '#ff9a2a'); } ctx.globalAlpha = 1; }
  ctx.fillStyle = '#d9b87c'; ctx.fillRect(0, 600, W, 120); ctx.fillStyle = '#c8a468'; for (let x = 0; x < W; x += 100) ctx.fillRect(x, 600, 4, 120);
  if (rage > 0) { ctx.fillStyle = `rgba(160,20,10,${rage * 0.28 * (1 - calm)})`; ctx.fillRect(0, 0, W, H); }
}
function pizzaStand(t) { poly([[860, 470], [1250, 470], [1280, 400], [830, 400]], '#c64a4a'); for (let i = 0; i < 6; i++) poly([[830 + i * 75, 400], [830 + i * 75 + 37, 400], [860 + i * 75 + 8, 470], [860 + i * 75 - 30, 470]], '#fffaf0'); }
function pizzaCounter(t, pz) { ctx.fillStyle = '#8a5a3a'; ctx.fillRect(860, 540, 420, 180); ctx.fillStyle = '#a8764a'; ctx.fillRect(850, 530, 440, 18); if (pz) { ell(1000, 528, 70, 14, '#e8b860'); ell(1000, 526, 60, 11, '#c64a4a'); for (let i = 0; i < 5; i++) ell(975 + i * 14, 524 + (i % 2) * 3, 6, 4, '#ffe24a'); } }
function chefHat(x, y, s) { ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.roundRect(x - 36 * s, y - 395 * s - 70 * s, 72 * s, 60 * s, 14); ctx.fill(); ctx.fillRect(x - 40 * s, y - 395 * s, 80 * s, 14 * s); ell(x - 26 * s, y - 395 * s - 70 * s, 22 * s, 20 * s, '#fff'); ell(x + 26 * s, y - 395 * s - 70 * s, 22 * s, 20 * s, '#fff'); }
function gondolaSetup() { }

// ============ BAŞLIK ============
{ const sc = S('kart0', 'card'); beat(4.5); sc.draw = t => bgCard(t, '♛  Küçük Hanım Avrupa’da  ♛', '2. Bölüm: İtalya', '', ''); endS(sc); }

// ============ PERDE 1: ROMA / KOLEZYUM ============
{ const sc = S('kolose', 'ital'); let tPush, tLion, tSniff, tSpr, tFlee, tSez, tThumb, tBr;
  beat(0.3);
  say(AY, 'Roma. Kolezyum. İki bin yıllık.');
  say(KHN, 'Dökülüyor. Bakımsız.');
  say(GL, 'Bilet yirmi euro. Aslanla fotoğraf elli.');
  say(KHN, 'Ayı bedava girer mi?');
  say(GL, 'Bedava girenler arenaya iner.');
  say(AY, 'Ben biletliyim!');
  say(KHN, 'Bilet bende kaldı.', 0.1);
  tPush = beat(0.9); fx('whoosh', tPush);
  say(AY, 'Silahım var mı?');
  say(GL, 'Bir tane. Cesaret.');
  say(AY, 'Onu otelde bıraktım.');
  say(GL, 'Seyirci kan istiyor.');
  say(KHN, 'Seyirci patlamış mısır alsın.');
  say(GL, 'Mısır mı satıyorsun?');
  say(KHN, 'Yüzde otuz sana.', 0.1);
  tLion = beat(1.0); fx('boom', tLion);
  say(AY, 'Küçük Hanım! Aslan geliyor!');
  say(KHN, 'Kıpırdama. Reklam çekiyorum.');
  say(AY, 'Beni yiyecek!');
  say(KHN, 'Işığı bozma.', 0.1);
  tSniff = beat(1.0);
  tSpr = say(KHN, 'ÇİRKİN ASLAN!', 0.1); fx('cig', tSpr); fx('sprey', tSpr + 0.1);
  tFlee = beat(2.0); fx('pirt', tFlee + 0.3);
  say(GL, 'On yıldır hiç kaçmamıştı.');
  tSez = beat(0.5); fx('whoosh', tSez);
  say(SZ, 'Başparmak kimde?');
  say(KHN, 'Bende.');
  say(SZ, 'Aşağı mı, yukarı mı?', 0.1);
  tThumb = beat(0.5);
  say(KHN, 'Yan. İdare eder.');
  say(SZ, 'Yan diye bir şey yok!');
  say(KHN, 'Şimdi var.');
  say(AY, 'Sezar, arkana dikkat et.');
  say(SZ, 'Sen de mi, Brütüs?');
  say(AY, 'Ben Ayı’yım.');
  tBr = say(SZ, 'Alışkanlık.', 0.3);
  say(KHN, 'Ben imparatoriçeyim artık.');
  say(SZ, 'Kim dedi?');
  say(KHN, 'Başparmak.', 0.3); beat(0.8);
  sc.draw = t => {
    bgColo(t);
    const pushed = ease(seg(t, tPush, tPush + 0.8)); const ayx = lerp(470, 760, pushed); const hop = Math.sin(pushed * 3.14) * 140;
    const gx = lerp(1100, 1400, ease(seg(t, tPush + 0.9, tPush + 2.2)));
    if (gx < 1380) NPC(t, t < tPush + 0.9 ? 1100 : gx, PGL, GL, { dir: -1, walk: t > tPush + 0.9 ? t * 8 : null, s: 0.95 });
    // aslan
    const lx = t < tLion ? 1500 : (t < tFlee ? lerp(1500, 960, ease(seg(t, tLion, tLion + 1.0))) : lerp(960, 1700, ease(seg(t, tFlee + 0.3, tFlee + 1.6))));
    if (t > tLion && lx < 1650) { const walking = t < tLion + 1.0 || t > tFlee + 0.3; lion(lx + (t > tSniff && t < tSpr ? Math.sin(t * 5) * 8 : 0), GY - 2, 0.95, -1, t, { walk: walking, cry: t > tFlee }); }
    puffs(lx, GY - 140, t, tSpr, 1.3, 12);
    if (t > tSpr + 0.3 && t < tFlee + 1.0) txtPop(lx - 40, GY - 360, 'HAPŞU!', t, tSpr + 0.4, 70, '#9a6ad8', 1.0);
    AYI(t, { x: ayx, y: null, conf: t > tLion, blush: 0.4, look: 1, walk: pushed > 0 && pushed < 1 ? t * 12 : null });
    // KH
    const spray = t >= tSpr && t < tSpr + 1.3;
    KH(t, { x: 260, expr: t < tLion ? 'smug' : (spray ? 'angry' : (t > tFlee ? 'laugh' : 'smug')), arms: spray ? 'cross' : 'down', blush: 0.3 });
    if (spray) bottle(380, GY - 300, -0.4, '#d9a0ff');
    if (t > tLion && t < tFlee) { ctx.fillStyle = '#222'; ctx.fillRect(330, GY - 330, 40, 26); ell(350, GY - 316, 8, 8, '#e24e4e'); }
    // Sezar
    if (t >= tSez) { ctx.save(); ctx.globalAlpha = seg(t, tSez, tSez + 0.5); ctx.fillStyle = '#6a2a52'; ctx.fillRect(1000, 380, 220, 100); ctx.fillStyle = '#c9a42e'; ctx.fillRect(1000, 376, 220, 10); NPC(t, 1110, PSZ, SZ, { s: 0.6, dir: -1, y: 376 }); ctx.restore(); }
    if (t >= tThumb) { thumb(430, GY - 330, ease(seg(t, tThumb, tThumb + 0.5)) * 1.57); }
    if (t > tThumb + 0.5 && t < tThumb + 1.6) txtPop(640, 250, 'İDARE EDER', t, tThumb + 0.5, 60, '#e24e4e', 1.0);
    dust(ayx, GY, t, tPush + 0.7, 0.9, 6);
    flashT(t, tSez);
  }; endS(sc); }

// ============ PERDE 2: ROMA / TREVİ ============
{ const sc = S('trevi', 'ital'); let tC1, tC2, tC3, tNep, tIt, tOx0, tOx1, tOxFlash, tQ, tGo, tRun;
  beat(0.3);
  say(KHN, 'Trevi Çeşmesi. Para atınca dilek tutuluyor.');
  say(AY, 'Bir bozuk para, bir dilek.');
  say(KHN, 'Kaç para atarsam o kadar dilek?');
  say(AY, 'Mantıken...', 0.1);
  tC1 = say(KHN, 'Bir. Sıcak su.', 0.1); fx('coin', tC1 + 0.6);
  beat(1.3);
  tC2 = say(KHN, 'İki. Çilek.', 0.1); fx('coin', tC2 + 0.6);
  beat(1.3);
  say(AY, 'Paran bitti.', 0.1);
  tC3 = say(KHN, 'Üç. Daha çok cüzdan.', 0.1); fx('coin', tC3 + 0.9);
  beat(1.4); fx('boom', tC3 + 2.0);
  tNep = say(NP, 'Dilekler tamam. KDV ayrı.');
  say(AY, 'Bunların hepsi benim cüzdanım.');
  say(KHN, 'Dilek tutmak pahalı.', 0.3);
  tIt = beat(0.6); fx('whoosh', tIt);
  say(IT, 'Ciao bella! Bir gül, bir kalp.');
  say(IT, 'Ve bir şarkı!', 0.1);
  tOxFlash = beat(0.5); fx('whoosh', tOxFlash); tOx0 = T; OXR.push([tOx0, tOx0 + 12]);
  say('ÖKÜZ', 'Gül mü? Ben bahçıvan getirdim.');
  say(IT, 'Biz makarnayı al dente severiz.');
  say('ÖKÜZ', 'Ben de. Sert, ama içi sıcak.');
  say(IT, 'Biz ellerimizle anlatırız!');
  say(KHN, 'Ellerini bağla.', 0.1);
  say(IT, '…');
  say(AY, 'Konuşamıyor.');
  say(KHN, 'Sessiz erkek. Çok çekici.', 0.3);
  say(KHN, 'Reklam arası. Sıraya girin.', 0.3);
  tQ = beat(0.8);
  say(IT, 'Sıra numaram kaç?');
  say(KHN, 'Kırk yedi. Valiz taşıyan önde.', 0.1);
  tGo = beat(0.4); fx('vroom', tGo);
  tOx1 = T; tRun = tGo;
  tOx1 = beat(1.2); fx('whoosh', tOx1 + 0.2);
  say(AY, 'Dilek tutacaktım. Kimse sormadı.');
  say(KHN, 'Söyle.');
  say(AY, 'Söylersem tutmaz.');
  say(KHN, 'Zaten tuttu.', 0.3); beat(1.0);
  OXR.length = 0; OXR.push([tOx0, tOx1 + 0.2]);
  const MEN = [PIT, PIT, PIT, PIT]; const menCol = ['#c64a4a', '#3a78c8', '#5aa05a', '#d9a02e', '#9a5ac8', '#e87aa8', '#c64a4a', '#3a78c8'];
  sc.draw = t => {
    bgTrevi(t);
    const awake = t >= tNep - 1.0;
    NPC(t, 640, PNP, NP, { s: 0.8, y: 545, alive: awake ? 1 : 0, prop: 'trident', dir: 1, look: 0 });
    ctx.fillStyle = '#58b8e0'; ctx.globalAlpha = 0.5; ctx.fillRect(116, 536, 1048, 80); ctx.globalAlpha = 1;
    // dilekler
    if (t > tC1 + 0.6 && t < tC1 + 3) { for (let i = 0; i < 6; i++) { const k = ((t - tC1 - 0.6) * 0.5 + i / 6) % 1; ctx.globalAlpha = 1 - k; ell(560 + i * 24 + Math.sin(t * 3 + i) * 12, 520 - 220 * k, 30 + 16 * k, 22 + 10 * k, '#fff'); } ctx.globalAlpha = 1; }
    if (t > tC2 + 0.6 && t < tC2 + 3) { for (let i = 0; i < 8; i++) { const k = clampv((t - tC2 - 0.6 - i * 0.12) / 1.0); if (k > 0 && k < 1) { ell(420 + i * 62, 120 + 480 * k, 14, 16, '#e24e4e'); ell(420 + i * 62, 106 + 480 * k, 8, 4, '#4aa04a'); } } }
    // cüzdanlar
    if (t > tC3 + 0.8 && t < tC3 + 3.2) { for (let i = 0; i < 12; i++) { const k = clampv((t - tC3 - 0.8 - i * 0.1) / 0.8); if (k > 0 && k < 1) { ctx.save(); ctx.translate(180 + i * 85, -40 + 640 * k); ctx.rotate(i + k * 5); ctx.fillStyle = '#6a4226'; ctx.fillRect(-22, -14, 44, 28); ctx.fillStyle = '#c9a42e'; ctx.fillRect(-4, -6, 8, 8); ctx.restore(); } } }
    // karakterler
    const ox = isOx(t); const ayx = 250;
    let kx = 470;
    const men = [];
    const arrive = ease(seg(t, tIt, tIt + 1.2)); const leave = ease(seg(t, tGo, tGo + 1.4));
    const xs = [1000, 1090, 1180, 1270];
    if (t > tIt && t < tGo + 2.5) { for (let i = 0; i < 4; i++) { const qx = t < tQ ? lerp(1500, 860 + i * 70, arrive) : lerp(860 + i * 70, 760 + i * 80, ease(seg(t, tQ, tQ + 0.8))); const px = t > tGo ? lerp(qx, 1700, leave) : qx; NPC(t, px, PIT, i === 0 ? IT : null, { s: 0.85, dir: -1, walk: (t < tIt + 1.2 || t > tGo) ? t * 9 : null }); if (t > tIt + 1.0 && t < tQ + 3) { line([[px - 30, GY - 200], [px - 40, GY - 270]], 6, '#3a8a3a'); ell(px - 42, GY - 280, 11, 11, '#e24e4e'); } if (t > tGo) bags(px + 30, GY - 20, 0); } }
    if (t > tQ + 0.8 && t < tGo) { ctx.save(); ctx.font = `bold 34px ${FONT}`; ctx.fillStyle = '#c64a4a'; ctx.textAlign = 'center'; ctx.fillText('SIRA NO: 47', 950, 330); ctx.restore(); }
    KH(t, { x: kx, expr: t > tIt && t < tGo ? 'smug' : 'laugh', arms: t > tIt && t < tGo ? 'cross' : 'down', blush: 0.4 });
    AYI(t, { x: ayx, ox, blush: 0.4, look: 1, conf: t > tIt && !ox });
    flashT(t, tOxFlash + 0.5, 0.25); flashT(t, tOx1 + 0.2, 0.25);
  }; endS(sc); }

// ============ PERDE 3: PİZA / EĞRİ KULE ============
{ const sc = S('piza', 'ital'); let tPush, tBel, tTilt, tTur2, tFee;
  beat(0.3);
  say(AY, 'Piza. Eğri Kule.');
  say(KHN, 'Eğri.');
  say(AY, 'Meşhur olmasının sebebi bu.');
  say(KHN, 'Bu bana dokunuyor. Omzu düşük.');
  say(AY, 'Kulenin omzu mu var?');
  say(KHN, 'Hepsinin var.');
  say(AY, 'Küçük Hanım, dokunma.');
  say(KHN, 'Bir dakika.', 0.1);
  tPush = beat(1.6); fx('boom', tPush + 0.9);
  tBel = say(BK, 'EĞRİ KULEYİ KİM DÜZELTTİ?!');
  say(KHN, 'Yamuk duruyordu.');
  say(BK, 'Eğri olduğu için para kazanıyorduk!');
  say(TR, 'Düz kule için gelmedik.', 0.1);
  beat(1.0);
  say(BK, 'Şimdi biz ne olacağız?');
  say(KHN, 'Hepsini eğeriz.');
  say(AY, 'Küçük Hanım, bu şehir!');
  say(KHN, 'Eğrilik moda.', 0.1);
  tTilt = beat(3.0); fx('boom', tTilt + 0.3); fx('boom', tTilt + 1.1); fx('boom', tTilt + 1.9);
  tTur2 = say(TR, 'Dünyanın tek düz kulesi!');
  say(BK, 'Bilet on beş euro!');
  say(KHN, 'Yüzde otuz bana.');
  say(BK, 'Her şehirde aynısı mı?');
  say(KHN, 'Her şehirde.', 0.1);
  say(AY, 'Şimdi şehir eğri, kule düz.');
  say(KHN, 'Dengeli.', 0.3);
  say(AY, 'Yoruldum. Yaslanabilir miyim?');
  say(KHN, 'Yaslan. Ama eğri durma.', 0.3); beat(0.8);
  const HS = [[120, 120, 150, '#e8a890'], [330, 100, 130, '#e8d090'], [900, 130, 150, '#a8c8d8'], [1110, 100, 160, '#d8a0b0'], [520, 90, 120, '#c8d8a0']];
  sc.draw = t => {
    bgPisa(t);
    const tilt = ease(seg(t, tTilt, tTilt + 2.4));
    HS.forEach(([x, w, h, c], i) => house(x, 580, w, h, [-1, 1, -1, 1, 1][i] * 0.2 * tilt, c));
    const ang = t < tPush ? 0.1 : lerp(0.1, 0, ease(seg(t, tPush + 0.4, tPush + 1.0)));
    pisaTower(700, 590, ang, 0.9);
    dust(700, 600, t, tPush + 0.9, 1.2, 8);
    if (t > tPush + 0.9 && t < tPush + 1.7) txtPop(520, 300, 'KLANK!', t, tPush + 0.9, 80, '#e24e4e', 0.8);
    // turistler
    const away = t > tBel + 3 && t < tTur2 - 0.3;
    if (t < tBel + 6 || t > tTur2 - 0.5) { const px = t < tBel + 6 ? [180, 260, 340] : [180, 260, 340, 900, 980]; const out = t > tBel + 4.5 && t < tTur2 - 0.5 ? 0 : 1; if (out) people(t, px.map((x, i) => [x + Math.sin(t * 3 + i) * 3, 690 + (i % 2) * 6, ['#e87aa8', '#3a78c8', '#5aa05a', '#d9a02e', '#9a5ac8'][i], 0, 0])); }
    if (t > tTur2) { for (let i = 0; i < 4; i++) { const f = Math.sin(t * 9 + i * 2); if (f > 0.9) { ctx.fillStyle = 'rgba(255,255,255,0.8)'; ell(220 + i * 110, 480, 24, 24, 'rgba(255,255,255,0.85)'); } } sign(700, 706, 'DÜZ KULE 15 €', 260); }
    // BAŞKAN
    if (t > tBel - 0.8) NPC(t, 1060, PBK, BK, { s: 0.9, dir: -1, look: -1 });
    // Ayı iter, KH
    const pushing = t > tTilt && t < tTilt + 2.4;
    let ayx = 400, khx = 540;
    if (t < tPush) { ayx = 360; khx = lerp(640, 560, ease(seg(t, tPush - 1.0, tPush))); }
    if (t > tPush) { khx = 500; ayx = 380; }
    const ayw = pushing ? ease(seg(t, tTilt, tTilt + 2.4)) : 0;
    if (pushing) ayx = lerp(150, 1000, ayw);
    if (t > tTilt + 2.4) ayx = 1000;
    const sit = t > tFee;
    KH(t, { x: pushing ? 560 : khx, expr: t < tPush ? 'smug' : (t < tPush + 1.0 ? 'angry' : 'laugh'), arms: 'down', blush: 0.3, sweat: t > tPush && t < tPush + 1.5, tilt: t > tPush - 0.6 && t < tPush + 0.8 ? 0.2 : 0 });
    AYI(t, { x: ayx, walk: pushing ? t * 12 : null, blush: 0.4, look: 1, conf: t > tTilt && !pushing });
    flashT(t, tPush + 0.9, 0.2);
  }; endS(sc); }

// ============ PERDE 4: VENEDİK ============
{ const sc = S('venedik', 'gondol'); let tKe, tHit, tSing, tSink, tSink2, tAyS, tFish, tNap, tMotor, tGoR, tFren;
  beat(0.3);
  say(GN, 'Gondol. Yirmi dakika. İki yüz euro.');
  say(KHN, 'Yirmi dakikaya mı?');
  say(GN, 'Şarkı dahil.');
  say(KHN, 'Şarkı çıkarılsın, indirim.');
  say(GN, 'Şarkı çıkmaz. O benim kimliğim.', 0.1);
  tSing = say(GN, '♪ O sole miiiiio ♪', 0.1);
  say(GN, 'Gondol romantiktir. Ay, su, yalnızlık.');
  say(KHN, 'Üç kişiyiz.');
  say(GN, 'Ben sayılmam. Ben mobilyayım.', 0.3);
  say(KHN, 'Su kokuyor.');
  say(AY, 'Venedik batıyor.');
  say(KHN, 'Neden?');
  say(AY, 'Yılda iki milim.', 0.1);
  tSink = beat(1.0); fx('splash', tSink);
  say(GN, 'İki milim. Sizinle iki saniye.');
  say(AY, 'Ben hafifim.', 0.1);
  tSink2 = beat(1.0); fx('splash', tSink2);
  say(KHN, 'Evet. Su da öyle düşünüyor.');
  say(GN, 'Aşıklar Köprüsü. Eğilin.', 0.0);
  tKe = say(KHN, 'Ayı, eğil.', 0.0); tHit = tKe + 1.1; fx('boom', tHit); beat(2.5);
  say(AY, 'Geç söylüyorsun.');
  say(KHN, 'Sen geç eğildin.', 0.3);
  say(GN, 'Siz kürek çekin, ben dinleyeyim.', 0.1);
  tAyS = say(AY, '♪ Küçük Haaanım ♪', 0.1); tFish = tAyS + 0.5; fx('pirt', tFish);
  say(GN, 'Balıklar protesto ediyor.');
  say(AY, 'Beğendin mi?');
  say(KHN, 'Hayır. Ama devam.', 0.3);
  say(KHN, 'Uyumuyorum. Aya bakıyorum.', 0.1);
  tNap = beat(2.2);
  say(AY, 'Küçük Hanım?');
  say(KHN, 'Sessiz. Ay dinleniyor.', 0.3);
  say(KHN, 'Valiz, kontak.', 0.1);
  tMotor = beat(1.0); fx('engine', tMotor);
  say(AY, 'Küçük Hanım! Dön!', 0.1); tGoR = T; fx('vroom', tGoR);
  tFren = say(KHN, 'Hangisi fren?', 0.2);
  say(GN, 'Gondol ücreti?');
  say(AY, 'Valizde.', 0.3); beat(0.8);
  sc.draw = t => {
    bgVenice(t);
    const bob = Math.sin(t * 1.6) * 4;
    const sink = 40 * ease(seg(t, tSink, tSink + 0.7)) + 70 * ease(seg(t, tSink2, tSink2 + 0.7));
    const gy = 585 + sink + bob; const gx = 560;
    const gone = t > tMotor + 0.4;
    // gondolcu
    NPC(t, gx + 215, PGN, GN, { s: 0.82, dir: -1, y: gy + 8 });
    line([[gx + 200, gy - 220], [gx + 20, gy + 60]], 6, '#6a4226');
    // Ayı
    const sing = t > tAyS && t < tAyS + 2.6;
    drawBear({ x: gx + 90, y: gy + 12 + 36 * seg(t, tHit, tHit + 0.1) * (1 - seg(t, tHit + 0.5, tHit + 1.0)), s: 0.8, dir: 1, t, look: 1, talk: talkOf(t, AY), blink: blinkAmt(t, 3), blush: 0.45, confused: false, g: 0.5, tilt: t > tNap ? 0.05 : 0 });
    // KH
    const napOn = t > tNap - 2 && t < tMotor;
    const kex = napOn ? 'sleep' : (t < tSink ? 'tense' : 'smug');
    if (!gone) { suitcase(gx - 150, gy + 14); KH(t, { x: gx - 40 + (napOn ? 70 * ease(seg(t, tNap - 2, tNap - 1)) : 0), y: gy + 12, expr: kex, blush: napOn ? 0.7 : 0.3, tilt: napOn ? 0.18 : 0 }); }
    { const k0 = tHit - 1.7, k1 = tHit + 1.9; if (t > k0 && t < k1) { const bx = lerp(1500, -300, seg(t, k0, k1)); ctx.fillStyle = '#d9c6a4'; ctx.fillRect(bx - 210, 190, 420, 86); ctx.fillStyle = '#8a7a5a'; ctx.fillRect(bx - 210, 190, 420, 12); for (let q = 0; q < 8; q++) ctx.fillRect(bx - 200 + q * 54, 202, 12, 40); ctx.fillStyle = '#b8a47e'; ctx.fillRect(bx - 210, 264, 420, 12); }
      if (t > tHit && t < tHit + 1.8) { txtPop(gx + 90, 250, 'BONK!', t, tHit, 80, '#e24e4e', 0.9); for (let q = 0; q < 3; q++) { const an = t * 6 + q * 2.1; ctx.font = `bold 30px ${FONT}`; ctx.fillStyle = '#ffd24a'; ctx.textAlign = 'center'; ctx.fillText('★', gx + 90 + Math.cos(an) * 50, 300 + Math.sin(an) * 12); } } }
    hull(gx, gy, 0);
    // balıklar
    if (t > tFish && t < tFish + 3) { for (let i = 0; i < 5; i++) { const k = (t - tFish) / 3; ctx.save(); ctx.translate(gx + 120 - 380 * k * (0.6 + 0.2 * i) , 610 - 90 * Math.sin(clampv(k * 1.3 + i * 0.1) * 3.14) + i * 8); ctx.rotate(-0.5); ell(0, 0, 22, 9, '#e87a3a'); poly([[18, 0], [34, -9], [34, 9]], '#e87a3a'); ctx.restore(); } }
    // su
    const wy = 612; ctx.fillStyle = 'rgba(40,120,170,0.62)'; ctx.fillRect(0, wy, W, H - wy); for (let i = 0; i < 10; i++) { const x = (i * 150 + t * 40) % 1400 - 60; line([[x, wy + 6 + (i % 3) * 26], [x + 70, wy + 6 + (i % 3) * 26]], 3, 'rgba(255,255,255,0.45)'); }
    if (t > tSink && t < tSink + 1.2) { puffs(gx + 80, wy - 10, t, tSink, 1.2, 8); txtPop(gx + 60, 380, 'ŞLAP!', t, tSink + 0.1, 70, '#2a78c8', 0.9); }
    if (t > tSink2 && t < tSink2 + 1.2) txtPop(gx - 20, 380, 'ŞLAP!!', t, tSink2 + 0.1, 80, '#2a78c8', 0.9);
    if (sing) { ctx.save(); ctx.font = `bold 40px ${FONT}`; ctx.fillStyle = '#ffd24a'; ctx.textAlign = 'center'; for (let i = 0; i < 3; i++) ctx.fillText('♪', gx + 70 + i * 40, 300 - ((t * 60 + i * 20) % 60)); ctx.restore(); }
    // valiz botu
    if (gone) { const k = t - (tMotor + 0.4); const sx = lerp(gx - 150, 1700, ease(seg(t, tGoR, tGoR + 2.8))); const sy = 650; ctx.save(); line([[sx - 90, sy + 4], [sx - 330, sy + 14]], 6, 'rgba(255,255,255,0.6)'); ctx.restore(); suitcase(sx, sy + 4); wheel(sx + 54, sy - 112, t * 9); KH(t, { x: sx, y: sy - 130, expr: t > tFren ? 'surprised' : 'laugh', arms: 'cross', sweat: t > tFren }); const wy2 = 656; ctx.fillStyle = 'rgba(40,120,170,0.6)'; ctx.fillRect(sx - 80, wy2, 160, 30); }
    flashT(t, tMotor, 0.2);
  }; endS(sc); }

// ============ PERDE 5: NAPOLİ / VEZÜV ============
{ const sc = S('napoli', 'dance'); let tPiz, tRum, tRage, tErupt, tFlee0, tSpr, tCalm, tFos, tEat, tEnd;
  beat(0.3);
  say(AY, 'Napoli. Pizzanın anavatanı.');
  tPiz = say(PZ, 'Hoş geldiniz! Pizza bedava. Bir iyilik karşılığı.');
  say(AY, 'Baba filmi gibi.');
  say(PZ, 'İyilik: Pizzaya ananas koymayın.');
  say(KHN, 'Anlaştık.', 0.1);
  say(KHN, 'Ananaslı. Üstüne ketçap.');
  say(PZ, 'Anlaşmaya bir saniye dayandınız.', 0.1);
  tRum = beat(0.5); fx('rumble', tRum);
  say(PZ, 'Ne?');
  say(PZ, 'Dört yüz yıldır kimse—');
  say(KHN, 'Bir de kola.', 0.1);
  tRage = beat(0.4); fx('rumble', tRage);
  say(PZ, 'Vezüv benim öfkemle çalışır.', 0.1);
  tErupt = beat(1.6); fx('boom', tErupt);
  say(AY, 'Küçük Hanım, lav geliyor!');
  say(KHN, 'Zemin kirlenecek.', 0.1);
  tSpr = say(KHN, 'ÇİRKİN VOLKAN!', 0.1); fx('cig', tSpr); fx('sprey', tSpr + 0.1);
  tCalm = beat(2.2); fx('pirt', tCalm + 0.4);
  say(PZ, 'Sakinleşti. İlk kez.');
  say(KHN, 'Lavanta. Her derde deva.');
  tFos = say(KHN, 'Yorgo?', 0.1);
  say(AY, 'Yorgo’nun dedesi. Pompei.');
  say(PZ, 'Pizza hazır. Ben ağlıyorum.');
  tEat = beat(0.5);
  say(PZ, 'Ananas... fena değil.');
  say(KHN, 'İtiraf etme.', 0.3);
  tEnd = beat(0.6);
  say(AY, 'Bu akşam Vezüv bile sakin.');
  say(KHN, 'Çünkü ben buradayım.');
  say(AY, 'Sen gelmeden patlıyordu.');
  say(KHN, 'Sus... küserim.', 0.5); beat(1.2);
  sc.draw = t => {
    const rage = clampv(seg(t, tRum, tRage + 1.5)); const er = seg(t, tErupt, tErupt + 1.2); const calm = seg(t, tSpr + 0.3, tCalm + 1.0);
    const sh = (t > tRum && t < tErupt + 1.5) ? 1 : 0; ctx.save(); if (sh) ctx.translate((Math.random() - 0.5) * 6, (Math.random() - 0.5) * 6);
    bgNapoli(t, rage, er, calm); pizzaStand(t);
    const pzx = 1060; NPC(t, pzx, PPZ, PZ, { s: 0.9, dir: -1, look: -1 }); chefHat(pzx, GY, 0.9);
    if (t > tEat) { /* pizzacı yiyor: yok sayılır */ }
    pizzaCounter(t, t > tPiz + 2 && t < tEat + 3);
    if (t > tRage) { ctx.save(); ctx.globalAlpha = 0.5 * (1 - calm); ell(pzx - 12, GY - 350, 130, 130, 'rgba(255,60,20,0.35)'); ctx.restore(); }
    if (t > tRum && t < tSpr) { ctx.save(); ctx.font = `bold 40px ${FONT}`; ctx.fillStyle = '#e24e4e'; ctx.textAlign = 'center'; ctx.fillText("!!!", pzx - 80, GY - 480 + Math.sin(t * 20) * 4); ctx.restore(); }
    if (t > tCalm + 0.8 && t < tEat + 4) { for (let k = 0; k < 2; k++) ell(pzx - 30 + k * 36, GY - 365 + ((t * 100 + k * 30) % 60), 4, 8, '#7ac8ff'); }
    // lav birikintisi
    const L = er * (1 - calm); if (L > 0) { ctx.globalAlpha = 0.85; ell(640, 690, 560 * L, 22, '#ff6a1a'); ell(640, 688, 440 * L, 12, '#ffb04a'); ctx.globalAlpha = 1; }
    // KH & Ayı
    const dinner = t > tEnd;
    const spr = t >= tSpr && t < tSpr + 1.3;
    const khx = dinner ? 520 : 560, ayx = dinner ? 330 : (t > tErupt && t < tSpr ? 220 + Math.sin(t * 20) * 8 : 280);
    KH(t, { x: khx, expr: dinner ? 'smug' : (t > tErupt && t < tSpr ? 'tense' : (spr ? 'angry' : 'smug')), arms: spr ? 'cross' : 'down', blush: dinner ? 0.55 : 0.3, sweat: t > tErupt && t < tSpr });
    if (spr) { bottle(khx + 120, GY - 300, -0.5, '#d9a0ff'); puffs(640, 190, t, tSpr, 1.3, 14); }
    if (t > tSpr + 0.4 && t < tCalm + 1.2) txtPop(640, 120, 'hapşu...', t, tSpr + 0.5, 54, '#9a6ad8', 1.3);
    AYI(t, { x: ayx, conf: t > tErupt && t < tSpr, blush: 0.45, look: 1 });
    if (t > tFos && t < tEat + 1) { ctx.save(); stoneOn(true); bug(780, GY - 8, 1.6, t, 0); ctx.restore(); stoneOn(false); }
    ctx.restore();
    if (t > tErupt - 0.1 && t < tErupt + 0.3) flashT(t, tErupt, 0.25);
  }; endS(sc); }

// ============ KAPANIŞ ============
{ const sc = S('son', 'card'); beat(5.0); sc.draw = t => bgCard(t, 'Devam edecek…', 'Bölüm 3: İspanya', '', ''); endS(sc); }
const TOTAL = T; function render(t) { ctx.setTransform(1,0,0,1,0,0); ctx.globalAlpha=1; ctx.textBaseline='alphabetic'; let sc = SC[SC.length-1]; for (const s of SC) if (t >= s.a && t < s.b) { sc = s; break; } sc.draw(t); if (sc.mood !== 'card') LN.forEach(([a,b,who,txt]) => subtitle(t,a,b,who,txt,'top')); const f = Math.max(1 - seg(t, sc.a, sc.a+0.5), seg(t, sc.b-0.4, sc.b)); if (f>0){ ctx.fillStyle=`rgba(8,6,18,${f})`; ctx.fillRect(0,0,W,H);} }
function info() { return JSON.stringify({ total: TOTAL, SC: SC.map(s => ({ n: s.name, m: s.mood, a: s.a, b: s.b })), FX, LN }); }
