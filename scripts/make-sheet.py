"""Make the very small pictures for the red contact sheet on the media home page, from public/thumbs.

Usage: python scripts/make-sheet.py     (run it after adding a film or a photo series)
"""
import pathlib
from PIL import Image

PUBLIC = pathlib.Path(__file__).resolve().parent.parent / "public"
(PUBLIC / "sheet").mkdir(exist_ok=True)
total = 0
for source in sorted((PUBLIC / "thumbs").glob("*.webp")):
    picture = Image.open(source).convert("L")  # the sheet is printed in one colour, so grey is enough
    picture.thumbnail((640, 230), Image.LANCZOS)
    target = PUBLIC / "sheet" / source.name
    picture.save(target, quality=60, method=6)
    total += target.stat().st_size
print(len(list((PUBLIC / "sheet").glob("*.webp"))), "pictures,", total // 1024, "KB in all")
