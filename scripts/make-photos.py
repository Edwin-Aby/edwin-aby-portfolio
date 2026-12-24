"""Prepare a photo series for the site: upright, at most 2400px wide, no hidden camera or location data.

python scripts/make-photos.py SLUG first.jpg second.jpg ...
The first photograph is the cover. Prints the `photos` lines for src/data/work.ts.
"""
import sys
from pathlib import Path
from PIL import Image, ImageOps

slug, *files = sys.argv[1:]
root = Path(__file__).resolve().parent.parent / "public"
folder = root / "photos" / slug
folder.mkdir(parents=True, exist_ok=True)
for number, name in enumerate(files, 1):
    photo = ImageOps.exif_transpose(Image.open(name)).convert("RGB")
    photo.thumbnail((2400, 1800), Image.LANCZOS)
    photo.save(folder / f"{number:02}.jpg", quality=85, optimize=True, progressive=True)
    print(f"  [{photo.width} / {photo.height}, \"\"],")
    if number == 1:
        photo.thumbnail((420, 420), Image.LANCZOS)
        photo.save(root / "video-thumbs" / f"{slug}.webp", quality=74)
