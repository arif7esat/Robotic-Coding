from gen import *

B = 'S01 · Işık Theremini · Devre, montaj ve kodun mantığı'

ADIMLAR = [
    (1, 'LDR (ışık sensörü)', [
        'İki bacağı <b>g8</b> ve <b>g10</b> deliklerine tak (arada bir delik boş).',
        'LDR\'nin artısı eksisi yok: hangi bacak nereye girerse girsin çalışır.'],
     'LDR\'nin iki bacağı <b>farklı sütunda</b> olmalı. Aynı sütuna girerse iki bacak içerideki aynı metal şeritle birleşir, LDR devreden çıkar.'),
    (2, '10 kΩ direnç', [
        'Bir bacağı <b>h10</b>\'a (LDR\'nin sağ bacağıyla aynı sütun), diğeri <b>h14</b>\'e.',
        'Renkleri kontrol et: kahverengi · siyah · turuncu (· altın).'],
     'Sütun 10 artık buluşma noktası: LDR, direnç ve birazdan A0 kablosu aynı şeride bağlanacak. Arduino ışığı tam bu noktadan ölçer.'),
    (3, 'Pasif buzzer', [
        '<b>+</b> yazan (uzun) bacak <b>g19</b>\'a, diğer bacak <b>g22</b>\'ye.',
        'Bacakları zorlama: iki bacak arası 3 delik.'],
     None),
    (4, 'Ölçen devrenin kabloları', [
        f'{T["5V"]} Arduino 5V → <b>j8</b>',
        f'{T["A0"]} Arduino A0 → <b>j10</b>',
        f'{T["GND"]} Arduino GND → <b>j14</b>'],
     '5V kablosu LDR\'ye akım verir, GND kablosu direncin arkasından akımı geri alır. A0 kablosu ise akım taşımaz, sadece <b>gerilimi ölçer</b>.'),
    (5, 'Buzzer\'ın kabloları', [
        f'{T["A5"]} Arduino A5 → <b>j19</b> (buzzer +)',
        f'{T["GND"]} Arduino\'nun öbür GND\'si → <b>j22</b> (buzzer −)'],
     'Arduino\'da yan yana iki GND var. Hangisini nereye taktığın fark etmez; ikisi de kartın içinde aynı yere bağlı.'),
]


def adim_html(n, ad, maddeler, neden):
    s = f'<div class="adim"><h3><span class="n">{n}</span>{ad}</h3><div class="fig">{breadboard(n)}</div><ul>'
    s += ''.join(f'<li>{m}</li>' for m in maddeler) + '</ul>'
    if neden:
        s += f'<div class="kutu neden"><b class="bas">Neden?</b>{neden}</div>'
    return s + '</div>'


K0 = kod('const int LDR_PIN = A0;\nconst int BUZZER  = A5;')
K4 = kod('Serial.println(isik);\ndelay(10);')
g = f'''
<div class="kapak">
  <div class="ust">4 · SENSÖRLER · DERS 1</div>
  <h1>S01 · Işık Theremini</h1>
  <p>Elini sensörün üstünde gezdir, buzzer'ın sesi değişsin. Dokunmadan çalınan bir müzik aleti.</p>
  <span class="rozet">3 parça</span><span class="rozet">5 kablo</span><span class="rozet">~10 dk kurulum</span>
</div>

<h2>Bugün ne yapıyoruz?</h2>
<p>Bugün Arduino ilk kez <b>dış dünyayı ölçecek</b>. Şimdiye kadar pinlere biz "yan" ya da "sön" dedik;
bugün Arduino bir sensöre soracak: <i>"Şu an ne kadar ışık var?"</i> Gelen cevabı da sese çevirecek.</p>
<div class="akis"><span>ışık</span><i>→</i><span>LDR</span><i>→</i><span>A0 bir sayı okur (0–1023)</span><i>→</i><span>kod sayıyı frekansa çevirir</span><i>→</i><span>buzzer öter</span></div>
<p>Devre küçük ve sade: <b>3 parça, 5 kablo</b>. Hepsi breadboard'un üst yarısında, sütun 8 ile 22 arasında.</p>

<div class="kutu hikaye"><b class="bas">Kelimenin hikâyesi · Theremin</b>
1920'de Rus mucit Lev Termen, iki anteni olan ve <b>hiç dokunmadan</b> çalınan bir çalgı yaptı:
el antene yaklaştıkça ses incelir. Çalgı mucidinin adıyla anıldı: <i>theremin</i>. Bizim theremin anten yerine
<b>ışıkla</b> çalışıyor: elin sensörün üstüne gölge düşürünce ses değişir.</div>

<h2><span class="no">1</span>Malzemeler</h2>
<table>
<tr><th>Parça</th><th>Adet</th><th>Görevi</th></tr>
<tr><td>Arduino UNO + USB kablosu</td><td>1</td><td>Kodu çalıştırır, ışığı ölçer, sesi üretir</td></tr>
<tr><td>Breadboard</td><td>1</td><td>Lehimsiz bağlantı tahtası</td></tr>
<tr><td>LDR (ışık sensörü, 5 mm)</td><td>1</td><td>Işığa göre direnci değişir</td></tr>
<tr><td>10 kΩ direnç</td><td>1</td><td>LDR ile birlikte ölçülebilir bir gerilim oluşturur</td></tr>
<tr><td>Pasif buzzer</td><td>1</td><td>Sesi çıkarır</td></tr>
<tr><td>Erkek–erkek jumper kablo</td><td>5</td><td>Arduino ile breadboard arası</td></tr>
</table>

<h2 class="yeni"><span class="no">2</span>Doğru parçayı seç</h2>
<p>Setteki parçalar birbirine çok benzer. Takmadan önce üç parçayı da masaya koy ve kontrol et.</p>
<div class="uc">
  <div class="kart">{parca_ldr()}<div class="ad">LDR</div>
    <div class="ac">Üstünde kırmızı-kahverengi zikzak çizgi olan küçük yuvarlak. Artısı eksisi yok.</div></div>
  <div class="kart">{parca_buzzer(True)}<div class="ad evet">PASİF buzzer ✓</div>
    <div class="ac">Bunu kullan. Notaları çalabilen buzzer bu.</div></div>
  <div class="kart">{parca_buzzer(False)}<div class="ad hayir">Aktif buzzer ✗</div>
    <div class="ac">Kendi içinde tek bir sesi var; ses değişmez. Genelde üstünde beyaz etiket olur.</div></div>
</div>

<h3>10 kΩ direnci bul</h3>
<table>
<tr><th style="width:32%">Direnç</th><th>Renkler</th><th style="width:16%"></th></tr>
<tr><td>{parca_direnc(['kah','sis','tur','alt'])}</td><td><b>10 kΩ</b> (4 çizgili): kahverengi · siyah · turuncu · altın</td><td class="evet">BU ✓</td></tr>
<tr><td>{parca_direnc(['kah','sis','sis','kir','kah'])}</td><td><b>10 kΩ</b> (5 çizgili): kahverengi · siyah · siyah · kırmızı · kahverengi</td><td class="evet">BU ✓</td></tr>
<tr><td>{parca_direnc(['kir','kir','kah','alt'])}</td><td>220 Ω: kırmızı · kırmızı · kahverengi · altın</td><td class="hayir">değil ✗</td></tr>
<tr><td>{parca_direnc(['kah','sis','kir','alt'])}</td><td>1 kΩ: kahverengi · siyah · kırmızı · altın</td><td class="hayir">değil ✗</td></tr>
</table>
<div class="kutu ogretmen"><b class="bas">Öğretmene · Buzzer'dan emin değilsen (10 saniye)</b>
Buzzer'ın uzun bacağını Arduino'nun 5V'una, kısa bacağını GND'ye değdir (USB takılıyken).
Kendiliğinden sürekli <b>"biiip"</b> diye öterse <b>aktif</b>tir, kullanma. Ses çıkmıyor ya da sadece <b>"tık"</b> diyorsa <b>pasif</b>tir, doğru buzzer.</div>

<h2 class="yeni"><span class="no">3</span>Arduino'da pinler nerede?</h2>
<p>Arduino'yu <b>USB girişi solda</b> kalacak şekilde önüne koy. Kullanacağımız 5 pinin hepsi kartın <b>alt kenarında</b>,
yan yana: önce POWER, sonra ANALOG IN sırası.</p>
<div class="fig">{arduino_pinleri()}</div>
<div class="kutu dikkat"><b class="bas">Dikkat</b>
<b>3.3V</b>'a değil <b>5V</b>'a tak: yan yana duruyorlar. Ve <b>5V ile GND kablosu asla aynı sütuna girmesin</b>:
bu kısa devredir, kart kendini kapatır. Böyle bir şey olursa hemen USB'yi çek.</div>

<h2><span class="no">4</span>Breadboard yerleşimi (bitmiş hâli)</h2>
<div class="fig">{breadboard()}</div>
<div class="alt">Kablonun üstündeki renkli etiket, kablonun Arduino'da hangi pine gittiğini söyler. Kalın yazılmış sütun numaraları kullandığımız sütunlar.</div>

<h3>Bağlantı tablosu</h3>
<table>
<tr><th>Parça / kablo</th><th>Breadboard</th><th>Arduino</th></tr>
<tr><td>LDR</td><td>g8 · g10</td><td>—</td></tr>
<tr><td>10 kΩ direnç</td><td>h10 · h14</td><td>—</td></tr>
<tr><td>Pasif buzzer</td><td>g19 (+) · g22 (−)</td><td>—</td></tr>
<tr><td>Kırmızı kablo</td><td>j8</td><td>{T["5V"]}</td></tr>
<tr><td>Turuncu kablo</td><td>j10</td><td>{T["A0"]}</td></tr>
<tr><td>Siyah kablo</td><td>j14</td><td>{T["GND"]}</td></tr>
<tr><td>Mavi kablo</td><td>j19</td><td>{T["A5"]}</td></tr>
<tr><td>Siyah kablo</td><td>j22</td><td>{T["GND"]} (öbür GND)</td></tr>
</table>
<p class="alt">Kablo rengin farklıysa sorun değil; renkler sadece takip kolaylığı için.</p>

<h2 class="yeni"><span class="no">5</span>Adım adım montaj</h2>
<p><b>USB kablosu takılı değilken</b> kur. Her resimde o adımda takılan parça sarı ışıkla parlıyor, önceki adımlar soluk.</p>
{''.join(adim_html(*a) for a in ADIMLAR)}

<h2 class="yeni"><span class="no">6</span>USB'yi takmadan önce kontrol et</h2>
<ul class="check">
<li>LDR'nin bacakları <b>g8 ve g10</b>'da, ikisi farklı sütunda.</li>
<li>Direnç <b>10 kΩ</b> (kahverengi · siyah · turuncu), bacakları <b>h10 ve h14</b>'te.</li>
<li>Buzzer <b>pasif</b>, + bacağı <b>g19</b>'da.</li>
<li>5V kablosu Arduino'nun <b>5V</b>'unda (3.3V'ta değil), breadboard'da <b>j8</b>'de.</li>
<li><b>5V ve GND kablosu aynı sütunda değil.</b></li>
<li>A0 kablosu <b>analog</b> sıradaki A0'da, breadboard'da <b>j10</b>'da.</li>
<li>Kablolar oturmuş: hafifçe çekince çıkmıyor.</li>
</ul>

<h3>İlk deneme: çalışıyor mu?</h3>
<table>
<tr><th>Ne yap</th><th>Ne olmalı</th></tr>
<tr><td>Kodu yükle, hiçbir şeye dokunma</td><td>Buzzer sürekli bir ses çıkarır (aydınlık sınıfta ince bir ses).</td></tr>
<tr><td>Elini LDR'nin <b>üstüne</b> yavaşça yaklaştır</td><td>Gölge arttıkça ses <b>kalınlaşır</b>.</td></tr>
<tr><td>LDR'yi parmağınla tamamen kapat</td><td>En kalın ses.</td></tr>
<tr><td>Telefon fenerini LDR'ye tut</td><td>En ince ses.</td></tr>
</table>

<h3>Çalışmıyorsa</h3>
<table>
<tr><th>Belirti</th><th>Muhtemel sebep</th><th>Çözüm</th></tr>
<tr><td>Hiç ses yok</td><td>A5 kablosu ya da buzzer'ın GND kablosu yanlış sütunda</td><td>j19 → A5, j22 → GND</td></tr>
<tr><td>Ses var ama elle hiç değişmiyor, cızırtılı</td><td>Aktif buzzer takılmış</td><td>Pasif buzzer'la değiştir (bölüm 2)</td></tr>
<tr><td>Hep en ince ses, elle değişmiyor</td><td>Direncin GND bağlantısı yok (j14 boş ya da direnç h14'te değil)</td><td>Siyah kablo j14 → GND</td></tr>
<tr><td>Hep en kalın ses</td><td>LDR'ye 5V gitmiyor (j8 boş ya da 5V yerine başka pin)</td><td>Kırmızı kablo j8 → 5V</td></tr>
<tr><td>Ses kendi kendine rastgele titriyor</td><td>A0 kablosu sütun 10'a değmiyor</td><td>Turuncu kablo j10 → A0</td></tr>
<tr><td>Ses çok az değişiyor</td><td>10 kΩ yerine 220 Ω ya da 1 kΩ takılmış</td><td>Renklere bak: kahverengi · siyah · turuncu</td></tr>
<tr><td>Arduino'nun ışığı söndü, bilgisayar kartı kaybetti</td><td>5V ile GND birleşmiş (kısa devre)</td><td>Hemen USB'yi çek, 5V ve GND kablolarını kontrol et</td></tr>
<tr><td>Bilgisayar kartı hiç görmüyor</td><td>Klon kartta CH340 sürücüsü yok</td><td>CH340 sürücüsünü kur</td></tr>
</table>

<h2 class="yeni"><span class="no">7</span>Devre şeması: ışık nasıl sayıya dönüşüyor?</h2>
<div class="fig">{sema()}</div>
<p>Arduino ışığı doğrudan ölçemez; ölçebildiği tek şey <b>gerilim</b> (volt). Işığı gerilime çeviren şey LDR ile
10 kΩ direncin <b>art arda</b> bağlanması. Buna <b>gerilim bölücü</b> denir.</p>
<p>5V iki direncin arasında <b>paylaşılır</b>. Hangi direnç büyükse 5V'un büyük payını o alır:</p>
<table>
<tr><th>Durum</th><th>LDR'nin direnci</th><th>A0'daki gerilim</th><th>analogRead (örnek)</th></tr>
<tr><td>Aydınlık (el yok)</td><td>küçük</td><td>5V'a yakın</td><td>~800</td></tr>
<tr><td>Elin gölgesi</td><td>büyüyor</td><td>düşüyor</td><td>~250</td></tr>
<tr><td>Tamamen kapalı</td><td>çok büyük</td><td>0V'a yakın</td><td>~50</td></tr>
</table>
<p class="alt">Sayılar örnek; senin sınıfının ışığına göre farklı çıkar. Gerçek değeri Seri Monitör'de görürüz.</p>

<div class="kutu neden"><b class="bas">Neden 10 kΩ?</b>
LDR'nin direnci sınıf ışığında birkaç kΩ ile birkaç on kΩ arasında değişir. 10 kΩ bu aralığın ortasında durduğu için
el yaklaşınca gerilim <b>en çok</b> o zaman değişir, ses de en çok o zaman değişir. 220 Ω takarsan 5V'un neredeyse hepsini LDR alır, A0 hep 0'a yakın kalır.</div>

<h3>Akımın yolu</h3>
<div class="akis"><span>5V</span><i>→</i><span>LDR</span><i>→</i><span>sütun 10 (A0 burayı ölçer)</span><i>→</i><span>10 kΩ</span><i>→</i><span>GND</span></div>
<p>Bu yoldan geçen akım en fazla 5 V ÷ 10 kΩ = <b>0,5 mA</b>: bir LED'in çektiğinin yirmide birinden de az. Parçalar ısınmaz, Arduino yorulmaz.</p>
<p>Buzzer'ın yolu ayrı: <b>A5 → buzzer → GND</b>. A5 saniyede yüzlerce kez açılıp kapanır, buzzer'ın içindeki ince zar da
aynı hızda titrer. Titreşim hızına <b>frekans</b> denir, birimi <b>Hz</b> (saniyedeki titreşim sayısı). Frekans arttıkça ses incelir.</p>

<div class="kutu hikaye"><b class="bas">Kelimenin hikâyesi · LDR</b>
<i>Light Dependent Resistor</i>: "ışığa bağımlı direnç". İçindeki zikzak şerit kadmiyum sülfür adlı bir maddeden yapılır.
Bu maddeye ışık düşünce içinde serbest kalan elektron sayısı artar, akım daha kolay geçer: direnç düşer. Karanlıkta tersi olur.</div>

<h2 class="yeni"><span class="no">8</span>Kodun mantığı</h2>
<p>Kodun tamamı 4 satırlık bir döngü: <b>oku → çevir → çal → tekrarla</b>.</p>
{kod(KOD_GOVDE)}

<h3>Satır satır</h3>
<div class="satir">{K0}<div>Pinlere isim veriyoruz. Kodun geri kalanında
"A0" yerine <code>LDR_PIN</code> yazınca ne yaptığımız okunur hâle gelir. <code>const</code>: bu sayı program boyunca değişmez.</div></div>

<div class="satir">{kod('int isik = analogRead(LDR_PIN);')}<div><b>analogRead</b> A0'daki gerilimi ölçer ve <b>0 ile 1023 arasında</b> bir sayıya çevirir:
0 V → 0, 5 V → 1023. Bu sayıyı <code>isik</code> adlı değişkene koyuyoruz.<br>
<code>digitalRead</code> sadece "var / yok" derdi; <code>analogRead</code> "ne kadar" der.</div></div>

<div class="satir">{kod('int ses = map(isik, 0, 1023, 100, 2000);')}<div><b>map</b> bir aralığı başka bir aralığa taşır.
"0–1023 arasındaki ışık sayısını 100–2000 arasındaki bir frekansa çevir." 0 → 100 Hz (çok kalın), 1023 → 2000 Hz (çok ince), arası orantılı.</div></div>

<div class="satir">{kod('tone(BUZZER, ses);')}<div><b>tone</b> A5'i saniyede <code>ses</code> kez açıp kapatır. 800 Hz → buzzer'ın zarı saniyede 800 kez titrer.
Sonraki turda yeni bir frekans gelirse ses anında değişir.</div></div>

<div class="satir">{K4}<div>Işık sayısını Seri Monitör'e yazar: öğretmen bilgisayarında açıp sınıfça izleyebiliriz.
<code>delay(10)</code>: 10 ms bekle, sonra <code>loop</code> baştan başlar. Saniyede yaklaşık 90–100 kez ölçüp sesi güncelliyoruz; kulak bunu kesintisiz bir kayma olarak duyar.</div></div>

<h3>Devrede ne oluyor?</h3>
<table>
<tr><th>Durum</th><th>isik</th><th>ses = map(...)</th><th>Duyulan</th></tr>
<tr><td>Aydınlık</td><td>800</td><td>100 + 800 × 1900 ÷ 1023 ≈ <b>1585 Hz</b></td><td>ince</td></tr>
<tr><td>El gölgesi</td><td>250</td><td>100 + 250 × 1900 ÷ 1023 ≈ <b>564 Hz</b></td><td>kalın</td></tr>
<tr><td>Kapalı</td><td>50</td><td>100 + 50 × 1900 ÷ 1023 ≈ <b>192 Hz</b></td><td>çok kalın</td></tr>
</table>

<div class="kutu ogretmen"><b class="bas">Öğretmene · Seri Monitör ile "vay" anı</b>
Kodu yükledikten sonra Arduino IDE'de <b>Araçlar → Seri Çizici</b>'yi (9600 baud) aç, projeksiyona yansıt. Bir öğrenci elini
LDR'nin üstünde gezdirirken sınıf hem sesi duyar hem de çizginin inip çıktığını görür. Bu sayılar Görev 2'deki <b>eşik</b> değeri için de lazım.</div>

<div class="kutu neden"><b class="bas">Neden pinMode yok?</b>
<code>analogRead</code> pini kendisi ölçüme hazırlar, <code>tone</code> da buzzer pinini kendisi çıkış yapar. Bu yüzden <code>setup</code>'ta
sadece Seri Monitör'ü başlatıyoruz.</div>
'''

if __name__ == '__main__':
    p = pdf('Adim1_Dokuman_S01', sayfa(B, g))
    print(p)
