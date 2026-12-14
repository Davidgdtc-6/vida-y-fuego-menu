#!/usr/bin/env python3
"""Build web-ready image assets for the Vida & Fuego menu.

Sources live in the supplied photo folders. Output is written to
public/images. Every product gets a 1200px and a 640px WebP.
Hero/ambience images get 1800px and 900px versions.
"""
from pathlib import Path
from PIL import Image, ImageOps, ImageEnhance
import os

ROOT = Path("/Users/davidgdtc/Documents/Work/VIDA & FUEGO")
OUT = ROOT / "public" / "images"
OUT.mkdir(parents=True, exist_ok=True)

FOTOS = ROOT / "fotos menu"
VYF = ROOT / "FOTOS"
MENU = ROOT / "V&F Menu"

def f(n):
    return FOTOS / f"V&F {n}.jpg"

def v(n):
    return VYF / f"VYF 2026 AGOS {n}.jpg"

products = {
    # entradas
    "croquetas": v(7),
    "alitas": f(101),
    "tartare-camarones": f(2),
    "tosta-camarones": v(50),
    "nachos": f(106),
    "quesadillas": f(124),
    "toston-verde": f(82),
    "strip-pollo": v(46),
    # ensaladas
    "kobb": f(1),
    "cesar": f(24),
    # bowls
    "bowl-pollo": f(155),
    "bowl-res": f(153),
    # para compartir
    "shichirin": f(57),
    "paella": f(70),
    "fondue-queso": f(127),
    "fondue-chocolate": f(146),
    # burgers
    "pretzel-bacon": f(115),
    "vida-fuego": f(120),
    # risotto / pastas
    "risotto": v(1),
    "tagliatelle": f(133),
    # carnes
    "pechuga": v(38),
    "cordon-bleu": v(66),
    "lomo-asado": v(58),
    "lomo-camarones": f(62),
    "ribeye": v(42),
    "lomo-fino": v(69),
    "picana": v(63),
    "filet-mignon": v(60),
    "matambre-napolitana": v(34),
    "panceta": f(94),
    "chistorra": f(143),
    # bebidas
    "limonada": f(73),
    "cafe": v(91),
    "latte": v(93),
    # bar
    "bar-clasicos": v(81),
    "cocktail-vida": f(139),
    "cocktail-fuego": f(136),
    "sangria": f(188),
    "margarita-maracuya": f(54),
    "gin-frutos-rojos": v(79),
    "michelada": v(80),
}

# The bar chapter only has a group photograph and the two author cocktails.
# These square crops keep each drink legible on the compact cards.
bar_crops = {
    "bar-highball": (200, 2650, 1200, 3650),
    "moscow-mule": (450, 3900, 1650, 5100),
    "bar-margarita": (2000, 3400, 3000, 4400),
    "bar-espresso": (2750, 2800, 3750, 3800),
    "paloma": (1300, 2600, 2300, 3600),
}

# Generic/referential photography. These are marked as "Imagen referencial"
# in the UI because they show the style of the drink, not the exact serve
# photographed at the restaurant.
referential = {
    "costillar": ROOT / "assets-src" / "ribs.jpg",
    "lomo-cerdo": ROOT / "assets-src" / "pork.jpg",
    "brownie": ROOT / "assets-src" / "brownie.jpg",
    "milkshake": ROOT / "assets-src" / "milkshake.jpg",
    "cerveza": ROOT / "assets-src" / "beer.jpg",
    "mojito": ROOT / "assets-src" / "bar" / "mojito.jpg",
    "aperol": ROOT / "assets-src" / "bar" / "aperol.jpg",
    "negroni": ROOT / "assets-src" / "bar" / "negroni.jpg",
    "cosmopolitan": ROOT / "assets-src" / "bar" / "cosmopolitan.jpg",
    "mojito-maracuya": ROOT / "assets-src" / "bar" / "mojito-maracuya.jpg",
    "mojito-frutos-rojos": ROOT / "assets-src" / "bar" / "mojito-frutos-rojos.jpg",
    "midori": ROOT / "assets-src" / "bar" / "midori.jpg",
    "long-island": ROOT / "assets-src" / "bar" / "long-island.jpg",
    "blue-hawaiian": ROOT / "assets-src" / "bar" / "blue-hawaiian.jpg",
    "tequila-sunrise": ROOT / "assets-src" / "bar" / "tequila-sunrise.jpg",
    "pina-colada": ROOT / "assets-src" / "bar" / "pina-colada.jpg",
    "orgasmo": ROOT / "assets-src" / "bar" / "orgasmo.jpg",
    "saltamontes": ROOT / "assets-src" / "bar" / "saltamontes.jpg",
    "torta-chocolate": ROOT / "assets-src" / "torta-chocolate.jpg",
}

heroes = {
    "hero-shichirin": f(57),
    "hero-picana": v(63),
    "hero-cocktail": f(80),
    "table-spread": f(150),
    "table-spread-alt": f(151),
}

def export(im, name, sizes):
    im = ImageOps.exif_transpose(im).convert("RGB")
    for size in sizes:
        copy = im.copy()
        copy.thumbnail((size, size), Image.LANCZOS)
        # A very light warm sharpen keeps the food crisp after downscaling.
        copy = ImageEnhance.Sharpness(copy).enhance(1.05)
        copy.save(OUT / f"{name}-{size}.webp", "WEBP", quality=82, method=6)


def generated(name):
    for ext in (".png", ".jpg", ".jpeg", ".webp"):
        path = ROOT / "assets-src" / "generated" / f"{name}{ext}"
        if path.exists():
            return path
    return None

for name, path in products.items():
    im = Image.open(path)
    export(im, name, (1200, 640))
    print("product", name, im.size)

# Product-specific crops: keep the serve, remove distracting props.
# - Matambre uses a real restaurant grill photo (the cut is not in the folders).
# - The wine cards must show the glass, not the steak/shrimp on the table.
# - Churros comes from the desserts page of the printed menu.
product_crops = {
    "matambre": (v(61), (0, 1900, 4000, 4900)),
    "vino-tinto": (v(60), (200, 100, 3500, 2575)),
    "vino-blanco": (v(56), (0, 300, 3600, 3000)),
    "churros": (MENU / "menu_vida-açai_page-0016.jpg", (460, 1480, 2110, 2700)),
}
for name, (path, box) in product_crops.items():
    im = Image.open(path)
    export(im.crop(box), name, (1200, 640))
    print("product crop", name, box)

# Referential photography for dishes that do not have a source photo.
generated_products = {
    "maduro-con-queso": (generated("maduro-con-queso"), (288, 0, 4896, 3456)),
    "tarta-vasca": (generated("tarta-vasca"), (0, 2100, 4000, 5100)),
    "patacones": (generated("patacones"), (100, 900, 2300, 2550)),
    "brownie-con-helado": (generated("brownie-con-helado"), None),
    "milkshake-vainilla": (generated("milkshake-vainilla"), None),
    "spaghetti": (generated("spaghetti-camarones"), (0, 800, 2000, 2300)),
}
for name, (path, box) in generated_products.items():
    if path is None:
        print("MISSING generated", name)
        continue
    im = Image.open(path)
    if box:
        im = im.crop(box)
    export(im, name, (1200, 640))
    print("generated product", name, im.size)

for name, path in referential.items():
    if path.exists():
        im = Image.open(path)
        export(im, name, (1200, 640))
        print("referential", name, im.size)
    else:
        print("MISSING", path)

# Bar group photo crops, sourced from the supplied restaurant photography.
bar_group = Image.open(v(81))
for name, box in bar_crops.items():
    export(bar_group.crop(box), name, (1200, 640))
    print("bar crop", name, box)

# Whiskey: keep the glass and ice, crop out the branded bottle.
whiskey = Image.open(ROOT / "assets-src" / "whiskey.jpg")
export(whiskey.crop((0, 940, 470, 1460)), "whiskey", (1200, 640))
print("whiskey glass")

for name, path in heroes.items():
    im = Image.open(path)
    export(im, name, (1800, 900))
    print("hero", name, im.size)

export(Image.open(v(81)), "bar-clasicos", (1800, 900))
print("bar feature")

# Facade: the PDF page is a tall portrait with a cream footer. Crop the photo.
facade = Image.open(MENU / "menu_vida-açai_page-0021.jpg").convert("RGB")
w, h = facade.size
export(facade.crop((0, 0, w, int(h * 0.785))), "facade", (1800, 900))
print("facade", facade.size)

# Ember background: bottom section of the cover, below the logo, without type.
cover = Image.open(MENU / "menu_vida-açai_page-0001.jpg").convert("RGB")
w, h = cover.size
export(cover.crop((0, int(h * 0.56), w, h)), "embers", (1800, 900))
print("embers", cover.size)
