"""Cuts the figure out of portraits and sketches, so that the picture can move around it.

    python living_layers.py PHOTO_DIR ../gallery/pictures MODEL_DIR

  NN-figure.webp  the figure of a designed portrait, on nothing
  NN-line.webp    the figure of a pencil sketch, on nothing

The figure keeps its pixels: only the scenery, drawn by src/living, is animated.
See prepare_photos.py for the folders.
"""
import json
import sys
from pathlib import Path

import cv2
import numpy as np
from PIL import Image

from design_portraits import DESIGNS, place_figure
from prepare_photos import SUFFIXES, cutout, load, sketch

PORTRAITS = (1, 2, 5, 6, 7, 8)
SKETCHES = (1, 2, 3, 5, 6, 7)


def save(path, colour, alpha, quality):
    # Nothing of the old background stays behind in the transparent part
    near = cv2.dilate((alpha > 0.004).astype(np.uint8), np.ones((5, 5)))[..., None]
    out = np.dstack([colour * near, np.round(np.clip(alpha, 0, 1) * 255)]).astype(np.uint8)
    Image.fromarray(out, 'RGBA').save(path, quality=quality)


def main(source, target, models):
    import onnxruntime as ort

    source, target = Path(source), Path(target)
    edits = json.loads((source / 'edits.json').read_text())
    seg = ort.InferenceSession(str(Path(models) / 'seg.onnx'))
    photos = sorted(p for p in source.iterdir() if p.suffix.lower() in SUFFIXES)
    for number, path in enumerate(photos, 1):
        if number not in PORTRAITS + SKETCHES:
            continue
        edit = edits.get(path.name, {})
        image = load(path, edit)
        mask = cutout(seg, image)
        if shape := edit.get('hide'):
            points = np.array(shape) * image.shape[1::-1]
            mask = cv2.fillPoly(mask.copy(), [points.astype(np.int32)], 0)
        if number in PORTRAITS:
            figure, alpha = place_figure(image, mask, DESIGNS[edit['design']]()[1])
            save(target / f'{number:02d}-figure.webp', figure * 255, alpha, 84)
        if number in SKETCHES:
            # Drawn without the pencil circle, which moves
            whole = edit.get('keepBackground', False)
            line = sketch(image, mask, whole, circle=False)
            alpha = np.ones_like(mask) if whole else cv2.GaussianBlur(mask.astype(np.float32), (0, 0), 2)
            save(target / f'{number:02d}-line.webp', line, alpha, 72)
        print(number, path.name)


if __name__ == '__main__':
    main(*sys.argv[1:4])
