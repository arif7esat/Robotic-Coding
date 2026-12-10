# PDF Üretici: ders dokümanları nasıl yapılır?

Bu klasör, derslerin PDF'lerini (özellikle **`Adim1_Dokuman_XXX.pdf` = devre, montaj ve kodun mantığı**) üreten koddur.
Öğretmenin beğendiği ve **her yeni derste aynen korunması gereken** görünüm budur. Örnek çıktılar:
`4-sensorler/S01_isik_theremini/Adim1_Dokuman_S01.pdf` ve `5-buton-ve-ledler/B01_uc_buton_uc_led/Adim1_Dokuman_B01.pdf`.

> Yapay zekâ modeline not: Yeni bir ders PDF'i istendiğinde **sıfırdan tasarım yapma**. `dersler/B01/` klasörünü
> kopyala, sadece çizimdeki parça konumlarını ve metinleri değiştir. Görünüm (renkler, kutular, sayfa düzeni) değişmez.

## Gerekenler

- Python 3.9+ (ek paket yok)
- Google Chrome ya da Chromium (PDF'i Chrome basar). Bulunamazsa: `CHROME=/yol/chrome python3 doc1.py`
- Kontrol için isteğe bağlı: `pdftoppm` (poppler), sayfaları resme çevirip bakmak için

## Çalıştırma

```bash
cd araclar/pdf-uretici/dersler/B01
python3 doc1.py                      # → out/Adim1_Dokuman_B01.pdf
cp out/Adim1_Dokuman_B01.pdf ../../../../5-buton-ve-ledler/B01_uc_buton_uc_led/
```

S01'de ayrıca `python3 doc23.py` → Görev (Adim3) ve Cevap (Adim4) PDF'leri.
`out/` git'e girmez.

## Klasör yapısı

| Dosya | Ne yapar |
|---|---|
| `dersler/XXX/gen.py` | Ortak motor: CSS (bütün görünüm), `sayfa()`, `kod()`, `pdf()`; dersin `.ino` kodunu okur (`KOD_GOVDE`) |
| `dersler/XXX/svg.py` | Çizimler: breadboard, adım adım parlayan montaj resmi, Arduino pin haritası, devre şeması, parça kartları |
| `dersler/XXX/doc1.py` | İçerik: Adim1 dokümanının bütün metni ve montaj adımları. Çalıştırılan dosya bu |
| `dersler/S01/doc23.py` | Görev + cevap dokümanları örneği |
| `temeller/` | 1. bölüm (T01–T12) "kodun mantığı / görev / cevap" sayfaları. HTML üretir: `python3 uret.py <klasör>` ve `python3 cevap_uret.py <klasör>`; HTML'i Chrome ile PDF'e çevir (`gen.py` içindeki `pdf()` komutunun aynısı) |

## Adim1 dokümanının sabit bölüm sırası

1. **Kapak** (mavi şerit, sarı rozetler: parça / kablo / süre) + "Bugün ne yapıyoruz?" + akış oku (`.akis`) + "Kelimenin hikâyesi" kutusu + **1 Malzemeler** tablosu
2. **Doğru parçayı seç**: 3 parça kartı (`.uc`) + direnç renk tablosu (BU ✓ / değil ✗) + öğretmen kutusu
3. **Arduino'da pinler nerede?**: pin haritası (kullanılan pinler sarı çerçeveli, etiketin yanında breadboard deliği) + kırmızı "Dikkat" kutusu
4. **Breadboard yerleşimi (bitmiş hâli)** + **bağlantı tablosu**
5. **Adım adım montaj**: her adımda büyük breadboard resmi **solda**, maddeler + sarı "Neden?" kutusu **sağda** (`.adimg`).
   O adımda takılan parça **sarı parlar**, önceki adımlar soluk, sonrakiler çizilmez.
6. **USB'yi takmadan önce kontrol et** (kutucuklu liste) + "İlk deneme" + "Çalışmıyorsa" (belirti / sebep / çözüm)
7. **Devre şeması** + elektrik bilgisi (akım hesabı) + kelime hikâyesi
8. **Kodun mantığı**: kodun tamamı (koyu kutu) + "Satır satır" (kod solda, açıklama sağda) + "Devrede ne oluyor?" tablosu + öğretmen kutusu

Kutu türleri: `.neden` (sarı), `.hikaye` (mavi), `.dikkat` (kırmızı), `.ogretmen` (yeşil). Yeni bölüm: `<h2 class="yeni">` (yeni sayfa).

## Yeni ders eklemek (ör. B02)

1. `cp -r dersler/B01 dersler/B02`
2. `gen.py`: `REPO` satırındaki ders klasörünü ve `.ino` dosya adlarını değiştir; `KOD_GOVDE` kodun nereden başlayacağını söyler.
3. `svg.py`:
   - `RENK`: Arduino pin adı → kablo rengi.
   - Parça fonksiyonları `(çizim_svg, parlama_kutusu)` döndürür. Delik adları `g5`, `j13`, `a11` gibidir (satır harfi + sütun).
     Satırlar: üst yarı `j i h g f`, alt yarı `e d c b a`; üst − ray `RAY_EKSI`.
   - `DEVRE` listesi: `(adım_no, parça)`. Montaj resimleri buradan otomatik çıkar.
   - `KULLANILAN`: kalın yazılacak sütun numaraları.
   - `arduino_pinleri()` içindeki `kullan` sözlüğü: hangi pin, hangi deliğe.
4. `doc1.py`: metinleri ve `ADIMLAR` listesini yaz (adım numaraları `DEVRE` ile aynı olmalı).
5. Çalıştır, sonra **mutlaka kontrol et** (aşağıda), sonra ders klasörüne kopyala.

## Kontrol listesi (PDF'i teslim etmeden önce)

```bash
pdftoppm -r 45 -png out/Adim1_Dokuman_B02.pdf /tmp/sayfa     # bütün sayfalara bak
```

- Pin haritasında etiketler çakışıyor mu? (Yan yana pinlerde etiketler iki kat yükseklikte dizilir.)
- Her montaj adımında doğru parça mı parlıyor; kablolar koddaki pin numaralarıyla aynı mı?
- Bağlantı tablosu, kontrol listesi, çizim ve `.ino` kodu **aynı delikleri ve pinleri** mi söylüyor?
- Elektrik iddiaları doğru mu (akım hesabı, buton çapraz bacak, LED yönü, buzzer türü)? Emin değilsen yazma.
- Boş kalan yarım sayfalar normal (her ana bölüm yeni sayfada başlar).

## Bilinen tuzaklar

- **Python 3.11 ve öncesi:** f-string içinde `\n` kullanılamaz. Çok satırlı kod parçalarını önce değişkene al:
  `K1 = kod('a;\nb;')` ve metinde `{K1}`.
- Sayfa altındaki başlık `gen.py` → `css(baslik)` içinden gelir; `doc1.py`'deki `B` değişkeni.
- Chrome ilk çalıştırmada yavaş olabilir; hata verirse `CHROME` yolunu kontrol et.

## Geçmiş

- S01: ilk şablon (3 Aralık 2026). Buradaki `doc1.py` S01'in ilk (theremin) sürümünü üretir; repodaki S01 PDF'inin başına sonradan bir "Düzeltmeler" sayfası eklendi.
- B01: başka bir oturumda farklı bir yöntemle yapılmıştı, öğretmen beğenmedi; 10 Aralık 2026'da bu şablonla yeniden üretildi.
