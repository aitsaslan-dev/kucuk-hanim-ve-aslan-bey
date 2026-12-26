# Avrupa Turu – İzleyici Geri Bildirimi (26.12.2026, 15:45)

Kaynak: `data/etkilesim.json`. Etkileşim senkronu 26.12 15:38'de elle başlatıldı (REST dispatch, `workflow_dispatch`), **başarılı**, çekildi. Dosyadaki son etkileşim kaydı (`son_zaman`): **24.12 01:14**. Bu tarih iki rapordur **değişmedi**. ntfy yedek akışı (son 24 saat) yine okunamadı (web isteği izni zaman aşımı). Sayımlar yalnızca dosyadan alındı. Önceki rapor: 25.12 15:45.

## Ölçüm

| Video | Beğeni | Puan ort. | Oy | İlk yorum | Başarı (≥4,5 + olumlu ilk yorum) |
|---|---|---|---|---|---|
| avrupa_tur_01_yunanistan | 0 | 3,0 (6/2) | 2 | Misafir, 17.12 19:45: karışık/yapıcı | ❌ |
| avrupa_tur_02_italya | 0 | **3,5** (7/2) | 2 | yok | ❌ |
| avrupa_tur_03_ispanya | 1 | – | 0 | yok | ❌ (veri yok) |
| avrupa_tur_04_fransa | 0 | 3,0 (3/1) | 1 | yok | ❌ |
| avrupa_tur_05_ingiltere | 0 | – | 0 | yok | ❌ (veri yok) |
| avrupa_tur_06_almanya | 0 | 3,0 (3/1) | 1 | yok | ❌ |
| avrupa_tur_07_hollanda | 0 | 3,0 (3/1) | 1 | yok | ❌ |
| avrupa_tur_08_cekya | 0 | – | 0 | yok | ❌ (veri yok) |
| avrupa_tur_09_avusturya (en son) | 0 | – | **0** | yok | ❌ (veri yok) |

- **En son video:** Gün 9 Avusturya (25.12 19:00). **Puan yok (0 oy)**, beğeni 0, yorum 0. Seçenekli soru yine **0 yanıt** aldı.
- **En iyi puanlı video:** Gün 2 İtalya, 3,5 (n=2).
- **Önceki güne göre değişim:** **Hiçbir şey.** Üst üste ikinci gün yeni oy, beğeni veya yorum yok. Son kayıt ~62 saat önce geldi.
- **Son 24 saatte avrupa_tur_ yorumu:** 0.
- **Ardışık başarılı video:** 0/3, yani YouTube önerisi **hazır değil**.

## Veri uyarısı (ölçüm ≠ tahmin)
- **Ölçüm:** 9 bölümde toplam 7 oy, 1 beğeni ve 1 video yorumu var. Genel ortalama 3,14 (22/7). Son iki bölüm (Çekya, Avusturya) hiç oy almadı.
- **Ölçüm:** Bölüm 25.12'de değişmişti (Noel dokunuşu, yeni gag), ama n=0 olduğu için hiçbir içerik değişikliğinin etkisi **ölçülemiyor**.
- **Tahmin (doğrulanmadı):** Bayram dönemi trafiği düşük olabilir veya tek düzenli izleyici bırakmış olabilir. Senkron iş akışı başarılı çalışıyor, ancak site → ntfy → dosya hattı uçtan uca **test edilmedi**. Hattın sessizce bozulmuş olması da olası. Bu, şu an en çok bilgi verecek kontrol.
- Yeni yazılı geri bildirim yok ve yeni içerik dersi uydurulmadı. Tek yazılı ders hâlâ Yunanistan yorumu: replikler kısa ve komik olsun, olaylar arasındaki hareketsiz bekleme kısa tutulsun.

## Bugünkü bölüm için somut talimatlar
1. **Tempo kuralları sabit kalsın:** geçiş ≤1 sn, sessiz bekleme ≤1,4 sn, replik ≤8 kelime, her perdede punch. Bu, tek ölçülmüş derstir.
2. **Etkileşim çağrısı aynı kalsın:** yıldız çağrısı ve "Hangi sahne? 1, 2 ya da 3 yazın!" sorusu korunsun, 1/2/3 etiketleri bu bölümün sahneleriyle güncellensin. İki gündür n=0 olduğu için test sonuçsuz. Değişkeni değiştirmek bilgi getirmez.
3. **Mizah tarifi aynı:** ilk 15–30 sn'de tek yerel gag kurulsun, her perdede farklı bir nesnede dönsün, finalde ters çevrilsin. Running gag sayısı ≤2. Avusturya'da kurulan yapıyı koru. Yeni deney ekleme.
4. **Süre 5,5–6,5 dk, karakter kuralları aynı:** yaş şakası yok, Ayı'ya amca/abi yok, ima hafif, Ayı ve Öküz aynı karede yok. Arka plan figürleri karakterlerden uzak dursun, kaybolan nesne olmasın. Ses seviyesi önceki bölümlerle aynı bantta kalsın.
5. **Ölçüm notu (kullanıcı kararı):** Sorun içerikten çok erişim veya ölçüm hattı. Bir test oyu/yorumu bırakıp sonraki senkronda dosyaya düşüp düşmediğine bakmak, ve bölümü birkaç kişiyle paylaşmak, içeriği daha fazla ayarlamaktan çok daha fazla bilgi getirir. Bu rapor hiçbir şey göndermedi veya paylaşmadı.

Başarı ölçütü (bugünkü bölüm): puan ≥4,5 ve olumlu ilk yorum. Seri: 0/3.
