"""Prepara uma foto do autor para o blog.

Redimensiona para no máximo 1600 px de largura, corrige a rotação do celular,
remove todos os metadados (incluindo a localização GPS) e salva em JPEG.

Uso: python3 scripts/preparar-foto.py <foto-original> public/fotos/<post>/<nome>.jpg
"""
import sys
from pathlib import Path

from PIL import Image, ImageOps

MAX_WIDTH = 1600


def main(src: str, dest: str) -> None:
    img = ImageOps.exif_transpose(Image.open(src)).convert("RGB")
    if img.width > MAX_WIDTH:
        img = img.resize((MAX_WIDTH, round(img.height * MAX_WIDTH / img.width)), Image.LANCZOS)
    out = Path(dest)
    out.parent.mkdir(parents=True, exist_ok=True)
    # Sem exif=..., o Pillow não grava nenhum metadado no arquivo novo
    img.save(out, "JPEG", quality=82, optimize=True, progressive=True)
    print(f"{out} ({img.width}x{img.height}, {out.stat().st_size // 1024} KB)")


if __name__ == "__main__":
    if len(sys.argv) != 3:
        sys.exit(__doc__)
    main(sys.argv[1], sys.argv[2])
