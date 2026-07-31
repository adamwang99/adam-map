#!/usr/bin/env python3
from pathlib import Path

from PIL import Image, ImageDraw, ImageFilter


PROJECT_ROOT = Path(__file__).resolve().parent.parent
SOURCE = PROJECT_ROOT / "assets" / "brand" / "adam-map-logo-v3.png"
CHROMA = PROJECT_ROOT / "assets" / "brand" / "adam-map-logo-v3-chroma.png"


def recolor_a_to_yellow(image: Image.Image) -> Image.Image:
    pixels = image.load()
    width, height = image.size
    for y in range(height):
        for x in range(width):
            r, g, b, a = pixels[x, y]
            if a == 0:
                continue
            # The Adam "A" and map fold are bright cyan/blue. The dark navy
            # background is intentionally below this brightness threshold.
            if max(r, g, b) > 115 and b > r + 35 and g > r + 10:
                brightness = max(r, g, b) / 255
                # Yellow brand gradient with enough contrast at Chrome icon sizes.
                new_r = int(255 * min(1, 0.88 + brightness * 0.16))
                new_g = int(196 + brightness * 54)
                new_b = int(6 + brightness * 34)
                pixels[x, y] = (new_r, new_g, new_b, a)
    return image


def draw_large_pin(image: Image.Image) -> Image.Image:
    overlay = Image.new("RGBA", image.size, (0, 0, 0, 0))
    shadow = Image.new("RGBA", image.size, (0, 0, 0, 0))
    draw_shadow = ImageDraw.Draw(shadow)
    draw = ImageDraw.Draw(overlay)

    cx, cy = 627, 596
    radius = 136
    tail = (627, 848)
    left_tail = (508, 680)
    right_tail = (746, 680)

    shadow_offset = 14
    shadow_color = (0, 0, 0, 92)
    draw_shadow.ellipse(
        (
            cx - radius + shadow_offset,
            cy - radius + shadow_offset,
            cx + radius + shadow_offset,
            cy + radius + shadow_offset,
        ),
        fill=shadow_color,
    )
    draw_shadow.polygon(
        [
            (left_tail[0] + shadow_offset, left_tail[1] + shadow_offset),
            (right_tail[0] + shadow_offset, right_tail[1] + shadow_offset),
            (tail[0] + shadow_offset, tail[1] + shadow_offset),
        ],
        fill=shadow_color,
    )
    shadow = shadow.filter(ImageFilter.GaussianBlur(10))

    pin_red = (255, 63, 47, 255)
    pin_red_dark = (221, 42, 34, 255)
    draw.ellipse((cx - radius, cy - radius, cx + radius, cy + radius), fill=pin_red)
    draw.polygon([left_tail, right_tail, tail], fill=pin_red)
    draw.ellipse((cx - 88, cy - 90, cx + 98, cy + 96), fill=(255, 88, 53, 235))
    draw.pieslice((cx - radius, cy - radius, cx + radius, cy + radius), 28, 138, fill=(255, 88, 53, 210))
    draw.line([left_tail, tail, right_tail], fill=pin_red_dark, width=8, joint="curve")

    # Bigger, high-contrast map dot.
    draw.ellipse((cx - 64, cy - 64, cx + 64, cy + 64), fill=(255, 244, 191, 255))
    draw.ellipse((cx - 38, cy - 38, cx + 38, cy + 38), fill=(6, 22, 58, 255))

    image.alpha_composite(shadow)
    image.alpha_composite(overlay)
    return image


def main() -> None:
    logo = Image.open(SOURCE).convert("RGBA")
    logo = recolor_a_to_yellow(logo)
    logo = draw_large_pin(logo)
    logo.save(SOURCE, optimize=True)
    logo.save(CHROMA, optimize=True)
    print(f"Updated yellow Adam Map logo: {SOURCE}")


if __name__ == "__main__":
    main()
