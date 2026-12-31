// Küçük Hanım Avrupa’da — Bölüm 4: Fransa (≈6 dk, altyazılı, seslendirmesiz)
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

// ================= İSPANYA =================
Object.assign(SPK, { 'ŞEF': '#ffd24a', 'YANKESİCİ': '#c9c9d9', 'GARSON': '#9fe0b0', 'PLAZA': '#ffb0b0', 'MATADOR': '#ff8a8a', 'BOĞA': '#d9b08c', 'DANSÇI': '#ff7aa8', 'AŞÇI': '#ffe08a', 'ÖKÜZ': '#ffd24a', 'GİTARİST': '#c9a07a' });
const SF = 'ŞEF', YK = 'YANKESİCİ', GR = 'GARSON', PL = 'PLAZA', MT = 'MATADOR', BG = 'BOĞA', DS = 'DANSÇI', AS = 'AŞÇI', OK = 'ÖKÜZ';
const PSF = { robe: '#e8a030', edge: '#b87810', hair: '#6a5a4a', skin: '#e8b890', leaf: '#e8a030' };
const PYK = { robe: '#2a2a3a', edge: '#14141e', hair: '#111', skin: '#e0b088', leaf: '#111' };
const PGR = { robe: '#fffaf0', edge: '#222', hair: '#222', skin: '#f0c4a0', leaf: '#222' };
const PMT = { robe: '#c8283a', edge: '#e8c040', hair: '#111', skin: '#e8b890', leaf: '#111' };
const PDS = { robe: '#d82a4a', edge: '#8a1a30', hair: '#1a0a0a', skin: '#f0c4a0', leaf: '#d82a4a' };
const PAS = { robe: '#ffffff', edge: '#d0d0d0', hair: '#3a2a1a', skin: '#f0c4a0', leaf: '#3a2a1a' };
function hardHat(x, y, s) { ctx.fillStyle = '#ffd21a'; ctx.beginPath(); ctx.arc(x, y - 395 * s - 40 * s, 44 * s, Math.PI, 0); ctx.fill(); ctx.fillRect(x - 56 * s, y - 395 * s - 42 * s, 112 * s, 10 * s); }
function mask(x, y, s) { ctx.fillStyle = '#111'; ctx.fillRect(x - 38 * s, y - 380 * s - 16 * s, 76 * s, 22 * s); ell(x - 18 * s, y - 380 * s - 5 * s, 6 * s, 4 * s, '#fff'); ell(x + 18 * s, y - 380 * s - 5 * s, 6 * s, 4 * s, '#fff'); }
function zzz(x, y, t, n = 3) { ctx.save(); ctx.font = `bold 34px ${FONT}`; ctx.textAlign = 'center'; for (let i = 0; i < n; i++) { const k = ((t * 0.7 + i / n) % 1); ctx.globalAlpha = 1 - k; ctx.fillStyle = '#4a6ac8'; ctx.fillText('Z', x + i * 16 + k * 20, y - k * 70); } ctx.restore(); }
function gTower(x, base, w, h, tilt, col) { ctx.save(); ctx.translate(x, base); ctx.rotate(tilt); ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(-w / 2, 0); ctx.lineTo(-w * 0.4, -h); ctx.lineTo(0, -h - 70); ctx.lineTo(w * 0.4, -h); ctx.lineTo(w / 2, 0); ctx.closePath(); ctx.fill(); for (let i = 0; i < 5; i++) { ctx.fillStyle = 'rgba(60,40,20,0.35)'; ctx.fillRect(-6, -50 - i * h / 5.5, 12, 36); } ['#e24e4e', '#ffd24a', '#5aa05a', '#3a78c8'].forEach((c, i) => ell(-14 + i * 9, -h - 66 + (i % 2) * 8, 8, 8, c)); ctx.restore(); }
function bgSagrada(t, push) {
  const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#8fd0f0'); g.addColorStop(0.6, '#ffe6bd'); g.addColorStop(1, '#f1d09a'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  ell(160, 130, 46, 46, '#fff3b0'); ctx.fillStyle = '#d9b87c'; ctx.fillRect(0, 600, W, 120);
  const tl = push == null ? 0.09 : push;
  gTower(560, 620, 120, 330, -0.02, '#d9a86a'); gTower(740, 620, 130, 400, 0.07, '#e0b070'); gTower(930, 620, 120, 340, tl, '#d9a86a'); gTower(380, 620, 110, 300, -0.08, '#cf9c5e');
  ctx.fillStyle = '#c89050'; ctx.fillRect(380, 560, 700, 60);
  ctx.strokeStyle = '#555'; ctx.lineWidth = 8; ctx.beginPath(); ctx.moveTo(1180, 640); ctx.lineTo(1180, 190); ctx.lineTo(860, 190); ctx.stroke(); line([[1180, 190], [1240, 190]], 8, '#555'); line([[900, 190], [900, 250]], 3, '#333'); sign(900, 300, 'BİTİŞ: YAKINDA', 230);
}
function bgMadrid(t) {
  const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#9fd6f2'); g.addColorStop(1, '#ffe9c4'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); ell(1150, 100, 50, 50, '#fff0a0');
  ctx.fillStyle = '#c9684a'; ctx.fillRect(0, 150, W, 450); ctx.fillStyle = '#b3573b'; ctx.fillRect(0, 150, W, 22);
  for (let i = 0; i < 9; i++) { ctx.fillStyle = '#6a3a28'; ctx.beginPath(); ctx.moveTo(i * 150 + 20, 600); ctx.lineTo(i * 150 + 20, 470); ctx.arc(i * 150 + 75, 470, 55, Math.PI, 0); ctx.lineTo(i * 150 + 130, 600); ctx.fill(); }
  for (let i = 0; i < 9; i++) for (let r = 0; r < 2; r++) { ctx.fillStyle = '#ffe9b0'; ctx.fillRect(i * 150 + 50, 210 + r * 120, 50, 70); ctx.fillStyle = '#5a3a2a'; ctx.fillRect(i * 150 + 74, 210 + r * 120, 3, 70); }
  ell(1000, 250, 46, 46, '#fffaf0'); ctx.strokeStyle = '#333'; ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(1000, 250, 46, 0, 7); ctx.stroke(); line([[1000, 250], [1000, 220]], 4, '#222'); line([[1000, 250], [1028, 258]], 4, '#222');
  ctx.fillStyle = '#c8a888'; ctx.fillRect(0, 600, W, 120); ctx.fillStyle = '#b09070'; for (let i = 0; i < 40; i++) ell((i * 71) % W, 610 + (i * 37) % 100, 18, 5, 'rgba(110,80,50,0.3)');
  sign(240, 560, 'CERRADO', 150); sign(600, 560, 'CERRADO', 150); sign(960, 560, 'CERRADO', 150);
}
function sleeper(x, y, col, t, rot) { ctx.save(); ctx.translate(x, y); ctx.rotate(rot || 0); ell(0, -16, 52, 17, col); ell(60, -18, 19, 19, '#e8c49a'); ell(60, -30, 20, 9, '#3a2a1a'); line([[-40, -6], [-70, 6]], 12, '#3a3a4a'); ctx.restore(); zzz(x + 60, y - 50, t + x, 2); }
function bgArena(t) {
  const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#7ac4f0'); g.addColorStop(1, '#ffe8c0'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  ctx.fillStyle = '#b8a07c'; ctx.fillRect(0, 150, W, 330); ctx.fillStyle = '#a08860'; for (let r = 0; r < 5; r++) ctx.fillRect(0, 170 + r * 62, W, 6);
  const cols = ['#c64a4a', '#3a78c8', '#5aa05a', '#d9a02e', '#9a5ac8', '#e87aa8', '#fff'];
  for (let r = 0; r < 5; r++) for (let i = 0; i < 28; i++) { const x = 20 + i * 46 + (r % 2) * 22, y = 190 + r * 62 + Math.sin(t * 3 + i + r) * (rnd(i + r) > 0.7 ? 5 : 1); ell(x, y, 13, 13, '#e8c49a'); ctx.fillStyle = cols[(i + r * 3) % 7]; ctx.fillRect(x - 14, y + 12, 28, 26); }
  ctx.fillStyle = '#c8382c'; ctx.fillRect(0, 470, W, 70); ctx.fillStyle = '#a02a20'; for (let i = 0; i < 12; i++) ctx.fillRect(i * 110, 470, 6, 70);
  ctx.fillStyle = '#e8cf9a'; ctx.fillRect(0, 540, W, 180); ctx.fillStyle = '#d6b87c'; for (let i = 0; i < 30; i++) ell(rnd(i) * W, 560 + rnd(i + 5) * 150, 40, 6, 'rgba(160,120,60,0.3)');
}
function drawBull(o) {
  const { x, y, s = 1, dir = 1, t = 0 } = o; const w = o.walk ? Math.sin(t * 16) : 0;
  ctx.save(); ctx.translate(x, y); ctx.scale(s * dir, s);
  [[-70, 1], [-40, -1], [50, -1], [80, 1]].forEach(([lx, sg]) => { line([[lx, -90], [lx + w * sg * 18, -6]], 20, '#2a1a12'); ell(lx + w * sg * 18, -4, 14, 7, '#111'); });
  ell(0, -140, 112, 66, '#3a241a'); ell(-70, -170, 60, 58, '#2e1c14'); line([[-112, -150], [-140, -100]], 8, '#2a1a12'); ell(-142, -94, 8, 12, '#111');
  const hx = 120 + (o.nod || 0), hy = -150;
  ell(hx, hy, 52, 46, '#3a241a'); ell(hx + 30, hy + 12, 26, 20, '#c89a8a'); ell(hx + 38, hy + 14, 4, 4, '#111');
  line([[hx - 20, hy - 34], [hx - 40, hy - 78], [hx - 14, hy - 100]], 11, '#f6efe0'); line([[hx + 14, hy - 38], [hx + 30, hy - 84], [hx + 8, hy - 104]], 11, '#f6efe0');
  ell(hx + 6, hy - 4, 8, 8, '#fff'); if (o.heart) { ctx.font = `bold 34px ${FONT}`; ctx.fillStyle = '#e24e7a'; ctx.textAlign = 'center'; ctx.fillText('♥', hx + 6, hy - 4); ctx.fillText('♥', hx - 30 + Math.sin(t * 5) * 8, hy - 60 - ((t * 50) % 40)); } else ell(hx + 8, hy - 4, 4, 4, o.dizzy ? '#c33' : '#111');
  ell(hx + 38, hy + 22 + (o.talk || 0) * 3, 12, 3 + (o.talk || 0) * 7, '#5a1f1f');
  if (o.snort) { for (let i = 0; i < 3; i++) ell(hx + 62 + ((t * 80 + i * 14) % 40), hy + 8 + i * 4, 6, 4, 'rgba(255,255,255,0.7)'); }
  ctx.restore();
}
function bgTablao(t) {
  ctx.fillStyle = '#2a1520'; ctx.fillRect(0, 0, W, H); ctx.fillStyle = '#7a1a2a'; ctx.fillRect(0, 0, 200, 600); ctx.fillRect(1080, 0, 200, 600); ctx.fillStyle = '#5a1020'; for (let i = 0; i < 4; i++) { ctx.fillRect(i * 50 + 10, 0, 6, 600); ctx.fillRect(1080 + i * 50 + 10, 0, 6, 600); }
  ctx.fillStyle = '#4a2a38'; ctx.fillRect(200, 80, 880, 520); for (let i = 0; i < 7; i++) { const x = 260 + i * 120; line([[x, 60], [x, 110]], 3, '#222'); const f = 0.75 + 0.25 * Math.sin(t * 4 + i); ell(x, 130, 34, 34, `rgba(255,200,100,${0.2 * f})`); ell(x, 128, 14, 18, `rgba(255,214,120,${f})`); }
  ctx.fillStyle = '#8a5a34'; ctx.fillRect(0, 600, W, 120); ctx.fillStyle = '#6e4626'; for (let x = 0; x < W; x += 120) ctx.fillRect(x, 600, 4, 120); ctx.fillStyle = '#a06a3c'; ctx.fillRect(0, 596, W, 8);
  // gitarist
  ell(1000, 560, 36, 80, '#1a1a22'); ell(1000, 460, 28, 30, '#c9a07a'); ell(1000, 442, 36, 14, '#111'); ctx.save(); ctx.translate(960, 560); ctx.rotate(-0.5); ell(0, 0, 40, 28, '#b8782e'); line([[20, 0], [110, -6]], 9, '#6a4020'); ctx.restore();
}
function bgValencia(t, k) {
  const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, mix('#8fd0f0', '#e8704a', k)); g.addColorStop(0.7, mix('#ffe6bd', '#ffb870', k)); g.addColorStop(1, mix('#f1d09a', '#c07050', k)); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  if (k > 0.5) ell(640, 400, 90, 90, 'rgba(255,230,160,0.8)');
  const cols = ['#f0b8a0', '#f6dc9a', '#a8d8c8', '#e8a0a0']; for (let i = 0; i < 6; i++) { ctx.fillStyle = cols[i % 4]; ctx.fillRect(i * 230 - 40, 160 + (i % 2) * 40, 210, 440); for (let r = 0; r < 3; r++) { ctx.fillStyle = '#5a7a8a'; ctx.fillRect(i * 230, 200 + (i % 2) * 40 + r * 120, 50, 80); ctx.fillRect(i * 230 + 100, 200 + (i % 2) * 40 + r * 120, 50, 80); } }
  ctx.fillStyle = '#d6b890'; ctx.fillRect(0, 600, W, 120);
  [[90, 590], [1180, 590]].forEach(([x, y]) => { line([[x, y], [x, y - 120]], 14, '#6a4a2a'); ell(x, y - 160, 70, 60, '#4a8a3a'); [[-30, -170], [26, -150], [0, -190]].forEach(([dx, dy]) => ell(x + dx, y + dy, 10, 10, '#ff9a1a')); });
}
function tomato(x, y, r = 16) { ell(x, y, r, r * 0.92, '#e02a1a'); ell(x - r * 0.3, y - r * 0.3, r * 0.3, r * 0.2, 'rgba(255,255,255,0.4)'); ell(x, y - r * 0.9, r * 0.4, r * 0.18, '#3a8a2a'); }
function splat(x, y, r, seed) { for (let i = 0; i < 6; i++) ell(x + (rnd(seed + i) - 0.5) * r * 2, y + (rnd(seed + i + 9) - 0.5) * r * 1.6, r * (0.3 + rnd(seed + i + 3) * 0.4), r * 0.3, 'rgba(210,30,20,0.9)'); }
// ---------------- FRANSA: konuşmacılar, paletler, malzemeler ----------------
const BL = 'BİLETÇİ', MM = 'MİM', GV = 'GÖREVLİ', KR = 'GÜNEŞ KRAL', MA = 'MARİE', CF = 'ÇİFTÇİ', PP = 'PAPARAZZİ', JR = 'JÜRİ', MONA = 'MONA LİSA';
Object.assign(SPK, { 'BİLETÇİ': '#ffb070', 'MİM': '#e8e8ff', 'GÖREVLİ': '#9ae0a0', 'GÜNEŞ KRAL': '#ffd24a', 'MARİE': '#ff9ac8', 'ÇİFTÇİ': '#c8e090', 'PAPARAZZİ': '#9fd6ff', 'JÜRİ': '#e0a0ff', 'GARSON': '#ffb0b0', 'MONA LİSA': '#e0c890' });
const PBL = { robe: '#3a4a8a', edge: '#1a2a5a', hair: '#2a1a0a', skin: '#f0c4a0', leaf: '#2a1a0a' };
const PMM = { robe: '#fffaf0', edge: '#222', hair: '#111', skin: '#fffaf6', leaf: '#111' };
const PGV = { robe: '#5a7a9a', edge: '#2a4a6a', hair: '#3a2a1a', skin: '#f0c4a0', leaf: '#3a2a1a' };
const PKR = { robe: '#6a2ac8', edge: '#e8c040', hair: '#f4f0e8', skin: '#f6d0b0', leaf: '#e8c040' };
const PMA = { robe: '#ff9ac8', edge: '#d85a98', hair: '#f4f0f8', skin: '#f6d6b8', leaf: '#ff9ac8' };
const PCF = { robe: '#c8a060', edge: '#8a6a30', hair: '#6a5a4a', skin: '#e8b890', leaf: '#6a5a4a' };
const PPP = { robe: '#2a2a3a', edge: '#111', hair: '#1a1a1a', skin: '#f0c4a0', leaf: '#111' };
const PJR = { robe: '#1a1a22', edge: '#e8c040', hair: '#8a8a8a', skin: '#f0c4a0', leaf: '#8a8a8a' };
function beret(x, y, s) { ctx.fillStyle = '#1a1a22'; ctx.beginPath(); ctx.ellipse(x - 4 * s, y - 395 * s - 10 * s, 52 * s, 18 * s, -0.12, 0, 7); ctx.fill(); line([[x - 8 * s, y - 395 * s - 26 * s], [x - 8 * s, y - 395 * s - 36 * s]], 5 * s, '#1a1a22'); }
function stache(x, y, s, dir) { ctx.fillStyle = '#1a1208'; ctx.beginPath(); ctx.ellipse(x - 30 * s * (dir || -1) * -1 * -1, y - 395 * s + 66 * s, 30 * s, 8 * s, 0, 0, 7); ctx.fill(); }
function baguette(x, y, rot, s = 1) { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s); ctx.fillStyle = '#d9a050'; ctx.beginPath(); ctx.roundRect(-70, -9, 140, 18, 9); ctx.fill(); for (let i = -3; i <= 3; i++) line([[i * 18 - 4, -7], [i * 18 + 4, 5]], 2.4, '#a8702a'); ctx.restore(); }
function snail(x, y, s, t) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ell(0, 0, 34, 9, '#b8a888'); ell(-30 + Math.sin(t * 3) * 2, -8, 8, 10, '#b8a888'); line([[-32, -14], [-38, -28]], 2, '#8a7a5a'); line([[-26, -14], [-26, -28]], 2, '#8a7a5a'); ell(6, -16, 24, 22, '#c8844a'); ell(6, -16, 15, 14, '#a8643a'); ell(6, -16, 6, 6, '#c8844a'); ctx.restore(); }
function cheese(x, y, r, rot) { ctx.save(); ctx.translate(x, y); ctx.rotate(rot || 0); ell(0, 0, r, r * 0.55, '#f0d060'); ell(0, -r * 0.12, r, r * 0.5, '#f8e078'); ell(-r * 0.3, -r * 0.1, r * 0.1, r * 0.06, '#d8b040'); ell(r * 0.2, -r * 0.05, r * 0.14, r * 0.08, '#d8b040'); ctx.restore(); }
function stink(x, y, t, a, b) { if (t < a || t > b) return; const k = (t - a) / (b - a); ctx.save(); for (let i = 0; i < 7; i++) { const yy = y - 20 - ((k * 140 + i * 30) % 160); ctx.globalAlpha = 0.5 * Math.sin(Math.PI * (((k * 140 + i * 30) % 160) / 160)); ctx.strokeStyle = '#7ab030'; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(x + (i - 3) * 22, yy); ctx.bezierCurveTo(x + (i - 3) * 22 + 12, yy - 14, x + (i - 3) * 22 - 12, yy - 26, x + (i - 3) * 22, yy - 40); ctx.stroke(); } ctx.restore(); }
function wig(x, y, s) { ctx.fillStyle = '#f4f0e8'; ctx.beginPath(); ctx.ellipse(x, y - 395 * s - 4 * s, 78 * s, 56 * s, 0, Math.PI, 0); ctx.fill(); for (let i = 0; i < 2; i++) { const sg = i ? 1 : -1; ctx.beginPath(); ctx.ellipse(x + sg * 70 * s, y - 395 * s + 60 * s, 30 * s, 90 * s, 0, 0, 7); ctx.fill(); } }
function cake(x, y, s) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.fillStyle = '#ffe0f0'; ctx.fillRect(-40, -50, 80, 50); ctx.fillStyle = '#ff9ac8'; ctx.fillRect(-40, -50, 80, 12); ctx.fillStyle = '#ffd0e0'; ctx.fillRect(-28, -86, 56, 36); ell(0, -92, 8, 8, '#e02a2a'); line([[0, -100], [4, -112]], 2, '#4a8a2a'); ctx.restore(); }
function trophy(x, y, s) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.fillStyle = '#ffd24a'; ctx.beginPath(); ctx.moveTo(-26, -70); ctx.lineTo(26, -70); ctx.lineTo(16, -26); ctx.lineTo(-16, -26); ctx.fill(); ctx.fillRect(-5, -26, 10, 16); ctx.fillRect(-20, -10, 40, 10); line([[-24, -64], [-40, -50], [-24, -36]], 4, '#ffd24a'); line([[24, -64], [40, -50], [24, -36]], 4, '#ffd24a'); ctx.restore(); }
function camFlash(t, x, y, t0) { const k = Math.max(0, 1 - Math.abs(t - t0) / 0.12); if (k > 0) { ell(x, y, 40 + 60 * k, 40 + 60 * k, `rgba(255,255,255,${k * 0.9})`); } }
function eiffel(x, base, h, lit, t) {
  ctx.fillStyle = lit ? '#4a3a4a' : '#6a5a50';
  poly([[x - 130, base], [x - 96, base], [x - 40, base - h * 0.3], [x - 10, base - h * 0.78], [x - 4, base - h], [x + 4, base - h], [x + 10, base - h * 0.78], [x + 40, base - h * 0.3], [x + 96, base], [x + 130, base], [x + 70, base], [x + 44, base - h * 0.16], [x - 44, base - h * 0.16], [x - 70, base]], ctx.fillStyle);
  ctx.fillStyle = lit ? '#5a4a5a' : '#7a6a60'; ctx.fillRect(x - 52, base - h * 0.32, 104, 12); ctx.fillRect(x - 22, base - h * 0.62, 44, 9);
  for (let i = 0; i < 8; i++) { const yy = base - h * (0.06 + i * 0.1); const w = 110 - i * 12; line([[x - w * 0.5, yy], [x + w * 0.5, yy - h * 0.1]], 2, 'rgba(40,30,30,0.45)'); line([[x + w * 0.5, yy], [x - w * 0.5, yy - h * 0.1]], 2, 'rgba(40,30,30,0.45)'); }
  if (lit) for (let i = 0; i < 26; i++) { const yy = base - rnd(i) * h * 0.95, ww = 100 - 100 * (base - yy) / h * 0.9; const xx = x + (rnd(i + 40) - 0.5) * Math.max(8, ww * 0.9); const f = Math.max(0, Math.sin(t * 9 + i * 3)); ell(xx, yy, 5 + 7 * f, 5 + 7 * f, `rgba(255,236,140,${0.3 + 0.7 * f})`); }
}
function bgParis(t, k, lit) {
  const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, `rgb(${Math.round(150 - 110 * k)},${Math.round(200 - 150 * k)},${Math.round(240 - 150 * k)})`); g.addColorStop(0.6, `rgb(${Math.round(255 - 150 * k)},${Math.round(230 - 170 * k)},${Math.round(200 - 100 * k)})`); g.addColorStop(1, '#e8d4b0'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  if (k > 0.3) for (let i = 0; i < 40; i++) ell(rnd(i) * W, rnd(i + 9) * 260, 1.6, 1.6, `rgba(255,255,230,${k * 0.8})`);
  ell(150, 120, 36, 36, k > 0.5 ? '#f4f0d0' : '#fff6c0');
  [[260, 90], [820, 70]].forEach(([x, y], i) => ell(x + Math.sin(t * 0.2 + i) * 14, y, 90, 30, `rgba(255,255,255,${0.8 - 0.5 * k})`));
  // haussmann binaları
  [[0, 330, 300], [300, 360, 260], [900, 340, 250], [1100, 320, 200]].forEach(([x, y, w], i) => { ctx.fillStyle = i % 2 ? '#e6d8bc' : '#efe2c8'; ctx.fillRect(x, y, w, 300); ctx.fillStyle = '#5a6a7a'; ctx.fillRect(x - 6, y - 36, w + 12, 40); for (let r = 0; r < 3; r++) for (let c = 0; c < Math.floor(w / 70); c++) { ctx.fillStyle = k > 0.4 ? '#ffe39a' : '#7a9ab8'; ctx.fillRect(x + 18 + c * 70, y + 30 + r * 80, 34, 56); ctx.fillStyle = '#2a2a3a'; ctx.fillRect(x + 14 + c * 70, y + 26 + r * 80 + 56, 42, 6); } });
  eiffel(640, 600, 500, lit, t);
  ctx.fillStyle = '#b8a890'; ctx.fillRect(0, 600, W, 120); ctx.fillStyle = '#a89878'; for (let i = 0; i < 60; i++) ell((i * 53) % W, 612 + (i * 29) % 100, 16, 4, 'rgba(90,70,50,0.3)');
  // kafe tentesi (sağ)
  for (let i = 0; i < 6; i++) poly([[900 + i * 62, 470], [962 + i * 62, 470], [972 + i * 62, 520], [890 + i * 62, 520]], i % 2 ? '#fffaf0' : '#d63a3a');
  ctx.fillStyle = '#5a3a2a'; ctx.fillRect(1180, 520, 10, 100); ctx.fillRect(900, 520, 10, 100);
  ctx.fillStyle = '#3a3a44'; ctx.fillRect(960, 560, 150, 8); line([[1035, 568], [1035, 640]], 8, '#3a3a44'); ell(1035, 640, 40, 8, '#3a3a44');
}
function bgLouvre(t, ex) {
  ctx.fillStyle = '#eadcc0'; ctx.fillRect(0, 0, W, H); ctx.fillStyle = '#d6c4a0'; ctx.fillRect(0, 520, W, 14);
  for (let x = 0; x < W; x += 160) { ctx.fillStyle = 'rgba(160,130,90,0.18)'; ctx.fillRect(x, 0, 80, 520); }
  ctx.fillStyle = '#9a6a3a'; ctx.fillRect(0, 534, W, 186); ctx.fillStyle = '#85582c'; for (let x = 0; x < W + 120; x += 60) { line([[x, 534], [x - 60, 720]], 3, '#85582c'); } for (let y = 580; y < 720; y += 46) line([[0, y], [W, y]], 2, '#85582c');
  // cam piramit penceresi
  ctx.fillStyle = '#9fd6f2'; ctx.fillRect(60, 80, 300, 330); poly([[80, 400], [210, 190], [340, 400]], 'rgba(200,240,255,0.8)', '#fff', 3); line([[210, 190], [210, 400]], 2, '#fff'); line([[145, 295], [275, 295]], 2, '#fff'); line([[110, 350], [310, 350]], 2, '#fff'); ctx.strokeStyle = '#fffaf0'; ctx.lineWidth = 10; ctx.strokeRect(60, 80, 300, 330);
  // diğer tablolar
  [[450, 110, 90, 120], [1100, 100, 110, 140], [560, 330, 120, 80]].forEach(([x, y, w, h], i) => { ctx.fillStyle = '#c8a040'; ctx.fillRect(x - 8, y - 8, w + 16, h + 16); ctx.fillStyle = ['#5a7a9a', '#8a5a4a', '#6a8a5a'][i]; ctx.fillRect(x, y, w, h); ell(x + w / 2, y + h * 0.55, w * 0.25, h * 0.3, 'rgba(0,0,0,0.25)'); });
  // Mona Lisa
  const mx = 860, my = 110; ctx.fillStyle = '#7a5a20'; ctx.fillRect(mx - 14, my - 14, 128, 168); ctx.fillStyle = '#4a3a22'; ctx.fillRect(mx, my, 100, 140);
  ell(mx + 50, my + 56, 22, 28, '#d8b078'); ctx.fillStyle = '#2a1a0e'; ctx.beginPath(); ctx.ellipse(mx + 50, my + 44, 28, 36, 0, Math.PI, 0); ctx.fill(); ctx.fillRect(mx + 22, my + 44, 8, 70); ctx.fillRect(mx + 70, my + 44, 8, 70);
  ctx.fillStyle = '#6a4a22'; ctx.fillRect(mx + 20, my + 100, 60, 40);
  const ex2 = ex == null ? 0 : ex; ell(mx + 41 + ex2, my + 54, 3.4, 3, '#2a1a0a'); ell(mx + 59 + ex2, my + 54, 3.4, 3, '#2a1a0a');
  ctx.strokeStyle = '#8a4a3a'; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.arc(mx + 50, my + 66, 8, 0.2, Math.PI - 0.2); ctx.stroke();
  // ip bariyer
  line([[mx - 70, 560], [mx + 170, 560]], 5, '#c01a2a'); [mx - 70, mx + 170].forEach(x => { line([[x, 560], [x, 620]], 8, '#c8a040'); ell(x, 556, 9, 9, '#c8a040'); });
}
function phoneCrowd(t, list) { list.forEach(([x, c], i) => { const y = 668 + (i % 2) * 8; ctx.save(); ctx.translate(x, y); line([[-8, -6], [-8, -56]], 13, '#3a3a4a'); line([[8, -6], [8, -56]], 13, '#3a3a4a'); poly([[-22, -52], [22, -52], [18, -122], [-18, -122]], c); ell(0, -146, 19, 21, '#e8c49a'); ell(0, -160, 20, 11, '#3a2a1a'); line([[16, -110], [30, -150]], 5, '#e8c49a'); ctx.fillStyle = '#222'; ctx.fillRect(24, -172, 14, 24); ctx.fillStyle = `rgba(200,230,255,${0.6 + 0.4 * Math.sin(t * 7 + i)})`; ctx.fillRect(26, -170, 10, 20); ctx.restore(); }); }
function bgMirrors(t) {
  ctx.fillStyle = '#f4e8c8'; ctx.fillRect(0, 0, W, H);
  ctx.fillStyle = '#e8d098'; ctx.fillRect(0, 0, W, 90); for (let i = 0; i < 16; i++) ell(40 + i * 80, 45, 30, 14, i % 2 ? '#c8a040' : '#9a7a2a'); ctx.fillStyle = '#c8a040'; ctx.fillRect(0, 86, W, 8);
  for (let i = 0; i < 7; i++) { const x = 40 + i * 180; ctx.fillStyle = '#c8a040'; ctx.beginPath(); ctx.moveTo(x, 560); ctx.lineTo(x, 220); ctx.arc(x + 70, 220, 70, Math.PI, 0); ctx.lineTo(x + 140, 560); ctx.fill(); const g = ctx.createLinearGradient(x, 160, x + 140, 560); g.addColorStop(0, '#d8f0ff'); g.addColorStop(0.5, '#b0d8f0'); g.addColorStop(1, '#e8f6ff'); ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(x + 10, 560); ctx.lineTo(x + 10, 220); ctx.arc(x + 70, 220, 60, Math.PI, 0); ctx.lineTo(x + 130, 560); ctx.fill(); line([[x + 30, 280], [x + 70, 220]], 4, 'rgba(255,255,255,0.7)'); line([[x + 50, 340], [x + 110, 250]], 3, 'rgba(255,255,255,0.5)'); ctx.fillStyle = '#c8a040'; ctx.fillRect(x + 66, 160, 8, 400); }
  [260, 640, 1020].forEach((x, i) => { line([[x, 94], [x, 150]], 3, '#8a6a20'); ctx.fillStyle = '#e8c860'; ctx.beginPath(); ctx.moveTo(x - 50, 190); ctx.lineTo(x + 50, 190); ctx.lineTo(x + 24, 150); ctx.lineTo(x - 24, 150); ctx.fill(); for (let c = -2; c <= 2; c++) { ell(x + c * 22, 180 + Math.abs(c) * 4, 6, 10, `rgba(255,${200 + 40 * Math.sin(t * 8 + c + i)},100,0.95)`); } });
  ctx.fillStyle = '#9a6a3a'; ctx.fillRect(0, 560, W, 160); for (let x = -200; x < W + 200; x += 70) line([[x, 720], [x + 100, 560]], 3, '#7a4a22'); for (let x = 0; x < W + 200; x += 70) line([[x, 720], [x - 100, 560]], 3, '#7a4a22');
  ctx.fillStyle = '#b01a2a'; ctx.fillRect(0, 640, W, 80); ctx.fillStyle = '#e8c040'; ctx.fillRect(0, 640, W, 6);
}
function bgLavender(t, k) {
  const g = ctx.createLinearGradient(0, 0, 0, 420); g.addColorStop(0, `rgb(${Math.round(255 - 80 * k)},${Math.round(190 - 70 * k)},${Math.round(150 + 10 * k)})`); g.addColorStop(1, '#ffe4b8'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  ell(300, 250, 70, 70, 'rgba(255,240,180,0.45)'); ell(300, 250, 38, 38, '#fff0b0');
  poly([[0, 400], [260, 330], [560, 390], [900, 320], [1280, 400], [1280, 430], [0, 430]], '#9a7ab8');
  // çiftlik evi + yel değirmeni
  ctx.fillStyle = '#e8d4a8'; ctx.fillRect(900, 340, 150, 90); poly([[890, 340], [975, 290], [1060, 340]], '#c8643a'); ctx.fillStyle = '#6a4a2a'; ctx.fillRect(960, 380, 30, 50);
  line([[1170, 430], [1170, 340]], 10, '#d8c8a0'); for (let i = 0; i < 4; i++) { const a = t * 0.8 + i * 1.57; line([[1170, 340], [1170 + Math.cos(a) * 60, 340 + Math.sin(a) * 60]], 6, '#f4ead0'); }
  // lavanta sıraları
  for (let r = 0; r < 14; r++) { const y0 = 430 + r * r * 1.5 + r * 6; const col = r % 2 ? '#8a5ac0' : '#9a6ad0'; ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(0, y0 + 30); for (let x = 0; x <= W; x += 20) ctx.lineTo(x, y0 + Math.sin(x * 0.05 + r) * 4 - 10 - r * 0.7); ctx.lineTo(W, y0 + 30); ctx.fill(); }
  ctx.fillStyle = '#6a8a3a'; ctx.fillRect(0, 700, W, 20);
}
function bgCannes(t) {
  const g = ctx.createLinearGradient(0, 0, 0, 400); g.addColorStop(0, '#6ac0f0'); g.addColorStop(1, '#c0ecff'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  ell(1100, 100, 54, 54, '#fff6b0'); ctx.fillStyle = '#2a8ad0'; ctx.fillRect(0, 300, W, 150); for (let r = 0; r < 4; r++) for (let i = 0; i < 12; i++) { const x = (i * 120 + r * 40 + t * 12 * (r % 2 ? 1 : -1)) % (W + 100) - 30; line([[x, 330 + r * 30], [x + 50, 330 + r * 30]], 3, 'rgba(255,255,255,0.45)'); }
  // yatlar
  poly([[80, 320], [260, 320], [230, 360], [110, 360]], '#fffaf0'); poly([[130, 320], [210, 320], [200, 296], [140, 296]], '#e8e8f0'); poly([[900, 330], [1120, 330], [1085, 372], [935, 372]], '#fffaf0'); ctx.fillStyle = '#d63a3a'; ctx.fillRect(900, 330, 220, 6);
  // sarayı / sahil
  ctx.fillStyle = '#efe2c8'; ctx.fillRect(0, 440, W, 170); for (let i = 0; i < 12; i++) { ctx.fillStyle = '#7a9ab8'; ctx.fillRect(30 + i * 108, 460, 54, 80); ctx.fillStyle = '#d63a3a'; ctx.fillRect(24 + i * 108, 452, 66, 10); }
  // palmiye
  [[120], [1170]].forEach(([x]) => { line([[x, 620], [x + 10, 430]], 16, '#8a6a3a'); for (let i = 0; i < 6; i++) { const a = -Math.PI / 2 + (i - 2.5) * 0.6; line([[x + 10, 430], [x + 10 + Math.cos(a) * 100, 430 + Math.sin(a) * 60 + 30]], 8, '#3a8a3a'); } });
  // kırmızı halı
  poly([[0, 610], [W, 610], [W, 720], [0, 720]], '#b0102a'); poly([[0, 610], [W, 610], [W, 620], [0, 620]], '#e8c040');
  for (let i = 0; i < 14; i++) { ctx.fillStyle = '#c8a040'; ctx.fillRect(40 + i * 92, 596, 6, 24); line([[43 + i * 92, 598], [135 + i * 92, 598]], 3, '#802030'); }
}
// ============ BAŞLIK ============
{ const sc = S('kart0', 'card'); beat(4.0); sc.draw = t => bgCard(t, '♛  Küçük Hanım Avrupa’da  ♛', '4. Bölüm: Fransa', '', ''); endS(sc); }

// ============ PERDE 1: PARİS / EYFEL ============
{ const sc = S('paris', 'french'); let tM0, tWall, tW2, tG, tSn, tSp, tL, tY;
  beat(0.3);
  say(AY, 'Paris. Eyfel Kulesi.');
  say(KHN, 'Demir yığını. Sevdim.');
  say(BL, 'Asansör grevde.');
  say(KHN, 'Merdiven?');
  say(BL, 'O da grevde.');
  say(KHN, 'Merdiven nasıl grev yapar?');
  say(BL, 'Ruhen.', 0.1);
  say(KHN, 'Bilet yirmi euro mu?');
  say(BL, 'Yirmi.');
  tY = say(KHN, 'Yüzde otuz bana.', 0.1);
  say(BL, 'Neyin yüzde otuzu?');
  say(KHN, 'Kural bu.');
  say(BL, 'Fransa’da kural grevdir.', 0.3);
  tM0 = beat(0.5);
  say(AY, 'Şu adam ne yapıyor?');
  say(KHN, 'Konuşmuyor. İlk defa sevdim.');
  tWall = beat(1.5); fx('sak', tWall + 0.55);
  say(AY, 'Burada duvar var!');
  say(MM, '(kutuyu gösteriyor)');
  say(KHN, 'Duvar mı? Ben geçerim.', 0.1);
  tW2 = beat(1.5); fx('sak', tW2 + 0.55);
  say(KHN, 'Duvar da grevde.', 0.3);
  tG = say(GR, 'Salyangoz. Kurbağa. Salyangoz.');
  say(KHN, 'Başka?');
  say(GR, 'Non.');
  tSn = beat(0.6);
  tSp = say(KHN, 'ÇİRKİN SALYANGOZ!', 0.1); fx('cig', tSp); fx('sprey', tSp + 0.1);
  say(GR, 'O yemekti!');
  say(KHN, 'Şimdi lavanta kokuyor.', 0.3);
  tL = beat(0.6); fx('sparkle', tL + 0.2);
  say(KHN, 'Kule bana göz kırptı.');
  say(AY, 'Parıldıyor. Tıpkı…');
  say(KHN, 'Tıpkı?');
  say(AY, 'Kule.', 0.1);
  say(KHN, 'Eşşek.', 0.4); beat(0.8);
  sc.draw = t => {
    const lit = t >= tL; bgParis(t, 0.55 * seg(t, tL - 0.5, tL + 1.5), lit);
    if (t < tM0) { NPC(t, 1040, PBL, BL, { s: 0.95 }); beret(1040, GY, 0.95); }
    if (t >= tM0 - 0.3) { ctx.save(); ctx.globalAlpha = 0.35; ctx.strokeStyle = '#fff'; ctx.setLineDash([10, 8]); ctx.lineWidth = 4; ctx.strokeRect(735, GY - 430, 170, 430); ctx.restore(); NPC(t, 820, PMM, MM, { s: 0.9 }); beret(820, GY, 0.9); for (let i = 0; i < 4; i++) { ctx.fillStyle = '#222'; ctx.fillRect(795, GY - 270 + i * 28, 50, 8); } }
    if (t >= tG - 0.3) { NPC(t, 1060, PGR, GR, { s: 0.95 }); beret(1060, GY, 0.95); }
    if (t >= tSn && t < tSp + 0.3) snail(1010 - (t - tSn) * 6, 556, 1.2, t);
    if (t >= tSp && t < tSp + 1.4) { bottle(380, GY - 300, -0.4, '#d9a0ff'); puffs(1000, GY - 220, t, tSp, 1.4, 12); }
    if (t >= tSp + 0.3 && t < tSp + 1.2) { /* salyangoz yok oldu */ }
    // Ayı ve Küçük Hanım: duvara çarpma
    const ayX = K(t, [[tWall - 1.0, 520], [tWall, 690], [tWall + 0.2, 692], [tWall + 0.7, 600], [tWall + 1.6, 470]]);
    const khX = K(t, [[tW2 - 1.0, 250], [tW2, 655], [tW2 + 0.2, 657], [tW2 + 0.7, 590]]);
    const ayMove = t > tWall - 1.0 && t < tWall + 1.6 && mvx(tt => K(tt, [[tWall - 1.0, 520], [tWall, 690], [tWall + 0.2, 692], [tWall + 0.7, 600], [tWall + 1.6, 470]]), t);
    const khMove = t > tW2 - 1.0 && t < tW2 + 0.7;
    KH(t, { x: khX, expr: t >= tSp && t < tSp + 1.4 ? 'angry' : (t > tW2 && t < tW2 + 1.8 ? 'tense' : 'smug'), arms: t >= tSp && t < tSp + 1.4 ? 'cross' : 'down', walk: khMove ? t * 10 : undefined, blush: 0.3 });
    AYI(t, { x: ayX, walk: ayMove ? t * 10 : null, conf: t > tWall && t < tWall + 1.8, blush: 0.3, look: 1 });
    if (t > tWall + 0.5 && t < tWall + 1.4) txtPop(740, GY - 420, 'BONK!', t, tWall + 0.5, 56, '#e24e4e', 0.8);
    if (t > tW2 + 0.5 && t < tW2 + 1.4) txtPop(740, GY - 420, 'BONK!', t, tW2 + 0.5, 56, '#e24e4e', 0.8);
    if (t > tY + 0.4 && t < tY + 2.2) txtPop(640, 250, '%30', t, tY + 0.4, 60, '#2a8a3a', 1.6);
    if (t > tL && t < tL + 4) txtPop(640, 170, '✨ ✨ ✨', t, tL, 50, '#ffd24a', 3.0);
  }; endS(sc); }

// ============ PERDE 2: LOUVRE / MONA LİSA ============
{ const sc = S('louvre', 'french'); let tPen, tAl, tEye, tWink, tY2;
  beat(0.3);
  say(AY, 'Louvre. Dünyanın en büyük müzesi.');
  say(KHN, 'Mona Lisa nerede?');
  say(GV, 'Hep onu soruyorlar.');
  say(KHN, 'Çok küçükmüş.');
  say(GV, 'Küçük ama ünlü.');
  say(KHN, 'Bizde buna fenomen denir.', 0.1);
  say(AY, 'Gülümsüyor.');
  say(KHN, 'Bence sinirli.');
  say(GV, 'Beş yüz yıldır kimse bilmiyor.');
  say(KHN, 'Kaşı da yok!');
  tPen = say(KHN, 'Kaş kalemim var.', 0.1); fx('whoosh', tPen + 0.8);
  tAl = beat(0.4); fx('rise', tAl);
  say(GV, 'DOKUNMAYIN!');
  say(KHN, 'Dokunmadım. Düşündüm.', 0.3);
  tEye = beat(0.2);
  say(KHN, 'Gözleri beni takip ediyor!');
  beat(1.6);
  say(AY, 'Hepsini ediyor.');
  say(KHN, 'Ben özelim.', 0.3);
  tWink = beat(1.0); fx('tik', tWink + 0.3);
  say(KHN, 'Sana göz kırptı!');
  say(AY, 'Rüzgâr.');
  say(KHN, 'Tabloyla mı yarışıyorum?');
  say(AY, 'Sen kazanırsın.');
  say(KHN, 'Biliyorum.', 0.4); beat(0.8);
  sc.draw = t => {
    const khx = K(t, [[tEye, 250], [tEye + 0.5, 250], [tEye + 1.2, 420], [tEye + 1.9, 250], [tEye + 2.5, 250]]);
    const eyeDir = Math.max(-1, Math.min(1, (khx - 300) / 120)) * 3;
    bgLouvre(t, t < tEye ? 0 : -eyeDir);
    if (t >= tWink && t < tWink + 0.6) { ell(901, 164, 6, 5, '#d8b078'); line([[895, 165], [907, 164]], 2.5, '#2a1a0a'); }
    phoneCrowd(t, [[600, '#c64a4a'], [700, '#3a78c8'], [800, '#5aa05a'], [960, '#d9a02e'], [1060, '#9a5ac8'], [1150, '#e87aa8']]);
    NPC(t, 1210, PGV, GV, { s: 0.85 });
    if (t >= tAl && t < tAl + 2.6) { ctx.fillStyle = `rgba(220,30,40,${0.18 + 0.15 * Math.sin(t * 14)})`; ctx.fillRect(0, 0, W, H); txtPop(640, 300, 'ALARM!', t, tAl, 66, '#e24e4e', 2.4); }
    const penOn = t >= tPen + 0.4 && t < tAl + 2.4;
    KH(t, { x: khx, expr: t >= tAl && t < tAl + 2.6 ? 'surprised' : (t >= tEye && t < tEye + 3 ? 'tense' : (t >= tWink + 1 ? 'angry' : 'smug')), arms: penOn ? 'gesture' : 'down', blush: 0.3, walk: t > tEye + 0.5 && t < tEye + 2.5 && Math.abs(khx - 250) > 2 && Math.abs(khx - 250) < 168 ? t * 10 : undefined });
    if (penOn) line([[khx + 70, GY - 290], [khx + 96, GY - 330]], 5, '#2a1a0a');
    AYI(t, { x: 560, blush: 0.3, look: 1, conf: t >= tWink + 1 && t < tWink + 2.6 });
    if (t >= tWink + 1.2 && t < tWink + 4) { ctx.save(); ctx.globalAlpha = 0.9; ell(1000, 200, 0.1, 0.1); ctx.restore(); }
  }; endS(sc); }

// ============ PERDE 3: VERSAY / AYNA SALONU ============
{ const sc = S('versay', 'french'); let tMir, tKr, tPar, tPouf, tKrOut, tMa, tCake, tAll;
  beat(0.3);
  say(AY, 'Versay Sarayı. Ayna Salonu.');
  tMir = say(KHN, 'Üç yüz elli yedi ayna!');
  say(KHN, 'Her aynada bir ben.', 0.1);
  say(AY, 'Dünya hazır değil.', 0.3);
  tKr = say(KR, 'Devlet benim.', 0.1);
  say(KHN, 'Fatura kimin?');
  say(KR, 'Devletin.');
  say(KHN, 'Yani senin.');
  say(KR, 'Yani… benim.', 0.3);
  say(KHN, 'Vergi yüzde otuz. Bana.');
  say(KR, 'Yüzde otuz Güneş Kral’ındır.', 0.2);
  tPar = say(KHN, 'Parfümümü dene. Peruğa iyi gelir.', 0.1); fx('sprey', tPar + 0.9);
  tPouf = beat(1.5); fx('boom', tPouf);
  say(KR, 'Peruğum!');
  say(AY, 'Güneş gerçekten parlıyor.');
  tKrOut = say(KR, 'Güneş de üşür.', 0.3);
  beat(1.4);
  tMa = say(MA, 'Pasta yesinler demedim.', 0.2);
  say(KHN, 'Kim dedi?');
  say(MA, 'Rousseau uydurdu.');
  say(KHN, 'Yani dedikodu.');
  tCake = say(MA, 'Ama pasta var.', 0.2); fx('plate', tCake + 0.4);
  say(AY, 'Ben alırım.');
  say(KHN, 'Otuz mu?');
  tAll = say(AY, 'Hepsi senin.');
  say(KHN, 'Bu iltifat mı?', 0.1);
  say(AY, 'Hayır.', 0.4); beat(0.8);
  const PKRB = Object.assign({}, PKR, { hair: '#f6d0b0' });
  sc.draw = t => {
    bgMirrors(t);
    // aynadaki yansımalar
    if (t >= tMir) { for (let i = 0; i < 6; i++) { const x = 110 + i * 190 + (i > 2 ? 190 : 0); ctx.save(); ctx.globalAlpha = 0.45; ctx.beginPath(); ctx.rect(x - 60, 240, 130, 320); ctx.clip(); KH(t, { x: x + 4, y: 560, s: 0.32, expr: 'smug', blush: 0.2 }); ctx.restore(); } }
    // Kral
    const krX = K(t, [[tKr - 1.5, 1330], [tKr, 1000], [tKrOut + 1.0, 1000], [tKrOut + 2.6, 1400]]);
    const bald = t >= tPouf;
    if (t > tKr - 1.5 && krX < 1380) { NPC(t, krX, bald ? PKRB : PKR, KR, { s: 0.95, walk: (t < tKr || t > tKrOut + 1.0) ? t * 10 : null }); if (!bald) wig(krX, GY, 0.95); line([[krX - 14, GY - 4], [krX - 40, GY - 4]], 14, '#c01a2a'); }
    if (t >= tPouf && t < tPouf + 1.6) { const k = seg(t, tPouf, tPouf + 1.6); ctx.save(); ctx.translate(lerp(1000, 760, k), GY - 470 - Math.sin(k * 3.14) * 160 + k * 440); ctx.rotate(k * 9); ctx.fillStyle = '#f4f0e8'; ctx.beginPath(); ctx.ellipse(0, 0, 70, 44, 0, Math.PI, 0); ctx.fill(); ctx.restore(); }
    if (t >= tPouf + 1.6 && t < tKrOut + 2.4) { ctx.fillStyle = '#f4f0e8'; ctx.beginPath(); ctx.ellipse(760, GY - 6, 70, 26, 0, Math.PI, 0); ctx.fill(); }
    if (t >= tPar + 0.9 && t < tPar + 2.4) { bottle(380, GY - 300, -0.4, '#d9a0ff'); }
    if (t >= tPouf && t < tPouf + 1.4) { ctx.save(); const k = seg(t, tPouf, tPouf + 1.4); for (let i = 0; i < 12; i++) { ctx.globalAlpha = (1 - k) * 0.7; ell(1000 + (rnd(i) - 0.5) * 220 * k, GY - 450 + (rnd(i + 9) - 0.5) * 120 * k, 30 + 30 * k, 26 + 20 * k, '#fffaf6'); } ctx.restore(); txtPop(900, GY - 560, 'PUF!', t, tPouf, 60, '#8a8aa8', 1.0); }
    // Marie
    const maX = K(t, [[tMa - 1.2, 1330], [tMa, 1040]]);
    if (t > tMa - 1.2) { ctx.save(); NPC(t, maX, PMA, MA, { s: 0.95, walk: t < tMa ? t * 10 : null }); wig(maX, GY, 1.0); ell(maX, GY - 395 * 0.95 - 66, 54, 44, '#f4f0f8'); ell(maX, GY - 395 * 0.95 - 120, 36, 28, '#f4f0f8'); ctx.restore(); }
    if (t >= tCake) { const cx = t < tAll ? 740 : 410; ctx.fillStyle = '#7a4a2a'; if (t < tAll) { ctx.fillRect(670, GY - 90, 140, 12); ctx.fillRect(730, GY - 80, 12, 80); } cake(cx, t < tAll ? GY - 90 : GY - 285, 1.2); }
    KH(t, { x: 250, expr: t >= tPar && t < tPar + 2.4 ? 'smug' : (t >= tAll ? 'shy' : 'smug'), arms: t >= tPar + 0.6 && t < tPar + 2.4 ? 'gesture' : 'down', blush: t >= tAll ? 0.6 : 0.3 });
    AYI(t, { x: t < tCake + 1.5 ? 520 : 520, blush: 0.3, look: 1, laugh: 0 });
  }; endS(sc); }

// ============ PERDE 4: PROVENCE / LAVANTA ============
{ const sc = S('provence', 'french'); let tBq, tBug, tSpr, tCh, tPar, tNose, tSet;
  beat(0.3);
  say(AY, 'Provence. Lavanta tarlaları.');
  say(KHN, 'Burası cennet.');
  tBq = say(AY, 'Sana bir demet.'); fx('sparkle', tBq + 0.6);
  say(KHN, 'Neden?');
  say(AY, 'Lavanta seviyorsun.');
  say(KHN, 'Sus. Küserim.', 0.3);
  tBug = beat(0.4); fx('tik', tBug);
  tSpr = say(KHN, 'ÇİRKİN BÖCEK!', 0.1); fx('cig', tSpr); fx('sprey', tSpr + 0.1);
  tCh = say(CF, 'O Jean-Pierre. Bal yapıyor.');
  say(KHN, 'Pardon Jean-Pierre.', 0.3);
  say(CF, 'Peynir alır mısınız?');
  say(KHN, 'Kaç çeşit?');
  say(CF, 'İki yüz kırk altı.');
  say(AY, 'Hepsi aynı kokuyor.');
  say(CF, 'Hayır. Bazısı daha kötü.', 0.3);
  tPar = say(KHN, 'Parfümüm bastırır.', 0.1); fx('sprey', tPar + 0.6);
  tNose = beat(1.2); fx('rumble', tNose);
  say(KHN, 'Burnum grev yaptı.');
  say(AY, 'Peynir kazandı.', 0.3);
  tSet = say(AY, 'Gün batımı güzel.');
  say(KHN, 'Sadece gün batımı mı?');
  say(AY, 'Peynir de güzel.', 0.1);
  say(KHN, 'Eşşek.', 0.4); beat(0.8);
  sc.draw = t => {
    bgLavender(t, seg(t, tSet - 8, tSet));
    // çiftçi
    NPC(t, 1040, PCF, CF, { s: 0.95 }); beret(1040, GY, 0.95);
    if (t >= tCh - 0.2) { ctx.fillStyle = '#c8a060'; ctx.fillRect(860, GY - 100, 130, 100); cheese(900, GY - 108, 38, 0); cheese(960, GY - 112, 30, 0.1); cheese(930, GY - 140, 26, 0); }
    // arı
    if (t >= tBug && t < tSpr + 0.4) bug(700 - (t - tBug) * 60, GY - 330 + Math.sin(t * 5) * 20, 0.9, t, 0);
    if (t >= tSpr && t < tSpr + 1.4) { bottle(380, GY - 300, -0.4, '#d9a0ff'); puffs(640, GY - 300, t, tSpr, 1.4, 12); }
    if (t >= tPar + 0.5 && t < tNose) puffs(500, GY - 300, t, tPar + 0.5, 1.0, 10);
    stink(780, GY - 250, t, tNose, tSet - 0.3);
    // demet
    const bqOn = t >= tBq + 0.7;
    KH(t, { x: 250, expr: t >= tSpr && t < tSpr + 1.4 ? 'angry' : (t >= tNose && t < tSet - 0.5 ? 'pout' : (t >= tBq ? 'shy' : 'smug')), arms: t >= tSpr && t < tSpr + 1.4 ? 'cross' : 'down', blush: t >= tBq ? 0.55 : 0.3 });
    if (bqOn) { for (let i = -2; i <= 2; i++) line([[310, GY - 240], [310 + i * 8, GY - 300]], 5, '#8a5ac0'); line([[310, GY - 240], [310, GY - 210]], 5, '#4a8a3a'); }
    AYI(t, { x: 520, blush: 0.4, look: 1, conf: t >= tNose && t < tSet });
  }; endS(sc); }

// ============ PERDE 5: CANNES ============
{ const sc = S('cannes', 'french'); let tPapa, tSp, tJ, tWin, tTax, tLeave, tOx0, tOx1, tRet, tCall;
  beat(0.3);
  say(AY, 'Cannes. Film festivali.');
  say(KHN, 'Kırmızı halı benim için.');
  tPapa = say(PP, 'Bu tarafa!', 0.1);
  say(PP, 'Hayır, bu tarafa!', 0.1);
  tSp = say(KHN, 'ÇİRKİN PAPARAZZİ!', 0.1); fx('cig', tSp); fx('sprey', tSp + 0.1);
  say(PP, 'Ben lavanta kokuyorum.', 0.3);
  tJ = say(JR, 'Altın Palmiye kazananı…', 0.1);
  say(KHN, 'Ben.');
  say(JR, 'Henüz açıklamadım.');
  tWin = say(KHN, 'Ben.', 0.1); fx('coin', tWin + 0.9);
  say(JR, 'Evet. Sensin.', 0.3);
  say(JR, 'Ödül yüz bin euro.');
  tTax = say(KHN, 'Yüzde otuz hep benimdi!');
  say(JR, 'Fransa’da devletin.');
  say(KHN, 'Ben de greve çıkıyorum.', 0.3);
  tLeave = say(AY, 'Su içeyim.', 0.1);
  tOx0 = beat(1.2); fx('whoosh', tOx0); OXR.push([tOx0, tOx0 + 30]);
  say(OK, 'Bu halı bana yakıştı.');
  say(KHN, 'Yine mi sen?');
  say(OK, 'Fransızca öğrendim. Mersi.');
  say(KHN, 'Başka?');
  say(OK, 'Fransız öpücüğünü çalışıyorum.');
  say(KHN, 'Sus. Küserim.', 0.3);
  tOx1 = beat(0.6); fx('whoosh', tOx1); OXR.length = 0; OXR.push([tOx0, tOx1]);
  say(AY, 'Ne kaçırdım?');
  tRet = say(KHN, 'Hiçbir şey.', 0.3);
  say(KHN, 'Asıl jüri sizsiniz!', 0.1);
  tCall = say(KHN, 'Bir ile beş yıldız verin. Aşağıdan!', 0.1);
  say(AY, 'Kime söylüyorsun?');
  say(KHN, 'Jüriye.', 0.4); beat(1.2);
  sc.draw = t => {
    bgCannes(t);
    // paparazzi
    NPC(t, 1130, PPP, PP, { s: 0.9 }); ctx.fillStyle = '#222'; ctx.fillRect(1090, GY - 340, 36, 26); ell(1108, GY - 327, 8, 8, '#8ac');
    [tPapa, tPapa + 0.9, tPapa + 2.6, tSp - 0.5].forEach(tf => camFlash(t, 1100, GY - 327, tf));
    if (t >= tSp && t < tSp + 1.4) { bottle(380, GY - 300, -0.4, '#d9a0ff'); puffs(1100, GY - 250, t, tSp, 1.4, 12); }
    // jüri
    const jX = K(t, [[tJ - 1.4, 1400], [tJ, 900]]);
    if (t > tJ - 1.4 && t < tRet) { NPC(t, jX, PJR, JR, { s: 0.92, walk: t < tJ ? t * 10 : null }); if (t < tWin + 1.0) trophy(jX - 70, GY - 250, 1.2); }
    if (t >= tWin + 1.0 && t < tLeave + 6) trophy(330, GY - 262, 1.1);
    // Ayı / Öküz
    const ayOut = t >= tLeave + 0.8 && t < tRet - 2.0;
    const ayX = t < tLeave + 0.8 ? 520 : K(t, [[tLeave + 0.8, 520], [tOx0 + 0.3, -200], [tOx1, -200], [tOx1 + 1.0, 520]]);
    const oxX = K(t, [[tOx0 + 0.2, -200], [tOx0 + 1.4, 520]]);
    if (t < tOx0 + 0.3 || t >= tOx1) AYI(t, { x: ayX, walk: (t > tLeave + 0.8 && t < tOx0 + 0.3) || (t >= tOx1 && t < tOx1 + 1.0) ? t * 10 : null, blush: 0.3, look: 1, conf: t >= tOx1 + 1.1 && t < tRet });
    if (t >= tOx0 + 0.2 && t < tOx1) AYI(t, { x: t < tOx0 + 1.4 ? oxX : (t > tOx1 - 0.7 ? K(t, [[tOx1 - 0.7, 520], [tOx1, -200]]) : 520), ox: true, walk: t < tOx0 + 1.4 || t > tOx1 - 0.7 ? t * 10 : null, look: 1 });
    KH(t, { x: 250, expr: t >= tSp && t < tSp + 1.4 ? 'angry' : (t >= tWin && t < tTax ? 'laugh' : (t >= tTax && t < tLeave ? 'angry' : 'smug')), arms: t >= tSp && t < tSp + 1.4 ? 'cross' : (t >= tWin + 1 && t < tTax ? 'gesture' : 'down'), blush: 0.35 });
    if (t >= tCall && t < tCall + 5) { ctx.save(); ctx.globalAlpha = Math.min(1, seg(t, tCall, tCall + 0.4)); ctx.font = `bold 58px ${FONT}`; ctx.textAlign = 'center'; ctx.lineWidth = 9; ctx.strokeStyle = '#2a1a3a'; ctx.fillStyle = '#ffd24a'; ctx.strokeText('⭐ 1-5 YILDIZ VERİN ⭐', 640, 215); ctx.fillText('⭐ 1-5 YILDIZ VERİN ⭐', 640, 215); ctx.restore(); }
  }; endS(sc); }

// ============ KAPANIŞ ============
{ const sc = S('son', 'card'); beat(4.5); sc.draw = t => bgCard(t, 'Devam edecek…', 'Bölüm 5: İngiltere', '⭐ Aşağıdan 1-5 yıldız verin ⭐', ''); endS(sc); }
const TOTAL = T; function render(t) { ctx.setTransform(1,0,0,1,0,0); ctx.globalAlpha=1; ctx.textBaseline='alphabetic'; let sc = SC[SC.length-1]; for (const s of SC) if (t >= s.a && t < s.b) { sc = s; break; } sc.draw(t); if (sc.mood !== 'card') LN.forEach(([a,b,who,txt]) => subtitle(t,a,b,who,txt,'top')); const f = Math.max(1 - seg(t, sc.a, sc.a+0.5), seg(t, sc.b-0.4, sc.b)); if (f>0){ ctx.fillStyle=`rgba(8,6,18,${f})`; ctx.fillRect(0,0,W,H);} }
function info() { return JSON.stringify({ total: TOTAL, SC: SC.map(s => ({ n: s.name, m: s.mood, a: s.a, b: s.b })), FX, LN }); }
