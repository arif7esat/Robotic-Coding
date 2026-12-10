# 🎮 Arduino Atölyesi

Kitaptaki "LED yak, LED söndür" alıştırmalarıyla yetinmiyoruz. Tek bir LED'den başlayıp adım adım AVM'deki oyun makinesine kadar gidiyoruz: kendin kurup kendin oynayabileceğin projeler.

Derste kaçırdın mı? Evde yeniden kurmak mı istiyorsun? Aşağıdaki yol haritasında kaldığın yeri bul. Her bölümde devre şeması, yükleyeceğin kod ve sık karşılaşılan sorunlar var.

---

## ⚡ Derste hızlı erişim

### 📱 Öğrenciler için

| Ne yapacaksın? | Bağlantı |
|---|---|
| 🏁 **Kod Yarışı'na katıl** (telefonla) | Tahtadaki **QR'ı okut** ya da [**Kod Yarışı'nı aç**](https://arif7esat.github.io/Robotic-Coding/kod-yarisi/index.html) → tahtadaki **oda kodunu** ve **adını** yaz |
| 🖥️ Dersi evde tekrar et (kit olmadan) | Aşağıdaki **Evde dene: Wokwi simülasyonları** tablosu · [wokwi-evde-dene/](wokwi-evde-dene/) |
| 💡 Bugünkü dersin kodu (B01 · 3 Buton, 3 LED) | [Adim2_Kod_B01.ino](5-buton-ve-ledler/B01_uc_buton_uc_led/Adim2_Kod_B01/Adim2_Kod_B01.ino) · (Geçen hafta S01: [Işık Anahtarı](4-sensorler/S01_isik_theremini/Isik_Anahtari_S01/Isik_Anahtari_S01.ino)) |
| 🔧 Arduino'yu kur, kodu karta yükle | [Başlarken](rehber/BASLARKEN.md) |
| 🆘 Bir şey çalışmıyor | [Sorun giderme](rehber/SORUN-GIDERME.md) |
| 📖 Bir kelimeyi bilmiyorum | [Sözlük](rehber/SOZLUK.md) |

### 🧑‍🏫 Öğretmen için (akıllı tahta)

**Şu anki ders: B01 · 3 Buton, 3 LED (lamba anahtarı · buzdolabı ışığı · kapı zili)**, ders akışı sırasıyla:

| Ders anı | Tahtada aç | Not |
|---|---|---|
| 1️⃣ Devreyi kur | [Adım 1 · Doküman (PDF)](5-buton-ve-ledler/B01_uc_buton_uc_led/Adim1_Dokuman_B01.pdf) | 3 LED, 3× 220 Ω, 3 buton (çapraz bacak, dirençsiz), 10 kablo |
| 2️⃣ Kodu göster ve yükle | [**Adim2_Kod_B01.ino**](5-buton-ve-ledler/B01_uc_buton_uc_led/Adim2_Kod_B01/Adim2_Kod_B01.ino) | Yeşil: aç/kapa · Sarı: basmazsan yanık · Kırmızı: basılı tutunca yanık |
| 3️⃣ Kod yapbozu (tahtada, parmakla) | [**Kod Atölyesi (B01)**](https://arif7esat.github.io/Robotic-Coding/kod-atolyesi/index.html?ders=b01) | Üstten S01 / B01 seçilebilir · Bitince canlı 3 buton + 3 LED simülasyonu |
| 4️⃣ Kod Yarışı (telefonlarla) | [**Kod Yarışı · Tahta (B01)**](https://arif7esat.github.io/Robotic-Coding/kod-yarisi/ogretmen.html?ders=b01) | Üstten S01 / B01 seçilebilir · QR → katıl → seviye seç → başlat |
| 5️⃣ Görevler | [Adım 3 · Görev (PDF)](5-buton-ve-ledler/B01_uc_buton_uc_led/Adim3_Gorev_B01.pdf) | Devreye dokunmadan, sadece kod |
| 6️⃣ Cevaplar | [Adım 4 · Cevap (PDF)](5-buton-ve-ledler/B01_uc_buton_uc_led/Adim4_Cevap_Dokuman_B01.pdf) · [cevap kodu](5-buton-ve-ledler/B01_uc_buton_uc_led/Adim4_Cevap_B01/Adim4_Cevap_B01.ino) | Kodda `GOREV = 1, 2, 3` |

*(Geçen haftanın dersi **S01 · Işık Anahtarı** için → [4-sensorler/](4-sensorler/) · [Kod Atölyesi S01](https://arif7esat.github.io/Robotic-Coding/kod-atolyesi/index.html?ders=s01) · [Kod Yarışı S01](https://arif7esat.github.io/Robotic-Coding/kod-yarisi/ogretmen.html?ders=s01))*

**Kod Yarışı'nda her derste 15 seviye var** (S01 ve B01 üstten seçilir). Seviyeye tıklayınca önerilen süre kendiliğinden seçilir.

| Tür | Seviyeler | Öğrenci ne yapar? |
|---|---|---|
| Boşluk doldur | 1–6 (6. seviye: Usta, 10 boşluk) | Eksik parçayı boşluğa yerleştirir |
| Satırları sırala | 7–9 | Karışık satırları doğru sıraya koyar |
| Hata avı | 10–12 | Belirtiyi okur, hatalı satırı bulur, doğrusunu seçer |
| Ne olur? | 13–15 | Kodu okur, "şunu değiştirirsek ne olur?" sorusunu cevaplar |

**Tahta ipuçları:**
- **Kodu büyük göstermek:** `.ino` bağlantısını aç, `Ctrl` + `+` ile yazıyı büyüt. Sadece kodu görmek için sağ üstteki **Raw** düğmesine bas.
- **Kod Yarışı:** Her seviyeden sonra sıralama çıkar. **Sonraki seviye** ile devam et. Sayfa yenilense de oda ve puanlar kaybolmaz. Yeni sınıf için **Yeni oda** düğmesine bas.
- **Eski bölümler:** Her bölümün sayfasında dokümanlar, kodlar ve cevaplar tek tabloda: [1. Bölüm](1-arduino-temelleri/) ([kitapçık](1-arduino-temelleri/Arduino_Temelleri.pdf)) · [2. Bölüm](2-matris-ile-kodlama/) ([kitapçık](2-matris-ile-kodlama/Matris_ile_Kodlama_Kod_Mantigi.pdf)) · [3. Bölüm](3-stacker/) ([kitapçık](3-stacker/Stacker_Ders_Kitapcigi.pdf)) · [4. Bölüm](4-sensorler/) · [5. Bölüm](5-buton-ve-ledler/)

> Kod Atölyesi ve Kod Yarışı bağlantıları açılmıyorsa GitHub Pages kapalıdır: depoda **Settings → Pages → Branch: `main`, klasör: `/ (root)` → Save**. 1–2 dakika sonra açılır.

---

## 🧭 Yol haritası

Bölümleri **sırayla** takip et. Devre 1. bölümde adım adım kurulur, sonra hiç sökülmez: 2. ve 3. bölümde sadece kod değişir.

| Bölüm | Ne yapıyoruz? | Ders sayısı | Seviye |
|:---:|---|:---:|:---:|
| **1** | [**Arduino Temelleri**](1-arduino-temelleri/): tek LED'den tam 8×8 ekrana. `pinMode`, `digitalWrite`, buton, buzzer, PWM, `millis` | T01 → T12 | ★☆☆ |
| **2** | [**Matris ile Kodlama**](2-matris-ile-kodlama/): hazır `matris.h` ile değişken, döngü, dizi, fonksiyon. Emoji, zar, ilk oyun | P1 → P8 | ★★☆ |
| **3** | [**Stacker**](3-stacker/): kule dikme oyunu. Hepsini birleştiren final projesi | 1 oyun | ★★★ |
| **4** | [**Sensörler**](4-sensorler/): sıfırdan, az kablolu yeni devreler. Arduino dış dünyayı ölçer: ışık, sıcaklık… `analogRead`, `map`, `tone` | S01 → | ★☆☆ |
| **5** | [**Buton ve LED'ler**](5-buton-ve-ledler/): 3 LED, 3 buton, 3 farklı mantık (lamba anahtarı, buzdolabı ışığı, kapı zili). `INPUT_PULLUP`, `bool`, `!` | B01 → | ★☆☆ |

> İlk kez mi buradasın? → [Başlarken](rehber/BASLARKEN.md): Arduino IDE'yi kur, kodu indir, karta yükle.
>
> Bir şey çalışmıyor mu? → [Sorun giderme](rehber/SORUN-GIDERME.md)
>
> Bir kelimeyi bilmiyor musun? → [Sözlük](rehber/SOZLUK.md)

---

## 🖥️ Evde dene: Wokwi simülasyonları

Kiti eve götüremiyor musun? Dersin devresi ve kodu tarayıcıda hazır. **Hesap açmana gerek yok.**

**Her derste iki bağlantı var:**

| Bağlantı | Ne açılır? | Ne zaman kullanırım? |
|---|---|---|
| 🟢 **Ders kodu** | O dersin devresi + derste yüklediğimiz kod (`Adim2_Kod`) | Dersi tekrar etmek, **görevleri kendin denemek** için. Kodu değiştir, ▶ ile çalıştır. |
| 🟣 **Görev çözümü** | Aynı devre + görevlerin cevap kodu (`Adim4_Cevap`) | Görevi **denedikten sonra** kendi çözümünü karşılaştırmak için. En üstteki `const int GOREV = 1;` satırında sayıyı **1, 2 ya da 3** yap, ▶'ya bas. |

**Nasıl kullanılır?**
1. Bağlantıyı aç, sağ üstteki yeşil **▶** tuşuna bas. İlk çalıştırmada derleme **10–20 saniye** sürebilir, bekle.
2. Kodu soldaki pencerede değiştir, ▶ ile yeniden çalıştır. Buton olan derslerde butona fareyle tıkla.
3. **Bir şeyi bozdun mu? Sayfayı yenile.** Devre ve kod ilk haline döner; değişikliklerin başkasını etkilemez.

**Ekranda ne görüyorum?** Matrisin "kutusunu açtık": 64 LED tek tek görünüyor. **Kırmızı yatay teller = satır = LED'in A + (anot) bacağı**, **mavi dikey teller = sütun = LED'in K − (katot) bacağı**. Her derste sadece o derste kurduğumuz kablolar bağlı; bağlı olmayan LED'ler yanmaz. Breadboard delikleri (j8, a7…) simülasyonda yok; montajı sınıfta yapıyoruz.

### 1. Bölüm · Arduino Temelleri

| Ders | 🟢 Ders kodu: derste yüklediğin kod | 🟣 Görev çözümü: görevlerin cevap kodu | Devre dosyaları |
|---|:---:|:---:|:---:|
| **T01** · Tek LED | [▶ Aç](https://wokwi.com/projects/477911568675575809) | [▶ Aç](https://wokwi.com/projects/477912466272732161) | [klasör](wokwi-evde-dene/1-arduino-temelleri/T01_tek_led/) |
| **T02** · Değişkenle hız | [▶ Aç](https://wokwi.com/projects/477911947229486081) | [▶ Aç](https://wokwi.com/projects/477912480863673345) | [klasör](wokwi-evde-dene/1-arduino-temelleri/T02_degisken/) |
| **T03** · İkinci LED | [▶ Aç](https://wokwi.com/projects/477911977989474305) | [▶ Aç](https://wokwi.com/projects/477912500554888193) | [klasör](wokwi-evde-dene/1-arduino-temelleri/T03_ikinci_led/) |
| **T04** · Koşan ışık | [▶ Aç](https://wokwi.com/projects/477912005408700417) | [▶ Aç](https://wokwi.com/projects/477912518320916481) | [klasör](wokwi-evde-dene/1-arduino-temelleri/T04_kosan_isik/) |
| **T05** · Dizi ve for | [▶ Aç](https://wokwi.com/projects/477912032382283777) | [▶ Aç](https://wokwi.com/projects/477912536072273921) | [klasör](wokwi-evde-dene/1-arduino-temelleri/T05_dizi_ve_for/) |
| **T06** · Buton | [▶ Aç](https://wokwi.com/projects/477912057764125697) | [▶ Aç](https://wokwi.com/projects/477912554994888705) | [klasör](wokwi-evde-dene/1-arduino-temelleri/T06_buton/) |
| **T07** · Buzzer | [▶ Aç](https://wokwi.com/projects/477912077893657601) | [▶ Aç](https://wokwi.com/projects/477912806888144897) | [klasör](wokwi-evde-dene/1-arduino-temelleri/T07_buzzer/) |
| **T08** · Nefes alan LED | [▶ Aç](https://wokwi.com/projects/477912099218556929) | [▶ Aç](https://wokwi.com/projects/477912840252806145) | [klasör](wokwi-evde-dene/1-arduino-temelleri/T08_nefes_alan_led/) |
| **T09** · delay mi, millis mi? | [▶ Aç](https://wokwi.com/projects/477912113402648577) | [▶ Aç](https://wokwi.com/projects/477912873728619521) | [klasör](wokwi-evde-dene/1-arduino-temelleri/T09_delay_mi_millis_mi/) |
| **T10** · İkinci satır | [▶ Aç](https://wokwi.com/projects/477912132410192897) | [▶ Aç](https://wokwi.com/projects/477912906927595521) | [klasör](wokwi-evde-dene/1-arduino-temelleri/T10_ikinci_satir/) |
| **T11** · Tam matris | [▶ Aç](https://wokwi.com/projects/477912146730600449) | [▶ Aç](https://wokwi.com/projects/477912945708143617) | [klasör](wokwi-evde-dene/1-arduino-temelleri/T11_tam_matris/) |
| **T12** · Kendi ekranını sür | [▶ Aç](https://wokwi.com/projects/477912175490952193) | [▶ Aç](https://wokwi.com/projects/477912988664126465) | [klasör](wokwi-evde-dene/1-arduino-temelleri/T12_kendi_ekranin/) |

Ayrıntılar ve devre dosyaları → [wokwi-evde-dene/](wokwi-evde-dene/)

---

## 📁 Klasör yapısı

```
1-arduino-temelleri/        ← 1. bölüm
   T01_tek_led/                ← her ders tek klasör, içinde 4 adım:
      Adim1_Dokuman_T01.pdf       devreyi kur + kodun mantığı
      Adim2_Kod_T01/              yükleyeceğin kod
      Adim3_Gorev_T01.pdf         görevlerin
      Adim4_Cevap_Dokuman_T01.pdf görev çözümlerinin mantığı
      Adim4_Cevap_T01/            görevlerin cevap kodu
   T02_degisken/
   ...
2-matris-ile-kodlama/       ← 2. bölüm
   p1_ilk_isik/                ← ders
   p1_ilk_isik_cevap/          ← hemen altında: o dersin görev cevapları
   ...
3-stacker/                  ← 3. bölüm: oyun kodları + kitapçık PDF'leri
4-sensorler/                ← 4. bölüm: sensör dersleri (1. bölümdeki gibi Adım 1-4)
5-buton-ve-ledler/          ← 5. bölüm: 3 buton, 3 LED (lamba anahtarı, ters mantık, kapı zili)
wokwi-evde-dene/            ← tarayıcıda simülasyon: her dersin devresi (ders + görev çözümü)
rehber/                     ← Başlarken, Sorun giderme, Sözlük, Arduino rehberleri
arsiv/                      ← eski denemeler (derste kullanılmıyor)
```

**Kural basit:** Bölüm klasörüne gir → dersin klasörüne gir → **Adım 1, 2, 3, 4** sırayla. Her bölümün README'si o bölümdeki derslerin tablosunu, devre PDF'lerini ve cevaplarını tek sayfada gösterir.

---

## Kodu nasıl indiririm?

**Bilgisayardan:**
1. Bu sayfanın üstündeki yeşil **Code** butonuna tıkla → **Download ZIP**.
2. ZIP'i aç. Bölümün klasörüne, sonra dersin klasörüne gir; `.ino` dosyasını çift tıkla. Arduino IDE açılır.

**Telefondan (sadece görmek için):**
1. Yüklemek istediğin `.ino` dosyasına git.
2. **Raw** butonuna bas → kodun tamamını göreceksin. Kopyalayıp bilgisayara yapıştırabilirsin.

> **Bu kodları değiştirmekten korkma.** Değiştirir, bozarsın, geri alırsın. Her şeyi yeniden indirmek iki tık. Öğrenmenin en iyi yolu denemek.

---

## Ne kullanıyoruz?

[Direnç.net Arduino Süper Başlangıç Seti](https://www.direnc.net/) ile çalışıyoruz: Arduino UNO, breadboard, 8×8 LED matris (1088BS), dirençler, buton, pasif buzzer, jumper kablolar ve daha fazlası.

---

## Lisans

Kodlar [MIT lisansı](LICENSE) ile paylaşılmaktadır: kullanabilir, değiştirebilir, dağıtabilirsiniz.

Belgeler (PDF kitapçıklar, montaj kartları, görseller) [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/deed.tr) ile lisanslıdır: kaynak göstererek paylaşabilirsiniz.
