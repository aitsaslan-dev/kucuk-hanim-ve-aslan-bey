# Avrupa Turu — günlük video motoru

Her gün 19:00'da (İstanbul) yeni bir ülke. Bölüm 1: Yunanistan (yayında). Sıra: İtalya, İspanya, Fransa, İngiltere, Almanya, Hollanda, Çekya, Avusturya, İsviçre, Portekiz, Macaristan… (günde bir).

## Boru hattı
- `scene.js`  karakter motoru (drawMasha=Küçük Hanım, drawBear=Ayı, drawOx=Öküz, subtitle, K/seg/lerp yardımcıları). `helpers.js` yan karakter/tanrı çizimi.
- `film.js`   o günün senaryosu (şu an Yunanistan). Senaryo sırayla yazılır: `S(ad,ruh)` sahne açar, `say(kim,metin,boşluk)` altyazı ekler, `beat(sn)`, `fx(ad,t)` ses efekti, `endS(sc)`; `sc.draw=t=>{...}` çizer. Her ~120 sn bir perde (5 perde ≈ 10 dk), perdeler arası kart yok; başta başlık, sonda "Devam edecek…" kartı.
- Yeni gün için: `film.js`'yi `yunanistan_film.js` gibi kopyala, yeni ülkenin senaryosunu yaz (arka planlar + sahneler), `film.html` `film.js`'yi yükler.
- Test: `python3 chk.py 12 60 130 ...` (kare kontrolü + `info.json`). Müzik: `python3 music.py` (info.json'dan `music.wav`).
- Render (iki yarı paralel): `PAGE=film.html python3 render.py scene 0 304 p1.mp4 &` ve `... scene 304 TOPLAM p2.mp4`; ~15-25 dk sürer, arka planda başlatıp bekle. Birleştir: ffmpeg concat, sonra `ffmpeg -i video.mp4 -i music.wav -c:v copy -c:a aac -b:a 160k -ac 2 -shortest -movflags +faststart`. Siteye koymadan önce `-crf 25` ile yeniden kodla.
- Siteye: `avrupa_tur/avrupa_tur_NN_ulke.mp4` + `.jpg` poster; `index.html` içindeki `<div id="tur-liste">` başına YENİ `<article>` ekle (en yeni üstte; `<h2>✈️ Avrupa Turu · Gün N: Ülke</h2>`). Dosya adı `avrupa_tur_` ile başlarsa sayfa otomatik yıldız puanı gösterir. Push: `git -c push.negotiate=true push -q origin HEAD:main`.

## Geri bildirim döngüsü
- Veri: `data/etkilesim.json` (Actions 5 dk'da bir günceller, önce `git pull`). `puan[anahtar]={t:toplam,n:oy}` ortalama = t/n; `ilk_yorum[anahtar]` = o videoya gelen İLK yorum (kalıcı) = izleyici geri bildirimi. `yorum[anahtar]` son 24 saat yorumlar.
- Anahtar = dosya adı (uzantısız), ör. `avrupa_tur_01_yunanistan`.
- Her gün: bir önceki videonun puanı + ilk yorumu + diğer yorumlar okunur, `GUNLUK.md`'ye yazılır; "ne tuttu / ne tutmadı" çıkarılır; yeni bölümde somut olarak uygulanır (gag türü, tempo, ses, uzunluk). Puan yoksa/yorum yoksa bunu GUNLUK.md'ye yaz ve kendi eleştirinle iyileştir. Bir video puanı ≥4,5 ve yorum olumluysa "başarılı" say; arka arkaya 3 video başarılıysa kullanıcıya YouTube yüklemesi öner (kendiliğinden yükleme YAPMA).

## Kurallar (özet)
- Kahkaha öncelikli: kur-bekle-tek cümle punch; fiziksel/görsel gag, üçlü kural, ters köşe, geri dönen şakalar. Açıklama yok; karakterler kurguyu anlatmaz.
- Karışım yaklaşık %60 eğlence, %20 platonik romantik, %20 hafif ima (genel tonda, Küçük Hanım'a yönelik değil, site herkese açık: açık saçık yok).
- Küçük Hanım (25) Ayı'ya amca/abi demez; yaş şakası 10 dk'da en çok 1. Ayı onu "Küçük Hanım" diye çocuksulaştırarak takılır. Ayı ve Öküz aynı kişi, aynı karede olmaz.
- Altyazı yavaş ve okunur; sesli anlatım yok; müzik ülkeye uygun.
- Ülkenin gerçek gezilecek yerleri + yerel mitoloji/klişe şakaları.
