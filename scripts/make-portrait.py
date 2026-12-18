#!/usr/bin/env python3
"""Build the studio portrait master from the original shoreline photo.

Inputs (committed):
  public/images/portrait.png          original photo (kept untouched)
  scripts/assets/portrait-mask.png    person mask from macOS Vision
                                     (VNGeneratePersonSegmentationRequest, 1512x2016)

Output:
  scripts/assets/portrait-studio.jpg  2150x2688 (4:5) studio composite;
                                      scripts/make-assets.mjs derives 560/880 avif/webp/jpg.

Run: python3 scripts/make-portrait.py
"""
from pathlib import Path

import numpy as np
from PIL import Image, ImageFilter

ROOT = Path(__file__).resolve().parent.parent
SOURCE = ROOT / "public/images/portrait.png"
MASK = ROOT / "scripts/assets/portrait-mask.png"
OUT = ROOT / "scripts/assets/portrait-studio.jpg"

# 4:5 head-and-shoulders frame measured on the 3024x4032 original.
FRAME_W, FRAME_H = 2400, 3000
FRAME_LEFT, FRAME_TOP = 542, -236

# Studio seamless: warm plaster, light pooling behind the head, edges falling off.
BACK_LIGHT = np.array([0.905, 0.864, 0.786], dtype=np.float32)
BACK_EDGE = np.array([0.688, 0.636, 0.542], dtype=np.float32)


def gaussian_blur_channel(channel: np.ndarray, radius: float) -> np.ndarray:
    image = Image.fromarray((np.clip(channel, 0, 1) * 255).astype(np.uint8))
    blurred = image.filter(ImageFilter.GaussianBlur(radius))
    return np.asarray(blurred, dtype=np.float32) / 255.0


def build_backdrop(width: int, height: int) -> np.ndarray:
    yy, xx = np.mgrid[0:height, 0:width].astype(np.float32)
    cx, cy = width * 0.44, height * 0.34
    dist = np.sqrt(((xx - cx) / (width * 0.82)) ** 2 + ((yy - cy) / (height * 0.72)) ** 2)
    falloff = np.clip(dist, 0, 1.25) ** 1.35
    light = np.clip(1.0 - falloff, 0, 1)[..., None]
    backdrop = BACK_EDGE + (BACK_LIGHT - BACK_EDGE) * light
    # broad vertical studio falloff: slightly darker toward the bottom edge
    vertical = 1.0 - 0.10 * (yy / height) ** 2.2
    return backdrop * vertical[..., None]


def neutralise_greens(rgb: np.ndarray) -> np.ndarray:
    """Pull saturation out of the green stripes so the tee reads charcoal, not beachwear."""
    r, g, b = rgb[..., 0], rgb[..., 1], rgb[..., 2]
    is_green = (g > r * 1.06) & (g > b * 1.04)
    luma = 0.2126 * r + 0.7152 * g + 0.0722 * b
    out = rgb.copy()
    for channel in range(3):
        mixed = rgb[..., channel] * 0.30 + luma * 0.70
        out[..., channel] = np.where(is_green, mixed, rgb[..., channel])
    # deepen the darks a touch so the stripes sit under the face instead of shouting
    return np.where(is_green[..., None], out * 0.90, out)


def grade(rgb: np.ndarray) -> np.ndarray:
    graded = neutralise_greens(rgb)
    luma = (0.2126 * graded[..., 0] + 0.7152 * graded[..., 1] + 0.0722 * graded[..., 2])[..., None]
    graded = luma + (graded - luma) * 0.84
    graded = (graded - 0.5) * 1.085 + 0.5 + 0.016
    graded = graded * np.array([1.05, 0.995, 0.945], dtype=np.float32)
    return np.clip(graded, 0, 1)


def main() -> None:
    original = Image.open(SOURCE).convert("RGB")
    width, height = original.size
    photo = np.asarray(original, dtype=np.float32) / 255.0

    # The Vision mask is a soft probability map: erode it at full resolution so the
    # cool sky/ocean fringe of the beach photo never bleeds onto the warm seamless.
    mask_image = Image.open(MASK).convert("L").resize((width, height), Image.LANCZOS)
    mask_image = mask_image.filter(ImageFilter.MinFilter(7)).filter(ImageFilter.GaussianBlur(1.1))
    alpha = np.asarray(mask_image, dtype=np.float32) / 255.0

    # Subject layer: graded photo with its alpha.
    subject_rgb = grade(photo)

    # Place the frame onto the studio canvas.
    canvas = build_backdrop(FRAME_W, FRAME_H)
    alpha_canvas = np.zeros((FRAME_H, FRAME_W), dtype=np.float32)
    rgb_canvas = np.zeros((FRAME_H, FRAME_W, 3), dtype=np.float32)

    src_x0, src_y0 = max(FRAME_LEFT, 0), max(FRAME_TOP, 0)
    src_x1, src_y1 = min(FRAME_LEFT + FRAME_W, width), min(FRAME_TOP + FRAME_H, height)
    dst_x0, dst_y0 = src_x0 - FRAME_LEFT, src_y0 - FRAME_TOP
    dst_x1 = dst_x0 + (src_x1 - src_x0)
    dst_y1 = dst_y0 + (src_y1 - src_y0)

    rgb_canvas[dst_y0:dst_y1, dst_x0:dst_x1] = subject_rgb[src_y0:src_y1, src_x0:src_x1]
    alpha_canvas[dst_y0:dst_y1, dst_x0:dst_x1] = alpha[src_y0:src_y1, src_x0:src_x1]

    # Seamless backdrop: the floor-side cast shadow, kept below the shoulder line so no
    # dark contour clouds the hair. A camera-left key throws it to the lower right.
    yy, xx = np.mgrid[0:FRAME_H, 0:FRAME_W].astype(np.float32)
    shadow = np.zeros_like(alpha_canvas)
    shift_x, shift_y = 78, 96
    shadow[shift_y:, shift_x:] = alpha_canvas[:-shift_y, :-shift_x]
    below_shoulders = np.clip((yy - 1050) / 600.0, 0, 1)
    shadow = gaussian_blur_channel(shadow, 80) * 0.36 * below_shoulders
    contact = gaussian_blur_channel(alpha_canvas, 10) * 0.10 * below_shoulders
    canvas *= (1.0 - np.clip(shadow + contact, 0, 0.45))[..., None]

    # Key light: warm from upper left, falling off to the right across backdrop and subject.
    key = 1.16 - 0.29 * (xx / FRAME_W) - 0.05 * (yy / FRAME_H)
    rgb_canvas *= key[..., None]

    # Face light: soft pool on the face (measured on the original: centre ~1772, 800).
    face_x, face_y = 1772 - FRAME_LEFT, 800 - FRAME_TOP
    face_pool = np.exp(-(((xx - face_x) / 560.0) ** 2 + ((yy - face_y) / 700.0) ** 2))
    rgb_canvas *= (1.0 + 0.07 * face_pool)[..., None]

    # Chin shadow spilling onto the collar and shirt.
    chin_x, chin_y = face_x + 20, face_y + 640
    chin = np.exp(-(((xx - chin_x) / 420.0) ** 2 + ((yy - chin_y) / 330.0) ** 2))
    rgb_canvas *= (1.0 - 0.16 * chin)[..., None]

    # Composite subject over backdrop.
    composite = rgb_canvas * alpha_canvas[..., None] + canvas * (1.0 - alpha_canvas[..., None])

    # Global vignette + light grain so backdrop and subject share one exposure.
    vignette = 1.0 - 0.075 * np.clip(
        np.sqrt(((xx - FRAME_W / 2) / (FRAME_W * 0.62)) ** 2 + ((yy - FRAME_H / 2) / (FRAME_H * 0.66)) ** 2) - 0.55,
        0,
        1.2,
    )
    composite *= np.clip(vignette, 0.88, 1.0)[..., None]
    rng = np.random.default_rng(20261218)
    grain = rng.normal(0.0, 0.0065, (FRAME_H, FRAME_W, 1)).astype(np.float32)
    composite = np.clip(composite + grain, 0, 1)

    master = Image.fromarray((composite * 255).round().astype(np.uint8))
    master = master.filter(ImageFilter.UnsharpMask(radius=2.0, percent=80, threshold=2))
    OUT.parent.mkdir(parents=True, exist_ok=True)
    master.save(OUT, "JPEG", quality=92, subsampling=1)
    print(f"wrote {OUT.relative_to(ROOT)} {master.size}")


if __name__ == "__main__":
    main()
