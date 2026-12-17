// Çakal Ormanı — 60 sn animasyon. render(t) tek bir kareyi çizer.
const W = 1280, H = 720;
const cv = document.getElementById('c');
const ctx = cv.getContext('2d');
const FONT = '"DejaVu Sans", sans-serif';

// ---------- yardımcılar ----------
const clamp = (x, a, b) => Math.max(a, Math.min(b, x));
const lerp = (a, b, k) => a + (b - a) * k;
const seg = (t, a, b) => clamp((t - a) / (b - a), 0, 1);
const ease = k => { k = clamp(k, 0, 1); return k < .5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2; };
const rand = i => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
function hex(c) { return [parseInt(c.slice(1, 3), 16), parseInt(c.slice(3, 5), 16), parseInt(c.slice(5, 7), 16)]; }
function mix(a, b, k) { const A = hex(a), B = hex(b); return `rgb(${A.map((v, i) => Math.round(lerp(v, B[i], k))).join(',')})`; }
function ell(x, y, rx, ry, fill, rot = 0) { ctx.beginPath(); ctx.ellipse(x, y, Math.max(.1, rx), Math.max(.1, ry), rot, 0, Math.PI * 2); if (fill) { ctx.fillStyle = fill; ctx.fill(); } }
function line(pts, w, col) { ctx.beginPath(); ctx.moveTo(pts[0][0], pts[0][1]); for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i][0], pts[i][1]); ctx.lineWidth = w; ctx.strokeStyle = col; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.stroke(); }
function poly(pts, fill, stroke, sw) { ctx.beginPath(); ctx.moveTo(pts[0][0], pts[0][1]); for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i][0], pts[i][1]); ctx.closePath(); if (fill) { ctx.fillStyle = fill; ctx.fill(); } if (stroke) { ctx.lineWidth = sw || 2; ctx.strokeStyle = stroke; ctx.stroke(); } }
// talk: konuşma sırasında ağız açıklığı
function talkAmt(t, a, b) { if (t < a || t > b) return 0; const k = (t - a); return clamp(0.25 + 0.75 * Math.abs(Math.sin(k * 11) * Math.sin(k * 4.3 + 1)), 0, 1); }
function blinkAmt(t, seed) { const p = (t + seed * 1.7) % 3.7; return p < 0.12 ? 1 - Math.abs(p - 0.06) / 0.06 : 0; }

// ---------- arka plan ----------
function pine(x, base, h, col) {
  ctx.fillStyle = col;
  ctx.fillRect(x - h * 0.03, base - h * 0.25, h * 0.06, h * 0.25);
  for (let k = 0; k < 3; k++) {
    const y0 = base - h * (0.18 + k * 0.25), w = h * (0.32 - k * 0.07);
    poly([[x - w, y0], [x + w, y0], [x, y0 - h * 0.42]], col);
  }
}
function jackal(x, y, s, flip, eyeOn, col, howl) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s * flip, s);
  ctx.fillStyle = col;
  // kuyruk
  ctx.beginPath(); ctx.moveTo(-18, -8); ctx.quadraticCurveTo(-48, -6, -52, -26); ctx.quadraticCurveTo(-40, -14, -16, -18); ctx.fill();
  // oturan gövde
  ell(-4, -24, 22, 26, col, -0.25);
  ctx.fillRect(4, -30, 8, 30); ctx.fillRect(14, -30, 8, 30);
  // baş
  ctx.save(); ctx.translate(14, -52); ctx.rotate(howl ? -0.7 : 0);
  ell(0, 0, 13, 11, col);
  poly([[6, -4], [30, 2], [6, 7]], col);           // burun
  poly([[-9, -6], [-5, -26], [1, -8]], col);       // kulak
  poly([[0, -8], [6, -26], [9, -6]], col);
  if (eyeOn > 0) {
    ctx.shadowColor = '#ffd34a'; ctx.shadowBlur = 10;
    ell(6, -2, 3.2, 2.2 * eyeOn, '#ffe066');
    ctx.shadowBlur = 0;
  }
  ctx.restore();
  ctx.restore();
}
function drawForest(scroll, warm, jackals, t, noTrunks) {
  // gökyüzü
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, mix('#1a1333', '#f3cf9a', warm));
  g.addColorStop(0.55, mix('#4b2a52', '#eaa66a', warm));
  g.addColorStop(0.85, mix('#c0603c', '#d98a52', warm));
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  // ay / güneş
  ctx.shadowColor = mix('#fff2c8', '#ffd27a', warm); ctx.shadowBlur = 40;
  ell(1010 - scroll * 0.02, 140, 52, 52, mix('#fbf1d0', '#ffd890', warm));
  ctx.shadowBlur = 0;
  if (warm < 0.5) { ell(990 - scroll * 0.02, 128, 9, 9, 'rgba(200,190,160,0.5)'); ell(1025 - scroll * 0.02, 155, 6, 6, 'rgba(200,190,160,0.5)'); }
  // yıldızlar
  for (let i = 0; i < 40; i++) {
    const a = (1 - warm) * (0.4 + 0.6 * Math.abs(Math.sin(t * 2 + i)));
    ell((rand(i) * W * 1.2 - scroll * 0.03 + W * 2) % W, rand(i + 50) * 260, 1.5, 1.5, `rgba(255,250,230,${a})`);
  }
  // uzak tepeler
  ctx.fillStyle = mix('#2b1d3d', '#c98a5a', warm);
  ctx.beginPath(); ctx.moveTo(0, H);
  for (let x = 0; x <= W; x += 20) { const wx = x + scroll * 0.1; ctx.lineTo(x, 430 + Math.sin(wx * 0.004) * 40 + Math.sin(wx * 0.011) * 18); }
  ctx.lineTo(W, H); ctx.fill();
  // ağaç katmanları
  const layers = [
    { f: 0.25, sp: 70, base: 520, h: [150, 230], c: mix('#22172f', '#9a6a45', warm) },
    { f: 0.5, sp: 110, base: 575, h: [220, 320], c: mix('#170f22', '#6e4a2e', warm) },
  ];
  layers.forEach((L, li) => {
    const off = scroll * L.f, i0 = Math.floor(off / L.sp) - 2;
    for (let i = i0; i < i0 + W / L.sp + 4; i++) {
      const x = i * L.sp + rand(i + li * 97) * L.sp * 0.7 - off;
      pine(x, L.base + rand(i * 3 + li) * 20, lerp(L.h[0], L.h[1], rand(i + li * 31)), L.c);
    }
  });
  // çakallar (orta katman)
  if (jackals > 0.01) {
    const f = 0.62, sp = 150, off = scroll * f, i0 = Math.floor(off / sp) - 2;
    ctx.globalAlpha = jackals;
    for (let i = i0; i < i0 + W / sp + 4; i++) {
      if (rand(i * 7.3) < 0.35) continue;
      const x = i * sp + rand(i * 2.1) * 80 - off;
      const eye = 1 - blinkAmt(t, i);
      jackal(x, 600 + rand(i * 5) * 14, 1.1 + rand(i) * 0.3, rand(i * 9) > 0.5 ? 1 : -1, eye, '#0f0a16', rand(i * 11) > 0.75);
    }
    // çalı içinde parlayan gözler
    for (let i = 0; i < 9; i++) {
      const x = ((rand(i + 200) * W * 1.5 - scroll * 0.4) % (W + 100) + W + 100) % (W + 100) - 50;
      const y = 470 + rand(i + 300) * 110, e = 1 - blinkAmt(t, i + 9);
      ctx.shadowColor = '#ffcc33'; ctx.shadowBlur = 8;
      ell(x, y, 3, 2 * e, '#ffd84d'); ell(x + 12, y, 3, 2 * e, '#ffd84d');
      ctx.shadowBlur = 0;
    }
    ctx.globalAlpha = 1;
  }
  // sis
  const fg = ctx.createLinearGradient(0, 520, 0, 640);
  fg.addColorStop(0, 'rgba(255,255,255,0)'); fg.addColorStop(1, `rgba(${warm > .5 ? '255,230,190' : '180,160,210'},0.22)`);
  ctx.fillStyle = fg; ctx.fillRect(0, 520, W, 120);
  // zemin / patika
  const gg = ctx.createLinearGradient(0, 610, 0, H);
  gg.addColorStop(0, mix('#2a1f2c', '#8a6038', warm)); gg.addColorStop(1, mix('#140e18', '#5a3c22', warm));
  ctx.fillStyle = gg; ctx.fillRect(0, 610, W, H - 610);
  ctx.fillStyle = mix('#3e2f3a', '#b88a58', warm);
  ctx.beginPath(); ctx.ellipse(W / 2, 690, 900, 50, 0, 0, Math.PI * 2); ctx.fill();
  // ön çimenler
  const off = scroll, sp = 40, i0 = Math.floor(off / sp) - 1;
  for (let i = i0; i < i0 + W / sp + 3; i++) {
    const x = i * sp - off + rand(i) * 20, y = 625 + rand(i + 9) * 80;
    line([[x, y], [x - 4, y - 14]], 3, mix('#1c1426', '#6b4a28', warm));
    line([[x + 4, y], [x + 6, y - 12]], 3, mix('#1c1426', '#6b4a28', warm));
  }
  // ön plan ağaç gövdeleri
  if (!noTrunks) {
    const f = 1.4, sp2 = 520, off2 = scroll * f, j0 = Math.floor(off2 / sp2) - 1;
    for (let i = j0; i < j0 + W / sp2 + 3; i++) {
      if (rand(i * 13) < 0.4) continue;
      const x = i * sp2 + rand(i) * 200 - off2;
      ctx.fillStyle = mix('#0b0710', '#3e2716', warm);
      ctx.fillRect(x, 0, 46, H);
    }
  }
}

// ---------- MAŞA ----------
const M = { skin: '#f3c8a6', skinD: '#dda27e', hair: '#3a2217', hairH: '#5c3824', orange: '#f27a1c', orangeD: '#c65a0b', jeans: '#2c3756', dress: '#7b4a29', dressD: '#5a3318', tights: '#94603a', boot: '#2e1a0e', nail: '#ff7a10', lip: '#c4473b' };
function hand(x, y, r, nails, ang = 0) {
  ell(x, y, r, r * 0.95, M.skin);
  if (nails) { for (let k = -1; k <= 1; k++) { const a = ang + k * 0.5; ell(x + Math.cos(a) * r * 0.85, y + Math.sin(a) * r * 0.85, r * 0.32, r * 0.22, M.nail, a); } }
}
function limb(pts, w, col) { line(pts, w, col); }
const BROWS = [];
function drawMasha(o) {
  const { x, y, s, dir = 1, t = 0 } = o;
  const walk = o.walk, outfit = o.outfit || 'orange';
  const ph = walk == null ? 0 : walk;
  const sw = walk == null ? 0 : Math.sin(ph);
  ctx.save(); ctx.translate(x, y - (walk == null ? 0 : Math.abs(Math.cos(ph)) * 6)); ctx.scale(s * dir * 0.84, s * 0.84);
  const breathe = Math.sin(t * 2.2) * 1.5;
  // ---- bacaklar
  const hipY = -200, L = 200;
  const legs = [[-14, -sw * 0.35, true], [14, sw * 0.35, false]];
  legs.forEach(([hx, a, back]) => {
    const fx = hx + Math.sin(a) * L, fy = hipY + Math.cos(a) * L;
    const kx = hx + Math.sin(a) * L * 0.5, ky = hipY + Math.cos(a) * L * 0.5;
    if (outfit === 'orange') {
      limb([[hx, hipY], [fx, fy]], 30, back ? '#232c46' : M.jeans);
      ell(fx + 10, fy - 4, 20, 10, back ? '#2a1a10' : M.boot);
    } else {
      limb([[hx, hipY], [fx, fy]], 24, back ? '#55331e' : M.tights);
      limb([[lerp(kx, fx, 0.45), lerp(ky, fy, 0.45)], [fx, fy - 6]], 30, back ? '#2a180c' : M.boot);
      ell(fx + 10, fy - 4, 21, 10, back ? '#2a180c' : M.boot);
      line([[lerp(kx, fx, 0.42) - 15, lerp(ky, fy, 0.42)], [lerp(kx, fx, 0.42) + 15, lerp(ky, fy, 0.42)]], 5, '#1a0e06');
    }
  });
  // ---- arka kol
  const sleeve = outfit === 'orange' ? M.orangeD : M.dressD;
  const swing = walk == null ? 0 : -sw * 0.35;
  const armMode = o.arms || (walk == null ? 'down' : 'swing');
  if (armMode !== 'cross' && armMode !== 'hair') {
    const a = walk == null ? 0.08 : swing;
    const hx = -44 + Math.sin(-a) * 150, hy = -322 + Math.cos(-a) * 150;
    limb([[-44, -322], [hx, hy]], 22, sleeve);
    hand(hx, hy, 11, false);
  }
  // ---- saç arkası
  ctx.fillStyle = M.hair;
  ctx.beginPath(); ctx.moveTo(-60, -400); ctx.quadraticCurveTo(-74, -330, -58, -298); ctx.lineTo(58, -298); ctx.quadraticCurveTo(74, -330, 60, -400); ctx.closePath(); ctx.fill();
  // ---- gövde
  if (outfit === 'orange') {
    // kemer / pantolon üstü
    poly([[-42, -210], [42, -210], [44, -192], [-44, -192]], M.jeans);
    ctx.fillStyle = M.orange;
    ctx.beginPath(); ctx.moveTo(-50, -330 + breathe); ctx.quadraticCurveTo(-56, -260, -44, -200); ctx.lineTo(44, -200); ctx.quadraticCurveTo(56, -260, 50, -330 + breathe); ctx.quadraticCurveTo(0, -340, -50, -330 + breathe); ctx.fill();
    // yaka
    poly([[-16, -336], [0, -304], [-26, -318]], M.orangeD);
    poly([[16, -336], [0, -304], [26, -318]], M.orangeD);
    ell(0, -330, 10, 9, M.skin);
    for (let k = 0; k < 4; k++) ell(0, -295 + k * 24, 2.8, 2.8, '#fff1dc');
    line([[0, -302], [0, -202]], 1.5, M.orangeD);
    poly([[18, -290], [36, -290], [36, -272], [18, -272]], null, M.orangeD, 2);
  } else {
    ctx.fillStyle = M.dress;
    ctx.beginPath(); ctx.moveTo(-48, -330 + breathe); ctx.quadraticCurveTo(-54, -270, -42, -236);
    ctx.quadraticCurveTo(-70, -170, -78, -104); ctx.quadraticCurveTo(0, -94, 78, -104);
    ctx.quadraticCurveTo(70, -170, 42, -236); ctx.quadraticCurveTo(54, -270, 48, -330 + breathe); ctx.quadraticCurveTo(0, -340, -48, -330 + breathe); ctx.fill();
    line([[-42, -236], [42, -236]], 7, M.dressD);
    ell(0, -236, 6, 5, '#c9a46a');
    ell(0, -332, 15, 9, M.skin);
    ctx.strokeStyle = '#efe3cf'; ctx.lineWidth = 4; ctx.beginPath(); ctx.ellipse(0, -332, 18, 11, 0, 0, Math.PI); ctx.stroke();
    for (let k = 0; k < 3; k++) line([[-50 + k * 50, -200], [-60 + k * 60, -110]], 1.5, M.dressD);
  }
  // ---- boyun & baş
  ctx.fillStyle = M.skin; ctx.fillRect(-9, -350, 18, 22);
  const look = o.look == null ? 1 : o.look;      // -1 sol, 0 kamera, 1 sağ
  const tilt = o.tilt || 0;
  ctx.save(); ctx.translate(0, -392); ctx.rotate(tilt); ctx.scale(1.12, 1.12);
  ell(0, 0, 51, 53, M.skin);
  const fx = look * 9;
  // yanaklar
  ell(fx - 26, 18, 9, 6, 'rgba(240,120,110,0.35)'); ell(fx + 28, 18, 9, 6, 'rgba(240,120,110,0.35)');
  // gözler
  const expr = o.expr || 'grumpy';
  const bl = clamp(o.blink || 0, 0, 1);
  if (o.flush) ell(fx, 8, 46, 44, `rgba(255,60,40,${0.32 * o.flush})`);
  [[-19, -1], [21, 1]].forEach(([ex, side]) => {
    if (expr === 'laugh') {
      const cx = fx + ex, cy = 4;
      ctx.beginPath(); ctx.moveTo(cx - 10, cy + 3); ctx.quadraticCurveTo(cx, cy - 9, cx + 10, cy + 3); ctx.lineWidth = 3.4; ctx.strokeStyle = '#2a1810'; ctx.lineCap = 'round'; ctx.stroke();
      line([[cx + side * 10, cy + 1], [cx + side * 17, cy - 5]], 3.2, M.nail);
      BROWS.push([[cx - 10, cy - 18], [cx + 10, cy - 18]]);
      return;
    }
    const wink = (side === 1 && o.wink) ? o.wink : 0;
    const open = (expr === 'sleep' ? 0 : 1) * (1 - Math.max(bl, wink)) * (expr === 'grumpy' ? 0.75 : expr === 'surprised' ? 1.25 : 1);
    const cx = fx + ex, cy = 4;
    if (open > 0.08) {
      ell(cx, cy, 11.5, 9.5 * open, '#fffaf2');
      ell(cx + look * 2.5, cy + 1, 6.4, 6.4 * Math.min(1, open * 1.2), '#2a1810');
      ell(cx + look * 2.5 + 2, cy - 1.5, 2.2, 2.2, '#fff');
      if (o.sparkle) { sparkle(cx + look * 2.5 + 2, cy - 2, 6 * o.sparkle, 1); ell(cx + look * 2.5 - 2, cy + 3, 1.4, 1.4, '#fff'); }
    } else {
      ctx.beginPath(); ctx.moveTo(cx - 10, cy); ctx.quadraticCurveTo(cx, cy + 5, cx + 10, cy); ctx.lineWidth = 2.5; ctx.strokeStyle = '#2a1810'; ctx.stroke();
    }
    // turuncu göz kalemi + kanat
    ctx.beginPath();
    const top = cy - 8 * Math.max(open, 0.15);
    ctx.moveTo(cx - 11, cy); ctx.quadraticCurveTo(cx, top - 2, cx + 11 * side * (side ? 1 : 1), cy - 1);
    ctx.lineWidth = 3.4; ctx.strokeStyle = M.nail; ctx.lineCap = 'round'; ctx.stroke();
    const wx = side > 0 ? cx + 11 : cx - 11;
    line([[wx, cy - 1], [wx + side * 9, cy - 7]], 3.4, M.nail);
    // kaşlar
    let b1 = -17, b2 = -17;
    if (expr === 'grumpy') { b1 = side > 0 ? -12 : -19; b2 = side > 0 ? -19 : -12; }
    if (expr === 'smug') { b1 = side > 0 ? -20 : -16; b2 = side > 0 ? -23 : -16; }
    if (expr === 'pout') { b1 = side > 0 ? -14 : -20; b2 = side > 0 ? -20 : -14; }
    if (expr === 'angry') { b1 = side > 0 ? -6 : -21; b2 = side > 0 ? -21 : -6; }
    if (expr === 'surprised') { b1 = -25; b2 = -25; }
    if (expr === 'sleep' || expr === 'shy') { b1 = side > 0 ? -16 : -19; b2 = side > 0 ? -19 : -16; }
    if (expr === 'tense') { b1 = side > 0 ? -20 : -16; b2 = side > 0 ? -16 : -20; }
    BROWS.push([[cx - 10, cy + b1 + 1], [cx + 10, cy + b2 + 1]]);
  });
  // burun
  ctx.beginPath(); ctx.moveTo(fx + 3, 14); ctx.quadraticCurveTo(fx + 6, 20, fx + 1, 21); ctx.lineWidth = 2; ctx.strokeStyle = M.skinD; ctx.stroke();
  // ağız
  const talk = o.talk || 0, mx = fx + 2, my = 35;
  if (expr === 'laugh') {
    const bo = Math.abs(Math.sin(t * 16)) * 3;
    ctx.beginPath(); ctx.moveTo(mx - 15, my - 4); ctx.quadraticCurveTo(mx, my + 20 + bo, mx + 15, my - 4); ctx.closePath(); ctx.fillStyle = '#7a2420'; ctx.fill();
    ctx.fillStyle = '#fff'; ctx.fillRect(mx - 12, my - 4, 24, 4);
    ell(mx, my + 9 + bo * 0.5, 7, 3.5, '#e2706a');
  } else if (talk > 0.05) {
    ell(mx, my, 9 + talk * 3, 3 + talk * 8, '#7a2420');
    ell(mx, my + 2 + talk * 4, 6, 2.5 * talk, '#e2706a');
    ctx.lineWidth = 2.2; ctx.strokeStyle = M.lip; ctx.beginPath(); ctx.ellipse(mx, my, 9 + talk * 3, 3 + talk * 8, 0, 0, Math.PI * 2); ctx.stroke();
  } else if (expr === 'smug') {
    ctx.beginPath(); ctx.moveTo(mx - 10, my); ctx.quadraticCurveTo(mx, my + 6, mx + 12, my - 5); ctx.lineWidth = 3.5; ctx.strokeStyle = M.lip; ctx.stroke();
  } else if (expr === 'surprised' || expr === 'sleep') {
    ell(mx, my + 2, 5, expr === 'sleep' ? 3 : 6, '#7a2420');
  } else if (expr === 'shy') {
    ctx.beginPath(); ctx.moveTo(mx - 7, my + 1); ctx.quadraticCurveTo(mx, my + 5, mx + 7, my + 1); ctx.lineWidth = 3; ctx.strokeStyle = M.lip; ctx.stroke();
  } else if (expr === 'pout') {
    ell(mx, my, 6, 5, M.lip);
  } else {
    ctx.beginPath(); ctx.moveTo(mx - 10, my + 3); ctx.quadraticCurveTo(mx, my - 3, mx + 10, my + 3); ctx.lineWidth = 3.5; ctx.strokeStyle = M.lip; ctx.stroke();
  }
  // saç: tepe + kahkül + yan perçemler
  ctx.fillStyle = M.hair;
  ctx.beginPath();
  ctx.moveTo(-56, 10); ctx.quadraticCurveTo(-62, -60, 0, -64); ctx.quadraticCurveTo(62, -60, 56, 10);
  ctx.lineTo(48, 6); ctx.quadraticCurveTo(48, -8, 44, -13);
  // düz kesim kahkül
  for (let k = 0; k <= 8; k++) { const xx = 44 - k * 11; ctx.lineTo(xx, -13 + (k % 2) * 3); }
  ctx.quadraticCurveTo(-48, -8, -48, 6); ctx.closePath(); ctx.fill();
  BROWS.forEach(b => line(b, 3, M.hair)); BROWS.length = 0;
  ctx.strokeStyle = M.hairH; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.moveTo(-30, -52); ctx.quadraticCurveTo(-10, -60, 14, -54); ctx.stroke();
  // yan perçemler
  ctx.fillStyle = M.hair;
  ctx.beginPath(); ctx.moveTo(-56, 0); ctx.quadraticCurveTo(-60, 50, -50, 80); ctx.lineTo(-40, 76); ctx.quadraticCurveTo(-46, 40, -46, 0); ctx.fill();
  ctx.beginPath(); ctx.moveTo(56, 0); ctx.quadraticCurveTo(60, 50, 50, 80); ctx.lineTo(40, 76); ctx.quadraticCurveTo(46, 40, 46, 0); ctx.fill();
  if (o.blush) { ell(fx - 27, 20, 15, 9, `rgba(255,90,120,${0.55 * o.blush})`); ell(fx + 29, 20, 15, 9, `rgba(255,90,120,${0.55 * o.blush})`); [-27, 29].forEach(bx => { for (let k = 0; k < 3; k++) line([[fx + bx - 8 + k * 6, 24], [fx + bx - 5 + k * 6, 16]], 1.6, `rgba(220,60,90,${0.7 * o.blush})`); }); }
  if (o.sweat) { ctx.fillStyle = 'rgba(150,210,255,0.95)'; ctx.beginPath(); ctx.moveTo(60, -24 + o.sweat * 10); ctx.quadraticCurveTo(70, -6 + o.sweat * 10, 60, -2 + o.sweat * 10); ctx.quadraticCurveTo(50, -6 + o.sweat * 10, 60, -24 + o.sweat * 10); ctx.fill(); }
  // taç
  if (o.crown > 0) drawCrown(0, -60, 0.9 * o.crown, o.crown, -0.12);
  ctx.restore();
  // ---- ön kol
  if (armMode === 'hair') {
    const w = Math.sin(t * 7) * 6;
    limb([[-44, -322], [-92, -372], [-50 + w * 0.5, -430]], 22, sleeve);
    hand(-50 + w * 0.5, -432, 11, true, -Math.PI / 2);
    limb([[44, -322], [94, -374], [44 - w, -440]], 22, outfit === 'orange' ? M.orange : M.dress);
    hand(44 - w, -442, 11, true, -Math.PI / 2);
  } else if (armMode === 'eat') {
    const bob = Math.abs(Math.sin(t * 9)) * 6;
    limb([[44, -322], [78, -268], [36, -344 + bob]], 22, outfit === 'orange' ? M.orange : M.dress);
    toast(30, -352 + bob, 0.55, 0.35, 0.4);
    hand(36, -344 + bob, 11, true, Math.PI);
  } else if (armMode === 'cross') {
    limb([[-44, -320], [-30, -262], [40, -268]], 22, sleeve);
    limb([[44, -320], [52, -258], [-26, -274]], 22, outfit === 'orange' ? M.orange : M.dress);
    hand(44, -268, 11, true, 0); hand(-30, -276, 11, true, Math.PI);
  } else if (armMode === 'gesture') {
    const g = o.g == null ? 1 : o.g;
    const ex = lerp(52, 92, g), ey = lerp(-250, -262, g), hx = lerp(54, 104, g), hy = lerp(-180, -320, g);
    limb([[44, -322], [ex, ey], [hx, hy]], 22, outfit === 'orange' ? M.orange : M.dress);
    // açık avuç + parmaklar + turuncu oje
    ell(hx, hy, 13, 12, M.skin);
    for (let k = 0; k < 4; k++) {
      const a = -Math.PI / 2 - 0.6 + k * 0.38 + Math.sin(t * 8) * 0.05 * g;
      const px = hx + Math.cos(a) * 22, py = hy + Math.sin(a) * 22;
      line([[hx + Math.cos(a) * 8, hy + Math.sin(a) * 8], [px, py]], 7, M.skin);
      ell(px, py, 3.6, 2.6, M.nail, a);
    }
    line([[hx - 8, hy + 2], [hx - 20, hy - 6]], 7, M.skin); ell(hx - 20, hy - 6, 3.4, 2.4, M.nail, -2.7);
  } else if (armMode === 'hip') {
    limb([[44, -322], [88, -262], [48, -218]], 22, outfit === 'orange' ? M.orange : M.dress);
    hand(48, -218, 11, true, Math.PI);
  } else {
    const a = walk == null ? -0.08 : -swing;
    const hx = 44 + Math.sin(-a) * 150, hy = -322 + Math.cos(-a) * 150;
    limb([[44, -322], [hx, hy]], 22, outfit === 'orange' ? M.orange : M.dress);
    hand(hx, hy, 11, true, Math.PI / 2);
  }
  ctx.restore();
}

function drawCrown(x, y, s, alpha, rot) {
  ctx.save(); ctx.globalAlpha *= alpha; ctx.translate(x, y); ctx.rotate(rot || 0); ctx.scale(s, s);
  const g = ctx.createLinearGradient(0, -40, 0, 10); g.addColorStop(0, '#ffe680'); g.addColorStop(1, '#d19a1c');
  poly([[-34, 6], [-38, -30], [-20, -12], [0, -40], [20, -12], [38, -30], [34, 6]], g, '#9a6a0a', 2.5);
  ctx.fillStyle = '#b8860b'; ctx.fillRect(-34, 0, 68, 9);
  ell(0, -8, 5, 5, '#d0213a'); ell(-20, -2, 3.5, 3.5, '#2a7ad0'); ell(20, -2, 3.5, 3.5, '#2a7ad0');
  [[-38, -30], [0, -40], [38, -30]].forEach(p => ell(p[0], p[1], 4, 4, '#fff3b0'));
  ctx.restore();
}

// ---------- ÖKÜZ ----------
const OM = { mane1: '#c9771a', mane2: '#eaa83a' };
function mane(cx, cy, R, t, n = 22) {
  [[OM.mane1, 1.0], [OM.mane2, 0.82]].forEach(([c, k], li) => {
    ctx.fillStyle = c; ctx.beginPath();
    for (let i = 0; i <= n * 2; i++) {
      const a = i / (n * 2) * Math.PI * 2 + li * 0.15;
      const r = R * k * (i % 2 ? 0.78 : 1) * (1 + 0.04 * Math.sin(t * 6 + i));
      const px = cx + Math.cos(a) * r, py = cy + Math.sin(a) * r * 1.05;
      i ? ctx.lineTo(px, py) : ctx.moveTo(px, py);
    }
    ctx.closePath(); ctx.fill();
  });
}
// ---------- ortak: kullanıcının saç modeli (kısa yanlar, yana yatırılmış hacimli üst, alına düşen perçem) ----------
function slickHair(t) {
  // baş üstü y=-62, yarı genişlik 52 için: kısa yanlar (fade), yana taranmış hacimli üst, alına düşen perçem
  const fade = ctx.createLinearGradient(0, -56, 0, -6);
  fade.addColorStop(0, 'rgba(14,14,16,0.9)'); fade.addColorStop(1, 'rgba(14,14,16,0)');
  ctx.fillStyle = fade;
  [-1, 1].forEach(sd => { ctx.beginPath(); ctx.moveTo(sd * 46, -54); ctx.quadraticCurveTo(sd * 60, -28, sd * 53, -4); ctx.lineTo(sd * 45, -6); ctx.quadraticCurveTo(sd * 48, -30, sd * 36, -52); ctx.closePath(); ctx.fill(); });
  ctx.fillStyle = '#0e0e11';
  ctx.beginPath();
  ctx.moveTo(-40, -50);
  ctx.quadraticCurveTo(-52, -84, -26, -100);
  ctx.quadraticCurveTo(4, -116, 34, -104);
  // taranmış uçlar (sağa doğru)
  ctx.lineTo(52, -102); ctx.lineTo(46, -94); ctx.lineTo(62, -88); ctx.lineTo(54, -80); ctx.lineTo(64, -70); ctx.lineTo(55, -64);
  ctx.quadraticCurveTo(60, -48, 54, -38);
  ctx.quadraticCurveTo(48, -52, 40, -56);
  ctx.quadraticCurveTo(46, -40, 36, -18);          // perçem ucu
  ctx.quadraticCurveTo(30, -42, 18, -58);
  ctx.quadraticCurveTo(-10, -64, -40, -50);
  ctx.closePath(); ctx.fill();
  ctx.lineCap = 'round';
  for (let k = 0; k < 6; k++) {
    ctx.beginPath(); ctx.moveTo(-36 + k * 5, -62 - k * 6); ctx.quadraticCurveTo(4 + k * 4, -104 + k * 2, 52 - k * 2, -86 + k * 4);
    ctx.lineWidth = 2.2; ctx.strokeStyle = k % 2 ? '#2a2b33' : '#3c3e4a'; ctx.stroke();
  }
  ctx.beginPath(); ctx.moveTo(14, -80); ctx.quadraticCurveTo(44, -60, 36, -20); ctx.lineWidth = 2.6; ctx.strokeStyle = '#33343e'; ctx.stroke();
  ctx.beginPath(); ctx.moveTo(-41, -50); ctx.quadraticCurveTo(-44, -62, -38, -74); ctx.lineWidth = 1.8; ctx.strokeStyle = 'rgba(225,205,185,0.55)'; ctx.stroke();
}

// ---------- ÖKÜZ (siyah dar jean, siyah bot, beyaz açık gömlek, siyah deri ceket, dövmeler, taç) ----------
const O = { fur: '#6d4a32', furD: '#4c3222', muz: '#d9b192', horn: '#efe5cf', leather: '#1c1c21', leatherH: '#3b3b44', shirt: '#f3f3ef', shirtD: '#cfcfc8', jeans: '#25252c', jeansD: '#18181d', boot: '#0b0b0b', ink: '#1f3a52' };
function tattooText(txt, x, y, size, dir, col) {
  ctx.save(); ctx.translate(x, y); ctx.scale(dir, 1);
  ctx.font = `bold ${size}px ${FONT}`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillStyle = col; ctx.fillText(txt, 0, 0);
  ctx.restore();
}
function lionTattoo(x, y, r, dir, bg) {
  const ink = '#1a2833';
  ctx.save(); ctx.translate(x, y); ctx.scale(dir, 1);
  ctx.beginPath();
  for (let i = 0; i <= 28; i++) { const a = i / 28 * Math.PI * 2, rr = r * (i % 2 ? 0.74 : 1); const px = Math.cos(a) * rr, py = Math.sin(a) * rr * 1.08; i ? ctx.lineTo(px, py) : ctx.moveTo(px, py); }
  ctx.closePath(); ctx.fillStyle = ink; ctx.fill();
  for (let i = 0; i < 14; i++) { const a = i / 14 * Math.PI * 2; line([[Math.cos(a) * r * 0.62, Math.sin(a) * r * 0.66], [Math.cos(a) * r * 0.86, Math.sin(a) * r * 0.9]], Math.max(0.8, r * 0.05), bg); }
  ell(-r * 0.4, -r * 0.5, r * 0.15, r * 0.15, ink);
  ell(r * 0.4, -r * 0.5, r * 0.15, r * 0.15, ink);
  ell(0, r * 0.06, r * 0.5, r * 0.58, bg);
  ell(-r * 0.2, -r * 0.12, r * 0.1, r * 0.06, ink, 0.25); ell(r * 0.2, -r * 0.12, r * 0.1, r * 0.06, ink, -0.25);
  line([[-r * 0.32, -r * 0.24], [-r * 0.08, -r * 0.18]], Math.max(0.8, r * 0.06), ink); line([[r * 0.32, -r * 0.24], [r * 0.08, -r * 0.18]], Math.max(0.8, r * 0.06), ink);
  line([[0, -r * 0.1], [0, r * 0.18]], Math.max(0.8, r * 0.05), ink);
  poly([[-r * 0.14, r * 0.16], [r * 0.14, r * 0.16], [0, r * 0.28]], ink);
  ctx.beginPath(); ctx.moveTo(-r * 0.2, r * 0.38); ctx.quadraticCurveTo(0, r * 0.3, 0, r * 0.28); ctx.quadraticCurveTo(0, r * 0.3, r * 0.2, r * 0.38); ctx.lineWidth = Math.max(0.8, r * 0.05); ctx.strokeStyle = ink; ctx.stroke();
  ctx.restore();
}
function laurel(x, y, w, col) {
  ctx.strokeStyle = col; ctx.fillStyle = col; ctx.lineWidth = 1.5;
  [-1, 1].forEach(sd => {
    ctx.beginPath(); ctx.moveTo(x, y); ctx.quadraticCurveTo(x + sd * w * 0.5, y + 2, x + sd * w, y - 6); ctx.stroke();
    for (let k = 1; k <= 4; k++) { const px = x + sd * w * k / 4.6, py = y - (k * k) * 0.35; ell(px, py - 2, 3.2, 1.6, col, sd * -0.6); ell(px, py + 2, 3.2, 1.6, col, sd * 0.6); }
  });
}
function drawOx(o) {
  const { x, y, s, dir = 1, t = 0 } = o;
  const walk = o.walk, ph = walk == null ? 0 : walk, sw = walk == null ? 0 : Math.sin(ph);
  const laugh = o.laugh || 0;
  ctx.save(); ctx.translate(x, y - (walk == null ? 0 : Math.abs(Math.cos(ph)) * 8)); ctx.scale(s * dir, s);
  ctx.rotate(walk == null ? 0 : Math.sin(ph) * 0.03);
  const hipY = -215, L = 215;
  [[-20, -sw * 0.38, true], [20, sw * 0.38, false]].forEach(([hx, a, back]) => {
    const fx = hx + Math.sin(a) * L, fy = hipY + Math.cos(a) * L;
    limb([[hx, hipY], [fx, fy - 30]], 34, back ? O.jeansD : O.jeans);
    line([[hx + 8, hipY + 10], [lerp(hx, fx, 0.6) + 8, lerp(hipY, fy, 0.6)]], 1.5, '#3a3a44');
    const bx = lerp(hx, fx, 0.68), by = lerp(hipY, fy, 0.68);
    limb([[bx, by], [fx, fy - 12]], 42, back ? '#050505' : O.boot);
    ell(fx + 14, fy - 10, 29, 13, back ? '#050505' : O.boot);
    ctx.fillStyle = '#2a2a2a'; ctx.fillRect(fx - 14, fy - 4, 22, 6);
    line([[bx - 17, by + 10], [bx + 17, by + 14]], 5, '#3a3a3a');
    ell(bx + 13, by + 13, 5, 4, '#c8c8c8');
  });
  const a0 = walk == null ? 0.12 : -sw * 0.3;
  {
    const hx = -74 + Math.sin(-a0) * 160, hy = -350 + Math.cos(-a0) * 160;
    limb([[-74, -350], [hx, hy]], 36, '#141418'); ell(hx, hy, 15, 15, O.furD);
  }
  // gövde kürkü
  ctx.fillStyle = O.fur;
  ctx.beginPath(); ctx.moveTo(-80, -362); ctx.quadraticCurveTo(-88, -280, -64, -212); ctx.lineTo(64, -212); ctx.quadraticCurveTo(88, -280, 80, -362); ctx.quadraticCurveTo(0, -378, -80, -362); ctx.fill();
  ell(0, -245, 40, 30, '#7d573c');
  // dövmeler: göğüste "veni vidi vici" + defne, kalp "ANNE", alevler
  tattooText('veni vidi vici', 0, -348, 8.5, dir, '#16222c');
  laurel(0, -337, 20, '#16222c');
  lionTattoo(0, -296, 21, dir, O.fur);
  ctx.strokeStyle = O.ink; ctx.lineWidth = 3;
  for (let k = 0; k < 4; k++) { ctx.beginPath(); ctx.moveTo(-24 + k * 16, -220); ctx.quadraticCurveTo(-34 + k * 16, -245, -20 + k * 16, -268 + (k % 2) * 8); ctx.stroke(); }
  ell(0, -240, 3, 4, '#4a2e1c');
  // beyaz gömlek, düğmeler göbeğe kadar açık
  poly([[-80, -362], [-38, -366], [-8, -230], [-64, -212], [-88, -280]], O.shirt);
  poly([[80, -362], [38, -366], [8, -230], [64, -212], [88, -280]], O.shirt);
  line([[-38, -366], [-8, -232]], 2, O.shirtD); line([[38, -366], [8, -232]], 2, O.shirtD);
  for (let k = 0; k < 4; k++) { const yy = -340 + k * 30; ell(lerp(-38, -8, (yy + 366) / 136) - 6, yy, 3, 3, '#e2e2dc'); }
  poly([[-38, -366], [-50, -362], [-34, -332]], '#ffffff', O.shirtD, 1.5); poly([[38, -366], [50, -362], [34, -332]], '#ffffff', O.shirtD, 1.5);
  // siyah deri ceket
  poly([[-84, -364], [-52, -370], [-38, -300], [-54, -210], [-72, -210], [-92, -280]], O.leather);
  poly([[84, -364], [52, -370], [38, -300], [54, -210], [72, -210], [92, -280]], O.leather);
  poly([[-52, -370], [-32, -340], [-44, -312]], O.leatherH); poly([[52, -370], [32, -340], [44, -312]], O.leatherH);
  line([[-46, -300], [-58, -214]], 2, '#9a9aa6'); line([[46, -300], [58, -214]], 2, '#9a9aa6');
  ell(-66, -260, 3, 3, '#c0c0c8'); ell(66, -260, 3, 3, '#c0c0c8');
  poly([[-64, -218], [64, -218], [66, -200], [-66, -200]], '#111');
  poly([[-14, -222], [14, -222], [14, -196], [-14, -196]], '#cfcfd6', '#8a8a92', 2);
  ctx.fillStyle = O.fur; ctx.fillRect(-26, -392, 52, 30);
  // baş
  const lt = (laugh > 0 ? -0.22 * laugh + Math.sin(t * 30) * 0.05 * laugh : 0) + (o.tilt || 0);
  ctx.save(); ctx.translate(0, -430); ctx.rotate(lt);
  const fx = (o.look == null ? 1 : o.look) * 8;
  [-1, 1].forEach(sd => {
    ctx.fillStyle = O.horn; ctx.beginPath();
    ctx.moveTo(sd * 36, -40); ctx.quadraticCurveTo(sd * 82, -46, sd * 96, -88); ctx.quadraticCurveTo(sd * 72, -58, sd * 40, -24); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = '#c9bc9e'; ctx.lineWidth = 2; ctx.stroke();
  });
  ell(-62, -14, 22, 10, O.fur, 0.3); ell(62, -14, 22, 10, O.fur, -0.3);
  ell(-62, -14, 13, 5, '#d99a8a', 0.3); ell(62, -14, 13, 5, '#d99a8a', -0.3);
  ell(0, -4, 52, 58, O.fur);
  ell(fx, 34, 46, 32, O.muz);
  if (o.blush) { ell(fx - 40, 14, 14, 8, `rgba(255,110,130,${0.7 * o.blush})`); ell(fx + 40, 14, 14, 8, `rgba(255,110,130,${0.7 * o.blush})`); }
  ell(fx - 16, 26, 7, 5, '#5a3a2a'); ell(fx + 16, 26, 7, 5, '#5a3a2a');
  if (laugh > 0.05 || (o.talk || 0) > 0.05) {
    const op = Math.max(laugh * (0.7 + 0.3 * Math.abs(Math.sin(t * 18))), o.talk || 0);
    ell(fx, 50, 22, 4 + op * 14, '#5a1c18');
    ell(fx, 54 + op * 6, 12, 4 * op, '#e07a76');
    ctx.fillStyle = '#ffffff'; ctx.beginPath(); ctx.roundRect(fx - 15, 45 - op * 3, 30, 6, 2); ctx.fill();
  } else {
    ctx.beginPath(); ctx.moveTo(fx - 18, 48); ctx.quadraticCurveTo(fx, 60, fx + 20, 46); ctx.lineWidth = 3.5; ctx.strokeStyle = '#5a3a2a'; ctx.stroke();
  }
  // gözler (keskin bakış) + kaşlar
  const bl = o.blink || 0;
  [-1, 1].forEach(sd => {
    const cx = fx + sd * 20, cy = -10;
    ell(cx, cy, 10, 7 * (1 - bl) + 0.5, '#fffaf0');
    if (bl < 0.6) { ell(cx + 2, cy, 5, 5 * (1 - bl), '#6b7a2a'); ell(cx + 2, cy, 2.4, 2.4, '#111'); }
    const cf = o.confused ? (sd > 0 ? 9 : 2) : 0;
    line([[cx - 13, cy - 13 + (sd < 0 ? 0 : 3) - (laugh ? 5 : 0) - cf], [cx + 13, cy - 13 + (sd < 0 ? 3 : 0) - (laugh ? 5 : 0) - cf]], 6, '#111');
  });
  slickHair(t);
  drawCrown(4, -114, 0.8, 1, 0.08);
  ctx.restore();
  if (o.arms === 'scratch') {
    const w = Math.sin(t * 26) * 5;
    limb([[74, -350], [128, -410], [62 + w, -508]], 36, O.leather);
    ell(62 + w, -512, 16, 16, O.fur);
    ell(56 + w, -518, 2, 2, O.ink); ell(64 + w, -520, 2, 2, O.ink);
  } else if (o.arms === 'wave') {
    const w = Math.sin(t * 10) * 0.25;
    limb([[74, -350], [118, -300], [130 + w * 30, -400]], 36, O.leather);
    ell(130 + w * 30, -408, 16, 16, O.fur);
    ell(124 + w * 30, -414, 2, 2, O.ink); ell(132 + w * 30, -416, 2, 2, O.ink);
  } else if (walk == null || o.arms === 'belt') {
    limb([[74, -350], [104, -278], [40, -226]], 36, O.leather); ell(40, -226, 15, 14, O.fur);
    ell(46, -232, 2, 2, O.ink); ell(52, -226, 2, 2, O.ink);
  } else {
    const hx = 74 + Math.sin(sw * 0.3) * 160, hy = -350 + Math.cos(sw * 0.3) * 160;
    limb([[74, -350], [hx, hy]], 36, O.leather); ell(hx, hy, 15, 15, O.fur);
  }
  ctx.restore();
}

// ---------- KOCA AYI (siyah çizgili takım, beyaz gömlek, taç) ----------
const B = { fur: '#7a5233', furD: '#5a3a22', muz: '#d9b58c', suit: '#141418', suitH: '#23232b', stripe: 'rgba(205,205,215,0.32)', shirt: '#f6f6f2', shirtD: '#d4d4cc', shoe: '#0a0a0a' };
function stripes(x0, x1, y0, y1, gap = 9) { for (let xx = x0; xx <= x1; xx += gap) line([[xx, y0], [xx, y1]], 1.1, B.stripe); }
function drawBear(o) {
  const { x, y, s, dir = 1, t = 0 } = o;
  ctx.save(); ctx.translate(x, y); ctx.scale(s * dir, s);
  const br = Math.sin(t * 2) * 2;
  // pantolon + ayakkabı
  [[-26, true], [26, false]].forEach(([hx, back]) => {
    limb([[hx, -210], [hx * 1.05, -18]], 44, back ? '#0e0e12' : B.suit);
    line([[hx - 8, -205], [hx * 1.05 - 8, -24]], 1.1, B.stripe); line([[hx + 8, -205], [hx * 1.05 + 8, -24]], 1.1, B.stripe);
    ell(hx * 1.05 + 10, -10, 30, 13, B.shoe);
    ell(hx * 1.05 + 4, -15, 12, 3, 'rgba(255,255,255,0.18)');
  });
  // arka kol (cepte)
  limb([[-80, -352], [-92, -280], [-64, -222]], 36, '#101014');
  // ceket gövde
  ctx.save();
  ctx.beginPath(); ctx.moveTo(-86, -362 + br); ctx.quadraticCurveTo(-98, -280, -74, -190); ctx.lineTo(74, -190); ctx.quadraticCurveTo(98, -280, 86, -362 + br); ctx.quadraticCurveTo(0, -378, -86, -362 + br); ctx.closePath();
  ctx.fillStyle = B.suit; ctx.fill(); ctx.clip(); stripes(-96, 96, -380, -188); ctx.restore();
  // beyaz gömlek, yakası açık: göğüste "veni vidi vici" + aslan dövmesi
  poly([[-50, -372], [50, -372], [0, -242]], B.shirt);
  poly([[-34, -370], [34, -370], [0, -264]], B.fur);
  tattooText('veni vidi vici', 0, -356, 8, dir, '#16222c');
  lionTattoo(0, -324, 15, dir, B.fur);
  ell(0, -256, 2.6, 2.6, '#ddd');
  poly([[-34, -374], [-58, -368], [-40, -338]], '#ffffff', B.shirtD, 1.5);
  poly([[34, -374], [58, -368], [40, -338]], '#ffffff', B.shirtD, 1.5);
  // yakalar (revers)
  poly([[-50, -372], [-72, -340], [-52, -330], [-6, -242], [-18, -242]], B.suitH);
  poly([[50, -372], [72, -340], [52, -330], [6, -242], [18, -242]], B.suitH);
  line([[-50, -372], [-6, -242]], 1.5, '#000'); line([[50, -372], [6, -242]], 1.5, '#000');
  // düğmeler, mendil cebi
  ell(-10, -244, 4.5, 4.5, '#050505'); ell(-10, -216, 4.5, 4.5, '#050505');
  poly([[42, -316], [66, -316], [62, -326], [52, -332], [46, -326]], '#ffffff');
  line([[40, -316], [68, -316]], 2, '#050505');
  line([[-70, -232], [-40, -232]], 2, '#050505');
  // baş
  const bla = o.laugh || 0;
  ctx.save(); ctx.translate(0, -428); ctx.rotate(bla ? -0.18 * bla + Math.sin(t * 30) * 0.05 * bla : 0);
  ell(-46, -46, 22, 22, B.fur); ell(46, -46, 22, 22, B.fur);
  ell(-46, -46, 12, 12, B.furD); ell(46, -46, 12, 12, B.furD);
  ell(0, 0, 64, 60, B.fur);
  const fx = (o.look == null ? 1 : o.look) * 8;
  ell(fx, 22, 34, 26, B.muz);
  if (o.blush) { ell(fx - 38, 6, 13, 8, `rgba(255,110,130,${0.7 * o.blush})`); ell(fx + 38, 6, 13, 8, `rgba(255,110,130,${0.7 * o.blush})`); }
  ctx.fillStyle = '#24160e'; ctx.beginPath(); ctx.moveTo(fx - 13, 8); ctx.quadraticCurveTo(fx, 2, fx + 13, 8); ctx.quadraticCurveTo(fx, 24, fx - 13, 8); ctx.fill();
  ell(fx - 4, 7, 4, 2, 'rgba(255,255,255,0.4)');
  const bl = o.blink || 0;
  [-22, 22].forEach(ex => {
    if (bla > 0.3) { ctx.beginPath(); ctx.moveTo(fx + ex - 9, -10); ctx.quadraticCurveTo(fx + ex, -22, fx + ex + 9, -10); ctx.lineWidth = 3.6; ctx.strokeStyle = '#1a100a'; ctx.stroke(); line([[fx + ex - 11, -34], [fx + ex + 11, -36]], 5, '#111'); return; }
    ell(fx + ex, -14, 7, 7 * (1 - bl) + 0.5, '#1a100a');
    if (bl < 0.5) ell(fx + ex + 2, -16, 2, 2, '#fff');
    const cf = o.confused ? (ex > 0 ? 9 : 2) : 0;
    line([[fx + ex - 11, -29 - (ex > 0 ? 3 : 0) - cf], [fx + ex + 11, -30 - (ex > 0 ? 5 : 0) - cf]], 5, '#111');
  });
  const talk = o.talk || 0;
  if (bla > 0.05) { const op = 0.7 + 0.3 * Math.abs(Math.sin(t * 18)); ell(fx, 38, 18, 6 + op * 12, '#4a1c14'); ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.roundRect(fx - 13, 30 - op * 2, 26, 5, 2); ctx.fill(); ell(fx, 44 + op * 5, 9, 4, '#d8706a'); }
  else if (talk > 0.05) { ell(fx, 34, 12, 3 + talk * 9, '#4a1c14'); ell(fx, 37 + talk * 4, 7, 2.5 * talk, '#d8706a'); }
  else { ctx.beginPath(); ctx.moveTo(fx - 14, 32); ctx.quadraticCurveTo(fx, 42, fx + 14, 30); ctx.lineWidth = 3; ctx.strokeStyle = '#3a2216'; ctx.stroke(); }
  ctx.save(); ctx.translate(0, 4); ctx.scale(1.2, 1.08); slickHair(t); drawCrown(4, -114, 0.8, 1, 0.08); ctx.restore();
  ctx.restore();
  if (o.arms === 'scratch') {
    const w = Math.sin(t * 26) * 5;
    limb([[80, -352], [138, -430], [70 + w, -520]], 36, B.suit);
    limb([[104 + w * 0.4, -486], [96 + w * 0.6, -500]], 34, B.shirt);
    ell(70 + w, -524, 16, 16, B.fur);
    ctx.restore(); return;
  }
  if (o.arms === 'wave') {
    const w = Math.sin(t * 9) * 0.3;
    limb([[80, -352], [146, -420], [122 + w * 60, -520]], 36, B.suit);
    limb([[128 + w * 50, -496], [126 + w * 54, -506]], 34, B.shirt);
    ell(122 + w * 60, -530, 18, 18, B.fur);
    ctx.restore(); return;
  }
  if (o.arms === 'mask') {
    limb([[80, -352], [138, -310], [190, -338]], 36, B.suit);
    limb([[172, -330], [180, -334]], 34, B.shirt);
    skiMask(214, -372, 1);
    ell(194, -340, 16, 16, B.fur);
    ctx.restore(); return;
  }
  // ön kol: zarif jest, beyaz manşet, altın saat
  const g = o.g || 0;
  const ex = lerp(100, 116, g), ey = lerp(-270, -290, g), hx = lerp(84, 140, g), hy = lerp(-196, -330, g);
  limb([[80, -352], [ex, ey], [hx, hy]], 36, B.suit);
  limb([[lerp(ex, hx, 0.8), lerp(ey, hy, 0.8)], [lerp(ex, hx, 0.86), lerp(ey, hy, 0.86)]], 34, B.shirt);
  limb([[lerp(ex, hx, 0.88), lerp(ey, hy, 0.88)], [lerp(ex, hx, 0.92), lerp(ey, hy, 0.92)]], 30, '#e0b84a');
  ell(hx, hy, 16, 16, B.fur);
  ctx.restore();
}

// ---------- nesneler ----------
function toast(x, y, s, rot, bite) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot || 0); ctx.scale(s, s);
  ctx.fillStyle = '#b8742c'; ctx.beginPath(); ctx.roundRect(-60, -40, 120, 80, 16); ctx.fill();
  ctx.fillStyle = '#e8b464'; ctx.beginPath(); ctx.roundRect(-52, -32, 104, 64, 12); ctx.fill();
  for (let k = -2; k <= 2; k++) line([[-46, k * 13 - 6], [46, k * 13 + 6]], 4, 'rgba(120,64,20,0.55)');
  ctx.fillStyle = '#ffd34d'; ctx.beginPath(); ctx.moveTo(-60, 30); ctx.quadraticCurveTo(-50, 52, -40, 34); ctx.quadraticCurveTo(-30, 50, -18, 36); ctx.lineTo(-18, 30); ctx.fill();
  if (bite) { ctx.globalCompositeOperation = 'destination-out'; [-26, 0, 26].forEach(by => ell(64, by, 18 * bite + 6, 18 * bite + 6, '#000')); ctx.globalCompositeOperation = 'source-over'; }
  ctx.restore();
}
function skiMask(x, y, s) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.fillStyle = '#121216'; ctx.beginPath(); ctx.moveTo(-32, 50); ctx.quadraticCurveTo(-38, -40, 0, -48); ctx.quadraticCurveTo(38, -40, 32, 50); ctx.closePath(); ctx.fill();
  ell(0, -50, 9, 7, '#121216');
  ctx.fillStyle = '#f2e6d2'; ctx.beginPath(); ctx.roundRect(-24, -16, 48, 14, 7); ctx.fill();
  ell(0, 18, 10, 6, '#f2e6d2');
  for (let k = 0; k < 4; k++) line([[-28, 34 + k * 4], [28, 34 + k * 4]], 1.2, '#2a2a33');
  ctx.restore();
}

// ---------- efektler ----------
function sparkle(x, y, r, a) {
  ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.fillStyle = '#fff6c8';
  ctx.shadowColor = '#ffe27a'; ctx.shadowBlur = 12;
  ctx.beginPath(); ctx.moveTo(0, -r); ctx.quadraticCurveTo(0, 0, r, 0); ctx.quadraticCurveTo(0, 0, 0, r); ctx.quadraticCurveTo(0, 0, -r, 0); ctx.quadraticCurveTo(0, 0, 0, -r); ctx.fill();
  ctx.restore();
}
function sparkles(cx, cy, spread, k, seed) {
  for (let i = 0; i < 14; i++) {
    const a = rand(i + seed) * Math.PI * 2, d = spread * (0.3 + rand(i + seed + 40) * 0.9) * (0.4 + k);
    const life = Math.sin(clamp(k * 1.2 - rand(i + seed + 80) * 0.2, 0, 1) * Math.PI);
    sparkle(cx + Math.cos(a) * d, cy + Math.sin(a) * d * 0.8, 8 + rand(i + seed) * 12, life);
  }
}
function smoke(cx, cy, k) {
  for (let i = 0; i < 26; i++) {
    const a = rand(i + 500) * Math.PI * 2, d = 40 + rand(i + 600) * 190 * ease(k);
    const r = (40 + rand(i + 700) * 70) * (0.4 + k);
    const al = Math.sin(clamp(k, 0, 1) * Math.PI) * 0.92;
    ell(cx + Math.cos(a) * d, cy + Math.sin(a) * d * 0.9 - k * 40, r, r, `rgba(${235 - i % 3 * 15},${230 - i % 3 * 15},${240 - i % 3 * 10},${al})`);
  }
}
function bubbles(cx, cy, t, t0) {
  for (let i = 0; i < 16; i++) {
    const st = t0 + rand(i + 900) * 3;
    if (t < st) continue;
    const age = t - st, life = 2.6;
    if (age > life) continue;
    const bx = cx + (rand(i + 910) - 0.5) * 520 + Math.sin(age * 3 + i) * 14;
    const by = cy + 160 - age * 120;
    const r = 10 + rand(i + 920) * 22;
    const a = Math.sin(age / life * Math.PI);
    ctx.save(); ctx.globalAlpha = a;
    ctx.beginPath(); ctx.arc(bx, by, r, 0, Math.PI * 2);
    const g = ctx.createRadialGradient(bx - r * 0.3, by - r * 0.3, r * 0.1, bx, by, r);
    g.addColorStop(0, 'rgba(255,255,255,0.35)'); g.addColorStop(0.7, 'rgba(200,230,255,0.08)'); g.addColorStop(1, 'rgba(255,200,255,0.5)');
    ctx.fillStyle = g; ctx.fill(); ctx.lineWidth = 2; ctx.strokeStyle = 'rgba(255,255,255,0.7)'; ctx.stroke();
    ell(bx - r * 0.35, by - r * 0.4, r * 0.22, r * 0.13, 'rgba(255,255,255,0.9)', -0.6);
    ctx.restore();
  }
}
function laughText(x, y, txt, t, t0, size = 34) {
  const age = t - t0; if (age < 0 || age > 1.3) return;
  const a = Math.sin(age / 1.3 * Math.PI);
  ctx.save(); ctx.globalAlpha = a; ctx.translate(x, y - age * 50); ctx.rotate(Math.sin(t0 * 7) * 0.2);
  ctx.font = `bold ${size}px ${FONT}`; ctx.textAlign = 'center';
  ctx.lineWidth = 6; ctx.strokeStyle = '#3a2208'; ctx.strokeText(txt, 0, 0);
  ctx.fillStyle = '#ffd24a'; ctx.fillText(txt, 0, 0);
  ctx.restore();
}

// ---------- altyazı ----------
const SPK = { 'MAŞA': '#ff9a3c', 'ÖKÜZ': '#ffd24a', 'KOCA AYI': '#f1e2c2' };
function wrap(txt, maxW) {
  const words = txt.split(' '), out = []; let cur = '';
  words.forEach(w => { const tryL = cur ? cur + ' ' + w : w; if (ctx.measureText(tryL).width > maxW && cur) { out.push(cur); cur = w; } else cur = tryL; });
  if (cur) out.push(cur); return out;
}
function subtitle(t, a, b, who, txt, pos) {
  if (t < a || t > b) return;
  const al = Math.min(seg(t, a, a + 0.15), 1 - seg(t, b - 0.15, b));
  ctx.save(); ctx.globalAlpha = al;
  ctx.font = `bold 38px ${FONT}`;
  const lines = wrap(txt, 1060);
  const lh = 48, boxH = 38 + lines.length * lh, y0 = pos === 'top' ? 34 : H - 24 - boxH;
  let maxw = 0; lines.forEach(l => maxw = Math.max(maxw, ctx.measureText(l).width));
  const bw = Math.max(maxw, 160) + 60;
  ctx.fillStyle = 'rgba(10,6,14,0.62)';
  ctx.beginPath(); ctx.roundRect(W / 2 - bw / 2, y0, bw, boxH, 18); ctx.fill();
  ctx.font = `bold 20px ${FONT}`; ctx.fillStyle = SPK[who] || '#fff'; ctx.textAlign = 'center';
  ctx.fillText(who, W / 2, y0 + 26);
  ctx.font = `bold 38px ${FONT}`; ctx.fillStyle = '#fffaf0';
  lines.forEach((l, i) => ctx.fillText(l, W / 2, y0 + 30 + (i + 1) * lh - 8));
  ctx.restore();
}

// ---------- senaryo ----------
const LINES = [
  [9.4, 10.9, 'ÖKÜZ', 'Selam! Ben Öküz.'],
  [11.0, 12.8, 'MAŞA', 'Maşa. Memnun olmadım.'],
  [13.3, 16.3, 'MAŞA', 'Yaşamaktan nefret ediyorum.'],
  [16.6, 19.4, 'MAŞA', 'Müşterilerden nefret ediyorum.'],
  [19.7, 22.0, 'MAŞA', 'İşten nefret ediyorum.'],
  [22.3, 25.1, 'MAŞA', 'Uyanmaktan nefret ediyorum.'],
  [25.5, 28.6, 'MAŞA', 'Keşke herkesi sabun yapsam.'],
  [28.9, 30.9, 'MAŞA', 'Haksız mıyım?'],
  [31.2, 33.9, 'ÖKÜZ', 'HAHAHAHAHA!'],
  [34.3, 36.0, 'MAŞA', 'Küserim!'],
  [40.4, 45.4, 'KOCA AYI', 'Senin gibi bir cadıya "haksızsın" denmeyeceğini bilecek yaştayım, küçük hanım.'],
  [45.9, 49.3, 'MAŞA', 'Akıllı bir adamsın o zaman.', 'top'],
  [50.0, 53.3, 'KOCA AYI', 'Sen de başa biraz belasın.'],
  [54.0, 58.4, 'MAŞA', 'Ve bence en seveceğin özelliğim de bu olacak.'],
];
function talking(t, who) { let m = 0; LINES.forEach(([a, b, w, txt]) => { if (w === who && txt[0] !== 'H') m = Math.max(m, talkAmt(t, a, b - 0.25)); }); return m; }

function render(t) {
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.clearRect(0, 0, W, H);
  ctx.globalAlpha = 1;
  const mt = talking(t, 'MAŞA'), ot = talking(t, 'ÖKÜZ'), bt = talking(t, 'KOCA AYI');
  const mb = blinkAmt(t, 0.3);

  if (t < 13) {
    // GENİŞ PLAN: Maşa ormanda yürür, öküz gelir, tanışırlar
    const cam = Math.sin(t * 0.3) * 6;
    drawForest(t * 8 + cam, 0, 1 - seg(t, 7.5, 9.5) * 0.85, t);
    const mWalk = t < 6;
    const mx = lerp(-80, 420, ease(seg(t, 0, 6)) * 0.4 + seg(t, 0, 6) * 0.6);
    const oxArrive = seg(t, 6.0, 9.2), oxSide = ease(seg(t, 11.6, 13));
    const ox = lerp(1430, 800, oxArrive) - oxSide * 210;
    const oxWalking = (t > 6 && t < 9.2) || (t > 11.6 && t < 13);
    drawMasha({ x: mx, y: 668, s: 0.95, t, walk: mWalk ? t * 6.5 : null, look: t > 7 ? 1 : 1, expr: t > 11 && t < 12.8 ? 'grumpy' : 'grumpy', talk: mt, blink: mb });
    drawOx({ x: ox, y: 672, s: 0.9, dir: -1, t, walk: oxWalking ? t * 5.5 : null, arms: (t > 9.3 && t < 10.9) ? 'wave' : undefined, talk: ot, laugh: t > 12.3 && t < 13 ? 0.6 : 0 });
    // başlık
    const ta = Math.min(seg(t, 0.4, 1.2), 1 - seg(t, 3.6, 4.4));
    if (ta > 0) {
      ctx.save(); ctx.globalAlpha = ta; ctx.textAlign = 'center';
      ctx.font = `bold 64px ${FONT}`; ctx.lineWidth = 8; ctx.strokeStyle = '#1a0f22'; ctx.strokeText('ÇAKAL ORMANI', W / 2, 150);
      ctx.fillStyle = '#ffb347'; ctx.fillText('ÇAKAL ORMANI', W / 2, 150);
      ctx.font = `24px ${FONT}`; ctx.fillStyle = '#f5e6d0'; ctx.fillText('bir orman masalı', W / 2, 190);
      ctx.restore();
    }
    laughText(830, 330, 'heh', t, 12.2, 30);
  } else if (t < 31) {
    // YAKIN PLAN: sadece Maşa, yürürken dert yanar
    drawForest(t * 120, 0, 0.6, t);
    const turn = ease(seg(t, 28.8, 29.3));
    const gest = Math.max(...[13.3, 16.6, 19.7, 22.3, 25.5].map(a => Math.sin(clamp((t - a) / 2.8, 0, 1) * Math.PI)));
    drawMasha({ x: 540, y: 790, s: 1.55, t, walk: t * 6.5, look: lerp(0.35, 1, turn), arms: gest > 0.05 ? 'gesture' : undefined, g: ease(gest * 1.4), talk: mt, blink: mb, expr: 'grumpy', tilt: turn * 0.08 });
    bubbles(560, 260, t, 25.6);
    // kadraj dışındaki öküzün yelesi
    drawOx({ x: 1330, y: 800, s: 1.35, dir: -1, t, walk: t * 5.5, look: 1, laugh: talking(t, 'MAŞA') > 0 ? 0 : 0.7, blink: blinkAmt(t, 4) });
    [[14.6, 1150, 'he he'], [16.0, 1110, 'haha'], [18.6, 1160, 'hıhı'], [21.0, 1120, 'HAHA'], [23.6, 1150, 'he he he'], [26.4, 1120, 'HAHAHA'], [27.8, 1160, 'sabun mu?! haha']].forEach(([s0, lx, tx]) => laughText(lx - (tx.length > 8 ? 60 : 0), 300, tx, t, s0));
  } else if (t < 34) {
    // ÖKÜZ kahkaha
    drawForest(t * 120, 0, 0.6, t);
    drawOx({ x: 720, y: 820, s: 1.3, dir: -1, t, walk: t * 5.5, laugh: 1, look: 1 });
    [[31.1, 470, 'HA'], [31.5, 1000, 'HA HA'], [32.0, 430, 'HAHAHA'], [32.5, 1040, 'HA!'], [33.0, 520, 'HAHAHA']].forEach(([s0, lx, tx]) => laughText(lx, 230, tx, t, s0, 48));
  } else if (t < 37.6) {
    // Maşa: "Küserim!" ve kafayı öküze çevirir
    drawForest(t * 40, 0, 0.6, t);
    const turn = ease(seg(t, 36.1, 36.5));
    drawMasha({ x: 560, y: 790, s: 1.55, t, look: lerp(-0.6, 1, turn), arms: 'cross', talk: mt, blink: mb, expr: 'pout', tilt: lerp(-0.08, 0.06, turn) });
    if (t > 36.1) laughText(820, 240, 'hıh!', t, 36.15, 40);
  } else if (t < 45.6) {
    // DÖNÜŞÜM: öküz -> koca ayı (old money), Maşa kadrajdan çıkar
    const warm = ease(seg(t, 38.2, 39.6));
    const pan = ease(seg(t, 38.9, 40.4));
    drawForest(1200 + pan * 160, warm, 0.5 * (1 - warm), t);
    const zx = lerp(0, -330, pan);
    ctx.save(); ctx.translate(zx, 0);
    drawMasha({ x: 170, y: 790, s: 1.2, t, look: 1, arms: 'cross', expr: 'pout', blink: mb });
    if (t < 38.6) drawOx({ x: 760, y: 790, s: 1.15, dir: -1, t, laugh: 0.4 * (1 - seg(t, 37.6, 38.2)), look: 1 });
    else drawBear({ x: 760, y: 790, s: 1.15, dir: -1, t, look: 1, talk: bt, blink: blinkAmt(t, 1.1), g: Math.sin(clamp((t - 41) / 4, 0, 1) * Math.PI) * 0.8 });
    const k = seg(t, 37.8, 39.5);
    if (k > 0 && k < 1) { smoke(760, 470, k); sparkles(760, 400, 260, k, 3); }
    ctx.restore();
  } else if (t < 49.6) {
    // Maşa: kahverengi diz hizası elbise, çizme, kahverengi çorap
    drawForest(1500, 1, 0, t, true);
    drawMasha({ x: 640, y: 690, s: 1.1, t, outfit: 'brown', look: 1, arms: 'hip', expr: 'smug', talk: mt, blink: mb });
    sparkles(640, 420, 260, seg(t, 45.6, 46.6), 21);
  } else if (t < 53.6) {
    // Koca Ayı taçlı
    drawForest(1700, 1, 0, t, true);
    drawBear({ x: 690, y: 810, s: 1.3, dir: -1, t, look: 1, talk: bt, blink: blinkAmt(t, 2.2), g: Math.sin(clamp((t - 50) / 3.3, 0, 1) * Math.PI) * 0.7 });
  } else {
    // Maşa taçlı — son söz
    drawForest(1500, 1, 0, t, true);
    const wink = t > 58.5 && t < 59.1 ? Math.sin(seg(t, 58.5, 59.1) * Math.PI) : 0;
    drawMasha({ x: 580, y: 790, s: 1.55, t, outfit: 'brown', look: 1, arms: 'hip', expr: 'smug', talk: mt, blink: mb, crown: ease(seg(t, 53.6, 54.1)), wink });
    sparkles(580, 200, 150, seg(t, 53.6, 54.6), 47);
  }
  LINES.forEach(([a, b, who, txt, pos]) => subtitle(t, a, b, who, txt, pos));
  // sinematik siyah bantlar + sonda kararma
  ctx.fillStyle = '#000'; ctx.fillRect(0, 0, W, 18); ctx.fillRect(0, H - 6, W, 6);
  const fadeIn = 1 - seg(t, 0, 0.6), fadeOut = seg(t, 58.9, 60);
  const f = Math.max(fadeIn, fadeOut);
  if (f > 0) { ctx.fillStyle = `rgba(0,0,0,${f})`; ctx.fillRect(0, 0, W, H); }
  if (t > 59.0) {
    ctx.globalAlpha = Math.sin(seg(t, 59.0, 60) * Math.PI);
    ctx.font = `bold 48px ${FONT}`; ctx.textAlign = 'center'; ctx.fillStyle = '#ffd24a'; ctx.fillText('SON', W / 2, H / 2 + 16);
    ctx.globalAlpha = 1;
  }
}
window.render = render;
