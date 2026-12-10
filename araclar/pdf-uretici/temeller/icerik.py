# -*- coding: utf-8 -*-
# Her ders için: kodun mantığı (parçalar, tablolar, sınıfa sorular) ve görev sayfası.
# Blok türleri:
#   ("kod", kod, açıklama)        kod parçası + yanında açıklama
#   ("tablo", başlık, [başlıklar], [[satır]...], not)
#   ("kutu", başlık, metin)        mavi bilgi kutusu

DERSLER = [
# ---------------------------------------------------------------- T01
dict(no="T01", ad="Tek LED", klasor="T01_tek_led",
 ozet="Bir Arduino programının iki parçası (setup ve loop) ve bir pini açıp kapatmak.",
 devre="T01 devresi: satır 1 → A3, sütun 1 → direnç → 13.",
 bloklar=[
  ("kod", """void setup() {
  pinMode(A3, OUTPUT);
  pinMode(13, OUTPUT);
  digitalWrite(13, LOW);
}""",
   "<b>setup</b> Arduino'ya elektrik gelince <b>bir kez</b> çalışır: hazırlık.<br><br>"
   "<code>pinMode(A3, OUTPUT)</code>: \"Bu pinden ben gerilim vereceğim.\" Pinler başta dinleme (giriş) modundadır; çıkış yapmazsak LED yanmaz.<br><br>"
   "<code>digitalWrite(13, LOW)</code>: katodu 0 V'a bağlar. Bu derste hiç değişmeyeceği için setup'ta bir kez yazmak yeter."),
  ("kod", """void loop() {
  digitalWrite(A3, HIGH);
  delay(500);
  digitalWrite(A3, LOW);
  delay(500);
}""",
   "<b>loop</b> son satıra gelince başa döner, sonsuza kadar.<br><br>"
   "<code>HIGH</code> = 5 V, <code>LOW</code> = 0 V.<br><br>"
   "<code>delay(500)</code>: 500 milisaniye (yarım saniye) hiçbir şey yapmadan bekle. 1000 ms = 1 saniye."),
  ("tablo", "Bir tur zaman çizelgesi", ["Zaman", "A3 (anot)", "13 (katot)", "LED"],
   [["0 – 500 ms", "HIGH (5 V)", "LOW (0 V)", "yanık"],
    ["500 – 1000 ms", "LOW (0 V)", "LOW (0 V)", "sönük"],
    ["1000 ms →", "loop başa döner", "", "yanık"]],
   "LED yalnızca anot 5 V, katot 0 V iken yanar: iki uç arasında gerilim farkı olmalı."),
 ],
 komutlar=[("setup() { }", "Başta bir kez çalışır"), ("loop() { }", "Sürekli tekrar eder"),
   ("pinMode(pin, OUTPUT)", "Pini çıkış yapar"), ("digitalWrite(pin, HIGH / LOW)", "Pine 5 V / 0 V verir"),
   ("delay(ms)", "Milisaniye cinsinden bekler")],
 sorular=[("İlk delay(500) satırını silersek ne görürüz?", "LED HIGH olur ve hemen LOW olur: göz göremez, LED sönük görünür."),
   ("İkinci delay(500) satırını silersek?", "LED LOW olur ve hemen HIGH olur: LED hep yanık görünür."),
   ("digitalWrite(13, LOW) neden loop'ta değil de setup'ta?", "Değeri hiç değişmiyor; bir kez yapmak yeter.")],
 gorevler=[
  (9, "LED daha hızlı yanıp sönsün.", "Hızı belirleyen iki sayı var. İkisini de değiştir.", False),
  (9, "LED kısa yansın, uzun sönsün: <b>100 ms yanık, 900 ms sönük</b>.", "İki delay'in aynı sayı olması gerekmiyor.", False),
  (10, "A3'ü hep HIGH bırak; bu sefer <b>13 numaralı pini</b> HIGH / LOW yap. LED hangisinde yanıyor? Neden tersi oldu?",
   "A3'ü HIGH yapan satırı setup'a taşı. Karttaki küçük <b>L</b> LED'ine de bak!", True)]),

# ---------------------------------------------------------------- T02
dict(no="T02", ad="Değişkenle hız", klasor="T02_degisken",
 ozet="Sayılara isim vermek: sabit (const) ve değişken (int).",
 devre="T01 devresinin aynısı. Kabloya dokunma.",
 bloklar=[
  ("kod", """const int SATIR_1 = A3;
const int SUTUN_1 = 13;

int bekleme = 500;""",
   "Kodun en üstünde, setup'tan <b>önce</b>: isim kartları. Bu isimler kodun her yerinden görülür.<br><br>"
   "<code>int</code>: tam sayı tutan bir kutu. <code>bekleme</code> kutusunda 500 var.<br><br>"
   "<code>const</code>: sabit. İçindeki sayı bir daha değiştirilemez; değiştirmeye çalışırsan Arduino IDE hata verir. Pin numaraları değişmez, bu yüzden const."),
  ("kod", """void loop() {
  digitalWrite(SATIR_1, HIGH);
  delay(bekleme);
  digitalWrite(SATIR_1, LOW);
  delay(bekleme);
}""",
   "Arduino <code>SATIR_1</code> gördüğü yere <b>A3</b>, <code>bekleme</code> gördüğü yere <b>500</b> koyar.<br><br>"
   "Kod T01 ile <b>birebir aynı işi</b> yapar. Fark: okunması kolay, hızı değiştirmek için <b>tek satır</b> yeter."),
  ("tablo", "İsim verirken kurallar", ["Kural", "Doğru", "Yanlış"],
   [["Türkçe karakter yok", "sonukSure", "sönükSüre"],
    ["Boşluk yok", "yanikSure / SATIR_1", "yanik sure"],
    ["Rakamla başlamaz", "satir1", "1satir"],
    ["Anlamlı olsun", "bekleme", "x"]],
   "Alışkanlık: sabitler BÜYÜK_HARF, değişkenler kucukHarfleBaslar."),
 ],
 komutlar=[("int ad = sayı;", "Değişebilen tam sayı kutusu"), ("const int AD = sayı;", "Değişmeyen sabit"),
   ("ad = yeniDeger;", "Kutunun içine yeni sayı koyar (atama)")],
 sorular=[("loop'un içine SATIR_1 = 7; yazarsak ne olur?", "Yükleme olmaz, hata verir: const değiştirilemez."),
   ("bekleme'yi const yapsaydık görev 3 çalışır mıydı?", "Hayır. bekleme = bekleme - 50 bir değişiklik; const buna izin vermez."),
   ("T01'de hızı değiştirmek için kaç yer düzeltiyorduk?", "İki delay. Şimdi tek satır.")],
 gorevler=[
  (9, "<code>bekleme</code>'yi 150 yap. Kaç satırı değiştirdin?", "T01'de aynı iş için kaç satır değiştiriyordun?", True),
  (9, "Yanık ve sönük süreler ayrı olsun: iki değişken kullan, <code>yanikSure = 100</code> ve <code>sonukSure = 900</code>.",
   "int bekleme satırının altına iki yeni int satırı ekle, delay'lerde onları kullan.", False),
  (10, "loop'un sonuna <code>bekleme = bekleme - 50;</code> ekle ve izle. LED hızlanıyor; bir süre sonra neden takılıp kalıyor?",
   "setup'a <code>Serial.begin(9600);</code>, loop'a <code>Serial.println(bekleme);</code> ekle. Seri Monitör'de bekleme'nin son değeri ne?", True)]),

# ---------------------------------------------------------------- T03
dict(no="T03", ad="İkinci LED", klasor="T03_ikinci_led",
 ozet="İki çıkışı ayrı ayrı yönetmek. Satır hep açık, LED'leri sütunlar seçiyor.",
 devre="T02 devresi + sütun 2 hattı (a7 → direnç → D4).",
 bloklar=[
  ("kod", """digitalWrite(SUTUN_1, HIGH);
digitalWrite(SUTUN_2, HIGH);
digitalWrite(SATIR_1, HIGH);""",
   "setup'ın sonu. Önce iki sütun HIGH (iki LED de kapalı), <b>sonra</b> satır HIGH.<br><br>"
   "Neden bu sıra? Satır açıldığı anda sütunlar zaten kapalı olsun; bir anlığına bile iki LED birden yanmasın."),
  ("kod", """digitalWrite(SUTUN_1, LOW);
delay(bekleme);
digitalWrite(SUTUN_1, HIGH);

digitalWrite(SUTUN_2, LOW);
delay(bekleme);
digitalWrite(SUTUN_2, HIGH);""",
   "LED'i artık <b>sütun pini</b> yönetiyor ve mantık ters:<br>"
   "<code>LOW</code> → LED yanar, <code>HIGH</code> → LED söner.<br><br>"
   "T01 görev 3'ü hatırla: sütun LED'in eksi ucu (katot)."),
  ("tablo", "Üç pin, dört durum", ["SATIR_1", "SUTUN_1", "SUTUN_2", "Sonuç", "A3'ten akım"],
   [["HIGH", "LOW", "HIGH", "sol yanık", "~13 mA"],
    ["HIGH", "HIGH", "LOW", "sağ yanık", "~13 mA"],
    ["HIGH", "LOW", "LOW", "ikisi yanık", "~26 mA"],
    ["HIGH", "HIGH", "HIGH", "ikisi sönük", "0"]],
   "İki LED aynı satırda: ikisi birden yanınca akımları satır pininde toplanır."),
 ],
 komutlar=[("digitalWrite(sütun, LOW)", "Sütundaki LED'i yakar (satır HIGH iken)"),
   ("digitalWrite(sütun, HIGH)", "Sütundaki LED'i söndürür")],
 sorular=[("Bu kodda satır pini hiç LOW oluyor mu?", "Hayır. Satır hep açık; seçimi sütunlar yapıyor."),
   ("Sol söner sönmez sağ yanıyor. Arada boşluk isteseydik?", "Sol HIGH satırından sonra bir delay daha eklerdik."),
   ("İki LED birlikte yanarken A3'ten kaç mA çıkar?", "~26 mA. Sınır 40 mA.")],
 gorevler=[
  (9, "İki LED <b>birlikte</b> yansın, birlikte sönsün.", "İki sütunu art arda LOW yap, bekle; sonra ikisini HIGH yap, bekle.", False),
  (9, "Biri yanarken diğeri sönük olsun, sırayla yer değiştirsinler, ama daha hızlı: <b>100 ms</b>.", "Tek bir sayı değiştirmek yetiyor mu?", False),
  (10, "<b>Polis lambası:</b> sol LED iki kez hızlıca yanıp sönsün, sonra sağ LED iki kez.",
   "80 ms dene. Henüz döngü bilmiyoruz: satırları kopyala-yapıştır.", False)]),

# ---------------------------------------------------------------- T04
dict(no="T04", ad="Koşan ışık", klasor="T04_kosan_isik",
 ozet="Aynı işi tekrar eden kod ve bir satırdaki güvenlik sınırı.",
 devre="T03 devresi + sütun 3 hattı (a8 → direnç → D5).",
 bloklar=[
  ("kod", """digitalWrite(SUTUN_1, LOW);    // 1. LED
delay(bekleme);
digitalWrite(SUTUN_1, HIGH);

digitalWrite(SUTUN_2, LOW);    // 2. LED
delay(bekleme);
digitalWrite(SUTUN_2, HIGH);

digitalWrite(SUTUN_3, LOW);    // 3. LED
delay(bekleme);
digitalWrite(SUTUN_3, HIGH);""",
   "Aynı üç satır üç kez. Tek fark <b>pinin adı</b>.<br><br>"
   "Bu bir işaret: kod tekrar ediyorsa daha kısa yazılabilir. 8 LED olsaydı 24 satır yazacaktık. T05'te bunu 3 satıra indireceğiz.<br><br>"
   "<code>// 1. LED</code>: iki eğik çizgiden sonrası <b>yorum</b>. Arduino okumaz; insan için not."),
  ("tablo", "Güvenlik kuralı: bir satırda en fazla 3 LED", ["Aynı anda yanan LED", "A3'ten çıkan akım", "Durum"],
   [["1", "~13 mA", "güvenli"], ["2", "~26 mA", "güvenli"], ["3", "~39 mA", "sınırda"], ["4", "~52 mA", "YASAK: pin zarar görür"]],
   "Satır pininde direnç yok; satırdaki bütün LED'lerin akımı aynı pinden çıkar. Arduino pininin sınırı 40 mA."),
 ],
 komutlar=[("// yorum", "Arduino'nun okumadığı açıklama")],
 sorular=[("Bu kodda aynı anda kaç LED yanıyor?", "Hep bir tane. Bu yüzden güvenli."),
   ("8 LED için loop kaç satır olurdu?", "8 × 3 = 24."),
   ("Koşma hızını değiştirmek için kaç satır düzeltmeliyiz?", "Bir: int bekleme = 200;")],
 gorevler=[
  (9, "Işık ters yönde, <b>sağdan sola</b> koşsun.", "Üç bloğun sırasını değiştir.", False),
  (9, "Işık gidip gelsin: 1 – 2 – 3 – 2 – 1 …", "loop başa dönünce 1 zaten yanacak. Sonda 1'i tekrar yazarsan ne olur?", False),
  (10, "Üç LED <b>birlikte</b> yanıp sönsün. A3 pininden kaç mA çıkıyor? Dördüncü bir LED eklemek neden yasak?",
   "Her LED ~13 mA. Pin sınırı 40 mA.", True)]),

# ---------------------------------------------------------------- T05
dict(no="T05", ad="Dizi ve for", klasor="T05_dizi_ve_for",
 ozet="Aynı türden sayıları tek isimde toplamak (dizi) ve işi tekrarlatmak (for).",
 devre="T04 devresinin aynısı. Kabloya dokunma.",
 bloklar=[
  ("kod", """const int SUTUN[3] = {13, 4, 5};""",
   "<b>Dizi</b>: üç ayrı isim (SUTUN_1, SUTUN_2, SUTUN_3) yerine tek isim, üç kutu.<br><br>"
   "<code>[3]</code> kutu sayısı. Kutulara numarayla ulaşılır: <code>SUTUN[0]</code> = 13, <code>SUTUN[1]</code> = 4, <code>SUTUN[2]</code> = 5.<br><br>"
   "<b>Sayma 0'dan başlar!</b> 3 kutulu dizinin son kutusu [2]'dir."),
  ("kod", """for (int i = 0; i < 3; i++) {
  digitalWrite(SUTUN[i], LOW);
  delay(bekleme);
  digitalWrite(SUTUN[i], HIGH);
}""",
   "<b>for</b> parantezinde üç parça var:<br>"
   "<code>int i = 0</code> başla: i sıfır<br>"
   "<code>i &lt; 3</code> devam et: i 3'ten küçük mü?<br>"
   "<code>i++</code> her turdan sonra: i'yi 1 artır<br><br>"
   "Süslü parantezin içi her turda bir kez çalışır; <code>SUTUN[i]</code> her turda başka kutuyu gösterir."),
  ("tablo", "for döngüsü adım adım", ["Tur", "i", "i < 3 ?", "SUTUN[i]", "Yanan LED"],
   [["1", "0", "evet", "13", "sol"], ["2", "1", "evet", "4", "orta"], ["3", "2", "evet", "5", "sağ"], ["–", "3", "HAYIR", "–", "döngü biter, loop başa döner"]],
   "T04'te 9 satırda yaptığımızı burada 3 satır yapıyor. LED sayısı 8 olsa da yine 3 satır, sadece 3 yerine 8 yazarız."),
 ],
 komutlar=[("int ad[N] = {a, b, c};", "N kutulu dizi"), ("ad[i]", "Dizinin i. kutusu (0'dan başlar)"),
   ("for (başla; koşul; adım) { }", "İçindekini koşul doğru olduğu sürece tekrarlar"), ("i++ / i--", "i'yi 1 artır / 1 azalt")],
 sorular=[("i < 3 yerine i <= 3 yazarsak?", "i = 3 turunda SUTUN[3] okunur; böyle bir kutu yok. Arduino bellekteki rastgele bir sayıyı pin sanar."),
   ("T04 ile T05 aynı şeyi mi yapıyor?", "Evet. Aynı davranış, daha kısa kod."),
   ("setup'taki for ne işe yarıyor?", "Üç pini tek tek OUTPUT ve HIGH yapıyor.")],
 gorevler=[
  (9, "Işık <b>sağdan sola</b> koşsun.", "i 2'den başlasın, <code>i--</code> ile azalsın. Koşul ne olmalı ki 0 da yansın?", False),
  (9, "Dizideki sırayı <code>{5, 13, 4}</code> yap. Ne değişti? loop'a dokundun mu?", "", True),
  (10, "Işık <b>gidip gelsin</b>: biri ileri, biri geri iki for döngüsü kullan.",
   "Uçtaki LED'ler iki kez yanmasın: geri dönen for sadece ortadakini yaksın.", False)]),

# ---------------------------------------------------------------- T06
dict(no="T06", ad="Buton", klasor="T06_buton",
 ozet="Arduino'nun dinlemesi: digitalRead, INPUT_PULLUP ve if / else ile karar vermek.",
 devre="T05 devresi + GND hattı + buton (A4).",
 bloklar=[
  ("kod", """pinMode(BUTON, INPUT_PULLUP);""",
   "Şimdiye kadar pinler hep konuşuyordu (OUTPUT). A4 artık <b>dinliyor</b> (giriş).<br><br>"
   "<b>PULLUP</b>: Arduino'nun içindeki bir direnç pini 5 V'a çeker. Butona basınca pin doğrudan GND'ye bağlanır ve 0 V olur."),
  ("tablo", "Buton ne okunur?", ["Buton", "A4'teki gerilim", "digitalRead(BUTON)"],
   [["bırakık", "5 V (içeriden çekili)", "HIGH"], ["basılı", "0 V (GND'ye bağlı)", "LOW"]],
   "Ters gibi görünür: <b>basılı = LOW</b>. INPUT_PULLUP kullanan her kodda böyledir."),
  ("kod", """if (digitalRead(BUTON) == LOW) {
  digitalWrite(SUTUN[0], LOW);
  digitalWrite(SUTUN[2], HIGH);
} else {
  digitalWrite(SUTUN[0], HIGH);
  digitalWrite(SUTUN[2], LOW);
}""",
   "<code>if (koşul) { A } else { B }</code>: koşul doğruysa A, değilse B.<br><br>"
   "<code>==</code> karşılaştırma (\"eşit mi?\"), <code>=</code> atama (\"bunu koy\"). İki eşittir!<br><br>"
   "loop saniyede binlerce kez döner ve butonu her turda okur: tepki anında gelir."),
 ],
 komutlar=[("pinMode(pin, INPUT_PULLUP)", "Pini giriş yapar, içeriden 5 V'a çeker"), ("digitalRead(pin)", "Pindeki durumu okur: HIGH / LOW"),
   ("if (…) { } else { }", "Koşula göre iki yoldan birini seçer"), ("==", "Eşit mi? (karşılaştırma)")],
 sorular=[("INPUT_PULLUP yerine INPUT yazarsak?", "Buton bırakıkken pin boşta kalır, anten gibi rastgele HIGH/LOW okur."),
   ("== yerine = yazarsak?", "Yükleme olmaz, hata verir: bir okumanın sonucuna değer atanamaz."),
   ("Buton basılıyken orta LED ne yapıyor? Neden?", "Hiçbir şey; kod ona hiç dokunmuyor, setup'taki gibi sönük kalıyor.")],
 gorevler=[
  (9, "Ters çalışsın: basılıyken <b>sağdaki</b>, bırakıkken <b>soldaki</b> LED yansın.", "if ve else'in içini değiştir.", False),
  (9, "Butona basılıyken koşan ışık (T05) çalışsın, bırakınca dursun.", "T05'in for döngüsünü if'in içine taşı. else'e ihtiyaç var mı?", False),
  (10, "Her <b>basışta</b> ışık bir sonraki LED'e geçsin.",
   "<code>int onceki = HIGH;</code> ve <code>if (durum == LOW &amp;&amp; onceki == HIGH)</code>. Turun sonunda <code>onceki = durum;</code> yazmayı unutma.", False)]),

# ---------------------------------------------------------------- T07
dict(no="T07", ad="Buzzer", klasor="T07_buzzer",
 ozet="Ses çıkarmak: tone, noTone ve frekans. İki diziyi aynı sayaçla eşleştirmek.",
 devre="T06 devresi + pasif buzzer (A5).",
 bloklar=[
  ("kod", """const int NOTA[3] = {262, 330, 392};""",
   "İkinci dizi: Do, Mi, Sol notalarının frekansları (Hz).<br><br>"
   "<b>Frekans</b>: buzzer'ın zarı saniyede kaç kez titriyor. 262 Hz = saniyede 262 titreşim."),
  ("kod", """for (int i = 0; i < 3; i++) {
  digitalWrite(SUTUN[i], LOW);
  tone(BUZZER, NOTA[i]);
  delay(300);
  noTone(BUZZER);
  digitalWrite(SUTUN[i], HIGH);
  delay(50);
}""",
   "Aynı <code>i</code> iki dizide de kullanılıyor: i = 0 iken sol LED + Do.<br><br>"
   "<code>tone(BUZZER, NOTA[i])</code> sesi <b>başlatır</b> ve devam ettirir.<br>"
   "<code>delay(300)</code> notanın süresi.<br>"
   "<code>noTone(BUZZER)</code> sesi durdurur.<br>"
   "<code>delay(50)</code> iki nota arasındaki kısa sessizlik."),
  ("tablo", "İki dizi, tek sayaç", ["i", "SUTUN[i]", "Yanan LED", "NOTA[i]", "Nota"],
   [["0", "13", "sol", "262 Hz", "Do"], ["1", "4", "orta", "330 Hz", "Mi"], ["2", "5", "sağ", "392 Hz", "Sol"]],
   "Frekans büyüdükçe ses incelir. Bir oktav yukarısı = frekansın 2 katı."),
 ],
 komutlar=[("tone(pin, frekans)", "Buzzer'dan o frekansta ses başlatır"), ("noTone(pin)", "Sesi durdurur")],
 sorular=[("noTone satırını silersek?", "Ses hiç durmaz; notalar arasında sessizlik kalmaz, son nota sürekli çalar."),
   ("Butonu basılı tutarsak?", "Melodi bitince loop yeniden butona bakar; basılıysa melodi tekrar başlar."),
   ("Butona çok kısa basarsak melodi çalar mı?", "Loop o anda butonu okuduysa evet. Melodi 1 saniye sürer; bu sırada buton okunmaz.")],
 gorevler=[
  (9, "Notalar <b>ters sırayla</b> çalsın: Sol, Mi, Do.", "T05'te for'u nasıl geri saydırmıştık?", False),
  (9, "Notaları La (440), Si (494), üst Do (523) yap. Ses nasıl değişti?", "Sadece NOTA dizisini değiştir.", True),
  (10, "Butona basılı tuttukça ses yavaşça <b>incelsin</b>: bir frekans değişkeni her turda 10 artsın, buton bırakılınca 200'e dönsün.",
   "<code>int frekans = 200;</code> · basılıysa <code>tone(BUZZER, frekans);</code> ve <code>frekans = frekans + 10;</code> · değilse <code>noTone</code> ve 200 · sonda <code>delay(20);</code>", False)]),

# ---------------------------------------------------------------- T08
dict(no="T08", ad="Nefes alan LED", klasor="T08_nefes_alan_led",
 ozet="analogWrite ile parlaklık: PWM, yani çok hızlı aç-kapa.",
 devre="T07 devresinin aynısı. Kabloya dokunma.",
 bloklar=[
  ("tablo", "analogWrite(pin, değer): PWM", ["Değer", "Zamanın ne kadarı HIGH?", "Ortalama gerilim"],
   [["0", "%0", "0 V"], ["64", "%25", "~1,25 V"], ["128", "%50", "~2,5 V"], ["255", "%100", "5 V"]],
   "Pin saniyede ~1000 kez açılıp kapanır. Göz bu hızı göremez; sadece ortalama parlaklığı görür. Sadece kartta <b>~</b> işareti olan pinlerde: 3, 5, 6, 9, 10, 11."),
  ("kod", """analogWrite(SUTUN_3, 255 - parlaklik);""",
   "<b>Ters mantık.</b> Pin 5 LED'in katoduna bağlı: pin LOW iken LED yanar.<br><br>"
   "LED'in parlak olmasını istiyorsak pine <b>küçük</b> değer göndermeliyiz. Bu yüzden 255'ten çıkarıyoruz."),
  ("tablo", "255 - parlaklik", ["parlaklik", "Pine giden", "LED"],
   [["0", "255 (hep HIGH)", "sönük"], ["128", "127", "yarı parlak"], ["255", "0 (hep LOW)", "tam parlak"]], ""),
  ("kod", """for (int parlaklik = 0; parlaklik <= 255; parlaklik++) {
  analogWrite(SUTUN_3, 255 - parlaklik);
  delay(6);
}
for (int parlaklik = 255; parlaklik >= 0; parlaklik--) {
  analogWrite(SUTUN_3, 255 - parlaklik);
  delay(6);
}""",
   "İlk for parlaklığı 0'dan 255'e çıkarır (nefes al), ikincisi 255'ten 0'a indirir (nefes ver).<br><br>"
   "256 adım × 6 ms ≈ 1,5 saniye. Bir nefes ≈ 3 saniye."),
 ],
 komutlar=[("analogWrite(pin, 0…255)", "Sadece ~ pinlerde: ortalama gerilimi ayarlar (PWM)")],
 sorular=[("Neden <= 255, < 255 değil?", "255 de dahil olsun diye: tam parlaklığa ulaşmak için."),
   ("Sütun 1 ve 2'deki LED'ler neden hiç yanmıyor?", "Bu kodda o pinler için pinMode yok; giriş modundalar, akım akmaz."),
   ("delay(6)'yı delay(20) yaparsak?", "Nefes ~3,3 kat yavaşlar (~10 saniye).")],
 gorevler=[
  (9, "LED <b>iki kat hızlı</b> nefes alsın.", "Bir nefesin süresini hangi sayı belirliyor?", False),
  (9, "<code>SUTUN_3</code> yerine <code>13</code> yaz (sütun 1). LED ne yapıyor? Neden kısılmıyor?", "Kartta 13'ün yanında ~ işareti var mı?", True),
  (10, "Butonla parlaklık: basılıyken parlaklık artsın, bırakınca yavaşça azalsın.",
   "setup'a <code>pinMode(A4, INPUT_PULLUP);</code> ekle. Parlaklığı 0 ile 255 arasında tut: <code>if (parlaklik &gt; 255) parlaklik = 255;</code>", False)]),

# ---------------------------------------------------------------- T09
dict(no="T09", ad="delay mi, millis mi?", klasor="T09_delay_mi_millis_mi",
 ozet="Beklemeden beklemek: millis ile saate bakarak iki işi aynı anda yürütmek.",
 devre="T08 devresinin aynısı. Kabloya dokunma.",
 bloklar=[
  ("kod", """unsigned long sonDegisim = 0;
bool yanik = false;""",
   "<code>millis()</code> Arduino açılalı geçen milisaniye. Çok büyür; normal <code>int</code> 32 767'de taşar. "
   "<code>unsigned long</code> 4 milyara kadar sayar (~50 gün).<br><br>"
   "<code>bool</code> sadece iki değer tutar: <code>true</code> (doğru) ya da <code>false</code> (yanlış)."),
  ("kod", """if (millis() - sonDegisim >= 500) {
  sonDegisim = millis();
  yanik = !yanik;
  if (yanik) digitalWrite(SUTUN[0], LOW);
  else       digitalWrite(SUTUN[0], HIGH);
}""",
   "<b>Saate bakmak:</b> şimdiki zaman − son değişim = geçen süre. 500 ms geçtiyse LED'i değiştir ve saati not al.<br><br>"
   "<code>!yanik</code>: \"yanik'in tersi\". true → false, false → true.<br><br>"
   "500 ms geçmediyse hiçbir şey yapmadan geçer: <b>bekleme yok</b>."),
  ("tablo", "Saate bakmak adım adım", ["millis()", "sonDegisim", "Fark", "≥ 500 ?", "Ne olur?"],
   [["120", "0", "120", "hayır", "geç"], ["500", "0", "500", "evet", "LED yanar, sonDegisim = 500"],
    ["730", "500", "230", "hayır", "geç"], ["1000", "500", "500", "evet", "LED söner, sonDegisim = 1000"]],
   "Bu arada loop saniyede binlerce kez döner ve butonu her turda okur."),
 ],
 komutlar=[("millis()", "Açılıştan beri geçen ms"), ("unsigned long", "Çok büyük pozitif sayı kutusu"),
   ("bool / true / false", "Evet-hayır kutusu"), ("!", "Değil: true ↔ false")],
 sorular=[("loop'ta delay var mı? Bir tur ne kadar sürüyor?", "Yok. Bir tur birkaç mikrosaniye; saniyede binlerce tur."),
   ("sonDegisim = millis(); satırını silersek?", "500 ms'den sonra fark hep ≥ 500 olur; LED her turda değişir, çok hızlı titrer, yarı parlak görünür."),
   ("delay kullanmak her zaman kötü mü?", "Hayır. Tek bir iş varsa delay daha basit. Aynı anda iki iş gerekiyorsa millis.")],
 gorevler=[
  (9, "DENEY: loop'un en başına <code>delay(1000);</code> ekle. Butona bas. Sağ LED neden geç tepki veriyor? (Deneyden sonra sil.)", "", True),
  (9, "Sol LED <b>saniyede bir</b> yanıp sönsün.", "Kodda 500 nerede? \"Saniyede bir\" ne demek, sınıfça karar verin.", False),
  (10, "<b>Orta LED</b> de 300 ms'de bir, kendi ritmiyle yanıp sönsün.",
   "İkinci bir <code>sonDegisim2</code> ve ikinci bir <code>yanik2</code> değişkeni. Sol LED'in if bloğunu kopyala ve değiştir.", False)]),

# ---------------------------------------------------------------- T10
dict(no="T10", ad="İkinci satır", klasor="T10_ikinci_satir",
 ozet="Kendi fonksiyonunu yazmak, hayalet LED ve göz yanılması.",
 devre="T09 devresi + satır 2 kablosu (j7 → D12).",
 bloklar=[
  ("kod", """void hepsiniSondur() {
  for (int s = 0; s < 2; s++) digitalWrite(SATIR[s], LOW);
  for (int k = 0; k < 3; k++) digitalWrite(SUTUN[k], HIGH);
}

void ledYak(int s, int k) {
  hepsiniSondur();
  digitalWrite(SATIR[s], HIGH);
  digitalWrite(SUTUN[k], LOW);
}""",
   "<b>Fonksiyon</b>: birkaç satıra bir isim vermek. Sonra o ismi yazmak, o satırları çalıştırır.<br><br>"
   "<code>void</code>: fonksiyon geriye bir sonuç döndürmez, sadece iş yapar.<br><br>"
   "<code>(int s, int k)</code>: <b>parametreler</b>. <code>ledYak(1, 2)</code> çağrılınca s = 1, k = 2 olur.<br><br>"
   "ledYak önce <b>her şeyi söndürür</b>. Neden? Aşağıdaki tabloya bak."),
  ("tablo", "Hayalet LED: neden aynı anda tek yol?", ["Açık satırlar", "Açık sütunlar", "Yanan LED"],
   [["satır 1", "sütun 1", "1 (istenen)"], ["satır 1, satır 2", "sütun 1, sütun 3", "4: istenen 2 + hayalet 2"]],
   "Açık her satır, açık her sütunla bir yol oluşturur: 2 × 2 = 4 kesişim. Çözüm: her an tek LED yak, çok hızlı değiştir."),
  ("kod", """ledYak(0, 0);      // sol üst
delay(bekleme);
ledYak(1, 2);      // sağ alt
delay(bekleme);""",
   "İki LED sırayla yanar. <code>bekleme</code> küçüldükçe göz ikisini <b>birlikte yanıyor</b> sanır: göz yanılması. Ekranlar, sinema, matris: hepsi bu hileyle çalışır."),
 ],
 komutlar=[("void ad() { }", "Parametresiz fonksiyon tanımı"), ("void ad(int a, int b) { }", "Parametreli fonksiyon tanımı"),
   ("ad(1, 2);", "Fonksiyonu çağırmak")],
 sorular=[("ledYak'ın içinden hepsiniSondur() satırını silersek?", "Önceki LED'in yolu açık kalır; iki çağrıdan sonra 2 satır + 2 sütun açık: hayalet LED'ler yanar."),
   ("hepsiniSondur'un içindeki for neden süslü parantezsiz?", "for'un içinde tek satır varsa süslü parantez yazmak zorunlu değil."),
   ("ledYak(2, 0) yazarsak?", "SATIR dizisinde 2 kutu var: [0] ve [1]. [2] dizinin dışı; Arduino bellekteki rastgele bir sayıyı pin sanar.")],
 gorevler=[
  (9, "<code>bekleme</code>'yi sırayla 500, 100, 20, 5 yap. Titreme hangi değerde kayboldu?", "", True),
  (9, "<code>HAYALET_DENEYI = true</code> yap. Hangi LED'ler yandı? Neden 4 tane?", "Açık satırları ve açık sütunları kâğıda çiz, kesişimleri say.", True),
  (10, "6 LED ile <b>\"T\" harfi</b> çiz: üst satırın üçü + alt satırın ortası. Hayalet olmasın!",
   "ledYak ile dört LED'i tek tek yak, her birinden sonra <code>delay(2);</code>", False)]),

# ---------------------------------------------------------------- T11
dict(no="T11", ad="Tam matris", klasor="T11_tam_matris",
 ozet="16 kablo, 64 LED: iki boyut ve iç içe for.",
 devre="T10 devresi + kalan 6 satır + kalan 5 sütun hattı. Bitince Stacker devresinin aynısı.",
 bloklar=[
  ("kod", """const int SATIR[8] = {A3, 12, 9, A0, 2, 8, 3, 6};
const int SUTUN[8] = {13, 4, 5, A2, 7, A1, 11, 10};""",
   "Pin sırası neden karışık? Matrisin bacakları karışık sırada; kablolar kesişmesin diye breadboard'da en kısa yolu seçtik.<br><br>"
   "Dizi bu karmaşayı <b>saklar</b>: kodun geri kalanı sadece \"satır 0 … 7\" der, hangi pin olduğunu dizi bilir."),
  ("kod", """for (int s = 0; s < 8; s++) {
  for (int k = 0; k < 8; k++) {
    ledYak(s, k);
    delay(bekleme);
  }
}""",
   "<b>İç içe for</b>: dış döngünün her turunda iç döngü baştan sona çalışır.<br><br>"
   "Dış (s) bir satırı seçer, iç (k) o satırın 8 sütununu gezer. Sonra dış bir sonraki satıra geçer: <b>kitap okur gibi</b>."),
  ("tablo", "İç içe for adım adım", ["Adım", "s", "k", "Yanan LED"],
   [["1", "0", "0", "satır 1, sütun 1"], ["2", "0", "1", "satır 1, sütun 2"], ["…", "0", "…", "…"], ["8", "0", "7", "satır 1, sütun 8"],
    ["9", "1", "0", "satır 2, sütun 1"], ["…", "…", "…", "…"], ["64", "7", "7", "satır 8, sütun 8"]],
   "Toplam 8 × 8 = 64 adım. 64 × 60 ms ≈ 3,8 saniyede bir tur."),
 ],
 komutlar=[("for (…) { for (…) { } }", "İç içe döngü: iki boyutu gezmek")],
 sorular=[("bekleme = 1 yaparsak?", "Bir tur 64 ms: göz yanılması, bütün ekran soluk yanıyor gibi görünür."),
   ("ledYak(s, k) yerine ledYak(k, s) yazarsak?", "Nokta sütun sütun gezer: görev 1'in başka bir çözümü."),
   ("Bu kodda aynı anda kaç LED yanıyor?", "Bir. Güvenlik kuralına uyuyor.")],
 gorevler=[
  (9, "Nokta ekranı <b>sütun sütun</b> gezsin (yukarıdan aşağı, sonra sağa).", "İki for satırının yerini değiştir.", False),
  (9, "Sadece <b>çerçeve</b>: nokta yalnızca kenardaki LED'lerde dursun.", "<code>if (s == 0 || s == 7 || k == 0 || k == 7)</code>  ( <code>||</code> = veya )", False),
  (10, "Nokta sadece <b>köşegende</b> gezsin: (0,0), (1,1) … (7,7). Tek bir for yeter mi? Neden?", "", True)]),

# ---------------------------------------------------------------- T12
dict(no="T12", ad="Kendi ekranını sür", klasor="T12_kendi_ekranin",
 ozet="Resmi veri olarak saklamak ve ekranı satır satır taramak.",
 devre="T11 devresinin aynısı. Kabloya dokunma.",
 bloklar=[
  ("kod", """const char* RESIM[8] = {
  "..####..",
  ".#....#.",
  "#.#..#.#",
  ...
};""",
   "Resim bir <b>yazı dizisi</b>: her yazı ekranın bir satırı. <code>#</code> = yanık, <code>.</code> = sönük.<br><br>"
   "<code>RESIM[s][k]</code>: s. satırın k. karakteri. <code>RESIM[2][0]</code> = '#'.<br><br>"
   "Resmi değiştirmek için koda değil, <b>veriye</b> dokunuyoruz."),
  ("kod", """void parcaYak(int s, int bas) {
  hepsiniSondur();
  digitalWrite(SATIR[s], HIGH);
  for (int k = bas; k < bas + 3 && k < 8; k++) {
    if (RESIM[s][k] == '#') digitalWrite(SUTUN[k], LOW);
  }
}""",
   "Bir satırın <b>3 sütunluk</b> parçasını yakar: güvenlik kuralı (T04)!<br><br>"
   "<code>&amp;&amp;</code> = ve. <code>k &lt; 8</code> son parçada (6, 7) dizinin dışına taşmayı önler.<br><br>"
   "Sadece <code>'#'</code> olan sütunlar LOW yapılır."),
  ("kod", """for (int s = 0; s < 8; s++) {
  for (int bas = 0; bas < 8; bas += 3) {
    parcaYak(s, bas);
    delayMicroseconds(300);
  }
}""",
   "Her satır 3 parça: bas = 0, 3, 6. <code>bas += 3</code> = bas'a 3 ekle.<br><br>"
   "8 satır × 3 parça = 24 adım × 0,3 ms ≈ 7 ms. Saniyede ~140 resim: göz sabit bir resim görür."),
  ("kutu", "2. bölüme köprü", "Burada elle yazdığın tarama kodunu 2. bölümdeki <code>matris.h</code> arka planda yapar. Orada <code>ledYak(x, y)</code> yazıp geçeceksin; perdenin arkasında ne olduğunu artık biliyorsun."),
 ],
 komutlar=[("const char* AD[8] = { \"…\" };", "Yazı dizisi"), ("AD[s][k]", "s. yazının k. karakteri"),
   ("&&  /  ||", "ve / veya"), ("delayMicroseconds(us)", "Mikrosaniye bekler (1 ms = 1000 us)")],
 sorular=[("Neden bütün satır bir anda değil de 3'erli parça?", "8 LED × 13 mA = 104 mA; pin sınırı 40 mA."),
   ("k < 8 koşulunu silersek?", "bas = 6 parçasında k = 8 olur; SUTUN[8] dizinin dışı."),
   ("Resmi baş aşağı çevirmek için en kolay yol?", "RESIM dizisindeki satırların sırasını ters yazmak.")],
 gorevler=[
  (9, "<code>RESIM</code>'i değiştir: kendi resmini çiz (kalp, ok, harf…).", "Önce aşağıdaki kareli alana çiz. Her satır tam 8 karakter!", False),
  (9, "<code>delayMicroseconds(300)</code> değerini 5000 yap. Ne görüyorsun? Neden?", "", True),
  (10, "İkinci bir resim ekle (<code>RESIM2</code>). Butona basılıyken o görünsün.",
   "ciz fonksiyonuna hangi resmi çizeceğini parametre olarak ver: <code>void ciz(const char* resim[])</code>. setup'a <code>pinMode(A4, INPUT_PULLUP);</code>", False)],
 kareli=True),
]
