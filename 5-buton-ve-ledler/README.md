# 5. Bölüm · Buton ve LED'ler

Bu bölümde **3 farklı renkte LED** ve **3 buton** ile tek devrede üç farklı yazılım mantığını kuruyoruz:
- **Yeşil (Buton 1):** Lamba anahtarı — 1 kez basınca yanar, 1 kez daha basınca söner (`bool`, `&&`, `!`)
- **Sarı (Buton 2):** Buzdolabı ışığı — normalde yanık, basılı tutunca söner (ters mantık)
- **Kırmızı (Buton 3):** Kapı zili — basılı tuttuğun sürece yanar

**Kurulum ~6 dakika:** 3 LED, 3× 220 Ω direnç, 3 buton (`INPUT_PULLUP` ile dirençsiz), 10 kablo.

## Ders akışı

| Adım | Dosya | Ne için? |
|:---:|---|---|
| 1 | `Adim1_Dokuman_B01.pdf` | Parçalar → pinler → breadboard şeması → montaj → kontrol listesi → kodun mantığı |
| 2 | `Adim2_Kod_B01/` | Derste yüklenen kod |
| 3 | `Adim3_Gorev_B01.pdf` | Öğrenci görevleri (devreye dokunmadan, sadece kod) |
| 4 | `Adim4_Cevap_Dokuman_B01.pdf` + `Adim4_Cevap_B01/` | Cevapların anlatımı + cevap kodu (`GOREV = 1, 2, 3`) |

## Dersler

| Ders | Konu | Parçalar | 1 Doküman | 2 Kod | 3 Görev | 4 Cevap |
|---|---|---|:---:|:---:|:---:|:---:|
| **B01** · 3 Buton, 3 LED | `INPUT_PULLUP`, `digitalRead`, `bool`, `!`, kenar yakalama | 3 LED, 3× 220 Ω, 3 buton, 10 kablo | [PDF](B01_uc_buton_uc_led/Adim1_Dokuman_B01.pdf) | [kod](B01_uc_buton_uc_led/Adim2_Kod_B01/Adim2_Kod_B01.ino) | [PDF](B01_uc_buton_uc_led/Adim3_Gorev_B01.pdf) | [PDF](B01_uc_buton_uc_led/Adim4_Cevap_Dokuman_B01.pdf) · [kod](B01_uc_buton_uc_led/Adim4_Cevap_B01/Adim4_Cevap_B01.ino) |

## Kod yapbozu (akıllı tahta)

[**Kod Atölyesi'ni aç (B01)**](https://arif7esat.github.io/Robotic-Coding/kod-atolyesi/index.html?ders=b01): öğrenciler tahtada kod parçalarını parmakla sürükleyip boşluklara yerleştirir. Bitince **Devreyi dene** ile 3 buton + 3 LED'i ekranda canlı deneyebilirler.

| Seviye | Konu |
|---|---|
| Temel 1 | İskelet: `setup`, `loop`, `{ }`, `;` |
| Temel 2 | Pinler ve `INPUT_PULLUP` |
| Temel 3 | Buzdolabı ve Kapı Zili (`HIGH` / `LOW`) |
| Temel 4 | Lamba Anahtarı (`bool`, `&&`, `!`) |
| Usta | Hepsi bir arada: 8 boşluk |

## Kod Yarışı (telefonla, Kahoot gibi)

- **Tahta (öğretmen):** [ogretmen.html?ders=b01](https://arif7esat.github.io/Robotic-Coding/kod-yarisi/ogretmen.html?ders=b01): oda kodu, QR, ders seçici (S01 / B01), seviye ve süre seçimi, canlı ilerleme, sıralama
- **Telefon (öğrenci):** QR'ı okut ya da [kod-yarisi/index.html](https://arif7esat.github.io/Robotic-Coding/kod-yarisi/index.html) aç, oda kodu ve adını yaz

15 seviye, 4 oyun türü, hepsi `Adim2_Kod_B01.ino` kodu üzerinde: **Boşluk doldur** (1–6), **Satırları sırala** (7–9), **Hata avı** (10–12), **Ne olur?** (13–15).
