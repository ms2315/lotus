"""Turns photos into museum pieces: photo, pencil sketch, and a depth map with cutout.

Runs entirely on this computer; nothing is uploaded.

    pip install onnxruntime opencv-python-headless pillow numpy
    python prepare_photos.py PHOTO_DIR OUTPUT_DIR MODEL_DIR

MODEL_DIR holds depth.onnx (Depth Anything V2 small) and seg.onnx (IS-Net general use).
Files are numbered 01, 02 ... in the order of the photo names.

  NN-photo.webp   the picture
  NN-sketch.webp  the same picture in pencil
  NN-relief.png   red: height of the figure, green: its cutout
"""
import json
import sys
from pathlib import Path

import cv2
import numpy as np
from PIL import Image, ImageOps

MAX_SIDE = 1000
RELIEF_SIDE = 512
SUFFIXES = {'.jpg', '.jpeg', '.png', '.webp'}


def load(path, edit):
    image = np.array(ImageOps.exif_transpose(Image.open(path)).convert('RGB'))
    if box := edit.get('erase'):  # paint over a small window with what surrounds it
        x0, y0, x1, y1 = box
        mask = np.zeros(image.shape[:2], np.uint8)
        mask[y0:y1, x0:x1] = 255
        image = cv2.inpaint(image, mask, 9, cv2.INPAINT_TELEA)
    if box := edit.get('crop'):
        x0, y0, x1, y1 = box
        image = image[y0:y1, x0:x1]
    scale = min(1, MAX_SIDE / max(image.shape[:2]))
    return cv2.resize(image, None, fx=scale, fy=scale, interpolation=cv2.INTER_AREA)


def normalise(a, inside=None):
    lo, hi = np.percentile(a if inside is None else a[inside], (1, 99))
    return np.clip((a - lo) / max(hi - lo, 1e-6), 0, 1)


def cutout(model, image):
    x = cv2.resize(image, (1024, 1024)).astype(np.float32) / 255 - 0.5
    y = model.run(None, {model.get_inputs()[0].name: x.transpose(2, 0, 1)[None]})[0][0, 0]
    mask = cv2.resize(normalise(y), image.shape[1::-1])
    # Keep the largest figure only
    count, labels, stats, _ = cv2.connectedComponentsWithStats((mask > 0.5).astype(np.uint8))
    if count > 1:
        largest = 1 + int(np.argmax(stats[1:, cv2.CC_STAT_AREA]))
        near = cv2.dilate((labels == largest).astype(np.uint8), np.ones((5, 5)))
        mask = mask * near
    return mask


def depth(model, image):
    h, w = image.shape[:2]
    scale = 518 / min(h, w)
    size = (round(w * scale / 14) * 14, round(h * scale / 14) * 14)
    x = cv2.resize(image, size, interpolation=cv2.INTER_CUBIC).astype(np.float32) / 255
    x = (x - [0.485, 0.456, 0.406]) / [0.229, 0.224, 0.225]
    y = model.run(None, {model.get_inputs()[0].name: x.transpose(2, 0, 1)[None].astype(np.float32)})[0][0]
    return cv2.resize(y, (w, h))


def relief(d, mask):
    """Depth inside the figure, rounded off towards the outline."""
    solid = mask > 0.5
    height = normalise(d, solid)
    distance = cv2.distanceTransform(solid.astype(np.uint8), cv2.DIST_L2, 5)
    edge = np.clip(distance / (0.09 * min(mask.shape)), 0, 1)
    height = (0.25 + 0.75 * height) * np.sqrt(1 - (1 - edge) ** 2)
    out = np.dstack([height, mask, np.zeros_like(mask)])
    scale = RELIEF_SIDE / max(mask.shape)
    return (cv2.resize(out, None, fx=scale, fy=scale, interpolation=cv2.INTER_AREA) * 255).astype(np.uint8)


def sketch(image, mask):
    grey = cv2.createCLAHE(2.0, (8, 8)).apply(cv2.cvtColor(image, cv2.COLOR_RGB2GRAY))
    grey = cv2.bilateralFilter(grey, 7, 40, 7)
    fine, broad = (cv2.divide(grey, 255 - cv2.GaussianBlur(255 - grey, (0, 0), s), scale=256) for s in (4, 14))
    lines = (fine.astype(np.float32) * broad / 255) / 255
    # The surroundings are only hinted at
    strength = 0.25 + 0.75 * cv2.GaussianBlur(mask, (0, 0), 6)
    grain = np.random.default_rng(1).normal(0, 0.03, lines.shape)
    tone = 1 - (1 - np.clip(lines, 0, 1) ** 1.6) * strength + grain * (lines < 0.97)
    paper, pencil = np.array([250, 246, 238.0]), np.array([62, 54, 50.0])
    t = np.clip(tone, 0, 1)[..., None]
    return (pencil + (paper - pencil) * t).astype(np.uint8)


def main(source, target, models):
    import onnxruntime as ort  # only needed for real photos

    source, target, models = Path(source), Path(target), Path(models)
    target.mkdir(parents=True, exist_ok=True)
    edits_file = source / 'edits.json'
    edits = json.loads(edits_file.read_text()) if edits_file.exists() else {}
    seg = ort.InferenceSession(str(models / 'seg.onnx'))
    deep = ort.InferenceSession(str(models / 'depth.onnx'))
    photos = sorted(p for p in source.iterdir() if p.suffix.lower() in SUFFIXES)
    for number, path in enumerate(photos, 1):
        name = f'{number:02d}'
        if (target / f'{name}-relief.png').exists():
            continue  # delete a picture's files to make it again
        image = load(path, edits.get(path.name, {}))
        mask = cutout(seg, image)
        # Written from pixels, so no camera or location data is carried over
        Image.fromarray(image).save(target / f'{name}-photo.webp', quality=80)
        Image.fromarray(sketch(image, mask)).save(target / f'{name}-sketch.webp', quality=72)
        Image.fromarray(relief(depth(deep, image), mask)).save(target / f'{name}-relief.png', optimize=True)
        print(name, path.name, image.shape[1::-1], f'figure {mask.mean():.0%}')


if __name__ == '__main__':
    main(*sys.argv[1:4])
