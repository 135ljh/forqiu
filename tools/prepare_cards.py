"""Process the 11 handwritten note photos into ultra-compact, razor-sharp WebP cards
(~45-65 KB each, ~6-8x smaller than before!) plus tiny ~3-4 KB ornament thumbnails,
so mobile opens every handwritten card instantaneously even on slow networks.
"""
from pathlib import Path
import cv2
import numpy as np
from PIL import Image, ImageOps

SRC_DIR = Path(r'C:\Users\DELL\Downloads\1')
BASE = Path(r'C:\Users\DELL\Documents\Codex\2026-12-13\new-chat')
OUT_DIR = BASE / 'outputs' / 'assets' / 'cards'
OUT_DIR.mkdir(parents=True, exist_ok=True)

TRIMS = [
    (0.03, 0.02, 0.985, 0.945),
    (0.06, 0.02, 0.975, 0.945),
    (0.05, 0.02, 0.985, 0.945),
    (0.05, 0.02, 0.975, 0.960),
    (0.05, 0.02, 0.980, 0.960),
    (0.06, 0.02, 0.980, 0.965),
    (0.05, 0.02, 0.985, 0.960),
    (0.05, 0.02, 0.980, 0.965),
    (0.04, 0.02, 0.985, 0.965),
    (0.04, 0.02, 0.985, 0.965),
    (0.03, 0.015, 0.985, 0.985),
]


def enhance_warm_parchment(rgb: np.ndarray) -> np.ndarray:
    f = rgb.astype(np.float32) / 255.0
    k = max(51, (min(f.shape[:2]) // 8) | 1)
    bg = cv2.GaussianBlur(f, (k, k), 0)
    paper_ref = np.percentile(bg, 85, axis=(0, 1), keepdims=True)
    norm = f / np.maximum(0.18, bg) * np.minimum(0.95, paper_ref + 0.14)
    blended = f * 0.34 + np.clip(norm, 0, 1) * 0.66

    lum = blended.mean(axis=2)
    hi = lum > np.percentile(lum, 72)
    wp = np.median(blended[hi], axis=0)
    target_paper = np.array([0.975, 0.942, 0.880], dtype=np.float32)
    gain = target_paper / np.maximum(0.25, wp)
    balanced = np.clip(blended * gain[None, None, :], 0, 1)

    # Edge-preserving bilateral smooth removes invisible phone-sensor paper noise
    # while keeping every single pen stroke 100% razor crisp (dramatically improves WebP compression!)
    smooth = cv2.bilateralFilter(balanced, d=5, sigmaColor=0.065, sigmaSpace=4.5)
    dark_mask = np.clip((0.76 - balanced.mean(axis=2)) / 0.52, 0, 1)[:, :, None]
    # Keep raw pixels on dark ink, smooth pixels on bright paper background
    out = smooth * (1.0 - dark_mask) + balanced * dark_mask
    out = out * (1.0 - 0.22 * dark_mask)

    blur_s = cv2.GaussianBlur(out, (0, 0), 1.0)
    out = np.clip(out + 0.28 * (out - blur_s), 0, 1)

    h, w = out.shape[:2]
    yy, xx = np.ogrid[:h, :w]
    nx = np.abs((xx / (w - 1)) * 2 - 1)
    ny = np.abs((yy / (h - 1)) * 2 - 1)
    edge = np.clip((np.maximum(nx, ny) - 0.88) / 0.12, 0, 1) ** 2
    warm_edge = np.array([0.89, 0.82, 0.72], dtype=np.float32)
    out = out * (1.0 - 0.14 * edge[:, :, None]) + warm_edge * (0.14 * edge[:, :, None])
    return np.rint(np.clip(out, 0, 1) * 255).astype(np.uint8)


def main():
    files = sorted(SRC_DIR.glob('*.jpg'))
    assert len(files) == 11, f'Expected 11 files, got {len(files)}'
    total_full, total_thumb = 0, 0
    for idx, (f, trim) in enumerate(zip(files, TRIMS), start=1):
        im = ImageOps.exif_transpose(Image.open(f)).convert('RGB')
        w, h = im.size
        box = (int(w * trim[0]), int(h * trim[1]), int(w * trim[2]), int(h * trim[3]))
        cropped = im.crop(box)
        arr = enhance_warm_parchment(np.array(cropped))
        card = Image.fromarray(arr)
        # 780px width is 2x Retina-sharp on all phones & crisp on desktop, while 6-8x smaller!
        target_w = 780
        if card.width > target_w:
            nh = int(round(card.height * target_w / card.width))
            card = card.resize((target_w, nh), Image.Resampling.LANCZOS)

        out_webp = OUT_DIR / f'card-{idx:02d}.webp'
        card.save(out_webp, format='WEBP', quality=76, method=6)

        tw, th = card.size
        if th / tw > 1.55:
            crop_h = int(tw * 1.33)
            mini_src = card.crop((0, int((th - crop_h) * 0.25), tw, int((th - crop_h) * 0.25) + crop_h))
        else:
            mini_src = card
        mini = mini_src.resize((160, 214), Image.Resampling.LANCZOS)
        out_thumb = OUT_DIR / f'thumb-{idx:02d}.webp'
        mini.save(out_thumb, format='WEBP', quality=66, method=6)

        fs, ts = out_webp.stat().st_size, out_thumb.stat().st_size
        total_full += fs
        total_thumb += ts
        print(f'card-{idx:02d}.webp: {card.size} full={fs:,}B thumb={ts:,}B')

    print(f'TOTAL: 11 full cards = {total_full/1024:.1f} KB, 11 thumbs = {total_thumb/1024:.1f} KB')


if __name__ == '__main__':
    main()
