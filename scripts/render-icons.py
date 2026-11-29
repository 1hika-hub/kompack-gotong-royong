"""Render the tracked launcher assets from Kompi's small-size mark. Requires Pillow and resvg-py."""

from functools import cache
from io import BytesIO
from pathlib import Path

from PIL import Image
from resvg_py import svg_to_bytes

ROOT = Path(__file__).resolve().parents[1]
PUBLIC = ROOT / "public"
DESKTOP = ROOT / "src-tauri/icons"
ANDROID = ROOT / "android/app/src/main/res"
MARK = (ROOT / "src/assets/kompi-mark.svg").read_text(encoding="utf-8")
INK = "#171717"


def tile(scale, background):
    margin = 32 * (1 - scale)
    return (
        '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">\n'
        f'{background}\n<g transform="translate({margin:g} {margin:g}) scale({scale:g})">\n'
        f'{MARK.strip()}\n</g>\n</svg>\n'
    )


rounded = tile(0.84, f'<rect width="64" height="64" rx="14" fill="{INK}"/>')
full = tile(0.84, f'<rect width="64" height="64" fill="{INK}"/>')
maskable = tile(0.64, f'<rect width="64" height="64" fill="{INK}"/>')
circle = tile(0.76, f'<circle cx="32" cy="32" r="32" fill="{INK}"/>')
foreground = tile(0.50, "")


@cache
def master(svg):
    return Image.open(BytesIO(svg_to_bytes(svg_string=svg, width=1024, height=1024))).convert("RGBA")


def save(svg, size, path, opaque=False):
    icon = master(svg).resize((size, size), Image.Resampling.LANCZOS)
    (icon.convert("RGB") if opaque else icon).save(path)


(PUBLIC / "favicon.svg").write_text(rounded, encoding="utf-8")
for size in (192, 512):
    save(rounded, size, PUBLIC / f"icon-{size}.png")
save(full, 180, PUBLIC / "apple-touch-icon.png", opaque=True)
save(maskable, 512, PUBLIC / "icon-maskable-512.png", opaque=True)

for density, size in (("mdpi", 48), ("hdpi", 72), ("xhdpi", 96), ("xxhdpi", 144), ("xxxhdpi", 192)):
    folder = ANDROID / f"mipmap-{density}"
    save(rounded, size, folder / "ic_launcher.png")
    save(circle, size, folder / "ic_launcher_round.png")
    save(foreground, size * 108 // 48, folder / "ic_launcher_foreground.png")

for size in (30, 44, 71, 89, 107, 142, 150, 284, 310):
    save(rounded, size, DESKTOP / f"Square{size}x{size}Logo.png")
for size in (32, 64, 128):
    save(rounded, size, DESKTOP / f"{size}x{size}.png")
save(rounded, 50, DESKTOP / "StoreLogo.png")
save(rounded, 256, DESKTOP / "128x128@2x.png")
save(rounded, 512, DESKTOP / "icon.png")
master(rounded).save(DESKTOP / "icon.ico", sizes=[(n, n) for n in (16, 24, 32, 48, 64, 256)])
master(rounded).save(DESKTOP / "icon.icns")
