"""Process the 11 handwritten note photos into warm archival parchment cards
plus tiny glowing sepia-gold ornament thumbnails for the 3D particle Christmas tree.
"""
from pathlib import Path
import cv2
import numpy as np
from PIL import Image, ImageOps

SRC_DIR = Path(r'C:\Users\DELL\Downloads\1')
BASE = Path(r'C:\Users\DELL\Documents\Codex\2026-12-13\new-chat')
OUT_DIR = BASE / 'outputs' / 'assets' / 'cards'
OUT_DIR.mkdir(parents=True, exist_ok=True)

# Careful per-photo trim ratios (left, top, right, bottom) to remove dark desk/spine margins
# while keeping 100% of every handwritten word, date, signature, and doodle!
TRIMS = [
    (0.03, 0.02, 0.985, 0.945),  # 01 (34_53) 秋尽冬来
    (0.06, 0.02, 0.975, 0.945),  # 02 (35_53) 岁岁寒 立冬
    (0.05, 0.02, 0.985, 0.945),  # 03 (36_53) 想变成冬天的雪
    (0.05, 0.02, 0.975, 0.960),  # 04 (37_53) 晚上那句我忙完啦 to秋 佳鸿
    (0.05, 0.02, 0.980, 0.960),  # 05 (38_53) 小狗简笔画 我好想你
    (0.06, 0.02, 0.980, 0.965),  # 06 (39_53) 虽然隔着屏幕 嘴角微微上扬
    (0.05, 0.02, 0.985, 0.960),  # 07 (40_53) 鲜花小狐狸 我喜欢你 秋
    (0.05, 0.02, 0.980, 0.965),  # 08 (41_53) 圣诞快乐 我的秋 I love you
    (0.04, 0.02, 0.985, 0.965),  # 09 (42_53) 满脑子都是你 你得负责 @秋
    (0.04, 0.02, 0.985, 0.965),  # 10 (43_53) 亲爱的秋 我的选择里只有你
    (0.03, 0.015, 0.985, 0.985), # 11 (44_53) 长信 爱一个人就该始终爱一个人
]


def enhance_warm_parchment(rgb: np.ndarray) -> np.ndarray:
    """Flat-field illumination balance + warm cream archival paper tint + crisp espresso ink."""
    f = rgb.astype(np.float32) / 255.0
    # Smooth large-radius local paper background estimate to gently remove uneven phone shadow
    k = max(51, (min(f.shape[:2]) // 8) | 1)
    bg = cv2.GaussianBlur(f, (k, k), 0)
    # Normalize paper brightness gently (blend 62% flat-field + 38% natural photo tone so paper feels authentic!)
    paper_ref = np.percentile(bg, 85, axis=(0, 1), keepdims=True)
    norm = f / np.maximum(0.18, bg) * np.minimum(0.95, paper_ref + 0.14)
    blended = f * 0.36 + np.clip(norm, 0, 1) * 0.64

    # Neutralize cool blue-grey phone lighting and infuse warm luxury cream-ivory stationery tone
    # Estimate paper white point from upper-bright pixels
    lum = blended.mean(axis=2)
    hi = lum > np.percentile(lum, 72)
    wp = np.median(blended[hi], axis=0)
    target_paper = np.array([0.975, 0.942, 0.880], dtype=np.float32)  # Warm archival ivory #f9f0e0
    gain = target_paper / np.maximum(0.25, wp)
    balanced = np.clip(blended * gain[None, None, :], 0, 1)

    # Gentle S-curve contrast boost so handwritten ink reads super crisply while keeping soft paper grain
    # Pull ink slightly deeper warm charcoal-brown without harsh clipping
    dark_mask = np.clip((0.74 - balanced.mean(axis=2)) / 0.55, 0, 1)[:, :, None]
    out = balanced * (1.0 - 0.18 * dark_mask)
    # Very gentle unsharp mask for crisp pen strokes
    blur_s = cv2.GaussianBlur(out, (0, 0), 1.1)
    out = np.clip(out + 0.24 * (out - blur_s), 0, 1)
    # Subtle warm vignette around extreme 3% paper edge so it melts naturally into the picture frame mat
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
    preview_thumbs = []
    for idx, (f, trim) in enumerate(zip(files, TRIMS), start=1):
        im = ImageOps.exif_transpose(Image.open(f)).convert('RGB')
        w, h = im.size
        box = (int(w * trim[0]), int(h * trim[1]), int(w * trim[2]), int(h * trim[3]))
        cropped = im.crop(box)
        arr = enhance_warm_parchment(np.array(cropped))
        card = Image.fromarray(arr)
        # Full-view framed card (max width 1080, crisp handwritten readability, compact ~85-130 KB)
        if card.width > 1080:
            nh = int(round(card.height * 1080 / card.width))
            card = card.resize((1080, nh), Image.Resampling.LANCZOS)
        out_full = OUT_DIR / f'card-{idx:02d}.jpg'
        card.save(out_full, quality=86, optimize=True, progressive=True)

        # Miniature 3D ornament preview texture (tiny 192x256 warm sepia-gold preview, ~6 KB each!)
        # For tall card #11, take the upper-middle balanced 3:4 window for the 3D ornament miniature
        tw, th = card.size
        if th / tw > 1.55:
            crop_h = int(tw * 1.33)
            mini_src = card.crop((0, int((th - crop_h) * 0.25), tw, int((th - crop_h) * 0.25) + crop_h))
        else:
            mini_src = card
        mini = mini_src.resize((192, 256), Image.Resampling.LANCZOS)
        out_thumb = OUT_DIR / f'thumb-{idx:02d}.jpg'
        mini.save(out_thumb, quality=76, optimize=True)
        preview_thumbs.append((idx, card.size, out_full.stat().st_size, out_thumb.stat().st_size, card.copy()))
        print(f'card-{idx:02d}: {card.size} full={out_full.stat().st_size:,}B thumb={out_thumb.stat().st_size:,}B')

    # Save verification contact sheet of all 11 enhanced cards
    cols, rows, cw, ch = 4, 3, 340, 450
    sheet = Image.new('RGB', (cols * cw, rows * ch), (18, 13, 22))
    for i, (idx, sz, fs, ts, cim) in enumerate(preview_thumbs):
        cim.thumbnail((cw - 24, ch - 24), Image.Resampling.LANCZOS)
        x = (i % cols) * cw + (cw - cim.width) // 2
        y = (i // cols) * ch + (ch - cim.height) // 2
        sheet.paste(cim, (x, y))
    sheet.save(r'C:\Users\DELL\.gemini\antigravity\brain\fdad903c-223b-42b0-b73d-630e53b40005\scratch\cards_enhanced_sheet.jpg', quality=90)
    print('Done processing all 11 cards!')


if __name__ == '__main__':
    main()
