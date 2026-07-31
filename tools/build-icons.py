#!/usr/bin/env python3
from pathlib import Path

from PIL import Image


PROJECT_ROOT = Path(__file__).resolve().parent.parent
SOURCE = PROJECT_ROOT / "assets" / "brand" / "adam-map-logo-v3.png"
PUBLIC = PROJECT_ROOT / "public"
SIZES = (16, 32, 48, 128, 256)


def square_with_padding(image: Image.Image, padding_ratio: float = 0.08) -> Image.Image:
    alpha = image.getchannel("A")
    bounds = alpha.getbbox()
    if not bounds:
        raise RuntimeError("Logo source has no visible pixels")

    cropped = image.crop(bounds)
    side = max(cropped.size)
    padding = max(1, round(side * padding_ratio))
    canvas_side = side + padding * 2
    canvas = Image.new("RGBA", (canvas_side, canvas_side), (0, 0, 0, 0))
    x = (canvas_side - cropped.width) // 2
    y = (canvas_side - cropped.height) // 2
    canvas.alpha_composite(cropped, (x, y))
    return canvas


def main() -> None:
    source = Image.open(SOURCE).convert("RGBA")
    master = square_with_padding(source)
    master.save(PUBLIC / "logo-white-and-black.png", optimize=True)

    for size in SIZES:
        icon = master.resize((size, size), Image.Resampling.LANCZOS)
        icon.save(PUBLIC / f"logo-{size}.png", optimize=True)

    action_icon = master.resize((128, 128), Image.Resampling.LANCZOS)
    action_icon.save(PUBLIC / "icon.png", optimize=True)
    print(f"Built Adam Map icons from {SOURCE}")


if __name__ == "__main__":
    main()
