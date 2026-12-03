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

/* Bir seviyede kaç adım (puanlanan doğru) var */
function siraSatirlari(sv) {
  const r = [];
  for (let i = sv.aralik[0]; i <= sv.aralik[1]; i++) if (KOD.satirlar[i].trim()) r.push(i);
  return r;
}
function adimSayisi(sv) {
  if (sv.tip === 'sirala') return siraSatirlari(sv).length;
  if (sv.tip === 'hata' || sv.tip === 'tahmin') return sv.sorular.length;
  return sv.bosluk.length;
}
/* Satırın kod kısmı (yorum hariç) */
function kodKismi(t) { const i = t.indexOf('//'); return (i < 0 ? t : t.slice(0, i)).replace(/\s+$/, ''); }

/* Bir seviyenin satırlarını boşluklu parçalara böler:
   her satır = [ 'metin' | {id, m, k} , ... ] */
function seviyeSatirlari(sv) {
  const satirlar = KOD.satirlar.map(t => [t]);
  // aynı satırdaki boşlukları sağdan sola işlemek için konum hesapla
  const konum = sv.bosluk.map((b, id) => {
    const t = KOD.satirlar[b.s];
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
    const t = KOD.satirlar[s], parca = [];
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
