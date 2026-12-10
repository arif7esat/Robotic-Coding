from gen import *

# ------------------------------------------------------------------ Adım 3: Görevler
B3 = 'S01 · Işık Theremini · Görevler'
G1 = kod('int ses = map(isik, 0, 1023, 100, 2000);')
G2 = kod('''if (isik < ESIK) {
  // karanlık: ne olsun?
} else {
  // aydınlık: ne olsun?
}''')
gorev = f'''
<div class="kapak">
  <div class="ust">4 · SENSÖRLER · DERS 1 · ADIM 3</div>
  <h1>S01 · Görevler</h1>
  <p>Devreye dokunmuyoruz. Kablolar, LDR ve buzzer olduğu gibi kalıyor; sadece <b>kod</b> değişecek.</p>
  <span class="rozet">9. sınıf: Görev 1 ve 2</span><span class="rozet">10. sınıf: Görev 3</span>
</div>
<p>Cevabını önce kâğıda yaz: <b>hangi satır değişecek, yerine ne gelecek?</b> Öğretmen kodu yükleyince
elini LDR'nin üstünde gezdirerek doğru çalışıp çalışmadığını test et.</p>

<div class="gorev"><div class="bas"><b>Görev 1 · Ters theremin</b><span class="sinif">9. sınıf</span></div>
<p>Şu an aydınlıkta ses ince, karanlıkta kalın. Tersini yap: <b>karanlıkta ince, aydınlıkta kalın</b> ses çıksın.</p>
<p>Sadece <b>bir satır</b> değişecek. Hangisi?</p>
<div class="ipucu"><b>İpucu:</b> Bu satır "0'ı 100'e, 1023'ü 2000'e taşı" diyor. 0'ın 2000'e, 1023'ün 100'e gitmesini istiyoruz.{G1}</div></div>

<div class="gorev"><div class="bas"><b>Görev 2 · Gece alarmı</b><span class="sinif">9. sınıf</span></div>
<p>Sürekli ses yerine bir alarm yap: LDR'yi <b>elinle tamamen kapatınca</b> buzzer 1000 Hz'de ötsün, elini çekince <b>sussun</b>.</p>
<p>Önce öğretmenin Seri Monitör'üne bakın: el açıkken ışık kaç, LDR kapalıyken kaç? İki sayının ortası senin <b>eşik</b> değerin.</p>
<div class="ipucu"><b>İpucu:</b> Karşılaştırma için <code>if</code> / <code>else</code>, susturmak için <code>noTone(BUZZER);</code>
Eşiği en üste bir sabit olarak yaz: <code>const int ESIK = ...;</code>{G2}</div></div>

<div class="gorev"><div class="bas"><b>Görev 3 · Notalı theremin</b><span class="sinif on">10. sınıf</span></div>
<p>Şu an ses kesintisiz kayıyor. Onun yerine buzzer sadece 5 nota çalsın: <b>Do, Re, Mi, Fa, Sol</b>.
Işık arttıkça bir üst notaya geçsin.</p>
<table>
<tr><th>Nota</th><th>Do</th><th>Re</th><th>Mi</th><th>Fa</th><th>Sol</th></tr>
<tr><td>Frekans (Hz)</td><td>262</td><td>294</td><td>330</td><td>349</td><td>392</td></tr>
</table>
<div class="ipucu"><b>İpucu:</b> Notaları bir <b>dizi</b>de tut: <code>const int NOTA[5] = {{262, 294, 330, 349, 392}};</code>
0–1023 arasındaki ışığı 0–4 arasında bir <b>sıra numarasına</b> çevirmen lazım. Bölme işlemi işini görür: 1024 ÷ 5 ≈ 205.<br>
<b>Düşün:</b> <code>isik / 200</code> yazsaydın ne olurdu? (1023 / 200 kaç eder, NOTA dizisinde o numara var mı?)</div></div>
'''

# ------------------------------------------------------------------ Adım 4: Cevaplar
B4 = 'S01 · Işık Theremini · Görev cevapları'
C1 = kod('int ses = map(isik, 0, 1023, 2000, 100);   // 100 ile 2000 yer değiştirdi', ('map',))
C2 = kod('''const int ESIK = 400;             // en üste, sınıfına göre ayarla

if (isik < ESIK) {
  tone(BUZZER, 1000);             // karanlık: alarm
} else {
  noTone(BUZZER);                 // aydınlık: sessiz
}''', ('if (', 'tone(', 'noTone'))
C3 = kod('''const int NOTA[5] = {262, 294, 330, 349, 392};   // Do Re Mi Fa Sol

int sira = isik / 205;            // 0, 1, 2, 3 ya da 4
tone(BUZZER, NOTA[sira]);''', ('sira',))
CTAM = kod(CEVAP_KODU[CEVAP_KODU.index('const int GOREV'):], ('const int GOREV',))

cevap = f'''
<div class="kapak">
  <div class="ust">4 · SENSÖRLER · DERS 1 · ADIM 4</div>
  <h1>S01 · Görev cevapları</h1>
  <p>Her görev için: ne değişti, kodun mantığı, devrede ne oluyor. Devre aynı; sadece kod değişti.</p>
  <span class="rozet">Adim4_Cevap_S01.ino</span><span class="rozet">GOREV = 1, 2, 3</span>
</div>
<div class="kutu ogretmen"><b class="bas">Öğretmene · Cevap kodunu kullanmak</b>
<code>Adim4_Cevap_S01.ino</code> üç görevin cevabını tek dosyada tutar. En üstteki <code>const int GOREV = 1;</code> satırında
sayıyı 1, 2 ya da 3 yap ve yükle. Kablolara dokunmaya gerek yok.</div>

<h2><span class="no">1</span>Ters theremin</h2>
<h3>Ne değişti?</h3>{C1}
<h3>Kodun mantığı</h3>
<p><code>map</code>'in ilk iki sayısı "nereden" (ışık: 0–1023), son iki sayısı "nereye" (ses: Hz). Son ikisi yer değiştirince
0 artık 2000'e, 1023 artık 100'e gider. Ok tersine döndü: ışık arttıkça ses <b>azalır</b>.</p>
<h3>Devrede ne oluyor?</h3>
<table>
<tr><th>Durum</th><th>isik</th><th>Ders kodu</th><th>Görev 1</th></tr>
<tr><td>Aydınlık</td><td>800</td><td>1585 Hz (ince)</td><td><b>515 Hz (kalın)</b></td></tr>
<tr><td>El gölgesi</td><td>250</td><td>564 Hz (kalın)</td><td><b>1536 Hz (ince)</b></td></tr>
<tr><td>Kapalı</td><td>50</td><td>192 Hz (çok kalın)</td><td><b>1908 Hz (çok ince)</b></td></tr>
</table>
<p>Devrede hiçbir şey değişmedi: LDR hâlâ aynı gerilimi verir, <code>analogRead</code> hâlâ aynı sayıyı okur. Değişen tek şey
kodun bu sayıyı <b>nasıl yorumladığı</b>.</p>

<h2><span class="no">2</span>Gece alarmı</h2>
<h3>Ne değişti?</h3>{C2}
<h3>Kodun mantığı</h3>
<p>Artık ışık sese <b>orantılı</b> çevrilmiyor; kod sadece bir soru soruyor: <i>"Işık eşikten az mı?"</i> Cevap evetse
1000 Hz çal, hayırsa <code>noTone</code> ile sustur. Sürekli bir değeri (0–1023) iki duruma (öt / sus) çevirdik.</p>
<h3>Devrede ne oluyor?</h3>
<table>
<tr><th>Durum</th><th>isik</th><th>isik &lt; 400 ?</th><th>Buzzer</th></tr>
<tr><td>Aydınlık</td><td>800</td><td>hayır</td><td>sessiz (<code>noTone</code>: A5 artık titremiyor)</td></tr>
<tr><td>El gölgesi</td><td>250</td><td>evet</td><td>1000 Hz alarm</td></tr>
<tr><td>Kapalı</td><td>50</td><td>evet</td><td>1000 Hz alarm</td></tr>
</table>
<div class="kutu dikkat"><b class="bas">Dikkat · Eşik her sınıfta farklı</b>
400 sadece bir örnek. Seri Monitör'de el açıkken ve LDR kapalıyken gördüğün iki sayının ortasını yaz
(örneğin 800 ile 50 → yaklaşık 425). Eşik çok yüksekse alarm hiç susmaz, çok düşükse hiç ötmez.
Işık tam eşiğin üstünde gidip gelirse alarm kesik kesik öter: bu normal.</div>

<h2 class="yeni"><span class="no">3</span>Notalı theremin</h2>
<h3>Ne değişti?</h3>{C3}
<h3>Kodun mantığı</h3>
<p>Beş nota frekansı bir <b>dizi</b>de duruyor. Dizinin elemanlarına sıra numarasıyla ulaşılır ve numaralar <b>0'dan</b>
başlar: <code>NOTA[0]</code> = 262 (Do) … <code>NOTA[4]</code> = 392 (Sol).</p>
<p><code>isik / 205</code> tam sayı bölmesidir: küsurat atılır. Böylece 0–1023 arası ışık 5 basamağa bölünür:</p>
<table>
<tr><th>isik</th><th>0–204</th><th>205–409</th><th>410–614</th><th>615–819</th><th>820–1023</th></tr>
<tr><td>sira</td><td>0</td><td>1</td><td>2</td><td>3</td><td>4</td></tr>
<tr><td>Nota</td><td>Do 262</td><td>Re 294</td><td>Mi 330</td><td>Fa 349</td><td>Sol 392</td></tr>
</table>
<h3>Devrede ne oluyor?</h3>
<table>
<tr><th>Durum</th><th>isik</th><th>sira = isik / 205</th><th>Çalan</th></tr>
<tr><td>Aydınlık</td><td>800</td><td>3</td><td>Fa (349 Hz)</td></tr>
<tr><td>El gölgesi</td><td>250</td><td>1</td><td>Re (294 Hz)</td></tr>
<tr><td>Kapalı</td><td>50</td><td>0</td><td>Do (262 Hz)</td></tr>
</table>
<p>Elini yavaşça yaklaştırınca ses artık kaymıyor, <b>basamak basamak</b> iniyor: sürekli bir değeri 5 parçaya böldük.</p>
<div class="kutu dikkat"><b class="bas">Dikkat · "Düşün" sorusunun cevabı</b>
<code>isik / 200</code> yazılsaydı 1000–1023 arası ışıkta sonuç <b>5</b> olurdu. Ama dizide sadece 0–4 numaralar var:
<code>NOTA[5]</code> dizinin <b>dışındaki</b> belleği okur, buzzer anlamsız bir ses çıkarır. Arduino hata vermez; bu yüzden
sınırı biz hesaplamalıyız: 1023 / 205 = 4, yani 205 ile asla dışarı taşmayız.</div>

<h2 class="yeni"><span class="no">4</span>Cevap kodunun tamamı</h2>
{CTAM}
'''

if __name__ == '__main__':
    print(pdf('Adim3_Gorev_S01', sayfa(B3, gorev)))
    print(pdf('Adim4_Cevap_Dokuman_S01', sayfa(B4, cevap)))
