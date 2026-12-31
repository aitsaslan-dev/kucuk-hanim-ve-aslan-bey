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
