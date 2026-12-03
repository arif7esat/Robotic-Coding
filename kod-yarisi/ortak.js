/* ================================================================
   KOD YARIŞI · ortak dosya (öğrenci + öğretmen sayfası)
   - Seviyeler (hepsi aynı kod, her seviyede farklı boşluklar)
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

/* Boşluk: s = satır no (0'dan), m = metin, n = satırdaki kaçıncı geçiş (0'dan),
   k = tür (renk), ipucu = yanlışta gösterilir, neden = doğruda gösterilir */
const SEVIYELER = [
  {
    ad: 'İskelet', konu: 'Programın yapısı: setup, loop, { } ;',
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
    ad: 'Değişkenler', konu: 'Kutular: const, int, =',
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
    ad: 'Sensör', konu: 'Işığı ölçmek: analogRead, pinler',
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
    ad: 'Karar', konu: 'if / else: aydınlıksa öt, değilse sus',
    bosluk: [
      {s: 13, m: 'if', k: 'fn', ipucu: '"EĞER aydınlıksa" demek istiyoruz. Hangi kelime?', neden: 'if = eğer. Parantez doğruysa ilk kısım çalışır.'},
      {s: 13, m: '>', k: 'op', ipucu: 'Aydınlıkta ışık değeri eşikten BÜYÜK olur. Hangi işaret?', neden: 'isik > esik: ışık eşikten büyük, yani aydınlık.'},
      {s: 15, m: 'else', k: 'fn', ipucu: '"DEĞİLSE" demek istiyoruz.', neden: 'else = değilse: karanlıksa bu kısım çalışır.'},
      {s: 16, m: 'noTone', k: 'fn', ipucu: 'Karanlıkta buzzer\'ı SUSTURAN komut.', neden: 'noTone buzzer\'ı susturur.'}
    ],
    yanlis: [['<', 'op'], ['while', 'fn'], ['tone', 'fn'], ['then', 'fn']]
  },
  {
    ad: 'Ses ve zaman', konu: 'tone, frekans, delay',
    bosluk: [
      {s: 14, m: 'tone', k: 'fn', ipucu: 'Buzzer\'dan SES çıkaran komut.', neden: 'tone(pin, frekans) buzzer\'ı öttürür.'},
      {s: 14, m: 'BUZZER', k: 'pin', ipucu: 'Ses HANGİ pinden çıksın?', neden: 'İlk parametre pin: buzzer\'ın pini.'},
      {s: 14, m: '1000', k: 'num', ipucu: 'Saniyede kaç titreşim? Duyulabilen, net bir ses: bin.', neden: '1000 Hz: saniyede 1000 titreşim.'},
      {s: 19, m: 'delay', k: 'fn', ipucu: 'Bir sonraki ölçümden önce biraz BEKLE.', neden: 'delay(50): 50 milisaniye bekle, sonra loop baştan.'}
    ],
    yanlis: [['noTone', 'fn'], ['LDR_PIN', 'pin'], ['analogWrite', 'fn'], ['1', 'num']]
  }
];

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
