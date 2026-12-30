"""Dresses the statue and hologram figures in wizard robes.

    python robe_figures.py ../gallery/private ../gallery/pictures

Only the clothes are drawn. Face and hair are copied from the photo unchanged, at the same
size and place. For each figure it writes NN-photo.webp and NN-relief.png, where the blue
channel of the relief marks the clothes, so that they can keep their colours on a statue.
All points are pixels of the NN-photo.webp made by prepare_photos.py.
"""
import sys
from pathlib import Path

import cv2
import numpy as np

RELIEF_SIDE = 640
ROBE = (52, 48, 60)
KNIT = (108, 106, 116)
RED, GOLD = (138, 22, 28), (222, 172, 62)
BLUE, BRONZE = (34, 62, 128), (176, 128, 74)
GREEN, SILVER = (22, 92, 58), (190, 196, 200)
YELLOW, BLACK = (232, 182, 60), (52, 44, 40)

FIGURES = {
    2: dict(
        house=(RED, GOLD), size=1.0, pad=(0, 0), jaw=258, dark=120,
        head=[(300, 157), (322, 157), (340, 168), (357, 192), (360, 220), (368, 250), (379, 272), (362, 288), (352, 305), (338, 305), (322, 285), (314, 262), (300, 267), (288, 263), (284, 285), (278, 302), (262, 308), (250, 332), (232, 348), (212, 356), (204, 345), (212, 310), (220, 280), (228, 245), (235, 215), (245, 190), (268, 168)],
        left=[(248, 288), (215, 302), (185, 345), (172, 430), (152, 600), (118, 800), (74, 980)],
        right=[(328, 288), (372, 298), (402, 340), (414, 430), (408, 600), (408, 800), (424, 980)],
        sleeves=[[(222, 300), (182, 340), (160, 440), (134, 560), (118, 640), (205, 660), (216, 560), (224, 430), (240, 340)],
                 [(368, 296), (410, 342), (428, 440), (444, 560), (456, 645), (366, 660), (364, 560), (360, 430), (350, 340)]],
        neck=(290, 292), waist=(285, 520), hem=(250, 985),
        scarf=[(236, 272), (254, 300), (290, 314), (324, 302), (344, 272)],
        ends=[[(306, 310), (322, 370), (318, 430), (326, 500)], [(278, 312), (262, 360), (262, 410), (252, 455)]],
        crest=(350, 390), throat=[(268, 246), (322, 246), (330, 300), (300, 318), (272, 306)],
    ),
    5: dict(
        house=(YELLOW, BLACK), size=2.05, pad=(0, 0), jaw=545, dark=None,
        head=[(400, 296), (440, 311), (470, 317), (487, 350), (493, 395), (483, 425), (478, 450), (490, 490), (503, 530), (520, 580), (540, 640), (553, 690), (543, 730), (500, 742), (440, 742), (392, 725), (360, 690), (352, 640), (348, 590), (356, 545), (386, 530), (352, 521), (333, 505), (328, 560), (318, 600), (285, 622), (252, 602), (246, 560), (244, 520), (258, 490), (264, 430), (272, 395), (285, 360), (305, 335), (335, 312), (370, 299)],
        left=[(290, 590), (232, 615), (180, 660), (152, 760), (125, 1000)],
        right=[(440, 590), (520, 612), (575, 660), (602, 760), (615, 1000)],
        sleeves=[[(240, 612), (178, 660), (138, 770), (100, 1000), (215, 1000), (236, 860), (262, 700)],
                 [(512, 610), (578, 664), (608, 770), (645, 1000), (520, 1000), (508, 860), (488, 700)]],
        neck=(345, 600), waist=(350, 1080), hem=(350, 1500),
        scarf=[(268, 580), (290, 622), (346, 644), (408, 622), (446, 570)],
        ends=[[(366, 632), (392, 750), (388, 860), (400, 1010)], [(318, 636), (290, 730), (286, 830), (268, 930)]],
        crest=(490, 830), throat=[(318, 500), (372, 512), (366, 640), (300, 630), (316, 570)],
    ),
    6: dict(
        house=(GREEN, SILVER), size=1.15, pad=(190, 0), jaw=428, dark=95,
        head=[(380, 289), (405, 294), (425, 325), (440, 360), (448, 395), (456, 430), (465, 460), (478, 490), (470, 530), (455, 560), (426, 545), (418, 500), (407, 460), (403, 438), (393, 429), (375, 435), (358, 427), (352, 440), (358, 480), (350, 510), (325, 530), (310, 560), (290, 555), (284, 520), (288, 470), (298, 430), (305, 395), (313, 355), (325, 320), (345, 300)],
        left=[(330, 466), (290, 476), (255, 512), (243, 620), (222, 800), (196, 1000), (172, 1180)],
        right=[(418, 466), (455, 476), (491, 512), (504, 620), (526, 800), (552, 1000), (576, 1180)],
        sleeves=[[(292, 474), (250, 512), (232, 630), (205, 760), (188, 860), (286, 876), (296, 740), (302, 620), (316, 520)],
                 [(454, 474), (496, 512), (515, 630), (542, 760), (560, 860), (462, 876), (451, 740), (445, 620), (431, 520)]],
        neck=(374, 470), waist=(374, 740), hem=(374, 1185),
        scarf=[(314, 440), (334, 474), (374, 490), (414, 474), (434, 440)],
        ends=[[(390, 486), (406, 560), (402, 640), (412, 720)], [(360, 488), (344, 550), (344, 610), (334, 665)]],
        crest=(440, 610), throat=[(346, 412), (408, 412), (412, 480), (374, 492), (344, 480)],
    ),
    8: dict(
        house=(BLUE, BRONZE), size=1.12, pad=(0, 70), jaw=145, dark=95,
        head=[(495, 12), (515, 19), (530, 45), (541, 80), (544, 120), (546, 155), (549, 185), (546, 215), (531, 262), (518, 268), (510, 240), (508, 210), (500, 180), (492, 160), (484, 147), (468, 149), (452, 137), (446, 150), (440, 175), (430, 195), (420, 218), (400, 226), (370, 226), (358, 216), (373, 195), (385, 165), (398, 140), (422, 128), (425, 100), (430, 70), (445, 45), (465, 22)],
        left=[(415, 176), (365, 160), (338, 220), (322, 330), (290, 470), (225, 660), (130, 850), (58, 990)],
        right=[(508, 176), (556, 196), (572, 300), (556, 450), (548, 700), (572, 995)],
        sleeves=[[(388, 148), (345, 134), (296, 176), (230, 238), (182, 280), (150, 298), (160, 350), (158, 440), (188, 490), (246, 452), (300, 380), (352, 316), (392, 250)],
                 [(528, 172), (566, 196), (596, 262), (624, 360), (650, 450), (672, 520), (640, 590), (592, 606), (572, 500), (560, 380), (536, 270)]],
        neck=(464, 182), waist=(442, 440), hem=(330, 995),
        scarf=[(408, 146), (430, 182), (466, 197), (502, 182), (524, 146)],
        ends=[[(480, 194), (494, 262), (488, 332), (494, 410)], [(450, 195), (432, 250), (428, 304), (412, 356)]],
        crest=(526, 318), throat=[(436, 126), (496, 126), (500, 184), (464, 198), (432, 184)], wand=((136, 320), (14, 250)), hand=[(100, 300), (150, 296), (162, 332), (100, 336)],
    ),
}


def curve(points, steps=14):
    """A smooth line through the points."""
    p = np.array([points[0], *points, points[-1]], float)
    t = np.linspace(0, 1, steps, endpoint=False)[:, None]
    out = [
        0.5 * (2 * b + (c - a) * t + (2 * a - 5 * b + 4 * c - d) * t**2 + (3 * b - a - 3 * c + d) * t**3)
        for a, b, c, d in zip(p, p[1:], p[2:], p[3:])
    ]
    return np.vstack([*out, p[-1:]])


class Drawing:
    def __init__(self, shape):
        self.shape = shape
        self.color = np.zeros((*shape, 3), float)
        self.alpha = np.zeros(shape, float)
        self.height = np.zeros(shape, float)
        self.cloth = np.zeros(shape, float)
        self.y, self.x = np.mgrid[: shape[0], : shape[1]].astype(float)

    def mask(self, polygon, blur=0.8):
        m = np.zeros(self.shape, np.uint8)
        cv2.fillPoly(m, [np.round(np.array(polygon) * 16).astype(np.int32)], 255, cv2.LINE_AA, 4)
        return cv2.GaussianBlur(m, (0, 0), blur).astype(float) / 255

    def put(self, mask, color, height, cloth=1.0):
        m = mask[..., None]
        self.color = self.color * (1 - m) + np.clip(color, 0, 255) * m
        self.height = self.height * (1 - mask) + height * mask
        self.cloth = self.cloth * (1 - mask) + cloth * mask
        self.alpha = np.maximum(self.alpha, mask)

    def across(self, mask):
        """0 to 1 from the left to the right edge of a shape, in every row."""
        solid = mask > 0.4
        left = np.where(solid.any(1), solid.argmax(1), 0)[:, None]
        right = np.where(solid.any(1), self.shape[1] - solid[:, ::-1].argmax(1), 1)[:, None]
        left, right = (cv2.GaussianBlur(a.astype(np.float32), (1, 31), 0) for a in (left, right))
        return np.clip((self.x - left) / np.maximum(right - left, 1), 0, 1)

    def fabric(self, polygon, color, folds, base, lift, phase=0.0, shadow=0.35):
        """Cloth that hangs in folds: smooth at the shoulders, deeper towards the hem."""
        m = self.mask(polygon)
        rows = np.flatnonzero((m > 0.4).any(1))
        down = np.clip((self.y - rows[0]) / max(1, rows[-1] - rows[0]), 0, 1)
        u = self.across(m)
        wave = np.sin(u * folds * 6.283 + phase + 0.7 * np.sin(down * 5 + phase)) * 0.65
        wave += np.sin(u * folds * 14.1 + phase * 2.3 + down * 2.2) * 0.35
        depth = 0.12 + 0.88 * down**0.75
        dome = np.sqrt(np.clip(1 - (2 * u - 1) ** 2, 0, 1))
        light = (0.72 + 0.5 * dome) * (1 + 0.6 * wave * depth) + 0.22 * np.exp(-((u - 0.3) ** 2) / 0.02) * (1 - down)
        light *= 1 + 0.035 * np.sin(self.y * 1.9) * np.sin(self.x * 1.7)  # weave
        if shadow:  # what lies on top throws a soft shadow around itself
            soft = cv2.GaussianBlur(m, (0, 0), 9) * (1 - m) * self.alpha * shadow
            self.color *= 1 - soft[..., None]
        self.put(m, np.array(color, float) * light[..., None], base + lift * dome + 0.09 * wave * depth)
        return m

    def ribbon(self, centre, width, colors, stripe, base, taper=0.0):
        """A knitted strip along a line, striped across."""
        c = curve(centre, 24)
        step = np.gradient(c, axis=0)
        normal = np.c_[-step[:, 1], step[:, 0]] / np.maximum(np.hypot(*step.T), 1e-6)[:, None]
        w = width / 2 * (1 - taper * (1 - np.linspace(0, 1, len(c))))[:, None]
        m = self.mask(np.vstack([c + normal * w, (c - normal * w)[::-1]]))
        length = np.r_[0, np.cumsum(np.hypot(*np.diff(c, axis=0).T))]
        ys, xs = np.nonzero(m > 0.002)
        d = np.hypot(xs[:, None] - c[None, :, 0], ys[:, None] - c[None, :, 1])
        near = d.argmin(1)
        along, off = np.zeros(self.shape), np.zeros(self.shape)
        rel = np.c_[xs, ys] - c[near]
        along[ys, xs] = length[near] + (rel * step[near] / np.maximum(np.hypot(*step[near].T), 1e-6)[:, None]).sum(1)
        off[ys, xs] = (rel * normal[near]).sum(1) / w[near, 0]
        band = 0.5 + 0.5 * np.tanh(np.sin(along / stripe * np.pi) * 9)
        color = np.array(colors[0], float) * band[..., None] + np.array(colors[1], float) * (1 - band[..., None])
        dome = np.sqrt(np.clip(1 - off**2, 0, 1))
        knit = 1 + 0.13 * np.sin(off * width * 1.1) * np.cos(along * 1.3)
        soft = cv2.GaussianBlur(m, (0, 0), 7) * (1 - m) * self.alpha * 0.5
        self.color *= 1 - soft[..., None]
        self.put(m, color * ((0.55 + 0.6 * dome) * knit)[..., None], base + 0.14 * dome)
        return c, normal, w

    def fringe(self, end, colors, size):
        c, normal, w = end
        way = (c[-1] - c[-4]) / np.linalg.norm(c[-1] - c[-4])
        for i, t in enumerate(np.linspace(-0.88, 0.88, 7)):
            a = c[-1] + normal[-1] * w[-1] * t
            b = a + way * 20 * size + normal[-1] * 2 * np.sin(i * 2.1)
            m = self.mask([a - normal[-1] * 2.1 * size, a + normal[-1] * 2.1 * size, b + normal[-1] * 1.3 * size, b - normal[-1] * 1.3 * size], 0.6)
            self.put(m, np.ones((*self.shape, 3)) * colors[i % 2] * 0.92, self.height * 0 + 0.78)


def crest(d, at, colors, size):
    """A little shield with a lotus."""
    x, y = at
    s = 17 * size
    shield = lambda k: curve([(x - s * k, y - s * k), (x, y - s * 0.86 * k), (x + s * k, y - s * k), (x + s * 0.92 * k, y + s * 0.35 * k), (x, y + s * 1.35 * k), (x - s * 0.92 * k, y + s * 0.35 * k), (x - s * k, y - s * k)], 8)
    flat = np.ones((*d.shape, 3))
    d.put(d.mask(shield(1.16), 0.5), flat * (226, 190, 104), d.height + 0.05)
    d.put(d.mask(shield(0.94), 0.5), flat * colors[0], d.height)
    for angle in (-1.05, 1.05, -0.55, 0.55, 0):
        way, side = np.array([np.sin(angle), -np.cos(angle)]), np.array([np.cos(angle), np.sin(angle)])
        o = np.array([x, y + s * 0.42])
        petal = curve([o, o + way * s * 0.55 + side * s * 0.2, o + way * s * 1.02, o + way * s * 0.55 - side * s * 0.2, o], 8)
        d.put(d.mask(petal, 0.4), flat * (250, 240 - 12 * abs(angle), 226), d.height)


def dress(photo, relief, f):
    bottom, right = f['pad']
    photo, relief = (cv2.copyMakeBorder(a, 0, bottom, 0, right, cv2.BORDER_CONSTANT) for a in (photo, relief))
    h, w = photo.shape[:2]
    real = photo.astype(float)
    inside = relief[..., 1] / 255.0
    luma = real @ (0.3, 0.59, 0.11)
    d, s = Drawing((h, w)), f['size']
    house = f['house']
    ones = np.ones((h, w, 3))

    outline = np.vstack([curve(f['left']), curve(f['right'])[::-1]])
    body = d.fabric(outline, ROBE, 4.5, 0.42, 0.24, 0.6, 0)

    # The open front: lining, then a grey jumper, shirt and tie, and a pleated skirt
    (nx, ny), (wx, wy), (hx, hy) = f['neck'], f['waist'], f['hem']
    front = lambda g: np.vstack([
        curve([(nx - (26 + g) * s, ny - 10), (nx - (40 + g) * s, (ny + wy) / 2), (wx - (34 + g) * s, wy), (hx - (62 + g * 1.5) * s, hy + 30)]),
        curve([(nx + (26 + g) * s, ny - 10), (nx + (40 + g) * s, (ny + wy) / 2), (wx + (34 + g) * s, wy), (hx + (62 + g * 1.5) * s, hy + 30)])[::-1],
    ])
    lining = d.mask(front(11)) * body
    d.put(lining, ones * house[0] * (0.62 + 0.3 * np.sin(d.y / 23 * s)[..., None] * 0.4), ones[..., 0] * 0.6)
    m = d.mask(front(0)) * body
    u = d.across(m)
    pleat = 0.5 + 0.5 * np.sin(u * 44)
    knit = 1 + 0.1 * np.sin(d.x * 1.5) * np.sin(d.y * 1.2)
    skirt = np.clip((d.y - wy) / 6, 0, 1)
    light = (0.62 + 0.45 * np.sqrt(np.clip(1 - (2 * u - 1) ** 2, 0, 1)))
    jumper = np.array(KNIT, float) * (light * knit)[..., None]
    pleats = np.array((70, 66, 78), float) * (light * (0.7 + 0.5 * pleat))[..., None]
    d.put(m, jumper * (1 - skirt[..., None]) + pleats * skirt[..., None], 0.5 + 0.05 * light + 0.04 * pleat * skirt)
    hemline = d.mask([(0, wy - 9 * s), (w, wy - 9 * s), (w, wy), (0, wy)]) * m
    d.put(hemline, ones * house[1] * 0.8, d.height + 0.03)
    d.put(d.mask([(nx - 30 * s, ny - 12), (nx + 30 * s, ny - 12), (nx + 3, ny + 92 * s)]) * m, ones * (240, 236, 228), d.height + 0.03)
    tie = [(nx, ny), (nx + 1, ny + 45 * s), (nx + 2, ny + 112 * s)]
    d.ribbon(tie, 19 * s, house, 11 * s, 0.6, 0.45)

    for i, sleeve in enumerate(f['sleeves']):
        smooth = curve([*sleeve, sleeve[0]], 10)
        d.fabric(smooth, tuple(1.12 * c for c in ROBE), 1.6, 0.5, 0.26, 1.1 + 2 * i, 0.6)
    if f.get('wand'):
        a, b = map(np.array, f['wand'])
        n = np.array([a[1] - b[1], b[0] - a[0]]) / np.linalg.norm(a - b)
        d.put(d.mask([a + n * 4.2, b + n * 1.8, b - n * 1.8, a - n * 4.2], 0.6), ones * (150, 104, 62), ones[..., 0] * 0.8)
        hand = d.mask(f['hand']) * inside * (d.x < 152)
        d.put(hand, real, ones[..., 0] * 0.82, 0.0)

    crest(d, f['crest'], house if house[0] is not YELLOW else house[::-1], s * 0.85)
    d.put(d.mask(f['throat'], 1.2) * inside, real, ones[..., 0] * 0.55, 0.0)
    for end in f['ends'][::-1]:
        d.fringe(d.ribbon(end, 31 * s, house, 21 * s, 0.62, 0.12), house, s)
    d.ribbon(f['scarf'], 36 * s, house, 21 * s, 0.68)

    # Her own head, untouched. Below the chin only the dark hair is taken, not the old clothes.
    head = d.mask(curve([*f['head'], f['head'][0]], 6), 1.0) * inside
    if f['dark']:
        hair = np.clip((f['dark'] - cv2.GaussianBlur(luma, (0, 0), 0.8)) / 24, 0, 1)
        head *= np.where(d.y > f['jaw'], hair, 1)
    deep = relief[..., 0] / 255.0
    middle = np.median(deep[head > 0.9])
    d.put(head, real, np.clip(0.72 + (deep - middle) * 1.1, 0.35, 1), 0.0)

    solid = (d.alpha > 0.5).astype(np.uint8)
    count, labels, stats, _ = cv2.connectedComponentsWithStats(solid)
    largest = 1 + int(np.argmax(stats[1:, cv2.CC_STAT_AREA]))
    keep = cv2.dilate((labels == largest).astype(np.uint8), np.ones((5, 5)))
    alpha = d.alpha * keep
    distance = cv2.distanceTransform((alpha > 0.5).astype(np.uint8), cv2.DIST_L2, 5)
    edge = np.clip(distance / (0.06 * min(h, w)), 0, 1)
    height = np.clip(d.height, 0, 1) * np.sqrt(1 - (1 - edge) ** 2)
    background = d.color[alpha > 0.5].mean(0)
    a = alpha[..., None]
    picture = d.color * a + background * (1 - a)
    data = np.dstack([height, alpha, d.cloth * alpha])

    # Trim to the figure
    ys, xs = np.nonzero(alpha > 0.5)
    y0, y1, x0, x1 = max(0, ys.min() - 8), min(h, ys.max() + 9), max(0, xs.min() - 8), min(w, xs.max() + 9)
    return picture[y0:y1, x0:x1], data[y0:y1, x0:x1]


def main(source, target):
    for number, figure in FIGURES.items():
        name = f'{number:02d}'
        photo = cv2.imread(str(source / f'{name}-photo.webp'))[..., ::-1]
        relief = cv2.resize(cv2.imread(str(source / f'{name}-relief.png'))[..., ::-1], photo.shape[1::-1], interpolation=cv2.INTER_CUBIC)
        picture, data = dress(photo, relief, figure)
        cv2.imwrite(str(target / f'{name}-photo.webp'), picture[..., ::-1].round().astype(np.uint8), [cv2.IMWRITE_WEBP_QUALITY, 90])
        scale = RELIEF_SIDE / max(data.shape[:2])
        small = cv2.resize(data, None, fx=scale, fy=scale, interpolation=cv2.INTER_AREA)
        cv2.imwrite(str(target / f'{name}-relief.png'), (np.clip(small, 0, 1) * 255).round().astype(np.uint8)[..., ::-1])
        print(name, picture.shape)


if __name__ == '__main__':
    main(Path(sys.argv[1]), Path(sys.argv[2]))
