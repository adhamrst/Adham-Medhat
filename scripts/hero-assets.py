"""Regenerate hero assets with Pillow, fonttools and brotli."""
from pathlib import Path

from fontTools import subset
from fontTools.ttLib import TTFont
from PIL import Image

public = Path(__file__).resolve().parents[1] / "public"
fonts = public / "fonts"
for lang, original, name in [
    ("en", "pinyon-script-latin-normal-400", "Adham Medhat"),
    ("ar", "diwani-letter", "أدهم مدحت"),
]:
    font = TTFont(fonts / f"{original}.woff2")
    options = subset.Options()
    options.layout_features = ["*"]
    glyphs = subset.Subsetter(options=options)
    glyphs.populate(text=name)
    glyphs.subset(font)
    font.save(fonts / f"adham-signature-{lang}.woff2")

images = public / "images"
with Image.open(images / "adham-medhat-portrait.webp") as portrait:
    portrait.thumbnail((768, 768), Image.Resampling.LANCZOS)
    portrait.save(images / "adham-medhat-portrait-768.webp", quality=86, method=6)
