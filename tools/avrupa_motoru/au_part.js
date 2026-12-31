
// ===================== GÜN 9: AVUSTURYA =====================
const AOB = 'OBER', AVY = 'VİYANALI', ASS = 'SİSİ', AMZ = 'MOZART', AHC = 'DANS HOCASI', ATN = 'TENÖR', AKC = 'KEÇİ';
Object.assign(SPK, { 'OBER': '#ffb070', 'VİYANALI': '#b0c8ff', 'SİSİ': '#ff9ac8', 'MOZART': '#e0a0ff', 'DANS HOCASI': '#ff8a8a', 'TENÖR': '#ffe48a', 'KEÇİ': '#e8e8e8', 'REHBER': '#9ae0a0', 'HERKES': '#ffe48a' });
const PAOB = { robe: '#1c1c24', edge: '#fffaf0', hair: '#8a8a8a', skin: '#f0c4a0', leaf: '#8a8a8a' };
const PAVY = { robe: '#7a4a6a', edge: '#4a2a44', hair: '#5a3a2a', skin: '#f0c4a0', leaf: '#5a3a2a' };
const PASS = { robe: '#ffd0e8', edge: '#e898c0', hair: '#4a2a1a', skin: '#f8dcc8', leaf: '#ffd0e8' };
const PAMZ = { robe: '#6a2a8a', edge: '#e8c040', hair: '#f4f0f0', skin: '#f6d6b8', leaf: '#f4f0f0' };
const PAHC = { robe: '#2a2a3a', edge: '#c8283a', hair: '#1a1a1a', skin: '#f0c4a0', leaf: '#1a1a1a' };
const PATN = { robe: '#2a2a3a', edge: '#e8c040', hair: '#3a2a1a', skin: '#f0c4a0', leaf: '#3a2a1a' };
const PARH = { robe: '#3a6a5a', edge: '#1a4a3a', hair: '#6a5a4a', skin: '#f0c4a0', leaf: '#6a5a4a' };

function auBoard(x, y, l1, l2, col) {
  ctx.save(); ctx.translate(x, y); ctx.fillStyle = '#2a1a12'; ctx.beginPath(); ctx.roundRect(-250, -40, 500, 86, 10); ctx.fill();
  ctx.strokeStyle = '#d8b040'; ctx.lineWidth = 4; ctx.stroke(); ctx.textAlign = 'center'; ctx.fillStyle = col || '#ffe08a'; ctx.font = `bold 30px ${FONT}`;
  ctx.fillText(l1, 0, -6); ctx.fillText(l2, 0, 32); ctx.restore();
}
function bgCafe(t) {
  ctx.fillStyle = '#ead8b8'; ctx.fillRect(0, 0, W, H);
  ctx.fillStyle = '#dcc59c'; for (let x = 0; x < W; x += 160) ctx.fillRect(x + 60, 0, 10, 430);
  ctx.fillStyle = '#6e4426'; ctx.fillRect(0, 424, W, 10); ctx.fillStyle = '#8a5a38'; ctx.fillRect(0, 434, W, 170);
  ctx.strokeStyle = '#a87448'; ctx.lineWidth = 4; for (let x = 20; x < W; x += 140) ctx.strokeRect(x, 456, 110, 120);
  [180, 1100].forEach(x => { ctx.fillStyle = '#bfe0f5'; ctx.beginPath(); ctx.roundRect(x - 80, 230, 160, 190, [80, 80, 0, 0]); ctx.fill(); ctx.strokeStyle = '#7a4a2a'; ctx.lineWidth = 8; ctx.stroke(); line([[x, 230], [x, 420]], 6, '#7a4a2a'); line([[x - 80, 320], [x + 80, 320]], 6, '#7a4a2a'); });
  for (let j = 0; j < 3; j++) for (let i = 0; i < 17; i++) { ctx.fillStyle = (i + j) % 2 ? '#f6f0e2' : '#2c2a30'; ctx.fillRect(i * 80 - (j % 2) * 40, 600 + j * 40, 80, 40); }
  [330, 950].forEach(x => { line([[x, 0], [x, 70]], 4, '#5a4a2a'); ell(x, 90, 46, 16, '#d8b040'); for (let k = -2; k <= 2; k++) { line([[x + k * 18, 90], [x + k * 18, 70]], 3, '#d8b040'); ell(x + k * 18, 62, 5, 9, '#ffe08a'); } ell(x, 80, 100, 44, `rgba(255,224,138,${0.14 + 0.03 * Math.sin(t * 3)})`); });
  // gazete askısı
  ctx.fillStyle = '#5a3a22'; ctx.fillRect(1180, 440, 12, 160); for (let i = 0; i < 3; i++) { ctx.fillStyle = '#f2ecd8'; ctx.fillRect(1196, 450 + i * 44, 60, 36); line([[1202, 462 + i * 44], [1250, 462 + i * 44]], 3, '#7a7a7a'); }
}
function auTable(x, w) {
  ctx.fillStyle = '#3a2a20'; ctx.fillRect(x - 8, 600, 16, 86); ctx.fillRect(x - 46, 682, 92, 8);
  ctx.fillStyle = '#f4f0e8'; ctx.beginPath(); ctx.ellipse(x, 598, w / 2, 20, 0, 0, 7); ctx.fill(); ctx.strokeStyle = '#8a7a6a'; ctx.lineWidth = 3; ctx.stroke();
}
function auCake(x, y, s) {
  s = s || 1; ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ell(0, 0, 46, 9, '#f6f6ff'); ctx.fillStyle = '#4a2410'; ctx.beginPath(); ctx.moveTo(-32, -4); ctx.lineTo(32, -4); ctx.lineTo(26, -36); ctx.lineTo(-26, -36); ctx.closePath(); ctx.fill();
  ell(0, -36, 26, 7, '#6a3a1a'); ctx.fillStyle = '#fffaf0'; ctx.fillRect(-14, -40, 28, 4); ctx.restore();
}
function auCup(x, y, s) { s = s || 1; ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ell(0, 0, 30, 7, '#f6f6ff'); ctx.fillStyle = '#fffaf0'; ctx.beginPath(); ctx.roundRect(-18, -30, 36, 28, 8); ctx.fill(); ell(0, -30, 18, 5, '#8a5a3a'); line([[18, -22], [28, -20], [26, -10]], 4, '#fffaf0'); ctx.restore(); }
function auFly(x, y, t, s) { s = s || 1; ctx.save(); ctx.translate(x, y); ctx.scale(s, s); const w = Math.sin(t * 60) * 0.5 + 0.5; ell(-4, -6, 8, 3 + w * 5, 'rgba(200,220,255,0.75)'); ell(5, -6, 8, 3 + w * 5, 'rgba(200,220,255,0.75)'); ell(0, 0, 9, 6, '#222'); ell(8, -1, 5, 5, '#111'); ctx.restore(); }

// ---- Schönbrunn
function bgSchon(t) {
  ctx.fillStyle = '#f6ecd8'; ctx.fillRect(0, 0, W, H);
  for (let x = 0; x < W; x += 256) { ctx.fillStyle = '#ecdcb8'; ctx.fillRect(x + 8, 120, 240, 480); ctx.strokeStyle = '#d8b040'; ctx.lineWidth = 6; ctx.strokeRect(x + 8, 120, 240, 480); }
  [128, 640, 1152].forEach(x => { const g = ctx.createLinearGradient(x - 70, 140, x + 70, 560); g.addColorStop(0, '#cfe6f4'); g.addColorStop(0.5, '#f4fbff'); g.addColorStop(1, '#a8c8e0'); ctx.fillStyle = g; ctx.beginPath(); ctx.roundRect(x - 70, 150, 140, 410, [70, 70, 6, 6]); ctx.fill(); ctx.strokeStyle = '#d8b040'; ctx.lineWidth = 9; ctx.stroke(); line([[x - 30, 230], [x + 10, 190]], 5, 'rgba(255,255,255,0.7)'); });
  [384, 896].forEach(x => { ctx.fillStyle = '#d8b040'; ctx.beginPath(); ctx.roundRect(x - 66, 190, 132, 190, 8); ctx.fill(); ctx.fillStyle = '#8a5a4a'; ctx.fillRect(x - 54, 202, 108, 166); ell(x, 262, 32, 38, '#f0d4b8'); poly([[x - 36, 380], [x, 300], [x + 36, 380]], '#ffd0e8'); line([[x - 30, 240], [x - 40, 340]], 12, '#4a2a1a'); line([[x + 30, 240], [x + 40, 340]], 12, '#4a2a1a'); });
  ctx.fillStyle = '#b8864e'; ctx.fillRect(0, 600, W, 120); ctx.strokeStyle = 'rgba(90,50,20,0.35)'; ctx.lineWidth = 2; for (let x = -60; x < W + 60; x += 60) { line([[x, 600], [x + 60, 660]], 2, 'rgba(90,50,20,0.35)'); line([[x + 60, 600], [x, 660]], 2, 'rgba(90,50,20,0.35)'); line([[x, 660], [x + 60, 720]], 2, 'rgba(90,50,20,0.35)'); line([[x + 60, 660], [x, 720]], 2, 'rgba(90,50,20,0.35)'); }
  [640].forEach(x => { line([[x, 0], [x, 70]], 4, '#5a4a2a'); ell(x, 92, 60, 18, '#d8b040'); for (let k = -3; k <= 3; k++) { line([[x + k * 16, 92], [x + k * 16, 70]], 3, '#d8b040'); ell(x + k * 16, 62, 5, 9, '#ffe08a'); } ell(x, 80, 130, 50, `rgba(255,224,138,${0.14 + 0.03 * Math.sin(t * 3)})`); });
  // iplik bariyeri
  line([[760, 640], [1000, 640]], 6, '#c8283a');
}
function auGhost(t, x, pal, who, a, o) { ctx.save(); ctx.globalAlpha = a * (0.78 + 0.1 * Math.sin(t * 3)); NPC(t, x, pal, who, Object.assign({ s: 0.9, y: GY - 10 - 6 * Math.sin(t * 2.4) }, o || {})); ctx.restore(); ctx.globalAlpha = 1; }

// ---- Opera Balosu
function bgBall(t) {
  const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#3a1230'); g.addColorStop(1, '#6a2840'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  for (let i = 0; i < 5; i++) { const x = 100 + i * 270; ctx.fillStyle = '#d8b040'; ctx.fillRect(x - 18, 130, 36, 470); ctx.fillStyle = '#b8902a'; ctx.fillRect(x - 24, 130, 48, 14); }
  // balkonlar
  ctx.fillStyle = '#8a2038'; ctx.fillRect(0, 150, W, 40); for (let x = 0; x < W; x += 90) { ctx.fillStyle = '#d8b040'; ctx.fillRect(x, 150, 4, 40); }
  for (let i = 0; i < 16; i++) { const x = 40 + i * 78; ell(x, 140, 14, 16, ['#f0c8a8', '#e8b890', '#f4d4b8'][i % 3]); ctx.fillStyle = ['#4a6ac8', '#c84a6a', '#4ab08a', '#d8a030'][i % 4]; ctx.fillRect(x - 14, 154, 28, 36); }
  // parke
  const f = ctx.createLinearGradient(0, 600, 0, 720); f.addColorStop(0, '#c89a58'); f.addColorStop(1, '#8a6030'); ctx.fillStyle = f; ctx.fillRect(0, 600, W, 120);
  for (let x = 0; x < W; x += 120) line([[x, 600], [x - 40, 720]], 2, 'rgba(60,30,10,0.35)');
  [320, 960].forEach(x => { line([[x, 0], [x, 60]], 4, '#5a4a2a'); ell(x, 84, 70, 20, '#d8b040'); for (let k = -4; k <= 4; k++) { line([[x + k * 14, 84], [x + k * 14, 58]], 3, '#d8b040'); ell(x + k * 14, 50, 5, 9, '#ffe08a'); } ell(x, 72, 150, 60, `rgba(255,224,138,${0.16 + 0.04 * Math.sin(t * 3 + x)})`); });
}
function auCouples(t) {
  for (let i = 0; i < 6; i++) {
    const cx = 60 + i * 215 + 26 * Math.sin(t * 1.6 + i * 1.7), cy = 596 + (i % 2) * 8, s = 0.5;
    ctx.save(); ctx.globalAlpha = 0.55; ctx.translate(cx, cy); ctx.scale(s, s); ctx.rotate(0.12 * Math.sin(t * 3.2 + i));
    poly([[-46, 0], [-8, 0], [-14, -110], [-34, -110]], ['#4a5aa8', '#a84a78', '#4aa088'][i % 3]); ell(-24, -130, 16, 18, '#e8c49a'); ell(-24, -142, 17, 10, '#3a2a1a');
    poly([[8, 0], [60, 0], [48, -60], [24, -110], [18, -110]], ['#e8a0c0', '#a0c8e8', '#e8d090'][i % 3]); ell(24, -130, 16, 18, '#e8c49a'); ell(24, -142, 17, 10, '#6a3a1a'); ctx.restore();
  }
}

// ---- Salzburg
function auGoat(x, y, s, dir, t, o) {
  o = o || {}; ctx.save(); ctx.translate(x, y); ctx.scale(s * dir, s); const w = o.run ? Math.sin(t * 22) * 8 : 0;
  [[-30, 1], [-16, -1], [26, -1], [40, 1]].forEach(([lx, sg]) => line([[lx, -50], [lx + w * sg, -4]], 9, '#d8d4c8'));
  ell(0, -62, 52, 30, '#f4f2ea'); ell(-48, -66, 12, 8, '#f4f2ea'); ell(46, -88, 22, 20, '#f4f2ea'); ell(62, -84, 14, 11, '#f4f2ea'); ell(64, -86, 3, 3, '#222'); ell(46, -94, 4, 4, '#222');
  line([[40, -104], [34, -126], [44, -138]], 6, '#9a8a6a'); line([[52, -104], [58, -128], [70, -134]], 6, '#9a8a6a'); line([[62, -72], [66, -52]], 4, '#e8e4d8'); poly([[36, -108], [26, -116], [38, -98]], '#d8d4c8');
  ctx.restore();
}
function bgSalz(t) {
  const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#8fd0f4'); g.addColorStop(0.55, '#dff0f8'); g.addColorStop(1, '#bfe49a'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  poly([[0, 420], [180, 250], [320, 340], [520, 200], [760, 380], [980, 240], [1280, 420]], '#a8bcd8'); poly([[520, 200], [560, 250], [520, 240], [490, 260]], '#ffffff'); poly([[980, 240], [1010, 290], [980, 280], [950, 300]], '#ffffff');
  poly([[0, 470], [300, 380], [700, 440], [1280, 400], [1280, 720], [0, 720]], '#7ab45a');
  // kale tepesi
  poly([[780, 430], [900, 300], [1100, 300], [1240, 430]], '#8aa860'); ctx.fillStyle = '#e8dcc0'; ctx.fillRect(900, 230, 200, 80); ctx.fillStyle = '#c8b898'; ctx.fillRect(1040, 230, 60, 80); [[920, 210], [1010, 200], [1090, 210]].forEach(([x, y]) => { ctx.fillStyle = '#d8ccae'; ctx.fillRect(x - 18, y, 36, 40); poly([[x - 22, y], [x, y - 34], [x + 22, y]], '#8a4a3a'); });
  // kilise kubbesi
  ctx.fillStyle = '#e8dcc0'; ctx.fillRect(430, 330, 120, 130); ctx.fillStyle = '#5a9a8a'; ctx.beginPath(); ctx.arc(490, 330, 52, Math.PI, 0); ctx.fill(); ell(490, 270, 6, 12, '#d8b040');
  ctx.fillStyle = '#6aa84a'; ctx.fillRect(0, 600, W, 120); for (let i = 0; i < 40; i++) ell(rnd(i) * W, 612 + rnd(i + 9) * 90, 6, 4, ['#ffe48a', '#ff9ac8', '#fff'][i % 3]);
}
function auSteps() { [[470, 30], [560, 60], [650, 90], [740, 120]].forEach(([x, h]) => { ctx.fillStyle = '#d8d0c0'; ctx.fillRect(x, GY - h, 90, h); ctx.fillStyle = '#b8b0a0'; ctx.fillRect(x, GY - h, 90, 6); }); }
const auFloor = x => x < 470 ? 0 : x < 560 ? 30 : x < 650 ? 60 : x < 740 ? 90 : 120;
function auNote(x, y, t, t0, dur, ch) { if (t < t0 || t > t0 + dur) return; const k = (t - t0) / dur; ctx.save(); ctx.globalAlpha = 1 - k; ctx.font = `bold 46px ${FONT}`; ctx.textAlign = 'center'; ctx.fillStyle = '#c64a8a'; ctx.fillText(ch || '♪', x + Math.sin(k * 6) * 20, y - 90 * k); ctx.restore(); }

// ---- Hallstatt
function bgHall(t, board) {
  const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#1a2a52'); g.addColorStop(0.6, '#4a5a8a'); g.addColorStop(1, '#8a9ac0'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  for (let i = 0; i < 50; i++) ell(rnd(i) * W, rnd(i + 40) * 260, 1.5, 1.5, `rgba(255,255,240,${0.4 + 0.5 * Math.sin(t * 2 + i)})`);
  poly([[0, 430], [200, 240], [380, 360], [600, 190], [860, 380], [1080, 250], [1280, 420], [1280, 520], [0, 520]], '#c8d4ec'); poly([[600, 190], [650, 260], [610, 250], [570, 270]], '#ffffff'); poly([[200, 240], [240, 300], [200, 290], [170, 310]], '#ffffff');
  ctx.fillStyle = '#4a6a9a'; ctx.fillRect(0, 500, W, 100); for (let i = 0; i < 14; i++) { const x = (i * 100 + t * 8) % 1380 - 50; line([[x, 520 + (i % 4) * 18], [x + 50, 520 + (i % 4) * 18]], 3, 'rgba(255,255,255,0.28)'); }
  // evler
  [[120, 520, 120, 90, '#e8d0b0'], [270, 500, 100, 110, '#d8b890'], [1000, 510, 130, 100, '#e8d0b0'], [1150, 490, 110, 120, '#d8b890']].forEach(([x, y, w, h, c], i) => { ctx.fillStyle = c; ctx.fillRect(x - w / 2, y, w, h); poly([[x - w / 2 - 8, y], [x, y - 50], [x + w / 2 + 8, y]], '#fffaf0', '#c8d4ec', 3); ctx.fillStyle = `rgba(255,224,138,${0.8 + 0.2 * Math.sin(t * 3 + i)})`; ctx.fillRect(x - 24, y + 24, 20, 28); ctx.fillRect(x + 8, y + 24, 20, 28); });
  ctx.fillStyle = '#f2f4fa'; ctx.fillRect(0, 600, W, 120); for (let i = 0; i < 30; i++) ell(rnd(i + 3) * W, 610 + rnd(i + 11) * 100, 24, 4, 'rgba(160,180,220,0.4)');
  // çam
  [[600, 1], [700, 0.8]].forEach(([x, s]) => { ctx.save(); ctx.translate(x, 640); ctx.scale(s, s); ctx.fillStyle = '#5a3a22'; ctx.fillRect(-10, -30, 20, 40); [[0, 70, 90], [-10, 130, 74], [-20, 190, 56]].forEach(([dy, hw, h], i) => poly([[-hw, -30 - i * 60], [hw, -30 - i * 60], [0, -30 - i * 60 - h - 30]], '#2a6a4a')); for (let i = 0; i < 9; i++) ell(-60 + (i * 47) % 120, -50 - (i * 29) % 180, 6, 6, ['#ff4a4a', '#ffe48a', '#6ab8ff'][i % 3]); ctx.restore(); });
  // kafe tabelası
  ctx.fillStyle = '#6a4a2a'; ctx.fillRect(868, 250, 8, 400); ctx.fillRect(1024, 250, 8, 400);
  if (board === 0) auBoard(950, 210, 'KABALIK SERVİS', 'ÜCRETİNE DAHİLDİR');
  else if (board === 1) auBoard(950, 210, 'KABALIK', 'NOEL TATİLİNDE', '#9ae0a0');
  else auBoard(950, 210, 'KABALIK: KÜÇÜK HANIM', 'BAHŞİŞ AYRI', '#ffb0d0');
}
function snowFx(t) { for (let i = 0; i < 80; i++) { const x = (rnd(i) * 1400 + Math.sin(t + i) * 30) % 1300, y = ((rnd(i + 20) * 800 + t * (60 + 40 * rnd(i + 5))) % 780) - 30; ell(x, y, 3 + rnd(i + 8) * 2, 3 + rnd(i + 8) * 2, 'rgba(255,255,255,0.85)'); } }
function snowGlobe(x, y, s) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.fillStyle = '#6a3a22'; ctx.fillRect(-26, -10, 52, 16); ell(0, -40, 34, 34, 'rgba(180,220,255,0.55)'); ctx.strokeStyle = '#fff'; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(0, -40, 34, 0, 7); ctx.stroke(); poly([[-10, -28], [0, -58], [10, -28]], '#2a6a4a'); for (let i = 0; i < 6; i++) ell(-18 + i * 7, -50 + (i * 5) % 22, 2, 2, '#fff'); ctx.restore(); }
const hearts = (x, y, t, t0, dur) => txtPop(x, y, '💕', t, t0, 56, '#e8508a', dur);
const clampk = (a, b, t) => Math.max(0, Math.min(1, (t - a) / (b - a)));
function callBanner(t, t0, txt) { if (t >= t0 && t < t0 + 3.4) { ctx.save(); ctx.globalAlpha = Math.min(1, seg(t, t0, t0 + 0.4)); ctx.font = `bold 58px ${FONT}`; ctx.textAlign = 'center'; ctx.lineWidth = 9; ctx.strokeStyle = '#2a1a3a'; ctx.fillStyle = '#ffd24a'; ctx.strokeText(txt, 640, 215); ctx.fillText(txt, 640, 215); ctx.restore(); } }

// ============ BAŞLIK ============
{ const sc = S('kart0', 'card'); beat(3.6); sc.draw = t => bgCard(t, '♛  Küçük Hanım Avrupa’da  ♛', '9. Bölüm: Avusturya', '', ''); endS(sc); }

// ============ PERDE 1: VİYANA / KAHVE EVİ ============
{ const sc = S('viyana', 'austria'); let tSg, tOb, tVy, tCake, tSn, tSp, tTh, tEnd;
  beat(0.3);
  say(AY, 'Viyana. Kahve evleri meşhurdur.');
  say(KHN, 'Melanj ve pasta. Hemen.');
  tSg = say(AY, 'Duvardaki tabela ne diyor?');
  say(KHN, 'Kabalık servis ücretine dahil.', 0.1);
  tOb = say(AOB, 'Oturun! Ne bakıyorsunuz?', 0.1);
  say(KHN, 'Günaydın!');
  say(AOB, 'Burada günaydın yok.');
  say(AY, 'Belki kötü günündedir.');
  say(AOB, 'Her gün kötü günüm. Tarife bu.');
  tVy = say(AVY, 'Bağırın! Bahşişi ben veririm!', 0.1); fx('coin', tVy + 1.2);
  say(KHN, 'Menü var mı?');
  say(AOB, 'Okuma biliyorsanız okuyun.');
  tCake = say(AOB, 'Sacher pastası. Sorma. Ye.', 0.2); fx('plate', tCake + 0.2);
  say(KHN, 'Çatal?');
  say(AOB, 'Elleriniz yok mu?');
  tSn = say(KHN, 'Pastada sinek var!', 0.1);
  tSp = say(KHN, 'ÇİRKİN SİNEK!', 0.1); fx('cig', tSp); fx('sprey', tSp + 0.1);
  say(AOB, 'Sinek benden önce geldi.');
  say(AY, 'Haklı. Sırası vardı.');
  tTh = say(AY, 'Teşekkür ederim, efendim.', 0.1);
  say(AOB, 'Teşekkür mü? Ayıp!', 0.1); fx('slap', T - 1.8);
  say(AVY, 'Rezalet! Bir de teşekkür.');
  say(KHN, 'Burası harika.', 0.3); beat(0.3);
  sc.draw = t => {
    bgCafe(t); auBoard(900, 188, 'KABALIK SERVİS', 'ÜCRETİNE DAHİLDİR', t >= tSg && t < tSg + 4 ? '#ffffff' : '#ffe08a');
    const obx = K(t, [[tOb - 1.2, 1420], [tOb, 900]]); const obw = t < tOb ? t * 9 : undefined;
    NPC(t, obx, PAOB, AOB, { s: 0.9, walk: obw });
    NPC(t, 1170, PAVY, AVY, { s: 0.9 });
    const sprayK = t >= tSp && t < tSp + 1.4;
    KH(t, { x: 230, expr: sprayK ? 'angry' : (t >= tSn && t < tSp ? 'surprised' : 'smug'), arms: sprayK ? 'cross' : 'down', blush: 0.3 });
    AYI(t, { x: 460, look: 1, conf: t >= tOb && t < tOb + 5, blush: t >= tTh ? 0.6 : 0.3 });
    auTable(340, 280);
    if (t >= tCake - 0.3) { const u = seg(t, tCake - 0.3, tCake + 0.3); auCake(lerp(900, 340, u), 586 - (1 - u) * 60 * Math.sin(u * 3.14), 1.1); }
    auCup(270, 590, 1); auCup(420, 590, 1);
    if (t >= tSn && t < tSp + 0.4) auFly(340 + Math.cos(t * 9) * 60, 520 + Math.sin(t * 7) * 30, t, 1.4);
    if (t >= tSp + 0.4 && t < tSp + 1.4) auFly(340 + (t - tSp - 0.4) * 60, 560 + (t - tSp - 0.4) * 160, t, 1.4);
    if (sprayK) { bottle(330, GY - 290, 0.4, '#d9a0ff'); puffs(340, 520, t, tSp, 1.4, 12); }
    if (t >= tVy + 1.1 && t < tVy + 2.2) txtPop(1170, 330, '💰', t, tVy + 1.1, 56, '#e8a020', 1.0);
    if (t >= tTh && t < tTh + 3) { txtPop(obx, 320, '😱', t, tTh + 1.3, 60, '#c64a4a', 1.4); }
  }; endS(sc); }

// ============ PERDE 2: SCHÖNBRUNN / SİSİ ============
{ const sc = S('schon', 'austria'); let tGh, tHm, tBil, tBuy, tTs, tEnd;
  beat(0.3);
  say(RH, 'Schönbrunn. Dokunmayın. Bakmayın. Nefes almayın.');
  say(KHN, 'Nefes almazsam ölürüm.');
  say(RH, 'Kabalık dahil. Ölüm ekstra.', 0.1);
  say(AY, 'İmparatoriçe Sisi burada yaşamış.');
  tGh = beat(0.9); fx('sparkle', tGh);
  say(ASS, 'Hâlâ burada yaşıyorum.');
  say(KHN, 'Hayalet misiniz?');
  say(ASS, 'İmparatoriçe. Hayalet ikinci iş.', 0.1);
  say(ASS, 'Saçım yere kadar. Üç saat tarak.');
  say(KHN, 'Benimki iki dakika.');
  say(ASS, 'Habsburglar savaşmaz. Evlenir.');
  say(AY, 'Ben de savaşmam.', 0.1);
  say(KHN, 'Evlenmen de yok.');
  say(AY, 'Deneyebilirim.', 0.1);
  tHm = say(KHN, 'Düşünüyorum…', 0.4); fx('sparkle', tHm + 0.6);
  tBil = say(RH, 'Bilet! Hanımefendi, biletiniz?', 0.1);
  say(ASS, 'Ben imparatoriçeyim!');
  say(RH, 'Bilet yoksa çıkın.');
  say(ASS, 'Yüz elli yıldır buradayım.');
  say(RH, 'Eski bilet geçmez.');
  tBuy = say(AY, 'Hayalet bileti. İki euro.'); fx('coin', tBuy + 0.5);
  tTs = say(ASS, 'Teşekkür ederim, Ayı.', 0.1);
  say(RH, 'Teşekkür etmek ayıp!');
  say(ASS, 'Pardon. Alışkanlık.', 0.3); beat(0.3);
  sc.draw = t => {
    bgSchon(t);
    NPC(t, 1090, PARH, RH, { s: 0.9 });
    if (t >= tGh) { const a = seg(t, tGh, tGh + 0.7); auGhost(t, K(t, [[tGh, 760], [tBil, 760], [tBil + 1, 800]]), PASS, ASS, a); if (t < tGh + 0.8) puffs(760, 440, t, tGh, 0.8, 8); }
    KH(t, { x: 250, expr: t >= tHm && t < tHm + 3 ? 'shy' : 'smug', blush: t >= tHm ? 0.7 : 0.3 });
    AYI(t, { x: 440, look: 1, blush: t >= tHm - 4 ? 0.6 : 0.3 });
    if (t >= tHm && t < tHm + 3) hearts(340, 300, t, tHm + 0.4, 2.2);
    if (t >= tBuy + 0.2 && t < tBuy + 2) txtPop(640, 380, '🎫', t, tBuy + 0.2, 60, '#e8a020', 1.6);
    if (t >= tTs && t < tTs + 3) txtPop(1090, 300, '!', t, tTs + 1.4, 60, '#c64a4a', 1.4);
  }; endS(sc); }

// ============ PERDE 3: OPERA BALOSU / VALS ============
{ const sc = S('opera', 'austria'); let tHc, tFt, tBow, tWl, tTn, tSp, tTs, tEnd;
  beat(0.3);
  say(AY, 'Viyana Opera Balosu. Vals burada doğdu.');
  say(KHN, 'Vals bilmem. Hızlı öğrenirim.');
  tHc = say(AHC, 'Bir, iki, üç! Üç!', 0.1);
  say(KHN, 'Kaç kere söyleyeceksin?');
  say(AHC, 'Duyana kadar. Kabalık dahil.');
  say(AY, 'Bir, iki, üç, dört…');
  say(AHC, 'DÖRT YOK!', 0.1); fx('tok', T - 1.6);
  tFt = say(KHN, 'Ayağıma bastın!'); fx('tok', tFt + 0.2);
  say(AY, 'Pardon, pardon, pardon.');
  say(AHC, 'Pardon yok! Sayın!');
  tBow = say(AY, 'Teşekkürler hocam.', 0.1);
  say(AHC, 'Ayıp! Terbiyesiz!', 0.1);
  say(AHC, 'Beş dakika mola!', 0.2);
  say(AY, 'Elini verir misin?');
  say(KHN, 'Yavaş. Ayağıma dikkat.', 0.1);
  tWl = say(AY, 'Bir, iki, üç…', 0.1); fx('sparkle', tWl + 0.3);
  say(KHN, 'Tamam. Yürüyoruz.');
  say(AY, 'Etraf dönüyor.');
  say(KHN, 'Biz dönüyoruz.');
  say(AY, 'Çok romantik.');
  say(KHN, 'Konuşma. Say.', 0.2);
  tTn = say(ATN, 'Laaaaaa!', 0.1);
  tSp = say(KHN, 'ÇİRKİN FALSO!', 0.1); fx('cig', tSp); fx('sprey', tSp + 0.1);
  say(ATN, 'Sesim… gitti!');
  say(AHC, 'Mükemmel! İlk kez doğru nota.');
  tTs = say(AY, 'Teşekkür ederim, sessizlik.', 0.4); beat(0.3);
  sc.draw = t => {
    bgBall(t); auCouples(t);
    const waltz = t >= tWl && t < tTn - 0.1;
    const wl = waltz ? Math.sin((t - tWl) * 1.3) * 190 : 0;
    const dancing = waltz;
    NPC(t, 1130, PAHC, AHC, { s: 0.9, dir: -1 });
    if (t >= tTn - 0.2) { NPC(t, 760, PATN, ATN, { s: 0.9, dir: -1 }); }
    const kx = dancing ? 520 + wl : 280, ax = dancing ? 520 + wl + 170 : 470;
    const sprayK = t >= tSp && t < tSp + 1.4;
    KH(t, { x: kx, expr: dancing ? 'shy' : (sprayK ? 'angry' : (t >= tFt && t < tFt + 2 ? 'angry' : 'smug')), arms: sprayK ? 'cross' : 'down', walk: dancing ? t * 6 : undefined, blush: dancing ? 0.7 : 0.3, dir: dancing ? (Math.cos((t - tWl) * 1.3) > 0 ? 1 : -1) : 1 });
    AYI(t, { x: dancing ? (Math.cos((t - tWl) * 1.3) > 0 ? kx + 170 : kx - 170) : ax, look: 1, walk: dancing ? t * 6 : undefined, dir: dancing && Math.cos((t - tWl) * 1.3) < 0 ? -1 : 1, conf: t >= tFt && t < tFt + 4, blush: dancing ? 0.7 : 0.3 });
    if (waltz) for (let i = 0; i < 3; i++) { ctx.save(); ctx.globalAlpha = 0.5; ctx.font = `bold 44px ${FONT}`; ctx.textAlign = 'center'; ctx.fillStyle = '#ffd24a'; ctx.fillText('♪', 300 + i * 340 + Math.sin(t * 3 + i) * 20, 330 - ((t * 40 + i * 30) % 60)); ctx.restore(); }
    if (t >= tHc && t < tHc + 2) txtPop(1130, 280, '3!', t, tHc + 0.3, 60, '#c64a4a', 1.3);
    if (sprayK) { bottle(380, GY - 290, 0.4, '#d9a0ff'); puffs(760, 330, t, tSp, 1.4, 12); }
    if (t >= tSp + 1.5 && t < tSp + 4) txtPop(760, 300, '🤫', t, tSp + 1.5, 56, '#2a7ac8', 2.0);
  }; endS(sc); }

// ============ PERDE 4: SALZBURG / DO-RE-Mİ ============
{ const sc = S('salz', 'austria'); let tDo, tGt, tGc, tSp, tMz, tOx0, tOx1, tFin, tEnd;
  beat(0.3);
  say(AY, 'Salzburg. Mozart burada doğdu.');
  say(KHN, 'Müzikaldeki yer burası mı?');
  say(AY, 'Do-Re-Mi çekilen bahçe.');
  tDo = say(KHN, 'Do… Re… Mi!', 0.2);
  say(AY, 'Çok güzel söylüyorsun.');
  say(KHN, 'Biliyorum.', 0.1);
  tGt = say(AKC, 'Meee!', 0.1);
  say(AY, 'Keçi bana bakıyor.');
  tGc = beat(1.0); fx('whoosh', tGc); fx('tok', tGc + 0.7);
  tSp = say(KHN, 'ÇİRKİN KEÇİ!', 0.1); fx('cig', tSp); fx('sprey', tSp + 0.1);
  say(AKC, 'Hakaret! Meee!');
  tMz = say(AMZ, 'Mozart çikolatası? İki euro.', 0.2); fx('sparkle', tMz - 0.2);
  say(KHN, 'Çikolataya adın mı yazılı?');
  say(AMZ, 'Ölünce yazdılar. Telif yok.');
  say(AMZ, 'Bir euro bile görmedim.');
  say(AY, 'Ben ısmarlarım.'); fx('coin', T - 1.2);
  tOx0 = beat(0.8); fx('whoosh', tOx0); fx('sparkle', tOx0 + 0.1);
  say(OK, 'Çikolata mı? Tatlı olan benim.');
  say(KHN, 'Sen tuzlusun.');
  say(OK, 'Tuzlu da cazip. Deneyin.', 0.1);
  say(KHN, 'Mozart, onu götür.');
  say(AMZ, 'Ben beste yaparım. Dövüşmem.', 0.2);
  tOx1 = beat(0.6); fx('whoosh', tOx1); fx('sparkle', tOx1 + 0.1);
  say(AY, 'Çikolatayı kim yedi?');
  say(KHN, 'Keçi.');
  tFin = say(AKC, 'Meee.', 0.4); beat(0.3);
  sc.draw = t => {
    bgSalz(t); auSteps();
    const sing = t >= tDo && t < tDo + 7;
    // KH: basamaklarda zıplar
    const khxT = t < tDo ? 360 : t < tDo + 3.2 ? K(t, [[tDo, 380], [tDo + 3.0, 780]]) : t < tGt ? 780 : t < tOx1 ? 700 : 520;
    const hopY = t >= tDo && t < tDo + 3.2 ? Math.abs(Math.sin(t * 7)) * 24 : 0;
    const kx = khxT, ky = GY - auFloor(kx) - hopY;
    const sprayK = t >= tSp && t < tSp + 1.4;
    // keçi
    const gx = t < tGt ? 1420 : t < tGc ? K(t, [[tGt, 1420], [tGc, 1180]]) : t < tGc + 0.8 ? K(t, [[tGc, 1180], [tGc + 0.75, 330]]) : t < tSp + 1.6 ? 330 : 330 + (t - tSp - 1.6) * 260;
    const gdir = t < tSp + 1.6 ? -1 : 1;
    const ayx = t < tGc + 0.7 ? 170 : (t < tGc + 1.6 ? 170 - K(t, [[tGc + 0.7, 0], [tGc + 1.4, 50]]) : 140);
    const gTime = t >= tGt && (t < tSp + 3.2);
    KH(t, { x: kx, y: ky, expr: sprayK ? 'angry' : (sing ? 'smug' : 'smug'), arms: sprayK ? 'cross' : (sing && t < tDo + 3.2 ? 'up' : 'down'), walk: t >= tDo && t < tDo + 3.2 ? t * 8 : undefined, blush: 0.3, sparkle: sing && t < tDo + 3.2 });
    const oxOn = t >= tOx0 + 0.3 && t < tOx1 + 0.3;
    if (oxOn) AYI(t, { x: 190, ox: true, look: 1, blush: 0.3 });
    else AYI(t, { x: t >= tGc + 0.7 && t < tSp + 3 ? ayx : 170, look: 1, conf: t >= tGc + 0.7 && t < tSp + 3, blush: 0.4 });
    if (t >= tOx0 && t < tOx0 + 1.2) puffs(190, 520, t, tOx0, 1.2, 12);
    if (t >= tOx1 && t < tOx1 + 1.2) puffs(190, 520, t, tOx1, 1.2, 12);
    if (gTime) auGoat(gx, GY, 1.6, gdir, t, { run: t >= tGc - 0.1 && t < tGc + 0.9 });
    // Mozart
    if (t >= tMz - 0.1) { const a = seg(t, tMz - 0.1, tMz + 0.5); ctx.save(); ctx.globalAlpha = a; NPC(t, 1130, PAMZ, AMZ, { s: 0.9, dir: -1 }); wig(1130, GY, 0.9); ctx.restore(); ctx.globalAlpha = 1; }
    if (t >= tMz && t < tOx1 + 6) { ctx.fillStyle = '#6a3a22'; ctx.fillRect(1020, 590, 180, 14); ['#c8a050', '#6a3a22', '#c8a050', '#6a3a22'].forEach((c, i) => ell(1050 + i * 36, 580, 15, 15, c)); }
    for (let i = 0; i < 6; i++) auNote(kx + 60 + i * 20, ky - 380, t, tDo + 0.4 + i * 0.5, 1.4, ['♪', '♫', '♪'][i % 3]);
    if (t >= tGc + 0.7 && t < tGc + 1.6) txtPop(250, 320, 'TOK!', t, tGc + 0.7, 50, '#8a5a20', 0.9);
    if (sprayK) { bottle(kx + 100, ky - 290, 0.4, '#d9a0ff'); puffs(gx, GY - 100, t, tSp, 1.4, 12); }
  }; endS(sc); }

// ============ PERDE 5: HALLSTATT / SESSİZ GECE / KAFE ============
{ const sc = S('hall', 'stille'); let tGf, tSh, tSl, tSl1, tOb, tKh, tAc, tHr, tCall, tQ, tEnd;
  beat(0.3);
  say(AY, 'Hallstatt. Alplerin masal köyü.');
  say(KHN, 'Noel! Hediyem nerede?');
  tGf = say(AY, 'Kar küresi. Cebinde taşırsın.');
  say(KHN, 'Kar zaten yağıyor.');
  say(AY, 'Bu seninle gelir.', 0.1);
  tSh = say(KHN, '…Beğendim.', 0.3);
  say(AY, 'Sessiz Gece bu ülkede yazıldı.');
  say(KHN, 'Sessiz mi? Ben mi?');
  tSl = say(AY, 'Üç saniye dene.', 0.1);
  tSl1 = beat(1.3); fx('tik', tSl1 + 0.2); fx('tik', tSl1 + 0.7); fx('tik', tSl1 + 1.2);
  say(KHN, 'Bitti mi?', 0.1);
  say(AY, 'Bir saniye geçti.');
  say(KHN, 'Bir saat gibiydi.', 0.3);
  tOb = say(AOB, 'Mutlu Noeller. Hoş geldiniz.', 0.1);
  say(AVY, 'Ne?!');
  say(HRK, 'Kabalık nerede?!');
  say(AOB, 'Noel. Bugün nazikim.');
  say(AVY, 'Skandal! Bağırın!');
  say(AOB, 'Yapamıyorum. Sesim yumuşadı.');
  tKh = say(KHN, 'Ben yaparım.', 0.1);
  tAc = say(KHN, 'OTURUN! BAĞIRMAYIN!', 0.1); fx('tok', tAc + 0.2);
  tHr = say(AVY, 'Harika! Al bahşişi!'); fx('coin', tHr + 0.6);
  say(AOB, 'İşe alındınız.');
  say(KHN, 'Bahşiş ayrı.');
  say(AY, 'Küçük Hanım garson oldu.', 0.5);
  tCall = say(KHN, '1’den 5’e yıldız verin. Aşağıdan!', 0.1);
  tQ = say(KHN, 'Hangi sahne? 1, 2 ya da 3 yazın!', 0.4); beat(1.0);
  sc.draw = t => {
    const board = t < tOb ? 0 : (t < tKh ? 1 : 2);
    bgHall(t, board); snowFx(t);
    const obIn = t >= tOb - 1.0; const obx = K(t, [[tOb - 1.0, 1420], [tOb, 1130]]);
    if (obIn) NPC(t, obx, PAOB, AOB, { s: 0.9, walk: t < tOb ? t * 9 : undefined });
    if (t >= tOb + 0.5) { NPC(t, 1020 - 130, PAVY, AVY, { s: 0.9 }); }
    const sil = t >= tSl1 && t < tSl1 + 1.4;
    const waiter = t >= tAc - 0.2 && t < tAc + 0.0 ? 0 : 0; // yer tutucu
    const kx = t >= tKh ? K(t, [[tKh, 280], [tKh + 0.8, 690]]) : 280;
    KH(t, { x: kx, expr: sil ? 'angry' : (t >= tAc && t < tAc + 2.5 ? 'angry' : (t >= tSh && t < tSh + 3 ? 'shy' : 'smug')), arms: sil ? 'cross' : 'down', blush: t >= tGf ? 0.6 : 0.3, walk: t >= tKh && t < tKh + 0.8 ? t * 8 : undefined, sweat: sil });
    AYI(t, { x: 440, look: 1, blush: 0.6, conf: t >= tOb && t < tOb + 3 });
    if (t >= tGf && t < tSh + 3) snowGlobe(t < tSh ? 510 : 330, t < tSh ? GY - 270 : GY - 300, 1.4);
    if (t >= tSh + 0.3 && t < tSh + 3) hearts(330, 280, t, tSh + 0.3, 2.2);
    if (sil) { ctx.save(); ctx.globalAlpha = 0.8; ctx.font = `bold 40px ${FONT}`; ctx.textAlign = 'center'; ctx.fillStyle = '#9fd6ff'; ctx.fillText('🤐', kx + 70, 300); ctx.restore(); }
    if (t >= tOb + 0.3 && t < tOb + 3) txtPop(1130, 300, '😇', t, tOb + 0.3, 56, '#e8a020', 1.8);
    if (t >= tAc && t < tAc + 1.6) { txtPop(kx + 120, 300, 'ROAR!', t, tAc, 54, '#c64a4a', 1.4); }
    if (t >= tHr + 0.5 && t < tHr + 2) txtPop(890, 330, '💰', t, tHr + 0.5, 56, '#e8a020', 1.2);
    callBanner(t, tCall, '⭐ 1-5 YILDIZ VERİN ⭐');
    if (t >= tQ && t < tQ + 3.3) { ctx.save(); ctx.globalAlpha = Math.min(1, seg(t, tQ, tQ + 0.4)); ctx.textAlign = 'center'; ctx.lineWidth = 8; ctx.strokeStyle = '#2a1a3a'; ctx.font = `bold 42px ${FONT}`; ctx.fillStyle = '#ffd24a'; ctx.strokeText('EN ÇOK HANGİ SAHNE? YAZIN!', 640, 180); ctx.fillText('EN ÇOK HANGİ SAHNE? YAZIN!', 640, 180); ctx.fillStyle = '#9fd6ff'; const L = ['1 = KAHVE EVİ', '2 = SİSİ BİLETİ', '3 = GARSON KÜÇÜK HANIM']; ctx.strokeText(L.join('   '), 640, 235); ctx.fillText(L.join('   '), 640, 235); ctx.restore(); }
  }; endS(sc); }

// ============ KAPANIŞ ============
{ const sc = S('son', 'card'); beat(4.5); sc.draw = t => bgCard(t, 'Devam edecek…', 'Bölüm 10: İsviçre', '⭐ 1-5 yıldız verin · Hangi sahne? 1, 2 ya da 3 yazın! ⭐', ''); endS(sc); }
const TOTAL = T; function render(t) { ctx.setTransform(1,0,0,1,0,0); ctx.globalAlpha=1; ctx.textBaseline='alphabetic'; let sc = SC[SC.length-1]; for (const s of SC) if (t >= s.a && t < s.b) { sc = s; break; } sc.draw(t); if (sc.mood !== 'card') LN.forEach(([a,b,who,txt]) => subtitle(t,a,b,who,txt,'top')); const f = Math.max(1 - seg(t, sc.a, sc.a+0.5), seg(t, sc.b-0.4, sc.b)); if (f>0){ ctx.fillStyle=`rgba(8,6,18,${f})`; ctx.fillRect(0,0,W,H);} }
function info() { return JSON.stringify({ total: TOTAL, SC: SC.map(s => ({ n: s.name, m: s.mood, a: s.a, b: s.b })), FX, LN }); }
