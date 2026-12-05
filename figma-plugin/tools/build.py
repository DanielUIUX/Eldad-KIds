"""Construiește figma-plugin/code.js = imaginile (base64) + src/main.js.

Imaginile vin din proiect (site/public/eldad-kids) și, pentru Shop, din eldadshop.ro.
Rulează cu un Python care are Pillow și resvg-py:
    python -m venv .venv && .venv/bin/pip install pillow resvg-py
    .venv/bin/python figma-plugin/tools/build.py
"""
import base64
import io
import json
import pathlib
import urllib.parse
import urllib.request

import resvg_py
from PIL import Image

ROOT = pathlib.Path(__file__).resolve().parents[2]
PUB = ROOT / "site" / "public" / "eldad-kids"
PLUGIN = ROOT / "figma-plugin"

# Cântece: titlu → copertă YouTube (site/src/data/music.ts)
MUSIC = {
    "Alo, Alo": "n0HTj8DL9X8", "Laudă": "z3_IzGRJJ6s", "Mare și Sfânt": "7Uk7-xA9DGY",
    "În fiecare zi": "-NrmmM4Kiks", "Dorința mea": "A2ZqU9XHbfU", "Lupta de la Gabaon": "qdHkF3lS2FY",
    "Învață de la Iov": "MWnVOY6CNCk", "Veniți copii de pretutindeni": "7zzRrV9M4-U",
    "A frânt temeliile morții": "AGBoKjRfoIQ", "Ce minunat e Dumnezeu": "hYv4p4mSueU", "Azi mă închin": "fOm5SpZdsE4",
}
# Povești: titlu → ilustrație (site/src/data/stories.ts)
STORIES = {
    "David și uriașul Goliat": "povesti/v1/lumina-din-fereastra.svg",
    "Daniel în groapa cu lei": "povesti/v1/painea-impartita.svg",
    "Isus potolește furtuna": "povesti/v1/cand-ploaia-nu-se-oprea.svg",
    "Samuel Îl ascultă pe Dumnezeu": "povesti/v1/curajul-adevarului.svg",
    "Isus hrănește mulțimea": "povesti/v1/painea-impartita.svg",
    "Zacheu și întâlnirea cu Isus": "povesti/v1/lumina-din-fereastra.svg",
}
# Serii: titlu → ilustrație (site/src/data/shows.ts)
SHOWS = {
    "Clubul Curajului": "emisiuni/v1/clubul-curajului.svg",
    "Biblia pentru mine": "emisiuni/v1/biblia-pentru-mine.svg",
    "Cântăm împreună": "emisiuni/v1/cantam-impreuna.svg",
    "Întrebări mari pentru oameni mici": "emisiuni/v1/intrebari-mari.svg",
    "Misiunea de azi": "emisiuni/v1/misiunea-de-azi.svg",
    "Familia mea": "emisiuni/v1/familia-mea.svg",
}
# Evenimente: titlu → ilustrație (site/src/data/events.ts)
EVENTS = {
    "Zi de bucurie Eldad Kids": "events/v1/zi-de-bucurie.svg",
    "Cântăm împreună LIVE": "events/v1/cantam-impreuna.svg",
    "O zi cu sens": "events/v1/o-zi-cu-sens.svg",
    "Tabăra Curaj": "events/v1/tabara-curaj.svg",
}
# Video: titlu → copertă YouTube 16:9 (site/src/data/songs.ts)
VIDEOS = {
    "Samuel": "0OsPfCCujFs", "Daniel în Babilon": "Rbr-fvpQUis",
    "Cu toată inima": "O2WlUjPBMPc", "Sunt doar un copil": "0YbhOZSBHYU",
}
SHOP_API = "https://eldadshop.ro/wp-json/wc/store/v1/products?category=77&per_page=8"


def jpeg_b64(im, quality=80):
    if im.mode in ("RGBA", "LA", "P"):
        im = im.convert("RGBA")
        bg = Image.new("RGB", im.size, (255, 255, 255))
        bg.paste(im, mask=im.split()[-1])
        im = bg
    buf = io.BytesIO()
    im.convert("RGB").save(buf, "JPEG", quality=quality, optimize=True)
    return base64.b64encode(buf.getvalue()).decode()


def square(im, size):
    w, h = im.size
    s = min(w, h)
    im = im.crop(((w - s) // 2, (h - s) // 2, (w - s) // 2 + s, (h - s) // 2 + s))
    return im.resize((size, size), Image.LANCZOS)


def render_svg(rel, width=720):
    png = bytes(resvg_py.svg_to_bytes(svg_path=str(PUB / rel), width=width))
    return Image.open(io.BytesIO(png))


def main():
    assets, titles = {}, {}
    for title, vid in MUSIC.items():
        key = "music/" + vid
        assets[key] = jpeg_b64(square(Image.open(PUB / "music" / f"{vid}.jpg"), 360), 78)
        titles[title] = {"key": key, "mode": "FILL"}
    for title, vid in VIDEOS.items():
        key = "video/" + vid
        im = Image.open(PUB / "music" / f"{vid}.jpg").convert("RGB")
        im.thumbnail((640, 360))
        assets[key] = jpeg_b64(im, 80)
        titles[title] = {"key": key, "mode": "FILL"}
    for group in (STORIES, SHOWS, EVENTS):
        for title, rel in group.items():
            if rel not in assets:
                assets[rel] = jpeg_b64(render_svg(rel))
            titles[title] = {"key": rel, "mode": "FILL"}
    # Ilustrațiile reale ale poveștilor (acuarele), pentru jocuri: cheile „ill/<nume>”
    for f in sorted((PUB / "povesti" / "ilustratii").glob("*.jpg")):
        im = Image.open(f).convert("RGB")
        im.thumbnail((720, 720))
        assets["ill/" + f.stem] = jpeg_b64(im, 80)
    req = urllib.request.Request(SHOP_API, headers={"User-Agent": "eldad-kids-figma-plugin-build"})
    products = json.load(urllib.request.urlopen(req, timeout=30))
    for p in products:
        if not p.get("images"):
            continue
        name = p["name"].replace("&#8211;", "–").replace("- ", "– ").strip()
        url = urllib.parse.quote(p["images"][0]["thumbnail"], safe=":/?&=%")
        data = urllib.request.urlopen(urllib.request.Request(url, headers={"User-Agent": "eldad-kids-figma-plugin-build"}), timeout=30).read()
        im = Image.open(io.BytesIO(data))
        im.thumbnail((300, 400))
        key = "shop/" + str(p["id"])
        assets[key] = jpeg_b64(im, 80)
        # potrivire după începutul numelui (ex. „Heidi”, „Cel mai bun dintre toți”)
        titles["shop:" + name.split("–")[0].strip()] = {"key": key, "mode": "FIT"}

    header = (
        "// FIȘIER GENERAT de tools/build.py – nu edita direct; editează src/main.js.\n"
        f"const ASSETS = {json.dumps(assets)};\n"
        f"const ASSET_TITLES = {json.dumps(titles, ensure_ascii=False)};\n"
    )
    main_js = (PLUGIN / "src" / "main.js").read_text()
    (PLUGIN / "code.js").write_text(header + main_js)
    size_kb = (PLUGIN / "code.js").stat().st_size // 1024
    print(f"{len(assets)} imagini, {len(titles)} titluri, code.js = {size_kb} KB")
    print("Titluri shop:", [t for t in titles if t.startswith("shop:")])


if __name__ == "__main__":
    main()
