# -*- coding: utf-8 -*-
# Kullanım: python3 -I uret.py <cikti_klasoru>
# Her ders için kod_TXX.html (kodun mantığı) ve gorev_TXX.html (görev sayfası) üretir.
import os, sys, html
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from icerik import DERSLER

CSS = """
@page { size: A4; margin: 14mm 15mm 16mm 15mm; }
* { box-sizing: border-box; }
body { font-family: -apple-system, "Helvetica Neue", Arial, sans-serif; color: #1f2937; font-size: 10.5pt; line-height: 1.45; margin: 0; }
code, pre { font-family: Menlo, "SF Mono", Consolas, monospace; }
code { background: #eef2f8; border-radius: 3px; padding: 0 3px; font-size: 9.2pt; }
.kart { background: linear-gradient(135deg, #1d4ed8, #3b82f6); color: #fff; border-radius: 10px; padding: 14px 18px 14px; margin-bottom: 12px; }
.kart .ust { font-size: 8.5pt; font-weight: 700; opacity: .85; letter-spacing: .02em; }
.kart h1 { font-size: 20pt; margin: 3px 0 4px; }
.kart p { margin: 0; font-size: 10pt; }
.cips { margin-top: 8px; }
.cip { display: inline-block; background: #fde68a; color: #1f2937; font-weight: 700; font-size: 8.3pt; border-radius: 10px; padding: 2px 9px; margin-right: 5px; }
h2 { font-size: 13pt; margin: 14px 0 7px; padding-bottom: 3px; border-bottom: 2px solid #dbe5f5; }
h3 { font-size: 10.5pt; margin: 10px 0 5px; }
.bilgi { background: #eaf2ff; border-left: 4px solid #3b82f6; border-radius: 6px; padding: 8px 12px; margin: 8px 0; font-size: 9.8pt; }
.yesil { background: #ecfdf5; border-left: 4px solid #10b981; }
.sari  { background: #fffbeb; border-left: 4px solid #f59e0b; }
.parca { display: grid; grid-template-columns: 54% 46%; gap: 12px; margin: 9px 0; break-inside: avoid; }
pre { background: #0f172a; color: #e2e8f0; border-radius: 7px; padding: 9px 11px; margin: 0; font-size: 8.6pt; line-height: 1.5; white-space: pre-wrap; }
.aciklama { font-size: 9.7pt; }
table { border-collapse: collapse; width: 100%; font-size: 9.3pt; margin: 4px 0 2px; break-inside: avoid; }
th { background: #f1f5f9; text-align: left; padding: 4px 7px; border-bottom: 1px solid #cbd5e1; }
td { padding: 4px 7px; border-bottom: 1px solid #e5e7eb; vertical-align: top; }
.tablo { break-inside: avoid; margin: 10px 0; }
.not { font-size: 8.8pt; color: #475569; margin-top: 3px; }
.soru { margin: 5px 0; break-inside: avoid; }
.soru b { color: #065f46; }
.soru .cvp { color: #475569; font-size: 9.2pt; }
.alt { position: fixed; bottom: -9mm; left: 0; right: 0; font-size: 8pt; color: #94a3b8; border-top: 1px solid #e5e7eb; padding-top: 3px; }
/* görev sayfası */
.gorev { border: 1.5px solid #dbe5f5; border-radius: 9px; padding: 9px 12px 10px; margin: 9px 0; break-inside: avoid; }
.gorev .bas { display: flex; align-items: center; gap: 8px; margin-bottom: 4px; }
.no { background: #1d4ed8; color: #fff; font-weight: 800; border-radius: 50%; width: 22px; height: 22px; display: inline-flex; align-items: center; justify-content: center; font-size: 10pt; }
.sinif { font-size: 8pt; font-weight: 700; border-radius: 9px; padding: 1px 8px; }
.s9 { background: #dcfce7; color: #166534; } .s10 { background: #fae8ff; color: #86198f; }
.metin { font-size: 11pt; }
.ipucu { font-size: 9.3pt; color: #475569; margin-top: 4px; }
.cizgi { border-bottom: 1px dashed #94a3b8; height: 22px; font-size: 8.5pt; color: #94a3b8; padding-top: 7px; }
.kareli { display: grid; grid-template-columns: repeat(8, 9mm); gap: 0; margin: 6px 0 0; }
.kareli div { width: 9mm; height: 9mm; border: 1px solid #94a3b8; }
.adimlar { display: grid; grid-template-columns: repeat(4, 1fr); gap: 6px; margin: 4px 0 6px; }
.adim { border-radius: 7px; padding: 5px 8px; font-size: 8.6pt; background: #f1f5f9; color: #475569; }
.adim.simdi { background: #1d4ed8; color: #fff; font-weight: 700; }
"""

ADIMLAR = ["1 · Doküman", "2 · Kod", "3 · Görev", "4 · Cevap"]

def adim_seridi(aktif):
    return '<div class="adimlar">' + "".join(
        f'<div class="adim{" simdi" if i == aktif else ""}">{a}</div>' for i, a in enumerate(ADIMLAR)) + "</div>"

def sayfa(baslik, govde, alt):
    return f"""<!doctype html><html lang="tr"><head><meta charset="utf-8"><title>{baslik}</title>
<style>{CSS}</style></head><body>{govde}<div class="alt">{alt}</div></body></html>"""

def tablo(baslik, basliklar, satirlar, not_):
    s = f'<div class="tablo"><h3>{baslik}</h3><table><tr>' + "".join(f"<th>{b}</th>" for b in basliklar) + "</tr>"
    for r in satirlar:
        s += "<tr>" + "".join(f"<td>{c}</td>" for c in r) + "</tr>"
    s += "</table>"
    if not_:
        s += f'<div class="not">{not_}</div>'
    return s + "</div>"

def kod_sayfasi(d, sira):
    g = f"""<div class="kart"><div class="ust">Arduino Temelleri · Ders {sira}/12 · Kodun mantığı</div>
<h1>{d['no']} · {d['ad']}: kodu birlikte okuyalım</h1><p>{d['ozet']}</p>
<div class="cips"><span class="cip">Adim2_Kod_{d['no']}</span><span class="cip">{len(d['komutlar'])} yeni komut</span></div></div>
<div class="bilgi"><b>Derste:</b> Devre kuruldu ve herkesin kodu çalışıyor mu? Şimdi <code>Adim2_Kod_{d['no']}</code> dosyasını projeksiyonda aç ve aşağıdaki parçaları sırayla oku. Her parçada önce sınıfa \"bu satır ne yapıyor?\" diye sor, sonra açıklamaya bak.</div>
<h2>A. Kod parça parça</h2>"""
    for b in d["bloklar"]:
        if b[0] == "kod":
            g += f'<div class="parca"><pre>{html.escape(b[1])}</pre><div class="aciklama">{b[2]}</div></div>'
        elif b[0] == "tablo":
            g += tablo(*b[1:])
        elif b[0] == "kutu":
            g += f'<div class="bilgi"><b>{b[1]}:</b> {b[2]}</div>'
    g += "<h2>B. Bu derste öğrendiğimiz komutlar</h2>" + tablo("", ["Komut", "Ne yapar?"],
        [[f"<code>{html.escape(k)}</code>", a] for k, a in d["komutlar"]], "")
    g += '<h2>C. Sınıfa sor: anladık mı?</h2><div class="bilgi yesil">'
    for s, c in d["sorular"]:
        g += f'<div class="soru"><b>❓ {s}</b><br><span class="cvp">→ {c}</span></div>'
    g += "</div>"
    g += f'<div class="bilgi sari"><b>Sıradaki adım:</b> <code>Adim3_Gorev_{d["no"]}</code> görev sayfası. Cevaplar: <code>Adim4_Cevap_{d["no"]}</code> (en üstteki <code>GOREV</code> sayısını değiştirip yükle).</div>'
    return sayfa(f"{d['no']} Kodun mantığı", g, f"{d['no']} · {d['ad']} · kodun mantığı")

def gorev_sayfasi(d, sira):
    g = f"""<div class="kart"><div class="ust">Arduino Temelleri · Ders {sira}/12 · Görevler</div>
<h1>{d['no']} · {d['ad']}</h1><p>Devre: {d['devre']}</p></div>
{adim_seridi(2)}
<div class="bilgi"><b>Başlamadan önce:</b> <code>Adim2_Kod_{d['no']}</code> kodunu aç ve <b>Dosya → Farklı Kaydet</b> ile adını ekleyerek kaydet (ör. <code>{d['no']}_ayse</code>). Orijinal kod bozulmasın. Her görevden sonra yükle ve dene.</div>"""
    for i, (sinif, metin, ipucu, yazili) in enumerate(d["gorevler"], 1):
        g += f'<div class="gorev"><div class="bas"><span class="no">{i}</span><span class="sinif s{sinif}">{sinif}. sınıf</span></div><div class="metin">{metin}</div>'
        if ipucu:
            g += f'<div class="ipucu">💡 <b>İpucu:</b> {ipucu}</div>'
        if yazili:
            g += '<div class="cizgi">Tahminim:</div><div class="cizgi">Gördüğüm:</div><div class="cizgi">Neden?</div>'
        if d.get("kareli") and i == 1:
            g += '<div class="kareli">' + "<div></div>" * 64 + "</div>"
        g += "</div>"
    g += f'<div class="bilgi yesil"><b>Bitirdin mi?</b> Kendi kodunu öğretmeninin <code>Adim4_Cevap_{d["no"]}</code> koduyla karşılaştır. Aynı işi farklı yazmış olabilirsin; çalışıyorsa ikisi de doğru.</div>'
    return sayfa(f"{d['no']} Görevler", g, f"{d['no']} · {d['ad']} · görevler")

cikti = sys.argv[1]
os.makedirs(cikti, exist_ok=True)
for sira, d in enumerate(DERSLER, 1):
    open(os.path.join(cikti, f"kod_{d['no']}.html"), "w", encoding="utf-8").write(kod_sayfasi(d, sira))
    open(os.path.join(cikti, f"gorev_{d['no']}.html"), "w", encoding="utf-8").write(gorev_sayfasi(d, sira))
    print(d["no"], d["klasor"])
