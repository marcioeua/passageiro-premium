"""Busca fotos livres no Wikimedia Commons e monta uma prancha numerada para escolha.

Uso: python3 commons.py "<busca>" <pasta-saida> [quantidade]
Gera <pasta>/cands.json (metadados) e <pasta>/sheet.jpg (miniaturas numeradas).
"""
import io, json, re, sys, urllib.parse, urllib.request
from pathlib import Path
from PIL import Image, ImageDraw

UA = "PassageiroPremiumBlog/1.0 (https://www.passageiropremium.com; contato@passageiropremium.com)"
OK_LICENSES = re.compile(r"^(CC BY(-SA)? [0-9.]+|CC0|Public domain|PD.*)$", re.I)

def get(url):
    import time, urllib.error
    for attempt in range(8):
        try:
            req = urllib.request.Request(url, headers={"User-Agent": UA})
            with urllib.request.urlopen(req, timeout=30) as r:
                return r.read()
        except urllib.error.HTTPError as e:
            if e.code != 429 or attempt == 7:
                raise
            time.sleep(10 * (attempt + 1))  # o Commons pede pausas cada vez maiores

def strip(html):
    return re.sub(r"<[^>]+>", "", html or "").strip()

def search(query, n=8):
    params = {
        "action": "query", "format": "json", "generator": "search", "gsrsearch": f"{query} filetype:bitmap",
        "gsrnamespace": "6", "gsrlimit": "40", "prop": "imageinfo",
        "iiprop": "url|size|mime|extmetadata", "iiurlwidth": "1920",
    }
    data = json.loads(get("https://commons.wikimedia.org/w/api.php?" + urllib.parse.urlencode(params)))
    out = []
    for p in sorted(data.get("query", {}).get("pages", {}).values(), key=lambda p: p.get("index", 0)):
        ii = (p.get("imageinfo") or [{}])[0]
        meta = ii.get("extmetadata", {})
        lic = meta.get("LicenseShortName", {}).get("value", "")
        if ii.get("mime") != "image/jpeg" or ii.get("width", 0) < 1400 or ii.get("width", 0) < ii.get("height", 1) or ii.get("width", 0) > 2.1 * ii.get("height", 1):
            continue
        if not OK_LICENSES.match(lic.strip()):
            continue
        out.append({
            "title": p["title"], "page": ii.get("descriptionurl"), "thumb": ii.get("thumburl"),
            "license": lic.strip(), "artist": strip(meta.get("Artist", {}).get("value", ""))[:80] or "Autor desconhecido",
        })
        if len(out) >= n:
            break
    return out

def sheet(cands, dest):
    tiles = []
    for i, c in enumerate(cands):
        img = None
        # Miniaturas: uma tentativa só por tamanho, sem esperas longas (o limite do Commons é rígido aqui)
        for size in ("330px-", "250px-", "500px-"):
            try:
                req = urllib.request.Request(re.sub(r"/[0-9]+px-", "/" + size, c["thumb"]), headers={"User-Agent": UA})
                with urllib.request.urlopen(req, timeout=20) as r:
                    img = Image.open(io.BytesIO(r.read())).convert("RGB")
                break
            except Exception:
                continue
        if img is None:
            img = Image.new("RGB", (480, 320), "gray")
        img.thumbnail((480, 320))
        tile = Image.new("RGB", (480, 340), "white"); tile.paste(img, (0, 20))
        ImageDraw.Draw(tile).text((6, 3), f"#{i}  {c['license']}", fill="black")
        tiles.append(tile)
    cols = 4; rows = (len(tiles) + cols - 1) // cols or 1
    out = Image.new("RGB", (cols * 480, rows * 340), "white")
    for i, t in enumerate(tiles):
        out.paste(t, ((i % cols) * 480, (i // cols) * 340))
    out.save(dest, quality=80)

if __name__ == "__main__":
    q, folder = sys.argv[1], Path(sys.argv[2]); n = int(sys.argv[3]) if len(sys.argv) > 3 else 8
    folder.mkdir(parents=True, exist_ok=True)
    cands = search(q, n)
    (folder / "cands.json").write_text(json.dumps(cands, ensure_ascii=False, indent=1))
    sheet(cands, folder / "sheet.jpg")
    print(f"{len(cands)} candidatas para '{q}'")
