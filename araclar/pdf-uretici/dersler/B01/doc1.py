from gen import *

B = 'B01 · 3 Buton, 3 LED · Devre, montaj ve kodun mantığı'
G = T['GND']

ADIMLAR = [
    (1, 'Ortak GND hattı', [
        f'{G} Arduino GND → breadboard\'un <b>üst − (mavi)</b> rayı, sütun <b>2</b>.',
        'Siyah kablo kullan; bu derste tek GND kablosu bu.'],
     'Üst mavi ray boydan boya <b>tek bir metal şerit</b>. 3 LED ve 3 butonun hepsi akımı bu şerit üzerinden Arduino\'ya geri verir.'),
    (2, '3 LED', [
        'Yeşil: uzun bacak (+) <b>g5</b>, kısa bacak (−) <b>g7</b>.',
        'Sarı: <b>g13</b> (+) · <b>g15</b> (−).  Kırmızı: <b>g21</b> (+) · <b>g23</b> (−).',
        'Uzun bacak her zaman <b>solda</b>.'],
     'LED tek yönlü çalışır: akım sadece uzun bacaktan girip kısa bacaktan çıkabilir. Ters takılan LED yanmaz ama bozulmaz; çevirip takman yeter.'),
    (3, '3 adet 220 Ω direnç', [
        'Her direncin bir bacağı LED\'in kısa bacağıyla aynı sütunda: <b>i7</b>, <b>i15</b>, <b>i23</b>.',
        'Öbür bacağı doğrudan <b>üst − rayına</b> (aynı sütunun hizasında).',
        'Renkler: kırmızı · kırmızı · kahverengi (· altın).'],
     'Direnç LED\'in akımını ~13 mA\'de tutar. Doğrudan − rayına girdiği için ek kablo gerekmez.'),
    (4, 'LED kabloları', [
        f'{T["8"]} → <b>j5</b> (Yeşil +)',
        f'{T["9"]} → <b>j13</b> (Sarı +)',
        f'{T["10"]} → <b>j21</b> (Kırmızı +)'],
     'Kablo, LED\'in uzun bacağıyla <b>aynı sütuna</b> girer. Sütundaki 5 delik (f–j) içeriden birbirine bağlıdır.'),
    (5, '3 buton', [
        'Butonları <b>orta oluğun üstüne</b> oturt: bacaklar g ve d satırlarına girer.',
        'Yeşil buton sütun <b>9–11</b>, sarı <b>17–19</b>, kırmızı <b>25–27</b>.',
        'Bastırırken bacakları eğme; düz oturunca "tık" diye yerine girer.'],
     'Oluğun iki yanı birbirinden ayrıdır. Buton oluğun üstüne binince üst ve alt yarıyı birleştirebilen bir köprü olur.'),
    (6, 'Butonların çapraz kabloları', [
        f'{G} Sol üst bacaklardan üst − rayına kısa siyah kablo: <b>j9</b>, <b>j17</b>, <b>j25</b>.',
        f'Sağ alt bacaklardan (çapraz!) Arduino\'ya: <b>a11</b> → {T["2"]}, <b>a19</b> → {T["3"]}, <b>a27</b> → {T["4"]}'],
     '4 bacaklı butonda bazı bacak çiftleri içeriden hep bağlıdır. <b>Çapraz</b> iki bacağı kullanırsan buton hangi yöne dönük olursa olsun çalışır.'),
]


def adim_html(n, ad, maddeler, neden):
    s = (f'<div class="adim"><h3><span class="n">{n}</span>{ad}</h3><div class="adimg"><div class="fig">{breadboard(n)}</div>'
         '<div><ul>' + ''.join(f'<li>{m}</li>' for m in maddeler) + '</ul>')
    if neden:
        s += f'<div class="kutu neden"><b class="bas">Neden?</b>{neden}</div>'
    return s + '</div></div></div>'


K0 = kod('pinMode(BTN_YESIL, INPUT_PULLUP);')
K1 = kod('bool yesilAcik = false;\nint  onceki    = HIGH;')
K2 = kod('if (onceki == HIGH && simdi == LOW) {\n  yesilAcik = !yesilAcik;\n}\nonceki = simdi;')
K3 = kod('digitalWrite(LED_YESIL, yesilAcik);')
K4 = kod('if (digitalRead(BTN_SARI) == HIGH) {\n  digitalWrite(LED_SARI, HIGH);\n}')
K5 = kod('if (digitalRead(BTN_KIRMIZI) == LOW) {\n  digitalWrite(LED_KIRMIZI, HIGH);\n}')
K6 = kod('delay(30);')

g = f'''
<div class="kapak">
  <div class="ust">5 · BUTON VE LED'LER · DERS 1</div>
  <h1>B01 · 3 Buton, 3 LED</h1>
  <p>Aynı devre, üç farklı davranış: lamba anahtarı, buzdolabı ışığı ve kapı zili.</p>
  <span class="rozet">3 LED + 3 buton</span><span class="rozet">3 direnç (220 Ω)</span><span class="rozet">10 kablo</span><span class="rozet">~10 dk kurulum</span>
</div>

<h2>Bugün ne yapıyoruz?</h2>
<p>Bugün Arduino ilk kez <b>bizi dinleyecek</b>. Şimdiye kadar hep o konuştu (LED yak, ses çıkar); bugün butonlara soracak:
<i>"Şu an basılı mı?"</i> Her buton kendi rengindeki LED'i <b>başka bir mantıkla</b> yönetecek:</p>
<table>
<tr><th>Buton</th><th>LED</th><th>Davranış</th><th>Hayattaki örneği</th></tr>
<tr><td>1 (pin 2)</td><td>Yeşil (pin 8)</td><td>1 kez bas: yanar. 1 kez daha bas: söner.</td><td>Lamba anahtarı</td></tr>
<tr><td>2 (pin 3)</td><td>Sarı (pin 9)</td><td>Normalde yanık; basılı tutunca söner.</td><td>Buzdolabı ışığı</td></tr>
<tr><td>3 (pin 4)</td><td>Kırmızı (pin 10)</td><td>Basılı tuttuğun sürece yanar.</td><td>Kapı zili</td></tr>
</table>
<div class="akis"><span>parmak</span><i>→</i><span>buton</span><i>→</i><span>pin 2, 3, 4 okunur (HIGH / LOW)</span><i>→</i><span>kod karar verir</span><i>→</i><span>LED 8, 9, 10</span></div>
<p>Devre düzenli: her LED'in hemen sağında kendi butonu durur. Butonlarda direnç yok, işi Arduino'nun içindeki <code>INPUT_PULLUP</code> görür.</p>

<div class="kutu hikaye"><b class="bas">Kelimenin hikâyesi · Dijital</b>
Latince <i>digitus</i>: parmak. Parmakla sayarken ara değer yoktur: 1, 2, 3… İki buçuk parmak olmaz.
<code>digitalRead</code> de böyledir: ya <b>HIGH</b> (5 V) ya <b>LOW</b> (0 V) verir, arası yok.</div>

<h2><span class="no">1</span>Malzemeler</h2>
<table>
<tr><th>Parça</th><th>Adet</th><th>Görevi</th></tr>
<tr><td>Arduino UNO + USB kablosu</td><td>1</td><td>Butonları okur, LED'leri yönetir</td></tr>
<tr><td>Breadboard</td><td>1</td><td>Lehimsiz bağlantı tahtası</td></tr>
<tr><td>5 mm LED (yeşil, sarı, kırmızı)</td><td>3</td><td>Üç ayrı çıkış</td></tr>
<tr><td>220 Ω direnç</td><td>3</td><td>Her LED'in akımını sınırlar</td></tr>
<tr><td>12×12 mm buton</td><td>3</td><td>Basılınca pini GND'ye bağlar</td></tr>
<tr><td>Erkek–erkek jumper kablo</td><td>10</td><td>1 ortak GND + 3 LED + 3 buton sinyali + 3 buton GND</td></tr>
</table>

<h2 class="yeni"><span class="no">2</span>Doğru parçayı seç</h2>
<p>Takmadan önce parçaları masaya koy ve kontrol et.</p>
<div class="uc">
  <div class="kart">{parca_led()}<div class="ad">LED</div>
    <div class="ac">Uzun bacak <b>+</b>, kısa bacak <b>−</b>. Yönü önemli: ters takılırsa yanmaz.</div></div>
  <div class="kart">{parca_buton()}<div class="ad">12×12 buton</div>
    <div class="ac">4 bacaklı. Kabloları <b>çapraz</b> iki bacağa (sarı çizgi) bağlayacağız.</div></div>
  <div class="kart">{parca_direnc(BANT_220, w=120)}<div class="ad">220 Ω direnç</div>
    <div class="ac">Artısı eksisi yok. Her LED'e bir tane.</div></div>
</div>

<h3>220 Ω direnci bul</h3>
<table>
<tr><th style="width:32%">Direnç</th><th>Renkler</th><th style="width:16%"></th></tr>
<tr><td>{parca_direnc(['kir','kir','kah','alt'])}</td><td><b>220 Ω</b> (4 çizgili): kırmızı · kırmızı · kahverengi · altın</td><td class="evet">BU ✓</td></tr>
<tr><td>{parca_direnc(['kir','kir','sis','sis','kah'])}</td><td><b>220 Ω</b> (5 çizgili): kırmızı · kırmızı · siyah · siyah · kahverengi</td><td class="evet">BU ✓</td></tr>
<tr><td>{parca_direnc(['kah','sis','kir','alt'])}</td><td>1 kΩ: kahverengi · siyah · kırmızı · altın (LED çok sönük yanar)</td><td class="hayir">değil ✗</td></tr>
<tr><td>{parca_direnc(['kah','sis','tur','alt'])}</td><td>10 kΩ: kahverengi · siyah · turuncu · altın (geçen haftaki direnç)</td><td class="hayir">değil ✗</td></tr>
</table>
<div class="kutu ogretmen"><b class="bas">Öğretmene · Ders başında 1 dakika</b>
220 Ω ile 1 kΩ en sık karıştırılan ikili. Öğrencilere "ilk iki çizgi <b>kırmızı · kırmızı</b>" kuralını söyletin.
LED'lerin bacakları kesilmişse uzun/kısa ayırt edilemez: LED'in gövdesinde <b>düz kesilmiş kenar</b> kısa bacak (−) tarafıdır.</div>

<h2 class="yeni"><span class="no">3</span>Arduino'da pinler nerede?</h2>
<p>Arduino'yu <b>USB girişi solda</b> kalacak şekilde önüne koy. Bu derste kullanacağımız 7 pinin hepsi kartın <b>üst kenarında</b>, DIGITAL sırasında.</p>
<div class="fig">{arduino_pinleri()}</div>
<div class="kutu dikkat"><b class="bas">Dikkat</b>
<b>0 ve 1</b> numaralı pinleri (RX / TX) kullanmıyoruz: kod yüklemeyle çakışırlar. Buton pinlerini (2, 3, 4) kodda asla
<code>OUTPUT</code> yapma: butona basınca pin doğrudan GND'ye değer, bu kısa devredir (bölüm 7).</div>

<h2><span class="no">4</span>Breadboard yerleşimi (bitmiş hâli)</h2>
<div class="fig">{breadboard()}</div>
<div class="alt">Kablonun ucundaki renkli etiket, kablonun Arduino'da hangi pine gittiğini söyler: üsttekiler LED'lere, alttakiler butonlara.
Kalın yazılmış sütun numaraları kullandığımız sütunlar.</div>

<h3>Bağlantı tablosu</h3>
<table>
<tr><th>Parça / kablo</th><th>Breadboard</th><th>Arduino</th></tr>
<tr><td>Siyah kablo (ortak GND)</td><td>üst − ray, sütun 2</td><td>{G}</td></tr>
<tr><td>Yeşil LED · 220 Ω</td><td>LED g5 (+) · g7 (−) · direnç i7 → üst −</td><td>—</td></tr>
<tr><td>Sarı LED · 220 Ω</td><td>LED g13 (+) · g15 (−) · direnç i15 → üst −</td><td>—</td></tr>
<tr><td>Kırmızı LED · 220 Ω</td><td>LED g21 (+) · g23 (−) · direnç i23 → üst −</td><td>—</td></tr>
<tr><td>Yeşil kablo</td><td>j5</td><td>{T["8"]}</td></tr>
<tr><td>Sarı kablo</td><td>j13</td><td>{T["9"]}</td></tr>
<tr><td>Kırmızı kablo</td><td>j21</td><td>{T["10"]}</td></tr>
<tr><td>Buton 1 (yeşil)</td><td>g9 · g11 · d9 · d11 · GND: j9 → üst −</td><td>a11 → {T["2"]}</td></tr>
<tr><td>Buton 2 (sarı)</td><td>g17 · g19 · d17 · d19 · GND: j17 → üst −</td><td>a19 → {T["3"]}</td></tr>
<tr><td>Buton 3 (kırmızı)</td><td>g25 · g27 · d25 · d27 · GND: j25 → üst −</td><td>a27 → {T["4"]}</td></tr>
</table>
<p class="alt">Kablo rengin farklıysa sorun değil; renkler sadece takip kolaylığı için. Toplam 10 kablo, 3 direnç.</p>

<h2 class="yeni"><span class="no">5</span>Adım adım montaj</h2>
<p><b>USB kablosu takılı değilken</b> kur. Her resimde o adımda takılan parça sarı ışıkla parlıyor, önceki adımlar soluk.</p>
{''.join(adim_html(*a) for a in ADIMLAR)}

<h2 class="yeni"><span class="no">6</span>USB'yi takmadan önce kontrol et</h2>
<ul class="check">
<li>Siyah kablo Arduino'nun <b>GND</b>'sinden breadboard'un <b>üst − (mavi)</b> rayına gidiyor.</li>
<li>3 LED'in de uzun bacağı (+) <b>solda</b>: g5, g13, g21.</li>
<li>3 direnç <b>220 Ω</b> (kırmızı · kırmızı · kahverengi), i7 / i15 / i23'ten üst − rayına.</li>
<li>LED kabloları: <b>j5 → 8</b>, <b>j13 → 9</b>, <b>j21 → 10</b>.</li>
<li>3 buton orta oluğun üstünde, bacakları g ve d satırlarında.</li>
<li>Butonlarda çapraz bacaklar: sol üst (j9, j17, j25) → üst −, sağ alt (a11, a19, a27) → 2, 3, 4.</li>
<li>Hiçbir kablo <b>+ (kırmızı) rayına</b> girmemiş; bu derste + rayını hiç kullanmıyoruz.</li>
<li>Kablolar oturmuş: hafifçe çekince çıkmıyor.</li>
</ul>

<h3>İlk deneme: çalışıyor mu?</h3>
<table>
<tr><th>Ne yap</th><th>Ne olmalı</th></tr>
<tr><td>Kodu yükle, hiçbir butona basma</td><td>Sadece <b>sarı</b> LED yanar (buzdolabı ışığı). Yeşil ve kırmızı sönük.</td></tr>
<tr><td>Buton 1'e bir kez bas, bırak</td><td><b>Yeşil</b> yanar ve yanık kalır. Bir kez daha basınca söner.</td></tr>
<tr><td>Buton 2'yi basılı tut, sonra bırak</td><td>Basılıyken <b>sarı</b> söner, bırakınca yine yanar.</td></tr>
<tr><td>Buton 3'ü basılı tut, sonra bırak</td><td>Basılıyken <b>kırmızı</b> yanar, bırakınca söner.</td></tr>
</table>

<h3>Çalışmıyorsa</h3>
<table>
<tr><th>Belirti</th><th>Muhtemel sebep</th><th>Çözüm</th></tr>
<tr><td>Hiçbir LED yanmıyor (sarı bile)</td><td>Ortak GND kablosu yok ya da + rayına takılmış</td><td>Arduino GND → üst − (mavi) ray</td></tr>
<tr><td>Tek bir LED hiç yanmıyor</td><td>LED ters ya da direnç LED'in kısa bacağıyla aynı sütunda değil</td><td>LED'i çevir; direnç i7 / i15 / i23'te olsun</td></tr>
<tr><td>Butona basınca hiçbir şey olmuyor</td><td>Kablolar butonun çapraz bacaklarında değil</td><td>Üstte sol bacak (j), altta sağ bacak (a)</td></tr>
<tr><td>LED basmadan kendi kendine yanıp sönüyor</td><td>Kodda <code>INPUT_PULLUP</code> yerine <code>INPUT</code> yazılmış</td><td><code>pinMode(..., INPUT_PULLUP);</code></td></tr>
<tr><td>Yanlış LED tepki veriyor</td><td>Kablolar karışmış</td><td>Bağlantı tablosuyla tek tek karşılaştır</td></tr>
<tr><td>LED çok sönük</td><td>220 Ω yerine 1 kΩ ya da 10 kΩ takılmış</td><td>Renklere bak: kırmızı · kırmızı · kahverengi</td></tr>
<tr><td>Bilgisayar kartı hiç görmüyor</td><td>Klon kartta CH340 sürücüsü yok</td><td>CH340 sürücüsünü kur</td></tr>
</table>

<h2 class="yeni"><span class="no">7</span>Devre şeması: buton nasıl okunuyor?</h2>
<div class="fig">{sema()}</div>
<p><b>LED kolu</b> geçen derslerden tanıdık: pin <code>HIGH</code> olunca akım LED'den ve dirençten geçip GND'ye döner.
Bir LED'in akımı yaklaşık (5 V − 2 V) ÷ 220 Ω ≈ <b>13 mA</b>. Üçü birden yansa bile toplam ~40 mA; Arduino için rahat bir yük.</p>
<p><b>Buton kolu</b> yeni. Arduino bir pini okurken o pinin <b>kesin</b> bir gerilimde olmasını ister. Buton basılı değilken pin hiçbir yere
bağlı değildir, "havada" kalır ve rastgele HIGH / LOW okur. <code>INPUT_PULLUP</code> bunu çözer: Arduino'nun içindeki ~30 kΩ'luk
direnci açar ve pini <b>5 V'a çeker</b>.</p>
<table>
<tr><th>Buton</th><th>Pin neye bağlı?</th><th>digitalRead</th></tr>
<tr><td>Serbest</td><td>iç direnç üzerinden 5 V'a</td><td><b>HIGH</b></td></tr>
<tr><td>Basılı</td><td>doğrudan GND'ye</td><td><b>LOW</b></td></tr>
</table>
<div class="kutu neden"><b class="bas">Neden basınca LOW?</b>
Ters gibi görünür ama mantıklı: butona basınca pin GND'ye (0 V) bağlanır. Bu yüzden kodda "basıldı mı?" sorusu
<code>== LOW</code> diye yazılır. Basılıyken geçen akım 5 V ÷ 30 kΩ ≈ <b>0,17 mA</b>: neredeyse hiç.</div>

<div class="kutu dikkat"><b class="bas">Kısa devre kuralı</b>
Buton pinini <code>OUTPUT</code> yapıp <code>HIGH</code> yazarsan, butona basınca 5 V <b>hiç direnç olmadan</b> GND'ye bağlanır.
Yüzlerce mA akar, pin yanabilir. Buton pinleri her zaman <code>INPUT_PULLUP</code>.</div>

<div class="kutu hikaye"><b class="bas">Kelimenin hikâyesi · Pull-up</b>
İngilizce "yukarı çekmek". İçerideki direnç boşta kalan pini 5 V'a, yani "yukarı" çeker.
Tersine, pini GND'ye çeken dirence <i>pull-down</i> denir.</div>

<h2 class="yeni"><span class="no">8</span>Kodun mantığı</h2>
<p>Kod her turda üç butonu <b>birbirinden bağımsız</b> okur: <b>oku → karar ver → LED'e yaz → tekrarla</b>.</p>
{kod(KOD_GOVDE)}

<h3>Satır satır</h3>
<div class="satir">{K0}<div>Butonun pinini <b>giriş</b> yapar ve içerideki direnci açar:
buton serbestken <code>HIGH</code>, basılıyken <code>LOW</code> okunur. LED pinleri ise <code>OUTPUT</code>.</div></div>

<div class="satir">{K1}<div><b>Hafıza kutuları.</b> <code>yesilAcik</code> yeşil LED'in yanık
(<code>true</code>) mı sönük (<code>false</code>) mü olduğunu hatırlar. <code>onceki</code> ise 1. butonun bir önceki turdaki durumunu tutar.</div></div>

<div class="satir">{K2}<div><b>Lamba anahtarı.</b>
"Az önce serbestti <b>ve</b> şimdi basıldı" anını yakalar (<code>&amp;&amp;</code> = ve). <code>!</code> işareti <code>true</code>'yu
<code>false</code>, <code>false</code>'u <code>true</code> yapar. Parmağını basılı tutsan bile bu an tek bir kez olur, LED titremez.</div></div>

<div class="satir">{K3}<div>Arduino'da <code>true</code> = <code>HIGH</code>, <code>false</code> = <code>LOW</code>.
Hafızadaki durum doğrudan yeşil LED'e yazılır.</div></div>

<div class="satir">{K4}<div><b>Buzdolabı ışığı.</b> Buton serbestken
(<code>HIGH</code>) sarı yanar; basınca söner. Kapak kapanınca buzdolabının ışığının sönmesi gibi.</div></div>

<div class="satir">{K5}<div><b>Kapı zili.</b> Butona basılınca
(<code>LOW</code>) kırmızı yanar, bırakınca söner. Sarı ile tam tersi.</div></div>

<div class="satir">{K6}<div>30 ms bekle. Butonun içindeki metal yay basılırken birkaç milisaniye titrer (<i>sıçrama</i>);
bekleme bu titreşimi atlatır. <code>loop</code> saniyede ~30 kez döner, gecikme gözle fark edilmez.</div></div>

<h3>Devrede ne oluyor?</h3>
<table>
<tr><th>Durum</th><th>pin 2</th><th>pin 3</th><th>pin 4</th><th>Yeşil</th><th>Sarı</th><th>Kırmızı</th></tr>
<tr><td>Hiçbir şeye basılmıyor</td><td>HIGH</td><td>HIGH</td><td>HIGH</td><td>önceki hâli</td><td><b>yanık</b></td><td>sönük</td></tr>
<tr><td>Buton 1'e bir kez basıldı</td><td>LOW</td><td>HIGH</td><td>HIGH</td><td><b>tersine döner</b></td><td>yanık</td><td>sönük</td></tr>
<tr><td>Buton 2 basılı</td><td>HIGH</td><td>LOW</td><td>HIGH</td><td>önceki hâli</td><td>sönük</td><td>sönük</td></tr>
<tr><td>Buton 3 basılı</td><td>HIGH</td><td>HIGH</td><td>LOW</td><td>önceki hâli</td><td>yanık</td><td><b>yanık</b></td></tr>
</table>

<div class="kutu ogretmen"><b class="bas">Öğretmene · Sınıfça deney</b>
Bir öğrenciye buton 1'i basılı tutturun, başka biri <code>onceki = simdi;</code> satırını silip kodu yeniden yüklesin.
Basılı tutarken yeşil LED hızla yanıp sönmeye başlar: "kenar yakalama"nın neden gerekli olduğunu herkes görür.</div>
'''

if __name__ == '__main__':
    p = pdf('Adim1_Dokuman_B01', sayfa(B, g))
    print(p)
