// ============ BAŞLIK ============
{ const sc = S('kart0', 'card'); beat(3.6); sc.draw = t => bgCard(t, '♛  Küçük Hanım Avrupa’da  ♛', '8. Bölüm: Çekya', '', ''); endS(sc); }

// ============ PERDE 1: PRAG / KARLOV KÖPRÜSÜ ============
{ const sc = S('prag', 'czech'); let tT, tTe, tPg, tSp, tNep, tTu, tAtt, tUc, tEnd, tPivo;
  beat(0.3);
  say(AY, 'Karlov Köprüsü. Otuz heykeli var.');
  say(KHN, 'Otuz heykel. Bir de ben.');
  say(AY, 'Dokunan şans bulurmuş.');
  tT = say(KHN, 'Hepsine dokunuyorum.', 0.1);
  tTe = beat(1.15); fx('tok', tT + 0.3); fx('tok', tT + 1.7); fx('tok', tTe - 0.2); fx('sparkle', tTe - 0.2);
  tPg = T; fx('whoosh', tPg);
  say(KHN, 'Güvercin kafamda!');
  say(AY, 'Şans diye düşün.');
  tSp = say(KHN, 'ÇİRKİN GÜVERCİN!', 0.1); fx('cig', tSp); fx('sprey', tSp + 0.1);
  say(AY, 'Güvercin kaçtı. Şans da kaçtı.');
  say(ZSAT, 'Su altı euro. Pivo bir euro.');
  say(KHN, 'Su neden bu kadar pahalı?');
  say(ZSAT, 'Burada su lüks.', 0.1);
  tPivo = say(AY, 'Bir pivo lütfen.');
  say(KHN, 'Ayı!');
  say(AY, 'Ekonomi.', 0.1);
  tNep = say(AY, 'Aziz Nepomuk. Dokun, dilek tut.');
  tTu = say(KHN, 'Tuttum. Söylemem.', 0.1); fx('sparkle', tTu + 0.5);
  beat(0.5); fx('whoosh', T - 0.5);
  tAtt = say(AY, 'Çantanı taşıyayım! Şemsiye? Çiçek?');
  say(KHN, 'Bu kadar değil!');
  say(KHN, 'Dilek fazla tuttu.');
  say(AY, 'Başka dilek var mı?');
  say(KHN, 'Evet. Biraz uzaklaş.');
  say(AY, 'Biraz ne kadar?');
  tUc = say(KHN, 'Üç adım.', 0.4); beat(0.5);
  sc.draw = t => {
    const khx = t < tNep ? K(t, [[tT, 300], [tTe, 780]]) : K(t, [[tNep + 0.5, 780], [tTu + 0.8, 960]]);
    const walkKH = (t >= tT && t < tTe) || (t >= tNep + 0.5 && t < tTu + 0.8);
    const gl = [tT + 0.3, tT + 1.7, tTe - 0.2, tTu + 0.6].map(m => czPulse(t, m + 0.2, 0.7));
    bgPrag(t, gl);
    NPC(t, 1170, PZSAT, ZSAT, { s: 0.9 }); czCart(1150);
    // Ayı
    let ayx, ayw, atti = t >= tAtt - 0.4;
    if (atti) { ayx = K(t, [[tAtt - 0.4, khx - 230], [tAtt + 0.2, khx - 110]]) - (t >= tUc ? K(t, [[tUc, 0], [tUc + 1.3, 130]]) : 0); ayw = (t < tAtt + 0.2) || (t >= tUc && t < tUc + 1.3) ? t * 9 : undefined; }
    else { ayx = t < tT ? 120 : K(t, [[tT, 120], [tTe, khx - 230]]); ayw = t >= tT && t < tTe + 0.4 ? t * 9 : undefined; if (t >= tTe) ayx = khx - 230; }
    // KH
    const angry = t >= tAtt + 3.0 && t < tAtt + 7.5;
    KH(t, { x: khx, expr: angry ? 'angry' : (t >= tPg && t < tSp ? 'surprised' : 'smug'), arms: t >= tSp && t < tSp + 1.4 ? 'cross' : 'down', walk: walkKH ? t * 8 : undefined, blush: 0.3 });
    AYI(t, { x: ayx, look: 1, walk: ayw, conf: t >= tAtt + 3.2 && t < tAtt + 9, blush: atti ? 0.6 : 0.3 });
    if (t >= tPivo && t < tPivo + 4) mug(ayx + 86, GY - 150, 1.4);
    if (atti) {
      if (t < tAtt + 9.5) { suitcase(ayx + 30, GY + 8, 0.05); czBigUmb(khx, GY - 440, 1.0, '#c64a8a'); line([[khx, GY - 440], [ayx + 62, GY - 190]], 6, '#3a2a1a'); tulipProp(ayx + 80, GY - 150, 1.3, 0.2, '#e02a3a'); }
    }
    // güvercin
    if (t >= tPg && t < tSp + 0.9) { const u = seg(t, tPg, tPg + 0.55); const lx = khx + 6, ly = GY - 438; if (t < tSp + 0.25) pigeon(lerp(1320, lx, u), lerp(80, ly, u * u), 1.5, t, u < 1); else { const v = seg(t, tSp + 0.25, tSp + 0.9); pigeon(lx + v * 500, ly - v * 380, 1.5, t, true); } }
    if (t >= tSp && t < tSp + 1.4) { bottle(khx + 120, GY - 290, 0.4, '#d9a0ff'); puffs(khx, GY - 410, t, tSp, 1.4, 12); }
    if (t >= tNep && t < tNep + 3) { }
    [[tT + 0.3, 300], [tT + 1.7, 540], [tTe - 0.2, 780], [tTu + 0.5, 1020]].forEach(([m, x]) => { if (t >= m && t < m + 0.7) txtPop(x, 330, m === tTu + 0.5 ? '✨' : 'TOK!', t, m, m === tTu + 0.5 ? 70 : 44, '#8a5a20', 0.65); });
    if (t >= tAtt && t < tAtt + 1.6) txtPop(khx, 300, 'AYI?!', t, tAtt + 0.1, 46, '#c64a4a', 1.3);
  }; endS(sc); }

// ============ PERDE 2: ESKİ ŞEHİR / ORLOJ + SAZAN ============
{ const sc = S('orloj', 'czech'); let tR0, tOl, tPv, tSpr, tRun, tSt, tMol, tSz, tFree, tEnd, tBy;
  beat(0.3);
  say(AY, 'Orloj. Altı yüz yıldır işliyor.');
  say(KHN, 'Saat kaç?');
  say(ZRB, 'Hangisi? Bohemya, Babil, yıldız saati.');
  say(KHN, 'Normal saat.', 0.1);
  say(ZRB, 'Normal yok.', 0.3);
  tR0 = beat(0.9); fx('bell', tR0); fx('bell', tR0 + 0.5); fx('bell', tR0 + 1.0);
  tOl = say(ZOL, 'Selam. Ben Ölüm.');
  say(AY, 'Memnun olduk. Biz kaçıyoruz.');
  tPv = say(ZOL, 'Pivo?', 0.3);
  tSpr = say(KHN, 'ÇİRKİN ÖLÜM!', 0.1); fx('cig', tSpr); fx('sprey', tSpr + 0.1);
  tRun = beat(1.0); fx('whoosh', tRun); fx('slap', tRun + 0.4);
  tSt = say(ZRB, 'Ölüm kaçtı! Saat durdu!');
  tMol = say(HRK, 'Pivo molası!', 0.3); fx('coin', tMol + 0.3);
  tSz = say(ZSZ, 'Canlı sazan! Akşam yemeği!');
  say(KHN, 'Canlı mı?!');
  say(ZSZ, 'Küvette bekletilir. Gelenek.');
  say(KHN, 'Adı ne?');
  say(ZSZ, 'Yemek.', 0.2);
  say(KHN, 'Adı Kadir. Yemiyoruz.');
  say(AY, 'Tamam, Küçük Hanım.', 0.1);
  tBy = say(AY, 'Kadir’i satın alıyorum.'); fx('coin', tBy + 0.4);
  say(ZSZ, 'On euro. Ya da iki pivo.');
  say(KHN, 'Kadir bizimle gelecek.');
  say(AY, 'Otelde küvet ona.');
  say(KHN, 'Ben nerede yıkanırım?');
  tFree = say(AY, 'Kadir’den sonra.', 0.4); beat(0.4);
  sc.draw = t => {
    bgOldTown(t);
    const ringing = t >= tR0 && t < tR0 + 4.6; const fled = t >= tRun; const stopped = t >= tSpr + 1.2;
    czOrloj(690, t, ringing ? (t - tR0) : 0, stopped);
    if (!fled) czDeath(555, 300, 0.8, t, ringing || (t >= tOl && t < tPv + 3) ? Math.sin(t * 9) * 0.25 : 0, ringing);
    else if (t < tRun + 1.0) czDeath(K(t, [[tRun, 555], [tRun + 0.9, -120]]), GY - 200, 0.9, t, 0, false);
    // rehber + sazancı
    NPC(t, 880, PZRB, ZRB, { s: 0.9 });
    NPC(t, 1170, PZSZ, ZSZ, { s: 0.9 }); czStallR(1150, t, true);
    // kalabalık: pivo molası
    if (t >= tMol - 0.2) { [[780, PZSAT], [980, PZBK], [1040, PZRB]].forEach(([x, p], i) => { NPC(t, x, p, null, { s: 0.6, y: GY - 36, dir: -1 }); mug(x - 40, GY - 36 - 240 + Math.sin(t * 6 + i) * 6, 0.8); }); }
    // karakterler
    const sprayK = t >= tSpr && t < tSpr + 1.4;
    KH(t, { x: 230, expr: sprayK ? 'angry' : (t >= tOl && t < tSpr ? 'surprised' : 'smug'), arms: sprayK ? 'cross' : 'down', blush: 0.3 });
    AYI(t, { x: 440, look: 1, conf: t >= tOl && t < tSpr, blush: t >= tBy ? 0.6 : 0.3 });
    if (t >= tBy && t < tBy + 5) ctx.save(), ctx.restore();
    if (t >= tSpr && t < tSpr + 1.4) { bottle(350, GY - 290, 0.4, '#d9a0ff'); puffs(555, 300, t, tSpr, 1.4, 12); }
    if (t >= tRun && t < tRun + 1.0) txtPop(600, 340, 'ÇAT!', t, tRun + 0.35, 46, '#8a5a20', 0.6);
    if (t >= tMol && t < tMol + 1.6) txtPop(900, 380, 'PİVO!', t, tMol, 50, '#e8a020', 1.3);
    if (t >= tR0 && t < tR0 + 1.3) txtPop(690, 110, 'DANG! DANG!', t, tR0 + 0.1, 46, '#c8a020', 1.2);
    // sazan sahnesi: Ayı küvetle
    if (t >= tBy + 0.6) { czTub(360, GY + 8, 0.7, t, true); }
    if (t >= tFree && t < tFree + 1.6) txtPop(500, 330, '💧', t, tFree + 0.1, 60, '#2a7ac8', 1.2);
  }; endS(sc); }

// ============ PERDE 3: JOSEFOV / GOLEM ============
{ const sc = S('golem', 'czech'); let tG0, tEm, tLift, tDrop, tWat, tBack, tBar, tDon, tOt, tKalk, tDin, tEnd;
  beat(0.3);
  say(ZRB, 'Josefov. Haham Löw balçıktan dev yaptı.');
  say(KHN, 'Balçıktan dev? Sevimli mi?');
  say(ZRB, 'Emirleri aynen yapar.', 0.3);
  tEm = say(ZGL, 'EMİR?', 0.1); fx('boom', tEm);
  tLift = say(KHN, 'Bavullarımı kaldır.', 0.1);
  say(ZGL, 'Kaldırdım.');
  tDrop = say(KHN, 'Şimdi bırak.', 0.1); fx('boom', tDrop + 0.5);
  say(KHN, 'Bavullarım!');
  say(ZGL, 'Bırak dediniz.');
  say(ZRB, 'Aynen yapar.', 0.3);
  tWat = say(KHN, 'Bana su getir.', 0.05); fx('boom', tWat + 0.4); fx('boom', tWat + 0.9);
  tBack = beat(1.2); fx('boom', tBack); fx('boom', tBack + 0.6);
  tBar = say(ZGL, 'Su getirdim.');
  say(KHN, 'Bu pivo!');
  say(ZGL, 'Burada su pivodur.', 0.1);
  say(AY, 'Golem de Çek.', 0.3);
  say(KHN, 'Ayı da böyle dinlese.');
  say(AY, 'Dinlerim.');
  tDon = say(KHN, 'Aynen mi? Dön!', 0.1);
  beat(0.9);
  tOt = say(KHN, 'Otur!', 0.1);
  beat(0.7);
  say(KHN, 'Sevimli.');
  say(AY, 'Rica olsa yeterdi.');
  tKalk = say(KHN, 'Rica ederim. Kalk.', 0.3);
  tDin = say(KHN, 'Golem, dinlen.', 0.1);
  say(ZGL, 'Dinleniyorum.', 0.3); fx('boom', T - 1.8);
  beat(0.9);
  say(ZRB, 'Üç yüz yıl uyudu. Yine uyudu.', 0.4); beat(0.4);
  sc.draw = t => {
    bgJosefov(t);
    const gX = t < tWat + 0.4 ? 920 : (t < tWat + 1.5 ? K(t, [[tWat + 0.4, 920], [tWat + 1.5, 1500]]) : (t < tBack ? 1500 : K(t, [[tBack, 1500], [tBack + 1.2, 920]])));
    const gWalk = (t >= tWat + 0.4 && t < tWat + 1.5) || (t >= tBack && t < tBack + 1.2) ? t * 9 : undefined;
    const lying = t >= tDin + 2.2; const awake = t >= tEm - 0.2 && !lying;
    NPC(t, 170, PZRB, ZRB, { s: 0.9, dir: 1 });
    // Golem
    if (lying) { czGolem(1020, GY - 40, 0.8, t, { rot: -1.5708, eyes: 0, dir: -1 }); zzz(950, GY - 160, t); }
    else czGolem(gX, GY, 0.8, t, { eyes: awake ? 1 : 0, walk: gWalk, arms: (t >= tLift + 1.2 && t < tDrop + 0.2) ? 'up' : ((t >= tBack && t < tBar) ? 'up' : 'down'), talk: (t >= tEm && t < tEm + 1.2) || (t >= tBar && t < tBar + 6) ? Math.max(0, Math.sin(t * 12)) > 0.3 : 0 });
    // bavullar
    const bx = 430;
    if (t < tLift + 0.7) { suitcase(bx, GY + 6, 0); suitcase(bx + 60, GY + 6, 0.08); }
    else if (t < tDrop + 0.2) { const u = seg(t, tLift + 0.7, tLift + 1.6); suitcase(lerp(bx, gX - 40, u), lerp(GY + 6, GY - 520, u), 0); suitcase(lerp(bx + 60, gX + 40, u), lerp(GY + 6, GY - 540, u), 0.08); }
    else { const u = seg(t, tDrop + 0.2, tDrop + 0.7); const y1 = lerp(GY - 520, GY + 6, u * u); suitcase(gX - 40 + (t > tDrop + 0.7 ? -30 : 0), y1, t > tDrop + 0.7 ? 0.3 : 0); suitcase(gX + 40 + (t > tDrop + 0.7 ? 30 : 0), y1 - 20 * (1 - u) + 6, t > tDrop + 0.7 ? -0.5 : 0.08); if (t > tDrop + 0.7 && t < tDrop + 1.6) { txtPop(gX, 360, 'ÇATT!', t, tDrop + 0.7, 50, '#8a5a20', 0.9); } }
    if (t >= tBack && t < tBar + 6) czBarrel(gX + 20, GY - 440, 0.9);
    // KH + Ayı
    const khAng = t >= tDrop && t < tDrop + 4;
    KH(t, { x: 300, expr: khAng ? 'angry' : (t >= tDin ? 'smug' : (t >= tBar ? 'pout' : 'smug')), arms: khAng ? 'cross' : 'down', blush: 0.3 });
    const spinning = t >= tDon + 0.9 && t < tDon + 2.0; const sit = t >= tOt + 0.8 && t < tKalk;
    ctx.save();
    if (spinning) { const k = seg(t, tDon + 0.9, tDon + 1.9); ctx.translate(560, 0); ctx.scale(Math.cos(k * 6.283), 1); ctx.translate(-560, 0); }
    if (sit) { ctx.translate(0, GY + 12); ctx.scale(1, 0.78); ctx.translate(0, -(GY + 12)); }
    AYI(t, { x: 560, look: 1, blush: t >= tDon ? 0.6 : 0.3, conf: t >= tDon && t < tOt });
    ctx.restore();
    if (t >= tDon + 1.9 && t < tDon + 2.8) txtPop(560, 300, '😳', t, tDon + 1.9, 60, '#c64a4a', 0.9);
  }; endS(sc); }

// ============ PERDE 4: ČESKÝ KRUMLOV / AYI ÇUKURU ============
{ const sc = S('krumlov', 'czech'); let tFall, tSpr, tHs, tLift, tBow, tSign, tSig2, tEnd, tSp1;
  beat(0.3);
  say(AY, 'Český Krumlov. Masal şehri.');
  say(AY, 'Kale hendeğinde gerçek ayılar yaşar.');
  say(KHN, 'Senin akrabaların mı?');
  say(AY, 'Uzaktan.', 0.2);
  say(ZBK, 'Üç yüz yıldır kaleyi beklerler.');
  tHs = say(KHN, 'Hörümcek! Ayı, bak!');
  tSpr = say(KHN, 'ÇİRKİN HÖRÜMCEK!', 0.1); fx('cig', tSpr); fx('sprey', tSpr + 0.1);
  tFall = beat(1.2); fx('whoosh', tFall); fx('tok', tFall + 1.1);
  say(KHN, 'Ayı!');
  say(ZBK, 'Ayılar ısırmaz. Genelde.', 0.3);
  tBow = beat(1.0); fx('sparkle', tBow);
  say(ZBK, 'Seni kral seçtiler.');
  say(AY, 'Akraba.', 0.1);
  tLift = beat(1.2); fx('rise', tLift - 0.1); fx('whoosh', tLift + 1.0);
  tSign = say(ZBK, 'Tabelayı oku: Ayılara pivo yok.');
  say(AY, 'Bana da yazıyor mu?');
  tSig2 = say(ZBK, 'Sen turistsin. Sana serbest.', 0.3);
  say(KHN, 'Çukura düşünce korktum.');
  say(AY, 'Neden?');
  say(KHN, 'Bavullar sende kalırdı.');
  say(AY, 'Biliyorum.', 0.4); beat(0.4);
  sc.draw = t => {
    bgKrumlov(t); czEnclosure(t);
    const bearsIn = t >= tFall + 0.9;
    const bx1 = bearsIn ? K(t, [[tFall + 0.9, 1100], [tFall + 1.8, 880]]) : 1100, bx2 = bearsIn ? K(t, [[tFall + 0.9, 1220], [tFall + 1.8, 1010]]) : 1220;
    const bowK = t >= tBow ? Math.max(0, Math.sin(Math.min(1, seg(t, tBow, tBow + 0.8)) * 3.14)) : 0;
    const carry = t >= tLift && t < tLift + 1.4;
    czBear(bx1, GY - 10, 0.85, -1, t, { bow: bowK, up: t >= tLift ? 1 : 0 }); czBear(bx2, GY - 10, 0.8, -1, t, { bow: bowK, up: t >= tLift ? 1 : 0, ph: 2 });
    // örümcek (Ayı'nın omzunda, sprey öncesi)
    const khx = 200, ay0 = 640;
    let ayx = ay0, ayy = 0, ayr = 0, inside = false;
    if (t >= tSpr + 0.35 && t < tFall + 1.1) { const u = seg(t, tSpr + 0.35, tFall + 1.0); ayx = lerp(ay0, 960, u); ayy = -Math.sin(u * 3.14) * 330; ayr = u * 6.28; inside = u > 0.7; }
    else if (t >= tFall + 1.1 && t < tLift) { ayx = 960; inside = true; }
    else if (t >= tLift) { const u = seg(t, tLift, tLift + 1.4); ayx = lerp(960, 640, u); ayy = -Math.sin(u * 3.14) * 240; inside = u < 0.45; }
    if (t < tSpr + 0.2) czSpider(ay0 + 30, GY - 330 + Math.sin(t * 5) * 6, 1.2, t);
    KH(t, { x: khx, expr: t >= tHs && t < tSpr ? 'surprised' : (t >= tSpr && t < tSpr + 1.6 ? 'angry' : 'smug'), arms: t >= tSpr && t < tSpr + 1.4 ? 'cross' : 'down', blush: 0.3 });
    const drawAy = () => { ctx.save(); ctx.translate(ayx, GY + ayy); ctx.rotate(ayr); ctx.translate(-ayx, -GY); AYI(t, { x: ayx, look: 1, conf: t >= tFall && t < tLift, blush: 0.4 }); ctx.restore(); if (t >= tBow + 0.2 && t < tLift + 5) { /* taç */ } };
    if (inside) drawAy();
    czRail();
    sign(1040, 420, 'AYILARA PİVO VERMEYİN', 400);
    if (!inside) drawAy();
    // bakıcı sol arkada
    NPC(t, 430, PZBK, ZBK, { s: 0.9, dir: 1 });
    if (t >= tSpr && t < tSpr + 1.4) { bottle(330, GY - 290, 0.4, '#d9a0ff'); puffs(ay0, GY - 300, t, tSpr, 1.4, 12); }
    if (t >= tFall + 1.1 && t < tFall + 2.0) txtPop(960, 400, 'TOK!', t, tFall + 1.1, 50, '#8a5a20', 0.8);
    if (t >= tBow && t < tBow + 1.4) for (let i = 0; i < 5; i++) { ctx.font = `bold 34px ${FONT}`; ctx.fillStyle = '#ffd24a'; ctx.textAlign = 'center'; ctx.fillText('★', 880 + i * 60, 360 - ((t - tBow) * 40) % 40 + Math.sin(i) * 10); }
    if (t >= tSig2 && t < tSig2 + 2.5) txtPop(1040, 380, '🍺', t, tSig2 + 0.5, 54, '#e8a020', 1.5);
  }; endS(sc); }

// ============ PERDE 5: PLZEŇ / PİVO MAHZENİ ============
{ const sc = S('plzen', 'czech'); let tSu, tFreeze, tMir, tFlip, tEko, tOx0, tOx1, tSh, tShLand, tCall, tQ, tEnd;
  beat(0.3);
  say(AY, 'Plzeň. Pilsner birası burada doğdu.');
  say(KHN, 'Bira mahzeni nerede?');
  say(ZBM, 'Dokuz kilometre. Hepsi pivo.', 0.2);
  tSu = say(KHN, 'Bir su alabilir miyim?', 0.3);
  tFreeze = say(ZBM, 'Su?', 0.1);
  say(HRK, 'Su?!', 0.3);
  tMir = say(ZBM, 'İlk kez su isteniyor. Mucize.');
  tFlip = beat(0.8); fx('tik', tFlip); fx('sparkle', tFlip + 0.1);
  say(HRK, 'Yaşasın!', 0.1);
  say(ZBM, 'Talep arttı. Su artık ucuz.');
  say(AY, 'Pivo altı euro mu?');
  say(ZBM, 'Arz ve talep.', 0.1);
  tEko = say(AY, 'Ekonomi…', 0.4);
  tOx0 = beat(0.8); fx('whoosh', tOx0); fx('sparkle', tOx0 + 0.1);
  say(OK, 'Pilsner altın rengi. Benim tipim.');
  say(KHN, 'Sana soran yok.', 0.1);
  say(OK, 'Hanımlar sıcakmış. Kontrol edeceğim.');
  say(KHN, 'Önce biraya bak.');
  say(OK, 'Köpüğü bol. Beğendim.', 0.1);
  tOx1 = beat(0.5); fx('whoosh', tOx1); fx('sparkle', tOx1 + 0.1); beat(0.3);
  say(KHN, 'Noel arifesi. Ayakkabı atılır.');
  say(AY, 'Neden?');
  say(KHN, 'Kapıya dönerse evlenirim.');
  say(AY, 'Hangi kapı?');
  tSh = say(KHN, 'Bilmem. Kapı.', 0.1); tShLand = tSh + 1.5; fx('whoosh', tSh + 0.5); fx('tok', tShLand);
  beat(0.9);
  say(AY, 'Ayakkabı bana bakıyor.');
  say(KHN, 'Şaşı ayakkabı.');
  say(AY, 'Sadık ayakkabı.', 0.5);
  tCall = say(KHN, '1’den 5’e yıldız verin. Aşağıdan!', 0.1);
  tQ = say(KHN, 'Hangi sahne? 1, 2 ya da 3 yazın!', 0.4); beat(1.0);
  sc.draw = t => {
    const flip = t >= tFlip;
    bgPils(t, flip);
    // müşteriler
    const drop = t >= tFreeze;
    [[90, PZSAT], [230, PZSZ], [20, PZBK]].forEach(([x, p], i) => { NPC(t, x + 40, p, null, { s: 0.58, y: GY - 34, dir: 1 }); const my = GY - 34 - 232; if (!drop || t > tMir + 3) mug(x + 90, my, 0.8); else { const u = seg(t, tFreeze, tFreeze + 0.6); mug(x + 90, lerp(my, GY - 20, u * u), 0.8); } });
    // barmen
    NPC(t, 1100, PZBM, ZBM, { s: 0.9 }); barCounter(); mug(1010, 520, 1.1); mug(1180, 520, 1.1);
    if (t >= tMir && t < tMir + 3) { ell(1085, GY - 330, 5, 8, '#9fd6ff'); ell(1112, GY - 320, 5, 8, '#9fd6ff'); }
    flashT(t, tFlip + 0.1, 0.4);
    // karakterler
    const oxOn = t >= tOx0 + 0.3 && t < tOx1 + 0.3;
    const tr = t >= tSh && t < tSh + 1.0;
    KH(t, { x: 300 + (t >= tOx1 ? 340 : 0), expr: t >= tSu && t < tFreeze + 1 ? 'smug' : (t >= tShLand ? 'shy' : 'smug'), arms: 'down', blush: t >= tShLand ? 0.6 : 0.3, dir: t >= tSh - 0.1 ? -1 : 1 });
    if (oxOn) AYI(t, { x: 640, ox: true, look: 1, blush: 0.3 });
    else if (t < tOx0 + 0.3 || t >= tOx1 + 0.3) AYI(t, { x: t >= tOx1 ? 380 : 560, look: 1, blush: t >= tShLand ? 0.6 : 0.3, dir: t >= tOx1 ? 1 : 1 });
    if (t >= tOx0 && t < tOx0 + 1.2) puffs(600, 520, t, tOx0, 1.2, 12);
    if (t >= tOx1 && t < tOx1 + 1.2) puffs(600, 520, t, tOx1, 1.2, 12);
    // ayakkabı
    if (t >= tSh + 0.5 && t < tShLand + 5) { const u = seg(t, tSh + 0.5, tShLand); const x = lerp(630, 470, u), y = GY - 300 - Math.sin(u * 3.14) * 260 + u * u * 300; if (u < 1) slipper(x, y, -u * 9); else slipper(470, GY + 8, 0.0); }
    if (t >= tShLand && t < tShLand + 2.5) txtPop(470, 520, '💕', t, tShLand, 50, '#e8508a', 2.0);
    if (t >= tFlip && t < tFlip + 1.6) txtPop(400, 320, 'ZAM!', t, tFlip + 0.2, 56, '#c64a4a', 1.2);
    if (t >= tEko && t < tEko + 2.0) txtPop(560, 230, '📈', t, tEko, 60, '#2a7ac8', 1.6);
    if (t >= tCall && t < tCall + 3.4) { ctx.save(); ctx.globalAlpha = Math.min(1, seg(t, tCall, tCall + 0.4)); ctx.font = `bold 58px ${FONT}`; ctx.textAlign = 'center'; ctx.lineWidth = 9; ctx.strokeStyle = '#2a1a3a'; ctx.fillStyle = '#ffd24a'; ctx.strokeText('⭐ 1-5 YILDIZ VERİN ⭐', 640, 215); ctx.fillText('⭐ 1-5 YILDIZ VERİN ⭐', 640, 215); ctx.restore(); }
    if (t >= tQ && t < tQ + 3.3) { ctx.save(); ctx.globalAlpha = Math.min(1, seg(t, tQ, tQ + 0.4)); ctx.textAlign = 'center'; ctx.lineWidth = 8; ctx.strokeStyle = '#2a1a3a'; ctx.font = `bold 42px ${FONT}`; ctx.fillStyle = '#9fd6ff'; const L = ['1 = ÖLÜM SAATİ', '2 = GOLEM', '3 = AYILAR']; ctx.strokeText('HANGİ SAHNE? YAZIN:', 640, 160); ctx.fillText('HANGİ SAHNE? YAZIN:', 640, 160); ctx.font = `bold 46px ${FONT}`; ctx.fillStyle = '#ffd24a'; L.forEach((s, i) => { ctx.strokeText(s, 640, 220 + i * 54); ctx.fillText(s, 640, 220 + i * 54); }); ctx.restore(); }
  }; endS(sc); }

// ============ KAPANIŞ ============
{ const sc = S('son', 'card'); beat(4.5); sc.draw = t => bgCard(t, 'Devam edecek…', 'Bölüm 9: Avusturya', '⭐ 1-5 yıldız verin · Hangi sahne? 1, 2 ya da 3 yazın! ⭐', ''); endS(sc); }
const TOTAL = T; function render(t) { ctx.setTransform(1,0,0,1,0,0); ctx.globalAlpha=1; ctx.textBaseline='alphabetic'; let sc = SC[SC.length-1]; for (const s of SC) if (t >= s.a && t < s.b) { sc = s; break; } sc.draw(t); if (sc.mood !== 'card') LN.forEach(([a,b,who,txt]) => subtitle(t,a,b,who,txt,'top')); const f = Math.max(1 - seg(t, sc.a, sc.a+0.5), seg(t, sc.b-0.4, sc.b)); if (f>0){ ctx.fillStyle=`rgba(8,6,18,${f})`; ctx.fillRect(0,0,W,H);} }
function info() { return JSON.stringify({ total: TOTAL, SC: SC.map(s => ({ n: s.name, m: s.mood, a: s.a, b: s.b })), FX, LN }); }
