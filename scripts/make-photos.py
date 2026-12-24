"""Prepare a photo series for the site: upright, at most 2400px wide, no hidden camera or location data.

python scripts/make-photos.py SLUG first.jpg second.jpg ...
The first photograph is the cover. Prints the `photos` lines for src/data/work.ts.
To add to a series that already exists, start with --from and the next free number: --from 13 SLUG extra.jpg ...
"""
import sys
from pathlib import Path
from PIL import Image, ImageOps

arguments = sys.argv[1:]
first = int(arguments.pop(1)) if arguments[0] == "--from" else 1
slug, *files = arguments[1:] if first > 1 else arguments
root = Path(__file__).resolve().parent.parent / "public"
folder = root / "photos" / slug
folder.mkdir(parents=True, exist_ok=True)
for number, name in enumerate(files, first):
    photo = ImageOps.exif_transpose(Image.open(name)).convert("RGB")
    photo.thumbnail((2400, 1800), Image.LANCZOS)
    photo.save(folder / f"{number:02}.jpg", quality=85, optimize=True, progressive=True)
    print(f"  [{photo.width} / {photo.height}, \"\"{f', {number}' if first > 1 else ''}],")
    if number == 1:
        photo.thumbnail((420, 420), Image.LANCZOS)
        photo.save(root / "video-thumbs" / f"{slug}.webp", quality=74)
