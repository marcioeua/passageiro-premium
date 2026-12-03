"""Roda várias buscas e junta as pranchas de um post numa imagem só.
Uso: python3 batch.py <post> "<busca A>" "<busca B>" ..."""
import subprocess, sys, time
from pathlib import Path
from PIL import Image, ImageDraw
post, queries = sys.argv[1], sys.argv[2:]
sheets = []
for i, q in enumerate(queries):
    folder = f"img/{post}/q{i}"
    if i: time.sleep(4)  # o Commons limita buscas seguidas
    subprocess.run(["python3", str(Path(__file__).with_name("commons.py")), q, folder, "4"], check=True)
    im = Image.open(f"{folder}/sheet.jpg"); lab = Image.new("RGB", (im.width, 24), "#ffd")
    ImageDraw.Draw(lab).text((6, 6), f"q{i}: {q}", fill="black"); sheets += [lab, im]
out = Image.new("RGB", (max(s.width for s in sheets), sum(s.height for s in sheets)), "white"); y = 0
for s in sheets: out.paste(s, (0, y)); y += s.height
out.thumbnail((1600, 4000)); out.save(f"img/{post}/all.jpg", quality=78)
