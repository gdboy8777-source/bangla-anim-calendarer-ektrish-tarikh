#!/usr/bin/env python3
"""Create a labeled JPEG contact sheet from rendered PNG/JPG stills."""
import glob
import math
import os
import sys
from PIL import Image, ImageDraw


def main():
    if len(sys.argv) < 3:
        print("Usage: contact_sheet.py <input_dir_or_glob> <output_jpg> [cols] [tile_width]", file=sys.stderr)
        sys.exit(2)

    src = sys.argv[1]
    out_jpg = sys.argv[2]
    cols = int(sys.argv[3]) if len(sys.argv) > 3 else 3
    tile_w = int(sys.argv[4]) if len(sys.argv) > 4 else 640

    if os.path.isdir(src):
        paths = sorted(
            p for p in glob.glob(os.path.join(src, "*"))
            if p.lower().endswith((".png", ".jpg", ".jpeg"))
        )
    else:
        paths = sorted(glob.glob(src))

    if not paths:
        print("contact_sheet: no images found", file=sys.stderr)
        sys.exit(1)

    sample = Image.open(paths[0])
    aspect = sample.height / float(sample.width)
    tile_h = int(round(tile_w * aspect))
    label_h = 28
    pad = 12

    rows = math.ceil(len(paths) / float(cols))
    sheet_w = cols * tile_w + (cols + 1) * pad
    sheet_h = rows * (tile_h + label_h) + (rows + 1) * pad

    sheet = Image.new("RGB", (sheet_w, sheet_h), (24, 24, 28))
    draw = ImageDraw.Draw(sheet)

    for idx, p in enumerate(paths):
        r = idx // cols
        c = idx % cols
        x = pad + c * (tile_w + pad)
        y = pad + r * (tile_h + label_h + pad)
        im = Image.open(p).convert("RGB").resize((tile_w, tile_h), Image.Resampling.LANCZOS)
        sheet.paste(im, (x, y))
        label = os.path.basename(p)
        draw.rectangle([x, y + tile_h, x + tile_w, y + tile_h + label_h], fill=(38, 38, 44))
        draw.text((x + 8, y + tile_h + 6), label, fill=(235, 235, 235))

    sheet.save(out_jpg, "JPEG", quality=88, optimize=True)
    print(f"contact_sheet: images={len(paths)} size={sheet_w}x{sheet_h} out={out_jpg}")


if __name__ == "__main__":
    main()
