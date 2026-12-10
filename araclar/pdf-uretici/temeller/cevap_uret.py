# -*- coding: utf-8 -*-
# Kullanım: python3 -I cevap_uret.py <cikti_klasoru>
# Her ders için cevap_TXX.html: görev çözümlerinin kod mantığı ve devreye etkisi.
import os, sys, html
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from icerik import DERSLER
from cevap_icerik import CEVAPLAR
from uret import CSS, sayfa, tablo, adim_seridi

CSS2 = CSS + """
.gbas { display: flex; align-items: center; gap: 8px; margin: 16px 0 4px; break-after: avoid; }
.gbas h2 { border: 0; margin: 0; padding: 0; }
.gorevmetin { font-size: 10.5pt; background: #f8fafc; border-radius: 7px; padding: 6px 10px; margin: 4px 0 8px; break-after: avoid; }
.etiket { font-size: 8.5pt; font-weight: 800; color: #1d4ed8; text-transform: uppercase; letter-spacing: .04em; margin: 9px 0 3px; break-after: avoid; }
.oncesonra { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; break-inside: avoid; }
.oncesonra .bas2 { font-size: 8.5pt; font-weight: 700; color: #64748b; margin-bottom: 2px; }
pre .deg { background: #854d0e; color: #fef3c7; display: inline-block; width: 100%; }
.kareler { display: flex; flex-wrap: wrap; align-items: flex-start; gap: 4px 6px; margin: 5px 0; break-inside: avoid; }
.kare { text-align: center; font-size: 7.8pt; color: #475569; }
.kare svg { display: block; margin: 0 auto 2px; }
.ok { align-self: center; color: #94a3b8; font-size: 12pt; padding-bottom: 12px; }
.dikkat { background: #fef2f2; border-left: 4px solid #ef4444; border-radius: 6px; padding: 6px 11px; margin: 7px 0; font-size: 9.5pt; break-inside: avoid; }
.ayrac { border: 0; border-top: 2px dashed #dbe5f5; margin: 16px 0 4px; }
"""

def kod_html(kod):
    satirlar = []
    for s in kod.split("\n"):
        if s.startswith("»"):
            satirlar.append(f'<span class="deg">{html.escape(s[1:])}</span>')
        else:
            satirlar.append(html.escape(s))
    return "\n".join(satirlar)

def kare_svg(satirlar):
    # '#' yanık, '.' sönük, '-' devrede yok (bağlı değil)
    n_s, n_k = len(satirlar), len(satirlar[0])
    r = 7 if n_k <= 3 else 3.4
    ar = 2 * r + (4 if n_k <= 3 else 1.6)
    w, h = n_k * ar + 6, n_s * ar + 6
    s = f'<svg width="{w:.0f}" height="{h:.0f}" viewBox="0 0 {w:.1f} {h:.1f}"><rect width="{w:.1f}" height="{h:.1f}" rx="4" fill="#1e293b"/>'
    for i, sat in enumerate(satirlar):
        for j, c in enumerate(sat):
            x, y = 3 + ar * j + ar / 2, 3 + ar * i + ar / 2
            if c == "#":
                s += f'<circle cx="{x:.1f}" cy="{y:.1f}" r="{r}" fill="#ef4444"/><circle cx="{x:.1f}" cy="{y:.1f}" r="{r*0.45:.1f}" fill="#fecaca"/>'
            elif c == "-":
                s += f'<circle cx="{x:.1f}" cy="{y:.1f}" r="{r*0.35:.1f}" fill="#334155"/>'
            else:
                s += f'<circle cx="{x:.1f}" cy="{y:.1f}" r="{r}" fill="#475569"/>'
    return s + "</svg>"

def kareler_html(kareler):
    parca = []
    for etiket, sat in kareler:
        parca.append(f'<div class="kare">{kare_svg(sat)}{etiket}</div>')
    return '<div class="kareler">' + '<span class="ok">→</span>'.join(parca) + "</div>"

def cevap_sayfasi(d, sira, cevaplar):
    g = f"""<div class="kart"><div class="ust">Arduino Temelleri · Ders {sira}/12 · Görev çözümleri</div>
<h1>{d['no']} · {d['ad']}: görevlerin mantığı</h1><p>Devre: {d['devre']}</p>
<div class="cips"><span class="cip">Adim4_Cevap_{d['no']}</span><span class="cip">kablo değişmiyor, sadece kod</span></div></div>
{adim_seridi(3)}
<div class="bilgi"><b>Derste:</b> Görevlerde <b>devreye dokunmuyoruz</b>; değişen sadece kod. Her görev için önce sınıfa \"neyi değiştirdiniz?\" diye sor, sonra aşağıdaki sırayla ilerle:
<b>Ne değişti?</b> → <b>Kodun mantığı</b> → <b>Devrede ne oluyor?</b> → <b>Dikkat</b>. Cevap kodunu göstermek için <code>Adim4_Cevap_{d['no']}</code> dosyasında en üstteki <code>GOREV</code> sayısını değiştirip yükle.</div>
<div class="bilgi sari" style="font-size:9pt"><b>Resimler nasıl okunur?</b> Her kutu matrisin o an yanan LED'lerini gösterir: <span style="color:#ef4444">●</span> yanık · <span style="color:#475569">●</span> sönük. Oklar zaman sırasıdır.</div>"""
    for i, ((sinif, metin, _ipucu, _yazili), c) in enumerate(zip(d["gorevler"], cevaplar), 1):
        if i > 1:
            g += '<hr class="ayrac">'
        g += f'<div class="gbas"><span class="no">{i}</span><span class="sinif s{sinif}">{sinif}. sınıf</span><h2>Görev {i}: {c["baslik"]}</h2></div>'
        g += f'<div class="gorevmetin">{metin}</div>'
        g += '<div class="etiket">1 · Ne değişti?</div>'
        g += f'<div class="oncesonra"><div><div class="bas2">Önce (ders kodu)</div><pre>{kod_html(c["once"])}</pre></div><div><div class="bas2">Sonra (çözüm) · değişen satırlar sarı</div><pre>{kod_html(c["sonra"])}</pre></div></div>'
        g += f'<div class="etiket">2 · Kodun mantığı</div><div class="aciklama">{c["mantik"]}</div>'
        g += '<div class="etiket">3 · Devrede ne oluyor?</div>'
        if c.get("devre_metin"):
            g += f'<div class="aciklama">{c["devre_metin"]}</div>'
        if c.get("kareler"):
            g += kareler_html(c["kareler"])
        if c.get("tablo"):
            g += tablo(*c["tablo"])
        g += f'<div class="dikkat"><b>⚠ Dikkat:</b> {c["dikkat"]}</div>'
    g += f'<div class="bilgi yesil"><b>Ders bitti mi?</b> Sıradaki ders: dersin klasöründeki <b>Adım 1</b> dokümanı. Devre eklemesi yoksa doğrudan <b>Adım 2</b> koduna geç.</div>'
    return sayfa(f"{d['no']} Görev çözümleri", g, "").replace(CSS, CSS2)

if __name__ == "__main__":
    cikti = sys.argv[1]
    os.makedirs(cikti, exist_ok=True)
    for sira, d in enumerate(DERSLER, 1):
        if d["no"] in CEVAPLAR:
            open(os.path.join(cikti, f"cevap_{d['no']}.html"), "w", encoding="utf-8").write(cevap_sayfasi(d, sira, CEVAPLAR[d["no"]]))
            print(d["no"])
