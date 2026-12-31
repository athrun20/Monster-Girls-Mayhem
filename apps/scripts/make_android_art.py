"""Makes the Android app icons and launch screens from apps/build-resources/icon.png and the
game's title logo (assets/title.png). Run it again after changing either picture:

    python3 apps/scripts/make_android_art.py

Needs Pillow (pip install pillow), the same as the scripts in tools/.
"""
from pathlib import Path

from PIL import Image, ImageDraw

APPS = Path(__file__).resolve().parent.parent
RES = APPS / 'android' / 'app' / 'src' / 'main' / 'res'
ICON = APPS / 'build-resources' / 'icon.png'
LOGO = APPS.parent / 'assets' / 'title.png'
BG = (0x14, 0x0A, 0x22, 255)   # the game's --bg colour

# launcher icon size in pixels at each screen density (48dp), and the adaptive layer (108dp)
DENSITIES = {'mdpi': 1, 'hdpi': 1.5, 'xhdpi': 2, 'xxhdpi': 3, 'xxxhdpi': 4}
SPLASH = {
    'mdpi': (480, 320), 'hdpi': (800, 480), 'xhdpi': (1280, 720),
    'xxhdpi': (1600, 960), 'xxxhdpi': (1920, 1280),
}


def rounded(img, radius_frac):
    s = img.size[0]
    mask = Image.new('L', (s, s), 0)
    ImageDraw.Draw(mask).rounded_rectangle((0, 0, s - 1, s - 1), radius=int(s * radius_frac), fill=255)
    out = Image.new('RGBA', (s, s), (0, 0, 0, 0))
    out.paste(img, (0, 0), mask)
    return out


def circle(img):
    s = img.size[0]
    mask = Image.new('L', (s, s), 0)
    ImageDraw.Draw(mask).ellipse((0, 0, s - 1, s - 1), fill=255)
    out = Image.new('RGBA', (s, s), (0, 0, 0, 0))
    out.paste(img, (0, 0), mask)
    return out


def splash(size, logo):
    w, h = size
    out = Image.new('RGBA', (w, h), BG)
    lg = logo.copy()
    lg.thumbnail((int(w * 0.6), int(h * 0.6)), Image.LANCZOS)
    out.alpha_composite(lg, ((w - lg.width) // 2, (h - lg.height) // 2))
    return out.convert('RGB')


def main():
    icon = Image.open(ICON).convert('RGBA')
    logo = Image.open(LOGO).convert('RGBA')

    for name, scale in DENSITIES.items():
        d = RES / ('mipmap-' + name)
        d.mkdir(parents=True, exist_ok=True)
        px = round(48 * scale)
        legacy = icon.resize((px, px), Image.LANCZOS)
        rounded(legacy, 0.18).save(d / 'ic_launcher.png', optimize=True)
        circle(legacy).save(d / 'ic_launcher_round.png', optimize=True)
        # adaptive icon foreground: the whole picture, full bleed; Android shows the middle part
        fg = round(108 * scale)
        icon.resize((fg, fg), Image.LANCZOS).save(d / 'ic_launcher_foreground.png', optimize=True)

    for name, (w, h) in SPLASH.items():
        land = RES / ('drawable-land-' + name)
        port = RES / ('drawable-port-' + name)
        land.mkdir(parents=True, exist_ok=True)
        port.mkdir(parents=True, exist_ok=True)
        splash((w, h), logo).save(land / 'splash.png', optimize=True)
        splash((h, w), logo).save(port / 'splash.png', optimize=True)
    splash((480, 320), logo).save(RES / 'drawable' / 'splash.png', optimize=True)
    print('Android icons and launch screens written to', RES)


if __name__ == '__main__':
    main()
