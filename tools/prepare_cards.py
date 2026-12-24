"""Process all 14 handwritten note photos in curated romantic storyline order
into ultra-compact, razor-sharp WebP cards + tiny ornament thumbnails.
"""
from pathlib import Path
import shutil
import cv2
import numpy as np
from PIL import Image, ImageOps

DL_DIR = Path(r'C:\Users\DELL\Downloads\1')
UPLOAD_DIR = Path(r'C:\Users\DELL\.gemini\antigravity\brain\fdad903c-223b-42b0-b73d-630e53b40005\.user_uploaded')
BASE = Path(r'C:\Users\DELL\Documents\Codex\2026-12-13\new-chat')
EXTRA_DIR = BASE / 'work' / 'extra-cards'
OUT_DIR = BASE / 'outputs' / 'assets' / 'cards'
EXTRA_DIR.mkdir(parents=True, exist_ok=True)
OUT_DIR.mkdir(parents=True, exist_ok=True)

# Copy the 3 newly added photos into work/extra-cards for reproducibility
NEW_SOURCES = {
    'new-zhengyuan.jpg': UPLOAD_DIR / 'media_1798100634033_dd8717e7.jpg',
    'new-always-love.jpg': UPLOAD_DIR / 'media_1798100638516_0fb202b2.jpg',
    'new-wenrou.jpg': UPLOAD_DIR / 'media_1798100642830_1dc265fa.jpg',
}
for name, src in NEW_SOURCES.items():
    if src.exists():
        shutil.copyfile(src, EXTRA_DIR / name)

# Curated 14-letter narrative order:
# 01-04: Winter arrival & fated encounter ("正缘")
# 05-10: Daytime/evening longing, playful joy & cute doodles
# 11-14: Deep devotion, unwavering choice, Christmas letter & eternal English vow
CURATED_CARDS = [
    (DL_DIR / '微信图片_20261221144858_34_53.jpg', (0.03, 0.02, 0.985, 0.945)),  # 01 期待有你的冬天
    (DL_DIR / '微信图片_20261221144858_35_53.jpg', (0.06, 0.02, 0.975, 0.945)),  # 02 岁至立冬，围炉相拥
    (DL_DIR / '微信图片_20261221144858_36_53.jpg', (0.05, 0.02, 0.985, 0.945)),  # 03 大地藏在雪里，你藏在我心里
    (EXTRA_DIR / 'new-zhengyuan.jpg',              (0.05, 0.015, 0.965, 0.965)), # 04 恰好什么都恰好 (NEW)
    (EXTRA_DIR / 'new-wenrou.jpg',                 (0.04, 0.015, 0.980, 0.965)), # 05 余下所有温柔，全都留给你 (NEW)
    (DL_DIR / '微信图片_20261221144858_37_53.jpg', (0.05, 0.02, 0.975, 0.960)),  # 06 忙完以后，终于可以好好想你
    (DL_DIR / '微信图片_20261221144858_39_53.jpg', (0.06, 0.02, 0.980, 0.965)),  # 07 压不住上扬的嘴角
    (DL_DIR / '微信图片_20261221144858_42_53.jpg', (0.04, 0.02, 0.985, 0.965)),  # 08 满脑子都是你，你得负责
    (DL_DIR / '微信图片_20261221144858_38_53.jpg', (0.05, 0.02, 0.980, 0.960)),  # 09 见面一定要狠狠抱住你
    (DL_DIR / '微信图片_20261221144858_40_53.jpg', (0.05, 0.02, 0.985, 0.960)),  # 10 我喜欢你，秋 ♡
    (DL_DIR / '微信图片_20261221144858_44_53.jpg', (0.03, 0.015, 0.985, 0.985)), # 11 爱一个人，就该始终爱一个人 (长信)
    (DL_DIR / '微信图片_20261221144858_43_53.jpg', (0.04, 0.02, 0.985, 0.965)),  # 12 我的选择里，只有你
    (DL_DIR / '微信图片_20261221144858_41_53.jpg', (0.05, 0.02, 0.980, 0.965)),  # 13 圣诞快乐，我的秋
    (EXTRA_DIR / 'new-always-love.jpg',            (0.03, 0.015, 0.975, 0.965)), # 14 Always, Honestly, Completely (NEW)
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

    smooth = cv2.bilateralFilter(balanced, d=5, sigmaColor=0.065, sigmaSpace=4.5)
    dark_mask = np.clip((0.76 - balanced.mean(axis=2)) / 0.52, 0, 1)[:, :, None]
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
    total_full, total_thumb = 0, 0
    for idx, (src_path, trim) in enumerate(CURATED_CARDS, start=1):
        im = ImageOps.exif_transpose(Image.open(src_path)).convert('RGB')
        w, h = im.size
        box = (int(w * trim[0]), int(h * trim[1]), int(w * trim[2]), int(h * trim[3]))
        cropped = im.crop(box)
        arr = enhance_warm_parchment(np.array(cropped))
        card = Image.fromarray(arr)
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
        print(f'card-{idx:02d}.webp: {card.size} full={fs:,}B thumb={ts:,}B ({src_path.name})')

    print(f'TOTAL: 14 full cards = {total_full/1024:.1f} KB, 14 thumbs = {total_thumb/1024:.1f} KB')


if __name__ == '__main__':
    main()
