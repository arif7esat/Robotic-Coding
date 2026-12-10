# B01 3 Buton, 3 LED - SVG çizimleri (S01 şablonuyla aynı tahta)
P = 20
X0 = 40
ROWY = {'j': 146, 'i': 166, 'h': 186, 'g': 206, 'f': 226,
        'e': 266, 'd': 286, 'c': 306, 'b': 326, 'a': 346}
RAY_EKSI = 92          # üst − (mavi) ray deliği
NCOL = 30
RENK = {'GND': '#2b3331', '8': '#1f9d55', '9': '#d39a00', '10': '#d63a3a',
        '2': '#2f6fd1', '3': '#2f6fd1', '4': '#2f6fd1'}
LED_RENK = {'Yeşil': ('#22c55e', '#15803d'), 'Sarı': ('#facc15', '#a16207'), 'Kırmızı': ('#ef4444', '#991b1b')}
PARLA = '#fde047'
BANT = {'kah': '#7b4a1e', 'sis': '#151515', 'tur': '#f08c1a', 'alt': '#c9a227', 'kir': '#d12f2f'}
BANT_220 = ['kir', 'kir', 'kah', 'alt']


def cx(c):
    return X0 + (c - 1) * P


def delik(ad):
    return cx(int(ad[1:])), ROWY[ad[0]]


def kutu_glow(x1, y1, x2, y2, r=12):
    return f'<rect x="{x1}" y="{y1}" width="{x2-x1}" height="{y2-y1}" rx="{r}" fill="{PARLA}" opacity=".85"/>'


# ---------------------------------------------------------------- parçalar (çizim, parlama kutusu)
def led(arti, eksi, ad):
    (x1, y), (x2, _) = delik(arti), delik(eksi)
    m, (dis, ic) = (x1 + x2) / 2, LED_RENK[ad]
    s = (f'<path d="M{x1},{y} L{x1},{y-14} L{m-5},{y-26}" fill="none" stroke="#8a8f8c" stroke-width="2.2"/>'
         f'<path d="M{x2},{y} L{x2},{y-18} L{m+5},{y-26}" fill="none" stroke="#8a8f8c" stroke-width="2.2"/>'
         f'<circle cx="{x1}" cy="{y}" r="4" fill="#8a8f8c"/><circle cx="{x2}" cy="{y}" r="4" fill="#8a8f8c"/>'
         f'<rect x="{m-15}" y="{y-31}" width="30" height="6" rx="2" fill="{ic}"/>'
         f'<path d="M{m-12},{y-27} v-14 a12,12 0 0 1 24,0 v14 z" fill="{dis}" stroke="{ic}" stroke-width="1.5"/>'
         f'<ellipse cx="{m-5}" cy="{y-44}" rx="3" ry="5" fill="#fff" opacity=".55"/>'
         f'<text x="{x1-8}" y="{y-6}" class="arti">+</text>'
         f'<text x="{m}" y="250" class="plbl">{ad}</text>')
    return s, (x1 - 16, y - 62, x2 + 12, y + 12)


def direnc_dik(c):
    """i satırından üst − rayına dik duran 220 Ω direnç."""
    x, y1, y2 = cx(c), ROWY['i'], RAY_EKSI
    m, h, w = (y1 + y2) / 2, 46, 13
    s = (f'<line x1="{x}" y1="{y1}" x2="{x}" y2="{y2}" stroke="#8a8f8c" stroke-width="2"/>'
         f'<circle cx="{x}" cy="{y1}" r="4" fill="#8a8f8c"/><circle cx="{x}" cy="{y2}" r="4" fill="#8a8f8c"/>'
         f'<rect x="{x-w/2}" y="{m-h/2}" width="{w}" height="{h}" rx="6" fill="#e9d9b8" stroke="#7a5b2e" stroke-width="1.2"/>')
    for p, b in zip([8, 15, 22, 36], BANT_220):
        s += f'<rect x="{x-w/2}" y="{m-h/2+p}" width="{w}" height="4" fill="{BANT[b]}"/>'
    return s, (x - 13, y2 - 12, x + 13, y1 + 12)


def buton(sol, ad):
    """12x12 buton: g{sol}, g{sol+2}, d{sol}, d{sol+2}; orta oluğun üstünde."""
    xa, xb, ya, yb = cx(sol), cx(sol + 2), ROWY['g'], ROWY['d']
    m, ym = (xa + xb) / 2, (ya + yb) / 2
    s = ''.join(f'<circle cx="{x}" cy="{y}" r="4.5" fill="#8a8f8c"/>' for x in (xa, xb) for y in (ya, yb))
    s += (f'<rect x="{xa-12}" y="{ya-12}" width="{xb-xa+24}" height="{yb-ya+24}" rx="5" fill="#2b3035" stroke="#0f1113"/>'
          f'<circle cx="{m}" cy="{ym}" r="17" fill="{LED_RENK[ad][0]}" stroke="#0f1113" stroke-width="1.5"/>'
          f'<circle cx="{m}" cy="{ym}" r="11" fill="none" stroke="#000" stroke-opacity=".25"/>')
    for x in (xa, xb):
        for y in (ya, yb):
            s += f'<circle cx="{x}" cy="{y}" r="3" fill="#c9ced2"/>'
    return s, (xa - 20, ya - 20, xb + 20, yb + 20)


def kablo(pin, hedef):
    """Arduino pininden gelen kablo. hedef: 'ray2' (üst − ray, sütun 2), 'j5' (üstten) ya da 'a11' (alttan)."""
    r = RENK[pin]
    if hedef.startswith('ray'):
        x, y = cx(int(hedef[3:])), RAY_EKSI
    else:
        x, y = delik(hedef)
    if hedef[0] == 'a':                       # alttan gelen kablo
        s = (f'<line x1="{x}" y1="{y}" x2="{x}" y2="440" stroke="{r}" stroke-width="4.5" stroke-linecap="round"/>'
             f'<circle cx="{x}" cy="{y}" r="5.5" fill="{r}" stroke="#fff" stroke-width="1.5"/>'
             f'<rect x="{x-19}" y="436" width="38" height="24" rx="7" fill="{r}"/>'
             f'<text x="{x}" y="453" class="tag">{pin}</text>')
        return s, (x - 22, y - 10, x + 22, 462)
    s = (f'<line x1="{x}" y1="38" x2="{x}" y2="{y}" stroke="{r}" stroke-width="4.5" stroke-linecap="round"/>'
         f'<circle cx="{x}" cy="{y}" r="5.5" fill="{r}" stroke="#fff" stroke-width="1.5"/>'
         f'<rect x="{x-19}" y="14" width="38" height="24" rx="7" fill="{r}"/>'
         f'<text x="{x}" y="31" class="tag">{pin}</text>')
    return s, (x - 22, 10, x + 22, y + 10)


def kopru(c):
    """j{c} → üst − ray, kısa siyah kablo (butonun GND bacağı)."""
    x, y = cx(c), ROWY['j']
    s = (f'<path d="M{x},{y} C{x+16},{y-20} {x+16},{RAY_EKSI+20} {x},{RAY_EKSI}" fill="none" stroke="{RENK["GND"]}" '
         f'stroke-width="4.5" stroke-linecap="round"/>'
         f'<circle cx="{x}" cy="{y}" r="5" fill="{RENK["GND"]}" stroke="#fff" stroke-width="1.5"/>'
         f'<circle cx="{x}" cy="{RAY_EKSI}" r="5" fill="{RENK["GND"]}" stroke="#fff" stroke-width="1.5"/>')
    return s, (x - 10, RAY_EKSI - 10, x + 24, y + 10)


# Bütün devre, adım numaralarıyla: (adım, parça)
BIRIM = [('Yeşil', 5, '8', '2'), ('Sarı', 13, '9', '3'), ('Kırmızı', 21, '10', '4')]
DEVRE = [(1, lambda: kablo('GND', 'ray2'))]
for ad, c, lp, bp in BIRIM:
    DEVRE += [(2, lambda ad=ad, c=c: led(f'g{c}', f'g{c+2}', ad)),
              (3, lambda c=c: direnc_dik(c + 2)),
              (4, lambda c=c, lp=lp: kablo(lp, f'j{c}')),
              (5, lambda ad=ad, c=c: buton(c + 4, ad)),
              (6, lambda c=c: kopru(c + 4)),
              (6, lambda c=c, bp=bp: kablo(bp, f'a{c+6}'))]
KULLANILAN = {2, 5, 7, 9, 11, 13, 15, 17, 19, 21, 23, 25, 27}

STYLE = ('<style>.cn{font:600 9px sans-serif;fill:#8a938e;text-anchor:middle}'
         '.cnb{font:800 11px sans-serif;fill:#1f2a44;text-anchor:middle}'
         '.rl{font:600 10px sans-serif;fill:#8a938e;text-anchor:middle}'
         '.plbl{font:700 10px sans-serif;fill:#4b5563;text-anchor:middle}'
         '.tag{font:800 12px sans-serif;fill:#fff;text-anchor:middle}'
         '.arti{font:900 13px sans-serif;fill:#d63a3a;text-anchor:middle}</style>')


def tahta():
    s = '<rect x="12" y="70" width="636" height="350" rx="12" fill="#eef1ec" stroke="#cfd6cd"/>'
    s += '<line x1="34" y1="82" x2="626" y2="82" stroke="#2f6fd1" stroke-width="1.5"/>'
    s += '<line x1="34" y1="120" x2="626" y2="120" stroke="#d0453a" stroke-width="1.5"/>'
    s += '<line x1="34" y1="372" x2="626" y2="372" stroke="#2f6fd1" stroke-width="1.5"/>'
    s += '<line x1="34" y1="408" x2="626" y2="408" stroke="#d0453a" stroke-width="1.5"/>'
    s += '<text x="24" y="96" class="rl" style="fill:#2f6fd1;font-size:13px">−</text>'
    s += '<text x="24" y="114" class="rl" style="fill:#d0453a;font-size:13px">+</text>'
    s += '<text x="24" y="384" class="rl" style="fill:#2f6fd1;font-size:13px">−</text>'
    s += '<text x="24" y="402" class="rl" style="fill:#d0453a;font-size:13px">+</text>'
    for c in range(1, NCOL + 1):
        x = cx(c)
        if c % 6:
            for y in (92, 110, 380, 398):
                s += f'<rect x="{x-3}" y="{y-3}" width="6" height="6" rx="1.2" fill="#a7b0ab"/>'
        for r, y in ROWY.items():
            s += f'<rect x="{x-3}" y="{y-3}" width="6" height="6" rx="1.2" fill="#a7b0ab"/>'
        k = 'cnb' if c in KULLANILAN else 'cn'
        s += f'<text x="{x}" y="134" class="{k}">{c}</text><text x="{x}" y="364" class="{k}">{c}</text>'
    for r, y in ROWY.items():
        s += f'<text x="24" y="{y+3.5}" class="rl">{r}</text><text x="636" y="{y+3.5}" class="rl">{r}</text>'
    s += '<rect x="30" y="238" width="600" height="18" fill="#e2e7e0"/>'
    return s


def breadboard(adim=None, label=True):
    """adim=None: bütün devre. adim=n: öncekiler soluk, n parlak, sonrası yok."""
    alt, ust, parlak = [], [], []
    for st, f in DEVRE:
        svg, kutu = f()
        if adim is None:
            ust.append(svg)
        elif st < adim:
            alt.append(f'<g opacity=".32">{svg}</g>')
        elif st == adim:
            parlak.append(kutu_glow(*kutu))
            ust.append(svg)
    body = ''.join(alt) + ''.join(parlak) + ''.join(ust)
    if not label:
        body = body.replace('class="plbl"', 'class="plbl" visibility="hidden"')
    return (f'<svg viewBox="0 0 660 468" xmlns="http://www.w3.org/2000/svg">{STYLE}'
            f'{tahta()}{body}</svg>')


# ---------------------------------------------------------------- Arduino pinleri (üst kenar, DIGITAL)
def arduino_pinleri():
    s = ('<svg viewBox="0 0 700 270" xmlns="http://www.w3.org/2000/svg">'
         '<style>.pl{font:700 11px sans-serif;fill:#e8f6f6;text-anchor:middle}'
         '.ttl{font:800 12px sans-serif;fill:#bfe6e6;letter-spacing:2px;text-anchor:middle}'
         '.tag{font:800 12px sans-serif;fill:#fff;text-anchor:middle}'
         '.nt{font:600 12px sans-serif;fill:#374151;text-anchor:middle}</style>')
    s += '<rect x="10" y="112" width="680" height="128" rx="10" fill="#0f7c86"/>'
    s += '<text x="22" y="230" style="font:600 11px sans-serif;fill:#bfe6e6">←  USB girişi bu tarafta (solda)</text>'
    s += '<text x="420" y="196" class="ttl">DIGITAL (PWM ~)</text>'
    adlar = ['SCL', 'SDA', 'AREF', 'GND', '13', '12', '~11', '~10', '~9', '8',
             '7', '~6', '~5', '4', '~3', '2', 'TX 1', 'RX 0']
    xs = [70 + i * 32 + (22 if i >= 10 else 0) for i in range(len(adlar))]
    s += f'<rect x="{xs[0]-16}" y="118" width="{xs[9]-xs[0]+32}" height="26" rx="3" fill="#16191a"/>'
    s += f'<rect x="{xs[10]-16}" y="118" width="{xs[17]-xs[10]+32}" height="26" rx="3" fill="#16191a"/>'
    kullan = {'GND': ('GND', 'üst − ray'), '~10': ('10', 'j21'), '~9': ('9', 'j13'), '8': ('8', 'j5'),
              '4': ('4', 'a27'), '~3': ('3', 'a19'), '2': ('2', 'a11')}
    for x, n in zip(xs, adlar):
        s += f'<text x="{x}" y="162" class="pl">{n}</text>'
        if n in kullan:
            p, hedef = kullan[n]
            r = RENK[p]
            s += f'<rect x="{x-14}" y="114" width="28" height="56" rx="6" fill="none" stroke="{PARLA}" stroke-width="3"/>'
            s += f'<rect x="{x-6}" y="125" width="12" height="12" fill="{r}" stroke="#fff" stroke-width="1"/>'
            s += f'<line x1="{x}" y1="125" x2="{x}" y2="70" stroke="{r}" stroke-width="4" stroke-linecap="round"/>'
            k = sira = list(kullan).index(n) % 2
            ty = 48 - 26 * k
            s += f'<line x1="{x}" y1="70" x2="{x}" y2="{ty+12}" stroke="{r}" stroke-width="4" stroke-linecap="round"/>'
            s += f'<rect x="{x-15}" y="{ty}" width="30" height="22" rx="6" fill="{r}"/>'
            s += f'<text x="{x}" y="{ty+16}" class="tag">{p}</text>'
            s += f'<text x="{x}" y="{ty-5}" class="nt" style="font-size:11px">{hedef}</text>'
        else:
            s += f'<rect x="{x-5}" y="126" width="10" height="10" fill="#3b4144"/>'
    s += '<text x="350" y="262" class="nt" style="font-size:11px">Etiketin yanında yazan delik, kablonun breadboard\'da takılacağı yer.</text>'
    return s + '</svg>'


# ---------------------------------------------------------------- şema (bir LED kolu + bir buton kolu)
def sema():
    s = ('<svg viewBox="0 0 640 310" xmlns="http://www.w3.org/2000/svg">'
         '<style>.t{font:700 13px sans-serif;fill:#1f2a44}.k{font:600 11px sans-serif;fill:#4b5563}'
         '.tag{font:800 12px sans-serif;fill:#fff;text-anchor:middle}</style>')

    def tag(x, y, txt, r, w=56):
        return (f'<rect x="{x-w/2}" y="{y-12}" width="{w}" height="24" rx="7" fill="{r}"/>'
                f'<text x="{x}" y="{y+4.5}" class="tag">{txt}</text>')

    def gnd(x, y):
        return (f'<line x1="{x-14}" y1="{y}" x2="{x+14}" y2="{y}" stroke="#2b3331" stroke-width="2.5"/>'
                f'<line x1="{x-9}" y1="{y+6}" x2="{x+9}" y2="{y+6}" stroke="#2b3331" stroke-width="2.5"/>'
                f'<line x1="{x-4}" y1="{y+12}" x2="{x+4}" y2="{y+12}" stroke="#2b3331" stroke-width="2.5"/>')

    def direnc(x, y1, y2, ad, sol=True):
        m = (y1 + y2) / 2
        t = (f'<line x1="{x}" y1="{y1}" x2="{x}" y2="{m-24}" stroke="#1f2a44" stroke-width="2.5"/>'
             f'<rect x="{x-10}" y="{m-24}" width="20" height="48" rx="3" fill="#fff" stroke="#1f2a44" stroke-width="2"/>'
             f'<line x1="{x}" y1="{m+24}" x2="{x}" y2="{y2}" stroke="#1f2a44" stroke-width="2.5"/>')
        return t + (f'<text x="{x-18}" y="{m+4}" class="t" text-anchor="end">{ad}</text>' if sol
                    else f'<text x="{x+18}" y="{m+4}" class="k">{ad}</text>')

    # LED kolu
    X = 140
    s += '<text x="140" y="16" class="t" text-anchor="middle">LED kolu (çıkış)</text>'
    s += tag(X, 40, 'PIN 8', RENK['8'])
    s += f'<line x1="{X}" y1="52" x2="{X}" y2="82" stroke="{RENK["8"]}" stroke-width="2.5"/>'
    s += (f'<path d="M{X-16},82 h32 l-16,28 z" fill="#bbf7d0" stroke="#1f2a44" stroke-width="2"/>'
          f'<line x1="{X-16}" y1="110" x2="{X+16}" y2="110" stroke="#1f2a44" stroke-width="2.5"/>')
    for dy in (88, 100):
        s += (f'<line x1="{X+22}" y1="{dy}" x2="{X+44}" y2="{dy-14}" stroke="#16a34a" stroke-width="2"/>'
              f'<path d="M{X+44},{dy-14} l-8,1 l4,6 z" fill="#16a34a"/>')
    s += f'<text x="{X+52}" y="96" class="t">LED</text><text x="{X+52}" y="111" class="k">uzun bacak üstte (+)</text>'
    s += direnc(X, 110, 200, '220 Ω')
    s += f'<line x1="{X}" y1="200" x2="{X}" y2="236" stroke="#2b3331" stroke-width="2.5"/>' + gnd(X, 236)
    s += f'<text x="{X+22}" y="246" class="k">GND (üst − ray)</text>'
    s += f'<text x="{X}" y="280" class="k" text-anchor="middle">HIGH → akım akar, LED yanar</text>'

    # Buton kolu (Arduino'nun içindeki pull-up dahil)
    B = 470
    s += '<text x="470" y="16" class="t" text-anchor="middle">Buton kolu (giriş)</text>'
    s += f'<rect x="{B-118}" y="26" width="150" height="160" rx="10" fill="#f1f5f9" stroke="#94a3b8" stroke-dasharray="5 4"/>'
    s += f'<text x="{B-110}" y="178" class="k">Arduino\'nun içi</text>'
    s += f'<text x="{B-48}" y="48" class="t" text-anchor="middle">5V</text>'
    s += direnc(B - 48, 54, 140, '~30 kΩ', sol=False)
    s += f'<line x1="{B-48}" y1="140" x2="{B+60}" y2="140" stroke="#1f2a44" stroke-width="2.5"/><circle cx="{B-48}" cy="140" r="4" fill="#1f2a44"/>'
    s += tag(B + 60, 140, 'PIN 2', RENK['2'])
    s += f'<line x1="{B+88}" y1="140" x2="{B+110}" y2="140" stroke="{RENK["2"]}" stroke-width="2.5"/>'
    s += f'<line x1="{B+110}" y1="140" x2="{B+110}" y2="170" stroke="#1f2a44" stroke-width="2.5"/>'
    s += (f'<circle cx="{B+110}" cy="172" r="3.5" fill="#1f2a44"/><circle cx="{B+110}" cy="212" r="3.5" fill="#1f2a44"/>'
          f'<line x1="{B+110}" y1="172" x2="{B+128}" y2="206" stroke="#1f2a44" stroke-width="2.5"/>')
    s += f'<text x="{B+134}" y="186" class="t">buton</text>'
    s += f'<line x1="{B+110}" y1="212" x2="{B+110}" y2="236" stroke="#2b3331" stroke-width="2.5"/>' + gnd(B + 110, 236)
    s += f'<text x="{B+132}" y="246" class="k">GND</text>'
    s += f'<text x="{B}" y="270" class="k" text-anchor="middle">Serbest: pin 5V\'a çekilir → HIGH</text>'
    s += f'<text x="{B}" y="286" class="k" text-anchor="middle">Basılı: pin GND\'ye bağlanır → LOW</text>'
    s += ('<text x="320" y="306" class="k" text-anchor="middle">Aynı yapı 3 kez: LED 8 · 9 · 10, buton 2 · 3 · 4. '
          'LED ile buton sadece kodun içinden haberleşir.</text>')
    return s + '</svg>'


# ---------------------------------------------------------------- parça kartları
def parca_led():
    return ('<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">'
            '<line x1="50" y1="64" x2="50" y2="116" stroke="#9aa0a6" stroke-width="3"/>'
            '<path d="M70,64 v14 l-4,6 v22" fill="none" stroke="#9aa0a6" stroke-width="3"/>'
            '<rect x="34" y="58" width="52" height="8" rx="2" fill="#15803d"/>'
            '<path d="M38,60 v-26 a22,22 0 0 1 44,0 v26 z" fill="#22c55e" stroke="#15803d" stroke-width="2"/>'
            '<ellipse cx="50" cy="32" rx="5" ry="9" fill="#fff" opacity=".5"/>'
            '<text x="38" y="100" style="font:800 13px sans-serif;fill:#d63a3a" text-anchor="end">+ uzun</text>'
            '<text x="82" y="114" style="font:800 13px sans-serif;fill:#2b3331">− kısa</text></svg>')


def parca_buton():
    return ('<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">'
            '<g stroke="#9aa0a6" stroke-width="4" stroke-linecap="round">'
            '<line x1="34" y1="22" x2="34" y2="6"/><line x1="86" y1="22" x2="86" y2="6"/>'
            '<line x1="34" y1="98" x2="34" y2="114"/><line x1="86" y1="98" x2="86" y2="114"/></g>'
            '<rect x="20" y="20" width="80" height="80" rx="6" fill="#2b3035" stroke="#0f1113" stroke-width="2"/>'
            '<circle cx="60" cy="60" r="26" fill="#3b82f6" stroke="#0f1113" stroke-width="2"/>'
            '<circle cx="60" cy="60" r="16" fill="none" stroke="#000" stroke-opacity=".25" stroke-width="2"/>'
            '<path d="M34,10 L86,110" stroke="#eab308" stroke-width="3" stroke-dasharray="6 5"/></svg>')


def parca_direnc(bant, w=150):
    s = (f'<svg viewBox="0 0 {w} 40" xmlns="http://www.w3.org/2000/svg">'
         f'<line x1="0" y1="20" x2="{w}" y2="20" stroke="#9aa0a6" stroke-width="3"/>')
    x, ww, h = w / 2 - 45, 90, 24
    s += f'<rect x="{x}" y="8" width="{ww}" height="{h}" rx="6" fill="#e9d9b8" stroke="#7a5b2e" stroke-width="1.2"/>'
    pos = [9, 17, 25, 41] if len(bant) == 4 else [8, 15, 22, 29, 42]
    for p, b in zip(pos, bant):
        s += f'<rect x="{x+p*ww/52}" y="8" width="{4*ww/52}" height="{h}" fill="{BANT[b]}"/>'
    return s + '</svg>'
