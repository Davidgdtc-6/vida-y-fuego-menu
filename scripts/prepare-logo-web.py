#!/usr/bin/env python3
"""Prepare the web logo mark for the navbar.

`logoweb.jpg` is the supplied flat red flame on a cream background. The
navbar needs a clean, transparent mark that reads on the liquid-glass bar.
The output keeps the flame's silhouette and renders it in brand red.
"""
from pathlib import Path

import numpy as np
from PIL import Image

ROOT = Path(__file__).resolve().parent.parent
SOURCE = ROOT / "logoweb.jpg"
OUT = ROOT / "public" / "brand"
OUT.mkdir(parents=True, exist_ok=True)

image = Image.open(SOURCE).convert("RGB")
pixels = np.asarray(image).astype(np.float32)
background = np.array([239.5, 231.5, 219.0], dtype=np.float32)

distance = np.linalg.norm(pixels - background, axis=2)
alpha = np.clip((distance - 16.0) / 44.0, 0.0, 1.0)
alpha = (alpha * 255).astype(np.uint8)

ys, xs = np.where(alpha > 24)
if not len(xs):
    raise SystemExit("No flame pixels found in logoweb.jpg")

pad = 12
left = max(0, xs.min() - pad)
right = min(image.width, xs.max() + pad)
top = max(0, ys.min() - pad)
bottom = min(image.height, ys.max() + pad)

# Keep a little breathing room and a tall canvas, matching the flame.
mark_height = 1024
scale = (mark_height - 48) / (bottom - top)
mark_width = max(1, round((right - left) * scale)) + 48

mark = Image.new("RGBA", (mark_width, mark_height), (0, 0, 0, 0))
flame = np.zeros((mark_height, mark_width, 4), dtype=np.uint8)

# Resize the alpha mask and paint it in the brand red.
mask = Image.fromarray(alpha[top:bottom, left:right], mode="L")
mask = mask.resize((mark_width - 48, mark_height - 48), Image.LANCZOS)
mask_pixels = np.asarray(mask)
flame[24 : 24 + mask_pixels.shape[0], 24 : 24 + mask_pixels.shape[1], 0] = 150
flame[24 : 24 + mask_pixels.shape[0], 24 : 24 + mask_pixels.shape[1], 1] = 35
flame[24 : 24 + mask_pixels.shape[0], 24 : 24 + mask_pixels.shape[1], 2] = 26
flame[24 : 24 + mask_pixels.shape[0], 24 : 24 + mask_pixels.shape[1], 3] = mask_pixels

mark = Image.fromarray(flame, mode="RGBA")

# The navbar renders the mark at ~26 px, so a 320 px-tall asset is plenty for
# high-density screens without shipping a 1000 px source.
mark.thumbnail((320, 320), Image.LANCZOS)
mark.save(OUT / "logo-web-flame.png", "PNG", optimize=True)
print("wrote", OUT / "logo-web-flame.png", mark.size)
