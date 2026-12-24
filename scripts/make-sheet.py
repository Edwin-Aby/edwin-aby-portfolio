"""Make the very small pictures for the red contact sheet on the media home page, from public/thumbs.

Usage: python scripts/make-sheet.py     (run it after adding a film or a photo series)
"""
import pathlib
from PIL import Image, ImageOps

PUBLIC = pathlib.Path(__file__).resolve().parent.parent / "public"
(PUBLIC / "sheet").mkdir(exist_ok=True)
total = 0
for source in sorted((PUBLIC / "thumbs").glob("*.webp")):
    picture = Image.open(source).convert("L")
    picture.thumbnail((640, 230), Image.LANCZOS)
    # Printed in the site's red here, so phones do not have to blend 46 pictures while scrolling.
    picture = ImageOps.colorize(picture, "black", "#ee3b22")
    target = PUBLIC / "sheet" / source.name
    picture.save(target, quality=60, method=6)
    total += target.stat().st_size
print(len(list((PUBLIC / "sheet").glob("*.webp"))), "pictures,", total // 1024, "KB in all")
