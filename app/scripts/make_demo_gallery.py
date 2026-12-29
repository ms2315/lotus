"""Draws the stand-in pictures for gallery/demo: faceless figures in soft colours.

    pip install opencv-python-headless pillow numpy
    python make_demo_gallery.py ../gallery/demo
"""
import sys
from pathlib import Path

import cv2
import numpy as np
from PIL import Image, ImageDraw, ImageFilter

from design_portraits import DESIGNS, portrait
from prepare_photos import relief, sketch

W, H, S = 750, 1000, 2  # drawn at double size, then smoothed

# background top, background bottom, hair, dress, full figure?
PICTURES = [
    ('#f3dcc0', '#e2b48c', '#4a3328', '#7d9bb5', True),
    ('#dfe8dc', '#b9cdb4', '#3c2c26', '#f3ede2', True),
    ('#ece3ee', '#cbb9d2', '#46302a', '#c9a27c', False),
    ('#d9e3ec', '#a9bfd2', '#33272a', '#5d5a70', True),
    ('#f5e6c4', '#e0bf7d', '#4b3024', '#8a4f45', False),
    ('#f0ddd6', '#d7ab9d', '#3b2a25', '#a56a5b', True),
    ('#e4eef0', '#b4d0d4', '#3a2b28', '#93a9bd', False),
    ('#f4efe4', '#d9cdb5', '#3d2c26', '#2f7f7b', True),
]
DEMO_DESIGNS = ['moonrise', 'arches', 'halo', 'halo', 'halo', 'arches', 'medallion', 'bloom']
SKIN = '#d9a583'


def rgb(colour):
    return np.array([int(colour[i:i + 2], 16) for i in (1, 3, 5)], float)


def part(shape, points, layers, height):
    """Adds one part of the figure: its outline and how far it stands out."""
    image = Image.new('L', (W * S, H * S))
    draw = ImageDraw.Draw(image)
    scaled = [(x * S, y * S) for x, y in points]
    if shape == 'ellipse':
        draw.ellipse([*scaled[0], *scaled[1]], fill=255)
    else:
        draw.polygon(scaled, fill=255)
        image = image.filter(ImageFilter.GaussianBlur(9 * S)).point(lambda v: 255 if v > 127 else 0)
    layers.append((np.array(image.resize((W, H), Image.LANCZOS), float) / 255, height))
    return layers[-1][0]


def figure(full, hair, dress):
    layers = []
    paint = []
    add = lambda colour, *args: paint.append((part(*args), rgb(colour)))
    if full:
        add(hair, 'poly', [(318, 150), (375, 105), (432, 150), (455, 300), (425, 370), (325, 370), (295, 300)], layers, 0.45)
        for side in (-1, 1):
            x = lambda d: 375 + side * d
            add(SKIN, 'poly', [(x(8), 640), (x(52), 640), (x(40), 900), (x(12), 900)], layers, 0.5)
            add('#4b4140', 'poly', [(x(4), 885), (x(48), 885), (x(66), 940), (x(4), 940)], layers, 0.6)
            add(SKIN, 'poly', [(x(68), 285), (x(100), 300), (x(122), 450), (x(96), 560), (x(76), 552), (x(92), 450)], layers, 0.6)
        add(SKIN, 'poly', [(352, 220), (398, 220), (402, 290), (348, 290)], layers, 0.55)
        add(dress, 'poly', [(302, 280), (350, 268), (375, 292), (400, 268), (448, 280), (428, 420), (500, 720), (375, 745), (250, 720), (322, 420)], layers, 0.8)
        add(SKIN, 'ellipse', [(330, 128), (420, 246)], layers, 0.9)
        add(hair, 'poly', [(322, 190), (340, 120), (375, 104), (412, 120), (430, 195), (405, 148), (368, 142)], layers, 0.95)
    else:
        add(hair, 'poly', [(215, 330), (260, 190), (375, 130), (490, 190), (535, 330), (560, 640), (480, 740), (270, 740), (190, 640)], layers, 0.4)
        add(SKIN, 'poly', [(322, 520), (428, 520), (440, 690), (310, 690)], layers, 0.5)
        add(dress, 'poly', [(130, 1010), (150, 800), (290, 690), (375, 760), (460, 690), (600, 800), (620, 1010)], layers, 0.7)
        add(SKIN, 'ellipse', [(258, 215), (492, 565)], layers, 0.9)
        add(hair, 'poly', [(235, 420), (255, 230), (375, 150), (495, 230), (515, 420), (460, 290), (345, 250)], layers, 1.0)
    return layers, paint


def main(target):
    target = Path(target)
    target.mkdir(parents=True, exist_ok=True)
    ys, xs = np.mgrid[0:H, 0:W]
    for number, (top, bottom, hair, dress, full) in enumerate(PICTURES, 1):
        t = (ys / H)[..., None]
        image = rgb(top) * (1 - t) + rgb(bottom) * t
        cx, cy = 375 + 130 * np.cos(number * 2.1), 330 + 60 * np.sin(number * 1.3)
        disc = np.clip((250 - np.hypot(xs - cx, ys - cy)) / 2, 0, 1)[..., None] * 0.5
        image = image * (1 - disc) + 255 * disc

        layers, paint = figure(full, hair, dress)
        mask = np.max([shape for shape, _ in layers], axis=0)
        height = np.zeros((H, W))
        for shape, level in layers:
            distance = cv2.distanceTransform((shape > 0.5).astype(np.uint8), cv2.DIST_L2, 5)
            dome = np.sqrt(np.clip(distance / max(distance.max(), 1), 0, 1))
            height = np.where(shape > 0.5, np.maximum(level * (0.55 + 0.45 * dome), height * 0.9), height)
        height = cv2.GaussianBlur(height, (0, 0), 5)

        for shape, colour in paint:
            image = image * (1 - shape[..., None]) + colour * shape[..., None]
        shade = 1 + 0.5 * cv2.GaussianBlur(np.gradient(height, axis=1) * 30, (0, 0), 5)
        image = np.where(mask[..., None] > 0.5, image * np.clip(shade, 0.82, 1.12)[..., None], image)
        image = np.clip(image, 0, 255).astype(np.uint8)

        name = f'{number:02d}'
        mask = mask.astype(np.float32)
        Image.fromarray(image).save(target / f'{name}-photo.webp', quality=82)
        portrait(image, mask, DEMO_DESIGNS[number - 1]).save(target / f'{name}-art.webp', quality=84)
        Image.fromarray(sketch(image, mask)).save(target / f'{name}-sketch.webp', quality=72)
        Image.fromarray(relief(height.astype(np.float32), mask)).save(target / f'{name}-relief.png', optimize=True)


if __name__ == '__main__':
    main(sys.argv[1])
