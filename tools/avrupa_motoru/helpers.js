// ---------- Zeus ----------
function drawZeus(o) {
  const { x, y, s, dir = 1, t = 0 } = o;
  const al = o.alive == null ? 1 : o.alive, talk = o.talk || 0, bolt = o.bolt || 0, hit = o.hit || 0;
  const pal = o.pal || {};
  const skin = pal.skin || mix('#9a9aa2', '#f0c4a0', al), robe = pal.robe || mix('#b4b4bc', '#fbf6ea', al), edge = pal.edge || mix('#7e7e88', '#d9cfb8', al), hair = pal.hair || mix('#c8c8d0', '#f4f4f4', al);
  const walk = o.walk == null ? 0 : Math.sin(o.walk);
  ctx.save(); ctx.translate(x, y - (o.walk == null ? 0 : Math.abs(Math.cos(o.walk)) * 8)); ctx.scale(s * dir, s);
  ctx.rotate(hit * Math.sin(t * 40) * 0.05);
  // bacaklar + sandalet
  [[-24, walk, true], [24, -walk, false]].forEach(([hx, sw, back]) => {
    const fx = hx + sw * 30; line([[hx, -180], [fx, -14]], 30, skin);
    ell(fx + 8, -8, 28, 11, '#7a5230');
  });
  // cüppe
  poly([[-70, -170], [70, -170], [92, -4 - 0], [-92, -4]].map(p => [p[0], p[1] < -100 ? p[1] : p[1] - 140]), robe, edge, 2.5);
  poly([[-62, -330], [62, -330], [82, -140], [-82, -140]], robe, edge, 2.5);
  poly([[-62, -330], [30, -330], [-6, -140], [-82, -140]], mix(edge, robe, 0.5));
  ctx.beginPath(); ctx.moveTo(-60, -330); ctx.lineTo(60, -210); ctx.lineWidth = 16; ctx.strokeStyle = edge; ctx.stroke();
  // kollar
  const raise = o.raise == null ? 0 : o.raise;
  line([[-58, -320], [-88, -250], [-80, -190]], 24, skin);
  ell(-80, -184, 14, 14, skin);
  if (raise > 0) { line([[58, -320], [lerp(88, 70, raise), lerp(-250, -420, raise)], [lerp(84, 70, raise), lerp(-190, -500, raise)]], 24, skin); ell(lerp(84, 70, raise), lerp(-184, -508, raise), 14, 14, skin); }
  else { line([[58, -320], [94, -250], [118, -200]], 24, skin); ell(120, -196, 14, 14, skin); }
  // yıldırım
  if (bolt >= 0 && !o.prop) {
    const bx = raise > 0 ? 70 : 128, by = raise > 0 ? -508 : -196;
    ctx.save(); ctx.translate(bx, by); ctx.rotate(raise > 0 ? 0 : -0.5);
    poly([[-8, -70], [12, -70], [0, -30], [18, -30], [-10, 30], [-2, -8], [-18, -8]], bolt > 0.5 ? '#fff3a0' : '#ffd24a', '#c08a10', 2);
    ctx.restore();
  }
  if (o.prop === 'trident') { ctx.save(); ctx.translate(122, -196); line([[0, 70], [0, -190]], 8, '#c9a42e'); line([[-26, -190], [26, -190]], 8, '#c9a42e'); [-26, 0, 26].forEach(px => { line([[px, -190], [px, -232]], 8, '#c9a42e'); poly([[px - 8, -232], [px + 8, -232], [px, -256]], '#c9a42e'); }); ctx.restore(); }
  if (o.prop === 'cup') { ctx.save(); ctx.translate(124, -214); poly([[-18, -24], [18, -24], [11, 12], [-11, 12]], '#e0b030', '#9a7a10', 2); ell(0, -24, 18, 5, '#7a1030'); ctx.restore(); }
  // kafa
  ctx.translate(0, -360);
  ell(0, 0, 54, 60, skin);
  ell(0, -42, 58, 28, hair); ell(-52, -6, 18, 40, hair); ell(52, -6, 18, 40, hair);
  // defne
  for (let k = -4; k <= 4; k++) { ell(k * 14, -62 + Math.abs(k) * 4, 9, 5, pal.leaf || mix('#6a6a72', '#5fa04a', al), k * 0.3); }
  // yüz
  ell(-20, -6, 9, 9, '#fff'); ell(20, -6, 9, 9, '#fff');
  ell(-20 + (o.look || 0) * 3, -6, 4, 4, al > 0.5 ? '#2a6aa8' : '#555'); ell(20 + (o.look || 0) * 3, -6, 4, 4, al > 0.5 ? '#2a6aa8' : '#555');
  const ang = o.angry || 0;
  line([[-34, -20 - ang * 4], [-8, -16 + ang * 8]], 6, hair); line([[34, -20 - ang * 4], [8, -16 + ang * 8]], 6, hair);
  ell(0, 6, 8, 6, mix(skin, '#c88', 0.3));
  if (o.snakes) { for (let i = 0; i < 7; i++) { const bx = -46 + i * 15.3, w = Math.sin(t * 5 + i * 1.7) * 10; ctx.beginPath(); ctx.moveTo(bx, -50); ctx.quadraticCurveTo(bx + w, -90, bx + w * 1.6 + (i - 3) * 6, -112 - (i % 2) * 14); ctx.lineWidth = 7; ctx.strokeStyle = o.snakeCol || '#4a9a4a'; ctx.lineCap = 'round'; ctx.stroke(); ell(bx + w * 1.6 + (i - 3) * 6, -114 - (i % 2) * 14, 7, 5, o.snakeCol || '#4a9a4a'); } }
  // sakal
  if (!o.nobeard) poly([[-48, 12], [48, 12], [34, 96], [0, 120], [-34, 96]], hair, mix(hair, '#999', 0.4), 2);
  ell(0, 34 + talk * 4, 22, 5 + talk * 12, '#5a1f1f');
  ctx.restore();
}

// ---------- ortak sahne parçaları ----------
function atina(t, k) {
  const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#9fd6f2'); g.addColorStop(0.55, '#ffe9c4'); g.addColorStop(1, '#f1d09a');
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  ell(1120, 110, 52, 52, '#fff3b0');
  [[140, 120, 90], [420, 80, 110], [760, 130, 80]].forEach(([x, y, r], i) => { ell(x + Math.sin(t * 0.2 + i) * 10, y, r, r * 0.45, 'rgba(255,255,255,0.8)'); });
  // Akropolis (uzak)
  ctx.fillStyle = '#e8cfa0'; ctx.fillRect(0, 380, W, 320);
  poly([[40, 400], [330, 330], [620, 400]], '#dcc08a');
  for (let i = 0; i < 7; i++) { ctx.fillStyle = '#f6ead0'; ctx.fillRect(80 + i * 62, 340, 30, 80); ctx.fillStyle = '#e2d2ae'; ctx.fillRect(80 + i * 62 + 22, 340, 8, 80); }
  poly([[60, 340], [250, 296], [440, 340]], '#f0e2c0', '#d8c598', 2);
  // zemin
  ctx.fillStyle = '#d9b87c'; ctx.fillRect(0, 600, W, 120);
  ctx.fillStyle = '#c8a468'; for (let x = 0; x < W; x += 90) ctx.fillRect(x, 600, 4, 120);
  // zeytin ağacı
  line([[1160, 620], [1170, 470]], 20, '#6a4c30'); ell(1170, 440, 90, 54, '#7a9a5a'); ell(1120, 470, 60, 34, '#8aac66');
}
function kaide(x, y) { ctx.fillStyle = '#d9d2c2'; ctx.fillRect(x - 100, y, 200, 120); ctx.fillStyle = '#c4bca8'; ctx.fillRect(x - 112, y - 12, 224, 22); ctx.fillStyle = '#b3ab96'; ctx.fillRect(x - 112, y + 108, 224, 14); ctx.fillStyle = '#7a7568'; ctx.font = `bold 30px ${FONT}`; ctx.textAlign = 'center'; ctx.fillText('ZEUS', x, y + 66); }
function gazete(x, y, ang, s) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(ang); ctx.scale(s, s);
  ctx.fillStyle = '#f2f0e6'; ctx.beginPath(); ctx.roundRect(-16, -150, 32, 150, 8); ctx.fill();
  ctx.fillStyle = '#9a968a'; for (let i = 0; i < 9; i++) ctx.fillRect(-11, -140 + i * 15, 22, 4);
  ell(0, -150, 16, 7, '#d8d4c4');
  ctx.restore();
}
function flash(t, c, w) { const k = Math.max(0, 1 - Math.abs(t - c) / w); if (k > 0) { ctx.fillStyle = `rgba(255,255,255,${k})`; ctx.fillRect(0, 0, W, H); } }
function bam(x, y, txt, t, t0, size) { if (t < t0 || t > t0 + 0.7) return; const k = seg(t, t0, t0 + 0.1); ctx.save(); ctx.translate(x, y); ctx.rotate(-0.15); ctx.scale(0.6 + 0.5 * k, 0.6 + 0.5 * k); ctx.font = `bold ${size}px ${FONT}`; ctx.textAlign = 'center'; ctx.lineWidth = 10; ctx.strokeStyle = '#fff'; ctx.fillStyle = '#e24e4e'; ctx.strokeText(txt, 0, 0); ctx.fillText(txt, 0, 0); ctx.restore(); }

