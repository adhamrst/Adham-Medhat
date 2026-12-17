"""Regenerate the credential rail previews with Python, Pillow and Node.js."""
import json
import subprocess
from pathlib import Path

from PIL import Image, ImageOps

root = Path(__file__).resolve().parents[1]
images = subprocess.check_output([
    "node", "--import", "tsx", "--input-type=module", "-e",
    "import { CREDENTIALS } from './src/data/credentialsData.ts';"
    "console.log(JSON.stringify(CREDENTIALS.map(item => item.image)))",
], cwd=root)
output = root / "public/images/credential-thumbs"
output.mkdir(exist_ok=True)
for url in sorted(set(json.loads(images))):
    path = root / "public" / url.lstrip("/")
    with Image.open(path) as image:
        preview = ImageOps.fit(image, (96, 72), method=Image.Resampling.LANCZOS)
        preview.save(output / path.name, "WEBP", quality=72, method=6)
