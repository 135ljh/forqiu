"""Build the portrait packs from the locally masked source photograph."""
from pathlib import Path
import gzip
import struct

import cv2
import numpy as np
from PIL import Image
from scipy.stats import qmc


ASSETS = Path(__file__).resolve().parents[1] / 'assets'
SOURCE = ASSETS / 'person-new-fullbody-cutout.png'
# The visible skin is bounded by the strands falling over the forehead and jaw.
# Pixel coordinates refer to the 679 px wide reference cutout.
FACE = np.array([(444, 119), (452, 144), (450, 164), (443, 184),
                 (439, 200), (436, 209), (438, 217), (427, 230),
                 (422, 251), (407, 270), (389, 287), (370, 290),
                 (350, 280), (337, 267), (353, 246), (371, 218),
                 (389, 191), (410, 166), (429, 143)], dtype=np.int32)
COAT_SEAM = np.array([(201, 466), (211, 418), (228, 379), (249, 349),
                      (273, 325), (298, 307), (317, 301), (331, 305),
                      (345, 317), (355, 337), (363, 361), (369, 388)], dtype=np.int32)


def softstep(value, low, high):
    x = np.clip((value - low) / (high - low), 0, 1)
    return x * x * (3 - 2 * x)


def resample(body, mobile):
    photo = np.array(Image.open(SOURCE).convert('RGBA'))
    height, width = photo.shape[:2]
    top_height = round(height * .34)
    rgba = photo[:top_height]
    alpha = rgba[:, :, 3]
    subject = alpha > 104
    gray = cv2.cvtColor(rgba, cv2.COLOR_RGBA2GRAY).astype(np.float32) / 255
    # Filter photographic pixel noise before converting eye, nose and lip contrast to light.
    smooth_gray = cv2.bilateralFilter(gray, 11, .055, 4.0)
    large = cv2.GaussianBlur(smooth_gray, (0, 0), 10)
    skin = np.zeros(subject.shape, np.uint8)
    cv2.fillPoly(skin, [np.rint(FACE * width / 679).astype(np.int32)], 255)
    skin = cv2.GaussianBlur(skin.astype(np.float32) / 255, (0, 0), 4.2)
    profile = np.zeros(subject.shape, np.uint8)
    path = np.rint(FACE[1:11] * width / 679).astype(np.int32)
    cv2.polylines(profile, [path], False, 255, 3)
    profile = cv2.GaussianBlur(profile.astype(np.float32) / 255, (0, 0), 2)
    seam = np.zeros(subject.shape, np.uint8)
    seam_path = np.rint(COAT_SEAM * width / 679).astype(np.int32)
    cv2.polylines(seam, [seam_path], False, 255, 6)
    seam = cv2.GaussianBlur(seam.astype(np.float32) / 255, (0, 0), 2.8)
    hair_shadow = np.zeros(subject.shape, np.uint8)
    shadow_path = np.rint((COAT_SEAM[:8] - [8, 8]) * width / 679).astype(np.int32)
    cv2.polylines(hair_shadow, [shadow_path], False, 255, 13)
    hair_shadow = cv2.GaussianBlur(hair_shadow.astype(np.float32) / 255, (0, 0), 6.5)
    y_grid = np.arange(top_height, dtype=np.float32)[:, None]
    head_mix = 1 - softstep(y_grid, height * .155, height * .34)
    distance = cv2.distanceTransform(subject.astype(np.uint8), cv2.DIST_L2, 5)
    outline = np.exp(-distance / 4.5)
    density = head_mix * (.50 + (.07 if mobile else .22) * skin + .25 * outline + .26 * profile + .36 * seam)
    rng = np.random.default_rng(208 if mobile else 94)
    body_y = (.5 - body[:, 1] / 5.45) * height
    body = body[rng.random(len(body)) < softstep(body_y, height * .155, height * .34)].copy()
    body[:, 6] = 0
    # Scrambled samples cover the surface without a rectangular lattice.
    samples = qmc.Sobol(d=3, scramble=True, seed=17 if mobile else 61).random_base2(16)
    px, py = samples[:, 0] * width, samples[:, 1] * top_height
    ix, iy = px.astype(int), py.astype(int)
    valid = subject[iy, ix] & (samples[:, 2] < density[iy, ix])
    available = np.flatnonzero(valid)
    picked = rng.choice(available, min(len(available), 5400 if mobile else 10200), replace=False)
    px, py, ix, iy = px[picked], py[picked], ix[picked], iy[picked]
    skin_weight = skin[iy, ix]
    tone = smooth_gray[iy, ix]
    edge = outline[iy, ix]
    micro = np.clip(tone - large[iy, ix], -.10, .10)
    hair_light = .095 + .41 * np.sqrt(tone) + .41 * edge
    hair_light *= 1 - .27 * hair_shadow[iy, ix]
    hair_light += (.46 if mobile else .38) * seam[iy, ix]
    # Lift the photographed cheek and nose midtones, leaving the eye and lip shadows defined.
    exposed_tone = np.clip((tone - .065) / .57, 0, 1)
    skin_light = .105 + (1.13 if mobile else 1.20) * exposed_tone + 1.32 * micro
    skin_light += (.43 if mobile else .36) * profile[iy, ix]
    light = ((1 - skin_weight) * hair_light + skin_weight * np.maximum(.045, skin_light)) * rng.uniform(.88, 1.12, len(px))
    row_max = np.maximum(1, distance.max(axis=1))
    relief = .045 + .15 * np.sqrt(distance[iy, ix] / row_max[iy])
    # A shallow continuous face relief keeps the source alignment as the view tilts.
    z = relief + skin_weight * (.036 + .052 * tone) + rng.normal(0, .004, len(px))
    gold = np.array([1.32, .86, .44])
    ivory = np.array([1.31, .96, .63])
    color = (gold + (ivory - gold) * skin_weight[:, None]) * light[:, None]
    points = np.column_stack([(px - width / 2) * (5.45 / height),
                              (.5 - py / height) * 5.45, z, color,
                              skin_weight, rng.random(len(px))]).astype(np.float32)
    return np.concatenate([body, points])


def pack(points, target):
    # Spatial order makes nearby XYZ deltas and neighboring tones highly compressible.
    xy = points[:, :2]
    grid = np.rint((xy - xy.min(axis=0)) / (xy.max(axis=0) - xy.min(axis=0)) * 1023).astype(np.uint32)
    index = np.zeros(len(grid), dtype=np.uint32)
    for bit in range(10):
        index |= ((grid[:, 0] >> bit) & 1) << (2 * bit)
        index |= ((grid[:, 1] >> bit) & 1) << (2 * bit + 1)
    fields = points[np.argsort(index, kind='stable'), :7]
    low, high = fields.min(axis=0), fields.max(axis=0)
    step = (high - low) / np.array([65535, 65535, 65535, 255, 255, 255, 255])
    quantized = np.rint((fields - low) / np.where(step > 0, step, 1))
    header = struct.pack('<4sII', b'QIU2', len(fields), points.shape[1])
    header += low.astype('<f4').tobytes() + step.astype('<f4').tobytes()
    xyz = quantized[:, :3].astype('<u2').T.copy()
    deltas = np.diff(xyz, prepend=np.zeros((3, 1), dtype='<u2'), axis=1)
    payload = header + (deltas & 255).astype('u1').tobytes() + (deltas >> 8).astype('u1').tobytes()
    payload += quantized[:, 3:].astype('u1').T.copy().tobytes()
    target.write_bytes(gzip.compress(payload, compresslevel=9, mtime=0))
    print(f'{target.name}: {len(fields):,} points, {target.stat().st_size:,} bytes')


if __name__ == '__main__':
    original = np.fromfile(ASSETS / 'portrait-particles.bin', dtype='<f4').reshape(-1, 8)
    for mobile in (True, False):
        points = resample(original[::2] if mobile else original, mobile)
        pack(points, ASSETS / f"portrait-profile-v4{'.mobile' if mobile else ''}.qp")
