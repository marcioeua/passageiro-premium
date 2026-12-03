"""Coloca 2 <Figure> num post: substitui os PhotoSlot existentes (remove os que sobrarem)
ou, sem PhotoSlot, insere antes dos títulos indicados.
Uso: python3 apply.py <slug> <arquivo-com-2-figures> [título-âncora-1] [título-âncora-2]"""
import re, sys
from pathlib import Path
slug, figfile = sys.argv[1], sys.argv[2]; anchors = sys.argv[3:]
p = Path(__file__).resolve().parents[2] / "src" / "content" / "blog" / f"{slug}.mdx"; s = p.read_text()
figs = [l.strip() for l in Path(figfile).read_text().splitlines() if l.strip().startswith("<Figure")]
assert len(figs) == 2, figs
imp_fig = "import Figure from '../../components/Figure.astro';"
s = s.replace("import PhotoSlot from '../../components/PhotoSlot.astro';\n", "")
if imp_fig not in s:
    # depois do último import do topo, ou logo após o frontmatter
    m = list(re.finditer(r"^import .*;$", s, flags=re.M))
    if m: s = s[:m[-1].end()] + "\n" + imp_fig + s[m[-1].end():]
    else:
        end = s.index("\n---\n", 4) + 5; s = s[:end] + "\n" + imp_fig + "\n" + s[end:]
for fig in figs:
    s = s.replace("\n\n" + fig, "")
slots = list(re.finditer(r"^<PhotoSlot[^\n]*/>\n", s, flags=re.M))
for m in reversed(slots):
    s = s[:m.start()] + s[m.end():]
# Cada foto entra logo depois do primeiro parágrafo da seção indicada
for fig, a in zip(figs, anchors):
    i = s.index(a)
    j = s.index("\n\n", s.index("\n\n", i) + 2)
    # Se o parágrafo apresenta uma lista ou tabela (termina com ":"), a foto vai depois do bloco seguinte
    def last_block(pos):
        return s[:pos].rstrip().rsplit("\n\n", 1)[-1]
    # Pula subtítulos e parágrafos que apresentam lista ou tabela (terminam com ":")
    while last_block(j).endswith(":") or last_block(j).startswith("#"):
        j = s.index("\n\n", j + 2)
    s = s[:j] + "\n\n" + fig + s[j:]
s = re.sub(r"\n{3,}", "\n\n", s); p.write_text(s)
print(slug, "ok:", len(slots), "espaços removidos, 2 fotos inseridas")
