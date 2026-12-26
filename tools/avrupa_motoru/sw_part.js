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
