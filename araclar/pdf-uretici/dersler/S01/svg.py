# S01 Işık Theremini - SVG çizimleri
P = 20
X0 = 40
ROWY = {'j': 146, 'i': 166, 'h': 186, 'g': 206, 'f': 226,
        'e': 266, 'd': 286, 'c': 306, 'b': 326, 'a': 346}
NCOL = 30
RENK = {'5V': '#d63a3a', 'GND': '#2b3331', 'A0': '#e8770e', 'A5': '#2f6fd1'}
PARLA = '#fde047'


def cx(c):
    return X0 + (c - 1) * P


def delik(ad):
    return cx(int(ad[1:])), ROWY[ad[0]]


# ---------------------------------------------------------------- parçalar
def ldr(a, b, label=True):
    (x1, y), (x2, _) = delik(a), delik(b)
    m = (x1 + x2) / 2
    s = f'<line x1="{x1}" y1="{y}" x2="{x2}" y2="{y}" stroke="#8a8f8c" stroke-width="2"/>'
    s += f'<circle cx="{x1}" cy="{y}" r="4" fill="#8a8f8c"/><circle cx="{x2}" cy="{y}" r="4" fill="#8a8f8c"/>'
    s += f'<circle cx="{m}" cy="{y}" r="12" fill="#f4e3c1" stroke="#b9925a" stroke-width="1.5"/>'
    s += (f'<path d="M{m-7},{y-6} h14 v3 h-14 v3 h14 v3 h-14 v3 h14" fill="none" '
          f'stroke="#b5452c" stroke-width="1.6"/>')
    if label:
        s += f'<text x="{m}" y="250" class="plbl">LDR</text>'
    return s


def ldr_glow(a, b):
    (x1, y), (x2, _) = delik(a), delik(b)
    return f'<circle cx="{(x1+x2)/2}" cy="{y}" r="22" fill="{PARLA}" opacity=".85"/>'


BANT = {'kah': '#7b4a1e', 'sis': '#151515', 'tur': '#f08c1a', 'alt': '#c9a227',
        'kir': '#d12f2f'}


def direnc_govde(x, y, bantlar, w=52, h=14):
    s = (f'<rect x="{x}" y="{y-h/2}" width="{w}" height="{h}" rx="6" fill="#e9d9b8" '
         f'stroke="#7a5b2e" stroke-width="1.2"/>')
    n = len(bantlar)
    pos = [9, 17, 25, 41] if n == 4 else [8, 15, 22, 29, 42]
    for p, b in zip(pos, bantlar):
        s += f'<rect x="{x+p*w/52}" y="{y-h/2}" width="{4*w/52}" height="{h}" fill="{BANT[b]}"/>'
    return s


def direnc(a, b, label=True):
    (x1, y), (x2, _) = delik(a), delik(b)
    s = f'<line x1="{x1}" y1="{y}" x2="{x2}" y2="{y}" stroke="#8a8f8c" stroke-width="2"/>'
    s += f'<circle cx="{x1}" cy="{y}" r="4" fill="#8a8f8c"/><circle cx="{x2}" cy="{y}" r="4" fill="#8a8f8c"/>'
    s += direnc_govde((x1 + x2) / 2 - 26, y, ['kah', 'sis', 'tur', 'alt'])
    if label:
        s += f'<text x="{(x1+x2)/2}" y="250" class="plbl">10 kΩ</text>'
    return s


def direnc_glow(a, b):
    (x1, y), (x2, _) = delik(a), delik(b)
    return (f'<rect x="{x1-10}" y="{y-15}" width="{x2-x1+20}" height="30" rx="14" '
            f'fill="{PARLA}" opacity=".85"/>')


def buzzer(arti, eksi, label=True):
    (x1, y), (x2, _) = delik(arti), delik(eksi)
    m = (x1 + x2) / 2
    s = f'<circle cx="{x1}" cy="{y}" r="4.5" fill="#d63a3a"/><circle cx="{x2}" cy="{y}" r="4.5" fill="#8a8f8c"/>'
    s += f'<circle cx="{m}" cy="{y}" r="18" fill="#1d2224" stroke="#000" stroke-width="1"/>'
    s += f'<circle cx="{m}" cy="{y}" r="5" fill="#3a4245"/>'
    s += f'<text x="{x1}" y="{y-9}" class="arti">+</text>'
    if label:
        s += f'<text x="{m}" y="250" class="plbl">buzzer</text>'
    return s


def buzzer_glow(arti, eksi):
    (x1, y), (x2, _) = delik(arti), delik(eksi)
    return f'<rect x="{x1-12}" y="{y-26}" width="{x2-x1+24}" height="52" rx="24" fill="{PARLA}" opacity=".85"/>'


def kablo(pin, hedef):
    x, y = delik(hedef)
    r = RENK[pin]
    s = f'<line x1="{x}" y1="38" x2="{x}" y2="{y}" stroke="{r}" stroke-width="4.5" stroke-linecap="round"/>'
    s += f'<circle cx="{x}" cy="{y}" r="5.5" fill="{r}" stroke="#fff" stroke-width="1.5"/>'
    s += f'<rect x="{x-19}" y="14" width="38" height="24" rx="7" fill="{r}"/>'
    s += f'<text x="{x}" y="31" class="tag">{pin}</text>'
    return s


def kablo_glow(pin, hedef):
    x, y = delik(hedef)
    return (f'<line x1="{x}" y1="26" x2="{x}" y2="{y}" stroke="{PARLA}" stroke-width="16" '
            f'stroke-linecap="round" opacity=".9"/>')


# Bütün devre, adım numaralarıyla
DEVRE = [
    (1, lambda: ldr('g8', 'g10'), lambda: ldr_glow('g8', 'g10')),
    (2, lambda: direnc('h10', 'h14'), lambda: direnc_glow('h10', 'h14')),
    (3, lambda: buzzer('g19', 'g22'), lambda: buzzer_glow('g19', 'g22')),
    (4, lambda: kablo('5V', 'j8'), lambda: kablo_glow('5V', 'j8')),
    (4, lambda: kablo('A0', 'j10'), lambda: kablo_glow('A0', 'j10')),
    (4, lambda: kablo('GND', 'j14'), lambda: kablo_glow('GND', 'j14')),
    (5, lambda: kablo('A5', 'j19'), lambda: kablo_glow('A5', 'j19')),
    (5, lambda: kablo('GND', 'j22'), lambda: kablo_glow('GND', 'j22')),
]
KULLANILAN = {8, 10, 14, 19, 22}

STYLE = ('<style>.cn{font:600 9px sans-serif;fill:#8a938e;text-anchor:middle}'
         '.cnb{font:800 11px sans-serif;fill:#1f2a44;text-anchor:middle}'
         '.rl{font:600 10px sans-serif;fill:#8a938e;text-anchor:middle}'
         '.plbl{font:700 10px sans-serif;fill:#4b5563;text-anchor:middle}'
         '.tag{font:800 12px sans-serif;fill:#fff;text-anchor:middle}'
         '.arti{font:900 13px sans-serif;fill:#d63a3a;text-anchor:middle}</style>')


def tahta():
    s = '<rect x="12" y="70" width="636" height="350" rx="12" fill="#eef1ec" stroke="#cfd6cd"/>'
    # üst raylar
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
        if c % 6:  # ray delikleri 5'li gruplar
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
    """adim=None: bütün devre. adim=n: n'den öncekiler soluk, n parlak, sonrası yok."""
    g = []
    for st, ciz, glow in DEVRE:
        if adim is None:
            g.append(ciz())
        elif st < adim:
            g.append(f'<g opacity=".32">{ciz()}</g>')
        elif st == adim:
            g.append(glow())
    on = [ciz() for st, ciz, glow in DEVRE if adim is not None and st == adim]
    # etiketler: sadece çizilen parçaların
    body = ''.join(g) + ''.join(on)
    if not label:
        body = body.replace('class="plbl"', 'class="plbl" visibility="hidden"')
    return (f'<svg viewBox="0 0 660 428" xmlns="http://www.w3.org/2000/svg">{STYLE}'
            f'{tahta()}{body}</svg>')


# ---------------------------------------------------------------- Arduino pinleri
def arduino_pinleri():
    s = ('<svg viewBox="0 0 700 250" xmlns="http://www.w3.org/2000/svg">'
         '<style>.pl{font:700 11px sans-serif;fill:#e8f6f6;text-anchor:middle}'
         '.ttl{font:800 12px sans-serif;fill:#bfe6e6;letter-spacing:2px;text-anchor:middle}'
         '.tag{font:800 13px sans-serif;fill:#fff;text-anchor:middle}'
         '.nt{font:600 12px sans-serif;fill:#374151}</style>')
    # kart (alt kısmı)
    s += '<rect x="10" y="0" width="680" height="128" rx="10" fill="#0f7c86"/>'
    s += '<rect x="10" y="0" width="680" height="10" fill="#0f7c86"/>'
    s += '<text x="200" y="40" class="ttl">POWER</text><text x="530" y="40" class="ttl">ANALOG IN</text>'
    s += '<text x="22" y="24" style="font:600 11px sans-serif;fill:#bfe6e6">USB girişi bu tarafta (solda)  ←</text>'
    guc = ['', 'IOREF', 'RESET', '3.3V', '5V', 'GND', 'GND', 'Vin']
    analog = ['A0', 'A1', 'A2', 'A3', 'A4', 'A5']
    pins = [(60 + i * 40, n) for i, n in enumerate(guc)] + [(430 + i * 40, n) for i, n in enumerate(analog)]
    s += '<rect x="40" y="92" width="320" height="30" rx="3" fill="#16191a"/>'
    s += '<rect x="410" y="92" width="240" height="30" rx="3" fill="#16191a"/>'
    kullan = {4: '5V', 5: 'GND', 6: 'GND', 8: 'A0', 13: 'A5'}
    hedef = {4: 'j8', 5: 'j14', 6: 'j22', 8: 'j10', 13: 'j19'}
    for i, (x, n) in enumerate(pins):
        s += f'<text x="{x}" y="80" class="pl">{n}</text>'
        if i in kullan:
            r = RENK[kullan[i]]
            s += f'<rect x="{x-17}" y="64" width="34" height="62" rx="6" fill="none" stroke="{PARLA}" stroke-width="3"/>'
            s += f'<rect x="{x-6}" y="101" width="12" height="12" fill="{r}" stroke="#fff" stroke-width="1"/>'
            s += f'<line x1="{x}" y1="113" x2="{x}" y2="168" stroke="{r}" stroke-width="4" stroke-linecap="round"/>'
            s += f'<rect x="{x-20}" y="168" width="40" height="24" rx="7" fill="{r}"/>'
            s += f'<text x="{x}" y="185" class="tag">{kullan[i]}</text>'
            s += f'<text x="{x}" y="212" class="nt" text-anchor="middle">→ {hedef[i]}</text>'
        else:
            s += f'<rect x="{x-5}" y="102" width="10" height="10" fill="#3b4144"/>'
    s += ('<text x="350" y="240" class="nt" text-anchor="middle">Altta yazan delik, kablonun breadboard\'da '
          'takılacağı yer (örn. 5V → j8).</text>')
    return s + '</svg>'


# ---------------------------------------------------------------- şema
def sema():
    s = ('<svg viewBox="0 0 640 300" xmlns="http://www.w3.org/2000/svg">'
         '<style>.t{font:700 13px sans-serif;fill:#1f2a44}.k{font:600 11px sans-serif;fill:#4b5563}'
         '.tag{font:800 12px sans-serif;fill:#fff;text-anchor:middle}</style>')

    def tag(x, y, txt, r):
        return (f'<rect x="{x-20}" y="{y-12}" width="40" height="24" rx="7" fill="{r}"/>'
                f'<text x="{x}" y="{y+4.5}" class="tag">{txt}</text>')

    def gnd(x, y):
        return (f'<line x1="{x-14}" y1="{y}" x2="{x+14}" y2="{y}" stroke="#2b3331" stroke-width="2.5"/>'
                f'<line x1="{x-9}" y1="{y+6}" x2="{x+9}" y2="{y+6}" stroke="#2b3331" stroke-width="2.5"/>'
                f'<line x1="{x-4}" y1="{y+12}" x2="{x+4}" y2="{y+12}" stroke="#2b3331" stroke-width="2.5"/>')

    X = 150
    s += tag(X, 28, '5V', RENK['5V'])
    s += f'<line x1="{X}" y1="40" x2="{X}" y2="70" stroke="#d63a3a" stroke-width="2.5"/>'
    # LDR sembolü
    s += f'<rect x="{X-11}" y="70" width="22" height="50" rx="3" fill="#fff" stroke="#1f2a44" stroke-width="2"/>'
    s += f'<circle cx="{X}" cy="95" r="30" fill="none" stroke="#1f2a44" stroke-width="1.5"/>'
    for dy in (78, 96):
        s += (f'<line x1="{X-64}" y1="{dy-14}" x2="{X-36}" y2="{dy+2}" stroke="#e0a800" stroke-width="2.2"/>'
              f'<path d="M{X-36},{dy+2} l-9,-1 l5,-7 z" fill="#e0a800"/>')
    s += f'<text x="{X+40}" y="92" class="t">LDR</text><text x="{X+40}" y="108" class="k">ışıkta direnci düşer</text>'
    s += f'<line x1="{X}" y1="120" x2="{X}" y2="170" stroke="#1f2a44" stroke-width="2.5"/>'
    s += f'<circle cx="{X}" cy="150" r="5" fill="#e8770e"/>'
    s += f'<line x1="{X}" y1="150" x2="{X+70}" y2="150" stroke="#e8770e" stroke-width="2.5"/>'
    s += tag(X + 92, 150, 'A0', RENK['A0'])
    s += f'<text x="{X+118}" y="146" class="k">Arduino buradaki</text><text x="{X+118}" y="160" class="k">gerilimi ölçer</text>'
    s += f'<rect x="{X-11}" y="170" width="22" height="50" rx="3" fill="#fff" stroke="#1f2a44" stroke-width="2"/>'
    s += f'<text x="{X-26}" y="200" class="t" text-anchor="end">10 kΩ</text>'
    s += f'<line x1="{X}" y1="220" x2="{X}" y2="252" stroke="#2b3331" stroke-width="2.5"/>'
    s += gnd(X, 252)
    s += f'<text x="{X+22}" y="262" class="k">GND</text>'
    # buzzer kolu
    B = 490
    s += tag(B, 28, 'A5', RENK['A5'])
    s += f'<line x1="{B}" y1="40" x2="{B}" y2="96" stroke="#2f6fd1" stroke-width="2.5"/>'
    s += f'<text x="{B+10}" y="92" class="k" fill="#d63a3a">+</text>'
    s += f'<path d="M{B-24},{132} a24,24 0 0 1 48,0 z" fill="#fff" stroke="#1f2a44" stroke-width="2"/>'
    s += f'<line x1="{B}" y1="96" x2="{B}" y2="108" stroke="#1f2a44" stroke-width="2.5"/>'
    s += f'<line x1="{B-24}" y1="132" x2="{B+24}" y2="132" stroke="#1f2a44" stroke-width="2"/>'
    s += f'<text x="{B+34}" y="122" class="t">pasif buzzer</text>'
    s += f'<line x1="{B}" y1="132" x2="{B}" y2="252" stroke="#2b3331" stroke-width="2.5"/>'
    s += gnd(B, 252)
    s += f'<text x="{B+22}" y="262" class="k">GND</text>'
    s += ('<text x="320" y="292" class="k" text-anchor="middle">Solda ölçen devre (gerilim bölücü), '
          'sağda ses çıkaran devre. İkisi sadece Arduino\'nun içinden haberleşir.</text>')
    return s + '</svg>'


# ---------------------------------------------------------------- parça kartları
def parca_ldr():
    return ('<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">'
            '<line x1="52" y1="62" x2="52" y2="116" stroke="#9aa0a6" stroke-width="3"/>'
            '<line x1="68" y1="62" x2="68" y2="116" stroke="#9aa0a6" stroke-width="3"/>'
            '<circle cx="60" cy="40" r="28" fill="#f4e3c1" stroke="#b9925a" stroke-width="2"/>'
            '<path d="M44,26 h32 v7 h-32 v7 h32 v7 h-32 v7 h32" fill="none" stroke="#b5452c" stroke-width="3"/>'
            '</svg>')


def parca_direnc(bant, w=150):
    return (f'<svg viewBox="0 0 {w} 40" xmlns="http://www.w3.org/2000/svg">'
            f'<line x1="0" y1="20" x2="{w}" y2="20" stroke="#9aa0a6" stroke-width="3"/>'
            + direnc_govde(w / 2 - 45, 20, bant, w=90, h=24) + '</svg>')


def parca_buzzer(pasif=True):
    if pasif:
        ic = ('<circle cx="60" cy="56" r="40" fill="#1d2224"/>'
              '<circle cx="60" cy="56" r="30" fill="#2f8f4e"/>'
              '<path d="M40,50 h12 v12 h10 M70,44 v20 h-8" stroke="#c9a227" stroke-width="2" fill="none"/>'
              '<circle cx="46" cy="56" r="4" fill="#d9d9d9"/><circle cx="74" cy="56" r="4" fill="#d9d9d9"/>')
        alt = 'Altı açık: yeşil kart görünür'
    else:
        ic = ('<circle cx="60" cy="56" r="40" fill="#1d2224"/>'
              '<circle cx="60" cy="56" r="30" fill="#111"/>'
              '<circle cx="46" cy="56" r="4" fill="#d9d9d9"/><circle cx="74" cy="56" r="4" fill="#d9d9d9"/>')
        alt = 'Altı kapalı: siyah, düz'
    return (f'<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">{ic}'
            f'<text x="60" y="114" style="font:700 10px sans-serif;fill:#374151" text-anchor="middle">{alt}</text></svg>')
