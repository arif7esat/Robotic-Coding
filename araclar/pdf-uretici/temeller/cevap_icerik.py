# -*- coding: utf-8 -*-
# Görev çözümlerinin mantığı ve devreye etkisi.
# "sonra" kodunda » ile başlayan satırlar değişen satırdır (sarı gösterilir).
# kareler: [(etiket, ["satır", ...])]  '#' yanık, '.' sönük

def T(baslik, basliklar, satirlar, not_=""):
    return (baslik, basliklar, satirlar, not_)

BOS8 = ["........"] * 8

def nokta8(s, k):
    return ["".join("#" if (i == s and j == k) else "." for j in range(8)) for i in range(8)]

CEVAPLAR = {
# =================================================================== T01
"T01": [
 dict(baslik="Daha hızlı",
  once="""digitalWrite(A3, HIGH);
delay(500);
digitalWrite(A3, LOW);
delay(500);""",
  sonra="""digitalWrite(A3, HIGH);
»delay(150);
digitalWrite(A3, LOW);
»delay(150);""",
  mantik="Hızı <b>bekleme süreleri</b> belirler. LED'in yanık kaldığı süre ilk <code>delay</code>, sönük kaldığı süre ikinci <code>delay</code>. "
         "Hız aynı oranda artsın diye <b>ikisini de</b> küçültüyoruz. Bir tur 1000 ms'den 300 ms'ye iniyor: saniyede ~1 yerine ~3 kez yanıp sönüyor.",
  devre_metin="Kablo, direnç, akım <b>hiç değişmedi</b>. LED yanarken yine ~13 mA geçiyor. Değişen tek şey A3 pininin <b>ne kadar sık</b> HIGH / LOW olduğu.",
  kareler=[("0–150 ms", ["#"]), ("150–300 ms", ["."]), ("300–450 ms", ["#"])],
  tablo=T("A3 pininin zaman çizelgesi", ["Zaman", "A3", "13", "LED", "Akım"],
          [["0 – 150 ms", "HIGH (5 V)", "LOW (0 V)", "yanık", "~13 mA"], ["150 – 300 ms", "LOW (0 V)", "LOW (0 V)", "sönük", "0"]]),
  dikkat="Sadece bir delay'i değiştiren öğrencide LED hızlanmaz, <b>dengesiz</b> yanar (örneğin kısa yanık, uzun sönük). Bu aslında görev 2'nin cevabıdır; karşılaştırmak için güzel bir an."),
 dict(baslik="Kısa yan, uzun sön",
  once="""digitalWrite(A3, HIGH);
delay(500);
digitalWrite(A3, LOW);
delay(500);""",
  sonra="""digitalWrite(A3, HIGH);
»delay(100);
digitalWrite(A3, LOW);
»delay(900);""",
  mantik="İki delay <b>birbirinden bağımsız</b>: biri yanık süreyi, öbürü sönük süreyi belirler. Bir tur yine 1000 ms (100 + 900), yani hız aynı; değişen <b>oran</b>.",
  devre_metin="LED zamanın sadece <b>%10</b>'unda yanık. Göz bunu kısa bir \"parlama\" olarak görür. "
              "Bu fikri unutma: T08'de (PWM) aynı oranı saniyede 1000 kez tekrarlayınca LED yanıp sönmek yerine <b>kısık</b> yanıyormuş gibi görünecek.",
  kareler=[("0–100 ms", ["#"]), ("100–1000 ms", ["."]), ("1000–1100 ms", ["#"])],
  tablo=T("Bir turda zaman nasıl paylaşılıyor?", ["", "Süre", "Oran"],
          [["Yanık (A3 HIGH)", "100 ms", "%10"], ["Sönük (A3 LOW)", "900 ms", "%90"], ["Bir tur", "1000 ms", "%100"]]),
  dikkat="delay milisaniye ile çalışır: <code>delay(100)</code> = 0,1 saniye. \"100 saniye\" sanan öğrenci LED'i çok uzun bekler."),
 dict(baslik="Bu sefer sütun pinini değiştir",
  once="""void setup() {
  pinMode(A3, OUTPUT);
  pinMode(13, OUTPUT);
  digitalWrite(13, LOW);
}
void loop() {
  digitalWrite(A3, HIGH);
  delay(500);
  digitalWrite(A3, LOW);
  delay(500);
}""",
  sonra="""void setup() {
  pinMode(A3, OUTPUT);
  pinMode(13, OUTPUT);
»  digitalWrite(A3, HIGH);
}
void loop() {
»  digitalWrite(13, LOW);
  delay(500);
»  digitalWrite(13, HIGH);
  delay(500);
}""",
  mantik="Rolleri değiştirdik: artık <b>A3 sabit</b> (setup'ta bir kez HIGH), <b>13 değişiyor</b> (loop'ta). "
         "Kod neredeyse aynı ama LED, 13 <b>LOW</b> iken yanıyor: T01'deki A3'ün tersi. Çünkü 13, LED'in <b>katodu</b> (eksi ucu).",
  devre_metin="LED'in yanması için iki ucu arasında gerilim farkı gerekir: anot (A3) yüksek, katot (13) alçak. "
              "Karttaki küçük <b>L</b> LED'i de pin 13'e bağlı ama ters yönde (13 → L LED → GND). Bu yüzden ikisi <b>sırayla</b> yanar.",
  tablo=T("İki LED, tek pin", ["13 pini", "Matristeki LED (A3 → LED → 13)", "Karttaki L LED'i (13 → L → GND)"],
          [["LOW (0 V)", "5 V − 0 V = 5 V fark → <b>yanık</b>", "0 V − 0 V = fark yok → sönük"],
           ["HIGH (5 V)", "5 V − 5 V = fark yok → sönük", "5 V − 0 V = 5 V fark → <b>yanık</b>"]],
          "Aynı pin aynı anda hem HIGH hem LOW olamaz; bu yüzden iki LED asla birlikte yanmaz."),
  dikkat="A3'ü HIGH yapan satırı setup'a taşımayı unutan öğrencide A3 hiç HIGH olmaz: LED hiç yanmaz. Önce \"anot şu an kaç volt?\" diye sorun."),
],
# =================================================================== T02
"T02": [
 dict(baslik="Tek satır değiştir",
  once="""int bekleme = 500;""",
  sonra="""»int bekleme = 150;""",
  mantik="Bekleme süresi artık <b>tek bir kutuda</b> (<code>bekleme</code> değişkeni). İki delay de bu kutuya bakıyor; kutunun içini değiştirince ikisi birden değişir. "
         "T01'de aynı iş için <b>iki</b> satır değiştirmek gerekiyordu. Değişkenin faydası tam olarak bu: bir bilgiyi <b>tek yerde</b> tutmak.",
  devre_metin="T01 görev 1'in aynısı: LED 150 ms yanık, 150 ms sönük. Devrede hiçbir fark yok; aynı davranışı daha düzenli bir kodla elde ettik.",
  kareler=[("0–150 ms", ["#"]), ("150–300 ms", ["."])],
  tablo=T("Değiştirmen gereken satır sayısı", ["Kod", "Hızı değiştirmek için"], [["T01 (sayılar kodun içinde)", "2 satır"], ["T02 (değişken)", "<b>1 satır</b>"]],
          "LED sayısı ve delay sayısı arttıkça bu fark büyür."),
  dikkat="<code>int bekleme = 150;</code> satırını loop'un içine kopyalayan öğrenci yeni bir kutu yaratmış olur. Değiştirmek için sadece en üstteki satır yeterli."),
 dict(baslik="İki ayrı süre",
  once="""int bekleme = 500;
...
digitalWrite(SATIR_1, HIGH);
delay(bekleme);
digitalWrite(SATIR_1, LOW);
delay(bekleme);""",
  sonra="""»int yanikSure = 100;
»int sonukSure = 900;
...
digitalWrite(SATIR_1, HIGH);
»delay(yanikSure);
digitalWrite(SATIR_1, LOW);
»delay(sonukSure);""",
  mantik="İki farklı bilgi var (yanık süre, sönük süre), o hâlde <b>iki kutu</b>. Her kutuya ne iş yaptığını anlatan bir isim verdik. "
         "Kodu okuyan biri <code>delay(sonukSure)</code> satırına bakınca LED'in burada sönük beklediğini hemen anlar; <code>delay(900)</code> bunu söylemez.",
  devre_metin="T01 görev 2'nin aynısı: zamanın %10'u yanık, %90'ı sönük.",
  kareler=[("0–100 ms", ["#"]), ("100–1000 ms", ["."])],
  tablo=T("Kutular ve içleri", ["Değişken", "İçi", "Ne zaman kullanılıyor?"],
          [["yanikSure", "100", "A3 HIGH'tan sonra"], ["sonukSure", "900", "A3 LOW'dan sonra"]]),
  dikkat="Türkçe karakter kullanılamaz: <code>sönükSüre</code> yazan öğrenci hata alır. <code>sonukSure</code> doğru."),
 dict(baslik="Hızlanan LED neden takılıyor?",
  once="""void loop() {
  digitalWrite(SATIR_1, HIGH);
  delay(bekleme);
  digitalWrite(SATIR_1, LOW);
  delay(bekleme);
}""",
  sonra="""void loop() {
»  Serial.println(bekleme);
  digitalWrite(SATIR_1, HIGH);
  delay(bekleme);
  digitalWrite(SATIR_1, LOW);
  delay(bekleme);
»  bekleme = bekleme - 50;
}""",
  mantik="<code>bekleme = bekleme - 50;</code> şöyle okunur: \"kutunun içindekini al, 50 çıkar, sonucu <b>aynı kutuya</b> geri koy\". "
         "Her turda kutu 50 küçülür: 500, 450, … 50, 0, <b>−50</b>. delay negatif sayı bilmez; −50'yi dev bir pozitif sayı olarak okur: "
         "4 294 967 246 ms, yani yaklaşık <b>50 gün</b>. <code>Serial.println</code> ile kutunun içini Seri Monitör'de (9600) izliyoruz.",
  devre_metin="LED her turda biraz daha hızlı yanıp söner. 11. turda (bekleme = 0) çok hızlı yanıp sönünce göz LED'i sönük görür. "
              "12. turda A3 HIGH olur ve 50 günlük delay başlar: LED <b>yanık kalır</b>, ~13 mA akmaya devam eder. Arduino bozulmadı, sadece bekliyor; reset butonu her şeyi başa alır.",
  tablo=T("Tur tur bekleme", ["Tur", "bekleme", "Bir tur süresi", "LED"],
          [["1", "500", "1000 ms", "yavaş yanıp söner"], ["5", "300", "600 ms", "hızlanıyor"], ["10", "50", "100 ms", "çok hızlı"],
           ["11", "0", "~0 ms", "sönük görünür"], ["12", "<b>−50</b>", "~50 gün", "<b>yanık kalır</b>"]],
          "Düzeltme: <code>if (bekleme &lt; 50) bekleme = 500;</code> ile kutu 50'nin altına inince başa dönsün."),
  dikkat="\"Arduino dondu\" sanılıyor. Seri Monitör'deki son satır <b>−50</b>: sorun Arduino'da değil, kutuya koyduğumuz sayıda."),
],
# =================================================================== T03
"T03": [
 dict(baslik="Birlikte yan, birlikte sön",
  once="""digitalWrite(SUTUN_1, LOW);
delay(bekleme);
digitalWrite(SUTUN_1, HIGH);
digitalWrite(SUTUN_2, LOW);
delay(bekleme);
digitalWrite(SUTUN_2, HIGH);""",
  sonra="""»digitalWrite(SUTUN_1, LOW);
»digitalWrite(SUTUN_2, LOW);
delay(bekleme);
»digitalWrite(SUTUN_1, HIGH);
»digitalWrite(SUTUN_2, HIGH);
delay(bekleme);""",
  mantik="İki komut <b>art arda</b>, araya delay koymadan yazılınca Arduino bunları mikrosaniyeler içinde yapar; göz için <b>aynı anda</b> olur. "
         "Yani \"birlikte\" demek, iki satırın arasına bekleme koymamak demek.",
  devre_metin="Satır hep HIGH. İki sütun birden LOW olunca <b>iki ayrı yol</b> açılır: A3 → sol LED → sütun 1 ve A3 → sağ LED → sütun 2. "
              "İki yolun akımı satır pininde <b>toplanır</b>.",
  kareler=[("ikisi yanık", ["##"]), ("ikisi sönük", [".."])],
  tablo=T("A3 pininden çıkan akım", ["Yanan LED", "Akım", "Durum"], [["0", "0", ""], ["1", "~13 mA", "güvenli"], ["2", "~26 mA", "güvenli (sınır 40 mA)"]]),
  dikkat="İki LED'in de söndüğünden sonra ikinci delay'i unutan öğrencide LED'ler hiç sönmüyormuş gibi görünür: söner sönmez yeniden yanarlar."),
 dict(baslik="Daha hızlı yer değiştir",
  once="""int bekleme = 400;""",
  sonra="""»int bekleme = 100;""",
  mantik="Sırayla yer değiştirme T03 kodunun <b>zaten</b> yaptığı şey. Hızı tek bir kutu belirlediği için (T02) tek satır değişiyor.",
  devre_metin="Her an sadece <b>bir</b> sütun LOW: A3'ten hep ~13 mA çıkıyor. Her 100 ms'de bir akım sol yoldan sağ yola geçiyor.",
  kareler=[("0–100 ms", ["#."]), ("100–200 ms", [".#"]), ("200–300 ms", ["#."])],
  tablo=T("Pinler", ["Zaman", "SATIR_1 (A3)", "SUTUN_1 (13)", "SUTUN_2 (4)", "Yanan"],
          [["0 – 100 ms", "HIGH", "LOW", "HIGH", "sol"], ["100 – 200 ms", "HIGH", "HIGH", "LOW", "sağ"]]),
  dikkat="delay'leri tek tek değiştiren öğrenci var mı? Değişken varken buna gerek yok; T02'nin dersini hatırlatın."),
 dict(baslik="Polis lambası",
  once="""digitalWrite(SUTUN_1, LOW);
delay(bekleme);
digitalWrite(SUTUN_1, HIGH);""",
  sonra="""»digitalWrite(SUTUN_1, LOW);  delay(bekleme);
»digitalWrite(SUTUN_1, HIGH); delay(bekleme);
»digitalWrite(SUTUN_1, LOW);  delay(bekleme);
»digitalWrite(SUTUN_1, HIGH); delay(bekleme);
»digitalWrite(SUTUN_2, LOW);  delay(bekleme);
»digitalWrite(SUTUN_2, HIGH); delay(bekleme);
»digitalWrite(SUTUN_2, LOW);  delay(bekleme);
»digitalWrite(SUTUN_2, HIGH); delay(bekleme);""",
  mantik="\"İki kez yanıp sön\" = yan, bekle, sön, bekle; <b>bir daha</b>. Döngüyü henüz bilmediğimiz için satırları tekrar yazıyoruz (bekleme = 80). "
         "16 satırlık bu tekrar, T05'te for döngüsünün neden gerekli olduğunu gösterecek.",
  devre_metin="Satır hep açık; sütunlar sırayla açılıp kapanıyor. Her an en fazla <b>bir</b> LED yanık.",
  kareler=[("sol", ["#."]), ("", [".."]), ("sol", ["#."]), ("", [".."]), ("sağ", [".#"]), ("", [".."]), ("sağ", [".#"]), ("", [".."])],
  dikkat="Sönük beklemeyi atlayan öğrencide (<code>LOW</code>, <code>HIGH</code>, <code>LOW</code> art arda) iki yanıp sönme göze <b>tek</b> uzun yanma gibi görünür."),
],
# =================================================================== T04
"T04": [
 dict(baslik="Sağdan sola",
  once="""// 1. LED  (SUTUN_1)
// 2. LED  (SUTUN_2)
// 3. LED  (SUTUN_3)""",
  sonra="""»// 3. LED  (SUTUN_3)
// 2. LED  (SUTUN_2)
»// 1. LED  (SUTUN_1)""",
  mantik="Arduino kodu <b>yukarıdan aşağı</b> sırayla çalıştırır. Üç bloğun sırasını değiştirmek, LED'lerin yanma sırasını değiştirir. "
         "Her blok aynı üç satır (LOW, delay, HIGH); sadece hangi blok önce geliyor, o değişti.",
  devre_metin="Kablolar aynı: SUTUN_3 hâlâ en sağdaki LED. Kod sadece pinlere <b>hangi sırayla</b> LOW verdiğini değiştirdi.",
  kareler=[("1", ["..#"]), ("2", [".#."]), ("3", ["#.."])],
  dikkat="Blokları taşırken bir bloğun <code>HIGH</code> satırını geride bırakan öğrencide LED sönmez; bir sonraki LED yanınca iki LED birden yanık kalır."),
 dict(baslik="Gidip gelme",
  once="""// 1. LED
// 2. LED
// 3. LED""",
  sonra="""// 1. LED
// 2. LED
// 3. LED
»// 2. LED  (tekrar)""",
  mantik="Dönüş yolunda sadece <b>ortadaki</b> LED'i ekliyoruz. Neden 1'i eklemiyoruz? loop bitince başa döner ve zaten 1. LED'le başlar. "
         "1'i sona da yazsaydık 1. LED iki kez üst üste yanar, ışık uçta takılmış gibi görünürdü.",
  devre_metin="Her adımda yine tek LED yanık; akım 13 mA.",
  kareler=[("1", ["#.."]), ("2", [".#."]), ("3", ["..#"]), ("4", [".#."]), ("loop başa", ["#.."])],
  dikkat="Uçta takılma: 1 – 2 – 3 – 2 – 1 yazan öğrenci ışığın solda iki kat uzun durduğunu görür. Sorun yazılan kodda değil, loop'un başa dönmesinde: sınıfla birlikte keşfedin."),
 dict(baslik="Üçü birden ve akım sınırı",
  once="""digitalWrite(SUTUN_1, LOW);
delay(bekleme);
digitalWrite(SUTUN_1, HIGH);
...""",
  sonra="""»digitalWrite(SUTUN_1, LOW);
»digitalWrite(SUTUN_2, LOW);
»digitalWrite(SUTUN_3, LOW);
delay(500);
»digitalWrite(SUTUN_1, HIGH);
»digitalWrite(SUTUN_2, HIGH);
»digitalWrite(SUTUN_3, HIGH);
delay(500);""",
  mantik="T03 görev 1'deki fikir: araya delay koymadan art arda yazılan komutlar göz için aynı anda olur. Bu sefer üç sütun.",
  devre_metin="Üç yol birden açık. Üç LED'in akımı aynı satır pininden (A3) çıkar ve <b>toplanır</b>. Satır pininde direnç yok, akımı sınırlayan her sütundaki 220 Ω direnç.",
  kareler=[("üçü yanık", ["###"]), ("üçü sönük", ["..."])],
  tablo=T("Kaç LED, kaç mA?", ["Yanan LED", "A3'ten çıkan akım", "Durum"],
          [["1", "~13 mA", "güvenli"], ["2", "~26 mA", "güvenli"], ["3", "~39 mA", "<b>sınırda</b> (pin sınırı 40 mA)"], ["4", "~52 mA", "<b>YASAK</b>: pin ısınır, zamanla bozulur"]],
          "Bu yüzden bütün derslerde kural: bir satırda aynı anda en fazla 3 LED. T12'de ekranı 3'erli parçalarla taramamızın sebebi bu."),
  dikkat="\"Dördüncü LED'i deneyelim\" diyen öğrenci olursa: bir kez kısa süre yanması hemen bozmaz ama pin kalıcı zarar görebilir. Hesapla göstermek yeterli."),
],
# =================================================================== T05
"T05": [
 dict(baslik="Geri say",
  once="""for (int i = 0; i < 3; i++) {""",
  sonra="""»for (int i = 2; i >= 0; i--) {""",
  mantik="for'un üç parçasının üçü de değişti: <b>başla</b> 2'den, <b>devam</b> i 0 veya daha büyükken, <b>adım</b> <code>i--</code> (1 azalt). "
         "Döngünün içi aynı kaldı; sadece i'nin gezdiği sıra ters döndü.",
  devre_metin="Diziye dokunmadık; SUTUN[0] hâlâ sol LED. i ters sırayla gezdiği için LED'ler sağdan sola yanıyor.",
  kareler=[("i = 2", ["..#"]), ("i = 1", [".#."]), ("i = 0", ["#.."])],
  tablo=T("for adım adım", ["Tur", "i", "i >= 0 ?", "SUTUN[i]", "Yanan"],
          [["1", "2", "evet", "5", "sağ"], ["2", "1", "evet", "4", "orta"], ["3", "0", "evet", "13", "sol"], ["–", "−1", "HAYIR", "–", "döngü biter"]]),
  dikkat="<code>i &gt; 0</code> yazan öğrencide i = 0 turu hiç çalışmaz: <b>sol LED hiç yanmaz</b>. Tablodaki son satırı birlikte doldurun."),
 dict(baslik="Diziyi değiştir, loop'a dokunma",
  once="""const int SUTUN[3] = {13, 4, 5};""",
  sonra="""»const int SUTUN[3] = {5, 13, 4};""",
  mantik="Sadece <b>veriyi</b> (diziyi) değiştirdik, <b>kod</b> (for) aynı. for hâlâ i = 0, 1, 2 sırasıyla geziyor; ama kutuların içinde artık başka pinler var. "
         "Ders: dizi \"hangi sırayla\" bilgisini, for ise \"ne yap\" bilgisini taşır.",
  devre_metin="Kablolar aynı: pin 5 hâlâ en sağdaki LED'e gidiyor. Hangi pinin hangi LED olduğunu <b>kablolar</b> belirler; dizi sadece sırayı belirler.",
  kareler=[("i = 0 → 5", ["..#"]), ("i = 1 → 13", ["#.."]), ("i = 2 → 4", [".#."])],
  tablo=T("Kutuların içi değişti", ["i", "SUTUN[i] (önce)", "Yanan (önce)", "SUTUN[i] (sonra)", "Yanan (sonra)"],
          [["0", "13", "sol", "5", "sağ"], ["1", "4", "orta", "13", "sol"], ["2", "5", "sağ", "4", "orta"]]),
  dikkat="setup'taki for da aynı diziyi kullandığı için pinMode'lar da otomatik doğru. Öğrenciye \"setup'a dokundun mu?\" diye sorun: hayır, gerek yok."),
 dict(baslik="İki for ile gidip gelme",
  once="""for (int i = 0; i < 3; i++) {
  ...
}""",
  sonra="""for (int i = 0; i < 3; i++) {   // ileri
  ...
}
»for (int i = 1; i > 0; i--) {   // geri
»  ...
»}""",
  mantik="İlk for ileri gider: 0, 1, 2. İkinci for geri döner ama <b>sadece ortadakini</b> yakar: i = 1'den başlar, i > 0 koşulu i = 0'a gelince durur. "
         "Uçları (2 ve 0) atlıyoruz; 2 az önce yandı, 0 da loop başa dönünce yanacak. T04 görev 2'nin döngüyle yazılmış hâli.",
  devre_metin="Her adımda tek LED, ~13 mA.",
  kareler=[("ileri i=0", ["#.."]), ("i=1", [".#."]), ("i=2", ["..#"]), ("geri i=1", [".#."]), ("loop başa", ["#.."])],
  dikkat="İkinci for'u <code>i = 2; i &gt;= 0</code> yazan öğrencide sağ ve sol LED'ler iki kat uzun yanar. Çalışıyor ama ışık uçlarda takılıyor; nedenini tartışın."),
],
# =================================================================== T06
"T06": [
 dict(baslik="Ters çalışsın",
  once="""if (digitalRead(BUTON) == LOW) {
  digitalWrite(SUTUN[0], LOW);
  digitalWrite(SUTUN[2], HIGH);
} else {
  digitalWrite(SUTUN[0], HIGH);
  digitalWrite(SUTUN[2], LOW);
}""",
  sonra="""if (digitalRead(BUTON) == LOW) {
»  digitalWrite(SUTUN[0], HIGH);
»  digitalWrite(SUTUN[2], LOW);
} else {
»  digitalWrite(SUTUN[0], LOW);
»  digitalWrite(SUTUN[2], HIGH);
}""",
  mantik="Koşul aynı kaldı (\"buton basılı mı?\"); değişen, koşul doğruyken ve yanlışken <b>ne yapılacağı</b>. "
         "Bir başka çözüm: koşulu <code>== HIGH</code> yapmak. İkisi de doğru.",
  devre_metin="Buton basılınca A4 pini doğrudan GND'ye bağlanır ve 0 V olur; Arduino bunu LOW okur. Bırakınca içerdeki pull-up direnci pini 5 V'a çeker: HIGH.",
  kareler=[("bırakık", ["#.."]), ("basılı", ["..#"])],
  tablo=T("Butondan LED'e", ["Buton", "A4'teki gerilim", "digitalRead", "Çalışan kısım", "Yanan"],
          [["bırakık", "5 V (pull-up)", "HIGH", "else", "sol"], ["basılı", "0 V (GND)", "LOW", "if", "sağ"]]),
  dikkat="\"Basılı = HIGH\" sanmak çok yaygın. INPUT_PULLUP ile basılı her zaman LOW. Tabloyu tahtaya çizin."),
 dict(baslik="Basılıyken koşan ışık",
  once="""if (digitalRead(BUTON) == LOW) {
  digitalWrite(SUTUN[0], LOW);
  ...
}""",
  sonra="""if (digitalRead(BUTON) == LOW) {
»  for (int i = 0; i < 3; i++) {
»    digitalWrite(SUTUN[i], LOW);
»    delay(200);
»    digitalWrite(SUTUN[i], HIGH);
»  }
}""",
  mantik="T05'in koşan ışığını <b>if'in içine</b> taşıdık: koşul doğruysa bir tur koş. else'e gerek yok, çünkü bırakıkken yapılacak bir şey yok; LED'ler zaten sönük. "
         "Buton <b>turun başında</b> okunur. Tur ortasında bırakırsan ışık o turu bitirir, sonra durur.",
  devre_metin="Buton basılı tutuldukça loop her turda A4'ü LOW okur ve koşan ışık tekrar başlar.",
  kareler=[("basılı", ["#.."]), ("", [".#."]), ("", ["..#"]), ("bırakık", ["..."])],
  dikkat="for'u if'in <b>dışına</b> koyan öğrencide ışık butondan bağımsız hep koşar. Süslü parantezlerin nerede açılıp kapandığını birlikte okuyun."),
 dict(baslik="Her basışta bir sonraki LED",
  once="""if (digitalRead(BUTON) == LOW) { ... }""",
  sonra="""»int onceki = HIGH;
»int sira = 0;
...
»int durum = digitalRead(BUTON);
»if (durum == LOW && onceki == HIGH) {
»  digitalWrite(SUTUN[sira], HIGH);
»  sira = sira + 1;
»  if (sira == 3) sira = 0;
»  digitalWrite(SUTUN[sira], LOW);
»}
»onceki = durum;
»delay(20);""",
  mantik="\"Basılı mı?\" değil, \"<b>az önce mi</b> basıldı?\" sorusu. Bunun için butonun <b>bir önceki</b> turdaki durumunu <code>onceki</code> kutusunda hatırlıyoruz. "
         "Şimdi LOW ve önceki HIGH ise basış yeni olmuştur. <code>&amp;&amp;</code> = ve: iki koşul birlikte doğru olmalı. "
         "<code>sira</code> hangi LED'in yanık olduğunu tutar; 3'e gelince 0'a döner.",
  devre_metin="Butonun metal yaprakları basınca birkaç milisaniye <b>titrer</b> (ark): A4 çok hızlı LOW-HIGH-LOW olur. "
              "<code>delay(20)</code> bu titreşimi atlatır; yoksa tek basış birkaç basış sayılabilir.",
  kareler=[("başta", ["#.."]), ("1. basış", [".#."]), ("2. basış", ["..#"]), ("3. basış", ["#.."])],
  tablo=T("Tur tur durum ve onceki", ["Buton", "durum", "onceki", "Yeni basış?", "sira"],
          [["bırakık", "HIGH", "HIGH", "hayır", "0"], ["<b>bastı</b>", "LOW", "HIGH", "<b>EVET</b>", "1"], ["basılı tutuyor", "LOW", "LOW", "hayır", "1"],
           ["bıraktı", "HIGH", "LOW", "hayır", "1"], ["<b>yine bastı</b>", "LOW", "HIGH", "<b>EVET</b>", "2"]]),
  dikkat="<code>onceki = durum;</code> satırını unutan öğrencide onceki hep HIGH kalır: basılı tuttukça ışık saniyede binlerce kez ilerler ve rastgele bir LED'de durur."),
],
# =================================================================== T07
"T07": [
 dict(baslik="Ters sırayla çal",
  once="""for (int i = 0; i < 3; i++) {""",
  sonra="""»for (int i = 2; i >= 0; i--) {""",
  mantik="T05 görev 1'in aynısı: for geri sayıyor. Aynı <code>i</code> iki dizide de kullanıldığı için LED ve nota <b>birlikte</b> ters döner; eşleşme bozulmaz.",
  devre_metin="Sağ LED + Sol notası ile başlar. tone() A5 pinini saniyede 392 kez açıp kapatır; buzzer'ın zarı bu hızda titrer.",
  kareler=[("Sol 392 Hz", ["..#"]), ("Mi 330 Hz", [".#."]), ("Do 262 Hz", ["#.."])],
  dikkat="Sadece NOTA dizisini ters yazan öğrencide notalar ters çalar ama LED'ler hâlâ soldan sağa yanar: LED ile nota eşleşmesi bozulur."),
 dict(baslik="Daha ince notalar",
  once="""const int NOTA[3] = {262, 330, 392};""",
  sonra="""»const int NOTA[3] = {440, 494, 523};""",
  mantik="Yine sadece <b>veri</b> değişti, kod aynı (T05 görev 2'deki fikir). Frekans büyüdükçe ses <b>incelir</b> (tizleşir).",
  devre_metin="A5 pini artık saniyede 440, 494, 523 kez açılıp kapanıyor. Zar daha hızlı titrediği için ses inceliyor. "
              "Üst Do (523), alttaki Do'nun (262) neredeyse tam 2 katı: <b>bir oktav</b> yukarısı, frekansın iki katıdır.",
  tablo=T("Frekans ne demek?", ["Nota", "Frekans", "Bir titreşim süresi"],
          [["Do", "262 Hz", "~3,8 ms"], ["La", "440 Hz", "~2,3 ms"], ["Si", "494 Hz", "~2,0 ms"], ["üst Do", "523 Hz", "~1,9 ms"]],
          "Bir titreşim süresi = 1000 ÷ frekans (ms). Frekans büyüdükçe pin daha sık HIGH-LOW olur."),
  dikkat="Ses hiç çıkmıyorsa: aktif buzzer takılmış olabilir. Pasif buzzer'ın altında yeşil devre kartı görünür."),
 dict(baslik="Basılı tuttukça incelen ses",
  once="""if (digitalRead(BUTON) == LOW) {
  for (...) { tone(...); ... }
}""",
  sonra="""»int frekans = 200;
...
if (digitalRead(BUTON) == LOW) {
»  tone(BUZZER, frekans);
»  frekans = frekans + 10;
»  if (frekans > 4000) frekans = 4000;
»} else {
»  noTone(BUZZER);
»  frekans = 200;
}
»delay(20);""",
  mantik="Frekans artık sabit bir sayı değil, <b>değişen bir kutu</b>. Basılıyken her turda 10 artar; bırakılınca 200'e döner. "
         "<code>delay(20)</code> turun süresini belirler: saniyede ~50 tur × 10 Hz = saniyede ~500 Hz incelme. 4000'de duruyor, daha yukarısı kulağı rahatsız eder.",
  devre_metin="tone() her turda A5'in açılıp kapanma hızını biraz artırıyor. Bırakınca noTone() A5'i susturuyor.",
  tablo=T("Basılı tuttukça", ["Süre", "Tur", "frekans"], [["0 s", "0", "200 Hz"], ["1 s", "~50", "~700 Hz"], ["2 s", "~100", "~1200 Hz"], ["~8 s", "~380", "4000 Hz (sınır)"]]),
  dikkat="<code>int frekans = 200;</code> satırını loop'un içine yazan öğrencide frekans her turda 200'e döner: ses hiç incelmez."),
],
# =================================================================== T08
"T08": [
 dict(baslik="İki kat hızlı nefes",
  once="""delay(6);   // iki for'da da""",
  sonra="""»delay(3);   // iki for'da da""",
  mantik="Bir nefes 256 adım yukarı + 256 adım aşağı. Her adım 6 ms'den 3 ms'ye inince nefes yarı sürede biter.",
  devre_metin="PWM'in kendisi (saniyede ~1000 aç-kapa) değişmedi; değişen, parlaklığın ne kadar <b>çabuk</b> güncellendiği.",
  tablo=T("Nefes süresi", ["delay", "Bir yön (256 adım)", "Bir nefes"], [["6 ms", "~1,5 s", "~3 s"], ["3 ms", "~0,77 s", "~1,5 s"]]),
  dikkat="Bir öğrenci <code>parlaklik++</code> yerine <code>parlaklik += 2</code> yazmış olabilir: bu da iki kat hızlandırır. İki çözüm de doğru."),
 dict(baslik="PWM olmayan pin",
  once="""const int SUTUN_3 = 5;   // ~5""",
  sonra="""»const int SUTUN_3 = 13;  // ~ yok!""",
  mantik="Kod aynı, sadece pin değişti. Ama 13 numaralı pinin yanında <b>~</b> işareti yok: bu pin PWM yapamaz. "
         "analogWrite böyle bir pinde digitalWrite gibi davranır: değer 128'den küçükse LOW, 128 ve üstüyse HIGH.",
  devre_metin="Artık sütun 1 kullanılıyor. LED kısılmadan <b>birden</b> yanar, birden söner (~1,5 s yanık, ~1,5 s sönük). "
              "Karttaki L LED'i de pin 13'e bağlı; o da matristeki LED'in tersi zamanlarda yanar.",
  kareler=[("parlaklık 0–127", ["..."]), ("parlaklık 128–255", ["#.."])],
  tablo=T("analogWrite(13, 255 − parlaklik)", ["parlaklik", "Gönderilen", "Pin 13", "Sütun 1 LED'i"],
          [["0 – 127", "255 – 128", "HIGH", "sönük"], ["128 – 255", "127 – 0", "LOW", "<b>tam yanık</b>"]],
          "PWM yapabilen pinler: 3, 5, 6, 9, 10, 11 (kartta ~ işaretli)."),
  dikkat="\"Kod bozuldu\" sanılır. Kod doğru; pin yanlış. Kartın üstündeki ~ işaretlerine birlikte bakın."),
 dict(baslik="Butonla parlaklık",
  once="""for (int parlaklik = 0; ...) { ... }""",
  sonra="""»int parlaklik = 0;
...
»if (digitalRead(BUTON) == LOW) {
»  parlaklik = parlaklik + 5;
»} else {
»  parlaklik = parlaklik - 1;
»}
»if (parlaklik > 255) parlaklik = 255;
»if (parlaklik < 0)   parlaklik = 0;
analogWrite(SUTUN_3, 255 - parlaklik);
»delay(10);""",
  mantik="for yerine her turda <b>küçük bir adım</b>: basılıysa +5, değilse −1. Böylece basınca hızlı parlar, bırakınca yavaş söner. "
         "İki if satırı parlaklığı 0 ile 255 arasında <b>tutar</b>; dışına çıkarsa analogWrite yanlış değer alır.",
  devre_metin="A4 butonu dinlerken pin 5'in PWM oranı her 10 ms'de güncelleniyor. setup'a <code>pinMode(BUTON, INPUT_PULLUP)</code> eklenmeli.",
  kareler=[("basılı", [".. #".replace(" ", "")]), ("bırakınca", ["..#"]), ("sonunda", ["..."])],
  tablo=T("Ne kadar sürer?", ["Durum", "Adım", "0 → 255 / 255 → 0"], [["basılı", "+5 / 10 ms", "~0,5 s"], ["bırakık", "−1 / 10 ms", "~2,5 s"]]),
  dikkat="Sınır satırlarını unutan öğrencide uzun basınca parlaklık 255'i geçer; 256 analogWrite için 0 gibi davranır ve LED birden <b>yanıp söner</b>."),
],
# =================================================================== T09
"T09": [
 dict(baslik="delay deneyi",
  once="""void loop() {
  if (millis() - sonDegisim >= 500) {...}
  if (digitalRead(BUTON) == LOW) ...
}""",
  sonra="""void loop() {
»  delay(1000);
  if (millis() - sonDegisim >= 500) {...}
  if (digitalRead(BUTON) == LOW) ...
}""",
  mantik="delay(1000) yüzünden loop artık saniyede yalnızca <b>bir kez</b> döner. Buton da turda bir kez okunur. "
         "Arduino uyurken butona basarsan, o an kimse A4'e bakmıyor; tepki 1 saniyeye kadar gecikir. Kısa bir basış hiç görülmeyebilir.",
  devre_metin="Butona bastığın an A4 gerçekten 0 V oluyor; devre doğru çalışıyor. Sorun <b>okuma zamanında</b>: digitalRead uyanınca çalışıyor.",
  tablo=T("Zaman çizelgesi", ["Zaman", "Arduino ne yapıyor?", "Buton", "Sağ LED"],
          [["0 – 1000 ms", "delay: uyuyor", "200 ms'de basıldı (A4 = 0 V)", "sönük"], ["1000 ms", "uyandı, A4'ü okudu: LOW", "basılı", "<b>şimdi</b> yandı"],
           ["", "", "", "gecikme: 800 ms"]]),
  dikkat="Deneyden sonra delay(1000) satırını silmeyi unutmayın; görev 2 ve 3 bu satırla yanlış çalışır."),
 dict(baslik="Saniyede bir",
  once="""if (millis() - sonDegisim >= 500) {""",
  sonra="""»if (millis() - sonDegisim >= 1000) {""",
  mantik="500, LED'in <b>kaç ms'de bir durum değiştirdiği</b>. 1000 yapınca 1 s yanık, 1 s sönük. "
         "Tartışma: 500'de de LED aslında \"saniyede bir\" yanıp sönüyordu (500 yanık + 500 sönük). \"Saniyede bir\" neyi kastediyoruz: tam bir yanıp sönmeyi mi, her değişimi mi?",
  devre_metin="Butonlu sağ LED hâlâ anında tepki veriyor; çünkü loop'ta hiç delay yok.",
  kareler=[("0–1 s", ["#.."]), ("1–2 s", ["..."]), ("2–3 s", ["#.."])],
  dikkat="Bir öğrenci delay(1000) ekleyerek çözmeye çalışırsa görev 1'deki sorun geri gelir: buton geç tepki verir."),
 dict(baslik="İkinci ritim",
  once="""unsigned long sonDegisim = 0;
bool yanik = false;""",
  sonra="""unsigned long sonDegisim = 0;
bool yanik = false;
»unsigned long sonDegisim2 = 0;
»bool yanik2 = false;
...
»if (millis() - sonDegisim2 >= 300) {
»  sonDegisim2 = millis();
»  yanik2 = !yanik2;
»  if (yanik2) digitalWrite(SUTUN[1], LOW);
»  else        digitalWrite(SUTUN[1], HIGH);
»}""",
  mantik="Her LED'in <b>kendi saati</b> (sonDegisim) ve <b>kendi durumu</b> (yanik) var. İki if bloğu birbirini beklemez: "
         "her turda ikisi de saate bakar, zamanı gelen kendi LED'ini değiştirir. delay ile bunu yapamazdık; biri beklerken öbürü de dururdu.",
  devre_metin="Satır hep açık; üç sütun birbirinden bağımsız açılıp kapanıyor. En fazla 3 LED yanık: ~39 mA, sınırın altında.",
  kareler=[("0 ms", ["..."]), ("300", [".#."]), ("500", ["##."]), ("600", ["#.."]), ("900", ["##."]), ("1000", [".#."])],
  tablo=T("Hangi an, hangi LED değişiyor?", ["Zaman", "Sol (500 ms)", "Orta (300 ms)"],
          [["300", "", "yanar"], ["500", "yanar", ""], ["600", "", "söner"], ["900", "", "yanar"], ["1000", "söner", ""], ["1200", "", "söner"]]),
  dikkat="Sol LED'in sonDegisim'ini ikinci blokta da kullanan öğrencide iki LED aynı saate bakar; ritimler birbirini bozar."),
],
# =================================================================== T10
"T10": [
 dict(baslik="Titreme nerede kayboluyor?",
  once="""int bekleme = 500;""",
  sonra="""»int bekleme = 5;    // 500, 100, 20, 5 dene""",
  mantik="Kod aynı; sadece iki LED arasında geçiş hızı değişiyor. Cevap kodu dört değeri 3'er saniye sırayla dener ve Seri Monitör'e (9600) yazar.",
  devre_metin="Her an yine tek LED yanık. Ama değişim çok hızlanınca göz iki LED'i <b>birlikte</b> yanıyor sanır: göz yanılması. "
              "Göz saniyede ~50 resimden hızlısını ayırt edemez.",
  kareler=[("500 ms", ["#..", "..."]), ("500 ms", ["...", "..#"]), ("5 ms: gözün gördüğü", ["#..", "..#"])],
  tablo=T("bekleme küçüldükçe", ["bekleme", "Bir tur (iki LED)", "Saniyede tur", "Göz ne görüyor?"],
          [["500", "1000 ms", "1", "sırayla yanıyor"], ["100", "200 ms", "5", "hızlı sırayla"], ["20", "40 ms", "25", "birlikte ama titrek"], ["5", "10 ms", "100", "<b>birlikte, sabit</b>"]]),
  dikkat="Bekleme küçüldükçe LED'ler biraz <b>sönükleşir</b>: her biri zamanın sadece yarısında yanık. Bu normal; T12'de tüm ekranda göreceğiz."),
 dict(baslik="Hayalet LED",
  once="""const bool HAYALET_DENEYI = false;""",
  sonra="""»const bool HAYALET_DENEYI = true;""",
  mantik="Bu sefer kod iki LED'i aynı anda yakmaya çalışıyor: iki satırı da HIGH, iki sütunu da LOW yapıyor.",
  devre_metin="Açık her satır, açık her sütunla <b>bir yol</b> oluşturur: 2 satır × 2 sütun = <b>4 kesişim</b> = 4 LED. "
              "İstediğimiz 2 LED'in yanında, istemediğimiz 2 \"hayalet\" LED de yanıyor. Matris \"hangi satır, hangi sütun\" bilgisini ayrı ayrı tutar; \"bu satır sadece bu sütunla\" diyemez.",
  kareler=[("istenen", ["#..", "..#"]), ("yanan", ["#.#", "#.#"])],
  tablo=T("Açık yollar", ["Açık satır", "Açık sütun", "Yanan LED"],
          [["satır 1 (A3)", "sütun 1 (13)", "sol üst (istenen)"], ["satır 1 (A3)", "sütun 3 (5)", "sağ üst (<b>hayalet</b>)"],
           ["satır 2 (12)", "sütun 1 (13)", "sol alt (<b>hayalet</b>)"], ["satır 2 (12)", "sütun 3 (5)", "sağ alt (istenen)"]],
          "Çözüm: aynı anda tek yol aç, çok hızlı değiştir (görev 1). Ekranlar böyle çalışır."),
  dikkat="Kâğıda 2 × 3 ızgara çizip açık satır ve sütunları boyatın; kesişimleri saymak bu konuyu en hızlı oturtan yöntem."),
 dict(baslik="\"T\" harfi",
  once="""ledYak(0, 0);
delay(bekleme);
ledYak(1, 2);
delay(bekleme);""",
  sonra="""»ledYak(0, 0); delay(2);   // üst sol
»ledYak(0, 1); delay(2);   // üst orta
»ledYak(0, 2); delay(2);   // üst sağ
»ledYak(1, 1); delay(2);   // alt orta""",
  mantik="Dört LED'i <b>tek tek</b> yakıyoruz. ledYak her seferinde önce hepsini söndürüp tek bir yol açtığı için hayalet oluşamaz. "
         "Bir tur 4 × 2 = 8 ms: saniyede ~125 tur; göz dördünü birlikte, \"T\" olarak görür.",
  devre_metin="Her an sadece bir satır ve bir sütun açık. Akım hep ~13 mA.",
  kareler=[("1", ["#..", "..."]), ("2", [".#.", "..."]), ("3", ["..#", "..."]), ("4", ["...", ".#."]), ("gözün gördüğü", ["###", ".#."])],
  dikkat="İki satırı aynı anda HIGH bırakan bir çözüm (ledYak kullanmadan) hayalet üretir: \"T\" yerine tüm alt satır yanar."),
],
# =================================================================== T11
"T11": [
 dict(baslik="Sütun sütun",
  once="""for (int s = 0; s < 8; s++) {
  for (int k = 0; k < 8; k++) {
    ledYak(s, k);""",
  sonra="""»for (int k = 0; k < 8; k++) {
»  for (int s = 0; s < 8; s++) {
    ledYak(s, k);""",
  mantik="İç içe for'da <b>içteki</b> döngü önce biter. İçteki artık s (satır) olduğu için nokta önce bir sütunu yukarıdan aşağı bitirir, sonra dıştaki k bir sağa geçer. "
         "<code>ledYak(s, k)</code> satırına dokunmadık: hangi LED'in yanacağını hâlâ s ve k belirliyor; sadece gezme sırası değişti.",
  devre_metin="Her an tek LED. Sırayla SATIR[0..7] değişirken SUTUN[k] aynı kalıyor.",
  kareler=[("1", nokta8(0, 0)), ("2", nokta8(1, 0)), ("…", nokta8(7, 0)), ("9", nokta8(0, 1))],
  tablo=T("İlk adımlar", ["Adım", "k (dış)", "s (iç)", "Yanan LED"],
          [["1", "0", "0", "satır 1, sütun 1"], ["2", "0", "1", "satır 2, sütun 1"], ["8", "0", "7", "satır 8, sütun 1"], ["9", "1", "0", "satır 1, sütun 2"]]),
  dikkat="Sadece <code>ledYak(k, s)</code> yazmak da sütun sütun gezdirir. Farklı çözümleri yan yana koyup \"ikisi neden aynı?\" diye sorun."),
 dict(baslik="Sadece çerçeve",
  once="""ledYak(s, k);
delay(bekleme);""",
  sonra="""»if (s == 0 || s == 7 || k == 0 || k == 7) {
  ledYak(s, k);
  delay(bekleme);
»}""",
  mantik="Döngüler yine 64 LED'i geziyor ama ledYak ve delay sadece <b>kenardakilerde</b> çalışıyor. <code>||</code> = veya: dört koşuldan biri doğruysa LED kenardadır. "
         "Ortadaki 36 LED'de if yanlış; beklemeden atlanıyor.",
  devre_metin="64 adımın sadece 28'inde bir LED yanıyor. Nokta önce üst satırı gezer, sonra her satırda sol ve sağ kenara zıplar, en son alt satırı gezer.",
  kareler=[("kenar LED'leri", ["########", "#......#", "#......#", "#......#", "#......#", "#......#", "#......#", "########"])],
  tablo=T("Sayılar", ["", "LED"], [["Toplam", "64"], ["Kenarda (if doğru)", "28"], ["Ortada (atlanan)", "36"]]),
  dikkat="<code>||</code> yerine <code>&amp;&amp;</code> yazan öğrencide koşul sadece <b>köşelerde</b> doğru olur (ör. s == 0 ve k == 0 aynı anda): yalnızca köşeler yanar."),
 dict(baslik="Köşegen",
  once="""for (int s = 0; s < 8; s++) {
  for (int k = 0; k < 8; k++) {
    ledYak(s, k);""",
  sonra="""»for (int i = 0; i < 8; i++) {
»  ledYak(i, i);""",
  mantik="Köşegende satır ve sütun <b>hep eşit</b>. İki ayrı sayıya gerek yok; tek bir i ikisini de taşır. İç içe for 64 adım atardı, köşegen için 8 adım yeter.",
  devre_metin="Her adımda dizilerin <b>aynı sıradaki</b> kutuları birlikte açılıyor. Pinler karışık sırada olsa da dizi bunu saklıyor.",
  kareler=[("köşegen", ["#.......", ".#......", "..#.....", "...#....", "....#...", ".....#..", "......#.", ".......#"])],
  tablo=T("Hangi pinler açılıyor?", ["i", "SATIR[i]", "SUTUN[i]"],
          [["0", "A3", "13"], ["1", "12", "4"], ["2", "9", "5"], ["3", "A0", "A2"], ["…", "…", "…"], ["7", "6", "10"]]),
  dikkat="Diğer köşegen (sağ üstten sol alta) için: <code>ledYak(i, 7 - i)</code>. Hızlı bitiren öğrenciye ek görev olarak verin."),
],
# =================================================================== T12
"T12": [
 dict(baslik="Kendi resmin",
  once="""const char* RESIM[8] = {
  "..####..",
  ".#....#.",
  ...""",
  sonra="""»const char* KALP[8] = {
»  "........",
»  ".##..##.",
»  "#..##..#",
»  "#......#",
»  ".#....#.",
»  "..#..#..",
»  "...##...",
»  "........"
»};""",
  mantik="Resim tamamen <b>veri</b>: ciz fonksiyonuna hiç dokunmadan, sadece yazıları değiştirerek yeni bir resim elde ediyoruz. "
         "Her satır tam 8 karakter olmalı; ciz, <code>RESIM[s][k]</code> ile her satırın 8 karakterine bakar.",
  devre_metin="Resim ne olursa olsun güvenlik bozulmaz: her satır 3'erli parçalarla yakılıyor, yani aynı anda en fazla 3 LED. "
              "Örneğin <code>#..##..#</code> satırında 4 LED var ama parçalar <code>#..</code> · <code>##.</code> · <code>.#</code> olarak sırayla yanıyor.",
  kareler=[("kalp", ["........", ".##..##.", "#..##..#", "#......#", ".#....#.", "..#..#..", "...##...", "........"])],
  dikkat="7 ya da 9 karakterli satır resmi kaydırır ya da bozar. Kareli kâğıtta çizip karakter karakter saydırın."),
 dict(baslik="Taramayı yavaşlat",
  once="""delayMicroseconds(300);""",
  sonra="""»delayMicroseconds(5000);""",
  mantik="Bir resim 8 satır × 3 parça = 24 adımda çizilir. Her adımın süresini 0,3 ms'den 5 ms'ye çıkardık.",
  devre_metin="Tarama yavaşlayınca göz yanılması bozulur: satırların ve parçaların <b>sırayla</b> yandığını görürsün. "
              "Ekran aslında hep böyle çalışıyordu; sadece çok hızlı olduğu için fark etmiyorduk.",
  kareler=[("satır 1, parça 1", ["..#.....", "........", "........", "........", "........", "........", "........", "........"]),
           ("satır 1, parça 2", ["...###..", "........", "........", "........", "........", "........", "........", "........"]),
           ("satır 2, parça 1", ["........", ".#......", "........", "........", "........", "........", "........", "........"]),
           ("hızlıyken gözün gördüğü", ["..####..", ".#....#.", "#.#..#.#", "#......#", "#.#..#.#", "#..##..#", ".#....#.", "..####.."])],
  tablo=T("Bir resmin süresi", ["Parça başına", "Bir resim (24 parça)", "Saniyede resim", "Göz ne görüyor?"],
          [["300 µs", "~7 ms", "~140", "sabit resim"], ["5000 µs", "120 ms", "~8", "<b>titreyen, satır satır</b>"]]),
  dikkat="Yavaş taramada resmin parlaklığı da düşer: her LED zamanın sadece 1/24'ünde yanık. Bu yüzden hızlıyken de matris tam parlak değildir."),
 dict(baslik="Butonla ikinci resim",
  once="""void parcaYak(int s, int bas) {
  ...RESIM[s][k]...
}
void ciz() { ... parcaYak(s, bas); ... }
void loop() { ciz(); }""",
  sonra="""»void parcaYak(const char* resim[], int s, int bas) {
»  ...resim[s][k]...
}
»void ciz(const char* resim[]) {
»  ... parcaYak(resim, s, bas); ...
}
void loop() {
»  if (digitalRead(BUTON) == LOW) ciz(RESIM2);
»  else                           ciz(RESIM);
}""",
  mantik="ciz artık <b>hangi resmi</b> çizeceğini parametre olarak alıyor (T10'daki ledYak(s, k) gibi). Aynı fonksiyon iki resim için de çalışıyor; "
         "loop sadece <b>seçim</b> yapıyor. setup'a <code>pinMode(BUTON, INPUT_PULLUP)</code> eklenmeli.",
  devre_metin="Her ciz turu ~7 ms; buton her turda okunuyor. Basınca bir sonraki turda (en geç ~7 ms sonra) üzgün yüz çiziliyor: göz için anında.",
  kareler=[("bırakık", ["..####..", ".#....#.", "#.#..#.#", "#......#", "#.#..#.#", "#..##..#", ".#....#.", "..####.."]),
           ("basılı", ["..####..", ".#....#.", "#.#..#.#", "#......#", "#..##..#", "#.#..#.#", ".#....#.", "..####.."])],
  dikkat="İki ayrı ciz fonksiyonu (ciz1, ciz2) yazan öğrencinin kodu da çalışır ama her şey iki kez yazılmıştır. Parametrenin neden daha iyi olduğunu bu karşılaştırmayla gösterin."),
],
}
