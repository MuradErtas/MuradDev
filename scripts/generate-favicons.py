"""Generates the favicons from the header logo mark: a rounded square with the
blue -> violet -> pink gradient and a white "M".

Run: python scripts/generate-favicons.py   (needs Pillow)
"""
from pathlib import Path

from PIL import Image, ImageDraw, ImageFont

PUBLIC = Path(__file__).resolve().parent.parent / 'public'
# Segoe UI Black: closest locally available match to the heavy "M" in the header.
FONT = 'C:/Windows/Fonts/seguibl.ttf'
STOPS = [(0.0, (59, 130, 246)), (0.5, (139, 92, 246)), (1.0, (236, 72, 153))]
S = 1024


def lerp(a, b, t):
    return tuple(round(a[i] + (b[i] - a[i]) * t) for i in range(3))


def colour(t):
    for (t0, c0), (t1, c1) in zip(STOPS, STOPS[1:]):
        if t <= t1:
            return lerp(c0, c1, (t - t0) / (t1 - t0))
    return STOPS[-1][1]


def master(full_bleed=False):
    grad = Image.new('RGB', (S, S))
    px = grad.load()
    for y in range(S):
        for x in range(S):
            # Roughly the CSS 100deg gradient: left to right with a slight tilt.
            t = min(1, max(0, (x * 0.985 + y * 0.17) / (S * 1.155)))
            px[x, y] = colour(t)
    mask = Image.new('L', (S, S), 0)
    if full_bleed:
        mask.paste(255, (0, 0, S, S))
    else:
        ImageDraw.Draw(mask).rounded_rectangle((0, 0, S - 1, S - 1), radius=int(S * 0.27), fill=255)
    img = Image.new('RGBA', (S, S), (0, 0, 0, 0))
    img.paste(grad, (0, 0), mask)
    draw = ImageDraw.Draw(img)
    font = ImageFont.truetype(FONT, int(S * 0.62))
    box = draw.textbbox((0, 0), 'M', font=font)
    w, h = box[2] - box[0], box[3] - box[1]
    draw.text(((S - w) / 2 - box[0], (S - h) / 2 - box[1]), 'M', font=font, fill='white')
    return img


icon = master()
bleed = master(full_bleed=True)  # iOS rounds the corners of touch icons itself.
for size, name, src in [
    (16, 'favicon-16x16.png', icon),
    (32, 'favicon-32x32.png', icon),
    (192, 'android-chrome-192x192.png', icon),
    (512, 'android-chrome-512x512.png', icon),
    (180, 'apple-touch-icon.png', bleed),
]:
    src.resize((size, size), Image.LANCZOS).save(PUBLIC / name)
icon.save(PUBLIC / 'favicon.ico', sizes=[(16, 16), (32, 32), (48, 48)])
print('favicons written')
