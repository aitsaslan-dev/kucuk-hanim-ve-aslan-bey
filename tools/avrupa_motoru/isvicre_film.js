// Küçük Hanım Avrupa’da — Bölüm 8: Çekya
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
  drawMasha({ x, y, s: o.s || 1, dir: o.dir || 1, t, look: o.look == null ? 1 : o.look, outfit: 'brown', crown: o.crown == null ? 1 : o.crown, expr: o.expr || 'smug', talk: talkOf(t, KHN), blink: blinkAmt(t, 2), blush: o.blush == null ? 0.25 : o.blush, arms: o.arms || 'down', g: o.g == null ? 0.6 : o.g, tilt: o.tilt || 0, walk: o.walk, sweat: o.sweat, wink: o.wink, sparkle: o.sparkle });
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
// ---------------- İNGİLTERE: konuşmacılar, paletler, malzemeler ----------------
const QU = 'KUYRUKÇU', MH = 'MUHAFIZ', BF = 'BEKÇİ', ML = 'MERLİN', BM = 'BARMEN', RV = 'KUZGUN', SFR = 'ŞOFÖR';
Object.assign(SPK, { 'KUYRUKÇU': '#b0c8ff', 'MUHAFIZ': '#ff9a9a', 'BEKÇİ': '#ffc080', 'MERLİN': '#c8a0ff', 'BARMEN': '#a0e0b0', 'KUZGUN': '#c0c0e0', 'ŞOFÖR': '#ff9a9a' });
const PQU = { robe: '#3a3a4a', edge: '#222', hair: '#4a3a2a', skin: '#f0c4a0', leaf: '#4a3a2a' };
const PMH = { robe: '#c8283a', edge: '#e8c040', hair: '#222', skin: '#f0c4a0', leaf: '#222' };
const PBF = { robe: '#8a1a2a', edge: '#e8c040', hair: '#e8e8e8', skin: '#f0c4a0', leaf: '#e8e8e8' };
const PML = { robe: '#5a4ac8', edge: '#3a2a8a', hair: '#f0f0f8', skin: '#f0c4a0', leaf: '#f0f0f8' };
const PBM = { robe: '#fffaf0', edge: '#8a5a30', hair: '#6a3a1a', skin: '#f0c4a0', leaf: '#6a3a1a' };
const HT = 402;
function bowler(x, y, s) { ctx.fillStyle = '#1a1a22'; ctx.beginPath(); ctx.ellipse(x, y - HT * s, 58 * s, 11 * s, 0, 0, 7); ctx.fill(); ctx.beginPath(); ctx.arc(x, y - HT * s, 40 * s, Math.PI, 0); ctx.fill(); ctx.fillStyle = '#c64a4a'; ctx.fillRect(x - 40 * s, y - (HT + 6) * s, 80 * s, 7 * s); }
function busby(x, y, s) { ctx.fillStyle = '#1a1a1a'; ctx.beginPath(); ctx.roundRect(x - 48 * s, y - 548 * s, 96 * s, 150 * s, 26 * s); ctx.fill(); ctx.fillStyle = '#2e2e2e'; for (let i = 0; i < 6; i++) ell(x - 36 * s + i * 14 * s, y - 520 * s + (i % 2) * 20 * s, 12 * s, 16 * s, '#2e2e2e'); ctx.fillStyle = '#e8e8e8'; ctx.fillRect(x + 30 * s, y - 566 * s, 8 * s, 30 * s); line([[x - 40 * s, y - 400 * s], [x - 20 * s, y - 330 * s], [x + 20 * s, y - 330 * s], [x + 40 * s, y - 400 * s]], 4 * s, '#c8a040'); }
function tudor(x, y, s) { ctx.fillStyle = '#1a1a22'; ctx.beginPath(); ctx.ellipse(x, y - (HT + 6) * s, 62 * s, 16 * s, 0, 0, 7); ctx.fill(); ctx.beginPath(); ctx.roundRect(x - 40 * s, y - (HT + 40) * s, 80 * s, 38 * s, 10 * s); ctx.fill(); ctx.fillStyle = '#c8283a'; ctx.fillRect(x - 40 * s, y - (HT + 12) * s, 80 * s, 8 * s); }
function wizHat(x, y, s) { ctx.fillStyle = '#4a2a9a'; poly([[x - 60 * s, y - HT * s], [x + 60 * s, y - HT * s], [x + 14 * s, y - 600 * s]], '#4a2a9a'); ctx.beginPath(); ctx.ellipse(x, y - HT * s, 84 * s, 13 * s, 0, 0, 7); ctx.fillStyle = '#3a2080'; ctx.fill(); [[0, -470], [-16, -530], [18, -440]].forEach(([dx, dy], i) => { ctx.font = `bold ${22 * s}px ${FONT}`; ctx.fillStyle = '#ffd24a'; ctx.textAlign = 'center'; ctx.fillText('★', x + dx * s, y + dy * s); }); }
function umb(x, y, s, col) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); line([[0, 0], [0, 150]], 6, '#3a2a1a'); ctx.fillStyle = col || '#2a3a8a'; ctx.beginPath(); ctx.arc(0, 0, 150, Math.PI, 0); ctx.fill(); for (let i = -2; i <= 2; i++) ell(i * 60, 0, 30, 14, col || '#2a3a8a'); ell(0, -154, 6, 10, '#222'); ctx.restore(); }
function rainFx(t, k) { if (k <= 0) return; for (let i = 0; i < 110; i++) { const x = ((rnd(i) * 1500 + t * 150) % 1500) - 110; const y = ((rnd(i + 50) * 800 + t * (780 + 300 * rnd(i + 9))) % 800) - 40; line([[x, y], [x - 12, y + 30]], 2, `rgba(190,210,240,${0.6 * k})`); } }
function bus(x, y, s) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.fillStyle = '#d8202a'; ctx.beginPath(); ctx.roundRect(-150, -180, 300, 160, 14); ctx.fill(); ctx.fillStyle = '#b0161e'; ctx.fillRect(-150, -100, 300, 8); for (let i = 0; i < 5; i++) { ctx.fillStyle = '#bfe6f8'; ctx.fillRect(-136 + i * 56, -164, 44, 40); ctx.fillRect(-136 + i * 56, -88, 44, 38); } ctx.fillStyle = '#fff'; ctx.fillRect(-150, -30, 300, 10); [-90, 90].forEach(wx => { ell(wx, -14, 26, 26, '#222'); ell(wx, -14, 11, 11, '#aaa'); }); ctx.restore(); }
function pigeon(x, y, s, t, fly) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); const w = fly ? Math.sin(t * 24) * 22 : 0; ell(0, 0, 26, 17, '#8a8a9a'); ell(24, -12, 11, 11, '#7a7a8a'); poly([[34, -13], [46, -9], [34, -7]], '#e8a040'); ell(27, -14, 2.5, 2.5, '#222'); poly([[-6, -4], [-30, -16 - w], [-20, 4]], '#6a6a7a'); poly([[-26, 0], [-44, 6], [-30, 10]], '#5a5a6a'); ell(10, 4, 8, 7, '#a0a0b4'); ctx.restore(); }
function raven(x, y, s, dir, t, o) { o = o || {}; ctx.save(); ctx.translate(x, y); ctx.scale(s * dir, s); const w = o.fly ? Math.sin(t * 22) * 30 : 0; ell(0, 0, 40, 24, '#16161e'); ell(34, -22, 17, 16, '#16161e'); poly([[46, -26], [78, -18 - (o.talk || 0) * 6], [48, -16]], '#3a3a44'); if (o.talk) poly([[46, -16], [74, -10 + o.talk * 8], [48, -12]], '#2a2a34'); ell(40, -26, 4, 4, '#fff'); ell(41, -26, 2, 2, '#000'); poly([[-10, -6], [-46, -34 - w], [-60, -10 - w * 0.5], [-20, 8]], '#101018'); poly([[-30, 6], [-70, 20], [-34, 20]], '#101018'); if (!o.fly) { line([[0, 20], [0, 36]], 4, '#444'); } if (o.crown) { crownProp(52, 20, 0.5); } ctx.restore(); }
function crownProp(x, y, s) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); poly([[-34, 0], [-38, -44], [-20, -24], [0, -52], [20, -24], [38, -44], [34, 0]], '#ffd24a', '#c08a10', 3); [[-38, -46], [0, -54], [38, -46]].forEach(([a, b]) => ell(a, b, 6, 6, '#e24e4e')); ctx.fillStyle = '#e24e4e'; ctx.fillRect(-22, -14, 44, 8); ctx.restore(); }
function frog(x, y, s, t, hop) { ctx.save(); ctx.translate(x, y - hop); ctx.scale(s, s); ell(0, -30, 54, 36, '#5aa84a'); ell(0, -22, 36, 22, '#a8d888'); ell(-30, -60, 16, 16, '#fff'); ell(30, -60, 16, 16, '#fff'); ell(-28, -60, 7, 7, '#111'); ell(32, -60, 7, 7, '#111'); ell(-32, -76, 13, 13, '#8a5a30'); ell(32, -76, 13, 13, '#8a5a30'); ell(0, -36, 7, 5, '#3a6a30'); ctx.strokeStyle = '#2a4a20'; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(0, -30, 24, 0.2, Math.PI - 0.2); ctx.stroke(); ell(-48, -4, 22, 8, '#4a9a3a'); ell(48, -4, 22, 8, '#4a9a3a'); ctx.restore(); }
function bigBen(x, base, k) { ctx.fillStyle = mix('#d9c08a', '#a89a78', k); ctx.fillRect(x - 54, base - 400, 108, 400); ctx.fillStyle = mix('#c8ae78', '#988a6a', k); ctx.fillRect(x + 30, base - 400, 24, 400); ctx.fillStyle = mix('#cfb67e', '#9a8c6c', k); ctx.fillRect(x - 64, base - 440, 128, 50); poly([[x - 64, base - 440], [x, base - 560], [x + 64, base - 440]], mix('#7a8a6a', '#5a6a58', k)); line([[x, base - 560], [x, base - 600]], 5, '#c8a040'); ell(x, base - 335, 40, 40, '#fffaf0'); ctx.strokeStyle = '#222'; ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(x, base - 335, 40, 0, 7); ctx.stroke(); line([[x, base - 335], [x, base - 362]], 4, '#222'); line([[x, base - 335], [x + 20, base - 320]], 4, '#222'); for (let i = 0; i < 4; i++) { ctx.fillStyle = mix('#8a7a58', '#6a5e48', k); ctx.fillRect(x - 40 + i * 28, base - 270, 14, 60); ctx.fillRect(x - 40 + i * 28, base - 170, 14, 60); } }
function phoneBox(x, base) { ctx.fillStyle = '#d8202a'; ctx.fillRect(x - 36, base - 150, 72, 150); ctx.fillStyle = '#bfe6f8'; for (let i = 0; i < 2; i++) for (let j = 0; j < 3; j++) ctx.fillRect(x - 28 + i * 30, base - 140 + j * 36, 26, 30); ctx.fillStyle = '#b0161e'; ctx.fillRect(x - 40, base - 158, 80, 12); }
function bgLondon(t, k) {
  const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, mix('#9fd6f2', '#5a6a82', k)); g.addColorStop(0.6, mix('#ffe9c4', '#a0a8b8', k)); g.addColorStop(1, mix('#f1d09a', '#8a8f9a', k)); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  if (k < 0.7) ell(1150, 110, 48, 48, `rgba(255,243,176,${1 - k})`);
  [[200, 90, 100], [640, 60, 120], [980, 130, 90]].forEach(([x, y, r], i) => ell(x + Math.sin(t * 0.2 + i) * 12, y, r, r * 0.4, mix('#ffffff', '#6a7488', k)));
  const ex = 230, ey = 330; ctx.strokeStyle = mix('#eef4fa', '#8a94a8', k); ctx.lineWidth = 6; ctx.beginPath(); ctx.arc(ex, ey, 150, 0, 7); ctx.stroke(); for (let i = 0; i < 16; i++) { const a = i / 16 * 6.283 + t * 0.06; line([[ex, ey], [ex + Math.cos(a) * 150, ey + Math.sin(a) * 150]], 2, ctx.strokeStyle); ell(ex + Math.cos(a) * 150, ey + Math.sin(a) * 150, 9, 9, mix('#ffffff', '#aab4c4', k)); }
  line([[ex, ey], [ex - 70, 600]], 9, mix('#dde4ec', '#8a94a4', k)); line([[ex, ey], [ex + 70, 600]], 9, mix('#dde4ec', '#8a94a4', k));
  ctx.fillStyle = mix('#d9c08a', '#a89a78', k); ctx.fillRect(430, 440, 560, 160); for (let i = 0; i < 10; i++) for (let r = 0; r < 2; r++) { ctx.fillStyle = mix('#7a9ab8', '#5a6a80', k); ctx.fillRect(448 + i * 54, 460 + r * 56, 22, 34); } for (let i = 0; i < 6; i++) poly([[440 + i * 100, 440], [470 + i * 100, 396], [500 + i * 100, 440]], mix('#c8ae78', '#8f8264', k));
  bigBen(760, 600, k);
  ctx.fillStyle = mix('#b8b8c0', '#8a8a96', k); ctx.fillRect(0, 600, W, 120); ctx.fillStyle = mix('#a0a0aa', '#74747e', k); for (let x = 0; x < W; x += 100) ctx.fillRect(x, 600, 3, 120); ctx.fillStyle = '#e8d040'; ctx.fillRect(0, 598, W, 5);
  phoneBox(1200, 600);
}
function tinyQueue(t, xs) { const cols = ['#4a5a8a', '#6a4a4a', '#4a6a5a', '#7a6a4a', '#5a4a7a']; xs.forEach((x, i) => { ctx.save(); ctx.translate(x, 652); ctx.scale(0.62, 0.62); people(t, [[0, 0, cols[i % 5]]]); ell(0, -170, 30, 8, '#1a1a22'); ctx.fillStyle = '#1a1a22'; ctx.beginPath(); ctx.arc(0, -170, 19, Math.PI, 0); ctx.fill(); ctx.restore(); }); }
function bgPalace(t) {
  const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#9fd6f2'); g.addColorStop(0.7, '#ffe9c4'); g.addColorStop(1, '#e8d8b8'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  ell(1120, 100, 46, 46, '#fff3b0'); ell(300, 90, 90, 32, 'rgba(255,255,255,0.85)');
  ctx.fillStyle = '#efe3c6'; ctx.fillRect(140, 200, 1000, 360); ctx.fillStyle = '#d9c9a4'; ctx.fillRect(140, 200, 1000, 20); for (let i = 0; i < 12; i++) { ctx.fillStyle = '#f8f0dc'; ctx.fillRect(170 + i * 82, 240, 20, 300); ctx.fillStyle = '#6a8aa8'; ctx.fillRect(196 + i * 82, 280, 40, 70); ctx.fillRect(196 + i * 82, 400, 40, 70); }
  poly([[140, 200], [640, 120], [1140, 200]], '#e6d8b4', '#c8b88a', 3); line([[640, 120], [640, 60]], 5, '#555'); ctx.fillStyle = '#2a3a8a'; ctx.fillRect(640, 58, 70, 44); line([[640, 80], [710, 80]], 8, '#fff'); line([[675, 58], [675, 102]], 8, '#fff'); line([[640, 80], [710, 80]], 3, '#d8202a'); line([[675, 58], [675, 102]], 3, '#d8202a');
  ctx.fillStyle = '#c8b8a0'; ctx.fillRect(0, 580, W, 140); ctx.fillStyle = '#b4a48a'; for (let i = 0; i < 60; i++) ell(rnd(i) * W, 595 + rnd(i + 8) * 120, 14, 3, 'rgba(120,100,70,0.35)');
  for (let x = 0; x < W; x += 36) { line([[x, 580], [x, 520]], 5, '#222'); poly([[x - 6, 520], [x, 504], [x + 6, 520]], '#c8a040'); } line([[0, 540], [W, 540]], 5, '#222'); line([[0, 580], [W, 580]], 5, '#222');
  ctx.fillStyle = '#c8283a'; ctx.fillRect(40, 440, 140, 150); ctx.fillStyle = '#fff'; ctx.fillRect(40, 440, 140, 14); ctx.fillStyle = '#1a1a22'; ctx.fillRect(70, 470, 80, 120); ctx.fillStyle = '#c8283a'; ctx.fillRect(28, 428, 164, 14);
}
function bgTower(t) {
  const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#8aa8c8'); g.addColorStop(0.7, '#d8d8e0'); g.addColorStop(1, '#bcc4b0'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  [[240, 100, 110], [800, 70, 130], [1120, 130, 90]].forEach(([x, y, r], i) => ell(x + Math.sin(t * 0.2 + i) * 10, y, r, r * 0.4, 'rgba(255,255,255,0.7)'));
  ctx.fillStyle = '#cfc8b4'; ctx.fillRect(430, 170, 420, 400); ctx.fillStyle = '#bab29c'; ctx.fillRect(430, 170, 420, 14); [[430], [790]].forEach(([x]) => { ctx.fillStyle = '#d8d0ba'; ctx.fillRect(x - 10, 130, 70, 440); for (let i = 0; i < 4; i++) ctx.fillRect(x - 10 + i * 20, 112, 14, 22); poly([[x - 14, 130], [x + 25, 90], [x + 64, 130]], '#8a8a98'); }); for (let r = 0; r < 3; r++) for (let c = 0; c < 4; c++) { ctx.fillStyle = '#5a6a7a'; ctx.beginPath(); ctx.roundRect(490 + c * 90, 230 + r * 100, 30, 56, [15, 15, 0, 0]); ctx.fill(); }
  ctx.fillStyle = '#a8a08a'; ctx.fillRect(0, 440, W, 160); for (let i = 0; i < 22; i++) { ctx.fillStyle = '#a8a08a'; ctx.fillRect(i * 60, 420, 36, 26); } ctx.fillStyle = '#948c78'; for (let i = 0; i < 12; i++) ctx.fillRect(i * 110, 470, 3, 130);
  ctx.fillStyle = '#7ab05a'; ctx.fillRect(0, 590, W, 130); ctx.fillStyle = '#6a9a4a'; for (let i = 0; i < 40; i++) ell(rnd(i + 3) * W, 600 + rnd(i + 9) * 110, 30, 4, 'rgba(60,110,40,0.5)');
}
function pedestal(x, hasCrown) { ctx.fillStyle = '#6a5a4a'; ctx.fillRect(x - 46, GY - 110, 92, 110); ctx.fillStyle = 'rgba(190,230,250,0.55)'; ctx.fillRect(x - 40, GY - 190, 80, 80); ctx.strokeStyle = '#fff'; ctx.lineWidth = 3; ctx.strokeRect(x - 40, GY - 190, 80, 80); if (hasCrown) crownProp(x, GY - 118, 0.9); }
function stoneAt(x, base, w, h, ang, col) { ctx.save(); ctx.translate(x, base); ctx.rotate(ang || 0); ctx.fillStyle = col || '#8a8a94'; ctx.beginPath(); ctx.moveTo(-w / 2, 0); ctx.lineTo(-w / 2 + 6, -h + 18); ctx.lineTo(-w / 4, -h); ctx.lineTo(w / 3, -h + 6); ctx.lineTo(w / 2, -h + 30); ctx.lineTo(w / 2, 0); ctx.closePath(); ctx.fill(); ctx.fillStyle = 'rgba(0,0,0,0.18)'; ctx.fillRect(w / 5, -h + 24, w / 3, h - 24); ctx.fillStyle = 'rgba(120,150,90,0.5)'; ctx.fillRect(-w / 2, -14, w, 14); ctx.restore(); }
function bgStone(t, k) {
  const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, mix('#4a3a7a', '#2a2050', k)); g.addColorStop(0.55, mix('#e8906a', '#8a5a8a', k)); g.addColorStop(1, '#ffc890'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  for (let i = 0; i < 40; i++) ell(rnd(i) * W, rnd(i + 9) * 240, 1.6, 1.6, `rgba(255,255,235,${0.35 + 0.4 * Math.sin(t * 2 + i)})`);
  ell(180, 150, 44, 44, '#fff6c8');
  ctx.fillStyle = '#5a8a4a'; ctx.beginPath(); ctx.moveTo(0, 520); ctx.quadraticCurveTo(300, 440, 640, 500); ctx.quadraticCurveTo(980, 440, 1280, 510); ctx.lineTo(1280, 720); ctx.lineTo(0, 720); ctx.fill(); ctx.fillStyle = '#4a7a3a'; for (let i = 0; i < 50; i++) ell(rnd(i + 4) * W, 560 + rnd(i + 8) * 150, 36, 4, 'rgba(40,90,30,0.5)');
  stoneAt(150, 600, 80, 240, 0); stoneAt(300, 590, 70, 200, 0.04);
}
function bgPub(t) {
  ctx.fillStyle = '#4a2028'; ctx.fillRect(0, 0, W, H); ctx.fillStyle = '#3a1820'; for (let x = 0; x < W; x += 80) ctx.fillRect(x, 0, 6, 460);
  ctx.fillStyle = '#6a4228'; ctx.fillRect(0, 440, W, 170); ctx.fillStyle = '#563620'; for (let x = 0; x < W; x += 90) ctx.fillRect(x, 440, 3, 170);
  ctx.fillStyle = '#8a5a34'; ctx.fillRect(0, 596, W, 124); ctx.fillStyle = '#6e4626'; for (let x = 0; x < W; x += 120) ctx.fillRect(x, 596, 4, 124);
  // pencere + yağmur
  ctx.fillStyle = '#2a3a5a'; ctx.fillRect(560, 90, 190, 200); for (let i = 0; i < 14; i++) line([[580 + i * 12, 100 + ((t * 120 + i * 40) % 180)], [576 + i * 12, 120 + ((t * 120 + i * 40) % 180)]], 2, 'rgba(190,210,240,0.7)'); ctx.strokeStyle = '#2a1a10'; ctx.lineWidth = 10; ctx.strokeRect(560, 90, 190, 200); line([[655, 90], [655, 290]], 8, '#2a1a10');
  // bayrak
  ctx.fillStyle = '#2a3a8a'; ctx.fillRect(820, 120, 150, 90); line([[820, 120], [970, 210]], 14, '#fff'); line([[970, 120], [820, 210]], 14, '#fff'); line([[820, 120], [970, 210]], 6, '#d8202a'); line([[970, 120], [820, 210]], 6, '#d8202a'); line([[895, 120], [895, 210]], 26, '#fff'); line([[820, 165], [970, 165]], 26, '#fff'); line([[895, 120], [895, 210]], 14, '#d8202a'); line([[820, 165], [970, 165]], 14, '#d8202a');
  // dart tahtası
  const dx = 300, dy = 270; ell(dx, dy, 70, 70, '#1a1a22'); ell(dx, dy, 60, 60, '#e8d8a0'); ell(dx, dy, 44, 44, '#c8283a'); ell(dx, dy, 30, 30, '#2a8a4a'); ell(dx, dy, 14, 14, '#c8283a'); ell(dx, dy, 6, 6, '#2a8a4a');
  // lambalar
  [140, 420, 1000, 1180].forEach((x, i) => { line([[x, 0], [x, 70]], 3, '#222'); poly([[x - 30, 110], [x + 30, 110], [x + 14, 70], [x - 14, 70]], '#2a6a3a'); ell(x, 120, 50, 36, `rgba(255,214,120,${0.18 + 0.05 * Math.sin(t * 4 + i)})`); });
}
function barCounter() { ctx.fillStyle = '#6a3a1a'; ctx.fillRect(900, 520, 380, 200); ctx.fillStyle = '#8a5a2a'; ctx.fillRect(890, 506, 400, 22); ctx.fillStyle = '#4a2a10'; for (let i = 0; i < 6; i++) ctx.fillRect(910 + i * 62, 540, 3, 180); [960, 1030, 1100].forEach(x => { line([[x, 506], [x, 470]], 10, '#c8c8d0'); ell(x, 466, 10, 6, '#c8a040'); }); mug(1180, 506, 1); mug(1230, 506, 1); }
function mug(x, y, s) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.fillStyle = '#e8b030'; ctx.fillRect(-16, -44, 32, 44); ctx.fillStyle = '#fffaf0'; ctx.fillRect(-16, -50, 32, 12); line([[16, -36], [28, -36], [28, -12], [16, -12]], 5, '#e8b030'); ctx.restore(); }
function dart(x, y, ang) { ctx.save(); ctx.translate(x, y); ctx.rotate(ang); line([[0, 0], [-40, 0]], 4, '#c8c8d0'); poly([[-40, 0], [-52, -8], [-52, 8]], '#d8202a'); ctx.restore(); }

// ===================== GÜN 6: ALMANYA =====================
const ALM = 'ALMAN', DNC = 'DÖNERCİ', RH = 'REHBER', LD = 'LUDWIG', HRK = 'HERKES', SA = 'SAATÇİ', KK = 'KUKU', CD = 'CADI', PO = 'POLİS';
Object.assign(SPK, { 'ALMAN': '#b0c8ff', 'DÖNERCİ': '#ffb070', 'REHBER': '#9ae0a0', 'LUDWIG': '#c8b8ff', 'HERKES': '#ffe48a', 'SAATÇİ': '#e0b080', 'KUKU': '#ffd24a', 'CADI': '#b0e090', 'POLİS': '#9fe0b0', 'GARSON': '#ffb0b0' });
const PALM = { robe: '#5a6a7a', edge: '#3a4a5a', hair: '#d8b868', skin: '#f4cfb0', leaf: '#d8b868' };
const PDNC = { robe: '#fffaf0', edge: '#c8283a', hair: '#1a1a1a', skin: '#e8b890', leaf: '#1a1a1a' };
const PRH = { robe: '#3a6a4a', edge: '#1a4a2a', hair: '#6a5a4a', skin: '#f0c4a0', leaf: '#6a5a4a' };
const PLD = { robe: '#3a5ac8', edge: '#e8c040', hair: '#2a1a1a', skin: '#f0c4a0', leaf: '#e8c040' };
const PDIR = { robe: '#2a6aa8', edge: '#fffaf0', hair: '#d8a850', skin: '#f6cfa8', leaf: '#d8a850' };
const PSA = { robe: '#8a5a30', edge: '#5a3a1a', hair: '#cfcfcf', skin: '#f0c4a0', leaf: '#cfcfcf' };
const PCD = { robe: '#4a2a5a', edge: '#2a1a3a', hair: '#7a8a7a', skin: '#a8d098', leaf: '#4a2a5a' };
const PPO = { robe: '#3a6a4a', edge: '#e8e8e8', hair: '#8a6a3a', skin: '#f0c4a0', leaf: '#8a6a3a' };
const HTT = 402;
function tyrol(x, y, s) { ctx.fillStyle = '#3a6a4a'; ctx.beginPath(); ctx.ellipse(x, y - HTT * s, 56 * s, 12 * s, 0, 0, 7); ctx.fill(); poly([[x - 36 * s, y - HTT * s], [x + 36 * s, y - HTT * s], [x + 26 * s, y - (HTT + 56) * s], [x - 26 * s, y - (HTT + 56) * s]], '#3a6a4a'); ctx.fillStyle = '#8a5a30'; ctx.fillRect(x - 36 * s, y - (HTT + 10) * s, 72 * s, 9 * s); line([[x + 24 * s, y - (HTT + 20) * s], [x + 54 * s, y - (HTT + 80) * s]], 5 * s, '#e8e0c0'); }
function peakCap(x, y, s) { ctx.fillStyle = '#2a5a3a'; ctx.beginPath(); ctx.ellipse(x, y - (HTT - 6) * s, 60 * s, 14 * s, 0, 0, 7); ctx.fill(); ctx.beginPath(); ctx.roundRect(x - 44 * s, y - (HTT + 36) * s, 88 * s, 40 * s, 12 * s); ctx.fill(); ctx.fillStyle = '#e8c040'; ctx.fillRect(x - 10 * s, y - (HTT + 22) * s, 20 * s, 12 * s); }
function witchHat(x, y, s) { poly([[x - 56 * s, y - HTT * s], [x + 56 * s, y - HTT * s], [x + 16 * s, y - (HTT + 150) * s]], '#1a1a22'); ctx.fillStyle = '#1a1a22'; ctx.beginPath(); ctx.ellipse(x, y - HTT * s, 86 * s, 13 * s, 0, 0, 7); ctx.fill(); ctx.fillStyle = '#8a3ac8'; ctx.fillRect(x - 50 * s, y - (HTT + 14) * s, 100 * s, 10 * s); }
function capSmall(x, y, s) { ctx.fillStyle = '#6a3a1a'; ctx.beginPath(); ctx.ellipse(x, y - (HTT + 4) * s, 42 * s, 22 * s, 0, Math.PI, 0); ctx.fill(); ctx.fillRect(x - 44 * s, y - (HTT + 6) * s, 88 * s, 8 * s); }
function dirndlBow(x, y, s) { poly([[x, y], [x - 30 * s, y - 16 * s], [x - 30 * s, y + 16 * s]], '#ff6aa8', '#c83a78', 2); poly([[x, y], [x + 30 * s, y - 16 * s], [x + 30 * s, y + 16 * s]], '#ff6aa8', '#c83a78', 2); ell(x, y, 7 * s, 7 * s, '#c83a78'); }

// ---- Berlin
function bgBerlin(t) {
  const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#9fc6e8'); g.addColorStop(0.65, '#e8eef2'); g.addColorStop(1, '#cfd8dc'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  ell(1150, 100, 44, 44, '#fff6c8'); [[240, 90, 100], [760, 60, 120]].forEach(([x, y, r], i) => ell(x + Math.sin(t * 0.2 + i) * 12, y, r, r * 0.4, 'rgba(255,255,255,0.85)'));
  const gx = 640;
  // kapı
  ctx.fillStyle = '#d8cfb8'; ctx.fillRect(gx - 300, 232, 600, 48); ctx.fillStyle = '#cabfa4'; ctx.fillRect(gx - 300, 232, 600, 8);
  ctx.fillStyle = '#e2d9c0'; ctx.fillRect(gx - 270, 196, 540, 36);
  for (let i = 0; i < 6; i++) { const x = gx - 250 + i * 100; ctx.fillStyle = '#e8dfc6'; ctx.fillRect(x - 24, 280, 48, 320); ctx.fillStyle = '#d0c6aa'; ctx.fillRect(x + 8, 280, 16, 320); ctx.fillStyle = '#cfc4a8'; ctx.fillRect(x - 32, 270, 64, 14); ctx.fillRect(x - 32, 590, 64, 12); }
  // quadriga
  poly([[gx - 50, 196], [gx + 50, 196], [gx + 38, 168], [gx - 38, 168]], '#5a9a7a'); ell(gx, 150, 14, 24, '#5a9a7a'); ell(gx, 120, 11, 11, '#d8c898');
  [[-70], [-30], [30], [70]].forEach(([dx], i) => { ell(gx + dx, 160, 14, 28, '#6aaa8a'); ell(gx + dx + (dx < 0 ? -8 : 8), 132, 11, 11, '#6aaa8a'); });
  ctx.fillStyle = '#b8bcc0'; ctx.fillRect(0, 600, W, 120); ctx.fillStyle = '#a4a8ac'; for (let x = 0; x < W; x += 80) ctx.fillRect(x, 600, 3, 120);
  // yol + zebra
  ctx.fillStyle = '#4a4a52'; ctx.fillRect(600, 600, 200, 120); for (let i = 0; i < 6; i++) { ctx.fillStyle = '#f2f2f2'; ctx.fillRect(612 + i * 30, 606, 16, 108); }
  ctx.fillStyle = '#9a9aa0'; ctx.fillRect(596, 598, 6, 122); ctx.fillRect(798, 598, 6, 122);
  // döner büfesi
  poly([[1010, 470], [1280, 470], [1280, 430], [1040, 430]], '#c8283a'); ctx.fillStyle = '#8a5a34'; ctx.fillRect(1030, 470, 250, 130); ctx.fillStyle = '#a8764a'; ctx.fillRect(1020, 548, 260, 14);
  ell(1100, 520, 26, 40, '#9a5a2a'); ell(1100, 500, 22, 12, '#b8743a'); line([[1100, 460], [1100, 560]], 4, '#555');
  ctx.fillStyle = '#fffaf0'; ctx.font = `bold 26px ${FONT}`; ctx.textAlign = 'center'; ctx.fillText('DÖNER', 1205, 462);
}
function ampel(x, green, t) {
  line([[x, 600], [x, 330]], 8, '#3a3a44'); ctx.fillStyle = '#1a1a22'; ctx.beginPath(); ctx.roundRect(x - 22, 240, 44, 100, 8); ctx.fill();
  ell(x, 268, 15, 15, green ? '#2a3a2a' : '#ff3a2a'); ell(x, 312, 15, 15, green ? '#3aff6a' : '#2a3a2a');
  if (!green) { ell(x, 264, 4, 4, '#400'); line([[x, 268], [x, 278]], 3, '#400'); } else { ell(x, 308, 4, 4, '#040'); line([[x - 6, 316], [x + 6, 316]], 3, '#040'); }
  if (!green) ell(x, 268, 34, 34, `rgba(255,60,40,${0.18 + 0.06 * Math.sin(t * 5)})`); else ell(x, 312, 34, 34, 'rgba(60,255,110,0.25)');
}
function waitCrowd(t, xs, bow) { const cols = ['#4a5a8a', '#6a4a4a', '#4a6a5a', '#7a6a4a', '#5a4a7a']; xs.forEach((x, i) => { ctx.save(); ctx.translate(x, 656); ctx.scale(0.62, 0.62); people(t, [[0, 0, cols[i % 5], bow * 0.32 * Math.sin(Math.min(1, bow) * 3.14)]]); ctx.restore(); }); }

// ---- Neuschwanstein
function spire(x, base, w, h, roof) { ctx.fillStyle = '#f4f0e6'; ctx.fillRect(x - w / 2, base - h, w, h); ctx.fillStyle = '#e0dac8'; ctx.fillRect(x + w / 2 - 12, base - h, 12, h); poly([[x - w / 2 - 6, base - h], [x + w / 2 + 6, base - h], [x, base - h - w * 1.1]], roof); for (let i = 0; i < 3; i++) { ctx.fillStyle = '#5a6a8a'; ctx.fillRect(x - 6, base - h + 24 + i * 46, 12, 22); } }
function bgCastle(t, k) {
  const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, mix('#8fc6ee', '#d8607a', k)); g.addColorStop(0.6, mix('#ffe9c4', '#ffb070', k)); g.addColorStop(1, '#e8d8a8'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  ell(160, 120, 44, 44, mix('#fff3b0', '#fff0c8', k));
  poly([[0, 440], [200, 300], [460, 420], [700, 280], [980, 400], [1280, 300], [1280, 720], [0, 720]], mix('#7a8aa0', '#6a5a7a', k));
  poly([[380, 460], [560, 330], [900, 330], [1060, 460]], mix('#8a8a7a', '#7a6a6a', k));
  [[520, 400, 70, 190], [640, 400, 96, 270], [770, 400, 62, 170], [880, 400, 54, 130], [600, 400, 40, 230]].forEach(([x, b, w, h]) => spire(x, b, w, h, '#4a6a9a'));
  ctx.fillStyle = '#f4f0e6'; ctx.fillRect(500, 340, 420, 66);
  ctx.fillStyle = mix('#5a9a4a', '#4a6a4a', k); ctx.fillRect(0, 590, W, 130); ctx.fillStyle = '#c8b894'; ctx.fillRect(0, 640, W, 80);
  [[60, 480], [1220, 470]].forEach(([x, b]) => { for (let i = 0; i < 3; i++) poly([[x - 70 + i * 6, b + 130 - i * 50], [x + 70 - i * 6, b + 130 - i * 50], [x, b - 40 - i * 50]], '#2a5a3a'); line([[x, b + 130], [x, 600]], 14, '#4a3020'); });
}
function tourGate(x, t) { ctx.fillStyle = '#6a4a2a'; ctx.beginPath(); ctx.roundRect(x - 80, 430, 160, 210, [80, 80, 0, 0]); ctx.fill(); ctx.fillStyle = '#3a2412'; ctx.beginPath(); ctx.roundRect(x - 64, 446, 128, 194, [64, 64, 0, 0]); ctx.fill(); line([[x, 446], [x, 640]], 4, '#6a4a2a'); sign(x, 400, 'TUR 10:00', 190); }

// ---- Oktoberfest
function tubaProp(x, y, t, blow, spr) { ctx.save(); ctx.translate(x, y); ctx.strokeStyle = '#d9a82e'; ctx.lineWidth = 16; ctx.beginPath(); ctx.arc(0, 0, 46, 0, 7); ctx.stroke(); line([[0, -46], [0, -100]], 14, '#d9a82e'); ell(0, -108, 34, 20, '#e8c040'); ell(0, -108, 24, 12, '#6a4a10'); if (blow > 0) { for (let i = 0; i < 3; i++) { const k = ((t * 1.3 + i / 3) % 1); ctx.globalAlpha = (1 - k) * 0.8; ctx.fillStyle = spr ? '#d9a0ff' : '#ffe48a'; ctx.font = `bold 34px ${FONT}`; ctx.textAlign = 'center'; ctx.fillText(spr ? '❀' : '♪', -30 + i * 34, -140 - k * 80); } ctx.globalAlpha = 1; } ctx.restore(); }
function bgBier(t, rows) {
  ctx.fillStyle = '#9a6a3a'; ctx.fillRect(0, 0, W, H); ctx.fillStyle = '#7a4a24'; for (let x = 0; x < W; x += 90) ctx.fillRect(x, 120, 6, 480);
  // tavan: mavi-beyaz baklava
  for (let i = -1; i < 16; i++) { const x = i * 90 + 45; poly([[x, 0], [x + 45, 40], [x, 80], [x - 45, 40]], i % 2 ? '#fffaf0' : '#4a8ad8'); }
  for (let i = 0; i < 20; i++) { const x = i * 68; poly([[x, 90], [x + 34, 90], [x + 17, 130]], i % 2 ? '#fffaf0' : '#4a8ad8'); } line([[0, 90], [W, 90]], 3, '#222');
  // sahne
  ctx.fillStyle = '#5a3a1a'; ctx.fillRect(0, 470, 240, 130); ctx.fillStyle = '#7a5a2a'; ctx.fillRect(0, 462, 250, 14); ell(120, 440, 18, 22, '#d8b088'); ell(120, 424, 28, 10, '#3a6a4a'); ctx.fillStyle = '#6a8a4a'; ctx.fillRect(98, 460, 44, 16);
  // masa + kalabalık
  for (let i = 0; i < 12; i++) { const x = 300 + i * 82, bob = Math.sin(t * 3 + i) * 4; ell(x, 520 + bob, 15, 17, '#e8c49a'); ctx.fillStyle = ['#c64a4a', '#3a78c8', '#5aa05a', '#d9a02e', '#9a5ac8', '#e87aa8'][i % 6]; ctx.fillRect(x - 17, 536 + bob, 34, 36); if (rows > 0) { mug(x + 22, 520 - 40 * rows + bob, 0.8); } }
  ctx.fillStyle = '#c8b090'; ctx.fillRect(0, 570, W, 30); ctx.fillStyle = '#6e4626'; ctx.fillRect(0, 600, W, 120); ctx.fillStyle = '#563620'; for (let x = 0; x < W; x += 110) ctx.fillRect(x, 600, 3, 120);
  ctx.fillStyle = '#8a5a34'; ctx.fillRect(0, 596, W, 8);
}
// ---- Kara Orman
function bgForest(t) {
  const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#2a4a4a'); g.addColorStop(0.6, '#6a8a7a'); g.addColorStop(1, '#4a6a3a'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  for (let l = 0; l < 3; l++) for (let i = 0; i < 12; i++) { const x = i * 120 + l * 40 - 20, b = 430 + l * 70; const c = ['#1e3a2a', '#244a30', '#2a5a38'][l]; for (let r = 0; r < 4; r++) poly([[x - 60 + r * 8, b - r * 56], [x + 60 - r * 8, b - r * 56], [x, b - 90 - r * 56]], c); }
  ctx.fillStyle = 'rgba(220,235,225,0.14)'; for (let i = 0; i < 6; i++) ell((i * 260 + t * 8) % 1500 - 100, 520 + (i % 3) * 30, 260, 40, 'rgba(220,235,225,0.12)');
  ctx.fillStyle = '#5a7a3a'; ctx.fillRect(0, 600, W, 120); ctx.fillStyle = '#7a6a4a'; ctx.fillRect(0, 640, W, 80);
}
function cuckooShop(t, birdOut, saatciOut, gone) {
  ctx.fillStyle = '#8a5a30'; ctx.fillRect(10, 330, 420, 300); poly([[-10, 330], [220, 190], [450, 330]], '#5a3a1a'); ctx.fillStyle = '#6a4220'; for (let i = 0; i < 5; i++) ctx.fillRect(10, 350 + i * 56, 420, 5);
  ctx.fillStyle = '#e8c88a'; ctx.beginPath(); ctx.arc(220, 410, 62, 0, 7); ctx.fill(); ctx.strokeStyle = '#3a2412'; ctx.lineWidth = 6; ctx.stroke(); for (let i = 0; i < 12; i++) { const a = i / 12 * 6.283; line([[220 + Math.cos(a) * 50, 410 + Math.sin(a) * 50], [220 + Math.cos(a) * 58, 410 + Math.sin(a) * 58]], 3, '#3a2412'); } line([[220, 410], [220, 366]], 5, '#3a2412'); line([[220, 410], [250, 410]], 4, '#3a2412');
  ctx.fillStyle = '#2a1608'; ctx.beginPath(); ctx.roundRect(196, 260, 48, 56, [24, 24, 0, 0]); ctx.fill();
  if (saatciOut > 0) { const k = saatciOut; ell(220, 316 - 34 * k, 22, 24, '#f0c4a0'); capSmall(220, 316 - 34 * k + 400 * 0.0, 0.0001); ctx.fillStyle = '#6a3a1a'; ctx.beginPath(); ctx.ellipse(220, 300 - 34 * k, 22, 12, 0, Math.PI, 0); ctx.fill(); ell(212, 312 - 34 * k, 3, 3, '#222'); ell(228, 312 - 34 * k, 3, 3, '#222'); line([[212, 326 - 34 * k], [228, 326 - 34 * k]], 3, '#5a1f1f'); }
  else if (birdOut > 0) { const k = birdOut; ell(220 + 10 * k, 306 - 26 * k, 18, 14, '#ffd24a'); ell(236 + 10 * k, 296 - 26 * k, 10, 10, '#ffd24a'); poly([[246 + 10 * k, 296 - 26 * k], [262 + 10 * k, 300 - 26 * k], [246 + 10 * k, 304 - 26 * k]], '#e8742a'); ell(238 + 10 * k, 293 - 26 * k, 2.5, 2.5, '#222'); }
  ctx.fillStyle = '#5a3a1a'; ctx.fillRect(70, 520, 70, 110); line([[300, 480], [300, 540]], 4, '#3a2412'); ell(300, 560, 16, 22, '#c8a060');
}
function gingerHouse(x, bite) {
  ctx.fillStyle = '#b8743a'; ctx.fillRect(x - 130, 420, 260, 200); poly([[x - 150, 420], [x, 310], [x + 150, 420]], '#e8d8c0', '#fffaf0', 4);
  for (let i = 0; i < 7; i++) ell(x - 120 + i * 40, 424, 18, 12, '#fffaf0'); for (let i = 0; i < 6; i++) ell(x - 110 + i * 44, 480 + (i % 2) * 40, 11, 11, ['#e24e7a', '#5ac85a', '#ffd24a'][i % 3]);
  ctx.fillStyle = '#6a3a1a'; ctx.beginPath(); ctx.roundRect(x - 30, 520, 60, 100, [30, 30, 0, 0]); ctx.fill();
  if (bite > 0) { ctx.fillStyle = '#5a7a6a'; ell(x + 88, 470, 52 * bite, 40 * bite, '#4a6a58'); ell(x + 64, 446, 26 * bite, 22 * bite, '#4a6a58'); ell(x + 108, 500, 30 * bite, 26 * bite, '#4a6a58'); }
}
function cakeProp(x, y, s) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ell(0, 0, 54, 14, '#fffaf0'); ctx.fillStyle = '#4a2a1a'; ctx.fillRect(-40, -38, 80, 36); ell(0, -38, 40, 11, '#fffaf0'); ell(0, -2, 40, 9, '#3a2012'); for (let i = 0; i < 5; i++) ell(-28 + i * 14, -44, 6, 6, '#e0102a'); ctx.restore(); }
// ---- Autobahn
function carProp(x, y, s, col, wr) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); poly([[-150, -20], [-150, -62], [-100, -76], [-40, -84], [20, -112], [90, -112], [124, -80], [152, -66], [152, -20]], col, '#222', 3); poly([[-30, -84], [24, -108], [88, -108], [116, -82]], '#bfe6f8', '#222', 2); [-92, 96].forEach(wx => { ell(wx, -14, 30, 30, '#1a1a1a'); ell(wx, -14, 16, 16, '#c8c8d0'); for (let i = 0; i < 4; i++) { const a = wr + i * 1.57; line([[wx, -14], [wx + Math.cos(a) * 15, -14 + Math.sin(a) * 15]], 3, '#555'); } }); ell(146, -52, 8, 6, '#ffee90'); ctx.restore(); }
function speedSign(x, base) { line([[x, base], [x, base - 190]], 8, '#555'); ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(x, base - 230, 48, 0, 7); ctx.fill(); ctx.strokeStyle = '#222'; ctx.lineWidth = 6; ctx.stroke(); for (let i = -2; i <= 2; i++) line([[x - 34 + i * 12, base - 186 + i * 0], [x + 34 + i * 12, base - 274 + i * 0]], 4, '#777'); ctx.strokeStyle = '#fff'; ctx.lineWidth = 0; sign(x, base - 300, 'SINIR YOK', 170); }
function bgAuto(t, off) {
  const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#7ec4f0'); g.addColorStop(0.6, '#e8f2f8'); g.addColorStop(1, '#bfe0a0'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  ell(1150, 100, 46, 46, '#fff6c8'); [[200, 80, 90], [700, 120, 110]].forEach(([x, y, r], i) => ell(x + Math.sin(t * 0.2 + i) * 10, y, r, r * 0.4, 'rgba(255,255,255,0.85)'));
  for (let i = 0; i < 8; i++) { const x = ((i * 220 - off * 0.12) % 1900 + 1900) % 1900 - 200; ctx.fillStyle = '#6aa04a'; ctx.beginPath(); ctx.ellipse(x, 470, 160, 70, 0, Math.PI, 0); ctx.fill(); }
  for (let i = 0; i < 5; i++) { const x = ((i * 380 - off * 0.35) % 1900 + 1900) % 1900 - 200; line([[x, 540], [x, 440]], 8, '#4a3a2a'); ell(x, 420, 40, 50, '#3a7a3a'); }
  ctx.fillStyle = '#7ab05a'; ctx.fillRect(0, 540, W, 40); ctx.fillStyle = '#4a4a52'; ctx.fillRect(0, 570, W, 150); ctx.fillStyle = '#f2f2f2'; ctx.fillRect(0, 574, W, 6);
  for (let i = 0; i < 14; i++) { const x = ((i * 130 - off) % 1820 + 1820) % 1820 - 120; ctx.fillStyle = '#f2f2f2'; ctx.fillRect(x, 646, 70, 7); }
}

// ===================== GÜN 7: HOLLANDA =====================
const BSK = 'BİSİKLETÇİ', HKL = 'HOLLANDALI', KYK = 'KAYIKÇI', LCI = 'LALECİ', UZN = 'UZUN ADAM', PYC = 'PEYNİRCİ', KLM = 'KLOMPENCİ', BSB = 'BAŞKAN', HNS = 'HANS';
Object.assign(SPK, { 'BİSİKLETÇİ': '#ffb070', 'HOLLANDALI': '#ffc87a', 'KAYIKÇI': '#9ae0ff', 'LALECİ': '#ff9ac8', 'UZUN ADAM': '#b0c8ff', 'PEYNİRCİ': '#ffe48a', 'KLOMPENCİ': '#e0b080', 'BAŞKAN': '#b0c0ff', 'HANS': '#9ae0a0' });
const PBSK = { robe: '#f08a2a', edge: '#b85a10', hair: '#d8b868', skin: '#f4cfb0', leaf: '#d8b868' };
const PHKL = { robe: '#2a6aa8', edge: '#fffaf0', hair: '#e8c868', skin: '#f6d0b0', leaf: '#e8c868' };
const PKYK = { robe: '#fffaf0', edge: '#2a4a8a', hair: '#8a8a8a', skin: '#f0c4a0', leaf: '#8a8a8a' };
const PLCI = { robe: '#ff7aa8', edge: '#c84a78', hair: '#b88a50', skin: '#f6d0b0', leaf: '#b88a50' };
const PUZN = { robe: '#3a5a9a', edge: '#1a2a5a', hair: '#e8d078', skin: '#f6d6b8', leaf: '#e8d078' };
const PPYC = { robe: '#fffaf0', edge: '#d8c8a0', hair: '#8a5a30', skin: '#f0c4a0', leaf: '#8a5a30' };
const PKLM = { robe: '#8a5a30', edge: '#5a3a1a', hair: '#6a6a6a', skin: '#f0c4a0', leaf: '#6a6a6a' };
const PBSB = { robe: '#3a3a5a', edge: '#e8c040', hair: '#9a9a9a', skin: '#f0c4a0', leaf: '#9a9a9a' };
const PHNS = { robe: '#5a8a5a', edge: '#3a5a3a', hair: '#e8c868', skin: '#f6d0b0', leaf: '#e8c868' };
// şapkalar
function boater(x, y, s) { ctx.fillStyle = '#e8d098'; ctx.beginPath(); ctx.ellipse(x, y - (HTT - 2) * s, 62 * s, 12 * s, 0, 0, 7); ctx.fill(); ctx.fillRect(x - 36 * s, y - (HTT + 44) * s, 72 * s, 44 * s); ctx.fillStyle = '#c8283a'; ctx.fillRect(x - 36 * s, y - (HTT + 14) * s, 72 * s, 10 * s); }
function flatCap(x, y, s, col) { ctx.fillStyle = col || '#6a6a72'; ctx.beginPath(); ctx.ellipse(x, y - (HTT - 4) * s, 46 * s, 20 * s, 0, Math.PI, 0); ctx.fill(); ctx.fillRect(x - 6 * s, y - (HTT - 2) * s, 56 * s, 8 * s); }
function topHat(x, y, s) { ctx.fillStyle = '#1a1a22'; ctx.fillRect(x - 38 * s, y - (HTT + 96) * s, 76 * s, 96 * s); ctx.beginPath(); ctx.ellipse(x, y - (HTT - 2) * s, 62 * s, 11 * s, 0, 0, 7); ctx.fill(); ctx.fillStyle = '#e8c040'; ctx.fillRect(x - 38 * s, y - (HTT + 26) * s, 76 * s, 10 * s); }
function orangeCap(x, y, s) { ctx.fillStyle = '#f08a2a'; ctx.beginPath(); ctx.ellipse(x, y - (HTT - 4) * s, 50 * s, 30 * s, 0, Math.PI, 0); ctx.fill(); ctx.fillRect(x - 6 * s, y - (HTT - 2) * s, 60 * s, 8 * s); }
function clog(x, y, rot, s = 1, col) { ctx.save(); ctx.translate(x, y); ctx.rotate(rot || 0); ctx.scale(s, s); ctx.fillStyle = col || '#d9a050'; ctx.beginPath(); ctx.moveTo(-34, 0); ctx.quadraticCurveTo(-36, -26, -10, -30); ctx.lineTo(8, -22); ctx.quadraticCurveTo(40, -14, 46, -4); ctx.quadraticCurveTo(48, 4, 36, 4); ctx.lineTo(-34, 4); ctx.closePath(); ctx.fill(); ctx.strokeStyle = '#8a5a20'; ctx.lineWidth = 2; ctx.stroke(); ell(-14, -20, 12, 6, '#7a4a18'); ctx.restore(); }
function bikeProp(x, y, s, t, o) {
  o = o || {}; const dir = o.dir || 1, wr = o.wr == null ? t * 14 : o.wr, col = o.col || '#d8302a';
  ctx.save(); ctx.translate(x, y); ctx.scale(s * dir, s);
  [[-62, 0], [62, 0]].forEach(([wx]) => { ctx.strokeStyle = '#1a1a1a'; ctx.lineWidth = 7; ctx.beginPath(); ctx.arc(wx, -46, 44, 0, 7); ctx.stroke(); for (let i = 0; i < 6; i++) { const a = wr + i * Math.PI / 3; line([[wx, -46], [wx + Math.cos(a) * 42, -46 + Math.sin(a) * 42]], 1.6, '#999'); } ell(wx, -46, 5, 5, '#666'); });
  line([[-62, -46], [-24, -112]], 7, col); line([[-62, -46], [-6, -42]], 7, col); line([[-6, -42], [-24, -112]], 7, col); line([[-24, -112], [46, -106]], 7, col); line([[-6, -42], [46, -106]], 7, col); line([[46, -106], [62, -46]], 6, '#666'); line([[44, -106], [40, -128], [60, -130]], 5, '#222'); line([[-40, -118], [-10, -118]], 8, '#222'); ell(-6, -42, 9, 9, '#444');
  if (o.sofa) { ctx.fillStyle = '#7a3a5a'; ctx.beginPath(); ctx.roundRect(-110, -200, 120, 80, 14); ctx.fill(); ctx.fillStyle = '#9a4a72'; ctx.beginPath(); ctx.roundRect(-114, -250, 40, 130, 14); ctx.fill(); ctx.fillStyle = '#7a3a5a'; ctx.fillRect(-100, -126, 8, 14); ctx.fillRect(-20, -126, 8, 14); }
  if (o.rider) { line([[-20, -118], [-6, -196]], 22, o.rider); ell(-2, -222, 20, 22, '#e8c49a'); ell(-2, -236, 21, 12, '#e8c868'); line([[-4, -190], [42, -132]], 8, o.rider); line([[-20, -118], [-6, -62], [-6, -40]], 12, '#2a3a5a'); }
  ctx.restore();
}
function houseNL(x, base, w, h, col, g, win) {
  ctx.fillStyle = col; ctx.fillRect(x - w / 2, base - h, w, h); ctx.fillStyle = 'rgba(0,0,0,0.10)'; ctx.fillRect(x + w / 2 - 8, base - h, 8, h);
  const top = base - h;
  if (g === 0) { for (let i = 0; i < 4; i++) { const ww = w - i * (w / 4.6); ctx.fillStyle = col; ctx.fillRect(x - ww / 2, top - (i + 1) * 14, ww, 14); } ctx.fillStyle = '#fffaf0'; ctx.fillRect(x - w / 2, top - 2, w, 4); }
  else if (g === 1) { ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(x - w / 2, top); ctx.quadraticCurveTo(x - w / 2, top - 30, x - 10, top - 40); ctx.lineTo(x - 10, top - 56); ctx.lineTo(x + 10, top - 56); ctx.lineTo(x + 10, top - 40); ctx.quadraticCurveTo(x + w / 2, top - 30, x + w / 2, top); ctx.fill(); ctx.strokeStyle = '#fffaf0'; ctx.lineWidth = 3; ctx.stroke(); }
  else { poly([[x - w / 2 - 4, top], [x, top - 60], [x + w / 2 + 4, top]], '#7a3a2a'); }
  const rows = Math.max(2, Math.floor(h / 80)); for (let r = 0; r < rows; r++) for (let c = 0; c < 2; c++) { const wx = x - w / 4 + c * (w / 2) - 12, wy = top + 20 + r * 76; ctx.fillStyle = win || '#fffaf0'; ctx.fillRect(wx - 3, wy - 3, 30, 52); ctx.fillStyle = '#4a6a8a'; ctx.fillRect(wx, wy, 24, 46); }
}
function bgCanal(t, off) {
  const g = ctx.createLinearGradient(0, 0, 0, 460); g.addColorStop(0, '#9fd6f2'); g.addColorStop(1, '#f4ead0'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  [[200, 90, 100], [760, 60, 120], [1100, 120, 80]].forEach(([x, y, r], i) => ell(((x - off * 0.05) % 1500 + 1500) % 1500 - 100, y, r, r * 0.35, 'rgba(255,255,255,0.85)'));
  const cols = ['#b85a3a', '#8a4a3a', '#c88a4a', '#6a8a6a', '#a8604a', '#d8a860', '#7a6a8a', '#b8503a'];
  const gs = [0, 1, 2, 0, 1, 0, 2, 1];
  for (let i = 0; i < 14; i++) { const wd = 120 + (i % 3) * 20; const x = ((i * 140 - off * 0.3) % 1960 + 1960) % 1960 - 140; houseNL(x, 480, wd, 260 + (i % 4) * 36, cols[i % 8], gs[i % 8]); }
  ctx.fillStyle = '#5b8fb0'; ctx.fillRect(0, 480, W, 110);
  for (let r = 0; r < 5; r++) for (let i = 0; i < 14; i++) { const x = ((i * 120 + r * 41 - off * 0.5 + t * 8) % 1700 + 1700) % 1700 - 90; line([[x, 496 + r * 20], [x + 50, 496 + r * 20]], 2.4, 'rgba(255,255,255,0.35)'); }
  ctx.fillStyle = '#9a8a7a'; ctx.fillRect(0, 586, W, 8);
  ctx.fillStyle = '#b8643f'; ctx.fillRect(0, 594, W, 126); ctx.fillStyle = '#9a4e2e'; for (let r = 0; r < 4; r++) for (let i = 0; i < 40; i++) { const x = ((i * 64 + (r % 2) * 32 - off) % 2600 + 2600) % 2600 - 60; ctx.fillRect(x, 610 + r * 28, 30, 4); }
  ctx.fillStyle = '#e8e0d0'; ctx.fillRect(0, 700, W, 20);
  [[130, 590], [1160, 590]].forEach(([x]) => { const xx = ((x - off * 0.9) % 1900 + 1900) % 1900 - 100; line([[xx, 590], [xx, 520]], 6, '#3a3a3a'); });
}
function fieldTulips(t, off) {
  const g = ctx.createLinearGradient(0, 0, 0, 380); g.addColorStop(0, '#8fd0f0'); g.addColorStop(1, '#f6ecd0'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  ell(1150, 90, 50, 50, '#fff3b0'); [[300, 90, 120], [800, 130, 100]].forEach(([x, y, r]) => ell(x, y, r, r * 0.35, 'rgba(255,255,255,0.9)'));
  ctx.fillStyle = '#7ab05a'; ctx.fillRect(0, 330, W, 390);
  const cols = ['#e02a3a', '#ffd21a', '#ff8ac8', '#a05ac8', '#ff7a1a', '#fffaf0'];
  for (let r = 0; r < 7; r++) { const y0 = 340 + r * 36, hh = 16 + r * 3; ctx.fillStyle = r % 2 ? '#6a9a4a' : '#7ab05a'; ctx.fillRect(0, y0, W, 34); const step = 14 + r * 3; for (let x = (r * 7) % step; x < W; x += step) { const c = cols[Math.floor(r / 1.2) % 6]; const sw = Math.sin(t * 1.6 + x * 0.05 + r) * 1.5; line([[x, y0 + 30], [x + sw, y0 + 30 - hh * 0.5]], 2, '#3a7a2a'); ctx.fillStyle = c; ctx.beginPath(); ctx.ellipse(x + sw, y0 + 30 - hh * 0.5 - 5, 4 + r * 0.6, 6 + r, 0, 0, 7); ctx.fill(); } }
}
function windmill(x, base, s, t, rot) {
  ctx.save(); ctx.translate(x, base); ctx.scale(s, s); poly([[-60, 0], [-36, -260], [36, -260], [60, 0]], '#8a5a3a', '#5a3a22', 3); poly([[-44, -260], [0, -330], [44, -260]], '#4a3a2a'); ctx.fillStyle = '#3a2a1a'; ctx.fillRect(-14, -50, 28, 50);
  ctx.save(); ctx.translate(0, -230); ctx.rotate(rot); for (let i = 0; i < 4; i++) { ctx.save(); ctx.rotate(i * Math.PI / 2); line([[0, 0], [0, -190]], 8, '#5a3a22'); ctx.fillStyle = '#f4ecd8'; ctx.fillRect(8, -186, 34, 110); ctx.strokeStyle = '#8a7a5a'; ctx.lineWidth = 2; ctx.strokeRect(8, -186, 34, 110); ctx.restore(); } ell(0, 0, 10, 10, '#222'); ctx.restore(); ctx.restore();
}
function bgTulip(t) {
  fieldTulips(t); windmill(1050, 420, 0.8, t, t * 0.6);
  ctx.fillStyle = '#e8d8b0'; ctx.fillRect(0, 640, W, 80); ctx.fillStyle = '#d0bf94'; for (let x = 0; x < W; x += 90) ctx.fillRect(x, 640, 3, 80);
}
function tulipStall(x, t) {
  ctx.fillStyle = '#c8283a'; poly([[x - 130, 420], [x + 130, 420], [x + 150, 380], [x - 150, 380]], '#c8283a'); for (let i = 0; i < 6; i++) poly([[x - 150 + i * 50, 380], [x - 100 + i * 50, 380], [x - 104 + i * 50, 420], [x - 130 + i * 50, 420]], i % 2 ? '#fffaf0' : '#c8283a');
  ctx.fillStyle = '#8a5a30'; ctx.fillRect(x - 130, 420, 8, 220); ctx.fillRect(x + 122, 420, 8, 220); ctx.fillRect(x - 130, 560, 260, 80);
  [['#e02a3a', -90], ['#ffd21a', -30], ['#ff8ac8', 30], ['#a05ac8', 90]].forEach(([c, dx]) => { ctx.fillStyle = '#c8b898'; ctx.fillRect(x + dx - 22, 530, 44, 32); for (let k = -1; k <= 1; k++) { line([[x + dx + k * 10, 530], [x + dx + k * 12, 490]], 3, '#3a7a2a'); ctx.fillStyle = c; ctx.beginPath(); ctx.ellipse(x + dx + k * 12, 482, 8, 12, 0, 0, 7); ctx.fill(); } });
  sign(x, 380, '3 EURO', 150);
}
function tulipProp(x, y, s, rot, c) { ctx.save(); ctx.translate(x, y); ctx.rotate(rot || 0); ctx.scale(s, s); line([[0, 0], [0, -70]], 5, '#3a7a2a'); poly([[0, -30], [24, -48], [8, -20]], '#4a9a3a'); ctx.fillStyle = c || '#e02a3a'; ctx.beginPath(); ctx.ellipse(0, -84, 13, 20, 0, 0, 7); ctx.fill(); ctx.beginPath(); ctx.moveTo(-13, -90); ctx.lineTo(-8, -112); ctx.lineTo(0, -94); ctx.lineTo(8, -112); ctx.lineTo(13, -90); ctx.fill(); ctx.restore(); }
function cheeseWheel(x, y, r, rot, hole) { ctx.save(); ctx.translate(x, y); ctx.rotate(rot || 0); ell(0, 0, r, r, '#f0c040'); ctx.strokeStyle = '#c89a20'; ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(0, 0, r, 0, 7); ctx.stroke(); ell(0, 0, r * 0.82, r * 0.82, '#f6d460'); if (hole !== false) for (let i = 0; i < 5; i++) ell(Math.cos(i * 1.7) * r * 0.45, Math.sin(i * 2.3) * r * 0.45, r * 0.09, r * 0.09, '#c89a20'); ctx.restore(); }
function bgCheeseMkt(t, rot) {
  const g = ctx.createLinearGradient(0, 0, 0, 420); g.addColorStop(0, '#9fd6f2'); g.addColorStop(1, '#f6ecd0'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  windmill(1170, 560, 0.7, t, rot); houseNL(300, 560, 200, 300, '#c8a870', 0, '#fffaf0'); houseNL(520, 560, 150, 240, '#b85a3a', 1); houseNL(740, 560, 180, 330, '#8a6a4a', 0); houseNL(930, 560, 120, 220, '#6a8a6a', 2);
  ctx.fillStyle = '#e0d4b4'; ctx.fillRect(0, 560, W, 160); ctx.fillStyle = '#c8b894'; for (let r = 0; r < 4; r++) for (let i = 0; i < 24; i++) ctx.fillRect(i * 56 + (r % 2) * 28, 580 + r * 36, 40, 4);
  [[110, 640], [190, 640], [150, 600]].forEach(([x, y]) => cheeseWheel(x, y, 38, 0.2 * x, false));
}
function bgHarbor(t, dim) {
  const g = ctx.createLinearGradient(0, 0, 0, 420); g.addColorStop(0, '#8fd0f0'); g.addColorStop(1, '#f6ecd0'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  ctx.fillStyle = '#4a86a8'; ctx.fillRect(0, 330, W, 130); for (let r = 0; r < 4; r++) for (let i = 0; i < 12; i++) { const x = ((i * 130 + r * 47 + t * 12) % 1700) - 60; line([[x, 346 + r * 26], [x + 60, 346 + r * 26]], 3, 'rgba(255,255,255,0.35)'); }
  [[160, 410], [520, 400], [900, 412]].forEach(([x, y], i) => { poly([[x - 70, y], [x + 70, y], [x + 50, y + 28], [x - 50, y + 28]], i % 2 ? '#2a5a8a' : '#8a2a2a'); line([[x, y], [x, y - 120]], 5, '#5a3a22'); poly([[x, y - 118], [x + 50, y - 20], [x, y - 20]], '#fffaf0'); });
  const hc = ['#3a7a5a', '#3a5a8a', '#8a3a3a', '#3a7a5a', '#6a5a3a']; for (let i = 0; i < 5; i++) { const x = 100 + i * 260; ctx.fillStyle = hc[i]; ctx.fillRect(x - 100, 360, 200, 200); poly([[x - 110, 360], [x, 296], [x + 110, 360]], '#7a3a2a'); ctx.fillStyle = '#fffaf0'; ctx.fillRect(x - 100, 360, 200, 6); [[-60, 0], [30, 0]].forEach(([dx]) => { ctx.fillRect(x + dx - 3, 400 - 3, 36, 56); ctx.fillStyle = '#ffe8a0'; ctx.fillRect(x + dx, 400, 30, 50); ctx.fillStyle = '#fffaf0'; }); }
  ctx.fillStyle = '#d8c8a0'; ctx.fillRect(0, 560, W, 160); ctx.fillStyle = '#c0b088'; for (let x = 0; x < W; x += 80) ctx.fillRect(x, 560, 3, 160);
}
function klompenShelf(x, y) { ctx.fillStyle = '#6a4a2a'; ctx.fillRect(x - 220, y, 440, 10); ctx.fillRect(x - 220, y + 90, 440, 10); ctx.fillRect(x - 220, y - 6, 10, 112); ctx.fillRect(x + 210, y - 6, 10, 112); for (let i = 0; i < 6; i++) { clog(x - 180 + i * 70, y, 0, 0.8, i % 2 ? '#d9a050' : '#c8803a'); clog(x - 180 + i * 70, y + 90, 0, 0.8, i % 3 ? '#e8b868' : '#2a6aa8'); } }
function bgDike(t, lvl, burst) {
  const g = ctx.createLinearGradient(0, 0, 0, 420); g.addColorStop(0, mix('#8fd0f0', '#3a4a6a', burst)); g.addColorStop(1, mix('#f6ecd0', '#7a8aa0', burst)); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  const sy = 330 - lvl * 160;
  ctx.fillStyle = '#3a6a9a'; ctx.fillRect(0, sy, W, 420); for (let r = 0; r < 4; r++) for (let i = 0; i < 14; i++) { const x = ((i * 120 + r * 47 + t * 22) % 1700) - 60; line([[x, sy + 16 + r * 24], [x + 56, sy + 16 + r * 24]], 3, 'rgba(255,255,255,0.35)'); }
  ctx.fillStyle = '#a8a8b0'; ctx.fillRect(0, 380, W, 250); ctx.fillStyle = '#8e8e98'; for (let x = 0; x < W; x += 160) ctx.fillRect(x, 380, 4, 250); ctx.fillStyle = '#c4c4cc'; ctx.fillRect(0, 372, W, 12);
  ctx.fillStyle = '#7ab05a'; ctx.fillRect(0, 630, W, 90); ctx.fillStyle = '#6a9a4a'; for (let i = 0; i < 40; i++) ell((i * 97) % W, 650 + (i * 31) % 60, 12, 3, 'rgba(60,100,40,0.5)');
}
function jet(x, y, k, t) { if (k <= 0) return; ctx.strokeStyle = 'rgba(120,190,240,0.9)'; ctx.lineWidth = 9 * k; ctx.beginPath(); ctx.moveTo(x, y); ctx.quadraticCurveTo(x - 90 * k, y - 20, x - 180 * k, y + 170); ctx.stroke(); for (let i = 0; i < 6; i++) { const u = ((t * 2 + i / 6) % 1); ell(x - 180 * k * u, y + (-20 * 2 * u * (1 - u)) + 170 * u * u, 5, 5, 'rgba(210,240,255,0.9)'); } }
function hole(x, y, plug) { ell(x, y, 30, 30, '#2a2a34'); ell(x, y, 22, 22, '#14141a'); if (plug) { ctx.save(); ctx.translate(x, y); ell(-2, 26, 16, 14, '#f0c4a0'); ctx.fillStyle = '#f0c4a0'; ctx.beginPath(); ctx.roundRect(-8, -10, 16, 40, 8); ctx.fill(); ctx.restore(); } }
function sinek(x, y, t, a) { ctx.save(); ctx.translate(x, y); ell(0, 0, 8, 5, '#222'); ell(-6, -7, 8, 4, 'rgba(180,200,255,0.7)'); ell(6, -7, 8, 4, 'rgba(180,200,255,0.7)'); ctx.restore(); }
function mouse(x, y, s, dir, t) { ctx.save(); ctx.translate(x, y); ctx.scale(s * dir, s); ell(0, -14, 24, 16, '#b8b8c0'); ell(22, -16, 12, 10, '#c8c8d0'); ell(16, -28, 8, 9, '#e8a0b0'); ell(28, -16, 3, 3, '#222'); ell(34, -14, 3, 3, '#e8808a'); ctx.strokeStyle = '#e8a0a8'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(-24, -10); ctx.quadraticCurveTo(-44, 6, -52, -8 + Math.sin(t * 8) * 4); ctx.stroke(); ctx.restore(); }
function boatNL(x, y) { poly([[x - 180, y - 40], [x + 180, y - 40], [x + 140, y + 30], [x - 140, y + 30]], '#2a4a7a', '#14243a', 3); ctx.fillStyle = '#fffaf0'; ctx.fillRect(x - 180, y - 46, 360, 8); }
// ===================== GÜN 8: ÇEKYA =====================
Object.assign(SPK, { 'SATICI': '#ffb070', 'REHBER': '#9fe0b0', 'ÖLÜM': '#d8e0f0', 'SAZANCI': '#9fd6ff', 'GOLEM': '#e0b080', 'BAKICI': '#a8d890', 'BARMEN': '#ffd24a', 'HERKES': '#ffffff', 'ÖKÜZ': '#ffd24a' });
const ZBM = 'BARMEN', ZSAT = 'SATICI', ZRB = 'REHBER', ZOL = 'ÖLÜM', ZSZ = 'SAZANCI', ZGL = 'GOLEM', ZBK = 'BAKICI';
const PZSAT = { robe: '#8a5a3a', edge: '#5a3a1a', hair: '#3a2a1a', skin: '#f0c4a0', leaf: '#3a2a1a' };
const PZRB = { robe: '#3a6a5a', edge: '#1a4a3a', hair: '#6a5a4a', skin: '#f0c4a0', leaf: '#6a5a4a' };
const PZSZ = { robe: '#4a6a9a', edge: '#2a4a7a', hair: '#8a8a8a', skin: '#f0c4a0', leaf: '#8a8a8a' };
const PZBK = { robe: '#5a7a3a', edge: '#3a5a1a', hair: '#6a4a2a', skin: '#e8b890', leaf: '#6a4a2a' };
const PZBM = { robe: '#fffaf0', edge: '#8a5a30', hair: '#4a3a2a', skin: '#f0c4a0', leaf: '#4a3a2a' };
const czPulse = (t, t0, w = 0.6) => Math.max(0, 1 - Math.abs(t - t0) / w);

// ---------- PRAG / KARLOV KÖPRÜSÜ ----------
function czSky() { const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#bfe0f5'); g.addColorStop(0.6, '#ffeccd'); g.addColorStop(1, '#f0d8b0'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); ell(150, 110, 46, 46, '#fff3b0'); }
function czCastle(x, base, s) {
  ctx.save(); ctx.translate(x, base); ctx.scale(s, s);
  ctx.fillStyle = '#d8cfc0'; ctx.fillRect(-280, -110, 560, 110); ctx.fillStyle = '#c4baa8'; ctx.fillRect(-280, -118, 560, 10);
  for (let i = 0; i < 9; i++) { ctx.fillStyle = '#8a7a6a'; ctx.fillRect(-250 + i * 60, -80, 14, 26); }
  [[-150, 56, 210], [-50, 62, 270], [60, 66, 320], [170, 50, 210]].forEach(([dx, w, h]) => { ctx.fillStyle = '#cfc6b4'; ctx.fillRect(dx - w / 2, -h, w, h); ctx.fillStyle = '#b8ae9a'; ctx.fillRect(dx + w / 4, -h, w / 4, h); poly([[dx - w / 2 - 5, -h], [dx + w / 2 + 5, -h], [dx, -h - w * 1.5]], '#5f7a6a'); ell(dx, -h - w * 1.5, 4, 7, '#d8b040'); ctx.fillStyle = '#6a5a4a'; ctx.fillRect(dx - 6, -h + 30, 12, 34); });
  ctx.restore();
}
function czStatue(x, glow) {
  ctx.save(); ctx.translate(x, 548);
  ctx.fillStyle = '#8f8a7c'; ctx.fillRect(-28, -58, 56, 58); ctx.fillStyle = '#a49f90'; ctx.fillRect(-28, -58, 56, 8);
  const c = '#3e3c44'; poly([[-24, -58], [-18, -160], [18, -160], [24, -58]], c); ell(0, -180, 16, 18, c); line([[-16, -148], [-36, -104]], 11, c); line([[16, -148], [38, -118]], 11, c); ell(0, -202, 22, 6, '#d8b040');
  if (glow > 0.01) { ell(0, -110, 80 * glow + 20, 100 * glow + 20, `rgba(255,240,150,${0.35 * glow})`); for (let i = 0; i < 6; i++) { const a = i * 1.05 + glow * 3; ell(Math.cos(a) * 58, -110 + Math.sin(a) * 70, 5, 5, `rgba(255,248,190,${glow})`); } }
  ctx.restore();
}
function bgPrag(t, gl) {
  czSky(); poly([[520, 480], [820, 360], [1280, 330], [1280, 490]], '#86a866'); czCastle(1010, 372, 1);
  ctx.fillStyle = '#6aa8d0'; ctx.fillRect(0, 470, W, 90);
  for (let i = 0; i < 16; i++) { const x = ((i * 110 + t * 18) % 1400) - 60; line([[x, 490 + (i % 4) * 16], [x + 50, 490 + (i % 4) * 16]], 3, 'rgba(255,255,255,0.4)'); }
  ctx.fillStyle = '#8f8a7c'; ctx.fillRect(0, 548, W, 62); ctx.fillStyle = '#7c7768'; ctx.fillRect(0, 548, W, 8);
  ctx.fillStyle = '#b9b09c'; ctx.fillRect(0, 606, W, 114); ctx.fillStyle = '#a49b86'; for (let x = 0; x < W; x += 95) ctx.fillRect(x, 606, 3, 114);
  [300, 540, 780, 1020].forEach((x, i) => czStatue(x, gl ? gl[i] : 0));
}
function czCart(x) {
  ctx.fillStyle = '#8a5a3a'; ctx.fillRect(x - 125, 566, 250, 124); ctx.fillStyle = '#6a4228'; ctx.fillRect(x - 130, 560, 260, 12);
  [-80, -30, 20, 70].forEach(dx => mug(x + dx, 560, 0.9));
  sign(x, 548, 'SU 6 € · PİVO 1 €', 270);
}
function czBigUmb(x, y, s, col) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.fillStyle = col; ctx.beginPath(); ctx.arc(0, 0, 130, Math.PI, 0); ctx.fill(); for (let i = -2; i <= 2; i++) ell(i * 52, 0, 26, 12, col); line([[0, 0], [0, 120]], 6, '#3a2a1a'); ctx.restore(); }

// ---------- ESKİ ŞEHİR / ORLOJ ----------
function czSkull(x, y, s, nod) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.rotate(nod); ell(0, 0, 22, 24, '#f2efe4'); ell(-8, -2, 6, 8, '#222'); ell(8, -2, 6, 8, '#222'); poly([[0, 6], [-3, 14], [3, 14]], '#222'); for (let i = -2; i <= 2; i++) line([[i * 4, 18], [i * 4, 26]], 2, '#222'); ctx.restore(); }
function czDeath(x, y, s, t, nod, bell) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  poly([[-30, 0], [30, 0], [38, 140], [-38, 140]], '#2a2a3a'); for (let i = 0; i < 4; i++) line([[-18, 20 + i * 18], [18, 20 + i * 18]], 4, '#e8e4d6');
  line([[30, 20], [64, 60]], 9, '#e8e4d6'); line([[-30, 20], [-60, 70]], 9, '#e8e4d6'); ell(-62, 78, 12, 18, '#e8c040'); // kum saati
  czSkull(0, -26, 1.4, nod); if (bell) { line([[64, 60], [74, 20]], 3, '#8a7a5a'); ell(74, 14, 14, 14, '#d8b040'); }
  ctx.restore();
}
function czOrloj(x, t, ring, stopped) {
  ctx.fillStyle = '#cdbf9f'; ctx.fillRect(x - 100, 150, 200, 540); ctx.fillStyle = '#b9a984'; ctx.fillRect(x + 64, 150, 36, 540); ctx.fillStyle = '#a89870'; ctx.fillRect(x - 100, 150, 8, 540);
  poly([[x - 116, 150], [x, 30], [x + 116, 150]], '#5f7a8a'); ell(x, 28, 6, 12, '#d8b040');
  [-62, 22].forEach(dx => { ctx.fillStyle = '#2a2a3a'; ctx.fillRect(x + dx, 172, 40, 54); if (ring > 0) for (let i = 0; i < 3; i++) { const px = x + dx + 6 + ((ring * 70 + i * 13) % 26); ell(px, 196 + Math.sin(ring * 20 + i) * 3, 7, 9, ['#e8c040', '#c64a4a', '#3a78c8'][i]); } });
  ell(x, 330, 82, 82, '#d8b040'); ell(x, 330, 72, 72, '#2a4a8a'); ell(x, 330, 46, 46, '#e8d8b0');
  for (let i = 0; i < 24; i++) { const a = i / 24 * 6.283; line([[x + Math.cos(a) * 60, 330 + Math.sin(a) * 60], [x + Math.cos(a) * 70, 330 + Math.sin(a) * 70]], 2, '#e8d8b0'); }
  const ang = stopped ? 2.2 : t * 0.5; line([[x, 330], [x + Math.cos(ang) * 64, 330 + Math.sin(ang) * 64]], 4, '#d8b040'); ell(x + Math.cos(ang) * 64, 330 + Math.sin(ang) * 64, 8, 8, '#f4d060'); line([[x, 330], [x + Math.cos(ang * 0.3 + 1) * 40, 330 + Math.sin(ang * 0.3 + 1) * 40]], 4, '#222'); ell(x, 330, 5, 5, '#222');
  ell(x, 462, 66, 66, '#d8b040'); ell(x, 462, 58, 58, '#8a5a30'); for (let i = 0; i < 12; i++) { const a = i / 12 * 6.283; ell(x + Math.cos(a) * 44, 462 + Math.sin(a) * 44, 6, 6, ['#f4d060', '#e8e4d6'][i % 2]); } ell(x, 462, 26, 26, '#2a4a8a');
}
function czStallR(x, t, ct) {
  ctx.fillStyle = '#8a5a3a'; ctx.fillRect(x - 140, 560, 280, 130); ctx.fillStyle = '#6a4228'; ctx.fillRect(x - 146, 552, 292, 12);
  for (let i = 0; i < 7; i++) poly([[x - 147 + i * 42, 380], [x - 147 + (i + 1) * 42, 380], [x - 147 + (i + 1) * 42, 430], [x - 147 + i * 42, 430]], i % 2 ? '#fff' : '#c64a4a');
  line([[x - 140, 430], [x - 140, 552]], 6, '#5a3a22'); line([[x + 140, 430], [x + 140, 552]], 6, '#5a3a22');
  czTub(x - 40, 552, 0.62, t, ct); sign(x + 80, 548, 'SAZAN', 120);
}
function czTub(x, y, s, t, withCarp) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.fillStyle = '#f4f2ec'; ctx.beginPath(); ctx.roundRect(-120, -80, 240, 80, [10, 10, 40, 40]); ctx.fill(); ctx.fillStyle = 'rgba(90,160,210,0.85)'; ctx.fillRect(-108, -64, 216, 30);
  if (withCarp) czCarp(Math.sin(t * 1.6) * 40, -48, 0.62, Math.cos(t * 1.6) > 0 ? 1 : -1, t);
  ctx.fillStyle = '#e4e0d4'; ctx.fillRect(-124, -86, 248, 10); ell(-100, 6, 10, 8, '#8a8a8a'); ell(100, 6, 10, 8, '#8a8a8a'); ctx.restore();
}
function czCarp(x, y, s, dir, t) { ctx.save(); ctx.translate(x, y); ctx.scale(s * dir, s); const w = Math.sin(t * 7) * 8; poly([[-52, 0], [-90, -24 + w], [-90, 24 + w]], '#b8883a'); ell(0, 0, 58, 34, '#c9a050'); ell(8, 8, 40, 16, '#e8d090'); ell(30, -9, 7, 7, '#fff'); ell(32, -9, 3.5, 3.5, '#222'); ell(52, 6, 8, 4, '#8a5a2a'); ctx.restore(); }
function bgOldTown(t) {
  czSky(); ctx.fillStyle = '#d8c9a8'; ctx.fillRect(0, 600, W, 120); ctx.fillStyle = '#c4b490'; for (let x = 0; x < W; x += 80) ctx.fillRect(x, 600, 3, 120);
  const cols = ['#e8a0a0', '#f0d880', '#a0c8e8', '#b8e0a8', '#e8b8d8', '#f0c090']; for (let i = 0; i < 9; i++) { const x = i * 150 - 20, h = 250 + (i * 53) % 90; ctx.fillStyle = cols[i % 6]; ctx.fillRect(x, 640 - h, 140, h); poly([[x - 4, 640 - h], [x + 70, 640 - h - 60 - (i % 3) * 14], [x + 144, 640 - h]], '#b8644a'); for (let w = 0; w < 2; w++) for (let r = 0; r < 3; r++) { ctx.fillStyle = '#4a5a7a'; ctx.fillRect(x + 22 + w * 62, 640 - h + 36 + r * 62, 30, 38); } }
  ctx.fillStyle = '#d8c9a8'; ctx.fillRect(0, 640, W, 80);
}

// ---------- GOLEM / JOSEFOV ----------
function bgJosefov(t) {
  const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#12163a'); g.addColorStop(0.7, '#3a2a5a'); g.addColorStop(1, '#2a2038'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  for (let i = 0; i < 50; i++) ell(rnd(i) * W, rnd(i + 50) * 260, 1.5, 1.5, `rgba(255,255,240,${0.4 + 0.5 * Math.sin(t * 2 + i)})`);
  ell(640, 130, 58, 58, '#f4f0c8'); ell(640, 130, 90, 90, 'rgba(244,240,200,0.12)');
  // sinagog silüeti (basamaklı sivri çatı)
  ctx.fillStyle = '#1e1a30'; ctx.fillRect(470, 300, 340, 340); for (let i = 0; i < 6; i++) ctx.fillRect(470 + i * 56, 270 + (i % 2) * 14, 56, 40); poly([[480, 300], [640, 190], [800, 300]], '#161228');
  ctx.fillStyle = '#ffd870'; ctx.fillRect(560, 380, 26, 54); ctx.fillRect(694, 380, 26, 54);
  // yan binalar
  ctx.fillStyle = '#3a2a4a'; ctx.fillRect(0, 150, 300, 500); ctx.fillRect(1000, 120, 280, 530); ctx.fillStyle = '#2a1e3a'; ctx.fillRect(280, 150, 22, 500); ctx.fillRect(980, 120, 22, 530);
  for (let r = 0; r < 5; r++) for (let c = 0; c < 3; c++) { ctx.fillStyle = (r + c) % 3 === 0 ? '#ffd870' : '#2a1e3a'; ctx.fillRect(30 + c * 90, 190 + r * 90, 42, 56); ctx.fillStyle = (r * 2 + c) % 3 === 0 ? '#ffd870' : '#2a1e3a'; ctx.fillRect(1030 + c * 80, 170 + r * 90, 42, 56); }
  ctx.fillStyle = '#2e2438'; ctx.fillRect(0, 640, W, 80); ctx.fillStyle = '#241c2e'; for (let x = 0; x < W; x += 70) ctx.fillRect(x, 640, 3, 80);
  line([[640, 640], [640, 400]], 8, '#111'); ell(640, 392, 16, 20, '#ffe08a'); ell(640, 392, 70, 70, 'rgba(255,224,138,0.12)');
}
function czGolem(x, base, s, t, o) {
  o = o || {}; ctx.save(); ctx.translate(x, base); if (o.rot) ctx.rotate(o.rot); ctx.scale(s * (o.dir || -1), s);
  const wk = o.walk == null ? 0 : Math.sin(o.walk), c1 = '#b88a5a', c2 = '#98703f', c3 = '#6a4a28';
  line([[-42, -190], [-46 + wk * 20, -10]], 60, c2); line([[42, -190], [46 - wk * 20, -10]], 60, c2); ell(-48 + wk * 20, -6, 42, 14, c3); ell(48 - wk * 20, -6, 42, 14, c3);
  poly([[-98, -190], [98, -190], [124, -390], [-124, -390]], c1, c3, 4); line([[-30, -300], [-10, -260], [-26, -220]], 3, c3); line([[40, -340], [56, -300]], 3, c3);
  const up = o.arms === 'up' ? 1 : 0, fw = o.arms === 'fwd' ? 1 : 0;
  line([[-124, -370], [-150 - 20 * up, -220 - 280 * up - 60 * fw]], 54, c2); line([[124, -370], [150 + 20 * up, -220 - 280 * up - 60 * fw]], 54, c2);
  ctx.fillStyle = c1; ctx.beginPath(); ctx.roundRect(-56, -490, 112, 104, 14); ctx.fill(); ctx.strokeStyle = c3; ctx.lineWidth = 4; ctx.stroke();
  const e = o.eyes == null ? 1 : o.eyes; if (e > 0) { ell(-20, -446, 28 * e, 28 * e, `rgba(255,224,96,${0.25 * e})`); ell(20, -446, 28 * e, 28 * e, `rgba(255,224,96,${0.25 * e})`); }
  ctx.fillStyle = e > 0 ? '#ffe060' : '#3a2a18'; ctx.fillRect(-30, -454, 20, 12); ctx.fillRect(10, -454, 20, 12);
  line([[-24, -412], [24, -412]], 5, c3); if (o.talk) line([[-14, -408], [14, -408]], 12, '#2a1a10');
  ctx.restore();
}
function czBarrel(x, y, s) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.fillStyle = '#9a6a38'; ctx.beginPath(); ctx.ellipse(0, -60, 62, 62, 0, 0, 7); ctx.fill(); ctx.fillStyle = '#b07a42'; ctx.fillRect(-62, -110, 124, 100); ell(0, -112, 62, 14, '#c08a50'); ell(0, -8, 62, 14, '#8a5a2a'); ctx.fillStyle = '#4a3a2a'; ctx.fillRect(-62, -90, 124, 8); ctx.fillRect(-62, -36, 124, 8); ctx.fillStyle = '#fffaf0'; ctx.fillRect(-34, -76, 68, 30); ctx.fillStyle = '#c64a4a'; ctx.font = `bold 22px ${FONT}`; ctx.textAlign = 'center'; ctx.fillText('PİVO', 0, -54); ctx.restore(); }

// ---------- ÇESKY KRUMLOV / AYI ÇUKURU ----------
function bgKrumlov(t) {
  czSky(); poly([[0, 470], [300, 360], [700, 420], [1000, 340], [1280, 400], [1280, 640], [0, 640]], '#8ab070');
  ctx.fillStyle = '#6a8a58'; for (let i = 0; i < 24; i++) ell(rnd(i + 3) * W, 450 + rnd(i + 9) * 150, 40, 18, 'rgba(60,100,50,0.4)');
  // kale kayası + kule
  poly([[330, 480], [400, 250], [880, 230], [980, 480]], '#9a8a76'); ctx.fillStyle = '#e8d8c0'; ctx.fillRect(420, 240, 440, 200); ctx.fillStyle = '#c8b498'; ctx.fillRect(420, 240, 440, 12);
  for (let r = 0; r < 2; r++) for (let c = 0; c < 6; c++) { ctx.fillStyle = '#4a5a7a'; ctx.fillRect(450 + c * 68, 280 + r * 70, 26, 36); }
  poly([[410, 240], [640, 150], [870, 240]], '#b8644a');
  const tx = 690; ctx.fillStyle = '#e8c8a0'; ctx.fillRect(tx - 60, 80, 120, 170); for (let i = 0; i < 6; i++) for (let j = 0; j < 4; j++) { ctx.fillStyle = (i + j) % 2 ? '#c8786a' : '#d8a050'; ctx.fillRect(tx - 56 + j * 28, 108 + i * 22, 24, 18); }
  ctx.fillStyle = '#d8b040'; ctx.fillRect(tx - 72, 70, 144, 20); ctx.fillStyle = '#e8d8c0'; ctx.fillRect(tx - 54, 30, 108, 44); poly([[tx - 64, 30], [tx, -30], [tx + 64, 30]], '#b8644a'); ell(tx, -34, 5, 9, '#d8b040');
  ctx.fillStyle = '#e8d8c0'; ctx.fillRect(0, 640, W, 80); ctx.fillStyle = '#d4c4a0'; for (let x = 0; x < W; x += 85) ctx.fillRect(x, 640, 3, 80);
}
function czEnclosure(t) {
  ctx.fillStyle = '#6f6a60'; ctx.fillRect(720, 400, 560, 320); ctx.fillStyle = '#5a564e'; for (let i = 0; i < 40; i++) ctx.fillRect(720 + (i * 61) % 540, 400 + (i * 37) % 260, 44, 22);
  ctx.fillStyle = '#4a4036'; ctx.beginPath(); ctx.ellipse(1000, 470, 70, 80, 0, Math.PI, 0); ctx.fill(); ctx.fillRect(930, 470, 140, 200);
  ctx.fillStyle = '#8a7a5a'; ctx.fillRect(720, 640, 560, 80); ctx.fillStyle = '#7a6a4a'; for (let i = 0; i < 10; i++) ell(740 + i * 56, 660 + (i % 3) * 14, 20, 5, '#6a5a3a');
}
function czRail() { ctx.fillStyle = '#4a3a2a'; ctx.fillRect(700, 556, 580, 12); for (let x = 710; x < 1280; x += 60) ctx.fillRect(x, 568, 8, 122); ctx.fillStyle = '#6a5a44'; ctx.fillRect(700, 550, 580, 6); }
function czBear(x, base, s, dir, t, o) {
  o = o || {}; ctx.save(); ctx.translate(x, base); ctx.scale(s * dir, s); const b = '#7a4a2a', d = '#5a3418', l = '#a0703e';
  ell(-50, -28, 28, 34, d); ell(52, -28, 28, 34, d); ell(0, -120, 92, 105, b); ell(8, -100, 56, 62, l);
  const up = o.up || 0; line([[42, -170], [86 + 14 * up, -110 - 110 * up]], 34, b); line([[-38, -170], [-74 - 14 * up, -112 - 70 * up]], 34, d);
  const bow = o.bow || 0; ctx.save(); ctx.translate(30, -236 + bow * 36); ctx.rotate(bow * 0.45); ell(-28, -42, 18, 18, d); ell(28, -42, 18, 18, d); ell(0, 0, 58, 52, b); ell(14, 12, 30, 24, l); ell(22, 6, 9, 7, '#222'); ell(-12, -8, 5, 6, '#111'); ell(18, -8, 5, 6, '#111'); ctx.restore(); ctx.restore();
}
function czSpider(x, y, s, t) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); for (let i = 0; i < 4; i++) { const w = Math.sin(t * 14 + i) * 4; line([[0, 0], [-22 - i * 3, -8 + i * 6 + w], [-34 - i * 3, 12 + i * 8]], 2.4, '#1a1a1a'); line([[0, 0], [22 + i * 3, -8 + i * 6 - w], [34 + i * 3, 12 + i * 8]], 2.4, '#1a1a1a'); } ell(0, 0, 11, 9, '#1a1a1a'); ell(0, -10, 6, 6, '#1a1a1a'); ell(-2, -11, 2, 2, '#e22'); ell(2, -11, 2, 2, '#e22'); ctx.restore(); }

// ---------- PLZEŇ / PİVO MAHZENİ ----------
function czTank(x, y, w, h) { const g = ctx.createLinearGradient(x - w / 2, 0, x + w / 2, 0); g.addColorStop(0, '#9a5a2e'); g.addColorStop(0.35, '#e0905a'); g.addColorStop(1, '#8a4a22'); ctx.fillStyle = g; ctx.fillRect(x - w / 2, y, w, h); ell(x, y, w / 2, 26, '#c8783e'); ell(x, y + h, w / 2, 20, '#8a4a22'); for (let i = 0; i < 4; i++) line([[x - w / 2, y + 40 + i * (h / 4)], [x + w / 2, y + 40 + i * (h / 4)]], 4, 'rgba(70,30,10,0.45)'); line([[x - w / 4, y + 10], [x - w / 4, y + h - 10]], 10, 'rgba(255,230,190,0.35)'); }
function bgPils(t, flip) {
  ctx.fillStyle = '#5a3420'; ctx.fillRect(0, 0, W, H); ctx.fillStyle = '#6a3e26'; for (let y = 0; y < 460; y += 40) for (let x = (y / 40 % 2) * 40 - 40; x < W; x += 80) ctx.fillRect(x, y, 76, 36);
  ctx.fillStyle = '#8a5a34'; ctx.fillRect(0, 596, W, 124); ctx.fillStyle = '#6e4626'; for (let x = 0; x < W; x += 120) ctx.fillRect(x, 596, 4, 124);
  czTank(600, 120, 170, 340); czTank(800, 150, 150, 310);
  [180, 480, 700, 1000].forEach((x, i) => { line([[x, 0], [x, 60]], 3, '#222'); poly([[x - 30, 100], [x + 30, 100], [x + 14, 60], [x - 14, 60]], '#2a6a3a'); ell(x, 110, 50, 34, `rgba(255,214,120,${0.18 + 0.05 * Math.sin(t * 4 + i)})`); });
  // fiyat tahtası
  ctx.save(); ctx.translate(0, 70); ctx.fillStyle = '#6a4228'; ctx.fillRect(80, 70, 360, 190); ctx.fillStyle = '#26382e'; ctx.fillRect(92, 82, 336, 166);
  ctx.fillStyle = '#fffaf0'; ctx.font = `bold 44px ${FONT}`; ctx.textAlign = 'left'; ctx.fillText('SU', 120, 150); ctx.fillText('PİVO', 120, 220); ctx.textAlign = 'right'; ctx.fillStyle = flip ? '#a0f0a0' : '#ff9a9a'; ctx.fillText(flip ? '1 €' : '6 €', 400, 150); ctx.fillStyle = flip ? '#ff9a9a' : '#a0f0a0'; ctx.fillText(flip ? '6 €' : '1 €', 400, 220); ctx.restore();
}


// ===================== GÜN 10: İSVİÇRE =====================
const WBN = 'BANKACI', WTL = 'TELL', WCW = 'İNEK', WCB = 'ÇOBAN', WDG = 'KÖPEK', WFH = 'KULÜBECİ', WSM = 'SAATÇİ', WDP = 'DİPLOMAT';
Object.assign(SPK, { 'BANKACI': '#b8c8d8', 'TELL': '#9ae0a0', 'İNEK': '#ffffff', 'ÇOBAN': '#c8e090', 'KÖPEK': '#e8b080', 'KULÜBECİ': '#ffb070', 'SAATÇİ': '#e0a0ff', 'DİPLOMAT': '#9fd6ff', 'HERKES': '#ffe48a' });
const PWBN = { robe: '#3a4252', edge: '#c8d0dc', hair: '#8a8a8a', skin: '#f0c4a0', leaf: '#8a8a8a' };
const PWTL = { robe: '#3a7a4a', edge: '#e8d8a0', hair: '#6a4a2a', skin: '#f0c4a0', leaf: '#3a7a4a' };
const PWCB = { robe: '#c8283a', edge: '#fffaf0', hair: '#5a3a2a', skin: '#f0c4a0', leaf: '#5a3a2a' };
const PWFH = { robe: '#c85a3a', edge: '#fffaf0', hair: '#4a2a1a', skin: '#f0c4a0', leaf: '#4a2a1a' };
const PWSM = { robe: '#6a3a8a', edge: '#e8c040', hair: '#d8d8d8', skin: '#f0c4a0', leaf: '#d8d8d8' };
const PWDP = { robe: '#2a4a7a', edge: '#9fd6ff', hair: '#2a2a2a', skin: '#f0c4a0', leaf: '#2a2a2a' };

function swBoard(x, y, l1, l2, col, w) {
  w = w || 540; ctx.save(); ctx.translate(x, y); ctx.fillStyle = '#c8283a'; ctx.beginPath(); ctx.roundRect(-w / 2, -40, w, 86, 10); ctx.fill();
  ctx.strokeStyle = '#fffaf0'; ctx.lineWidth = 4; ctx.stroke(); ctx.textAlign = 'center'; ctx.fillStyle = col || '#ffffff'; ctx.font = `bold 30px ${FONT}`;
  ctx.fillText(l1, 0, -6); ctx.fillText(l2, 0, 32); ctx.restore();
}
function swCross(x, y, s) { ctx.fillStyle = '#c8283a'; ctx.fillRect(x - 30 * s, y - 30 * s, 60 * s, 60 * s); ctx.fillStyle = '#fff'; ctx.fillRect(x - 6 * s, y - 20 * s, 12 * s, 40 * s); ctx.fillRect(x - 20 * s, y - 6 * s, 40 * s, 12 * s); }
function swFlags(y, t) { for (let i = 0; i < 9; i++) { const x = 60 + i * 150; line([[x, y], [x + 150, y + 6]], 2, '#6a5a4a'); } }
function swLamp(x, t) { line([[x, 0], [x, 70]], 4, '#5a4a2a'); ell(x, 90, 50, 16, '#d8b040'); ell(x, 80, 110, 44, `rgba(255,224,138,${0.14 + 0.03 * Math.sin(t * 3)})`); }

// ---- Zürih / banka
function bgBank(t) {
  ctx.fillStyle = '#e8e0d0'; ctx.fillRect(0, 0, W, H);
  ctx.fillStyle = '#d8ccb4'; for (let x = 0; x < W; x += 200) ctx.fillRect(x + 80, 0, 14, 440);
  ctx.fillStyle = '#7a8088'; ctx.fillRect(0, 600, W, 120); for (let i = 0; i < 17; i++) { ctx.fillStyle = i % 2 ? '#8a9098' : '#6a7078'; ctx.fillRect(i * 80, 600, 80, 120); }
  // kasa kapısı
  ell(760, 330, 150, 150, '#8a9098'); ell(760, 330, 128, 128, '#a8b0b8'); ell(760, 330, 40, 40, '#6a7078'); for (let i = 0; i < 6; i++) { const a = i * 1.047 + t * 0.1; line([[760 + Math.cos(a) * 40, 330 + Math.sin(a) * 40], [760 + Math.cos(a) * 112, 330 + Math.sin(a) * 112]], 8, '#6a7078'); } ell(760, 330, 10, 10, '#d8b040');
  swLamp(330, t); swLamp(1050, t);
}
function swCounter(x, w, t) { ctx.fillStyle = '#5a3a22'; ctx.fillRect(x - w / 2, 540, w, 180); ctx.fillStyle = '#7a5232'; ctx.fillRect(x - w / 2 - 12, 524, w + 24, 22); }
function swFee(x, y) { ctx.save(); ctx.translate(x, y); ctx.fillStyle = '#fffaf0'; ctx.beginPath(); ctx.roundRect(-110, -44, 220, 44, 6); ctx.fill(); ctx.strokeStyle = '#c8283a'; ctx.lineWidth = 3; ctx.stroke(); ctx.fillStyle = '#c8283a'; ctx.font = `bold 20px ${FONT}`; ctx.textAlign = 'center'; ctx.fillText('DANIŞMANLIK 50 CHF', 0, -14); ctx.restore(); }

// ---- Luzern
function bgLuz(t) {
  const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#8fd0f4'); g.addColorStop(0.5, '#dff0f8'); g.addColorStop(1, '#bfe49a'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  poly([[0, 400], [200, 260], [380, 340], [640, 180], [900, 330], [1100, 250], [1280, 400]], '#a8bcd8'); poly([[640, 180], [690, 250], [640, 240], [600, 262]], '#fff');
  ctx.fillStyle = '#4a8ac8'; ctx.fillRect(0, 430, W, 170); for (let i = 0; i < 18; i++) { const x = (i * 90 + t * 12) % 1380 - 50; line([[x, 450 + (i % 5) * 28], [x + 50, 450 + (i % 5) * 28]], 3, 'rgba(255,255,255,0.35)'); }
  // su kulesi
  ctx.fillStyle = '#c8b898'; ctx.fillRect(1030, 270, 90, 200); poly([[1020, 270], [1075, 190], [1130, 270]], '#8a3a2a');
  // kapalı köprü
  poly([[0, 330], [W, 330], [W, 400], [0, 400]], '#7a4a2a'); poly([[0, 330], [640, 290], [W, 330]], '#a4623a');
  for (let x = 40; x < W; x += 160) { ctx.fillStyle = '#5a3a22'; ctx.fillRect(x, 380, 14, 230); ctx.fillStyle = '#e8d0a0'; ctx.fillRect(x + 20, 396, 110, 78); ctx.strokeStyle = '#8a5a2a'; ctx.lineWidth = 4; ctx.strokeRect(x + 20, 396, 110, 78); ell(x + 75, 435, 24, 20, '#c8a060'); }
  ctx.fillStyle = '#9a6a3a'; ctx.fillRect(0, 600, W, 120); for (let x = 0; x < W; x += 100) line([[x, 600], [x, 720]], 3, 'rgba(60,30,10,0.4)');
  [180, 1100].forEach(x => { for (let k = 0; k < 3; k++) ell(x + k * 26, 590 + (k % 2) * 6, 10, 10, ['#ff4a6a', '#ffd24a', '#fff'][k]); });
}
function swApple(x, y, s) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ell(0, 0, 18, 17, '#d83a3a'); ell(-5, -6, 5, 4, 'rgba(255,255,255,0.45)'); line([[0, -16], [3, -26]], 3, '#5a3a22'); ell(8, -22, 8, 4, '#4a9a3a', -0.4); ctx.restore(); }
function swArrow(x0, y0, x1, y1, k) { const x = lerp(x0, x1, k), y = lerp(y0, y1, k), a = Math.atan2(y1 - y0, x1 - x0); ctx.save(); ctx.translate(x, y); ctx.rotate(a); line([[-70, 0], [10, 0]], 5, '#8a5a2a'); poly([[10, -9], [30, 0], [10, 9]], '#9a9a9a'); poly([[-70, 0], [-82, -9], [-62, 0]], '#c8283a'); poly([[-70, 0], [-82, 9], [-62, 0]], '#c8283a'); ctx.restore(); }

// ---- Alpler / Matterhorn
function bgAlp(t, noBell) {
  const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#6ab8f0'); g.addColorStop(0.55, '#d8eefa'); g.addColorStop(1, '#bfe49a'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  ell(160, 110, 44, 44, '#fff3b0');
  poly([[0, 470], [160, 330], [330, 400], [520, 300], [760, 450]], '#9ab4d8');
  poly([[560, 470], [800, 140], [850, 230], [900, 190], [1180, 470]], '#7a8aa8'); poly([[800, 140], [850, 230], [820, 222], [790, 250], [770, 214], [740, 250]], '#ffffff'); poly([[900, 190], [925, 240], [900, 232], [880, 250]], '#ffffff');
  poly([[0, 500], [300, 450], [700, 510], [1280, 440], [1280, 720], [0, 720]], '#7ab45a');
  ctx.fillStyle = '#6aa84a'; ctx.fillRect(0, 610, W, 110); for (let i = 0; i < 50; i++) ell(rnd(i) * W, 620 + rnd(i + 9) * 90, 6, 4, ['#ffe48a', '#ff9ac8', '#fff', '#c8a0ff'][i % 4]);
  // kulübe
  ctx.fillStyle = '#8a5a3a'; ctx.fillRect(1090, 470, 150, 110); poly([[1076, 470], [1165, 410], [1254, 470]], '#5a3a22'); ctx.fillStyle = '#ffe08a'; ctx.fillRect(1120, 500, 28, 34); ctx.fillRect(1180, 500, 28, 34);
}
function swCow(x, y, s, dir, t, o) {
  o = o || {}; ctx.save(); ctx.translate(x, y); ctx.scale(s * dir, s); const w = o.walk ? Math.sin(t * 8) * 6 : 0;
  [[-34, 1], [-18, -1], [24, -1], [40, 1]].forEach(([lx, sg]) => line([[lx, -52], [lx + w * sg, -4]], 10, '#efefef'));
  ell(0, -76, 64, 36, '#ffffff'); ell(-14, -84, 16, 12, '#2a2a2a'); ell(20, -66, 18, 13, '#2a2a2a'); ell(-56, -74, 10, 8, '#ffffff');
  ell(62, -92, 28, 24, '#ffffff'); ell(80, -84, 16, 14, '#f4b8b8'); ell(66, -98, 4, 4, '#222'); poly([[48, -108], [40, -128], [56, -114]], '#e8d8b0'); poly([[70, -108], [78, -126], [84, -108]], '#efefef');
  if (!o.noBell) { ctx.save(); ctx.translate(50, -64 + Math.sin(t * 10) * 2); ell(0, 0, 14, 16, '#e8c040'); ell(0, 14, 5, 5, '#8a6a10'); ctx.restore(); }
  ctx.restore();
}
function swDog(x, y, s, dir, t, o) {
  o = o || {}; ctx.save(); ctx.translate(x, y); ctx.scale(s * dir, s); const w = o.run ? Math.sin(t * 14) * 8 : 0;
  [[-28, 1], [-14, -1], [20, -1], [34, 1]].forEach(([lx, sg]) => line([[lx, -34], [lx + w * sg, -2]], 9, '#f0e8d8'));
  ell(0, -52, 50, 26, '#b8723a'); ell(-8, -56, 22, 14, '#f6f0e4'); ell(44, -66, 24, 22, '#b8723a'); ell(60, -60, 14, 11, '#f6f0e4'); ell(64, -64, 4, 4, '#222'); ell(46, -72, 4, 4, '#222'); ell(34, -80, 8, 14, '#8a4a22', 0.3);
  ctx.fillStyle = '#c8a060'; ctx.beginPath(); ctx.roundRect(24, -42, 36, 28, 6); ctx.fill(); ctx.strokeStyle = '#6a4a2a'; ctx.lineWidth = 3; ctx.stroke(); line([[30, -34], [54, -34]], 3, '#6a4a2a'); line([[30, -22], [54, -22]], 3, '#6a4a2a');
  line([[-48, -58], [-66, -76]], 8, '#b8723a'); ctx.restore();
}

// ---- Fondü kulübesi
function bgFond(t) {
  ctx.fillStyle = '#8a5a34'; ctx.fillRect(0, 0, W, H); for (let y = 0; y < 600; y += 60) line([[0, y], [W, y]], 3, 'rgba(50,25,10,0.4)');
  ctx.fillStyle = '#5a3a22'; ctx.fillRect(0, 600, W, 120); for (let x = 0; x < W; x += 140) line([[x, 600], [x - 40, 720]], 3, 'rgba(30,15,5,0.4)');
  ctx.fillStyle = '#bfe0f5'; ctx.fillRect(110, 150, 170, 160); ctx.strokeStyle = '#4a2a14'; ctx.lineWidth = 10; ctx.strokeRect(110, 150, 170, 160); line([[195, 150], [195, 310]], 8, '#4a2a14'); line([[110, 230], [280, 230]], 8, '#4a2a14');
  [[1000, 190, '#c8283a'], [1120, 190, '#ffffff'], [1060, 270, '#c8283a']].forEach(([x, y, c]) => { ell(x, y, 30, 30, c); });
  swCross(1090, 240, 1.1); swLamp(640, t); swLamp(330, t);
  // şömine
  ctx.fillStyle = '#6a4a3a'; ctx.fillRect(900, 360, 280, 250); ctx.fillStyle = '#2a1a12'; ctx.fillRect(940, 410, 200, 200); for (let i = 0; i < 6; i++) ell(1040 + Math.sin(t * 8 + i * 2) * 14 + (i - 2.5) * 12, 580 - (i % 3) * 26, 14, 30 + 8 * Math.sin(t * 9 + i), i % 2 ? '#ff9a2a' : '#ffd24a');
}
function swPot(x, y, t, s) { s = s || 1; ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ell(0, 0, 60, 12, '#6a6a72'); ctx.fillStyle = '#c85a3a'; ctx.beginPath(); ctx.moveTo(-60, -4); ctx.lineTo(60, -4); ctx.lineTo(48, -56); ctx.lineTo(-48, -56); ctx.closePath(); ctx.fill(); ell(0, -56, 48, 12, '#ffd24a'); for (let i = 0; i < 4; i++) ell(-20 + i * 14, -56 + Math.sin(t * 3 + i) * 2, 5, 3, '#fff0a0'); ctx.restore(); }
function swTable(x, w) { ctx.fillStyle = '#3a2418'; ctx.fillRect(x - w / 2 + 14, 590, 14, 96); ctx.fillRect(x + w / 2 - 28, 590, 14, 96); ctx.fillStyle = '#c8a070'; ctx.fillRect(x - w / 2, 574, w, 24); ctx.fillStyle = '#e8c890'; ctx.fillRect(x - w / 2, 574, w, 8); }
function swBread(x, y, rot) { ctx.save(); ctx.translate(x, y); ctx.rotate(rot || 0); ctx.fillStyle = '#e8c070'; ctx.fillRect(-12, -10, 24, 20); ctx.fillStyle = '#c89a40'; ctx.fillRect(-12, -10, 24, 5); ctx.restore(); }

// ---- Cenevre
function bgGen(t, ch) {
  const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#8fd0f4'); g.addColorStop(0.55, '#e6f4fa'); g.addColorStop(1, '#bfe0f0'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  poly([[0, 420], [240, 280], [460, 380], [760, 250], [1050, 380], [1280, 300], [1280, 470], [0, 470]], '#b4c8e0');
  ctx.fillStyle = '#4a8ac8'; ctx.fillRect(0, 440, W, 160); for (let i = 0; i < 16; i++) { const x = (i * 100 + t * 10) % 1380 - 50; line([[x, 462 + (i % 4) * 30], [x + 50, 462 + (i % 4) * 30]], 3, 'rgba(255,255,255,0.35)'); }
  // Jet d'Eau
  for (let i = 0; i < 18; i++) { const k = (i / 18 + t * 0.5) % 1; const a = (i % 9 - 4) * 0.05; ctx.globalAlpha = 0.5; ell(300 + Math.sin(a) * 160 * k, 440 - 330 * Math.sin(k * 3.14) * (1 - Math.abs(a)), 7, 7, '#ffffff'); } ctx.globalAlpha = 1; line([[300, 440], [300, 130]], 14, 'rgba(255,255,255,0.8)');
  ctx.fillStyle = '#d8d0c0'; ctx.fillRect(0, 600, W, 120); for (let x = 0; x < W; x += 120) line([[x, 600], [x - 30, 720]], 2, 'rgba(90,70,40,0.35)');
  // çiçek parkı
  for (let i = 0; i < 24; i++) ell(rnd(i + 5) * W, 612 + rnd(i + 13) * 80, 7, 5, ['#ff4a6a', '#ffd24a', '#ff9ac8'][i % 3]);
  // tabela
  ctx.fillStyle = '#6a4a2a'; ctx.fillRect(850, 250, 10, 360); ctx.fillRect(1250, 250, 10, 360);
  if (ch === 2) { } else if (ch === 0) swBoard(1060, 215, 'TARAFSIZ ÜLKE', 'TARAF TUTMAK YASAK', '#ffffff', 440);
  else swBoard(1060, 215, 'TARAFSIZ ÜLKE', '(KÜÇÜK HANIM HARİÇ)', '#ffd0e8', 440);
}
function swChair(x, base, brk) { ctx.save(); ctx.translate(x, base); ctx.fillStyle = '#8a5a34'; ctx.fillRect(-60, -330, 120, 20); ctx.fillRect(-60, -330, 18, 330); ctx.fillRect(42, -330, 18, 330); ctx.fillRect(-72, -190, 144, 30); if (brk) { ctx.fillRect(42, -330, 18, 150); poly([[42, -180], [60, -180], [52, -168], [60, -150], [42, -150]], '#8a5a34'); } ctx.restore(); }
function swClock(x, base, t) { ctx.save(); ctx.translate(x, base); ctx.fillStyle = '#3a3a44'; ctx.fillRect(-10, -330, 20, 330); ell(0, -370, 70, 70, '#f6f6f0'); ctx.strokeStyle = '#2a2a34'; ctx.lineWidth = 6; ctx.beginPath(); ctx.arc(0, -370, 70, 0, 7); ctx.stroke(); for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6; line([[Math.sin(a) * 58, -370 - Math.cos(a) * 58], [Math.sin(a) * 66, -370 - Math.cos(a) * 66]], 3, '#2a2a34'); } const a1 = t * 0.3, a2 = t * 0.02; line([[0, -370], [Math.sin(a1) * 54, -370 - Math.cos(a1) * 54]], 3, '#c8283a'); line([[0, -370], [Math.sin(a2) * 40, -370 - Math.cos(a2) * 40]], 6, '#2a2a34'); ctx.restore(); }

function auNote(x, y, t, t0, dur, ch) { if (t < t0 || t > t0 + dur) return; const k = (t - t0) / dur; ctx.save(); ctx.globalAlpha = 1 - k; ctx.font = `bold 46px ${FONT}`; ctx.textAlign = 'center'; ctx.fillStyle = '#c64a8a'; ctx.fillText(ch || '♪', x + Math.sin(k * 6) * 20, y - 90 * k); ctx.restore(); }
const swHearts = (x, y, t, t0, dur) => txtPop(x, y, '💕', t, t0, 56, '#e8508a', dur);
function swCall(t, t0, txt) { if (t >= t0 && t < t0 + 3.4) { ctx.save(); ctx.globalAlpha = Math.min(1, seg(t, t0, t0 + 0.4)); ctx.font = `bold 58px ${FONT}`; ctx.textAlign = 'center'; ctx.lineWidth = 9; ctx.strokeStyle = '#2a1a3a'; ctx.fillStyle = '#ffd24a'; ctx.strokeText(txt, 640, 215); ctx.fillText(txt, 640, 215); ctx.restore(); } }
function swSnow(t) { for (let i = 0; i < 60; i++) { const x = (rnd(i) * 1400 + Math.sin(t + i) * 30) % 1300, y = ((rnd(i + 20) * 800 + t * (60 + 40 * rnd(i + 5))) % 780) - 30; ell(x, y, 3 + rnd(i + 8) * 2, 3 + rnd(i + 8) * 2, 'rgba(255,255,255,0.85)'); } }
function swSpray(kx, ky, t, tSp, tx, ty) { if (t >= tSp && t < tSp + 1.4) { bottle(kx + 100, ky - 290, 0.4, '#d9a0ff'); puffs(tx, ty, t, tSp, 1.4, 12); } }

// ============ BAŞLIK ============
{ const sc = S('kart0', 'card'); beat(3.6); sc.draw = t => bgCard(t, '♛  Küçük Hanım Avrupa’da  ♛', '10. Bölüm: İsviçre', '', ''); endS(sc); }

// ============ PERDE 1: ZÜRİH / BANKA ============
{ const sc = S('zurih', 'swiss'); let tBn, tSg, tN1, tFee, tSp, tEnd;
  beat(0.3);
  say(AY, 'Zürih. Dünyanın kasası burası.');
  say(KHN, 'Kasada ne var?');
  tBn = say(WBN, 'Gizli.', 0.1);
  say(KHN, 'Hesap açmak istiyorum.');
  say(WBN, 'Asgari bakiye: bir milyon frank.');
  say(KHN, 'Cüzdanımda yedi euro var.');
  say(WBN, 'Gizli kalsın. Utanıyorum.', 0.1); fx('tik', T - 1.3);
  say(AY, 'Ben ödeyeyim.');
  say(KHN, 'Sakın. Gururum var.');
  tSg = say(AY, 'Duvardaki tabela ne diyor?');
  say(KHN, 'Tarafsız ülke. Taraf tutmak yasak.', 0.1);
  say(AY, 'Önce çikolata alalım.');
  say(KHN, 'Önce peynir.');
  say(AY, 'Bankacı bey, kim haklı?');
  tN1 = say(WBN, 'Tarafsızım.', 0.1);
  say(KHN, 'Bir kelime daha söyle!');
  tFee = say(WBN, 'Tarafsızım. Danışmanlık elli frank.', 0.1); fx('coin', tFee + 1.4);
  say(KHN, 'Elli frank mı?!');
  tSp = say(KHN, 'ÇİRKİN ÜCRET!', 0.1); fx('cig', tSp); fx('sprey', tSp + 0.1);
  say(WBN, 'Ücretim! Siz taraf tuttunuz!');
  say(AY, 'Sen tarafsızdın ama.');
  say(WBN, 'Para söz konusuysa, değilim.', 0.1); fx('tok', T - 1.6);
  say(AY, 'Koşalım. Çikolata yolda.');
  say(KHN, 'Peynir de yolda.', 0.3); beat(0.3);
  sc.draw = t => {
    bgBank(t); swBoard(1030, 200, 'TARAFSIZ ÜLKE', 'TARAF TUTMAK YASAK', t >= tSg && t < tSg + 4 ? '#ffe08a' : '#ffffff', 470);
    const bx = K(t, [[tBn - 1.0, 1420], [tBn, 1040]]);
    if (t >= tBn - 1.0) NPC(t, bx, PWBN, WBN, { s: 0.9, dir: -1, walk: t < tBn ? t * 9 : undefined });
    swCounter(1040, 360, t);
    if (t < tSp + 0.3) swFee(1040, 520);
    else if (t < tSp + 1.3) { ctx.globalAlpha = 1 - seg(t, tSp + 0.3, tSp + 1.3); swFee(1040, 520 - 40 * seg(t, tSp + 0.3, tSp + 1.3)); ctx.globalAlpha = 1; }
    const sprayK = t >= tSp && t < tSp + 1.4;
    KH(t, { x: 250, expr: sprayK ? 'angry' : (t >= tFee && t < tSp ? 'surprised' : 'smug'), arms: sprayK ? 'cross' : 'down', blush: 0.3 });
    AYI(t, { x: 460, look: 1, conf: t >= tN1 && t < tN1 + 3, blush: 0.3 });
    swSpray(250, GY, t, tSp, 1040, 520);
    if (t >= tN1 && t < tN1 + 1.8) txtPop(1040, 300, '🤐', t, tN1 + 0.2, 56, '#2a7ac8', 1.4);
    if (t >= tFee + 1.2 && t < tFee + 2.4) txtPop(1040, 330, '💰', t, tFee + 1.2, 56, '#e8a020', 1.1);
    if (t >= tSp + 1.5 && t < tSp + 3) txtPop(1040, 300, '😱', t, tSp + 1.5, 60, '#c64a4a', 1.4);
  }; endS(sc); }

// ============ PERDE 2: LUZERN / TELL ============
{ const sc = S('luzern', 'swiss'); let tTl, tAp, tN2, tSp, tShot, tEnd;
  beat(0.3);
  say(AY, 'Luzern. Köprü ahşap. Yüzyıllık.');
  say(KHN, 'Ahşap mı? Ya yanarsa?');
  say(AY, 'Bir kere yandı. Yeniden yaptılar.');
  say(KHN, 'Bu şehir pes etmiyor.');
  say(AY, 'Ben pes ederim. Her pazartesi.');
  tTl = say(WTL, 'Ben Tell. Oğlumun elmasını vurdum.', 0.1); fx('sparkle', tTl - 0.4);
  say(KHN, 'Oğlun yaşıyor mu?');
  say(WTL, 'Elma ölü. Oğlum yaşıyor.');
  say(KHN, 'Ben de deneyeyim.');
  tAp = say(KHN, 'Ayı, elmayı kafana koy.', 0.1);
  say(AY, 'Neden ben?');
  say(KHN, 'Kafan büyük. Hedef kolay.');
  say(AY, 'Dikkat et, Küçük Hanım.');
  tN2 = say(WTL, 'Tarafsızım. Kimseyi vurmam.', 0.1);
  say(WTL, 'Elmayı vururum.', 0.2);
  tSp = say(KHN, 'ÇİRKİN ELMA!', 0.1); fx('cig', tSp); fx('sprey', tSp + 0.1);
  say(AY, 'Elma gitti?!');
  tShot = say(WTL, 'Ok çıktı. Dönüş yok!', 0.1); fx('whoosh', tShot + 0.6); fx('tok', tShot + 1.3);
  say(AY, 'DURDURUN!');
  say(AY, 'Saçımı vurdun.');
  say(WTL, 'Ben değil. Saçınız taraf tuttu.', 0.1);
  say(KHN, 'Elma olsaydı ölürdün.');
  say(AY, 'Elma yoktu zaten.', 0.1);
  say(KHN, 'Teşekkür etmelisin.', 0.3); beat(0.3);
  sc.draw = t => {
    bgLuz(t);
    const tx = t < tTl - 1 ? 1420 : K(t, [[tTl - 1.0, 1420], [tTl, 1100]]);
    if (t >= tTl - 1.0) NPC(t, tx, PWTL, WTL, { s: 0.9, dir: -1, walk: t < tTl ? t * 9 : undefined });
    const sprayK = t >= tSp && t < tSp + 1.4;
    KH(t, { x: 250, expr: sprayK ? 'angry' : 'smug', arms: sprayK ? 'cross' : 'down', blush: 0.3 });
    AYI(t, { x: 560, look: 1, conf: t >= tShot + 1.3 && t < tShot + 4, blush: 0.3 });
    if (t >= tAp + 1.2 && t < tSp + 0.2) swApple(560, GY - 345, 1.4);
    if (t >= tSp + 0.2 && t < tSp + 0.9) { ctx.globalAlpha = 1 - seg(t, tSp + 0.2, tSp + 0.9); swApple(560, GY - 345, 1.4); ctx.globalAlpha = 1; }
    swSpray(250, GY, t, tSp, 560, GY - 345);
    if (t >= tShot + 0.6 && t < tShot + 1.4) swArrow(900, GY - 330, 400, GY - 345, seg(t, tShot + 0.6, tShot + 1.3));
    if (t >= tShot + 1.3) { ctx.save(); ctx.translate(430, GY - 330); ctx.rotate(0.04); line([[-30, 0], [60, 0]], 5, '#8a5a2a'); poly([[-30, -9], [-42, 0], [-30, 9]], '#c8283a'); ctx.restore(); }
    if (t >= tShot + 1.3 && t < tShot + 2.5) txtPop(560, GY - 400, 'TOK!', t, tShot + 1.3, 50, '#8a5a20', 0.9);
    if (t >= tShot + 1.5 && t < tShot + 3) txtPop(560, GY - 450, '😰', t, tShot + 1.5, 56, '#2a7ac8', 1.3);
  }; endS(sc); }

// ============ PERDE 3: ALPLER / ÇAN ============
{ const sc = S('alp', 'swiss'); let tCw, tSp, tCb, tYo, tDg, tFe, tEnd;
  beat(0.3);
  say(AY, 'Matterhorn. Toblerone dağı.');
  say(KHN, 'Dağ çikolata mı?');
  say(AY, 'Hayır. Ambalajda var.');
  say(KHN, 'Ambalajı yiyemem.', 0.1);
  say(AY, 'Cebimde gerçek çikolata var.');
  say(KHN, 'Neden daha önce söylemedin?', 0.1);
  tCw = say(WCW, 'Möööö!', 0.1); fx('bell', tCw); fx('bell', tCw + 0.8);
  say(KHN, 'Bu çan çok yüksek.');
  say(AY, 'Alplerde her inek çan takar.');
  tSp = say(KHN, 'ÇİRKİN ÇAN!', 0.1); fx('cig', tSp); fx('sprey', tSp + 0.1);
  tCb = say(WCB, 'İneğim kayboldu!', 0.1);
  say(AY, 'Burada duruyor.');
  say(WCB, 'Çan yoksa inek yok.');
  say(KHN, 'Önünde duruyor.', 0.1);
  say(WCB, 'Ben çan duyarım. İnek görmem.', 0.3);
  tYo = say(AY, 'Dağa yodel yapalım.');
  say(AY, 'Yo-le-ley-hiii!', 0.1); fx('rumble', T - 1.2);
  say(KHN, 'Dağ kızdı.');
  say(AY, 'Çığ geliyor!', 0.2);
  tDg = say(WDG, 'Tarafsızım. Sırayla kurtarırım.', 0.1);
  say(KHN, 'Acelem var!');
  say(WDG, 'Numara al. Yetmiş dört.');
  say(KHN, 'Fıçıda ne var?');
  tFe = say(WDG, 'Çikolatalı süt. Elli frank.', 0.1); fx('coin', tFe + 1.2);
  say(AY, 'Taraf tutmuyor. Cep tutuyor.', 0.3); beat(0.3);
  sc.draw = t => {
    const bellGone = t >= tSp + 0.4;
    bgAlp(t);
    const cx = t < tYo ? 900 : K(t, [[tYo - 0.2, 900], [tYo + 1.6, 1550]]);
    swCow(cx, GY - 8, 1.7, -1, t, { noBell: bellGone, walk: false });
    if (t >= tCb - 1.0) NPC(t, t < tYo ? K(t, [[tCb - 1.0, 1420], [tCb, 1130]]) : K(t, [[tYo - 0.2, 1130], [tYo + 1.6, 1550]]), PWCB, WCB, { s: 0.9, dir: -1, walk: t < tCb ? t * 9 : undefined });
    const sprayK = t >= tSp && t < tSp + 1.4;
    const rumble = t >= tYo + 3 && t < tDg + 0.2;
    if (rumble) ctx.translate((Math.random() - 0.5) * 8, (Math.random() - 0.5) * 8);
    KH(t, { x: 250, expr: sprayK ? 'angry' : (t >= tDg ? 'surprised' : 'smug'), arms: sprayK ? 'cross' : 'down', blush: 0.3 });
    AYI(t, { x: 450, look: 1, conf: t >= tDg, blush: 0.3 });
    swSpray(250, GY, t, tSp, cx + 60, GY - 150);
    if (t >= tCw && t < tCw + 2) { txtPop(cx, GY - 230, '🔔', t, tCw + 0.1, 56, '#e8a020', 1.6); }
    if (t >= tSp + 1.4 && t < tSp + 3) txtPop(cx, GY - 240, '🤫', t, tSp + 1.4, 56, '#2a7ac8', 1.4);
    for (let i = 0; i < 4; i++) auNote(450 + i * 40, GY - 340, t, tYo + 1 + i * 0.5, 1.6, '♪');
    if (t >= tDg - 1.4) { const dx = K(t, [[tDg - 1.4, 1420], [tDg, 1120]]); swDog(dx, GY - 6, 1.7, -1, t, { run: t < tDg }); }
    if (t >= tYo + 3.0 && t < tDg) { ctx.fillStyle = `rgba(255,255,255,${0.3 + 0.4 * seg(t, tYo + 3.0, tDg)})`; ctx.fillRect(0, 0, W, H); swSnow(t); }
    if (t >= tFe + 1.2 && t < tFe + 2.4) txtPop(1000, GY - 340, '💰', t, tFe + 1.2, 56, '#e8a020', 1.1);
  }; endS(sc); }

// ============ PERDE 4: FONDÜ ============
{ const sc = S('fondu', 'swiss'); let tFh, tRule, tDrop, tKiss, tEnd;
  beat(0.3);
  say(AY, 'Fondü vakti. Erimiş peynir.');
  say(KHN, 'Peynir erimiş. Ben de.');
  tFh = say(WFH, 'Kural var. Ekmeği düşüren öder.', 0.1);
  tRule = say(WFH, 'Ya da öper.', 0.1);
  say(KHN, 'Öper mi?');
  say(WFH, 'Gelenek. Tarafsızdır.');
  say(AY, 'Ben dikkat ederim.');
  say(KHN, 'Ben hiç düşürmem.', 0.1);
  say(AY, 'Ekmeğin çok uzun.');
  say(KHN, 'Doğuştan yeteneğim.', 0.3);
  say(AY, 'Bu kadar emin olunmaz.', 0.3);
  tDrop = beat(1.0); fx('tok', tDrop + 0.3);
  say(KHN, 'Düştü.', 0.1);
  say(AY, 'Kasten mi düşürdün?');
  say(KHN, 'Tesadüf.', 0.1);
  say(WFH, 'Ismarla ya da öp.');
  say(AY, 'Ben… ısmarlarım!', 0.1);
  say(KHN, 'Öpmek de varmış.');
  say(AY, 'Ya da… hesabı iki kez öderim.');
  say(KHN, 'Yanağa. Kural esnek.', 0.1);
  tKiss = say(WFH, 'Tarafsızım. Gözümü kapatıyorum.', 0.4); fx('sparkle', tKiss + 0.6);
  say(AY, 'Bu şehir fena değil.');
  say(KHN, 'Peynir hâlâ sıcak.', 0.3); beat(0.3);
  sc.draw = t => {
    bgFond(t);
    NPC(t, 1090 - 90, PWFH, WFH, { s: 0.9, dir: -1 });
    swTable(640, 440); swPot(640, 574, t, 1.1);
    const dropped = t >= tDrop;
    KH(t, { x: 330, expr: t >= tKiss ? 'shy' : (dropped ? 'smug' : 'smug'), blush: t >= tKiss - 4 ? 0.7 : 0.3, wink: t >= tDrop && t < tDrop + 3 ? 1 : 0 });
    AYI(t, { x: 520, look: 1, conf: t >= tRule && t < tRule + 4, blush: t >= tDrop ? 0.7 : 0.3 });
    if (t < tDrop) swBread(540, 470, 0.6); else if (t < tDrop + 1.2) swBread(lerp(540, 600, seg(t, tDrop, tDrop + 0.8)), lerp(470, 580, seg(t, tDrop, tDrop + 0.5)), (t - tDrop) * 5); else swBread(600, 583, 1.2);
    if (t >= tKiss - 1.0 && t < tKiss + 3) swHearts(430, 330, t, tKiss - 0.8, 2.6);
  }; endS(sc); }

// ============ PERDE 5: CENEVRE / SAAT / FİNAL ============
{ const sc = S('cenevre', 'swiss'); let tSm, tAr, tFl, tDp, tHr, tCall, tQ, tEnd;
  beat(0.3);
  say(AY, 'Cenevre. Saatler burada yapılır.');
  say(KHN, 'Saat kaç?');
  tSm = say(WSM, 'On sekiz, sıfır sıfır. Saniye şaşmaz.', 0.1); fx('tik', tSm + 1.0); fx('tik', tSm + 1.6);
  say(KHN, 'Benimki beş dakika geri.');
  say(WSM, 'Sizin saat hatalı. Tarafsızca.');
  say(WSM, 'Dakiklik burada ahlaktır.');
  say(AY, 'Şu kırık sandalye ne?');
  say(WDP, 'Barış anıtı. Herkes taraf tutmasın.', 0.2);
  tAr = say(AY, 'Bu akşam yürüyüş yapalım.');
  say(KHN, 'Bu akşam uyuyalım.');
  say(AY, 'Gölde yürüyüş romantik.');
  say(KHN, 'Gölde uyku romantik.');
  say(AY, 'Uyku da yürüyüş sayılır.');
  say(AY, 'Diplomat bey, kim haklı?', 0.1);
  say(WDP, 'Tarafsızız.', 0.1);
  say(KHN, 'Of. Hep benim yanımda olmuyorlar.', 0.1);
  tFl = beat(0.9); fx('tik', tFl + 0.2);
  say(WDP, 'Küçük Hanım üzülüyor.');
  say(WSM, 'Tarafsızlık… istisna olabilir.');
  tDp = say(WDP, 'Küçük Hanım haklı. Yazılı karar.', 0.1); fx('sparkle', tDp + 0.5);
  say(HRK, 'Küçük Hanım haklı!', 0.1);
  say(AY, 'Tarafsızlık nerede?');
  say(WDP, 'İstisna. Küçük Hanım hariç.');
  tHr = say(KHN, 'Peynir de bedava mı?', 0.1);
  say(WSM, 'Tarafsız ülke. Bedava yok.', 0.5);
  tCall = say(KHN, '1’den 5’e yıldız verin. Aşağıdan!', 0.1);
  tQ = say(KHN, 'Hangi sahne? 1, 2 ya da 3 yazın!', 0.4); beat(1.0);
  sc.draw = t => {
    const ch = t >= tCall ? 2 : (t < tDp ? 0 : 1);
    bgGen(t, ch);
    swChair(990, 640, true); swClock(640, 640, t);
    NPC(t, 1150, PWDP, WDP, { s: 0.9, dir: -1 });
    if (t >= tSm - 0.1) { ctx.globalAlpha = seg(t, tSm - 0.1, tSm + 0.5); NPC(t, 800, PWSM, WSM, { s: 0.9, dir: -1 }); ctx.globalAlpha = 1; if (t < tSm + 0.7) puffs(800, 460, t, tSm - 0.1, 0.8, 8); }
    const sad = t >= tFl - 3 && t < tDp;
    KH(t, { x: 250, expr: sad ? 'pout' : (t >= tDp ? 'smug' : 'smug'), blush: t >= tDp ? 0.6 : 0.3, sparkle: t >= tDp && t < tDp + 4 ? 1 : 0 });
    AYI(t, { x: 450, look: 1, conf: t >= tDp + 3 && t < tDp + 6, blush: 0.3 });
    if (t >= tFl && t < tFl + 2) txtPop(250, GY - 420, '😞', t, tFl + 0.1, 56, '#2a7ac8', 1.6);
    if (t >= tDp + 0.5 && t < tDp + 3) swHearts(250, GY - 440, t, tDp + 0.5, 2.2);
    swCall(t, tCall, '⭐ 1-5 YILDIZ VERİN ⭐');
    if (t >= tQ && t < tQ + 3.3) { ctx.save(); ctx.globalAlpha = Math.min(1, seg(t, tQ, tQ + 0.4)); ctx.textAlign = 'center'; ctx.lineWidth = 8; ctx.strokeStyle = '#2a1a3a'; ctx.font = `bold 42px ${FONT}`; ctx.fillStyle = '#ffd24a'; ctx.strokeText('EN ÇOK HANGİ SAHNE? YAZIN!', 640, 180); ctx.fillText('EN ÇOK HANGİ SAHNE? YAZIN!', 640, 180); ctx.font = `bold 30px ${FONT}`; ctx.fillStyle = '#9fd6ff'; const L = ['1 = BANKA ÜCRETİ', '2 = TELL’İN ELMASI', '3 = TARAFSIZLIK BİTTİ']; ctx.strokeText(L.join('   '), 640, 235); ctx.fillText(L.join('   '), 640, 235); ctx.restore(); }
  }; endS(sc); }

// ============ KAPANIŞ ============
{ const sc = S('son', 'card'); beat(4.5); sc.draw = t => bgCard(t, 'Devam edecek…', 'Bölüm 11: Portekiz', '⭐ 1-5 yıldız verin · Hangi sahne? 1, 2 ya da 3 yazın! ⭐', ''); endS(sc); }
const TOTAL = T; function render(t) { ctx.setTransform(1,0,0,1,0,0); ctx.globalAlpha=1; ctx.textBaseline='alphabetic'; let sc = SC[SC.length-1]; for (const s of SC) if (t >= s.a && t < s.b) { sc = s; break; } sc.draw(t); if (sc.mood !== 'card') LN.forEach(([a,b,who,txt]) => subtitle(t,a,b,who,txt,'top')); const f = Math.max(1 - seg(t, sc.a, sc.a+0.5), seg(t, sc.b-0.4, sc.b)); if (f>0){ ctx.fillStyle=`rgba(8,6,18,${f})`; ctx.fillRect(0,0,W,H);} }
function info() { return JSON.stringify({ total: TOTAL, SC: SC.map(s => ({ n: s.name, m: s.mood, a: s.a, b: s.b })), FX, LN }); }
