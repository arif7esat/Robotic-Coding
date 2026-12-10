import html, os, re, subprocess, sys
sys.path.insert(0, os.path.dirname(__file__))
from svg import *

OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'out')
os.makedirs(OUT, exist_ok=True)
KOK = os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..', '..', '..'))  # repo kökü
REPO = os.path.join(KOK, '5-buton-ve-ledler/B01_uc_buton_uc_led')
# Chrome/Chromium yolu: CHROME ortam değişkeni > bilinen yerler
CHROME = os.environ.get('CHROME') or next((p for p in [
    '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
    '/Applications/Chromium.app/Contents/MacOS/Chromium',
    '/usr/bin/google-chrome', '/usr/bin/chromium', '/usr/bin/chromium-browser',
    r'C:\Program Files\Google\Chrome\Application\chrome.exe'] if os.path.exists(p)), 'google-chrome')


def css(baslik):
    return '''
@page { size: A4; margin: 13mm 13mm 15mm 13mm;
  @bottom-center { content: "BASLIK  ·  " counter(page) " / " counter(pages);
                   font: 600 8.5pt -apple-system, "Helvetica Neue", sans-serif; color: #9aa3ad; } }
* { box-sizing: border-box; }
body { font: 10.5pt/1.5 -apple-system, "Helvetica Neue", Arial, sans-serif; color: #1f2937; margin: 0;
       -webkit-print-color-adjust: exact; print-color-adjust: exact; }
.yeni { break-before: page; }
.kapak { background: linear-gradient(135deg, #1e3a8a, #2563eb); color: #fff; border-radius: 14px;
         padding: 18px 22px; margin-bottom: 14px; }
.kapak .ust { font-size: 9pt; opacity: .85; letter-spacing: .5px; }
.kapak h1 { margin: 4px 0 6px; font-size: 24pt; line-height: 1.1; }
.kapak p { margin: 0 0 10px; font-size: 11pt; opacity: .95; }
.rozet { display: inline-block; background: #fde047; color: #1f2937; font-weight: 800; font-size: 9pt;
         border-radius: 999px; padding: 3px 10px; margin-right: 6px; }
h2 { font-size: 14pt; margin: 16px 0 8px; padding-bottom: 4px; border-bottom: 3px solid #fde047;
     display: flex; align-items: center; gap: 8px; break-after: avoid; }
h2 .no { background: #1e3a8a; color: #fff; border-radius: 8px; font-size: 10pt; padding: 1px 8px; }
h3 { font-size: 11.5pt; margin: 12px 0 6px; break-after: avoid; }
p { margin: 0 0 8px; }
.kutu { border-radius: 10px; padding: 9px 13px; margin: 10px 0; break-inside: avoid; }
.kutu b.bas { display: block; font-size: 8.5pt; letter-spacing: 1px; text-transform: uppercase; margin-bottom: 3px; }
.neden { background: #fef9c3; border-left: 5px solid #eab308; }
.hikaye { background: #eff6ff; border-left: 5px solid #3b82f6; }
.hikaye b.bas { color: #1d4ed8; }
.dikkat { background: #fef2f2; border-left: 5px solid #ef4444; }
.dikkat b.bas { color: #b91c1c; }
.ogretmen { background: #f0fdf4; border-left: 5px solid #22c55e; }
.ogretmen b.bas { color: #15803d; }
table { width: 100%; border-collapse: collapse; margin: 6px 0 10px; font-size: 10pt; break-inside: avoid; }
th { background: #1e3a8a; color: #fff; text-align: left; padding: 6px 8px; font-size: 9.5pt; }
td { padding: 6px 8px; border-bottom: 1px solid #e5e7eb; vertical-align: middle; }
tr:nth-child(even) td { background: #f8fafc; }
.fig { border: 1px solid #e5e7eb; border-radius: 12px; padding: 8px; margin: 8px 0; break-inside: avoid; background: #fff; }
.fig svg { width: 100%; height: auto; display: block; }
.alt { font-size: 9pt; color: #6b7280; margin-top: 4px; }
.adim { break-inside: avoid; margin: 6px 0 14px; }
.adim h3 { display: flex; align-items: center; gap: 8px; }
.adim h3 .n { background: #2563eb; color: #fff; width: 24px; height: 24px; border-radius: 50%;
              display: inline-flex; align-items: center; justify-content: center; font-size: 11pt; }
.adim .fig { padding: 4px; margin: 0; }
.adimg { display: grid; grid-template-columns: minmax(0,60fr) minmax(0,40fr); gap: 12px; align-items: start; }
.adimg ul { margin-top: 0; font-size: 10pt; }
.adimg .kutu { margin-top: 8px; font-size: 9.6pt; }
.adim ul { margin: 4px 0 0 0; padding-left: 20px; }
.iki { display: grid; grid-template-columns: minmax(0,1fr) minmax(0,1fr); gap: 12px; }
.uc { display: grid; grid-template-columns: repeat(3, minmax(0,1fr)); gap: 10px; }
.kart { border: 1px solid #e5e7eb; border-radius: 12px; padding: 10px; text-align: center; break-inside: avoid; }
.kart svg { width: 100%; max-height: 110px; }
.kart .ad { font-weight: 800; margin-top: 4px; }
.kart .ac { font-size: 9pt; color: #4b5563; }
.evet { color: #15803d; font-weight: 800; }
.hayir { color: #b91c1c; font-weight: 800; }
.tag { display: inline-block; color: #fff; font-weight: 800; border-radius: 6px; padding: 0 7px; font-size: 9.5pt; }
.t5v { background: #d63a3a; } .tgnd { background: #2b3331; } .ta0 { background: #e8770e; } .ta5 { background: #2f6fd1; }
.check { list-style: none; padding: 0; margin: 4px 0; }
.check li { padding: 5px 0 5px 30px; position: relative; border-bottom: 1px dashed #e5e7eb; }
.check li::before { content: ""; position: absolute; left: 4px; top: 6px; width: 15px; height: 15px;
                    border: 2px solid #1e3a8a; border-radius: 4px; }
pre { background: #0f172a; color: #e2e8f0; border-radius: 10px; padding: 11px 13px; font: 9.6pt/1.5 Menlo, monospace;
      white-space: pre-wrap; margin: 6px 0 10px; break-inside: avoid; }
pre .c { color: #94a3b8; } pre .h { background: #854d0e; color: #fff; border-radius: 3px; }
code { font: 9.5pt Menlo, monospace; background: #f1f5f9; padding: 0 4px; border-radius: 4px; }
.satir { display: grid; grid-template-columns: minmax(0,46fr) minmax(0,54fr); gap: 12px; align-items: start;
         margin-bottom: 8px; break-inside: avoid; }
.satir pre { margin: 0; }
.akis { display: flex; flex-wrap: wrap; align-items: center; gap: 6px; font-weight: 700; margin: 6px 0; }
.akis span { background: #eef2ff; border: 1px solid #c7d2fe; border-radius: 8px; padding: 4px 9px; }
.akis i { color: #6b7280; font-style: normal; }
.gorev { border: 2px solid #1e3a8a; border-radius: 12px; padding: 10px 14px; margin: 12px 0; break-inside: avoid; }
.gorev .bas { display: flex; justify-content: space-between; align-items: center; margin-bottom: 4px; }
.gorev .bas b { font-size: 12.5pt; }
.sinif { background: #1e3a8a; color: #fff; border-radius: 999px; padding: 2px 10px; font-size: 8.5pt; font-weight: 800; }
.sinif.on { background: #7c3aed; }
.ipucu { color: #374151; font-size: 9.8pt; border-top: 1px dashed #cbd5e1; margin-top: 6px; padding-top: 6px; }
'''.replace('BASLIK', baslik)


def sayfa(baslik, govde):
    return (f'<!DOCTYPE html><html lang="tr"><head><meta charset="utf-8"><title>{baslik}</title>'
            f'<style>{css(baslik)}</style></head><body>{govde}</body></html>')


def kod(metin, vurgu=()):
    out = []
    for ln in metin.strip('\n').split('\n'):
        e = html.escape(ln)
        e = re.sub(r'(//.*)$', r'<span class="c">\1</span>', e)
        if any(v in ln for v in vurgu):
            e = f'<span class="h">{e}</span>'
        out.append(e)
    return '<pre>' + '\n'.join(out) + '</pre>'


def pdf(ad, html_metin):
    h = os.path.join(OUT, ad + '.html')
    p = os.path.join(OUT, ad + '.pdf')
    open(h, 'w').write(html_metin)
    subprocess.run([CHROME, '--headless=new', '--disable-gpu', '--no-pdf-header-footer',
                    f'--print-to-pdf={p}', 'file://' + h], check=True, capture_output=True)
    return p


T = {k: f'<span class="tag" style="background:{RENK[k]}">{"GND" if k=="GND" else "PIN "+k}</span>' for k in RENK}

DERS_KODU = open(os.path.join(REPO, 'Adim2_Kod_B01/Adim2_Kod_B01.ino')).read()
KOD_GOVDE = DERS_KODU[DERS_KODU.index('const int LED_YESIL'):]
