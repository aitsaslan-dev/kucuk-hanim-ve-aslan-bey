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

// ---- Başlık
{ const sc = S('kart0', 'card'); beat(6.0); sc.draw = t => bgCard(t, '♛  Küçük Hanım Avrupa’da  ♛', '1. Bölüm: Yunanistan', '', ''); endS(sc); }

// ================= PARÇA 1: ATİNA — direksiyonlu valiz =================
let tGo1, tCrash1;
{ const sc = S('sokak', 'chase'); let tStart;
  beat(1.6);
  say(AY, 'Atina. Rehber yürüyerek gezmemizi öneriyor.');
  say(KHN, 'Yürümek mi? Ben yürümem.');
  say(AY, 'O zaman ne yapacaksın?');
  say(KHN, 'Valiz, kontak.', 0.2); tStart = beat(1.8); fx('engine', tStart);
  say(AY, 'Bu valizin motoru yok.');
  say(KHN, 'Kemerini bağla, Ayı.');
  say(AY, 'Ben dışarıda koşuyorum.', 0.1); tGo1 = T; fx('vroom', tGo1);
  say(AY, 'KÜÇÜK HANIM! FREN!', 0.1);
  say(KHN, 'Hangisi fren?');
  say(AY, 'Soldaki!');
  say(KHN, 'Senin sol mu, benim sol mu?');
  say(AY, 'Valizin solu!');
  say(KHN, 'Valizin solu hangisi?!', 0.1); tCrash1 = beat(0.8); fx('boom', tCrash1);
  const WX = [1000, 1280, 1750, 2200, 2650, 3150, 3700, 4250, 4800];
  const WC = ['#c64a4a', '#3a78c8', '#5aa05a', '#d9a02e', '#9a5ac8', '#e87aa8', '#c64a4a', '#3a78c8', '#5aa05a'];
  sc.draw = t => {
    ctx.save(); const chase = t >= tGo1; const scroll = chase ? Math.min(t, tCrash1) - tGo1 : 0; const sp = scroll * 1050;
    ctx.translate(-(sp % W), 0); atina(t); ctx.translate(W, 0); atina(t); ctx.restore();
    // kalabalık
    const ppl = WX.map((x0, i) => { const sx = x0 - sp; const k = clampv((820 - sx) / 520); const fly = k > 0 && sx > -200; return [sx, GY - 20 + (i % 3) * 8, WC[i], fly ? k * 9 : 0, fly ? -420 * Math.sin(Math.min(1, k * 1.15) * Math.PI) : 0]; });
    people(t, ppl);
    let kx = 640, ky = GY, kex = 'smug', ayx = 420, wk = null, sx0 = 740, sy0 = GY - 4;
    const hop = seg(t, tStart, tStart + 0.7);
    if (t >= tStart) { sx0 = lerp(740, 760, hop); ky = lerp(GY, GY - 138 - Math.sin(hop * 3.14) * 90, hop); kx = lerp(640, 760, hop); kex = 'laugh'; }
    if (chase) { kx = 760; ky = GY - 138 + Math.sin(t * 22) * 5; sx0 = 760; wk = t * 12; kex = t > tGo1 + 4 ? 'surprised' : 'laugh'; ayx = 420 + Math.sin(t * 3) * 14; }
    suitcase(sx0, sy0 + (t >= tStart ? 0 : 0));
    if (t >= tStart) wheel(sx0 + 54, GY - 250 + (chase ? Math.sin(t * 22) * 5 : 0) + (1 - hop) * 20, Math.sin(t * 7) * 0.7);
    if (!chase) bags(ayx + 60, GY - 120, 0); else bags(ayx + 62, GY - 130, 0);
    KH(t, { x: kx, y: ky, expr: kex, arms: chase ? 'cross' : 'down', blush: 0.3, sweat: chase });
    AYI(t, { x: ayx, walk: wk, conf: chase, blush: 0.3 });
    if (chase) { ctx.save(); ctx.fillStyle = 'rgba(255,255,255,0.35)'; for (let i = 0; i < 8; i++) { const lx = ((i * 211 + t * 1500) % 1400); ctx.fillRect(1280 - lx, 560 + (i % 4) * 28, 120, 4); } ctx.restore(); }
    if (t > tCrash1 - 0.25) { const k = seg(t, tCrash1 - 0.25, tCrash1 + 0.3); ctx.fillStyle = `rgba(255,255,255,${k})`; ctx.fillRect(0, 0, W, H); }
  }; endS(sc); }
function clampv(k) { return Math.max(0, Math.min(1, k)); }

{ const sc = S('akropol', 'greek'); let tRise, tRoof, tG, tMed;
  const a0 = T, tF = [0, 1, 2, 3, 4, 5, 6].map(i => a0 + 0.4 + i * 0.5);
  beat(6.6);
  say(AY, 'Üç dakikadır sana yetişmeye çalışıyorum.');
  say(KHN, 'Zaten yetişemiyorsun.');
  say(AY, '...Kondisyonumdan söz ediyoruz, değil mi?', 0.3); tRise = beat(3.0); fx('rise', tRise); tRoof = tRise + 1.6;
  tG = T;
  say('GÖREVLİ', 'Bu tapınağı kırk yıldır tamir ediyoruz.');
  say(KHN, 'Yavaşmışsınız.');
  say('GÖREVLİ', 'Siz... bir dakikada bitirdiniz.');
  say(AY, 'Fatura mı kesilecek?');
  tMed = say('GÖREVLİ', 'Hayır. Madalya.', 0.3);
  say(KHN, 'Yarın başka tapınak var mı?');
  say('GÖREVLİ', 'Var. Ama lütfen yürüyerek gidin.');
  say(AY, 'Ben de aynısını söylüyorum.'); beat(1.0);
  align(120 - 0);
  const H0 = [200, 260, 170, 300, 220, 280, 190];
  sc.draw = t => {
    const ang = H0.map((_, i) => { const fall = 1.5 * ease(seg(t, tF[i], tF[i] + 0.9)); const rise = ease(seg(t, tRise + i * 0.08, tRise + 1.2 + i * 0.08)); return fall * (1 - rise); });
    const rest = ease(seg(t, tRise + 0.6, tRise + 1.6));
    const hts = H0.map(h => lerp(h, 332, rest));
    const roofY = t < tRoof ? 900 : (t < tRoof + 0.9 ? lerp(-300, 0, ease(seg(t, tRoof, tRoof + 0.6))) + Math.max(0, Math.sin((t - tRoof - 0.6) * 12)) * -14 * (1 - seg(t, tRoof + 0.6, tRoof + 0.9)) : 0);
    bgAkropol(t, ang, hts, roofY, rest);
    // toz bulutları
    for (let i = 0; i < 7; i++) { const t0 = tF[i] + 0.9; if (t > t0 && t < t0 + 1.6) { const k = (t - t0) / 1.6; ctx.globalAlpha = 0.6 * (1 - k); ell(250 + i * 150 + 60, 620 - 30 * k, 50 + 70 * k, 30 + 24 * k, '#e8d8b0'); ctx.globalAlpha = 1; } }
    if (t > tRise && t < tRise + 1.8) for (let i = 0; i < 7; i++) { ctx.globalAlpha = 0.5 * (1 - seg(t, tRise, tRise + 1.8)); ell(250 + i * 150, 630, 60, 30, '#e8d8b0'); ctx.globalAlpha = 1; }
    // Küçük Hanım: valizle gelir, çarpar, yere düşer, sonra kalkar
    const up = ease(seg(t, tRise + 0.2, tRise + 1.4));
    if (t < a0 + 0.4) { const kx0 = lerp(-120, 160, ease(seg(t, a0 - 0.2, a0 + 0.4))); suitcase(kx0, GY - 4); wheel(kx0 + 54, GY - 250, t * 9); KH(t, { x: kx0, y: GY - 138, expr: 'surprised', arms: 'cross', sweat: 1 }); }
    else { suitcase(300, GY - 4, 1.35); KH(t, { x: lerp(110, 280, up), y: GY, rot: 1.45 * (1 - up), expr: t < tRise ? 'surprised' : 'laugh', blush: 0.4, sweat: t < tRise ? 1 : 0, tilt: 0.1 }); }
    if (t > a0 + 0.8 && t < tRise + 0.2) { for (let i = 0; i < 4; i++) { const an = t * 4 + i * 1.57; ctx.save(); ctx.font = `bold 30px ${FONT}`; ctx.fillStyle = '#ffd24a'; ctx.textAlign = 'center'; ctx.fillText('★', 330 + Math.cos(an) * 60, GY - 120 + Math.sin(an) * 14); ctx.restore(); } }
    // Ayı
    const ax = K(t, [[a0 + 2.5, -160], [a0 + 6.0, 560]]);
    AYI(t, { x: ax, walk: t < a0 + 6.0 ? t * 12 : null, conf: t < tRise, blush: 0.4, look: 1 });
    if (t >= tMed) { const k = seg(t, tMed + 0.5, tMed + 1.0); ctx.save(); ctx.globalAlpha = k; line([[280, GY - 296], [280, GY - 250]], 8, '#c64a4a'); ell(280, GY - 236, 20, 20, '#ffd24a'); ell(280, GY - 236, 12, 12, '#e0a010'); ctx.restore(); }
    // görevli
    if (t >= tG - 0.5) { const gx = K(t, [[tG - 0.5, 1450], [tG + 1.0, 1060]]); drawZeus({ x: gx, y: GY, s: 0.9, dir: -1, t, alive: 1, talk: talkOf(t, 'GÖREVLİ'), look: -1, pal: PGUARD, nobeard: true, bolt: -1, walk: t < tG + 1.0 ? t * 8 : null, prop: 'none' }); }
  }; endS(sc); }

// ================= PARÇA 2: OTEL — böcek çetesi =================
{ const sc = S('otel', 'calm'); let tB1, tJ1, tY1, tB2, tJ2, tY2, tB3, tAy, tSp, tNap, tNapE, tJk;
  beat(1.2);
  say(KHN, 'Neden iki yatak bu kadar uzak?');
  say(AY, 'Kadınlar iki metrede daha iyi uyurmuş.');
  say(KHN, 'Kim dedi?');
  say(AY, 'Ben. Az önce.', 0.3);
  tB1 = beat(1.6); fx('tik', tB1);
  tJ1 = say(KHN, 'ÇİRKİN BÖCEK!', 0.2); fx('cig', tJ1);
  tY1 = say(AY, 'Yorgo.');
  say(KHN, 'Hepsinin adı Yorgo mu?');
  say(AY, 'Çoğunun.', 0.3);
  tB2 = beat(1.4); fx('tik', tB2);
  tJ2 = say(KHN, 'ÇİRKİN BÖCEK!!', 0.2); fx('cig', tJ2);
  tY2 = say(AY, 'Yorgo’nun kardeşi.', 0.3);
  tB3 = beat(2.2); fx('boom', tB3 + 1.0);
  tAy = say(AY, 'AAAAAAA!', 0.2);
  say(KHN, 'Ayı. Çekil.', 0.2); tSp = beat(2.4); fx('sprey', tSp);
  say(KHN, 'Yorgo’nun babası.');
  say(AY, 'Ben korkmadım. Gözüm kaydı.');
  say(KHN, 'Hiç yakışmadı.', 0.4);
  say(KHN, 'Sence hangisi yakışıyor? Lavanta mı, gül mü, deniz mi?');
  say(AY, 'Hepsini aynı anda sıktın. Şu an bahçesin.');
  say(KHN, 'Bahçe güzeldir.');
  say(AY, 'Böcek de oradan geldi.', 0.4);
  say(KHN, 'Sus. Beş dakika gözümü dinlendiriyorum. Uyumuyorum.', 0.2); tNap = beat(2.4);
  say(AY, 'Küçük Hanım?');
  tNapE = T; say(KHN, 'Uyumuyorum. Yorgo’yu evlat edindim.');
  tJk = say(AY, 'İyi geceler, Küçük Hanım.', 0.5);
  say(KHN, 'Sus... küserim.', 0.5); beat(1.5);
  align(240);
  sc.draw = t => {
    bgHotel(t);
    let kx = 520, ky = GY, ex = 'smug', ayx = 960, ay = GY + 12, ayExtra = {};
    if ((t > tJ1 && t < tY1 + 1.2) || (t > tJ2 && t < tY2 + 1.2)) { ky = GY - 120; ex = 'surprised'; }
    if (t > tAy - 0.2 && t < tSp - 0.2) { ex = 'angry'; }
    if (t > tSp && t < tSp + 3) ex = 'laugh';
    if (t > tNap - 6 && t < tNap) ex = 'smug';
    if (t > tNap && t < tNapE + 4) ex = 'sleep';
    const sl = t > tNap;
    // Ayı: 3. böcekte kız arkasına zıplar
    let ayJump = 0;
    if (t > tAy - 0.1 && t < tSp + 1.4) { const k = ease(seg(t, tAy - 0.1, tAy + 0.6)); ayx = lerp(960, 440, k); ayJump = Math.sin(k * 3.14) * 160; }
    if (t > tSp + 1.4) ayx = lerp(440, 960, ease(seg(t, tSp + 2.4, tSp + 3.4)));
    // böcekler
    const glass = (x, y) => { ctx.fillStyle = 'rgba(200,230,255,0.55)'; ctx.beginPath(); ctx.roundRect(x - 26, y - 40, 52, 56, 6); ctx.fill(); };
    if (t > tB1 && t < tY1 + 1.8) { const caught = t > tY1 + 0.3; const bx = caught ? K(t, [[tY1 + 0.3, 640], [tY1 + 1.7, 760]]) : 640, by = caught ? K(t, [[tY1 + 0.3, 250], [tY1 + 1.7, 150]]) : 250; bug(bx, by, 1.5, t, 0.3); if (caught) glass(bx, by); }
    if (t > tB2 && t < tY2 + 1.8) { const caught = t > tY2 + 0.3; const bx = caught ? K(t, [[tY2 + 0.3, 800], [tY2 + 1.7, 700]]) : 800, by = caught ? K(t, [[tY2 + 0.3, 340], [tY2 + 1.7, 150]]) : 340; bug(bx, by, 2.4, t, -0.3); if (caught) glass(bx, by); }
    if (t > tB3) { const walk = t < tSp ? K(t, [[tB3, 1500], [tB3 + 1.2, 1000]]) : K(t, [[tSp + 1.0, 1000], [tSp + 3.0, 1700]]); const flip = t > tSp + 0.4 && t < tSp + 1.4; bug(walk, GY - 90 - (flip ? -20 : 0), 6.5, t, flip ? 3.14 : Math.PI); }
    if (t > tSp && t < tSp + 2.2) puffs(kx + 120, GY - 250, t, tSp, 2.2, 18);
    KH(t, { x: kx, y: ky, expr: ex, arms: 'down', blush: sl && t > tNapE ? 0.6 : 0.3, sweat: t > tAy && t < tSp, tilt: sl ? 0.22 : 0, rot: sl ? 0.05 * Math.sin(t * 1.6) : 0 });
    drawBear({ x: ayx, y: ay - ayJump, s: 0.86, dir: t > tAy - 0.1 && t < tSp + 2.4 ? 1 : -1, t, look: 1, talk: talkOf(t, AY), blink: blinkAmt(t, 3), blush: 0.45, confused: t > tAy - 0.2 && t < tSp, g: 0.5 });
    if (t > tNapE + 1.0) { ctx.save(); ctx.globalAlpha = seg(t, tJk - 1.0, tJk); poly([[470, GY - 262], [572, GY - 262], [582, GY - 120], [462, GY - 120]], '#17171e'); ctx.restore(); }
    if (t > tNap && t < tNapE + 4) { ctx.save(); ctx.font = `bold 44px ${FONT}`; ctx.fillStyle = '#9fd6ff'; ctx.textAlign = 'center'; for (let i = 0; i < 3; i++) { const k = ((t * 0.5 + i / 3) % 1); ctx.globalAlpha = 1 - k; ctx.fillText('Z', kx + 40 + i * 22, GY - 440 - 90 * k); } ctx.restore(); }
    txtPop(kx, 290, 'AAA!', t, tJ1, 66, '#e24e4e', 0.9); txtPop(kx, 290, 'AAA!!', t, tJ2, 76, '#e24e4e', 1.0);
    txtPop(ayx + 40, 260, 'AAAAA!', t, tAy, 80, '#e28a4e', 1.2);
    txtPop(kx + 80, 300, 'pşşşt', t, tSp, 56, '#9a6ad8', 1.2);
  }; endS(sc); }

// ================= PARÇA 3: DELFİ — Medusa'nın kuaförü =================
let tTagG;
{ const sc = S('delfi', 'greek'); let tMed, tSpray, tGroom, tLook, tBiz0, tBiz1, tUn, tTag;
  beat(1.0);
  say(KHN, 'Delfi. Burası temiz mi?');
  say(AY, 'Tapınak. Bakımlı.', 0.3);
  tMed = beat(1.0);
  say('MEDUSA', 'Hoş geldiniz, ölümlüler. Gözlerime bakmayın.');
  say(KHN, 'Saçında ne var?');
  say('MEDUSA', 'Yılanlar.', 0.3);
  tSpray = say(KHN, 'ÇİRKİN YILAN!', 0.2); fx('cig', tSpray);
  say('MEDUSA', 'Binlerce yıldır kimse saçımla ilgilenmedi.');
  say(KHN, 'Bu saç değil, çöp. Otur.', 0.2); tGroom = beat(5.0); fx('sprey', tGroom);
  say('MEDUSA', 'Teşekkür ederim. Sana teşekkür gözüyle bakabilir miyim?');
  say(AY, 'Hayır—', 0.1); tLook = beat(0.9); fx('whoosh', tLook);
  say(KHN, 'Ayı?');
  say(KHN, 'Ayı?', 0.6);
  say(KHN, 'Sessiz Ayı.');
  say(AY, 'Konuşabiliyorum.');
  say(KHN, 'Konuşma. Müşteri korkar.');
  say('MEDUSA', 'Üç saat sürer.');
  say(KHN, 'Yeter.', 0.3); tBiz0 = beat(7.0);
  say(AY, 'Küçük Hanım, bir hanım göğsüme dokunuyor.');
  say(KHN, 'Dokunmak ayrı ücret.');
  say(AY, 'Bu sömürü.');
  say(KHN, 'Bu girişimcilik.');
  say('MEDUSA', 'Gelirin yarısı bana. Yüzüne ben baktım.');
  say(KHN, 'Yüzde otuz. Kuaför ücreti düşülür.');
  say('MEDUSA', 'Anlaştık.', 0.3); tBiz1 = beat(1.0); tUn = tBiz1; fx('whoosh', tUn);
  say(AY, 'Ne kadar kazandın?');
  say(KHN, 'Seksen euro.');
  say(AY, 'Bende pay?');
  say(KHN, 'Heykel telif almaz.');
  say(AY, 'Ben heykelken bile sana para kazandırıyorum.');
  say(KHN, 'Buna sadakat denir.', 0.4);
  say(KHN, 'Şu heykel de boş duruyor.');
  tTag = say(KHN, 'Ona da tabela.', 0.3); tTagG = T + 0.4; fx('tik', tTag + 0.6);
  say(AY, 'Bence yapma.'); beat(0.8);
  align(360);
  sc.draw = t => {
    bgRuins(t); kaide(1100, 560);
    drawZeus({ x: 1100, y: 560, s: 0.9, dir: -1, t, alive: 0, look: -1, bolt: 1 });
    if (t > tTag + 0.5) sign(1100, 610, '5 €', 90);
    // Medusa
    const mA = seg(t, tMed, tMed + 0.8);
    const groomed = t > tGroom + 4.5;
    if (t > tMed) { ctx.save(); ctx.globalAlpha = mA; drawZeus({ x: 930, y: GY, s: 0.95, dir: -1, t, alive: 1, talk: talkOf(t, 'MEDUSA'), look: -1, pal: PMED, nobeard: true, snakes: true, snakeCol: groomed ? '#ff9ac8' : '#4a9a4a', prop: 'none', bolt: -1 }); ctx.restore(); }
    const groomK = t > tGroom && t < tGroom + 5;
    // Küçük Hanım
    let kx = 700, ex = 'smug';
    if (t > tMed && t < tSpray) ex = 'tense'; if (t >= tSpray && t < tGroom) ex = 'angry'; if (groomK) ex = 'laugh'; if (t > tLook && t < tBiz1) ex = 'smug'; if (t > tUn) ex = 'smug';
    if (t > tTag - 0.2) kx = lerp(700, 960, ease(seg(t, tTag - 0.2, tTag + 0.6)));
    KH(t, { x: kx, expr: ex, look: t > tTag - 0.2 ? 1 : 1, arms: 'down', blush: 0.3, wink: 0 });
    if (t >= tSpray && t < tSpray + 1.6) puffs(kx + 110, GY - 330, t, tSpray, 1.6, 14);
    if (groomK) { for (let i = 0; i < 5; i++) { ctx.save(); ctx.font = `bold 30px ${FONT}`; ctx.fillStyle = '#ffd24a'; ctx.textAlign = 'center'; ctx.globalAlpha = 0.5 + 0.5 * Math.sin(t * 6 + i); ctx.fillText('✦', 860 + i * 38, 260 + Math.sin(t * 3 + i) * 20); ctx.restore(); } line([[760, GY - 300], [830, GY - 350 + Math.sin(t * 10) * 18]], 6, '#c9a42e'); }
    // Ayı: taş
    const stone = t > tLook && t < tUn;
    const ayx = t < tLook - 0.9 ? 400 : lerp(400, 560, ease(seg(t, tLook - 0.9, tLook)));
    ctx.save(); if (stone) stoneOn(true); AYI(t, { x: ayx, blush: stone ? 0 : 0.35, look: stone ? Math.sin(t * 1.3) : 1, g: 0.4 }); ctx.restore(); stoneOn(false);
    if (t > tLook - 0.4 && t < tLook + 0.3) { ctx.fillStyle = `rgba(255,255,255,${1 - Math.abs(t - tLook) / 0.4})`; ctx.fillRect(0, 0, W, H); }
    if (t > tUn - 0.3 && t < tUn + 0.3) { ctx.fillStyle = `rgba(255,255,255,${1 - Math.abs(t - tUn) / 0.3})`; ctx.fillRect(0, 0, W, H); }
    // iş: tabela + turistler
    if (t > tBiz0 - 4 && t < tUn) { const frac = seg(t, tBiz0, tBiz1); const pr = frac < 0.4 ? '5 €' : (frac < 0.7 ? '6,25 €' : '7,8 €'); sign(ayx - 130, GY - 40, 'FOTOĞRAF ' + pr, 260); const ppl = []; for (let i = 0; i < 4; i++) { const t0 = tBiz0 + i * 4; if (t > t0 && t < t0 + 3.2) { const px = K(t, [[t0, -80], [t0 + 1, ayx - 190]]); ppl.push([px, GY, ['#e87aa8', '#3a78c8', '#5aa05a', '#d9a02e'][i], 0, 0]); if (t > t0 + 1.4 && t < t0 + 1.6) { ctx.fillStyle = 'rgba(255,255,255,0.7)'; ctx.fillRect(0, 0, W, H); } } } people(t, ppl); }
    if (t > tBiz0 && t < tUn + 1.5) { ctx.save(); ctx.font = `bold 40px ${FONT}`; ctx.fillStyle = '#2a7a3a'; ctx.textAlign = 'left'; const eur = Math.floor(seg(t, tBiz0, tBiz1) * 80); ctx.fillText('€ ' + eur, 40, 230); ctx.restore(); }
    if (stone) { ctx.save(); ctx.font = `bold 40px ${FONT}`; ctx.fillStyle = '#ffffff'; ctx.strokeStyle = '#333'; ctx.lineWidth = 6; ctx.textAlign = 'right'; const rem = Math.max(0, 3 * 3600 * (1 - seg(t, tLook, tUn))); const hh = Math.floor(rem / 3600), mm = Math.floor(rem % 3600 / 60), ss = Math.floor(rem % 60); const ts = `${hh}:${String(mm).padStart(2, '0')}:${String(ss).padStart(2, '0')}`; ctx.strokeText('⏱ ' + ts, W - 40, 230); ctx.fillText('⏱ ' + ts, W - 40, 230); ctx.restore(); }
  }; endS(sc); }

// ================= PARÇA 4: OLİMPOS — Zeus, şarj aleti, Hera'nın terliği =================
{ const sc = S('olimpos', 'greek'); let tWake, tOffer, tOx0, tOx1, tBolt, tHera, tSlip, tAge, tOx2, tOx3;
  beat(1.0);
  say(AY, 'Küçük Hanım, o heykelin ayağına etiket yapıştırdın.');
  say(KHN, 'Fiyat etiketi. Heykel pahalı olmalı.', 0.3);
  tWake = beat(1.2); fx('boom', tWake);
  say('ZEUS', 'KİM BENİM AYAĞIMA ETİKET YAPIŞTIRIYOR?!');
  say(KHN, 'Kalıcı değil. Ütüyle çıkar.');
  say('ZEUS', 'Ben Zeus’um. Gökyüzünün efendisi.');
  say(KHN, 'Peki ayağın neden bu kadar tozlu?');
  say('ZEUS', 'Üç bin yıldır kimse silmedi.', 0.3);
  tOffer = beat(0.6);
  say(KHN, 'Üç bin yıl...');
  say('ZEUS', 'Sarayım var. Üç bin odalı.');
  say(KHN, 'Üç bin oda süpürülür mü?', 0.2);
  say(AY, 'Küçük Hanım, bakma.');
  say(KHN, 'Üç bin oda... ve hepsi benim.', 0.5);
  say(AY, 'O kadar temizlikten sonra beni kim taşır?');
  say(KHN, 'Sen valizsin.', 0.3);
  say('ZEUS', 'Ben çok yoruldum. Yıldırım atmaya halim yok.');
  say(AY, 'Bu yolculuk beni de yordu.');
  tOx0 = beat(0.8); OXR.push([tOx0, tOx0 + 9.0]); fx('whoosh', tOx0);
  say(AY, 'Ya Zeus, teras katında kim oturuyor?');
  say('ZEUS', 'Hera.');
  say(AY, 'Eşin mi?');
  say('ZEUS', 'Evet. Ama bu akşam teras boş.', 0.3);
  say(AY, 'Terasım geniş. Çay isteyen gelir.');
  say(KHN, 'Çay kim, ne?');
  say(AY, 'Çay.', 0.4); tOx1 = T; tBolt = beat(1.2);
  say('ZEUS', 'Şimdi şunu gör.'); tBolt = T; fx('tik', tBolt);
  say('ZEUS', 'Yıldırım yok. Şarj aleti Hera’da kaldı.');
  say(KHN, 'Üç bin yaşında adam şarj aleti arıyor.');
  tAge = say(KHN, 'Bizimkiyle aynı yaş grubu.', 0.4);
  say(AY, 'Ben otuz üçüm.');
  say(KHN, 'Evet. Aynı grup.', 0.5);
  tHera = beat(0.5); fx('whoosh', tHera);
  say('HERA', 'ZEEEEUUUS!!', 0.1); tSlip = T; fx('slap', tSlip + 0.7);
  say('ZEUS', 'Terlik.');
  say(KHN, 'Terlik.', 0.4);
  say(AY, 'Ben yürüyeyim.');
  say('ZEUS', 'Ben de.', 0.4);
  align(480);
  sc.draw = t => {
    bgAkropol(t, [0, 0, 0, 0, 0, 0, 0], [332, 332, 332, 332, 332, 332, 332], 0, 1);
    for (let i = 0; i < 6; i++) { ctx.globalAlpha = 0.5; ell(120 + i * 230 + Math.sin(t * 0.3 + i) * 20, 500 + (i % 2) * 20, 110, 28, '#ffffff'); ctx.globalAlpha = 1; }
    const ox = isOx(t);
    const awake = t >= tWake;
    const zx = awake ? 1020 : 1020;
    const shakeZ = t > tSlip + 0.6 && t < tSlip + 1.4 ? Math.sin(t * 60) * 14 : 0;
    drawZeus({ x: zx + shakeZ, y: GY + 4, s: 1.0, dir: -1, t, alive: awake ? 1 : 0, talk: talkOf(t, 'ZEUS'), look: -1, bolt: t > tBolt && t < tBolt + 1.2 ? -1 : 1, hit: t > tSlip + 0.6 && t < tSlip + 1.4 ? 1 : 0 });
    if (t < tWake + 0.4) sign(1040, GY - 20, '5 €', 90);
    if (t > tWake - 0.4 && t < tWake + 0.4) { ctx.fillStyle = `rgba(255,255,255,${1 - Math.abs(t - tWake) / 0.4})`; ctx.fillRect(0, 0, W, H); }
    if (t > tBolt && t < tBolt + 1.2) { const k = (t - tBolt) / 1.2; ctx.fillStyle = 'rgba(255,230,60,0.9)'; ctx.font = `bold 60px ${FONT}`; ctx.textAlign = 'center'; if (Math.sin(t * 30) > 0) ctx.fillText('⚡', 1000 - 120 * k, 220 + 30 * k); ctx.globalAlpha = 0.9; txtPop(840, 180, 'pff...', t, tBolt + 0.7, 56, '#8888aa', 1.0); }
    // KH
    const kx = 520 + (t > tOffer && t < tOx0 ? Math.sin(t * 3) * 6 : 0);
    let ex = 'smug'; if (t > tOffer && t < tOx0 - 1) ex = 'tense'; if (t > tAge && t < tAge + 3) ex = 'laugh'; if (t > tSlip) ex = 'surprised';
    KH(t, { x: kx, expr: ex, blush: 0.3 });
    if (t > tOffer + 0.6 && t < tOx0 - 3) { ctx.save(); ctx.font = `bold 28px ${FONT}`; ctx.fillStyle = '#ffd24a'; ctx.textAlign = 'center'; for (let i = 0; i < 5; i++) ctx.fillText('✦', kx - 60 + i * 30, GY - 480 + Math.sin(t * 5 + i) * 10); ctx.restore(); }
    AYI(t, { x: 300, blush: 0.35, look: 1 });
    // terlik
    if (t > tSlip && t < tSlip + 0.7) { const k = (t - tSlip) / 0.7; slipper(lerp(-100, zx - 60, k), 250 + 160 * Math.sin(k * 3.14) * -0.2 + 160 * k, k * 18); }
    if (t > tSlip + 0.65 && t < tSlip + 1.6) { txtPop(zx - 40, 260, 'ŞAK!', t, tSlip + 0.65, 80, '#e24e4e', 0.9); }
  }; endS(sc); }

// ================= PARÇA 5: SANTORİNİ — Eros'un oku =================
{ const sc = S('santo', 'dance'); let tEros, tShot, tHit, tLove, tJeal, tWalk, tPanic, tBack, tDance, tSlow, tHuni, tSleep;
  beat(1.0);
  say(AY, 'Santorini. Gün batımı. Sessizlik.');
  tEros = beat(1.0); fx('sparkle', tEros);
  say('EROS', 'Merhaba! Ben aşk tanrısı Eros.');
  say('EROS', 'Evet. Kimi vursam ilk gördüğüne aşık olur.');
  say(KHN, 'Ayı’yı vur.');
  say(KHN, 'Şeyine bakıyorum. Merak.', 0.4);
  tShot = beat(0.4); fx('whoosh', tShot);
  say('EROS', 'Nişan alıyorum...', 0.2);
  tHit = beat(0.9); fx('pirt', tHit);
  say('EROS', 'Ups.');
  say(AY, 'Eşek.');
  say('EROS', 'Eşeği vurdum.', 0.3); tLove = T;
  say(KHN, 'Bana neden bakıyor?');
  say('EROS', 'İlk gördüğü sensin.');
  say(AY, 'Eşek Küçük Hanım’a aşık.');
  say(KHN, 'Yonca getirdi. Çok naif.', 0.3);
  tJeal = beat(0.8);
  say(KHN, 'Yonca daha organik.');
  say(AY, 'Sen böceği sevdin. O seni sevdi.');
  tWalk = beat(1.0);
  say(KHN, 'Ayı? Nereye?');
  say(AY, 'Yürüyüşe.', 0.3);
  tPanic = T;
  say(KHN, 'Valizi kim taşıyacak?');
  say(AY, 'Eşek.', 0.3);
  say(KHN, 'Gel. Küsmedim.', 0.4);
  tBack = T; say(AY, 'Küstün.');
  say(KHN, 'Küsmedim. Kızardım.', 0.5);
  tDance = beat(1.0); fx('fast', tDance);
  say('ZEUS', 'Sirtaki!');
  say('HERA', 'Terlik giydim, hazırım.');
  say('MEDUSA', 'Yılanlar da oynasın.', 0.2);
  beat(9);
  tSlow = T; fx('slow', tSlow);
  say(KHN, 'Ayı?');
  say(AY, 'Efendim?');
  say(KHN, 'Hiç.', 0.8);
  tSleep = beat(4.0);
  say(KHN, 'Uyumuyorum. Omzuna bakıyorum.', 0.4);
  tHuni = beat(3.0); fx('huni', tHuni);
  say(KHN, 'Şimdi tam oldun.');
  say(AY, 'Ne oldum?');
  say(KHN, 'Huni.', 0.4); beat(2.0);
  align(600);
  sc.draw = t => {
    const dance = t > tDance && t < tSlow;
    bgSanto(t, seg(t, 0, tSleep));
    // Eros
    const eIn = seg(t, tEros, tEros + 0.8); const eY = 280 + Math.sin(t * 4) * 12;
    if (t > tEros && t < tWalk) { ctx.save(); ctx.globalAlpha = Math.min(1, eIn); const ex = lerp(1100, 860, ease(eIn)); ctx.translate(ex, eY); ctx.scale(0.5, 0.5);
      ctx.fillStyle = '#ffffff'; ctx.beginPath(); ctx.ellipse(-70, -10, 60, 24, -0.5 + Math.sin(t * 20) * 0.2, 0, 6.3); ctx.fill(); ctx.beginPath(); ctx.ellipse(70, -10, 60, 24, 0.5 - Math.sin(t * 20) * 0.2, 0, 6.3); ctx.fill(); ctx.restore();
      if (t < tWalk) drawZeus({ x: ex, y: eY + 160, s: 0.42, dir: -1, t, alive: 1, talk: talkOf(t, 'EROS'), look: -1, pal: PEROS, nobeard: true, prop: 'none', bolt: -1 });
      // yay
      line([[ex - 70, eY + 20], [ex - 70, eY + 80]], 5, '#8a5a2a'); }
    // ok
    if (t > tShot + 0.2 && t < tHit + 0.6) { const k = seg(t, tShot + 0.2, tHit); const ax = lerp(820, 1000 + 0, k * 0 + k) ; line([[lerp(800, 560, k) + 0, 330 + 60 * k], [lerp(840, 600, k), 330 + 60 * k]], 6, '#ff5a8a'); }
    if (t > tHit && t < tHit + 0.8) { ctx.save(); ctx.font = `bold 70px ${FONT}`; ctx.textAlign = 'center'; ctx.fillStyle = '#ff5a8a'; ctx.fillText('♥', 560, 520 - 60 * (t - tHit)); ctx.restore(); }
    // eşek
    const dIn = t > tHit;
    const dkx = !dIn ? 1250 : (t < tLove ? lerp(1250, 940, ease(seg(t, tHit, tHit + 1.0))) : (t > tWalk ? lerp(940, 760, ease(seg(t, tWalk, tWalk + 1.6))) : 940));
    const dancing = dance;
    if (t > tHit - 1 || t > tEros) drawDonkey({ x: dancing ? 1050 + Math.sin(t * 8) * 20 : dkx, y: GY + 10, s: 0.6, dir: -1, t, walk: t > tHit && t < tHit + 1.0 ? t * 14 : null, hop: dancing ? Math.abs(Math.sin(t * 8)) * 40 : (t > tLove && t < tWalk ? Math.abs(Math.sin(t * 5)) * 12 : 0), heart: t > tHit, talk: 0 });
    if (t > tHit + 1.6 && t < tWalk + 1.4) { ctx.save(); ctx.font = `bold 34px ${FONT}`; ctx.fillText('☘', dkx - 100, GY - 120 - Math.sin(t * 6) * 6); ctx.restore(); }
    // KH & Ayı
    let kx = 520, ex2 = 'smug', ayx = 300, ayLook = 1;
    if (t > tWalk) ayx = lerp(300, -150, ease(seg(t, tWalk, tWalk + 2.2)));
    if (t > tBack) ayx = lerp(-150, 330, ease(seg(t, tBack, tBack + 2.0)));
    if (t > tHit && t < tWalk) ex2 = 'laugh'; if (t > tWalk && t < tBack) ex2 = 'tense'; if (t > tDance) ex2 = 'laugh';
    if (dancing) { kx = 620 + Math.sin(t * 6) * 60; ayx = 330 + Math.sin(t * 6 + 1) * 60; }
    if (t >= tSlow) { kx = 560; ayx = 380; }
    const sleepOn = t > tSleep;
    KH(t, { x: sleepOn ? 470 : kx, expr: sleepOn ? 'sleep' : ex2, blush: sleepOn ? 0.7 : 0.35, tilt: sleepOn ? 0.15 : 0, rot: dancing ? Math.sin(t * 6) * 0.06 : 0 });
    AYI(t, { x: sleepOn ? 330 : ayx, walk: (t > tWalk && t < tWalk + 2.2) || (t > tBack && t < tBack + 2.0) ? t * 12 : (dancing ? t * 12 : null), blush: 0.45, look: ayLook });
    // tanrılar dans
    if (dancing) { const g = [[1130, PDON, 'z'], [150, PMED, 'm']]; drawZeus({ x: 1180 + Math.sin(t * 6) * 20, y: GY, s: 0.8, dir: -1, t, alive: 1, look: -1, bolt: -1, walk: t * 10, talk: 0 }); drawZeus({ x: 120 + Math.sin(t * 6) * 20, y: GY, s: 0.85, dir: 1, t, alive: 1, look: 1, pal: PMED, nobeard: true, snakes: true, prop: 'none', bolt: -1, walk: t * 10 + 1 }); for (let i = 0; i < 6; i++) ctx.fillText('', 0, 0); }
    if (t > tHuni) { ctx.save(); ctx.translate(330, GY - 450); line([[-40, 0], [40, 0], [8, 70], [-8, 70]], 4, '#d0d4dc'); poly([[-48, 0], [48, 0], [8, 60], [-8, 60]], '#c9ced8', '#888', 3); ctx.restore(); }
  }; endS(sc); }

// ================= KAPANIŞ =================
{ const sc = S('son', 'card'); beat(7.0); sc.draw = t => bgCard(t, 'Devam edecek…', 'Bölüm 2: Roma', '', ''); endS(sc); }

const TOTAL = T; function render(t) { ctx.setTransform(1,0,0,1,0,0); ctx.globalAlpha=1; ctx.textBaseline='alphabetic'; let sc = SC[SC.length-1]; for (const s of SC) if (t >= s.a && t < s.b) { sc = s; break; } sc.draw(t); if (sc.mood !== 'card') LN.forEach(([a,b,who,txt]) => subtitle(t,a,b,who,txt,'top')); const f = Math.max(1 - seg(t, sc.a, sc.a+0.5), seg(t, sc.b-0.4, sc.b)); if (f>0){ ctx.fillStyle=`rgba(8,6,18,${f})`; ctx.fillRect(0,0,W,H);} }
function info() { return JSON.stringify({ total: TOTAL, SC: SC.map(s => ({ n: s.name, m: s.mood, a: s.a, b: s.b })), FX, LN }); }
