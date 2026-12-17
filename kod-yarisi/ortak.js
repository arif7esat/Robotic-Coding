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
    yanlis: [[':', 'op'], ['(', 'op'], ['Void', 'type'], ['Setup', 'fn']]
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
    yanlis: [['==', 'op'], ['bool', 'type'], ['esik', 'num'], ['"isik"', 'num']]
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
    yanlis: [['digitalRead', 'fn'], ['0', 'num'], ['5', 'num'], ['BUZZER', 'pin']]
  },
  {
    tip: 'bosluk', sure: 90, ad: 'Karar', konu: 'if / else: aydınlıksa öt, değilse sus',
    bosluk: [
      {s: 13, m: 'if', k: 'fn', ipucu: '"EĞER aydınlıksa" demek istiyoruz. Hangi kelime?', neden: 'if = eğer. Parantez doğruysa ilk kısım çalışır.'},
      {s: 13, m: '>', k: 'op', ipucu: 'Aydınlıkta ışık değeri eşikten BÜYÜK olur. Hangi işaret?', neden: 'isik > esik: ışık eşikten büyük, yani aydınlık.'},
      {s: 15, m: 'else', k: 'fn', ipucu: '"DEĞİLSE" demek istiyoruz.', neden: 'else = değilse: karanlıksa bu kısım çalışır.'},
      {s: 16, m: 'noTone', k: 'fn', ipucu: 'Karanlıkta buzzer\'ı SUSTURAN komut.', neden: 'noTone buzzer\'ı susturur.'}
    ],
    yanlis: [['<', 'op'], ['>=', 'op'], ['while', 'fn'], ['tone', 'fn']]
  },
  {
    tip: 'bosluk', sure: 90, ad: 'Ses ve zaman', konu: 'tone, frekans, delay',
    bosluk: [
      {s: 14, m: 'tone', k: 'fn', ipucu: 'Buzzer\'dan SES çıkaran komut.', neden: 'tone(pin, frekans) buzzer\'ı öttürür.'},
      {s: 14, m: 'BUZZER', k: 'pin', ipucu: 'Ses HANGİ pinden çıksın?', neden: 'İlk parametre pin: buzzer\'ın pini.'},
      {s: 14, m: '1000', k: 'num', ipucu: 'Saniyede kaç titreşim? Duyulabilen, net bir ses: bin.', neden: '1000 Hz: saniyede 1000 titreşim.'},
      {s: 19, m: 'delay', k: 'fn', ipucu: 'Bir sonraki ölçümden önce biraz BEKLE.', neden: 'delay(50): 50 milisaniye bekle, sonra loop baştan.'}
    ],
    yanlis: [['noTone', 'fn'], ['LDR_PIN', 'pin'], ['analogWrite', 'fn'], ['50', 'num']]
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
    yanlis: [['*', 'op'], ['>=', 'op'], ['digitalRead', 'fn'], ['ortam', 'num']]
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
      {vurgu: [13, 14], soru: 'esik = 400. Şu an LDR 650 ölçüyor. Ne olur?', secenek: ['Buzzer öter', 'Buzzer susar', 'Buzzer 1 kez bip yapıp susar', 'Ses yavaşça azalır'],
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
        secenek: ['Buzzer hep susar; RESET\'e basmak gerekir', 'Kod eşiği kendisi günceller', 'Buzzer hep öter', 'Buzzer daha kalın tonda öter'],
        ipucu: 'Eşik ne zaman hesaplanıyordu? Sonra hiç değişiyor mu?', neden: 'Eşik sadece açılışta hesaplanır. Oda yarıdan fazla kararınca ışık hep eşiğin altında kalır. RESET yeni eşiği ölçer.'},
      {vurgu: [1], soru: 'Buzzer\'ı A5 yerine 8 numaralı pine taktın ve kodda BUZZER = 8 yazdın. Ne olur?',
        secenek: ['Aynen çalışır', 'Hiç ses çıkmaz', 'Ses ters çalışır', 'Kod hata verir'],
        ipucu: 'tone sadece analog pinlerde mi çalışır?', neden: 'tone dijital pinlerde de çalışır. Kod ile kablo aynı pini gösterdikçe sorun yok.'},
      {vurgu: [11], soru: 'analogRead en küçük ve en büyük kaç verebilir?',
        secenek: ['0 ile 1023', '0 ile 255', '0 ile 100', '0 ile 5'],
        ipucu: 'Arduino UNO 0-5 V\'u 1024 basamağa böler.', neden: '1024 basamak: 0, 1, 2 ... 1023.'},
      {vurgu: [11], soru: 'LDR\'nin 5V\'a giden bacağı breadboard\'dan çıktı. A0 ne ölçer?',
        secenek: ['0\'a yakın: karanlık sayılır, ses yok', '1023: hep öter', 'Hiçbir şey değişmez', 'Rastgele sayılar okur, buzzer titrer'],
        ipucu: '5V gelmezse A0 sadece 10k direnç üzerinden nereye bağlı kalır?', neden: '5V gelmeyince A0, 10k üzerinden GND\'ye bağlı kalır: ölçüm 0\'a yakın, karanlık sayılır.'}
    ]
  },

  /* ---------- TUZAK TURU (S01 · SEVİYE 16–18) ---------- */
  {
    tip: 'bosluk', grup: 'Tuzak Turu', sure: 150, ad: 'Sinsi ikizler', konu: 'Birbirine benzeyen gerçek komutlar',
    bosluk: [
      {s: 0, m: 'A0', k: 'pin', ipucu: 'Analog 0 ile dijital 0 farklı pinlerdir!', neden: 'LDR analog pin A0\'a bağlıdır; 0 yazarsan dijital 0 (RX) olur.'},
      {s: 3, m: 'int', k: 'type', ipucu: 'esik 0–1023 arası tam sayı tutar; true/false değil.', neden: 'int tam sayı tutar; bool sadece 0/1 tutabilir.'},
      {s: 6, m: 'analogRead', k: 'fn', ipucu: 'Işık miktarını (0–1023) ölçen komut.', neden: 'analogRead 0–1023 arası ölçer; digitalRead sadece 0/1 verir.'},
      {s: 7, m: '=', k: 'op', ipucu: 'Eşit mi diye sormuyoruz, sağdaki değeri esik kutusuna KOYUYORUZ.', neden: 'Tek = atama yapar; == karşılaştırır.'},
      {s: 7, m: 'ortam', k: 'num', ipucu: 'Açılışta ölçtüğümüz ışığın yarısını alıyoruz.', neden: 'ortam açılış ölçümüdür; esik = ortam / 2.'},
      {s: 11, m: 'isik', k: 'num', ipucu: 'loop içinde şu anki ışığı tutan kutu.', neden: 'isik o anki ölçümü tutar; esik ile karşılaştırılır.'},
      {s: 13, m: '>', k: 'op', ipucu: 'Dikkat: tam eşitken karanlık sayılıyor! > mı, >= mı?', neden: 'Eşitlik karanlık sayıldığı için > kullanılır, >= değil.'},
      {s: 14, m: 'tone', k: 'fn', ipucu: 'Aydınlıkta buzzer\'dan ses çıkaran komut.', neden: 'tone(BUZZER, 1000) sesi başlatır.'}
    ],
    yanlis: [['0', 'num'], ['bool', 'type'], ['digitalRead', 'fn'], ['==', 'op'], ['>=', 'op'], ['esik', 'num']]
  },
  {
    tip: 'hata', grup: 'Tuzak Turu', sure: 150, ad: 'Görünmez hatalar', konu: 'Derlenir ama sinsi bir tuzak var',
    sorular: [
      {s: 7, bozuk: '  int esik = ortam / 2;', dogru: 'esik = ortam / 2;', secenek: ['const int esik = ortam / 2;', 'esik == ortam / 2;', 'int esik = ortam * 2;'],
        belirti: 'Kod hatasız yüklendi! Ama LDR\'yi elinle kapatsan bile buzzer neredeyse hiç susmuyor.',
        ipucu: 'setup içinde yeni bir yerel kutu açılmış; en üstteki global esik hep 0 kalıyor!',
        neden: 'Başa tekrar int yazınca setup içinde yeni yerel esik oluşur ve silinir; global esik 0 kalır.'},
      {s: 13, bozuk: '  if (isik = esik) {', dogru: 'if (isik > esik) {', secenek: ['if (isik == esik) {', 'if (isik != esik) {', 'if (isik < esik) {'],
        belirti: 'Kod hatasız yüklendi! Ama elini LDR\'ye koysan da çeksen de buzzer sürekli ötüyor.',
        ipucu: 'Karar satırında karşılaştırma yerine atama yapılmış!',
        neden: 'Tek = atama yapar ve esik değerini (sıfırdan büyük = doğru) döndürür; buzzer hep öter.'},
      {s: 6, bozuk: '  int ortam = digitalRead(LDR_PIN);', dogru: 'int ortam = analogRead(LDR_PIN);', secenek: ['int ortam = digitalRead(A0);', 'int ortam = analogRead(BUZZER);', 'int ortam = LDR_PIN;'],
        belirti: 'Kod hatasız yüklendi! Ama esik hep 0 çıkıyor, karanlıkta bile buzzer susmuyor.',
        ipucu: 'Açılışta ışık 0–1023 olarak mı ölçülüyor, yoksa sadece 0/1 olarak mı?',
        neden: 'digitalRead sadece 0 veya 1 verir; tam sayı bölmesinde 1 / 2 = 0 olduğu için esik hep 0 kalır.'}
    ]
  },
  {
    tip: 'tahmin', grup: 'Tuzak Turu', sure: 150, ad: 'Arduino gibi düşün', konu: 'Kodu kafanda adım adım çalıştır',
    sorular: [
      {vurgu: [6, 7, 13], soru: 'Oda ışığı 600 iken kartı açtın. Işık sırasıyla 300 → 301 → 300 oldu. Buzzer sırasıyla ne yapar?',
        secenek: ['Susar → Öter → Susar', 'Öter → Öter → Öter', 'Öter → Susar → Öter', 'Susar → Susar → Öter'],
        ipucu: 'esik = 600 / 2 = 300. Şimdi tek tek sor: 300 > 300? 301 > 300? 300 > 300?',
        neden: 'esik = 300. 300 > 300 yanlış (susar), 301 > 300 doğru (öter), 300 > 300 yanlış (susar).'},
      {vurgu: [6, 7, 13], soru: 'Kart açılırken LDR 801 ölçtü. esik kaç olur ve LDR 400 ölçerse ne olur?',
        secenek: ['esik = 400, buzzer susar', 'esik = 400.5, buzzer susar', 'esik = 401, buzzer öter', 'esik = 400, buzzer öter'],
        ipucu: 'esik bir int (tam sayı). 801 / 2 işleminde küsurat atılır!',
        neden: 'Tam sayı bölmesinde 801 / 2 = 400 (küsurat atılır). 400 > 400 yanlış olduğu için buzzer susar.'},
      {degis: {s: 7, yeni: '  int esik = ortam / 2;'}, soru: 'Açılışta ortam 800. Sonra elinle kapattın, LDR 120 ölçüyor. Ne olur?',
        secenek: ['Global esik 0 kaldığı için 120 > 0 doğru olur: buzzer öter', '120 < 400 olduğu için buzzer susar', 'Kod derleme hatası verir', 'Buzzer sadece 1 kez bip yapar'],
        ipucu: 'setup içinde "int esik" yazınca en üstteki esik değişir mi?',
        neden: 'Başa int yazınca yerel değişken oluşur; global esik 0 kalır. 120 > 0 doğru → buzzer öter.'},
      {degis: {s: 13, yeni: '  if (isik >= esik) {'}, soru: 'esik = 400. LDR sırasıyla 400 → 399 → 400 ölçerse buzzer sırasıyla ne yapar?',
        secenek: ['Öter → Susar → Öter', 'Susar → Susar → Susar', 'Susar → Öter → Susar', 'Öter → Öter → Öter'],
        ipucu: '>= "büyük ya da EŞİT" demektir. 400 >= 400 doğru mu?',
        neden: '400 >= 400 doğru (öter), 399 >= 400 yanlış (susar), 400 >= 400 doğru (öter).'},
      {degis: {s: 14, yeni: '    tone(BUZZER, 1000, 10);'}, soru: 'tone\'a 3. parametre (10 ms süre) ekledik, altta delay(50) var. Aydınlıkta ne duyarsın?',
        secenek: ['Sürekli ses yerine saniyede ~20 kez kesik kesik bip/tık sesi', 'Sürekli düz 1000 Hz ses', 'Hiç ses çıkmaz', '10 saniye çalıp tamamen susar'],
        ipucu: 'Ses 10 ms çalıp kendiliğinden duracak, sonra 40 ms daha delay bekleyecek...',
        neden: 'Her 50 ms\'lik turda ses sadece 10 ms çalıp 40 ms susar: saniyede ~20 kez kesik ses duyulur.'}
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
    yanlis: [[':', 'op'], ['(', 'op'], ['Void', 'type'], ['Setup', 'fn']]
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
    yanlis: [['float', 'type'], ['A2', 'pin'], ['8', 'num'], ['true', 'num']]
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
    yanlis: [['INPUT', 'pin'], ['HIGH', 'num'], ['digitalRead', 'fn'], ['LED_SARI', 'pin']]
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
    yanlis: [['analogRead', 'fn'], ['OUTPUT', 'pin'], ['pinMode', 'fn'], ['while', 'fn']]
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
    yanlis: [['||', 'op'], ['&', 'op'], ['true', 'num'], ['onceki', 'num']]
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
    yanlis: [['INPUT', 'pin'], ['&', 'op'], ['||', 'op'], ['analogRead', 'fn']]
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
        secenek: ['Yeşil LED ya hiç yanmaz ya da çok sönük yanar', 'Derleyici hata verir, kod yüklenmez', 'Kırmızı LED de söner', 'Hiçbir şey değişmez'],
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
        secenek: ['İkisi de bağımsız çalışır: Kırmızı yanar, Yeşil durum değiştirir', 'Yeşil LED yanıp sönmeye başlar', 'Sadece ilk basılan çalışır', 'Hepsi söner'],
        ipucu: 'loop() her turda üç butonu da ayrı ayrı okuyor.', neden: 'Her butonun kendi if bloğu vardır; aynı anda birden fazla butona basılabilir.'},
      {vurgu: [0, 1, 2], soru: 'Bir LED\'i breadboard\'a ters taktık (kısa bacak pine, uzun bacak dirence). Ne olur?',
        secenek: ['O LED hiç yanmaz ama diğerleri normal çalışır', 'Çok sönük yanar', 'Bütün devre bozulur', 'Arduino reset atar'],
        ipucu: 'LED tek yönlü bir parçadır (diyot): akım sadece anottan katota akar.', neden: 'Ters takılan LED akım geçirmez ve yanmaz; 180° çevirmek yeterlidir.'}
    ]
  },

  /* ---------- TUZAK TURU (B01 · SEVİYE 16–18) ---------- */
  {
    tip: 'bosluk', grup: 'Tuzak Turu', sure: 150, ad: 'Sinsi ikizler', konu: 'Birbirine benzeyen gerçek komutlar',
    bosluk: [
      {s: 8, m: 'false', k: 'num', ipucu: 'Yeşil LED kart açılınca sönük başlamalı.', neden: 'false = sönük.'},
      {s: 16, m: 'INPUT_PULLUP', k: 'pin', ipucu: 'Dirençsiz buton için dahili direnci açan mod hangisi?', neden: 'INPUT_PULLUP pini 5 V\'a çeker; INPUT olsaydı pin parazit okurdu.'},
      {s: 22, m: 'digitalRead', k: 'fn', ipucu: 'Dijital pin 2\'yi okuyan komut.', neden: 'digitalRead HIGH veya LOW döndürür.'},
      {s: 23, m: '==', n: 0, k: 'op', ipucu: 'onceki kutusuna değer KOYMUYORUZ, "HIGH\'a eşit mi?" diye soruyoruz.', neden: 'Çift == karşılaştırma yapar; tek = atama yapar.'},
      {s: 23, m: '&&', k: 'op', ipucu: 'İki koşulun AYNI ANDA doğru olmasını isteyen mantıksal VE operatörü.', neden: '&& mantıksal VE operatörüdür.'},
      {s: 24, m: '!', k: 'op', ipucu: 'true\'yu false, false\'u true yapan tersleme işareti.', neden: '!yesilAcik her basışta durumu tersler.'},
      {s: 26, m: 'simdi', k: 'num', ipucu: 'Bir sonraki tur için şimdiki durumu onceki kutusuna yaz.', neden: 'onceki = simdi olmazsa basma anı doğru yakalanmaz.'},
      {s: 29, m: 'HIGH', k: 'num', ipucu: 'Sarı LED buzdolabı ışığı: buton SERBESTKEN yanar.', neden: 'INPUT_PULLUP\'ta buton serbestken HIGH okunur.'}
    ],
    yanlis: [['true', 'num'], ['INPUT', 'pin'], ['analogRead', 'fn'], ['=', 'op'], ['&', 'op'], ['||', 'op'], ['onceki', 'num'], ['LOW', 'num']]
  },
  {
    tip: 'hata', grup: 'Tuzak Turu', sure: 150, ad: 'Görünmez hatalar', konu: 'Derlenir ama sinsi bir tuzak var',
    sorular: [
      {s: 23, bozuk: '  if (onceki == HIGH && simdi == LOW); {', dogru: 'if (onceki == HIGH && simdi == LOW) {', secenek: ['if (onceki == HIGH && simdi == LOW): {', 'if (onceki == HIGH || simdi == LOW) {', 'if (onceki = HIGH && simdi == LOW) {'],
        belirti: 'Kod hatasız yüklendi! Ama 1. butona hiç basmadığımız halde Yeşil LED kendi kendine hızla yanıp sönüyor.',
        ipucu: 'if satırının sonuna dikkatli bak: fazladan bir bitiş işareti var!',
        neden: 'if (...); noktalı virgülle biter; alttaki blok koşulsuz her 30 ms\'de çalışır ve Yeşil LED titrer.'},
      {s: 24, bozuk: '    yesilAcik = !simdi;', dogru: 'yesilAcik = !yesilAcik;', secenek: ['yesilAcik = !onceki;', 'yesilAcik = simdi;', 'yesilAcik = true;'],
        belirti: 'Kod hatasız yüklendi! 1. butona ilk basışta Yeşil LED yanıyor ama tekrar basınca bir daha hiç sönmüyor.',
        ipucu: 'Basma anında simdi hep LOW (0). !simdi her seferinde hangi değeri verir?',
        neden: 'Basma anında simdi hep LOW (0) olduğu için !simdi hep true olur; terslemek için !yesilAcik gerekir.'},
      {s: 35, bozuk: '  if (BTN_KIRMIZI == LOW) {', dogru: 'if (digitalRead(BTN_KIRMIZI) == LOW) {', secenek: ['if (BTN_KIRMIZI == HIGH) {', 'if (digitalRead(BTN_KIRMIZI) = LOW) {', 'if (digitalRead(LED_KIRMIZI) == LOW) {'],
        belirti: 'Kod hatasız yüklendi! Kablolar sağlam ama 3. butona ne kadar basarsak basalım Kırmızı LED hiç yanmıyor.',
        ipucu: 'BTN_KIRMIZI sadece 4 sayısı! Pinin durumunu OKUYAN komut eksik.',
        neden: 'BTN_KIRMIZI pin numarasıdır (4); 4 == 0 hep yanlıştır. Pini okumak için digitalRead(BTN_KIRMIZI) gerekir.'}
    ]
  },
  {
    tip: 'tahmin', grup: 'Tuzak Turu', sure: 150, ad: 'Arduino gibi düşün', konu: 'Kodu kafanda adım adım çalıştır',
    sorular: [
      {vurgu: [23, 29, 35], soru: 'Kart açıldı. 1. butona 5 kez basıp bıraktın. Şimdi 2. ve 3. butona aynı anda basılı tutuyorsun. Hangi LED\'ler yanık?',
        secenek: ['Yeşil ve Kırmızı', 'Sadece Kırmızı', 'Yeşil ve Sarı', 'Üçü de yanık'],
        ipucu: 'Yeşil 5 kez (tek sayı) terslendi; Sarı basılıyken ne olur, Kırmızı basılıyken ne olur?',
        neden: 'Yeşil 5 basışta yanık kalır; Sarı basılı olduğu için söner; Kırmızı basılı olduğu için yanar → Yeşil ve Kırmızı.'},
      {vurgu: [22, 23, 26], soru: 'Kart açıldı. 1. butona bastın ve parmağını hiç çekmeden 10 saniye tutuyorsun. Yeşil LED bu 10 saniyede ne yapar?',
        secenek: ['Bastığın anda yanar ve 10 saniye boyunca sabit yanık kalır', '10 saniye boyunca hızla yanıp söner', '10 saniye sonunda parmağını çekince yanar', 'Hiç yanmaz'],
        ipucu: 'İlk turda onceki = LOW olur. Sonraki turlarda onceki == HIGH doğru mu?',
        neden: 'Basma anında 1 kez yanar; sonra onceki = LOW olduğu için basılı tutarken koşul bir daha tetiklenmez.'},
      {degis: {s: 23, yeni: '  if (onceki == HIGH && simdi == LOW); {'}, soru: 'if satırının sonuna ; koyduk ve hiçbir butona basmıyoruz. Ne olur?',
        secenek: ['Kod derlenir; Yeşil LED kendi kendine hızla yanıp söner', 'Kod derleme hatası verir, yüklenmez', 'Yeşil LED hiç yanmaz', 'Üç LED de sürekli yanar'],
        ipucu: 'Bu if\'in else\'i yok! Noktalı virgül boş bir if yapar; süslü parantezdeki kod her turda çalışır.',
        neden: 'else olmadığı için C++ bunu hatasız derler; yesilAcik = !yesilAcik; her 30 ms\'de koşulsuz çalışır.'},
      {degis: {s: 23, yeni: '  if (onceki == HIGH || simdi == LOW) {'}, soru: '&& yerine || (VEYA) yazdık, hiçbir butona basmıyoruz. Ne olur?',
        secenek: ['onceki == HIGH hep doğru olacağı için Yeşil LED kendi kendine hızla yanıp söner', '1. butona basınca normal çalışır', 'Yeşil LED hiç yanmaz', 'Kod hata verir'],
        ipucu: 'Hiç basmazken onceki kaçtır? VEYA (||) için iki taraftan birinin doğru olması yeter!',
        neden: 'Hiç basmazken onceki == HIGH her turda doğrudur; || yüzünden yesilAcik her 30 ms\'de terslenir.'},
      {vurgu: [23, 24], soru: 'Kart açıldı. 1. butona tam 10 kez basıp bıraktın. Yeşil LED şu an ne durumda?',
        secenek: ['Sönük (çift sayıda terslendi: başlangıç hâline döndü)', 'Yanık', '10 kez yanıp söner', 'Kilitlenir'],
        ipucu: 'Başlangıç sönük (false). 1. basış yanık, 2. sönük, 3. yanık… 10 çift sayı!',
        neden: 'Her basış durumu tersler; çift sayıdaki (10) basıştan sonra başlangıç durumu olan sönük hâle döner.'}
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

/* Ortak sözdizimi renklendirme (HTML entity'leri korur) ve satır değiştirme */
function renk(t) {
  let yorum = '', i = t.indexOf('//'); if (i >= 0) { yorum = t.slice(i); t = t.slice(0, i); }
  const KW = /^(const|void|if|else|while|for|return|int|float|bool|unsigned|long)$/;
  let out = esc(t).replace(/&(?:#\d+|[a-z]+);|\b([A-Za-z_]\w*)\b(?=\s*\()|\b(\d+)\b|\b([A-Za-z_]\w*)\b/g, (m, fn, num, id) => {
    if (!fn && !num && !id) return m;
    if (fn) return KW.test(fn) ? '<span class="c-kw">' + fn + '</span>' : '<span class="c-fn">' + fn + '</span>';
    if (num) return '<span class="c-num">' + num + '</span>';
    if (KW.test(id)) return '<span class="c-kw">' + id + '</span>';
    if (/^(HIGH|LOW|OUTPUT|INPUT|INPUT_PULLUP|true|false|A\d)$/.test(id)) return '<span class="c-num">' + id + '</span>';
    return id;
  });
  return out + (yorum ? '<span class="c-com">' + esc(yorum) + '</span>' : '');
}
function satirDegis(asil, yeni) {
  const i = asil.indexOf('//');
  if (i < 0) return yeni;
  return (yeni.length < i ? yeni.padEnd(i) : yeni + '   ') + asil.slice(i);
}

/* ================================================================
   TAHTA İNCELEME: "Neden yanlış?" açıklamaları ve doğrulama
   ================================================================ */
const PARCA_NEDEN = {
  ':': 'İki nokta (:) Arduino\'da komut bitirmez; derleyici hata verir. Komutlar noktalı virgül (;) ile biter.',
  '[': 'Köşeli parantez ([) dizi içindir; fonksiyon veya if gövdesi süslü parantez ({ }) ile açılır.',
  '(': 'Normal parantez (() parametre içindir; fonksiyon gövdesi süslü parantez ({ }) ile açılır.',
  'Void': 'Arduino büyük-küçük harfe duyarlıdır: Void büyük V ile tanınmaz, küçük harfle void olmalı.',
  'Setup': 'Setup büyük S ile yazılınca başlangıç fonksiyonu sayılmaz; küçük harfle setup olmalı.',
  'Loop': 'Loop büyük L ile yazılınca ana döngü sayılmaz; küçük harfle loop olmalı.',
  'esik': 'esik ortamın yarısı olan eşik değeridir; burada gereken kutu bu değil.',
  '0': '0 dijital pindir (RX); LDR analog pin A0\'a bağlıdır.',
  '5': '5 dijital pindir; buzzer analog sıradaki A5 pinine bağlıdır.',
  '>=': '>= "büyük ya da eşit" demektir; tam eşitken karanlık sayıldığı için > kullanılmalıdır.',
  'float': 'float ondalıklı sayılar içindir; pin numaraları tam sayı (int) olarak tutulur.',
  'A2': 'A2 analog pindir; 1. buton dijital 2 numaralı pine bağlıdır.',
  '8': '8 Yeşil LED\'in pinidir; 1. buton 2 numaralı pindedir.',
  '&': 'Tek & bitsel VE operatörüdür; koşulları birleştirmek için mantıksal VE olan && kullanılır.',
  'main': 'Arduino programında başlangıç fonksiyonu main değil, setup ve loop\'tur.',
  'start': 'Arduino\'da start diye bir fonksiyon yok; açılışta bir kez çalışan fonksiyonun adı setup\'tır.',
  '==': 'Çift eşittir (==) "eşit mi?" diye soru sorar; kutuya değer koymaz. Değer koymak için tek = gerekir.',
  '=': 'Tek eşittir (=) değer koyar; soru sormaz. Karşılaştırma için == gerekir.',
  'bool': 'bool sadece true veya false tutar; 0–1023 gibi tam sayıları tutamaz.',
  'void': 'void "boş" demektir; değişken türü olarak kullanılmaz, sadece değer döndürmeyen fonksiyonlarda yazılır.',
  '"isik"': 'Tırnak içindeki "isik" bir yazıdır, değişkenin içindeki sayı değildir.',
  'digitalRead': 'digitalRead sadece HIGH (1) ya da LOW (0) okur; analog (0–1023) ölçüm yapmaz ve pine çıkış yazmaz.',
  'analogRead': 'analogRead analog pinlerde (A0–A5) 0–1023 arası değer ölçer; dijital okuma veya çıkış komutu değildir.',
  'A3': 'A3 bu devrede bağlı değil; LDR A0\'da, buzzer A5\'tedir.',
  '13': '13 numaralı pin karttaki dahili LED\'dir; bu devrede boşta.',
  'A0': 'A0 bu devrede kullanılmıyor ya da başka parçaya ait.',
  'A5': 'A5 buzzer\'ın pinidir; ışık sensörü (LDR) A0\'dadır.',
  'BUZZER': 'BUZZER ses çıkaran pindir; ışık ölçmek için LDR_PIN okunmalıdır.',
  'LDR_PIN': 'LDR_PIN ışık sensörünün pinidir; ses çıkarmak veya susturmak için BUZZER gerekir.',
  '<': '< "küçük mü?" diye sorar; koşulu tam tersine çevirir.',
  '>': '> "büyük mü?" diye sorar; burada aranan işlem veya yön bu değil.',
  'while': 'while koşul doğru kaldıkça döngüde bekler; tek seferlik karar için if gerekir.',
  'then': 'Arduino (C++) dilinde "then" kelimesi yoktur; if koşulundan sonra doğrudan { açılır.',
  'tone': 'tone sesi başlatır; sesi kesmek için noTone gerekir.',
  'noTone': 'noTone sesi susturur; ses çıkarmak için tone gerekir.',
  'analogWrite': 'analogWrite PWM (parlaklık/hız) üretir; belirli frekansta nota/ses için tone kullanılır.',
  '1': '1 Hz insan kulağının duyamayacağı kadar düşüktür (saniyede 1 tık); duyulabilir ses için 1000 Hz gerekir.',
  '*': '* çarpma işlemidir: ortam * 2 eşiği ışıktan büyük yapar, ses hiç çıkmaz.',
  '/': '/ bölme işlemidir.',
  'setup': 'setup sadece kart açılınca 1 kez çalışır; sürekli tekrar eden fonksiyon loop\'tur.',
  'loop': 'loop sürekli tekrar eder; açılışta 1 kez çalışan hazırlık fonksiyonu setup\'tır.',
  '{': 'Açılan süslü parantez ({) blok başlatır; bloğu bitirmek için kapanan } gerekir.',
  '}': 'Kapanan süslü parantez (}) bloğu bitirir; blok açmak için { gerekir.',
  ';': 'Noktalı virgül (;) komut sonuna konur.',
  'const': 'const "sabit" demektir; burada gereken kelime bu değil.',
  'int': 'int tam sayı türüdür.',
  'ortam': 'ortam açılıştaki ortam ışığını tutar; o anki ışık isik değişkenindedir.',
  'isik': 'isik o anki ölçümü tutar; açılış ışığı ortam değişkenindedir.',
  '2': '2 burada aranan sayı değil.',
  '1000': '1000 Hz buzzer frekansıdır.',
  '50': '50 ms bekleme süresidir.',
  '30': '30 ms buton sıçrama (debounce) beklemesidir.',
  '10': '10 Kırmızı LED\'in pinidir.',
  'delay': 'delay programı bekletir.',
  'else': 'else "değilse" dalını açar.',
  'if': 'if "eğer" koşulunu başlatır.',
  'INPUT': 'INPUT pini giriş yapar ama dahili pull-up direncini açmaz! Dirençsiz butonda pin havada kalır, parazit okur.',
  'OUTPUT': 'OUTPUT pini çıkış yapar. Buton pini asla OUTPUT yapılmaz (basınca kısa devre olur!).',
  'INPUT_PULLUP': 'INPUT_PULLUP buton gibi girişler içindir; LED\'ler OUTPUT (çıkış) olmalıdır.',
  'HIGH': 'HIGH 5 V demektir; INPUT_PULLUP\'ta buton serbestken HIGH, basılınca LOW olur.',
  'LOW': 'LOW 0 V demektir; INPUT_PULLUP\'ta butona basılınca LOW, serbestken HIGH olur.',
  'digitalWrite': 'digitalWrite pine çıkış yazar; pinden değer okumak için digitalRead gerekir.',
  'pinMode': 'pinMode setup içinde pinin giriş/çıkış modunu ayarlar.',
  'LED_SARI': 'LED_SARI Sarı LED\'in pinidir; buton ayarı için BTN_SARI gerekir.',
  'BTN_SARI': 'BTN_SARI 2. butonun pinidir.',
  '||': '|| "VEYA" demektir: iki koşuldan biri doğru olsa yeter. Basma anını yakalamak için ikisi de doğru (&&) olmalıdır.',
  '&&': '&& "VE" demektir: iki koşulun aynı anda doğru olmasını ister.',
  '!': '! "DEĞİL" demektir: true\'yu false, false\'u true yapar.',
  'true': 'true "doğru / yanık" demektir; Yeşil LED açılışta sönük (false) başlamalıdır.',
  'false': 'false "yanlış / sönük" demektir.',
  'onceki': 'onceki bir önceki turdaki buton durumudur; yeni turda şimdiki durum (simdi) kaydedilmelidir.',
  'simdi': 'simdi 1. butonun o anki durumudur.',
  'yesilAcik': 'yesilAcik Yeşil LED\'in yanık/sönük hafızasıdır.'
};

/* Hata avı: her sorudaki 3 yanlış düzeltmenin "neden yanlış?" açıklamaları */
const HATA_SECENEK_NEDEN = {
  s01: {
    9: [ // Yazım hataları (seviye 10 -> indeks 9)
      { 'delay(50):': 'İki nokta (:) komut bitirmez; C++/Arduino\'da her komut noktalı virgül (;) ile biter.',
        'delay(50),': 'Virgül (,) komut bitirmez; parametreleri ayırmak için kullanılır.',
        'delay 50;': 'Fonksiyon çağrısında parametre mutlaka parantez içine yazılır: delay(50);.' },
      { 'int ortam = AnalogRead(LDR_PIN);': 'Arduino büyük-küçük harfe duyarlıdır: baş harfi küçük, R büyük olmalı (analogRead).',
        'int ortam = analog_read(LDR_PIN);': 'Arduino\'da alt çizgili analog_read diye bir fonksiyon yok; doğru yazım analogRead.',
        'int ortam = analogread(A0);': 'A0 yazmak hatayı çözmez; fonksiyon adında r hâlâ küçük olduğu için derleyici tanımaz.' },
      { 'void Setup() {': 'Setup büyük S ile yazılınca Arduino bunu başlangıç fonksiyonu olarak tanımaz; küçük harfle setup olmalı.',
        'Void setup {': 'Hem Void büyük harfli hem de fonksiyon parantezleri () eksik: derlenmez.',
        'void setup[] {': 'Fonksiyon parametreleri köşeli parantezle [] değil, normal parantezle () yazılır.' }
    ],
    10: [ // Mantık hataları (seviye 11 -> indeks 10)
      { 'if (isik = esik) {': 'Tek = karşılaştırma yapmaz, esik değerini isik\'e yazar; karar bozulur.',
        'if (isik == esik) {': '== sadece ışık eşiğe TAM eşitse (ör. tam 400) öter; 401 veya 600 olunca susar.',
        'if (isik < esik + 1) {': 'İşaret hâlâ < (küçüktür); karanlıkta ötmeye devam eder.' },
      { 'esik = ortam + 2;': 'Eşik ortam ışığından bile büyük olur (ör. 802); normal odada ışık 802\'yi geçemez, ses çıkmaz.',
        'esik = ortam;': 'Eşik ortam ışığına eşit olur; ışık en ufak dalgalanmada sürekli kesilip gelir.',
        'esik = 2 / ortam;': 'Tam sayı bölmesinde 2 / 800 = 0 çıkar; ışık hep 0\'dan büyük olacağı için ses hiç susmaz.' },
      { 'noTone(A0);': 'A0 ışık sensörünün (LDR_PIN) pinidir; buzzer A5\'te olduğu için ses yine kesilmez.',
        'noTone();': 'noTone hangi pindeki sesi susturacağını bilmelidir; parametresiz yazılınca derlenmez.',
        'delay(BUZZER);': 'delay bekletir, sesi kesmez; üstelik BUZZER bir pin numarasıdır (A5 = 19 ms bekler).' }
    ],
    11: [ // Pin ve zaman hataları (seviye 12 -> indeks 11)
      { 'const int BUZZER  = 5;': '5 dijital pindir, analog sıradaki A5 değildir; buzzer A5\'e takılı olduğu için ses çıkmaz.',
        'const int BUZZER  = A0;': 'A0\'da LDR (ışık sensörü) var; buzzer A5\'e takılı.',
        'int BUZZER  = A4;': 'const\'u silmek pini düzeltmez; buzzer hâlâ yanlış pin olan A4\'te kalır.' },
      { 'delay(50000);': '50000 ms = 50 saniye! Kart neredeyse 1 dakika boyunca ışığa hiç bakmaz.',
        'delay(-50);': 'delay işaretsiz (pozitif) sayı alır; negatif sayı çok büyük bir pozitif sayıya dönüşüp kartı kilitler.',
        'delay(500)': 'Sonunda noktalı virgül (;) yok, derlenmez; ayrıca 500 ms (yarım saniye) hâlâ gecikmelidir.' },
      { 'int isik = digitalRead(LDR_PIN);': 'digitalRead sadece 0 veya 1 verir; ışık seviyesi (0–1023) ölçülemez.',
        'int isik = analogRead(esik);': 'esik bir pin değil, ışık eşik sayısıdır (ör. 400); analogRead\'e pin adı verilir.',
        'int isik = LDR_PIN;': 'Bu satır sensörü okumaz; sadece A0 pininin numarasını (14) isik kutusuna yazar.' }
    ],
    16: [ // Tuzak Turu: Görünmez hatalar (S01 Lv17 -> indeks 16)
      { 'const int esik = ortam / 2;': 'Başa const int eklemek yine setup içinde yerel bir sabit oluşturur; global esik 0 kalır.',
        'esik == ortam / 2;': 'Çift == sadece karşılaştırır, esik kutusuna değer koymaz; global esik yine 0 kalır.',
        'int esik = ortam * 2;': 'Hem yerel değişken oluşturup global esik\'i 0 bırakır hem de bölme yerine çarpma yapar.' },
      { 'if (isik == esik) {': '== sadece ışık eşiğe tam eşitse (tek bir sayıda) öter; aydınlıkta susar.',
        'if (isik != esik) {': '!= "eşit değilse" demektir: hem aydınlıkta hem karanlıkta neredeyse her zaman öter.',
        'if (isik < esik) {': '< koşulu ters çevirir: karanlıkta öter, aydınlıkta susar.' },
      { 'int ortam = digitalRead(A0);': 'LDR_PIN yerine A0 yazmak sonucu değiştirmez; digitalRead hâlâ sadece 0/1 verir, esik 0 olur.',
        'int ortam = analogRead(BUZZER);': 'BUZZER ışık sensörü değil ses çıkışıdır; ortam ışığı LDR_PIN\'den okunmalıdır.',
        'int ortam = LDR_PIN;': 'Bu satır sensörü ölçmez; sadece A0\'ın pin numarasını (14) ortam kutusuna yazar.' }
    ]
  },
  b01: {
    9: [ // Yazım hataları
      { 'delay(30):': 'İki nokta (:) komut bitirmez; her komut noktalı virgül (;) ile biter.',
        'delay(30),': 'Virgül (,) komut bitirmez; sadece parametreleri ayırır.',
        'delay 30;': 'Fonksiyon çağrısında 30 sayısı parantez içinde olmalıdır: delay(30);.' },
      { 'int simdi = DigitalRead(BTN_YESIL);': 'Büyük D ile DigitalRead tanınmaz; doğru yazım küçük d ve büyük R ile digitalRead.',
        'int simdi = digital_read(BTN_YESIL);': 'Arduino\'da alt çizgili digital_read fonksiyonu yoktur.',
        'int simdi = analogRead(BTN_YESIL);': 'BTN_YESIL (pin 2) dijital pindir; analogRead analog pinler (A0–A5) içindir.' },
      { 'PinMode(LED_YESIL, OUTPUT);': 'Baş harfi küçük olmalı: pinMode.',
        'pin_mode(LED_YESIL, OUTPUT);': 'Arduino\'da alt çizgili pin_mode yoktur; doğru yazım pinMode.',
        'pinMode(LED_YESIL, output);': 'OUTPUT sabitinin tamamı BÜYÜK harfle yazılır; küçük harfli output derlenmez.' }
    ],
    10: [ // Mantık hataları
      { 'yesilAcik = false;': 'Her basışta false yaparsa Yeşil LED yine hiç yanmaz.',
        'yesilAcik == !yesilAcik;': 'Çift == karşılaştırma yapar, değeri değiştirmez; atama için tek = gerekir.',
        'yesilAcik = HIGH;': 'İlk basışta yanar ama ikinci basışta tekrar söndüremez; aç/kapa için !yesilAcik gerekir.' },
      { 'if (digitalRead(BTN_KIRMIZI) = LOW) {': 'Tek = fonksiyon sonucuna değer atamaya çalışır; derleyici hata verir.',
        'if (digitalRead(BTN_KIRMIZI) != LOW) {': 'LOW değilse = HIGH ise demek; yine serbestken yanar, basınca söner.',
        'if (BTN_KIRMIZI == LOW) {': 'BTN_KIRMIZI pin numarasıdır (4); 4 == 0 hep yanlıştır, pini okumak için digitalRead gerekir.' },
      { 'onceki = LOW;': 'onceki hep LOW kalırsa onceki == HIGH koşulu bir daha hiç doğru olmaz; LED hiç değişmez.',
        'simdi = onceki;': 'Ters yöne atama yapılmış; onceki güncellenmediği için sorun devam eder.',
        'onceki == simdi;': 'Çift == sadece karşılaştırır, onceki\'ye değer koymaz; tek = gerekir.' }
    ],
    11: [ // Pin ve pull-up hataları
      { 'pinMode(BTN_YESIL, OUTPUT);': 'Buton pini asla OUTPUT yapılmaz! Basınca 5 V doğrudan GND\'ye kısa devre olur.',
        'pinMode(BTN_YESIL, HIGH);': 'pinMode\'un 2. parametresi HIGH değil; INPUT, OUTPUT ya da INPUT_PULLUP olur.',
        'pinMode(LED_YESIL, INPUT_PULLUP);': 'LED_YESIL bir çıkıştır (OUTPUT); düzeltilmesi gereken pin BTN_YESIL\'dir.' },
      { 'const int LED_KIRMIZI = 4;': '4 numaralı pin Kırmızı BUTON\'dur; Kırmızı LED 10 numaralı pindedir.',
        'const int LED_KIRMIZI = A0;': 'A0 bu devrede boşta; Kırmızı LED 10 numaralı dijital pinde.',
        'int LED_KIRMIZI = 11;': 'const\'u kaldırmak pin numarasını düzeltmez; pin hâlâ 11\'de kalır.' },
      { 'delay(30000);': '30000 ms = 30 saniye! Kart yarım dakika boyunca butonlara hiç bakmaz.',
        'delay(-30);': 'delay negatif sayı almaz; çok büyük pozitif sayıya dönüşüp kartı kilitler.',
        'delay(300)': 'Sonunda noktalı virgül (;) eksik olduğu için derlenmez.' }
    ],
    16: [ // Tuzak Turu: Görünmez hatalar (B01 Lv17 -> indeks 16)
      { 'if (onceki == HIGH && simdi == LOW): {': 'C++/Arduino\'da if satırından sonra iki nokta (:) kullanılmaz; derleyici hata verir.',
        'if (onceki == HIGH || simdi == LOW) {': '|| (VEYA) yüzünden hiç basmazken bile onceki == HIGH hep doğru olur ve Yeşil LED titrer.',
        'if (onceki = HIGH && simdi == LOW) {': 'Tek = karşılaştırma yapmaz, atama yapar; basma anı doğru yakalanamaz.' },
      { 'yesilAcik = !onceki;': 'Basma anında onceki hep HIGH (1) olduğu için !onceki hep false olur; Yeşil LED hiç yanmaz.',
        'yesilAcik = simdi;': 'Basma anında simdi hep LOW (0) olduğu için yesilAcik hep false kalır; hiç yanmaz.',
        'yesilAcik = true;': 'İlk basışta yanar ama ikinci basışta tekrar sönmez; terslemek için !yesilAcik gerekir.' },
      { 'if (BTN_KIRMIZI == HIGH) {': 'BTN_KIRMIZI 4 sayısıdır; 4 == 1 yine hep yanlıştır, digitalRead olmadan buton okunmaz.',
        'if (digitalRead(BTN_KIRMIZI) = LOW) {': 'Tek = fonksiyon sonucuna değer atamaya çalışır; derleyici hata verir.',
        'if (digitalRead(LED_KIRMIZI) == LOW) {': 'LED_KIRMIZI buton değil, Kırmızı LED\'in pinidir (10); 3. buton BTN_KIRMIZI\'dadır.' }
    ]
  }
};

/* Ne olur?: her sorudaki 3 yanlış şıkkın (secenek[1], [2], [3]) "neden yanlış?" açıklamaları */
const TAHMIN_YANLIS_NEDEN = {
  s01: {
    12: [ // Kodu oku (seviye 13 -> indeks 12)
      ['800 ortam ışığının kendisidir; esik = ortam / 2 olduğu için yarıya bölünür.', '1600, 800 * 2 olurdu; kodda çarpma (*) değil bölme (/) var.', '2 bölen sayıdır, sonuç değil; 800 / 2 = 400.'],
      ['650 > 400 koşulu doğrudur; else (susma) kısmı değil, if (ötme) kısmı çalışır.', 'tone(BUZZER, 1000) süresiz çalar; noTone gelmeden kendiliğinden susmaz.', 'tone(BUZZER, 1000) sabit 1000 Hz üretir; sesi azaltan bir kod yok.'],
      ['400 > 400 yanlıştır (eşitlik büyük değildir); if çalışmaz, buzzer ötmez.', '400 > 400 geçerli bir karşılaştırmadır; hata vermez, sadece "yanlış" (false) üretir.', 'tone ya 1000 Hz çalar ya da noTone ile tamamen susar; "yarım ses" yoktur.'],
      ['Sürekli tekrar eden fonksiyon setup değil, loop\'tur.', 'setup ışık değişimini izlemez; sadece kart açılınca 1 kez çalışır.', 'Saniyede ~20 kez çalışan fonksiyon loop\'tur, setup değil.'],
      ['1 kez çalışan setup\'tır; loop her 50 ms\'de bir tekrar eder.', '50, bekleme süresidir (milisaniye); 1 saniyede 1000 / 50 = 20 tur atar.', '1000 ms 1 saniyedir; her tur 1 ms değil 50 ms sürer.']
    ],
    13: [ // Değiştirirsek? (seviye 14 -> indeks 13)
      ['Frekans (titreşim hızı) artınca ses kalınlaşmaz, tam tersine incelir.', 'tone\'un ikinci parametresi süre değil frekanstır (Hz).', 'Pasif buzzer verilen frekansa göre ses çıkarır; 2000 Hz belirgin biçimde daha incedir.'],
      ['Eşik düştü (ör. 400 → 200). Işığın 200\'ün altına inmesi daha zordur; daha çok karartmak gerekir.', 'esik sesin şiddetini değil, sadece karanlık/aydınlık sınırını belirler.', 'Eşik yarıdan dörtte bire inince karanlık sayılma eşiği yarı yarıya küçülür.'],
      ['tone başlattığı sesi delay süresince kesmez; ses sadece 1 saniye boyunca değişime geç tepki verir.', 'delay bekleme süresidir; sesin frekansını (inceliğini) değiştirmez.', 'delay(1000) geçerli bir komuttur; derleme hatası vermez.'],
      ['Işık eşikten büyükken (aydınlık) isik < esik yanlış olur ve else (noTone) çalışır; hep ötmez.', 'Karanlıkta isik < esik doğru olur ve tone çalışır; yani hiç ötmez değil, karanlıkta öter.', '< geçerli bir karşılaştırma işaretidir; kod hata vermez.'],
      ['Aydınlıkta tone(BUZZER, 1000) hâlâ çalışıyor; yani ses çıkar, sorun hiç susmamasıdır.', 'Koşul hâlâ isik > esik (aydınlıkta öt); sadece susma komutu silindi.', 'else bloğunun boş kalması C++\'ta sözdizimi hatası değildir; kod derlenir.']
    ],
    14: [ // Dedektif (seviye 15 -> indeks 14)
      ['Eşik açılışta karanlıkta ölçüldüğü için çok düşük kurulur; normal çalışmaz.', 'Elini çekince ışık düşük eşiğin üstüne çıkar ve buzzer sürekli öter.', 'Koşul (>) değişmedi; sadece eşik çok düşük kaldığı için susmaz.'],
      ['esik sadece setup() içinde 1 kez hesaplanır; loop() içinde kendini güncellemez.', 'Oda yarıdan fazla kararınca isik hep esik\'ten küçük kalır; yani ötmez, susar.', 'Işık Anahtarı kodunda frekans sabit 1000 Hz\'tir; ışık azalınca kalınlaşmaz, eşik altında susar.'],
      ['tone sadece analog pinlerde değil, dijital pinlerde (ör. pin 8) de çalışır.', 'Pin numarası değişmek > işaretini değiştirmez; ses ters çalışmaz.', '8 geçerli bir dijital pin numarasıdır; kod hatasız derlenir.'],
      ['0–255 analogWrite (PWM) aralığıdır; analogRead 10 bit (0–1023) okur.', 'analogRead yüzde (0–100) değil, 1024 basamak (0–1023) verir.', '5 V gerilimdir; analogRead bunu 0–1023 arası tam sayıya çevirir.'],
      ['5 V gelmezse A0 5 V\'a değil 10 kΩ üzerinden GND\'ye (0 V) bağlı kalır; 1023 değil 0\'a yakın okur.', '5 V kopunca gerilim bölücü üstten beslenemez; ölçüm 0\'a düşer.', '10 kΩ direnç A0\'ı GND\'ye çektiği için pin havada kalmaz; rastgele değil 0\'a yakın okur.']
    ],
    17: [ // Tuzak Turu: Arduino gibi düşün (S01 Lv18 -> indeks 17)
      ['300 > 300 yanlıştır (eşitlik büyük sayılmaz); ilk ve son durumda susar.', '300 > 300 yanlış, 301 > 300 doğrudur; tam tersi değil, Susar → Öter → Susar.', '301 > 300 doğrudur (ortada öter), 300 > 300 yanlıştır (sonda susar).'],
      ['esik bir int (tam sayı) değişkenidir; ondalıklı 400.5 tutamaz, küsuratı atıp 400 yapar.', 'Tam sayı bölmesi yukarı yuvarlamaz, küsuratı atar: 801 / 2 = 400.', 'esik = 400 olur ama 400 > 400 yanlış olduğu için buzzer ötmez, susar.'],
      ['setup içinde başa int yazılınca global esik hiç değişmez, 0 kalır; 120 > 0 doğrudur.', 'C++\'ta yerel değişkenin globalle aynı adda olması (gölgeleme) derleme hatası değildir.', 'loop sürekli 120 > 0 doğru gördüğü için 1 kez bip değil, sürekli öter.'],
      ['>= "büyük ya da eşit" demektir: 400 >= 400 doğrudur, yani 400\'de susmaz, öter.', '400 >= 400 doğrudur (öter), 399 >= 400 yanlıştır (susar); sırası Öter → Susar → Öter.', '399 >= 400 yanlıştır; ortadaki adımda else çalışıp buzzer\'ı susturur.'],
      ['tone 10 ms sonra sesi kendisi keser, sonra 40 ms daha delay beklenir; düz ses olmaz.', 'Aydınlıkta her 50 ms\'de bir 10 ms ses üretilir; tamamen sessiz kalmaz.', 'tone\'un 3. parametresi saniye değil milisaniyedir (10 ms = saniyenin yüzde biri).']
    ]
  },
  b01: {
    12: [ // Kodu oku
      ['Sarı LED buton serbestken (HIGH) yanar; yani en az bir LED yanık başlar.', 'Yeşil (false) ve Kırmızı (serbest = HIGH) açılışta sönüktür; hepsi yanmaz.', 'Kırmızı LED kapı zilidir: sadece basılınca (LOW) yanar.'],
      ['Sadece basılıyken yanan Kırmızı LED\'dir; Yeşil lamba anahtarıdır, bırakınca da yanık kalır.', 'Basma anında onceki == HIGH && simdi == LOW doğru olur ve yesilAcik true olur.', 'Kodda yanıp sönme döngüsü yoktur; sadece 1 kez terslenir.'],
      ['LED parlaklığı dijital pinle (HIGH/LOW) değişmez; ya tamamen yanar ya tamamen söner.', 'Basılı tutunca else dalı sürekli LOW yazar; yanıp sönmez.', 'Basılınca BTN_SARI LOW olur; HIGH koşulu bozulduğu için Sarı LED söner.'],
      ['HIGH, buton SERBESTKEN okunan değerdir (dahili pull-up 5 V\'a çeker).', '1023 analogRead\'in en büyük değeridir; digitalRead sadece HIGH veya LOW verir.', 'digitalRead voltaj (5) değil, HIGH (1) veya LOW (0) döndürür.'],
      ['1 kez çalışan setup\'tır; loop her 30 ms\'de bir tekrar eder.', '1000 / 30 ≈ 33\'tür; 3 olması için delay(333) gerekirdi.', '300 tur için ~3 ms bekleme gerekirdi; 30 ms\'de saniyede ~33 tur atar.']
    ],
    13: [ // Değiştirirsek?
      ['İlk basışta !true → false olur ve Yeşil LED söner; yani sönmez değil, söner.', 'Kenar yakalama (onceki/simdi) ve !yesilAcik duruyor; kapı ziline dönmez.', 'true geçerli bir bool değeridir; kod hatasız derlenir.'],
      ['Basma anı HIGH→LOW, bırakma anı LOW→HIGH\'dır; tetiklenme anı değişir.', 'Koşul sadece bırakma anında 1 kez doğru olur; sürekli yanıp sönmez.', 'Bırakma anında (LOW→HIGH) normal biçimde çalışır.'],
      ['Lamba anahtarı için bool hafıza ve kenar yakalama gerekir; burada sadece HIGH/LOW değişti.', 'Serbestken (HIGH) yanar; yani hiç yanmaz değil, basmazsan yanık olur.', 'HIGH geçerli bir sabittir; kod hata vermez.'],
      ['İlk basışta onceki zaten HIGH olduğu için yanar; sorun basılı tutarken her 30 ms\'de terslenmesidir.', 'onceki sadece 1. buton (Yeşil) için kullanılır; Sarı LED etkilenmez.', 'onceki = simdi; satırını silmek sözdizimi hatası değildir; kod derlenir.'],
      ['pinMode yazmamak sözdizimi hatası değildir; kod hatasız derlenir ve yüklenir, sadece pin INPUT kalır.', 'Her LED\'in kendi pinMode satırı vardır; Kırmızı LED etkilenmez.', 'Arduino pinleri varsayılan INPUT başlar; OUTPUT yapılmadan LED normal parlaklıkta yanmaz.']
    ],
    14: [ // Dedektif
      ['Dirençsiz yüksek akım LED\'in ömrünü kısaltır ve yakar; uzatmaz.', '220 Ω olmadan akım 40 mA pin sınırını kolayca aşar; ciddi zarar riski vardır.', 'LED\'in rengi yapıldığı yarıiletkene bağlıdır; direnç rengi değiştirmez.'],
      ['OUTPUT + HIGH pini GND\'ye bağlamak kısa devredir; hızlı çalışmaz, pine zarar verir.', 'Buton pininin LED parlaklığıyla ilgisi yoktur.', '5 V ile GND arasında direnç kalmadığı için yüzlerce mA geçer; tehlikelidir.'],
      ['Sarı LED\'in de dönüş yolu aynı ortak GND rayındadır; o da yanmaz.', 'GND olmadan elektrik halkası tamamlanmaz; hiçbir LED yanamaz.', 'Yeşil LED de aynı GND rayına bağlıdır; o da çalışmaz.'],
      ['onceki = simdi; satırı kenar yakaladığı için 1. butona basılı tutulsa bile Yeşil LED yanıp sönmez, yalnızca 1 kez durum değiştirir.', 'loop() her turda 3 butonu da sırayla okur; biri diğerini engellemez.', '3. butona basmak Yeşil veya Sarı\'nın kodunu durdurmaz; hepsi bağımsızdır.'],
      ['Ters takılan diyot/LED hiç akım geçirmez; çok sönük bile yanmaz, tamamen karanlık kalır.', 'Bir LED\'in ters takılması açık devre gibidir; diğer LED ve butonları etkilemez.', 'Ters LED akım geçirmediği için kısa devre oluşmaz; Arduino reset atmaz.']
    ],
    17: [ // Tuzak Turu: Arduino gibi düşün (B01 Lv18 -> indeks 17)
      ['1. butona 5 kez (tek sayı) basıldığı için Yeşil LED yanık kalmıştır; sadece Kırmızı değil.', '2. butona (Sarı · buzdolabı) basılı tutulduğu için Sarı LED SÖNÜKTÜR.', '2. buton basılı tutulduğu için Sarı LED söner; üçü birden yanmaz.'],
      ['İlk turda onceki = LOW olur; sonraki turlarda onceki == HIGH yanlış kalır, yanıp sönmez.', 'Koşul onceki == HIGH && simdi == LOW (basma anı); parmağını çekince değil basınca yanar.', 'İlk basma anında koşul 1 kez doğru olur ve Yeşil LED yanar.'],
      ['Bu if\'in else\'i yoktur; C++\'ta if (...); boş bir komut olarak hatasız derlenir.', 'Süslü parantezdeki yesilAcik = !yesilAcik; her 30 ms\'de koşulsuz çalışır; hep sönük kalmaz.', 'Sadece Yeşil LED\'in if satırına ; eklendi; Sarı ve Kırmızı etkilenmez.'],
      ['|| (VEYA) yüzünden hiç basmazken bile onceki == HIGH her turda doğru olur; normal çalışmaz.', 'Her 30 ms\'de yesilAcik terslendiği için Yeşil LED sürekli yanıp söner, sönük kalmaz.', '|| geçerli bir C++ operatörüdür; kod derleme hatası vermez.'],
      ['Başlangıç false (sönük). Tek sayılarda yanık, çift sayılarda (2, 4, 6, 8, 10) sönük olur.', 'Her basış durumu 1 kez tersler; 10 kez otomatik yanıp sönmez.', 'Arduino her basışı tek tek sayıp tersler; hiçbir zaman kilitlenmez.']
    ]
  }
};

function yanlisGecerliMi(ders, sv, adim, secim) {
  const top = adimSayisi(sv, ders.kod);
  if (!Number.isInteger(adim) || adim < 0 || adim >= top) return false;
  if (sv.tip === 'bosluk') {
    if (typeof secim !== 'string') return false;
    const tepsi = sv.bosluk.map(b => b.m).concat(sv.yanlis.map(x => x[0]));
    return tepsi.includes(secim) && secim !== sv.bosluk[adim].m;
  }
  if (sv.tip === 'sirala') {
    if (typeof secim !== 'number' || !Number.isInteger(secim)) return false;
    const s = secim;
    const liste = siraSatirlari(sv, ders.kod);
    if (!liste.includes(s)) return false;
    const bek = liste[adim];
    const grup = (sv.serbest || []).find(g => g.includes(bek)) || [bek];
    const metin = i => kodKismi(ders.kod.satirlar[i]).trim();
    return !grup.includes(s) && !grup.some(g => metin(g) === metin(s));
  }
  if (sv.tip === 'hata') {
    if (typeof secim !== 'string') return false;
    const so = sv.sorular[adim];
    const m = /^satir:(0|[1-9]\d*)$/.exec(secim);
    if (m) {
      const i = Number(m[1]);
      return Number.isInteger(i) && i >= 0 && i < ders.kod.satirlar.length && i !== so.s && !!ders.kod.satirlar[i].trim();
    }
    return so.secenek.includes(secim);
  }
  if (sv.tip === 'tahmin') {
    if (typeof secim !== 'number' || !Number.isInteger(secim)) return false;
    const so = sv.sorular[adim];
    return secim >= 1 && secim < so.secenek.length;
  }
  return false;
}

/* Tahta "İncele" ekranı için sol (yanlış) ve sağ (doğru) veri üretir */
function inceleVerisi(ders, svIdx, adim, secim) {
  const sv = ders.seviyeler[svIdx], kod = ders.kod;
  const satirHtml = (no, ic, cls) => '<div class="ln' + (cls ? ' ' + cls : '') + '"><span class="no">' + no + '</span><span>' + ic + '</span></div>';

  if (sv.tip === 'bosluk') {
    const b = sv.bosluk[adim], parcali = seviyeSatirlari(sv, kod);
    const ciz = (yanlisMi) => parcali.map((p, i) => {
      const ic = p.map(x => {
        if (typeof x === 'string') return renk(x);
        if (x.id === adim) return '<span class="v-' + (yanlisMi ? 'bad' : 'ok') + '">' + esc(yanlisMi ? secim : x.m) + '</span>';
        return renk(x.m);
      }).join('');
      return satirHtml(i + 1, ic, i === b.s ? (yanlisMi ? 'sat-bad' : 'sat-ok') : '');
    }).join('');
    const pNeden = Object.prototype.hasOwnProperty.call(PARCA_NEDEN, secim) ? PARCA_NEDEN[secim] : '';
    return {
      etiket: 'Satır ' + (b.s + 1) + ' · ' + b.m,
      secimEtiket: secim,
      solKod: secim != null ? ciz(true) : '',
      sagKod: ciz(false),
      nedenYanlis: secim != null ? (pNeden ? pNeden + ' ' : '') + b.ipucu : 'Bu boşlukta kimse hata yapmadı.',
      nedenDogru: b.neden
    };
  }

  if (sv.tip === 'sirala') {
    const liste = siraSatirlari(sv, kod), bek = liste[adim];
    const [bas, son] = sv.aralik;
    const grup = (sv.serbest || []).find(g => g.includes(bek));
    const oncekiler = liste.slice(0, adim);
    const ciz = (hedefSatir, cls) => {
      const rows = []; let no = 0;
      for (let i = 0; i < bas; i++) rows.push(satirHtml(++no, renk(kod.satirlar[i]), 'soluk'));
      oncekiler.forEach((s, j) => {
        if (j > 0 && /^void\s/.test(kod.satirlar[s])) rows.push(satirHtml(++no, ''));
        rows.push(satirHtml(++no, renk(kod.satirlar[s])));
      });
      if (hedefSatir != null) {
        if (oncekiler.length > 0 && /^void\s/.test(kod.satirlar[hedefSatir])) rows.push(satirHtml(++no, ''));
        rows.push(satirHtml(++no, renk(kod.satirlar[hedefSatir]), cls));
      }
      for (let i = son + 1; i < kod.satirlar.length; i++) rows.push(satirHtml(++no, renk(kod.satirlar[i]), 'soluk'));
      return rows.join('');
    };
    const s = secim != null ? Number(secim) : null;
    const dogruMetin = kodKismi(kod.satirlar[bek]).trim();
    const yanlisMetin = s != null ? kodKismi(kod.satirlar[s]).trim() : '';
    return {
      etiket: 'Adım ' + (adim + 1) + ' · ' + dogruMetin,
      secimEtiket: yanlisMetin,
      solKod: s != null ? ciz(s, 'sat-bad') : '',
      sagKod: ciz(bek, 'sat-ok'),
      nedenYanlis: s != null ? '"' + yanlisMetin + '" satırının sırası henüz gelmedi. ' + ((sv.ipucu || {})[bek] || '') : 'Bu adımda kimse hata yapmadı.',
      nedenDogru: ((sv.ipucu || {})[bek] || 'Sıradaki doğru satır budur.') + (grup ? ' (Bu gruptaki satırların kendi arasındaki sırası fark etmez.)' : '')
    };
  }

  if (sv.tip === 'hata') {
    const so = sv.sorular[adim], girinti = (kod.satirlar[so.s].match(/^\s*/) || [''])[0];
    const mSat = typeof secim === 'string' && /^satir:(\d+)$/.exec(secim);
    const solKod = kod.satirlar.map((t, i) => {
      if (mSat) {
        const dok = Number(mSat[1]);
        const metin = i === so.s ? satirDegis(t, so.bozuk) : t;
        return satirHtml(i + 1, renk(metin), i === dok ? 'sat-bad' : '');
      }
      if (secim != null && i === so.s) return satirHtml(i + 1, renk(satirDegis(t, girinti + secim)), 'sat-bad');
      return satirHtml(i + 1, renk(i === so.s ? satirDegis(t, so.bozuk) : t));
    }).join('');
    const sagKod = kod.satirlar.map((t, i) => satirHtml(i + 1, renk(t), i === so.s ? 'sat-ok' : '')).join('');
    const harita = ((HATA_SECENEK_NEDEN[ders.id] || {})[svIdx] || [])[adim] || {};
    const nedenYanlis = secim == null ? 'Bu soruda kimse hata yapmadı.'
      : mSat ? 'Satır ' + (Number(mSat[1]) + 1) + ' doğru yazılmış, hata burada değil. ' + so.ipucu
      : (Object.prototype.hasOwnProperty.call(harita, secim) ? harita[secim] : 'Bu düzeltme belirtiyi gidermez.');
    return {
      etiket: 'Hata ' + (adim + 1) + ' · Satır ' + (so.s + 1),
      secimEtiket: mSat ? 'Satır ' + (Number(mSat[1]) + 1) + ' seçildi' : (secim || ''),
      solKod: secim != null ? solKod : '',
      sagKod,
      nedenYanlis,
      nedenDogru: so.neden
    };
  }

  // tahmin
  const so = sv.sorular[adim], d = so.degis, vurgu = so.vurgu || [];
  const kodHtml = kod.satirlar.map((t, i) => {
    if (d && d.s === i) return d.sil ? satirHtml(i + 1, renk(kodKismi(t)) + '<span class="c-com">   // SİLİNDİ</span>', 'sat-bad')
                                     : satirHtml(i + 1, renk(d.yeni) + '<span class="c-com">   // DEĞİŞTİ</span>', 'sat-vrg');
    return satirHtml(i + 1, renk(t), vurgu.includes(i) ? 'sat-vrg' : '');
  }).join('');
  const idx = secim != null ? Number(secim) : null;
  const liste = ((TAHMIN_YANLIS_NEDEN[ders.id] || {})[svIdx] || [])[adim] || [];
  return {
    etiket: 'Soru ' + (adim + 1),
    soruMetni: so.soru,
    secimEtiket: idx != null ? so.secenek[idx] : '',
    dogruEtiket: so.secenek[0],
    solKod: kodHtml,
    sagKod: kodHtml,
    nedenYanlis: idx != null ? (liste[idx - 1] || so.ipucu) : 'Bu soruda kimse hata yapmadı.',
    nedenDogru: so.neden
  };
}
