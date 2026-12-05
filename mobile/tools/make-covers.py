"""Generează ilustrațiile de copertă pentru poveștile Eldad Kids (SVG, 1200x900).

Stil: plat, rotunjit, prietenos pentru copii, în paleta Eldad Kids.
Rulare (din folderul mobile): python3 tools/make-covers.py ../site/public/eldad-kids/povesti/coperti
"""
import math
import os
import sys

OUT = sys.argv[1]
os.makedirs(OUT, exist_ok=True)

INK = "#17171D"
SKIN = ["#F2C6A0", "#E0A97E", "#C98B62"]
PINK = "#F70A63"
CHEEK = "#FF8FB1"


def svg(title, bg_from, bg_to, body):
    return f"""<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="900" viewBox="0 0 1200 900" fill="none">
<title>{title}</title>
<defs>
  <linearGradient id="bg" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0%" stop-color="{bg_from}"/>
    <stop offset="100%" stop-color="{bg_to}"/>
  </linearGradient>
</defs>
<rect width="1200" height="900" fill="url(#bg)"/>
{body}
</svg>
"""


def face(hx, hy, r, mood="happy", eyes_closed=False, look=0):
    s = r / 48
    out = []
    ex = 16 * s
    if eyes_closed:
        for dx in (-ex, ex):
            out.append(
                f'<path d="M{hx+dx-7*s} {hy-2*s} q{7*s} {6*s} {14*s} 0" stroke="{INK}" stroke-width="{4*s}" stroke-linecap="round"/>'
            )
    else:
        for dx in (-ex, ex):
            out.append(f'<circle cx="{hx+dx+look*s}" cy="{hy-2*s}" r="{5.5*s}" fill="{INK}"/>')
            out.append(f'<circle cx="{hx+dx+look*s+1.8*s}" cy="{hy-4*s}" r="{1.8*s}" fill="#fff"/>')
    for dx in (-26 * s, 26 * s):
        out.append(f'<circle cx="{hx+dx}" cy="{hy+12*s}" r="{8*s}" fill="{CHEEK}" opacity=".45"/>')
    if mood == "happy":
        out.append(
            f'<path d="M{hx-12*s} {hy+16*s} q{12*s} {13*s} {24*s} 0" stroke="{INK}" stroke-width="{4*s}" stroke-linecap="round"/>'
        )
    elif mood == "o":
        out.append(f'<ellipse cx="{hx}" cy="{hy+20*s}" rx="{6*s}" ry="{8*s}" fill="{INK}"/>')
    elif mood == "grumpy":
        out.append(
            f'<path d="M{hx-12*s} {hy+22*s} q{12*s} {-7*s} {24*s} 0" stroke="{INK}" stroke-width="{4*s}" stroke-linecap="round"/>'
        )
        for dx, sgn in ((-ex, 1), (ex, -1)):
            out.append(
                f'<path d="M{hx+dx-9*s} {hy-16*s+sgn*-3*s} L{hx+dx+9*s} {hy-16*s+sgn*3*s}" stroke="{INK}" stroke-width="{4*s}" stroke-linecap="round"/>'
            )
    return "\n".join(out)


def person(
    cx,
    gy,
    s,
    skin,
    robe,
    hair,
    pose="down",
    beard=None,
    mood="happy",
    eyes_closed=False,
    sash=None,
    hair_style="short",
    look=0,
):
    """Un personaj în picioare. gy = linia solului, s = scara."""
    r = 48 * s
    hx, hy = cx, gy - 300 * s
    o = [f'<ellipse cx="{cx}" cy="{gy+4*s}" rx="{96*s}" ry="{14*s}" fill="#17171D" opacity=".14"/>']
    arm_w = 24 * s
    sh_y = hy + 92 * s
    # brațul din spate (ca să stea sub corp)
    if pose == "pray":
        pass
    # corpul (roba)
    o.append(
        f'<path d="M{cx-24*s} {hy+40*s} Q{cx-62*s} {hy+62*s} {cx-66*s} {hy+110*s} L{cx-88*s} {gy} '
        f'Q{cx} {gy+14*s} {cx+88*s} {gy} L{cx+66*s} {hy+110*s} Q{cx+62*s} {hy+62*s} {cx+24*s} {hy+40*s} Z" fill="{robe}"/>'
    )
    # umbra din dreapta a robei
    o.append(
        f'<path d="M{cx+30*s} {hy+60*s} Q{cx+62*s} {hy+70*s} {cx+66*s} {hy+110*s} L{cx+88*s} {gy} Q{cx+60*s} {gy+8*s} {cx+40*s} {gy+6*s} Z" fill="#000" opacity=".08"/>'
    )
    if sash:
        o.append(
            f'<path d="M{cx-74*s} {gy-150*s} Q{cx} {gy-138*s} {cx+74*s} {gy-150*s} L{cx+76*s} {gy-128*s} Q{cx} {gy-116*s} {cx-76*s} {gy-128*s} Z" fill="{sash}"/>'
        )

    def arm(x1, y1, x2, y2, hand=True):
        a = f'<path d="M{x1} {y1} L{x2} {y2}" stroke="{robe}" stroke-width="{arm_w}" stroke-linecap="round"/>'
        a += f'<path d="M{x1} {y1} L{x2} {y2}" stroke="#000" stroke-opacity=".06" stroke-width="{arm_w}" stroke-linecap="round"/>'
        if hand:
            a += f'<circle cx="{x2}" cy="{y2}" r="{13*s}" fill="{skin}"/>'
        return a

    if pose == "down":
        o.append(arm(cx - 56 * s, sh_y, cx - 78 * s, gy - 125 * s))
        o.append(arm(cx + 56 * s, sh_y, cx + 78 * s, gy - 125 * s))
    elif pose == "raise":  # mâna dreaptă ridicată
        o.append(arm(cx - 56 * s, sh_y, cx - 78 * s, gy - 125 * s))
        o.append(arm(cx + 56 * s, sh_y, cx + 128 * s, hy - 38 * s))
    elif pose == "both_up":
        o.append(arm(cx - 56 * s, sh_y, cx - 120 * s, hy - 30 * s))
        o.append(arm(cx + 56 * s, sh_y, cx + 120 * s, hy - 30 * s))
    elif pose == "pray":
        o.append(arm(cx - 52 * s, sh_y, cx - 6 * s, hy + 150 * s, hand=False))
        o.append(arm(cx + 52 * s, sh_y, cx + 6 * s, hy + 150 * s, hand=False))
        o.append(
            f'<path d="M{cx-11*s} {hy+164*s} Q{cx} {hy+112*s} {cx+11*s} {hy+164*s} Z" fill="{skin}"/>'
        )
    elif pose == "hold":  # ține ceva în față, cu ambele mâini
        o.append(arm(cx - 56 * s, sh_y, cx - 30 * s, gy - 150 * s))
        o.append(arm(cx + 56 * s, sh_y, cx + 30 * s, gy - 150 * s))
    elif pose == "sling":
        o.append(arm(cx - 56 * s, sh_y, cx - 96 * s, gy - 150 * s))
        o.append(arm(cx + 56 * s, sh_y, cx + 110 * s, hy - 70 * s))

    # gâtul și capul
    o.append(f'<rect x="{cx-14*s}" y="{hy+30*s}" width="{28*s}" height="{24*s}" rx="{8*s}" fill="{skin}"/>')
    if hair_style == "long":
        o.append(
            f'<path d="M{hx-r*1.02} {hy} Q{hx-r*1.1} {hy+r*1.25} {hx-r*0.55} {hy+r*1.2} L{hx+r*0.55} {hy+r*1.2} Q{hx+r*1.1} {hy+r*1.25} {hx+r*1.02} {hy} Z" fill="{hair}"/>'
        )
    o.append(f'<circle cx="{hx}" cy="{hy}" r="{r}" fill="{skin}"/>')
    # urechi
    for dx in (-r, r):
        o.append(f'<circle cx="{hx+dx*0.98}" cy="{hy+4*s}" r="{9*s}" fill="{skin}"/>')
    if beard:
        o.append(
            f'<path d="M{hx-r*0.95} {hy+2*s} Q{hx-r*0.9} {hy+r*1.35} {hx} {hy+r*1.42} Q{hx+r*0.9} {hy+r*1.35} {hx+r*0.95} {hy+2*s} '
            f'Q{hx+r*0.6} {hy+r*0.55} {hx} {hy+r*0.62} Q{hx-r*0.6} {hy+r*0.55} {hx-r*0.95} {hy+2*s} Z" fill="{beard}"/>'
        )
    # părul (o calotă pe creștet, cu breton)
    o.append(
        f'<path d="M{hx-r*1.04} {hy-2*s} Q{hx-r*1.08} {hy-r*1.22} {hx} {hy-r*1.16} Q{hx+r*1.08} {hy-r*1.22} {hx+r*1.04} {hy-2*s} '
        f'Q{hx+r*0.7} {hy-r*0.62} {hx+r*0.2} {hy-r*0.6} Q{hx-r*0.2} {hy-r*0.38} {hx-r*0.55} {hy-r*0.62} Q{hx-r*0.85} {hy-r*0.5} {hx-r*1.04} {hy-2*s} Z" fill="{hair}"/>'
    )
    o.append(face(hx, hy + (6 * s if beard else 0), r, mood, eyes_closed, look))
    return "\n".join(o), (hx, hy, r)


def kneeling(cx, gy, s, skin, robe, hair, beard=None):
    """Un personaj îngenuncheat, rugându-se (Daniel)."""
    r = 48 * s
    hx, hy = cx, gy - 215 * s
    o = [f'<ellipse cx="{cx}" cy="{gy+4*s}" rx="{110*s}" ry="{14*s}" fill="#17171D" opacity=".18"/>']
    o.append(
        f'<path d="M{cx-26*s} {hy+40*s} Q{cx-66*s} {hy+64*s} {cx-70*s} {hy+112*s} L{cx-110*s} {gy} Q{cx} {gy+10*s} {cx+96*s} {gy} L{cx+70*s} {hy+112*s} Q{cx+64*s} {hy+62*s} {cx+26*s} {hy+40*s} Z" fill="{robe}"/>'
    )
    o.append(f'<path d="M{cx-52*s} {hy+90*s} L{cx-4*s} {hy+150*s}" stroke="{robe}" stroke-width="{24*s}" stroke-linecap="round"/>')
    o.append(f'<path d="M{cx+52*s} {hy+90*s} L{cx+4*s} {hy+150*s}" stroke="{robe}" stroke-width="{24*s}" stroke-linecap="round"/>')
    o.append(f'<path d="M{cx-17*s} {hy+170*s} Q{cx-12*s} {hy+104*s} {cx} {hy+98*s} Q{cx+12*s} {hy+104*s} {cx+17*s} {hy+170*s} Z" fill="{skin}"/>')
    o.append(f'<path d="M{cx} {hy+104*s} L{cx} {hy+168*s}" stroke="#000" stroke-opacity=".15" stroke-width="{2.5*s}"/>')
    o.append(f'<rect x="{cx-14*s}" y="{hy+30*s}" width="{28*s}" height="{24*s}" rx="{8*s}" fill="{skin}"/>')
    o.append(f'<circle cx="{hx}" cy="{hy}" r="{r}" fill="{skin}"/>')
    for dx in (-r, r):
        o.append(f'<circle cx="{hx+dx*0.98}" cy="{hy+4*s}" r="{9*s}" fill="{skin}"/>')
    if beard:
        o.append(
            f'<path d="M{hx-r*0.95} {hy+2*s} Q{hx-r*0.9} {hy+r*1.3} {hx} {hy+r*1.38} Q{hx+r*0.9} {hy+r*1.3} {hx+r*0.95} {hy+2*s} Q{hx+r*0.6} {hy+r*0.55} {hx} {hy+r*0.62} Q{hx-r*0.6} {hy+r*0.55} {hx-r*0.95} {hy+2*s} Z" fill="{beard}"/>'
        )
    o.append(
        f'<path d="M{hx-r*1.04} {hy-2*s} Q{hx-r*1.08} {hy-r*1.22} {hx} {hy-r*1.16} Q{hx+r*1.08} {hy-r*1.22} {hx+r*1.04} {hy-2*s} Q{hx+r*0.7} {hy-r*0.62} {hx+r*0.2} {hy-r*0.6} Q{hx-r*0.2} {hy-r*0.38} {hx-r*0.55} {hy-r*0.62} Q{hx-r*0.85} {hy-r*0.5} {hx-r*1.04} {hy-2*s} Z" fill="{hair}"/>'
    )
    o.append(face(hx, hy + 6 * s, r, "happy", eyes_closed=True))
    return "\n".join(o)


def sun(x, y, r, color="#FFD65A", rays=True):
    o = [f'<circle cx="{x}" cy="{y}" r="{r*1.6}" fill="{color}" opacity=".25"/>', f'<circle cx="{x}" cy="{y}" r="{r}" fill="{color}"/>']
    return "\n".join(o)


def cloud(x, y, s, color="#FFFFFF", op=1):
    return (
        f'<g opacity="{op}"><circle cx="{x}" cy="{y}" r="{40*s}" fill="{color}"/><circle cx="{x+50*s}" cy="{y-18*s}" r="{52*s}" fill="{color}"/>'
        f'<circle cx="{x+108*s}" cy="{y}" r="{40*s}" fill="{color}"/><rect x="{x}" y="{y}" width="{108*s}" height="{40*s}" fill="{color}"/></g>'
    )


def hills(colors, base=900):
    out = []
    for i, (c, top) in enumerate(colors):
        out.append(f'<path d="M0 {top} Q300 {top-70} 600 {top-10} T1200 {top-30} L1200 {base} L0 {base} Z" fill="{c}"/>')
    return "\n".join(out)


def stars(points, color="#FFF6D6"):
    out = []
    for x, y, r in points:
        out.append(
            f'<path d="M{x} {y-r} L{x+r*0.3} {y-r*0.3} L{x+r} {y} L{x+r*0.3} {y+r*0.3} L{x} {y+r} L{x-r*0.3} {y+r*0.3} L{x-r} {y} L{x-r*0.3} {y-r*0.3} Z" fill="{color}"/>'
        )
    return "\n".join(out)


# ---------- 1. David și uriașul Goliat ----------
def david():
    b = []
    b.append(sun(560, 150, 62))
    b.append(cloud(90, 150, 1, op=0.9))
    b.append(cloud(700, 90, 0.7, op=0.8))
    b.append(hills([("#B9A6FF", 640), ("#9B84F5", 720)]))
    b.append('<path d="M0 760 Q600 720 1200 770 L1200 900 L0 900 Z" fill="#7E61F2"/>')
    # Goliat: uriaș, cu coif, suliță și scut
    g, (gx, gy_, gr) = person(840, 820, 1.9, SKIN[1], "#8A8F9C", "#4A3424", pose="down", beard="#4A3424", mood="grumpy", sash="#C8A24A")
    b.append('<g>')
    # sulița
    b.append('<path d="M1010 120 L1000 820" stroke="#6B4A2B" stroke-width="16" stroke-linecap="round"/>')
    b.append('<path d="M1010 70 L1032 130 L988 130 Z" fill="#B8BDC8"/>')
    b.append(g)
    # coiful
    b.append(f'<path d="M{gx-gr*1.12} {gy_-6} Q{gx-gr*1.1} {gy_-gr*1.45} {gx} {gy_-gr*1.4} Q{gx+gr*1.1} {gy_-gr*1.45} {gx+gr*1.12} {gy_-6} Z" fill="#C8A24A"/>')
    b.append(f'<path d="M{gx-10} {gy_-gr*1.4} Q{gx} {gy_-gr*1.95} {gx+60} {gy_-gr*1.75} Q{gx+20} {gy_-gr*1.55} {gx+10} {gy_-gr*1.4} Z" fill="{PINK}"/>')
    # scutul
    b.append('<circle cx="690" cy="560" r="78" fill="#C8A24A"/><circle cx="690" cy="560" r="56" fill="#E1C26B"/><circle cx="690" cy="560" r="14" fill="#C8A24A"/>')
    b.append("</g>")
    # David: mic, cu praștia
    d, (dx, dy, dr) = person(330, 820, 0.95, SKIN[0], "#FFC720", "#7A4A1E", pose="sling", sash="#F70A63", look=4)
    b.append('<g>' + d + "</g>")
    # praștia și piatra în zbor
    b.append(f'<path d="M{dx+104} {dy-66} Q{dx+150} {dy-150} {dx+210} {dy-110}" stroke="#6B4A2B" stroke-width="5" fill="none" stroke-linecap="round"/>')
    b.append('<circle cx="560" cy="300" r="16" fill="#8A8F9C"/>')
    b.append('<path d="M470 330 Q500 315 540 305" stroke="#fff" stroke-width="6" stroke-linecap="round" opacity=".8"/>')
    b.append('<path d="M480 350 Q505 338 535 330" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".6"/>')
    # oile lui David
    for x, y, sc in ((110, 800, 1.0), (205, 830, 0.85)):
        g_ = [f'<g transform="translate({x} {y}) scale({sc})">']
        g_.append('<rect x="-30" y="8" width="10" height="34" rx="5" fill="#3A3240"/><rect x="18" y="8" width="10" height="34" rx="5" fill="#3A3240"/>')
        for cx_, cy_, r_ in ((-30, -6, 22), (-8, -18, 24), (16, -14, 24), (34, 0, 20), (6, 6, 26), (-22, 10, 20)):
            g_.append(f'<circle cx="{cx_}" cy="{cy_}" r="{r_}" fill="#FFFFFF"/>')
        g_.append('<ellipse cx="-50" cy="-10" rx="18" ry="22" fill="#3A3240"/><circle cx="-56" cy="-14" r="3.5" fill="#fff"/><ellipse cx="-38" cy="-26" rx="9" ry="5" fill="#3A3240"/>')
        g_.append("</g>")
        b.append("".join(g_))
    return svg("David și uriașul Goliat", "#E9E2FF", "#CFC2FF", "\n".join(b))


# ---------- 2. Daniel în groapa cu lei ----------
def lion(x, y, s, flip=False):
    sgn = -1 if flip else 1
    o = [f'<g transform="translate({x} {y}) scale({sgn*s} {s})">']
    o.append('<ellipse cx="80" cy="40" rx="120" ry="52" fill="#E3A43C"/>')
    o.append('<path d="M190 40 Q240 10 250 60" stroke="#E3A43C" stroke-width="14" stroke-linecap="round" fill="none"/><circle cx="252" cy="62" r="14" fill="#A8641E"/>')
    o.append('<ellipse cx="20" cy="88" rx="34" ry="16" fill="#E3A43C"/><ellipse cx="130" cy="88" rx="34" ry="16" fill="#E3A43C"/>')
    # coama
    for i in range(14):
        a = i / 14 * 2 * math.pi
        o.append(f'<circle cx="{-40+math.cos(a)*62}" cy="{-10+math.sin(a)*62}" r="30" fill="#A8641E"/>')
    o.append('<circle cx="-40" cy="-10" r="58" fill="#F0B95A"/>')
    o.append('<circle cx="-62" cy="-20" r="6" fill="#17171D"/><circle cx="-18" cy="-20" r="6" fill="#17171D"/>')
    o.append('<path d="M-50 4 L-30 4 L-40 16 Z" fill="#6B3A1A"/>')
    o.append('<path d="M-52 22 q12 10 24 0" stroke="#17171D" stroke-width="4" stroke-linecap="round" fill="none"/>')
    o.append('<circle cx="-80" cy="8" r="9" fill="#FF8FB1" opacity=".4"/><circle cx="0" cy="8" r="9" fill="#FF8FB1" opacity=".4"/>')
    o.append("</g>")
    return "\n".join(o)


def daniel():
    b = []
    # peretele de piatră al gropii
    b.append('<path d="M0 0 H1200 V900 H0 Z" fill="#8B6A4A"/>')
    for i, (x, y, w, h) in enumerate([(60, 120, 200, 90), (300, 60, 240, 100), (600, 120, 200, 80), (860, 70, 260, 110), (40, 320, 180, 90), (980, 300, 180, 100)]):
        b.append(f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="30" fill="#9C7A57"/>')
    # deschiderea de sus și lumina îngerului
    b.append('<ellipse cx="600" cy="0" rx="300" ry="120" fill="#FFF6D6"/>')
    b.append('<path d="M420 0 L780 0 L960 900 L240 900 Z" fill="#FFF6D6" opacity=".35"/>')
    b.append(stars([(520, 60, 14), (690, 50, 10), (600, 110, 8)], "#FFC720"))
    b.append('<path d="M0 720 Q600 680 1200 730 L1200 900 L0 900 Z" fill="#6E5238"/>')
    b.append(lion(250, 690, 1.05))
    b.append(lion(960, 700, 1.0, flip=True))
    k = kneeling(600, 820, 1.25, SKIN[1], "#7E61F2", "#3A2416", beard="#3A2416")
    b.append('<g>' + k + "</g>")
    return svg("Daniel în groapa cu lei", "#FFF2C7", "#FFE08A", "\n".join(b))


# ---------- 3. Isus potolește furtuna ----------
def storm():
    b = []
    # jumătate cer furtunos, jumătate liniștit cu curcubeu
    b.append('<path d="M0 0 H560 L460 900 H0 Z" fill="#5E6C8A"/>')
    b.append(cloud(40, 140, 1.4, "#3F4A63"))
    b.append(cloud(260, 220, 1.1, "#4A5672"))
    b.append('<path d="M240 260 L200 360 L240 360 L190 470" stroke="#FFD65A" stroke-width="12" stroke-linecap="round" stroke-linejoin="round" fill="none"/>')
    for i, c in enumerate(["#F70A63", "#FFC720", "#75CC7F", "#1FC6DD", "#7E61F2"]):
        r = 520 - i * 34
        b.append(f'<path d="M{1180-r} 520 A{r} {r} 0 0 1 {1180+r} 520" stroke="{c}" stroke-width="30" fill="none" opacity=".85"/>')
    b.append(sun(1060, 150, 60))
    # marea
    b.append('<path d="M0 600 Q100 520 200 600 T400 600 T600 600 T800 620 T1000 610 T1200 615 L1200 900 L0 900 Z" fill="#1FC6DD"/>')
    b.append('<path d="M0 680 Q80 630 160 680 T320 680 T480 690 T640 700 T800 700 T960 700 T1200 705 L1200 900 L0 900 Z" fill="#0B8DA1"/>')
    # barca
    b.append('<g>')
    b.append('<path d="M330 640 L470 400 L470 640 Z" fill="#FFFDF8"/>')
    b.append('<path d="M470 410 L640 640 L470 640 Z" fill="#FFEFAE"/>')
    b.append('<path d="M468 380 L468 660" stroke="#6B4A2B" stroke-width="12" stroke-linecap="round"/>')
    p1, _ = person(560, 690, 0.9, SKIN[1], "#FFFDF8", "#3A2416", pose="raise", beard="#3A2416", sash="#F70A63")
    b.append(p1)
    p2, _ = person(380, 690, 0.7, SKIN[0], "#7E61F2", "#7A4A1E", pose="down", mood="o", beard="#7A4A1E")
    b.append(p2)
    b.append('<path d="M240 660 Q300 760 470 770 Q640 760 720 660 Z" fill="#A8641E"/>')
    b.append('<path d="M262 690 Q470 720 700 690" stroke="#8B4E14" stroke-width="8" fill="none"/>')
    b.append("</g>")
    # lumina din mâna lui Isus
    b.append(stars([(700, 330, 18), (750, 290, 11), (690, 270, 8)], "#FFF6D6"))
    return svg("Isus potolește furtuna", "#DDF7FA", "#BDEFF4", "\n".join(b))


# ---------- 4. Samuel Îl ascultă pe Dumnezeu ----------
def samuel():
    b = []
    b.append('<rect width="1200" height="900" fill="#2B2350"/>')
    b.append('<circle cx="980" cy="160" r="70" fill="#FFF6D6"/><circle cx="1010" cy="140" r="64" fill="#2B2350"/>')
    b.append(stars([(150, 110, 12), (300, 200, 8), (520, 90, 10), (720, 180, 7), (860, 80, 9), (1110, 300, 8), (420, 260, 6)]))
    # fereastra templului și lampa
    b.append('<path d="M120 900 L120 420 Q120 340 200 340 L360 340 Q440 340 440 420 L440 900 Z" fill="#3D3270"/>')
    b.append('<rect x="250" y="520" width="60" height="140" rx="12" fill="#C8A24A"/><path d="M280 470 Q300 500 280 520 Q260 500 280 470 Z" fill="#FFC720"/>')
    b.append('<circle cx="280" cy="495" r="70" fill="#FFC720" opacity=".18"/>')
    # patul
    b.append('<rect x="520" y="660" width="560" height="90" rx="30" fill="#E1D8FF"/>')
    b.append('<rect x="520" y="740" width="30" height="100" rx="10" fill="#6B4A2B"/><rect x="1050" y="740" width="30" height="100" rx="10" fill="#6B4A2B"/>')
    b.append('<rect x="560" y="620" width="140" height="60" rx="26" fill="#FFFDF8"/>')
    # Samuel, ridicat în capul oaselor, ascultând
    s, (hx, hy, r) = person(760, 820, 1.0, SKIN[0], "#F70A63", "#7A4A1E", pose="raise", mood="o", look=-4)
    b.append('<g>' + s + "</g>")
    b.append('<path d="M640 700 Q800 640 1060 700 L1060 760 L640 760 Z" fill="#FFD4E4"/>')
    # „vocea”: raze de lumină care vin de sus
    for i, a in enumerate([-0.35, -0.15, 0.05]):
        x2 = 600 + math.sin(a) * 600
        b.append(f'<path d="M{hx-30} {hy-60} L{x2} 0" stroke="#FFF6D6" stroke-width="{16-i*4}" stroke-linecap="round" opacity="{.35-i*.08}"/>')
    b.append(f'<path d="M{hx-90} {hy-40} q-20 -30 0 -60 M{hx-120} {hy-30} q-30 -45 0 -90" stroke="#FFF6D6" stroke-width="8" stroke-linecap="round" fill="none" opacity=".8"/>')
    return svg("Samuel Îl ascultă pe Dumnezeu", "#2B2350", "#3D3270", "\n".join(b))


# ---------- 5. Isus hrănește mulțimea ----------
def fish(x, y, s, color="#1FC6DD"):
    return (
        f'<g transform="translate({x} {y}) scale({s})"><ellipse cx="0" cy="0" rx="46" ry="24" fill="{color}"/>'
        f'<path d="M40 0 L76 -22 L76 22 Z" fill="{color}"/><circle cx="-24" cy="-6" r="5" fill="#17171D"/></g>'
    )


def bread(x, y, s):
    return (
        f'<g transform="translate({x} {y}) scale({s})"><ellipse cx="0" cy="0" rx="50" ry="30" fill="#D9963F"/>'
        f'<path d="M-24 -12 q8 10 0 20 M0 -16 q8 12 0 26 M24 -12 q8 10 0 20" stroke="#B57426" stroke-width="5" stroke-linecap="round" fill="none"/></g>'
    )


def bread_fish():
    b = []
    b.append(sun(160, 150, 60))
    b.append(cloud(820, 120, 0.9, op=0.9))
    b.append(hills([("#B7E6A6", 600), ("#8FD38A", 680)]))
    # mulțimea, departe, pe deal
    for i in range(16):
        x = 60 + i * 72
        y = 610 + (i % 3) * 14
        c = ["#F70A63", "#7E61F2", "#1FC6DD", "#FFC720"][i % 4]
        b.append(f'<circle cx="{x}" cy="{y}" r="14" fill="{SKIN[i%3]}"/><path d="M{x-16} {y+48} Q{x} {y+8} {x+16} {y+48} Z" fill="{c}"/>')
    b.append('<path d="M0 760 Q600 720 1200 770 L1200 900 L0 900 Z" fill="#75CC7F"/>')
    # Isus, cu mâinile ridicate, binecuvântând
    j, _ = person(820, 840, 1.15, SKIN[1], "#FFFDF8", "#3A2416", pose="both_up", beard="#3A2416", sash="#F70A63")
    b.append('<g>' + j + "</g>")
    # băiatul cu coșul
    k, _ = person(390, 840, 0.85, SKIN[0], "#1FC6DD", "#7A4A1E", pose="hold", look=4)
    b.append('<g>' + k + "</g>")
    # coșul cu 5 pâini și 2 pești
    b.append('<g transform="translate(0 86)">')
    b.append(bread(330, 590, 0.55) + bread(390, 584, 0.55) + bread(450, 590, 0.55) + bread(360, 568, 0.5) + bread(420, 568, 0.5))
    b.append(fish(335, 556, 0.5) + fish(440, 552, 0.5, "#FFC720"))
    b.append('<path d="M290 600 L490 600 L470 700 Q390 720 310 700 Z" fill="#C8873A"/>')
    b.append('<path d="M300 630 H480 M306 660 H474" stroke="#A46A26" stroke-width="7"/>')
    b.append('<path d="M286 600 H494" stroke="#A46A26" stroke-width="12" stroke-linecap="round"/>')
    b.append("</g>")
    b.append(stars([(620, 360, 16), (680, 300, 10), (580, 290, 8)], "#FFC720"))
    return svg("Isus hrănește mulțimea", "#FFF6D6", "#FFEFAE", "\n".join(b))


# ---------- 6. Zacheu și întâlnirea cu Isus ----------
def zacheu():
    b = []
    b.append(sun(1060, 140, 56))
    b.append(cloud(120, 130, 0.9, op=0.9))
    b.append(hills([("#CFC2FF", 640)]))
    # casele din Ierihon
    for x, h, c in [(620, 170, "#FFFDF8"), (760, 130, "#FFEFAE"), (880, 190, "#FFD4E4")]:
        b.append(f'<rect x="{x}" y="{640-h}" width="120" height="{h}" rx="10" fill="{c}"/><rect x="{x+40}" y="{640-h+40}" width="40" height="40" rx="8" fill="#7E61F2" opacity=".5"/>')
    b.append('<path d="M0 760 Q600 720 1200 770 L1200 900 L0 900 Z" fill="#9B84F5"/>')
    # sicomorul
    b.append('<path d="M330 840 Q350 600 310 420 L370 420 Q400 600 410 840 Z" fill="#8B5A2B"/>')
    b.append('<path d="M350 520 Q440 470 520 440" stroke="#8B5A2B" stroke-width="30" stroke-linecap="round" fill="none"/>')
    for x, y, r in [(260, 300, 120), (400, 240, 140), (540, 320, 120), (330, 400, 100), (480, 410, 100)]:
        b.append(f'<circle cx="{x}" cy="{y}" r="{r}" fill="#75CC7F"/>')
    for x, y, r in [(300, 280, 60), (450, 220, 70), (520, 350, 50)]:
        b.append(f'<circle cx="{x}" cy="{y}" r="{r}" fill="#8FD38A"/>')
    # Zacheu, pe creangă, uitându-se în jos
    z, _ = person(500, 470, 0.62, SKIN[1], "#F70A63", "#3A2416", pose="raise", beard="#3A2416", look=5)
    b.append('<g>' + z + "</g>")
    # Isus, jos, privind în sus și chemându-l
    j, _ = person(860, 860, 1.1, SKIN[1], "#FFFDF8", "#3A2416", pose="raise", beard="#3A2416", sash="#7E61F2", look=-5)
    b.append('<g>' + j + "</g>")
    b.append(stars([(700, 420, 14), (740, 380, 9)], "#FFC720"))
    return svg("Zacheu și întâlnirea cu Isus", "#EEE9FF", "#E1D8FF", "\n".join(b))


COVERS = {
    "david-si-goliat": david,
    "daniel-in-groapa-cu-lei": daniel,
    "isus-potoleste-furtuna": storm,
    "samuel-aude-glasul-lui-dumnezeu": samuel,
    "isus-hraneste-cinci-mii-de-oameni": bread_fish,
    "zacheu-se-schimba": zacheu,
}

for slug, fn in COVERS.items():
    with open(os.path.join(OUT, f"{slug}.svg"), "w") as f:
        f.write(fn())
print("ok", len(COVERS))
