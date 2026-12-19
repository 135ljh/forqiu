"""Rebuild complete seated dog 3D particle cloud (with full rounded haunch & curled fluffy tail)."""
from pathlib import Path
import gzip
import json
import struct
import cv2
import numpy as np
from PIL import Image
from scipy.spatial import cKDTree

BASE = Path(__file__).resolve().parents[1]
ASSETS = BASE / 'outputs' / 'assets'
clip = lambda v: np.clip(v, 0, 1)


def build_dog_points(count, seed=97):
    rgba = np.array(Image.open(ASSETS / 'dog-cutout.png').convert('RGBA'))
    mask = rgba[:, :, 3] > 95
    h, w = mask.shape
    gray = cv2.cvtColor(rgba[:, :, :3], cv2.COLOR_RGB2GRAY).astype(np.float32) / 255.0
    clahe = cv2.createCLAHE(clipLimit=1.8, tileGridSize=(10, 12)).apply((gray * 255).astype(np.uint8)).astype(np.float32) / 255.0

    dist = cv2.distanceTransform(mask.astype('uint8'), cv2.DIST_L2, 5)
    rim = np.exp(-dist / 4.8)
    edge = cv2.Canny((gray * 255).astype(np.uint8), 35, 90).astype(np.float32) / 255.0
    edge[dist < 2.5] = 0

    y, x = np.nonzero(mask)
    coords = np.column_stack([x, y])
    # Extra gentle sampling density on fur rim, muzzle/ears, and fluffy tail plume so every curve shines!
    tail_zone = ((x > w * 0.72) & (y > h * 0.45)).astype(np.float32)
    weight = 1.0 + 1.8 * rim[y, x] + 0.65 * edge[y, x] + 0.45 * tail_zone

    rng = np.random.default_rng(seed)
    pts = coords[rng.choice(len(coords), count, replace=False, p=weight / weight.sum())].astype(float)
    # 2 rounds of Voronoi relaxation for silky, organic, non-clumpy gold-grain distribution
    for _ in range(2):
        ids = cKDTree(pts).query(coords, workers=4)[1]
        mass = np.maximum(.01, np.bincount(ids, weight, minlength=count))
        centroid = np.column_stack([np.bincount(ids, weight * a, minlength=count) / mass for a in (x, y)])
        pts += 0.76 * (centroid - pts)

    u, v = pts.T
    iu = np.clip(np.rint(u).astype(int), 0, w - 1)
    iv = np.clip(np.rint(v).astype(int), 0, h - 1)

    # Normalize coordinates keeping exact vertical scale (5.0 units tall, centered cleanly)
    scale = 5.0 / h
    px = (u - 0.5 * w) * scale
    py = (0.5 * h - v) * scale

    # True 3D sculptural depth: rounded plump chest, haunch, and fluffy back-curving tail (front + rear shell)
    row_max = np.maximum(1.0, dist.max(axis=1)[iv])
    thickness = np.sqrt(np.clip(dist[iv, iu] / row_max, 0, 1)) * 0.52
    back_shell = rng.random(count) < 0.24
    z = np.where(back_shell, -thickness * 0.78, thickness)
    z += rng.normal(0, 0.018, count)
    # Give the fluffy tail a gentle 3D curve slightly behind the haunch
    tail_mask = (u > w * 0.77) & (v > h * 0.48)
    z = np.where(tail_mask, z - 0.14 * ((u - w * 0.77) / (w * 0.23)), z)

    light = gray[iv, iu]
    local = clahe[iv, iu]
    contour = rim[iv, iu]

    # Champagne-gold & warm ivory-amber fur palette (matches luxury aesthetic, keeps dark muzzle & eye contrast!)
    t = clip(0.32 + (1.0 - v / h) * 0.55)
    ramp = np.array([
        [0.64, 0.36, 0.17],
        [0.86, 0.56, 0.30],
        [0.97, 0.76, 0.50],
        [1.00, 0.90, 0.71],
        [1.00, 0.97, 0.87],
    ])
    idx = np.minimum((t * 4).astype(int), 3)
    frac = (t * 4 - idx)[:, None]
    col = ramp[idx] * (1 - frac) + ramp[idx + 1] * frac
    # sRGB to linear
    col = np.where(col <= 0.04045, col / 12.92, ((col + 0.055) / 1.055) ** 2.4)

    # Boost luminous fur texture and ensure tail & lower haunch glow warmly (never disappear into black!)
    shade = 0.048 + (light ** 1.28) * 0.68 + local * 0.13 + contour * 0.16
    shade = np.where(tail_mask, shade * 1.12, shade)
    shade *= 0.84 + rng.random(count) * 0.32
    col *= shade[:, None]

    accent = (contour > 0.55).astype(np.float32)
    return np.column_stack([px, py, z, col, accent, rng.random(count)]).astype('<f4')


def encode_qiu2(points, target):
    """Morton-sorted QIU2 delta-coded compact format (fully supported by particle-data.js)."""
    count, stride = points.shape
    low = points[:, :7].min(axis=0).astype('<f4')
    high = points[:, :7].max(axis=0).astype('<f4')
    # XYZ 16-bit quantized, RGBA/accent 8-bit quantized
    step = np.zeros(7, dtype='<f4')
    step[:3] = np.where(high[:3] > low[:3], (high[:3] - low[:3]) / 65535.0, 1.0)
    step[3:7] = np.where(high[3:7] > low[3:7], (high[3:7] - low[3:7]) / 255.0, 1.0)

    qxyz = np.rint((points[:, :3] - low[:3]) / step[:3]).astype(np.uint32)
    qxyz = np.clip(qxyz, 0, 65535)
    # 3D Morton code (10 bits per axis) for optimal delta compression
    morton = np.zeros(count, dtype=np.uint32)
    for b in range(10):
        for ax in range(3):
            morton |= ((qxyz[:, ax] >> (b + 6)) & 1) << (3 * b + ax)
    order = np.argsort(morton)

    qxyz = qxyz[order]
    deltas = np.zeros_like(qxyz, dtype=np.uint16)
    deltas[0] = qxyz[0].astype(np.uint16)
    deltas[1:] = ((qxyz[1:].astype(np.int32) - qxyz[:-1].astype(np.int32)) & 65535).astype(np.uint16)

    lo_bytes = (deltas & 255).astype(np.uint8).T.copy().tobytes()
    hi_bytes = (deltas >> 8).astype(np.uint8).T.copy().tobytes()
    qcol = np.clip(np.rint((points[order, 3:7] - low[3:7]) / step[3:7]), 0, 255).astype(np.uint8).T.copy().tobytes()

    header = struct.pack('<4sII', b'QIU2', count, stride) + low.tobytes() + step.tobytes()
    payload = gzip.compress(header + lo_bytes + hi_bytes + qcol, compresslevel=9, mtime=0)
    target.write_bytes(payload)
    print(f'{target.name}: {count} pts, {len(payload):,} bytes')


if __name__ == '__main__':
    pts_desktop = build_dog_points(34000, seed=97)
    (ASSETS / 'dog-particles.bin').write_bytes(pts_desktop.tobytes())
    encode_qiu2(pts_desktop, ASSETS / 'dog-particles.qp')

    pts_mobile = build_dog_points(23000, seed=197)
    encode_qiu2(pts_mobile, ASSETS / 'dog-particles-compact.mobile.qp')
    encode_qiu2(pts_mobile, ASSETS / 'dog-particles.mobile.qp')

    (ASSETS / 'dog-meta.json').write_text(json.dumps({
        'count': len(pts_desktop),
        'stride': 8,
        'source': 'Complete seated dog with full rounded haunch and fluffy curled-up tail in 3D gold particles.'
    }))
