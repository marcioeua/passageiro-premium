"""Baixa a candidata escolhida do Commons para public/fotos/<slug>/<nome>.jpg e imprime o <Figure> pronto.

Uso: python3 pick.py <pasta-candidatas> <índice> <slug> <nome> "<alt/legenda>"
"""
import json, subprocess, sys, time, urllib.request
from pathlib import Path

UA = "PassageiroPremiumBlog/1.0 (https://www.passageiropremium.com; contato@passageiropremium.com)"
REPO = Path("/home/user/passageiro-premium")

folder, idx, slug, name, alt = sys.argv[1], int(sys.argv[2]), sys.argv[3], sys.argv[4], sys.argv[5]
c = json.load(open(Path(folder) / "cands.json"))[idx]
raw = Path(folder) / f"raw-{idx}.jpg"
req = urllib.request.Request(c["thumb"], headers={"User-Agent": UA})
for n in range(8):
    try:
        raw.write_bytes(urllib.request.urlopen(req, timeout=60).read()); break
    except Exception:
        if n == 7: raise
        time.sleep(15 * (n + 1))
dest = REPO / "public" / "fotos" / slug / f"{name}.jpg"
subprocess.run(["python3", str(REPO / "scripts" / "preparar-foto.py"), str(raw), str(dest)], check=True, capture_output=True)
artist = c["artist"].replace('"', "'")
print(f'<Figure src="/fotos/{slug}/{name}.jpg" alt="{alt}" credit="{artist}" license="{c["license"]}" source="{c["page"]}" />')
