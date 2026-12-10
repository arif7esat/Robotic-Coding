/* ================================================================
   KOD YARIŞI · ortak dosya (öğrenci + öğretmen sayfası)
   - Seviyeler (hepsi aynı kod; 4 oyun türü: boşluk, sırala, hata avı, ne olur?)
   - Puan hesabı
   - Bağlantı: Supabase Realtime (ayar.js doluysa) ya da aynı
     bilgisayardaki sekmeler arası test modu (BroadcastChannel)
   ================================================================ */

/* ---------------- Kod: Isik_Anahtari_S01.ino (açıklama bloğu hariç) ---------------- */
const KOD = {
  ad: 'Işık Anahtarı',
  dosya: 'Isik_Anahtari_S01.ino',
  satirlar: [
    'const int LDR_PIN = A0;      // ışık sensörü',
    'const int BUZZER  = A5;      // buzzer',
    '',
    'int esik;                    // bundan az ya da eşitse "karanlık"',
    '',
    'void setup() {',
    '  int ortam = analogRead(LDR_PIN);   // açılışta sınıfın ışığını ölç',
    '  esik = ortam / 2;                  // ortamdaki sayının yarısı',
    '}',
    '',
    'void loop() {',
    '  int isik = analogRead(LDR_PIN);    // şu anki ışık: 0 ... 1023',
    '',
    '  if (isik > esik) {',
    '    tone(BUZZER, 1000);              // aydınlık: ses var',
    '  } else {',
    '    noTone(BUZZER);                  // karanlık: sessiz',
    '  }',
    '',
    '  delay(50);',
    '}'
  ]
};

/* ================================================================
   SEVİYELER: hepsi aynı kod (Işık Anahtarı), dört oyun türü
   tip: 'bosluk' = boşluk doldur, 'sirala' = satırları sırala,
        'hata' = hata avı, 'tahmin' = ne olur?
   sure = tahtada önerilen süre (saniye)
   ================================================================ */
const TIP_AD = {bosluk: 'Boşluk doldur', sirala: 'Satırları sırala', hata: 'Hata avı', tahmin: 'Ne olur?'};

/* Boşluk: s = satır no (0'dan), m = metin, n = satırdaki kaçıncı geçiş (0'dan),
   k = tür (renk), ipucu = yanlışta gösterilir, neden = doğruda gösterilir */
const SEVIYELER = [
  /* ---------- BOŞLUK DOLDUR ---------- */
  {
    tip: 'bosluk', sure: 90, ad: 'İskelet', konu: 'Programın yapısı: setup, loop, { } ;',
    bosluk: [
      {s: 5, m: 'void', k: 'type', ipucu: 'Bu fonksiyon geriye bir sonuç döndürmüyor. "Boş" anlamına gelen kelime lazım.', neden: 'void = boş. setup iş yapar ama geriye sonuç vermez.'},
      {s: 5, m: 'setup', k: 'fn', ipucu: 'Kart açılınca sadece BİR KEZ çalışan fonksiyonun adı.', neden: 'setup açılışta bir kez çalışır: hazırlık burada yapılır.'},
      {s: 5, m: '{', k: 'op', ipucu: 'Fonksiyonun gövdesi başlıyor. Hangi parantez açılır?', neden: 'Süslü parantez açılınca fonksiyonun gövdesi başlar.'},
      {s: 8, m: '}', k: 'op', ipucu: 'setup\'ın gövdesi burada bitiyor. Açılan parantez kapanmalı.', neden: 'Açılan her süslü parantez kapanmalı.'},
      {s: 10, m: 'loop', k: 'fn', ipucu: 'Sonsuza kadar tekrar eden fonksiyonun adı.', neden: 'loop sürekli tekrar eder: ölç, karar ver, tekrar.'},
      {s: 19, m: ';', k: 'op', ipucu: 'Her komut bir işaretle biter, Türkçedeki nokta gibi.', neden: 'Noktalı virgül komutun bittiğini söyler.'}
    ],
    yanlis: [[':', 'op'], ['[', 'op'], ['main', 'fn'], ['start', 'fn']]
  },
  {
    tip: 'bosluk', sure: 90, ad: 'Değişkenler', konu: 'Kutular: const, int, =',
    bosluk: [
      {s: 0, m: 'const', k: 'type', ipucu: 'LDR\'nin pini program boyunca hiç değişmez. "Sabit" anlamına gelen kelime.', neden: 'const = sabit. LDR_PIN hep A0 kalır.'},
      {s: 3, m: 'int', k: 'type', ipucu: 'esik bir tam sayı tutacak (ör. 400). Tam sayı kutusunun türü.', neden: 'int = tam sayı kutusu.'},
      {s: 7, m: '=', k: 'op', ipucu: 'Sağdaki sonucu soldaki kutuya KOY. "Eşit mi?" diye sormuyoruz.', neden: 'Tek = "koy" demek. == ise "eşit mi?" diye sorar.'},
      {s: 7, m: 'ortam', k: 'num', ipucu: 'Bir satır yukarıda açılıştaki ışığı hangi kutuya koyduk?', neden: 'Açılıştaki ışığın yarısı eşik olur.'},
      {s: 13, m: 'isik', k: 'num', ipucu: 'Şu anki ışık değerini tutan kutu. Tırnak yok!', neden: 'Şu anki ışık, eşikle karşılaştırılıyor.'}
    ],
    yanlis: [['==', 'op'], ['bool', 'type'], ['void', 'type'], ['"isik"', 'num']]
  },
  {
    tip: 'bosluk', sure: 90, ad: 'Sensör', konu: 'Işığı ölçmek: analogRead, pinler',
    bosluk: [
      {s: 0, m: 'A0', k: 'pin', ipucu: 'LDR, kartın ANALOG sırasındaki ilk pine bağlı.', neden: 'A0 analog pin: 0-5 V arasını ölçebilir.'},
      {s: 1, m: 'A5', k: 'pin', ipucu: 'Buzzer\'ın + bacağı analog sıranın SON pinine gidiyor.', neden: 'Buzzer A5\'e bağlı.'},
      {s: 6, m: 'analogRead', k: 'fn', ipucu: '"Var/yok" değil, "NE KADAR?" diye ölçen fonksiyon lazım.', neden: 'analogRead 0-1023 arası bir sayı verir.'},
      {s: 11, m: 'LDR_PIN', k: 'pin', ipucu: 'Hangi pini ölçüyoruz? En üstte ona bir isim vermiştik.', neden: 'Pinin adını kullanınca kod okunur olur.'},
      {s: 7, m: '2', k: 'num', ipucu: 'Eşik, ortam ışığının YARISI olacak. Yarısı için neye bölünür?', neden: 'Ortamın yarısından az ışık = karanlık.'}
    ],
    yanlis: [['digitalRead', 'fn'], ['A3', 'pin'], ['13', 'pin'], ['BUZZER', 'pin']]
  },
  {
    tip: 'bosluk', sure: 90, ad: 'Karar', konu: 'if / else: aydınlıksa öt, değilse sus',
    bosluk: [
      {s: 13, m: 'if', k: 'fn', ipucu: '"EĞER aydınlıksa" demek istiyoruz. Hangi kelime?', neden: 'if = eğer. Parantez doğruysa ilk kısım çalışır.'},
      {s: 13, m: '>', k: 'op', ipucu: 'Aydınlıkta ışık değeri eşikten BÜYÜK olur. Hangi işaret?', neden: 'isik > esik: ışık eşikten büyük, yani aydınlık.'},
      {s: 15, m: 'else', k: 'fn', ipucu: '"DEĞİLSE" demek istiyoruz.', neden: 'else = değilse: karanlıksa bu kısım çalışır.'},
      {s: 16, m: 'noTone', k: 'fn', ipucu: 'Karanlıkta buzzer\'ı SUSTURAN komut.', neden: 'noTone buzzer\'ı susturur.'}
    ],
    yanlis: [['<', 'op'], ['while', 'fn'], ['tone', 'fn'], ['then', 'fn']]
  },
  {
    tip: 'bosluk', sure: 90, ad: 'Ses ve zaman', konu: 'tone, frekans, delay',
    bosluk: [
      {s: 14, m: 'tone', k: 'fn', ipucu: 'Buzzer\'dan SES çıkaran komut.', neden: 'tone(pin, frekans) buzzer\'ı öttürür.'},
      {s: 14, m: 'BUZZER', k: 'pin', ipucu: 'Ses HANGİ pinden çıksın?', neden: 'İlk parametre pin: buzzer\'ın pini.'},
      {s: 14, m: '1000', k: 'num', ipucu: 'Saniyede kaç titreşim? Duyulabilen, net bir ses: bin.', neden: '1000 Hz: saniyede 1000 titreşim.'},
      {s: 19, m: 'delay', k: 'fn', ipucu: 'Bir sonraki ölçümden önce biraz BEKLE.', neden: 'delay(50): 50 milisaniye bekle, sonra loop baştan.'}
    ],
    yanlis: [['noTone', 'fn'], ['LDR_PIN', 'pin'], ['analogWrite', 'fn'], ['1', 'num']]
  },
  {
    tip: 'bosluk', sure: 150, ad: 'Usta', konu: 'Hepsi bir arada: 10 boşluk',
    bosluk: [
      {s: 3, m: 'int', k: 'type', ipucu: 'esik tam sayı tutan bir kutu.', neden: 'int = tam sayı.'},
      {s: 6, m: 'analogRead', k: 'fn', ipucu: 'Işığın NE KADAR olduğunu ölçen komut.', neden: 'analogRead 0-1023 arası bir sayı verir.'},
      {s: 7, m: '/', k: 'op', ipucu: 'Eşik ortamın YARISI: hangi işlemle yarıya inilir?', neden: '/ bölme demek: ortam / 2 = yarısı.'},
      {s: 10, m: 'loop', k: 'fn', ipucu: 'Sürekli tekrar eden fonksiyon.', neden: 'loop sonsuza kadar tekrar eder.'},
      {s: 11, m: 'isik', k: 'num', ipucu: 'Şu anki ışığı tutan kutunun adı. Bir sonraki satırda da kullanılıyor.', neden: 'isik kutusu şu anki ölçümü tutar.'},
      {s: 13, m: '>', k: 'op', ipucu: 'Aydınlıkta ışık eşikten BÜYÜK olur.', neden: 'isik > esik ise aydınlık.'},
      {s: 14, m: 'tone', k: 'fn', ipucu: 'Aydınlıkta ses çıkaran komut.', neden: 'tone buzzer\'ı öttürür.'},
      {s: 15, m: 'else', k: 'fn', ipucu: '"Değilse" kısmı başlıyor.', neden: 'else = değilse.'},
      {s: 16, m: 'noTone', k: 'fn', ipucu: 'Karanlıkta susturan komut.', neden: 'noTone sesi keser.'},
      {s: 19, m: '50', k: 'num', ipucu: 'Kısa bir bekleme: saniyenin 20\'de biri kaç milisaniye?', neden: '1000 / 20 = 50 ms.'}
    ],
    yanlis: [['*', 'op'], ['digitalRead', 'fn'], ['<', 'op'], ['setup', 'fn']]
  },

  /* ---------- SATIRLARI SIRALA ----------
     aralik: [ilk, son] satır (boş satırlar atlanır). serbest: sırası fark etmeyen satır grupları.
     ipucu: sıradaki satır yanlış seçilince gösterilir */
  {
    tip: 'sirala', sure: 60, ad: 'setup\'ı kur', konu: 'Önce ölç, sonra eşiği hesapla',
    aralik: [5, 8],
    ipucu: {
      5: 'Önce fonksiyonun başlığı gelir: adı ve açılan süslü parantez.',
      6: 'Eşiği hesaplamak için önce ortam ışığını ÖLÇMEK gerek.',
      7: 'Ölçtük. Şimdi eşiği hesapla.',
      8: 'Fonksiyon bitti: açılan parantezi kapat.'
    }
  },
  {
    tip: 'sirala', sure: 120, ad: 'loop\'u kur', konu: 'Ölç → karar ver → bekle',
    aralik: [10, 20],
    ipucu: {
      10: 'Önce fonksiyonun başlığı: void loop() {',
      11: 'Karar vermeden önce şu anki ışığı ÖLÇ.',
      13: 'Ölçtük. Şimdi karar: EĞER aydınlıksa...',
      14: 'Aydınlıksa ne olacak? Ses!',
      15: 'if kısmı bitti. Parantezi kapatıp "değilse" kısmını aç.',
      16: 'Karanlıkta ne olacak? Sessizlik.',
      17: 'else kısmı bitti: parantezi kapat.',
      19: 'Karar bitti. Bir sonraki ölçümden önce biraz bekle.',
      20: 'loop bitti: son parantez.'
    }
  },
  {
    tip: 'sirala', sure: 180, ad: 'Tüm program', konu: 'Sıra: kutular → setup → loop',
    aralik: [0, 20], serbest: [[0, 1, 3]],
    ipucu: {
      0: 'En başta kutular (değişkenler) tanımlanır: pinler ve eşik.',
      1: 'En başta kutular (değişkenler) tanımlanır: pinler ve eşik.',
      3: 'En başta kutular (değişkenler) tanımlanır: pinler ve eşik.',
      5: 'Kutular tamam. Sırada açılışta BİR KEZ çalışan fonksiyon.',
      6: 'Eşiği hesaplamak için önce ortam ışığını ölç.',
      7: 'Ölçtük. Şimdi eşiği hesapla.',
      8: 'setup bitti: parantezi kapat.',
      10: 'setup bitti. Sırada sürekli tekrar eden fonksiyon.',
      11: 'Karar vermeden önce şu anki ışığı ölç.',
      13: 'Şimdi karar: EĞER aydınlıksa...',
      14: 'Aydınlıksa ne olacak? Ses!',
      15: 'if kısmı bitti. Parantezi kapatıp "değilse" kısmını aç.',
      16: 'Karanlıkta ne olacak? Sessizlik.',
      17: 'else kısmı bitti: parantezi kapat.',
      19: 'Karar bitti. Biraz bekle.',
      20: 'loop bitti: son parantez.'
    }
  },

  /* ---------- HATA AVI ----------
     Her soruda kodda TEK hata var. Önce hatalı satıra dokunulur, sonra doğrusu seçilir.
     s = satır, bozuk = hatalı satır (girintisiyle), dogru = düzeltilmiş hali (girintisiz, yorumsuz),
     secenek = yanlış düzeltmeler, belirti = ne oluyor, ipucu = yanlış satıra dokununca, neden = bulununca */
  {
    tip: 'hata', sure: 150, ad: 'Yazım hataları', konu: 'Kod yüklenmiyor: derleyici hata veriyor',
    sorular: [
      {s: 19, bozuk: '  delay(50)', dogru: 'delay(50);', secenek: ['delay(50):', 'delay(50),', 'delay 50;'],
        belirti: 'Yükle\'ye bastık, kod yüklenmedi. Hata: expected \';\' before \'}\' (} işaretinden önce ; bekleniyordu).',
        ipucu: 'Komutlardan birinin sonunda bitiş işareti eksik. Satır sonlarına bak.',
        neden: 'Her komut ; ile biter. delay(50) satırında ; unutulmuştu.'},
      {s: 6, bozuk: '  int ortam = analogread(LDR_PIN);', dogru: 'int ortam = analogRead(LDR_PIN);', secenek: ['int ortam = AnalogRead(LDR_PIN);', 'int ortam = analog_read(LDR_PIN);', 'int ortam = analogread(A0);'],
        belirti: 'Kod yüklenmedi. Hata: \'analogread\' was not declared in this scope (analogread diye bir şey tanımlı değil).',
        ipucu: 'Arduino büyük-küçük harfe dikkat eder. Bir komutun yazılışı yanlış.',
        neden: 'analogRead\'de R büyük yazılır. Arduino için analogread ile analogRead farklı kelimelerdir.'},
      {s: 5, bozuk: 'Void setup() {', dogru: 'void setup() {', secenek: ['void Setup() {', 'Void setup {', 'void setup[] {'],
        belirti: 'Kod yüklenmedi. Hata: \'Void\' does not name a type (Void diye bir tür yok).',
        ipucu: 'Yine büyük-küçük harf! Fonksiyon başlıklarına bak.',
        neden: 'void küçük harfle yazılır. Void yazınca Arduino tanımaz.'}
    ]
  },
  {
    tip: 'hata', sure: 150, ad: 'Mantık hataları', konu: 'Kod yükleniyor ama devre yanlış davranıyor',
    sorular: [
      {s: 13, bozuk: '  if (isik < esik) {', dogru: 'if (isik > esik) {', secenek: ['if (isik = esik) {', 'if (isik == esik) {', 'if (isik < esik + 1) {'],
        belirti: 'Kod yüklendi ama tam tersi çalışıyor: karanlıkta ötüyor, aydınlıkta susuyor.',
        ipucu: 'Kararı veren satıra bak: işaret ters dönmüş olabilir.',
        neden: 'isik > esik doğru: ışık eşikten BÜYÜKSE aydınlık, ses var.'},
      {s: 7, bozuk: '  esik = ortam * 2;', dogru: 'esik = ortam / 2;', secenek: ['esik = ortam + 2;', 'esik = ortam;', 'esik = 2 / ortam;'],
        belirti: 'Kod yüklendi, oda aydınlık ama buzzer hiç ötmüyor.',
        ipucu: 'Eşik çok büyük çıkıyor. Eşiği hesaplayan satıra bak.',
        neden: 'Eşik ortamın YARISI olmalı: / 2. * 2 yazınca eşik ışıktan büyük olur, ses hiç çıkmaz.'},
      {s: 16, bozuk: '    noTone(LDR_PIN);', dogru: 'noTone(BUZZER);', secenek: ['noTone(A0);', 'noTone();', 'delay(BUZZER);'],
        belirti: 'Kod yüklendi. Aydınlıkta ötüyor ama LDR\'yi kapatınca da susmuyor.',
        ipucu: 'Susturma komutu doğru, ama YANLIŞ pine gönderiliyor.',
        neden: 'noTone hangi pindeki sesi keseceğini bilmeli: BUZZER. LDR_PIN\'de ses yok ki sussun.'}
    ]
  },
  {
    tip: 'hata', sure: 150, ad: 'Pin ve zaman hataları', konu: 'Kablo doğru, tepki yok ya da geç',
    sorular: [
      {s: 1, bozuk: 'const int BUZZER  = A4;', dogru: 'const int BUZZER  = A5;', secenek: ['const int BUZZER  = 5;', 'const int BUZZER  = A0;', 'int BUZZER  = A4;'],
        belirti: 'Kablolar doğru: buzzer A5\'e takılı. Kod yüklendi ama hiç ses yok.',
        ipucu: 'Kod sesi hangi pine gönderiyor? Kartta buzzer hangi pinde?',
        neden: 'Kod ile kablo aynı pini göstermeli: buzzer A5\'te, kodda da A5 yazmalı.'},
      {s: 19, bozuk: '  delay(5000);', dogru: 'delay(50);', secenek: ['delay(50000);', 'delay(-50);', 'delay(500)'],
        belirti: 'Kod çalışıyor ama çok tembel: ışık değişince ses ancak birkaç saniye sonra değişiyor.',
        ipucu: 'Kod her ölçümden sonra ne kadar bekliyor?',
        neden: 'delay(5000) = 5 saniye bekle; bu sırada kart ışığa bakmaz. 50 ms hızlı tepki verir.'},
      {s: 11, bozuk: '  int isik = analogRead(BUZZER);', dogru: 'int isik = analogRead(LDR_PIN);', secenek: ['int isik = digitalRead(LDR_PIN);', 'int isik = analogRead(esik);', 'int isik = LDR_PIN;'],
        belirti: 'Buzzer ışığa hiç tepki vermiyor: LDR\'yi kapatsak da açsak da fark etmiyor.',
        ipucu: 'Döngüde HANGİ pin ölçülüyor? Işığı ölçen sensör nerede?',
        neden: 'Işığı ölçmek için LDR\'nin pini okunmalı: analogRead(LDR_PIN).'}
    ]
  },

  /* ---------- NE OLUR? ----------
     vurgu = sarı işaretlenecek satırlar, degis = {s, yeni} ya da {s, sil: true} (kodda gösterilen değişiklik)
     secenek[0] doğru cevaptır (ekranda karıştırılır) */
  {
    tip: 'tahmin', sure: 120, ad: 'Kodu oku', konu: 'Kod çalışınca ne olur?',
    sorular: [
      {vurgu: [6, 7], soru: 'Kart açıldığında LDR 800 ölçtü. esik kaç olur?', secenek: ['400', '800', '1600', '2'],
        ipucu: 'esik = ortam / 2. Ortam 800 ise?', neden: '800 / 2 = 400. Işık 400\'ün üstündeyse aydınlık sayılır.'},
      {vurgu: [13, 14], soru: 'esik = 400. Şu an LDR 650 ölçüyor. Ne olur?', secenek: ['Buzzer öter', 'Buzzer susar', 'Kart yeniden başlar', 'Ses yavaşça azalır'],
        ipucu: '650, 400\'den büyük mü? Parantez doğruysa if kısmı çalışır.', neden: '650 > 400 doğru: if kısmı çalışır, tone ile ses çıkar.'},
      {vurgu: [13], soru: 'esik = 400. LDR tam 400 ölçerse ne olur?', secenek: ['Buzzer susar', 'Buzzer öter', 'Kod hata verir', 'Buzzer yarım sesle öter'],
        ipucu: 'Dikkat: işaret > (büyük). 400, 400\'den BÜYÜK mü?', neden: '400 > 400 yanlış: eşitse karanlık sayılır, else çalışır, ses yok.'},
      {vurgu: [5], soru: 'setup kaç kez çalışır?', secenek: ['1 kez, kart açılınca', 'Sürekli tekrar eder', 'Her ışık değişince', 'Saniyede 20 kez'],
        ipucu: 'setup hazırlık fonksiyonudur. Hazırlık kaç kez yapılır?', neden: 'setup açılışta bir kez çalışır. Tekrar çalışması için RESET\'e basılır.'},
      {vurgu: [19], soru: 'loop saniyede yaklaşık kaç kez çalışır?', secenek: ['Yaklaşık 20', '1', '50', '1000'],
        ipucu: 'Her turda 50 ms bekliyor. 1 saniye = 1000 ms.', neden: '1000 / 50 = 20. Ölçmek çok kısa sürer; zamanın çoğu delay\'de geçer.'}
    ]
  },
  {
    tip: 'tahmin', sure: 120, ad: 'Değiştirirsek?', konu: 'Bir sayı ya da işaret değişirse ne olur?',
    sorular: [
      {degis: {s: 14, yeni: '    tone(BUZZER, 2000);'}, soru: 'Pasif buzzer kullanıyoruz. 1000 yerine 2000 yazarsak ses nasıl değişir?',
        secenek: ['Daha ince (tiz) olur', 'Daha kalın olur', 'Daha uzun süre çalar', 'Hiç değişmez'],
        ipucu: 'Frekans = saniyedeki titreşim. Titreşim artınca ses incelir mi kalınlaşır mı?', neden: '2000 Hz, 1000 Hz\'den daha ince bir sestir. Frekans büyüdükçe ses incelir.'},
      {degis: {s: 7, yeni: '  esik = ortam / 4;'}, soru: 'Eşik ortamın dörtte biri olursa ne değişir?',
        secenek: ['Susması için LDR\'yi daha çok karartmak gerekir', 'Daha az karartınca susar', 'Ses daha yüksek çıkar', 'Hiç değişmez'],
        ipucu: 'Eşik küçüldü. Işığın eşiğin altına inmesi kolaylaştı mı, zorlaştı mı?', neden: 'Örnek: ortam 800 → eşik 200. Işık 200\'ün altına inmeden susmaz; daha çok karartmak gerekir.'},
      {degis: {s: 19, yeni: '  delay(1000);'}, soru: 'delay(50) yerine delay(1000) olursa ne olur?',
        secenek: ['Ses, ışık değişimine 1 saniyeye kadar geç tepki verir', 'Ses 1 saniye çalıp susar', 'Ses incelir', 'Kod hata verir'],
        ipucu: 'delay sırasında kart ne yapar? Işığa bakar mı?', neden: 'Kart her ölçümden sonra 1 saniye bekler, bu sırada ışığa bakmaz. Tepki gecikir.'},
      {degis: {s: 13, yeni: '  if (isik < esik) {'}, soru: '> yerine < yazarsak ne olur?',
        secenek: ['Karanlıkta öter, aydınlıkta susar', 'Hep öter', 'Hiç ötmez', 'Kod hata verir'],
        ipucu: 'Karar ters dönerse hangi durumda ses çıkar?', neden: 'Işık eşikten KÜÇÜKSE (karanlık) ses çıkar: davranış ters döner.'},
      {degis: {s: 16, sil: true}, soru: 'noTone satırını silersek ne olur?',
        secenek: ['Ses bir kez başlayınca hiç susmaz', 'Hiç ses çıkmaz', 'Karanlıkta öter', 'Kod hata verir'],
        ipucu: 'Sesi başlatan tone. Peki durduran hangisiydi?', neden: 'tone başlattığı sesi kendisi durdurmaz. noTone olmayınca ses hep devam eder.'}
    ]
  },
  {
    tip: 'tahmin', sure: 120, ad: 'Dedektif', konu: 'Sınıfta karşılaşabileceğin durumlar',
    sorular: [
      {vurgu: [6, 7], soru: 'Kartı, LDR elinle kapalıyken açtın. Sonra elini çektin. Ne olur?',
        secenek: ['Eşik çok düşük kalır: LDR\'yi elinle kapatsan da susmaz', 'Normal çalışır', 'Hiç ses çıkmaz', 'Ses ters çalışır'],
        ipucu: 'Eşik açılışta ölçülür. Açılışta ışık azsa eşik ne olur?', neden: 'Açılışta ölçüm küçük (ör. 150) → eşik 75. Elle kapatınca bile ışık 75\'in üstünde kalır. Çözüm: LDR açıkken RESET\'e bas.'},
      {vurgu: [7], soru: 'Ders ortasında perdeler kapandı, oda yarıdan fazla karardı. Ne olur?',
        secenek: ['Buzzer hep susar; RESET\'e basmak gerekir', 'Kod eşiği kendisi günceller', 'Buzzer hep öter', 'Kart kapanır'],
        ipucu: 'Eşik ne zaman hesaplanıyordu? Sonra hiç değişiyor mu?', neden: 'Eşik sadece açılışta hesaplanır. Oda yarıdan fazla kararınca ışık hep eşiğin altında kalır. RESET yeni eşiği ölçer.'},
      {vurgu: [1], soru: 'Buzzer\'ı A5 yerine 8 numaralı pine taktın ve kodda BUZZER = 8 yazdın. Ne olur?',
        secenek: ['Aynen çalışır', 'Hiç ses çıkmaz', 'Ses ters çalışır', 'Kod hata verir'],
        ipucu: 'tone sadece analog pinlerde mi çalışır?', neden: 'tone dijital pinlerde de çalışır. Kod ile kablo aynı pini gösterdikçe sorun yok.'},
      {vurgu: [11], soru: 'analogRead en küçük ve en büyük kaç verebilir?',
        secenek: ['0 ile 1023', '0 ile 255', '0 ile 100', '0 ile 5'],
        ipucu: 'Arduino UNO 0-5 V\'u 1024 basamağa böler.', neden: '1024 basamak: 0, 1, 2 ... 1023.'},
      {vurgu: [11], soru: 'LDR\'nin 5V\'a giden bacağı breadboard\'dan çıktı. A0 ne ölçer?',
        secenek: ['0\'a yakın: karanlık sayılır, ses yok', '1023: hep öter', 'Hiçbir şey değişmez', 'Kart yanar'],
        ipucu: '5V gelmezse A0 sadece 10k direnç üzerinden nereye bağlı kalır?', neden: '5V gelmeyince A0, 10k üzerinden GND\'ye bağlı kalır: ölçüm 0\'a yakın, karanlık sayılır.'}
    ]
  }
];

/* ---------------- Kod: Adim2_Kod_B01.ino (açıklama bloğu hariç) ---------------- */
const KOD_B01 = {
  ad: '3 Buton, 3 LED',
  dosya: 'Adim2_Kod_B01.ino',
  satirlar: [
    'const int LED_YESIL   = 8;    // 1. LED: lamba anahtari (ac / kapa)',
    'const int LED_SARI    = 9;    // 2. LED: buzdolabi isigi (ters mantik)',
    'const int LED_KIRMIZI = 10;   // 3. LED: kapi zili (basili tutunca yanik)',
    '',
    'const int BTN_YESIL   = 2;    // 1. buton (INPUT_PULLUP: basinca LOW)',
    'const int BTN_SARI    = 3;    // 2. buton',
    'const int BTN_KIRMIZI = 4;    // 3. buton',
    '',
    'bool yesilAcik = false;       // yesil LED su an yanik mi?',
    'int  onceki    = HIGH;        // 1. butonun bir onceki durumu',
    '',
    'void setup() {',
    '  pinMode(LED_YESIL, OUTPUT);',
    '  pinMode(LED_SARI, OUTPUT);',
    '  pinMode(LED_KIRMIZI, OUTPUT);',
    '',
    '  pinMode(BTN_YESIL, INPUT_PULLUP);',
    '  pinMode(BTN_SARI, INPUT_PULLUP);',
    '  pinMode(BTN_KIRMIZI, INPUT_PULLUP);',
    '}',
    '',
    'void loop() {',
    '  int simdi = digitalRead(BTN_YESIL);',
    '  if (onceki == HIGH && simdi == LOW) {',
    '    yesilAcik = !yesilAcik;',
    '  }',
    '  onceki = simdi;',
    '  digitalWrite(LED_YESIL, yesilAcik);',
    '',
    '  if (digitalRead(BTN_SARI) == HIGH) {',
    '    digitalWrite(LED_SARI, HIGH);',
    '  } else {',
    '    digitalWrite(LED_SARI, LOW);',
    '  }',
    '',
    '  if (digitalRead(BTN_KIRMIZI) == LOW) {',
    '    digitalWrite(LED_KIRMIZI, HIGH);',
    '  } else {',
    '    digitalWrite(LED_KIRMIZI, LOW);',
    '  }',
    '',
    '  delay(30);',
    '}'
  ]
};

const SEVIYELER_B01 = [
  /* ---------- BOŞLUK DOLDUR ---------- */
  {
    tip: 'bosluk', sure: 90, ad: 'İskelet', konu: 'Programın yapısı: setup, loop, { } ;',
    bosluk: [
      {s: 11, m: 'void', k: 'type', ipucu: 'setup geriye bir sonuç döndürmez. "Boş" anlamına gelen kelime.', neden: 'void = boş. setup iş yapar ama geriye değer vermez.'},
      {s: 11, m: 'setup', k: 'fn', ipucu: 'Kart açılınca sadece BİR KEZ çalışan hazırlık fonksiyonu.', neden: 'Pin ayarları açılışta bir kez setup içinde yapılır.'},
      {s: 11, m: '{', k: 'op', ipucu: 'Fonksiyonun gövdesi başlıyor. Hangi parantez açılır?', neden: 'Süslü parantez fonksiyon bloğunu başlatır.'},
      {s: 19, m: '}', k: 'op', ipucu: 'setup burada bitiyor. Açılan parantez kapanmalı.', neden: 'Açılan her süslü parantez kapanır.'},
      {s: 21, m: 'loop', k: 'fn', ipucu: 'Sonsuza kadar tekrar eden fonksiyonun adı.', neden: 'loop sürekli tekrar eder: butonları durmadan okur.'},
      {s: 41, m: ';', k: 'op', ipucu: 'Her komut bir işaretle biter, Türkçedeki nokta gibi.', neden: 'Noktalı virgül komutun bittiğini söyler.'}
    ],
    yanlis: [[':', 'op'], ['[', 'op'], ['main', 'fn'], ['start', 'fn']]
  },
  {
    tip: 'bosluk', sure: 90, ad: 'Pinler ve Sabitler', konu: 'const, int, bool, pin numaraları',
    bosluk: [
      {s: 0, m: 'const', k: 'type', ipucu: 'LED pini program boyunca değişmez. "Sabit" anlamına gelen kelime.', neden: 'const = sabit. Pin numarası yanlışlıkla değişmez.'},
      {s: 1, m: 'int', k: 'type', ipucu: 'Pin numarası bir tam sayıdır. Tam sayı kutusunun türü.', neden: 'int = tam sayı kutusu.'},
      {s: 2, m: '10', k: 'num', ipucu: 'Yeşil 8, Sarı 9. Kırmızı LED hangi pinde?', neden: '3 LED yan yana: 8, 9, 10.'},
      {s: 4, m: '2', k: 'num', ipucu: '1. buton hangi dijital pinde? (Butonlar 2, 3, 4)', neden: '1. buton (Yeşil) 2 numaralı pinde.'},
      {s: 8, m: 'bool', k: 'type', ipucu: 'Sadece true (yanık) ya da false (sönük) tutan kutunun türü.', neden: 'bool mantıksal kutudur: sadece doğru/yanlış tutar.'}
    ],
    yanlis: [['void', 'type'], ['A0', 'pin'], ['==', 'op'], ['true', 'num']]
  },
  {
    tip: 'bosluk', sure: 90, ad: 'setup ve INPUT_PULLUP', konu: 'pinMode, OUTPUT, INPUT_PULLUP',
    bosluk: [
      {s: 12, m: 'pinMode', k: 'fn', ipucu: 'Bir pinin giriş mi çıkış mı olduğunu ayarlayan komut.', neden: 'pinMode(pin, mod) pinin görevini belirler.'},
      {s: 12, m: 'OUTPUT', k: 'pin', ipucu: 'LED dışarıya akım verir: giriş mi, ÇIKIŞ mı?', neden: 'LED\'ler OUTPUT (çıkış) olarak ayarlanır.'},
      {s: 16, m: 'INPUT_PULLUP', k: 'pin', ipucu: 'Dirençsiz buton için dahili yukarı-çekme direncini açan mod.', neden: 'INPUT_PULLUP pini boşta HIGH, basılınca LOW yapar.'},
      {s: 17, m: 'BTN_SARI', k: 'pin', ipucu: '2. butonun adı. En üstte ona isim vermiştik.', neden: 'Pinin adını yazmak kodu okunur yapar.'},
      {s: 18, m: 'INPUT_PULLUP', k: 'pin', ipucu: '3. buton da dirençsiz bağlı. Hangi mod gerekli?', neden: 'Üç buton da INPUT_PULLUP ile çalışır.'}
    ],
    yanlis: [['INPUT', 'pin'], ['HIGH', 'num'], ['digitalWrite', 'fn'], ['LED_SARI', 'pin']]
  },
  {
    tip: 'bosluk', sure: 90, ad: 'Buzdolabı ve Kapı Zili', konu: 'digitalRead, digitalWrite, HIGH / LOW',
    bosluk: [
      {s: 29, m: 'digitalRead', k: 'fn', ipucu: 'Butonun basılı olup olmadığını OKUYAN komut.', neden: 'digitalRead pinden HIGH ya da LOW okur.'},
      {s: 29, m: 'HIGH', k: 'num', ipucu: 'Sarı LED buzdolabı ışığı gibi: buton SERBESTKEN yanar. Serbestken pin ne olur?', neden: 'INPUT_PULLUP\'ta buton serbestken HIGH okunur.'},
      {s: 30, m: 'digitalWrite', k: 'fn', ipucu: 'LED\'i yakmak için pine 5 V YAZAN komut.', neden: 'digitalWrite(pin, HIGH) LED\'i yakar.'},
      {s: 31, m: 'else', k: 'fn', ipucu: '"Değilse": butona basıldıysa Sarı LED sönsün.', neden: 'else = değilse.'},
      {s: 35, m: 'LOW', k: 'num', ipucu: 'Kırmızı LED kapı zili: butona BASILINCA yanar. Basılınca pin ne olur?', neden: 'Basılınca buton pini GND\'ye bağlar, yani LOW olur.'}
    ],
    yanlis: [['analogRead', 'fn'], ['OUTPUT', 'pin'], ['=', 'op'], ['while', 'fn']]
  },
  {
    tip: 'bosluk', sure: 120, ad: 'Lamba Anahtarı', konu: 'Kenar yakalama: &&, !, onceki, simdi',
    bosluk: [
      {s: 8, m: 'false', k: 'num', ipucu: 'Kart açılınca Yeşil LED sönük başlar: true mu, false mu?', neden: 'false = sönük.'},
      {s: 23, m: '&&', k: 'op', ipucu: 'Önce serbestti VE şimdi basıldı. "VE" anlamına gelen işaret.', neden: '&& iki koşulun aynı anda doğru olmasını ister.'},
      {s: 24, m: '!', k: 'op', ipucu: 'true ise false, false ise true yapan "DEĞİL" işareti.', neden: '! tersine çevirir: lamba açıksa kapatır, kapalıysa açar.'},
      {s: 26, m: 'simdi', k: 'num', ipucu: 'Bir sonraki tur için şimdiki durumu "onceki" kutusuna kaydet.', neden: 'onceki = simdi olmazsa basma anı tekrar yakalanamaz.'},
      {s: 27, m: 'yesilAcik', k: 'num', ipucu: 'Yeşil LED\'in yanık mı sönük mü olduğunu tutan kutu.', neden: 'Arduino\'da true = HIGH, false = LOW olduğu için doğrudan yazılır.'}
    ],
    yanlis: [['||', 'op'], ['true', 'num'], ['=', 'op'], ['onceki', 'num']]
  },
  {
    tip: 'bosluk', sure: 150, ad: 'Usta', konu: 'Hepsi bir arada: 10 boşluk',
    bosluk: [
      {s: 8, m: 'bool', k: 'type', ipucu: 'Yanık / sönük tutan tür.', neden: 'bool = mantıksal değişken.'},
      {s: 12, m: 'OUTPUT', k: 'pin', ipucu: 'LED pini giriş mi çıkış mı?', neden: 'LED çıkış (OUTPUT) pinidir.'},
      {s: 16, m: 'INPUT_PULLUP', k: 'pin', ipucu: 'Dirençsiz buton için dahili dirençli giriş modu.', neden: 'INPUT_PULLUP serbestken HIGH, basınca LOW verir.'},
      {s: 22, m: 'digitalRead', k: 'fn', ipucu: '1. butonun şu anki durumunu oku.', neden: 'digitalRead HIGH veya LOW döndürür.'},
      {s: 23, m: '&&', k: 'op', ipucu: 'İki koşul birlikte doğru olmalı: VE işareti.', neden: 'onceki == HIGH && simdi == LOW sadece basma anını yakalar.'},
      {s: 24, m: '!', k: 'op', ipucu: 'Durumu tersine çeviren işaret.', neden: '!yesilAcik durumu her basışta tersler.'},
      {s: 29, m: 'HIGH', k: 'num', ipucu: 'Sarı LED buton serbestken yanar.', neden: 'Serbest buton = HIGH.'},
      {s: 35, m: 'LOW', k: 'num', ipucu: 'Kırmızı LED butona basılınca yanar.', neden: 'Basılı buton = LOW.'},
      {s: 36, m: 'digitalWrite', k: 'fn', ipucu: 'Kırmızı LED\'i yakan komut.', neden: 'digitalWrite pine HIGH/LOW yazar.'},
      {s: 41, m: '30', k: 'num', ipucu: 'Buton sıçramasını temizleyen kısa bekleme (ms).', neden: 'delay(30) = 30 ms debounce beklemesi.'}
    ],
    yanlis: [['INPUT', 'pin'], ['||', 'op'], ['analogRead', 'fn'], ['=', 'op']]
  },

  /* ---------- SATIRLARI SIRALA ---------- */
  {
    tip: 'sirala', sure: 90, ad: 'setup\'ı kur', konu: '3 LED çıkış, 3 buton INPUT_PULLUP',
    aralik: [11, 19], serbest: [[12, 13, 14, 16, 17, 18]],
    ipucu: {
      11: 'Önce fonksiyon başlığı gelir: void setup() {',
      12: 'Pin modlarını ayarla (LED\'ler OUTPUT, butonlar INPUT_PULLUP; sırası fark etmez).',
      13: 'Pin modlarını ayarla (LED\'ler OUTPUT, butonlar INPUT_PULLUP; sırası fark etmez).',
      14: 'Pin modlarını ayarla (LED\'ler OUTPUT, butonlar INPUT_PULLUP; sırası fark etmez).',
      16: 'Pin modlarını ayarla (LED\'ler OUTPUT, butonlar INPUT_PULLUP; sırası fark etmez).',
      17: 'Pin modlarını ayarla (LED\'ler OUTPUT, butonlar INPUT_PULLUP; sırası fark etmez).',
      18: 'Pin modlarını ayarla (LED\'ler OUTPUT, butonlar INPUT_PULLUP; sırası fark etmez).',
      19: 'Tüm pinler ayarlandı: setup parantezini kapat.'
    }
  },
  {
    tip: 'sirala', sure: 120, ad: 'Buzdolabı ve Kapı Zili', konu: 'Önce Sarı (buzdolabı), sonra Kırmızı (kapı zili)',
    aralik: [29, 39],
    ipucu: {
      29: 'Önce Sarı LED (buzdolabı): buton HIGH ise...',
      30: 'Buton serbestken (HIGH) Sarı LED yanar.',
      31: 'if kısmı bitti: parantezi kapatıp else aç.',
      32: 'Değilse (basıldıysa) Sarı LED söner.',
      33: 'Sarı LED bloğunu kapat: }',
      35: 'Şimdi Kırmızı LED (kapı zili): buton LOW ise...',
      36: 'Buton basılıyken (LOW) Kırmızı LED yanar.',
      37: 'if kısmı bitti: parantezi kapatıp else aç.',
      38: 'Değilse (serbestse) Kırmızı LED söner.',
      39: 'Kırmızı LED bloğunu kapat: }'
    }
  },
  {
    tip: 'sirala', sure: 120, ad: 'Lamba anahtarı', konu: 'Oku → basma anını yakala → tersle → yaz',
    aralik: [21, 27], serbest: [[26, 27]],
    ipucu: {
      21: 'Önce fonksiyon başlığı: void loop() {',
      22: 'Önce 1. butonun şu anki durumunu oku (simdi).',
      23: 'Basma anını yakala: önce HIGH VE şimdi LOW mu?',
      24: 'Basıldıysa yesilAcik durumunu tersine çevir (!).',
      25: 'if bloğunu kapat: }',
      26: 'Şimdiki durumu onceki\'ye kaydet ve Yeşil LED\'e yaz.',
      27: 'Şimdiki durumu onceki\'ye kaydet ve Yeşil LED\'e yaz.'
    }
  },

  /* ---------- HATA AVI ---------- */
  {
    tip: 'hata', sure: 150, ad: 'Yazım hataları', konu: 'Kod yüklenmiyor: derleyici hata veriyor',
    sorular: [
      {s: 41, bozuk: '  delay(30)', dogru: 'delay(30);', secenek: ['delay(30):', 'delay(30),', 'delay 30;'],
        belirti: 'Kod yüklenmedi. Hata: expected \';\' before \'}\' (} işaretinden önce ; bekleniyordu).',
        ipucu: 'Komutlardan birinin sonunda noktalı virgül eksik.',
        neden: 'Her komut ; ile biter. delay(30) sonunda ; unutulmuştu.'},
      {s: 22, bozuk: '  int simdi = digitalread(BTN_YESIL);', dogru: 'int simdi = digitalRead(BTN_YESIL);', secenek: ['int simdi = DigitalRead(BTN_YESIL);', 'int simdi = digital_read(BTN_YESIL);', 'int simdi = analogRead(BTN_YESIL);'],
        belirti: 'Kod yüklenmedi. Hata: \'digitalread\' was not declared in this scope.',
        ipucu: 'Arduino büyük-küçük harfe dikkat eder. Okuma komutuna bak.',
        neden: 'digitalRead\'de R büyük yazılır.'},
      {s: 12, bozuk: '  pinmode(LED_YESIL, OUTPUT);', dogru: 'pinMode(LED_YESIL, OUTPUT);', secenek: ['PinMode(LED_YESIL, OUTPUT);', 'pin_mode(LED_YESIL, OUTPUT);', 'pinMode(LED_YESIL, output);'],
        belirti: 'Kod yüklenmedi. Hata: \'pinmode\' was not declared in this scope.',
        ipucu: 'setup içindeki bir komutun harfi küçük yazılmış.',
        neden: 'pinMode\'da M büyük yazılır.'}
    ]
  },
  {
    tip: 'hata', sure: 150, ad: 'Mantık hataları', konu: 'Kod yükleniyor ama butonlar yanlış davranıyor',
    sorular: [
      {s: 24, bozuk: '    yesilAcik = yesilAcik;', dogru: 'yesilAcik = !yesilAcik;', secenek: ['yesilAcik = false;', 'yesilAcik == !yesilAcik;', 'yesilAcik = HIGH;'],
        belirti: '1. butona ne kadar basarsak basalım Yeşil LED hiç yanmıyor.',
        ipucu: 'Basma anında yesilAcik değişiyor mu? Tersine çeviren işaret nerede?',
        neden: '! olmadan yesilAcik hep false kalır. !yesilAcik her basışta tersler.'},
      {s: 35, bozuk: '  if (digitalRead(BTN_KIRMIZI) == HIGH) {', dogru: 'if (digitalRead(BTN_KIRMIZI) == LOW) {', secenek: ['if (digitalRead(BTN_KIRMIZI) = LOW) {', 'if (digitalRead(BTN_KIRMIZI) != LOW) {', 'if (BTN_KIRMIZI == LOW) {'],
        belirti: 'Kırmızı LED tam tersi çalışıyor: basmazken yanık, basınca sönüyor.',
        ipucu: '3. butonun karar satırına bak: basılınca pin HIGH mı, LOW mu?',
        neden: 'INPUT_PULLUP\'ta basılı buton LOW olur. Kapı zili için == LOW gerekir.'},
      {s: 26, bozuk: '  onceki = HIGH;', dogru: 'onceki = simdi;', secenek: ['onceki = LOW;', 'simdi = onceki;', 'onceki == simdi;'],
        belirti: '1. butona basılı tutunca Yeşil LED sabit durmuyor, hızla yanıp sönüyor.',
        ipucu: 'Bir sonraki turda butonun hâlâ basılı olduğunu nereden bileceğiz?',
        neden: 'onceki = HIGH yazılınca her turda yeni basılmış sanır. onceki = simdi olmalı.'}
    ]
  },
  {
    tip: 'hata', sure: 150, ad: 'Pin ve pull-up hataları', konu: 'Kablo doğru, tepki yok ya da kararsız',
    sorular: [
      {s: 16, bozuk: '  pinMode(BTN_YESIL, INPUT);', dogru: 'pinMode(BTN_YESIL, INPUT_PULLUP);', secenek: ['pinMode(BTN_YESIL, OUTPUT);', 'pinMode(BTN_YESIL, HIGH);', 'pinMode(LED_YESIL, INPUT_PULLUP);'],
        belirti: '1. butona hiç dokunmadığımız halde Yeşil LED kendi kendine rastgele açılıp kapanıyor.',
        ipucu: 'Harici direncimiz yok! Pin havada kalmasın diye hangi giriş modu lazımdı?',
        neden: 'INPUT modunda pin havada kalır, parazit okur. INPUT_PULLUP pini 5 V\'a çeker.'},
      {s: 2, bozuk: 'const int LED_KIRMIZI = 11;', dogru: 'const int LED_KIRMIZI = 10;', secenek: ['const int LED_KIRMIZI = 4;', 'const int LED_KIRMIZI = A0;', 'int LED_KIRMIZI = 11;'],
        belirti: 'Kablolar doğru: Kırmızı LED 10 numaralı pinde ama 3. butona basınca hiç yanmıyor.',
        ipucu: 'Kod Kırmızı LED için hangi pin numarasını gösteriyor?',
        neden: 'Kod ile kablo aynı pini göstermeli: LED_KIRMIZI = 10.'},
      {s: 41, bozuk: '  delay(3000);', dogru: 'delay(30);', secenek: ['delay(30000);', 'delay(-30);', 'delay(300)'],
        belirti: 'Butonlar çalışıyor ama çok tembel: basınca tepki ancak birkaç saniye sonra geliyor.',
        ipucu: 'loop her tur sonunda ne kadar bekliyor?',
        neden: 'delay(3000) = 3 saniye bekleme; bu sırada butonlar okunmaz. 30 ms hızlı tepki verir.'}
    ]
  },

  /* ---------- NE OLUR? ---------- */
  {
    tip: 'tahmin', sure: 120, ad: 'Kodu oku', konu: 'Kart açılınca ve basınca ne olur?',
    sorular: [
      {vurgu: [8, 29, 35], soru: 'Kartı USB\'ye taktık, hiçbir butona basmıyoruz. Hangi LED yanar?', secenek: ['Sadece Sarı LED', 'Hiçbiri', 'Hepsi', 'Sadece Kırmızı LED'],
        ipucu: 'yesilAcik = false; serbest butonlar HIGH okur. HIGH\'da yanan hangisi?', neden: 'Sarı LED (buzdolabı ışığı) buton serbestken (HIGH) yanar; diğer ikisi sönük.'},
      {vurgu: [23, 24], soru: '1. butona bir kez basıp elimizi çektik. Yeşil LED ne yapar?', secenek: ['Yanar ve yanık kalır', 'Sadece basılıyken yanar', 'Hiç yanmaz', '3 kez yanıp söner'],
        ipucu: 'yesilAcik false iken !yesilAcik ne olur? Elini çekince tekrar değişir mi?', neden: 'Basma anında yesilAcik true olur. Elini çekince koşul çalışmaz, LED yanık kalır.'},
      {vurgu: [29, 30, 32], soru: '2. butona basılı tutuyoruz. Sarı LED ne yapar?', secenek: ['Söner', 'Daha parlak yanar', 'Yanıp söner', 'Yanık kalır'],
        ipucu: 'Basılınca BTN_SARI LOW olur. if (LOW == HIGH) doğru mu, yanlış mı?', neden: 'Basılınca LOW olur, else çalışır ve Sarı LED söner (buzdolabı kapağı kapandı).'},
      {vurgu: [16, 17, 18], soru: 'INPUT_PULLUP ile bağlı bir butona BASILDIĞINDA digitalRead ne verir?', secenek: ['LOW', 'HIGH', '1023', '5'],
        ipucu: 'Butonun diğer bacağı GND\'ye (0 V) bağlı.', neden: 'Basılınca pin GND\'ye bağlanır ve LOW (0) okunur.'},
      {vurgu: [41], soru: 'loop() saniyede yaklaşık kaç kez çalışır?', secenek: ['Yaklaşık 33', '1', '3', '300'],
        ipucu: 'Her turda 30 ms bekliyor. 1000 / 30 kaç eder?', neden: '1000 / 30 ≈ 33. Çok hızlı okur, buton tepkisi anlıktır.'}
    ]
  },
  {
    tip: 'tahmin', sure: 120, ad: 'Değiştirirsek?', konu: 'Bir kelime değişirse ne olur?',
    sorular: [
      {degis: {s: 8, yeni: 'bool yesilAcik = true;'}, soru: 'false yerine true yazarsak ne değişir?',
        secenek: ['Yeşil LED açılışta yanık başlar, ilk basışta söner', 'Yeşil LED hiç sönmez', 'Yeşil LED kapı ziline döner', 'Kod hata verir'],
        ipucu: 'Başlangıç değeri true oldu. İlk basışta !true ne olur?', neden: 'Açılışta true (yanık) başlar, ilk basışta false (sönük) olur.'},
      {degis: {s: 23, yeni: '  if (onceki == LOW && simdi == HIGH) {'}, soru: 'HIGH ve LOW yer değiştirirse Yeşil LED ne zaman açılıp kapanır?',
        secenek: ['Butona basınca değil, parmağını çekince', 'Hiç değişmez', 'Sürekli yanıp söner', 'Hiç çalışmaz'],
        ipucu: 'Önce basılıydı (LOW), şimdi serbest (HIGH) = hangi an?', neden: 'Bu koşul "bırakma anını" yakalar: elini çekince LED değişir.'},
      {degis: {s: 35, yeni: '  if (digitalRead(BTN_KIRMIZI) == HIGH) {'}, soru: 'Kırmızı LED\'de LOW yerine HIGH yazarsak ne olur?',
        secenek: ['Kırmızı LED de buzdolabı ışığına döner (basmazsan yanık)', 'Kırmızı LED lamba anahtarı olur', 'Hiç yanmaz', 'Kod hata verir'],
        ipucu: 'Sarı LED\'in satırıyla karşılaştır: aynısı oldu!', neden: 'Serbestken (HIGH) yanar, basılı tutunca söner.'},
      {degis: {s: 26, sil: true}, soru: 'onceki = simdi; satırını silersek ne olur?',
        secenek: ['1. butona basılı tutarken Yeşil LED hızla yanıp söner', 'Yeşil LED hiç yanmaz', 'Sarı LED bozulur', 'Kod hata verir'],
        ipucu: 'onceki hep HIGH kalır. Basılı tuttuğun her turda koşul ne olur?', neden: 'onceki hep HIGH kaldığı için her 30 ms\'de bir yesilAcik terslenir.'},
      {degis: {s: 12, sil: true}, soru: 'pinMode(LED_YESIL, OUTPUT); satırını silersek ne olur?',
        secenek: ['Yeşil LED ya hiç yanmaz ya da çok sönük yanar', 'Kart yanar', 'Kırmızı LED de söner', 'Hiçbir şey değişmez'],
        ipucu: 'Arduino pinleri açılışta varsayılan olarak INPUT (giriş) başlar.', neden: 'OUTPUT yapılmayan pine digitalWrite HIGH sadece dahili pull-up\'ı açar: LED çok sönük kalır.'}
    ]
  },
  {
    tip: 'tahmin', sure: 120, ad: 'Dedektif', konu: 'Sınıfta karşılaşabileceğin durumlar',
    sorular: [
      {vurgu: [12, 13, 14], soru: 'LED\'e 220 Ω direnç takmadan doğrudan pine bağlarsak ne risk oluşur?',
        secenek: ['Çok yüksek akım geçer: LED ve Arduino pini zarar görebilir', 'LED daha uzun ömürlü olur', 'Hiçbir şey olmaz', 'Sadece ışık rengi değişir'],
        ipucu: 'Direnç akımı ~13 mA\'de sınırlar. Direnç olmazsa akımı ne sınırlar?', neden: 'Dirençsiz LED aşırı akım çeker, hem LED hem pin (40 mA sınırı) zarar görebilir.'},
      {vurgu: [16], soru: 'Buton pinini yanlışlıkla OUTPUT + HIGH yaparsak ve butona basarsak ne olur?',
        secenek: ['5 V doğrudan GND\'ye kısa devre olur: pin zarar görebilir', 'Buton daha hızlı çalışır', 'LED daha parlak yanar', 'Hiçbir şey olmaz'],
        ipucu: 'Buton pini GND\'ye bağlı. 5 V ile GND arasında direnç kalır mı?', neden: 'Buton pini asla OUTPUT yapılmaz; her zaman INPUT_PULLUP olmalı.'},
      {vurgu: [16, 17, 18], soru: 'Ortak GND kablosu (Arduino GND → breadboard − rayı) çıktı. Ne olur?',
        secenek: ['Hiçbir LED yanmaz ve butonlar çalışmaz', 'Sadece Sarı LED yanar', 'Hepsi sürekli yanar', 'Sadece Yeşil LED çalışır'],
        ipucu: 'Elektrik devresinin tamamlanması için dönüş yolu nereden geçiyor?', neden: 'Hem LED\'ler hem butonlar ortak GND rayına bağlı; dönüş yolu kopunca devre çalışmaz.'},
      {vurgu: [4, 5, 6], soru: '3. butona basılı tutarken aynı anda 1. butona da bastık. Ne olur?',
        secenek: ['İkisi de bağımsız çalışır: Kırmızı yanar, Yeşil durum değiştirir', 'Kart kilitlenir', 'Sadece ilk basılan çalışır', 'Hepsi söner'],
        ipucu: 'loop() her turda üç butonu da ayrı ayrı okuyor.', neden: 'Her butonun kendi if bloğu vardır; aynı anda birden fazla butona basılabilir.'},
      {vurgu: [0, 1, 2], soru: 'Bir LED\'i breadboard\'a ters taktık (kısa bacak pine, uzun bacak dirence). Ne olur?',
        secenek: ['O LED hiç yanmaz ama diğerleri normal çalışır', 'Ters renkte yanar', 'Bütün devre bozulur', 'Arduino reset atar'],
        ipucu: 'LED tek yönlü bir parçadır (diyot): akım sadece anottan katota akar.', neden: 'Ters takılan LED akım geçirmez ve yanmaz; 180° çevirmek yeterlidir.'}
    ]
  }
];

/* Ders kataloğu (S01 ve B01) */
const DERSLER = {
  s01: {id: 's01', ad: 'S01 · Işık Anahtarı', kod: KOD, seviyeler: SEVIYELER},
  b01: {id: 'b01', ad: 'B01 · 3 Buton, 3 LED', kod: KOD_B01, seviyeler: SEVIYELER_B01}
};
const VARSAYILAN_DERS = 'b01';
function gecerliDers(id) { return typeof id === 'string' && Object.prototype.hasOwnProperty.call(DERSLER, id); }
function dersAl(id) { return gecerliDers(id) ? DERSLER[id] : DERSLER.s01; }

/* Bir seviyede kaç adım (puanlanan doğru) var */
function siraSatirlari(sv, kod = KOD) {
  const r = [];
  for (let i = sv.aralik[0]; i <= sv.aralik[1]; i++) if (kod.satirlar[i].trim()) r.push(i);
  return r;
}
function adimSayisi(sv, kod = KOD) {
  if (sv.tip === 'sirala') return siraSatirlari(sv, kod).length;
  if (sv.tip === 'hata' || sv.tip === 'tahmin') return sv.sorular.length;
  return sv.bosluk.length;
}
/* Satırın kod kısmı (yorum hariç) */
function kodKismi(t) { const i = t.indexOf('//'); return (i < 0 ? t : t.slice(0, i)).replace(/\s+$/, ''); }

/* Bir seviyenin satırlarını boşluklu parçalara böler:
   her satır = [ 'metin' | {id, m, k} , ... ] */
function seviyeSatirlari(sv, kod = KOD) {
  const satirlar = kod.satirlar.map(t => [t]);
  // aynı satırdaki boşlukları sağdan sola işlemek için konum hesapla
  const konum = sv.bosluk.map((b, id) => {
    const t = kod.satirlar[b.s];
    let i = -1, n = b.n || 0;
    const kelime = /^[A-Za-z_]\w*$/.test(b.m);
    let bas = 0;
    for (;;) {
      i = t.indexOf(b.m, bas);
      if (i < 0) throw new Error('Bulunamadı: ' + b.m + ' satır ' + b.s);
      const once = t[i - 1] || ' ', sonra = t[i + b.m.length] || ' ';
      const sinirli = !kelime || (!/\w/.test(once) && !/\w/.test(sonra));
      const yorumDisi = t.indexOf('//') < 0 || i < t.indexOf('//');
      if (sinirli && yorumDisi) { if (n === 0) break; n--; }
      bas = i + 1;
    }
    return {id, s: b.s, i, len: b.m.length};
  });
  const satirBazli = {};
  konum.forEach(k => (satirBazli[k.s] = satirBazli[k.s] || []).push(k));
  Object.entries(satirBazli).forEach(([s, ks]) => {
    ks.sort((a, b) => a.i - b.i);
    const t = kod.satirlar[s], parca = [];
    let bas = 0;
    ks.forEach(k => {
      parca.push(t.slice(bas, k.i));
      const b = sv.bosluk[k.id];
      parca.push({id: k.id, m: b.m, k: b.k});
      bas = k.i + k.len;
    });
    parca.push(t.slice(bas));
    satirlar[s] = parca;
  });
  return satirlar;
}

/* ---------------- Puan ---------------- */
// Bitirdiyse: 500 taban + kalan süreye göre en fazla 500 bonus, her yanlış -50 (en az 100)
// Süre bittiyse: doğru oranı x 300, her yanlış -50 (en az 0)
function puanHesapla({bitti, dogru, toplam, yanlis, kalanMs, sureMs}) {
  if (bitti) return Math.max(100, Math.round(500 + 500 * Math.max(0, kalanMs) / sureMs - 50 * yanlis));
  return Math.max(0, Math.round(300 * dogru / toplam - 50 * yanlis));
}

/* ---------------- Bağlantı ---------------- */
// Mesaj türleri:
//  öğrenci → öğretmen: katil {id, ad}, nabiz {id}, ilerleme {id, tur, dogru, yanlis}, sonuc {id, tur, puan, ...}, merhaba {id}
//  öğretmen → öğrenci: durum {tur, seviye, sureMs, bitis, simdi, asama, siralama}
function baglan(oda, mesajGelince, durumDegisince) {
  const A = window.AYAR || {};
  if (A.SUPABASE_URL && A.SUPABASE_KEY && window.supabase) {
    const sb = window.supabase.createClient(A.SUPABASE_URL, A.SUPABASE_KEY);
    const ch = sb.channel('kod-yarisi-' + oda, {config: {broadcast: {self: false}}});
    ch.on('broadcast', {event: 'm'}, ({payload}) => mesajGelince(payload));
    ch.subscribe(st => durumDegisince && durumDegisince(st === 'SUBSCRIBED' ? 'bagli' : st === 'CLOSED' ? 'kopuk' : 'baglaniyor'));
    return {tur: 'supabase', gonder: m => ch.send({type: 'broadcast', event: 'm', payload: m})};
  }
  const bc = new BroadcastChannel('kod-yarisi-' + oda);
  bc.onmessage = e => mesajGelince(e.data);
  setTimeout(() => durumDegisince && durumDegisince('test'), 0);
  return {tur: 'test', gonder: m => bc.postMessage(m)};
}

const kayit = {
  al: (k, v) => { try { return JSON.parse(localStorage.getItem(k)) ?? v; } catch (e) { return v; } },
  yaz: (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
};
/* Dışarıdan gelen mesajlar güvenilmez: sayıları sınırla, kimliği ve adı denetle */
const tamsayi = (v, en, ek) => { const n = Math.round(Number(v)); return Number.isFinite(n) ? Math.min(ek, Math.max(en, n)) : en; };
const gecerliId = id => typeof id === 'string' && /^[a-z0-9]{1,12}$/.test(id);
// sadece harf, rakam, boşluk ve . ' - kalır (görünmez/ters yön karakterleri atılır), en fazla 16 karakter
const temizAd = ad => Array.from(String(ad ?? '').normalize('NFC').replace(/[^\p{L}\p{N} .'-]/gu, '').replace(/\s+/g, ' ').trim()).slice(0, 16).join('').trim();
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');
