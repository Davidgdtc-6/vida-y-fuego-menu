from PIL import Image, ImageOps, ImageEnhance
import os

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(ROOT, 'public', 'images')
STOCK = 'assets-src/stock'


def load(path):
    im = Image.open(os.path.join(ROOT, path))
    im = ImageOps.exif_transpose(im).convert('RGB')
    return im


def fit(im, size=(1200, 900), centering=(0.5, 0.5), box=None):
    if box:
        w, h = im.size
        x1, y1, x2, y2 = box
        im = im.crop((int(x1 * w), int(y1 * h), int(x2 * w), int(y2 * h)))
    return ImageOps.fit(im, size, method=Image.LANCZOS, centering=centering)


def grade(im, brightness=1.0, contrast=1.0, saturation=1.0, tint=None, tint_alpha=0.0):
    if brightness != 1.0:
        im = ImageEnhance.Brightness(im).enhance(brightness)
    if contrast != 1.0:
        im = ImageEnhance.Contrast(im).enhance(contrast)
    if saturation != 1.0:
        im = ImageEnhance.Color(im).enhance(saturation)
    if tint and tint_alpha:
        overlay = Image.new('RGB', im.size, tint)
        im = Image.blend(im, overlay, tint_alpha)
    return im


def save(im, slug):
    big = im.resize((1200, 900), Image.LANCZOS)
    small = im.resize((640, 480), Image.LANCZOS)
    big.save(os.path.join(OUT, f'{slug}-1200.webp'), 'WEBP', quality=84, method=6)
    small.save(os.path.join(OUT, f'{slug}-640.webp'), 'WEBP', quality=82, method=6)


def make(src, slug, size=(1200, 900), centering=(0.5, 0.5), box=None, **grading):
    im = fit(load(src), size=size, centering=centering, box=box)
    im = grade(im, **grading)
    save(im, slug)
    print(slug, im.size)


# Aguas y refrescos ----------------------------------------------------
make(f'{STOCK}/agua.jpg', 'agua', centering=(0.5, 0.55), brightness=1.03, contrast=1.02)
make(f'{STOCK}/agua-mineral.jpg', 'agua-mineral', centering=(0.5, 0.5), brightness=1.06, saturation=0.9, tint=(230, 240, 245), tint_alpha=0.05)
make(f'{STOCK}/gaseosa.jpg', 'gaseosa', centering=(0.45, 0.5), brightness=1.02, saturation=1.05)
make(f'{STOCK}/fuze-tea.jpg', 'fuze-tea', centering=(0.5, 0.55), brightness=1.03, saturation=1.05)

# Jugos ----------------------------------------------------------------
make(f'{STOCK}/jugo-mango.jpg', 'jugo-mango', centering=(0.5, 0.55), brightness=1.02)
make(f'{STOCK}/jugo-mora.jpg', 'jugo-mora', centering=(0.5, 0.55), brightness=1.03, saturation=1.05)
make(f'{STOCK}/jugo-guanabana.jpg', 'jugo-guanabana', centering=(0.68, 0.5), brightness=1.03, saturation=0.95)
make(f'{STOCK}/limonada-coco.jpg', 'limonada-coco', centering=(0.5, 0.45), brightness=1.04, saturation=0.98)

# Café y té ------------------------------------------------------------
make(f'{STOCK}/americano.jpg', 'americano', centering=(0.5, 0.5), contrast=1.02)
make(f'{STOCK}/chai-latte.jpg', 'chai-latte', centering=(0.5, 0.5), brightness=1.03, tint=(220, 160, 80), tint_alpha=0.08)
make(f'{STOCK}/te.jpg', 'te', centering=(0.32, 0.42), brightness=1.02)
make(f'{STOCK}/chocolate-caliente.jpg', 'chocolate-caliente', centering=(0.5, 0.55), brightness=1.02)
make(f'{STOCK}/latte-frio.jpg', 'latte-frio', centering=(0.5, 0.5), brightness=1.03)
make(f'{STOCK}/chai-latte-frio.jpg', 'chai-latte-frio', centering=(0.5, 0.5), brightness=1.03, tint=(220, 170, 100), tint_alpha=0.1)

# Milkshakes -----------------------------------------------------------
make(f'{STOCK}/milkshake-nutella.jpg', 'milkshake-nutella', box=(0.0, 0.25, 1.0, 0.95), centering=(0.55, 0.5), brightness=1.02)

# Cervezas -------------------------------------------------------------
make(f'{STOCK}/cerveza-pilsener.jpg', 'cerveza-pilsener', centering=(0.5, 0.5), brightness=1.03)
make(f'{STOCK}/cerveza-club.jpg', 'cerveza-club', centering=(0.5, 0.5), brightness=1.03)
make(f'{STOCK}/cerveza-heineken.jpg', 'cerveza-heineken', centering=(0.5, 0.5), brightness=1.02)
make(f'{STOCK}/cerveza-corona.jpg', 'cerveza-corona', centering=(0.5, 0.5), brightness=1.02)
make(f'{STOCK}/cerveza-modelo.jpg', 'cerveza-modelo', centering=(0.5, 0.5), brightness=1.03)
make(f'{STOCK}/cerveza-paulaner.jpg', 'cerveza-paulaner', centering=(0.5, 0.5), brightness=1.02)

# Whiskeys -------------------------------------------------------------
make(f'{STOCK}/whiskey-old-parr.jpg', 'whiskey-old-parr', centering=(0.5, 0.55), brightness=1.02, contrast=1.05)
make(f'{STOCK}/whiskey-buchanans.jpg', 'whiskey-buchanans', centering=(0.5, 0.55), brightness=1.02, contrast=1.05)
make(f'{STOCK}/whiskey-johnnie-walker.jpg', 'whiskey-johnnie-walker', centering=(0.5, 0.5), brightness=1.0)
make(f'{STOCK}/whiskey-macallan.jpg', 'whiskey-macallan', box=(0.26, 0.04, 0.74, 0.96), centering=(0.5, 0.54), brightness=0.97, contrast=1.03, tint=(255, 232, 205), tint_alpha=0.08)

# Tequilas y shots -----------------------------------------------------
make(f'{STOCK}/tequila-espuela.jpg', 'tequila-espuela', centering=(0.5, 0.45), brightness=1.03, saturation=1.05)
make(f'{STOCK}/shot-tequila.jpg', 'shot-tequila', box=(0.35, 0.35, 0.78, 1.0), centering=(0.5, 0.5), brightness=1.06, contrast=1.03)
make(f'{STOCK}/shot-cucaracha.jpg', 'shot-cucaracha', centering=(0.5, 0.5), brightness=1.05, contrast=1.02)

# Sangrías y micheladas ------------------------------------------------
make(f'{STOCK}/sangria-tinto.jpg', 'sangria', centering=(0.5, 0.5), brightness=1.05, saturation=1.05)
make('FOTOS/VYF 2026 AGOS 81.jpg', 'michelada-maracuya', box=(0.0, 0.42, 0.34, 1.0), centering=(0.5, 0.5), brightness=1.02, saturation=1.05)
