"""The museum's own portrait designs.

Only what is behind and around the figure is drawn. The figure itself keeps its shape; its
light and colour balance are evened out so that all portraits belong together.
"""
import math

import cv2
import numpy as np
from PIL import Image, ImageDraw, ImageFilter

W, H, S = 900, 1200, 2  # drawn at double size

INK, GOLD, PAPER = '#5b4636', '#c39a4e', '#f8f2e7'


def even_light(image, mask):
    """Takes half of a colour cast away and opens the shadows a little."""
    a = image.astype(np.float32) / 255
    inside = mask > 0.6
    mean = a[inside].mean(0)
    gain = 1 + (mean.mean() / np.maximum(mean, 0.02) * [1.06, 1, 0.92] - 1) * 0.45
    a = np.clip(a * gain, 0, 1)
    middle = float(np.median(a[inside].mean(1)))
    gamma = np.clip(math.log(0.46) / math.log(np.clip(middle, 0.08, 0.9)), 0.62, 1.05)
    return a ** gamma


def canvas(top, bottom):
    t = np.linspace(0, 1, H * S)[:, None, None]
    c0, c1 = (np.array(Image.new('RGB', (1, 1), c))[0, 0].astype(float) for c in (top, bottom))
    return Image.fromarray(np.broadcast_to(c0 * (1 - t) + c1 * t, (H * S, W * S, 3)).astype(np.uint8))


def curve(draw, points, colour, width):
    draw.line([(x * S, y * S) for x, y in points], fill=colour, width=round(width * S), joint='curve')


def petal(cx, cy, angle, length, width):
    points = []
    for side in (1, -1):
        for i in range(25):
            t = i / 24 if side > 0 else 1 - i / 24
            across = side * width * 2.6 * t ** 0.8 * (1 - t) ** 0.62 / 2
            x, y = across, -length * t
            points.append((cx + x * math.cos(angle) - y * math.sin(angle), cy + x * math.sin(angle) + y * math.cos(angle)))
    return points


def lotus(draw, cx, cy, size, line, fill, width=2):
    for spread, count, length in ((1.45, 6, 1), (0.95, 5, 1.02), (0.45, 3, 1.05)):
        for i in range(count):
            angle = -spread + 2 * spread * i / (count - 1)
            shape = petal(cx, cy, angle, size * length, size * 0.42)
            draw.polygon([(x * S, y * S) for x, y in shape], fill=fill)
            curve(draw, shape + shape[:1], line, width)


def branch(draw, x, y, angle, length, colour, leaf, bend=0.6, count=9):
    points = []
    for i in range(count * 4 + 1):
        points.append((x, y))
        a = angle + bend * i / (count * 4)
        x += math.sin(a) * length / (count * 4)
        y -= math.cos(a) * length / (count * 4)
    curve(draw, points, colour, 2.5)
    for i in range(1, count + 1):
        px, py = points[i * 4 - 2]
        size = length * 0.2 * (1 - 0.55 * i / count)
        for side in (-1, 1):
            shape = petal(px, py, angle + bend * i / count + side * 0.95, size, size * 0.42)
            draw.polygon([(a * S, b * S) for a, b in shape], fill=leaf)
            curve(draw, [(px, py), shape[24]], colour, 1.2)


def ring(draw, cx, cy, r, colour, width):
    draw.ellipse([(cx - r) * S, (cy - r) * S, (cx + r) * S, (cy + r) * S], outline=colour, width=round(width * S))


def disc(draw, cx, cy, r, colour):
    draw.ellipse([(cx - r) * S, (cy - r) * S, (cx + r) * S, (cy + r) * S], fill=colour)


def arch(draw, cx, top, half, bottom, fill=None, line=None, width=3):
    box = [(cx - half) * S, top * S, (cx + half) * S, (top + 2 * half) * S]
    if fill:
        draw.pieslice(box, 180, 360, fill=fill)
        draw.rectangle([(cx - half) * S, (top + half) * S, (cx + half) * S, bottom * S], fill=fill)
    if line:
        draw.arc(box, 180, 360, fill=line, width=round(width * S))
        for x in (cx - half, cx + half):
            curve(draw, [(x, top + half), (x, bottom)], line, width)


# Each design draws a background and says where the figure goes: centre, bottom, and size.

def halo():
    image = canvas('#fbf6ec', '#efe2cc')
    draw = ImageDraw.Draw(image)
    disc(draw, 450, 440, 335, '#ecd9ae')
    for r, w in ((352, 5), (368, 1.5)):
        ring(draw, 450, 440, r, GOLD, w)
    for i in range(72):
        a = i * math.tau / 72
        far = 420 if i % 2 else 398
        curve(draw, [(450 + math.cos(a) * 382, 440 + math.sin(a) * 382), (450 + math.cos(a) * far, 440 + math.sin(a) * far)], GOLD, 2)
    for x, size in ((95, 120), (805, 120)):
        lotus(draw, x, 1165, size, GOLD, '#fbf3e2')
    return image, dict(x=450, bottom=1200, height=1010, width=880)


def arches():
    image = canvas('#eef0e6', '#dfe3d3')
    draw = ImageDraw.Draw(image)
    for half, top, fill in ((390, 70, '#e3ddc9'), (330, 130, '#d5dbc6'), (270, 190, '#f6efe0')):
        arch(draw, 450, top, half, 1130, fill, GOLD, 3)
    draw.rectangle([0, 1130 * S, W * S, H * S], fill='#cfae7a')
    curve(draw, [(0, 1130), (900, 1130)], GOLD, 4)
    branch(draw, 95, 1130, 0.02, 560, '#8b9a78', '#a9b795', 0.25)
    branch(draw, 805, 1130, -0.02, 560, '#8b9a78', '#a9b795', -0.25)
    return image, dict(x=450, bottom=1168, height=960, width=620)


def bloom():
    image = canvas('#fdf6f2', '#f3dfd8')
    draw = ImageDraw.Draw(image)
    lotus(draw, 450, 900, 800, '#dcb3a6', '#f8e6df', 3)
    lotus(draw, 450, 960, 560, '#d9a698', '#fbefe9', 3)
    for x, y in ((120, 160), (790, 240), (700, 90), (180, 420), (820, 560)):
        shape = petal(x, y, x * 0.01 + 1, 60, 34)
        draw.polygon([(a * S, b * S) for a, b in shape], fill='#efc7bb')
    draw.rectangle([0, 1110 * S, W * S, H * S], fill='#eacdc3')
    return image, dict(x=450, bottom=1160, height=1060, width=800)


def medallion():
    image = canvas(PAPER, '#efe6d6')
    draw = ImageDraw.Draw(image)
    for i in range(16):
        a = i * math.tau / 16
        shape = petal(450 + math.sin(a) * 330, 560 - math.cos(a) * 330, a, 170, 130)
        draw.polygon([(x * S, y * S) for x, y in shape], fill='#e6dcc5')
        curve(draw, shape + shape[:1], GOLD, 2)
    disc(draw, 450, 560, 372, '#dfe6e2')
    lotus(draw, 450, 1130, 90, GOLD, PAPER)
    return image, dict(x=450, bottom=935, height=800, width=760, circle=(450, 560, 352))


def moonrise():
    image = canvas('#dfe8ee', '#f4e9dc')
    draw = ImageDraw.Draw(image)
    disc(draw, 560, 380, 270, '#fffaf0')
    ring(draw, 560, 380, 290, '#e8d3a4', 2)
    for level, colour in ((800, '#c9d6db'), (870, '#b4c6cb'), (950, '#9fb6ba')):
        hills = [(0, H)] + [(x, level + 46 * math.sin(x * 0.008 + level) + 18 * math.sin(x * 0.021 + level)) for x in range(0, W + 9, 9)] + [(W, H)]
        draw.polygon([(x * S, y * S) for x, y in hills], fill=colour)
    for x, y, size in ((150, 1130, 110), (770, 1160, 130)):
        lotus(draw, x, y, size, '#ffffff', '#f6e3dc')
    return image, dict(x=430, bottom=1200, height=930, width=760)


DESIGNS = {'halo': halo, 'arches': arches, 'bloom': bloom, 'medallion': medallion, 'moonrise': moonrise}


def place_figure(photo, mask, place):
    """The figure alone at its place in the design: RGB 0 to 1, and its cutout."""
    figure = even_light(photo, mask)

    # A slightly tighter, soft edge hides the old background
    alpha = cv2.GaussianBlur(cv2.erode(mask.astype(np.float32), np.ones((3, 3))), (0, 0), 1.2)
    alpha = np.clip((alpha - 0.35) / 0.5, 0, 1)

    ys, xs = np.where(mask > 0.5)
    x0, x1, y0, y1 = xs.min(), xs.max(), ys.min(), ys.max()
    scale = min(place['height'] / (y1 - y0), place['width'] / (x1 - x0))
    bottom = place['bottom']
    if circle := place.get('circle'):  # a close-up: the whole face, melting into the disc at the sides
        scale = 1.72 * circle[2] / (x1 - x0)
        across = np.minimum(np.arange(mask.shape[1]), np.arange(mask.shape[1])[::-1])
        alpha = alpha * np.clip(across / (0.05 * mask.shape[1]), 0, 1)
        bottom = circle[1] - circle[2] + 24 + scale * (y1 - y0)
    move = np.float32([
        [scale, 0, place['x'] - scale * (x0 + x1) / 2],
        [0, scale, bottom - scale * y1],
    ])
    flags = cv2.INTER_AREA if scale < 1 else cv2.INTER_CUBIC
    figure = cv2.warpAffine(figure.astype(np.float32), move, (W, H), flags=flags, borderMode=cv2.BORDER_REPLICATE)
    alpha = cv2.warpAffine(alpha, move, (W, H), flags=cv2.INTER_LINEAR)

    if circle := place.get('circle'):
        gy, gx = np.mgrid[0:H, 0:W]
        alpha = alpha * np.clip((circle[2] - np.hypot(gx - circle[0], gy - circle[1])) + 0.5, 0, 1)
    return np.clip(figure, 0, 1), alpha


def portrait(photo, mask, design):
    """`photo` is RGB, `mask` 0 to 1 at the same size. Returns the finished picture."""
    background, place = DESIGNS[design]()
    back = np.array(background.resize((W, H), Image.LANCZOS)).astype(np.float32) / 255
    figure, alpha = place_figure(photo, mask, place)
    if not place.get('circle'):  # a soft shadow sets the figure off
        shadow = cv2.GaussianBlur(cv2.warpAffine(alpha, np.float32([[1, 0, 10], [0, 1, 14]]), (W, H)), (0, 0), 16)[..., None]
        back = back * (1 - 0.2 * shadow)

    out = back * (1 - alpha[..., None]) + figure * alpha[..., None]
    grain = np.random.default_rng(3).normal(0, 0.008, (H, W, 1))
    out = Image.fromarray((np.clip(out + grain, 0, 1) * 255).astype(np.uint8))
    if circle := place.get('circle'):
        frame = ImageDraw.Draw(out)
        frame.ellipse([circle[0] - 356, circle[1] - 356, circle[0] + 356, circle[1] + 356], outline=GOLD, width=9)
    return out
