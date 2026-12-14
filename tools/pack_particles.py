"""Quantize source point clouds with sub-pixel precision; gzip the columns."""
from pathlib import Path
import gzip
import struct
import numpy as np

ROOT = Path(__file__).resolve().parents[1] / 'assets'
FILES = ['portrait-particles', 'dog-particles', 'corgi-charm-particles',
         'butterfly-charm-particles', 'deer-surface', 'male-umbrella-particles']

def encode(name, mobile):
    stride = 7 if name == 'deer-surface' else 8
    raw = np.fromfile(ROOT / (name + '.bin'), dtype='<f4').reshape(-1, stride)
    original = raw
    # Keep every portrait point on desktop, and the exact existing alternate points on phones.
    if name == 'portrait-particles':
        if mobile:
            raw = raw[::2]
    else:
        limit = 23000 if mobile else 34000
        if name == 'butterfly-charm-particles':
            limit = 5980 if mobile else 8840
        if name == 'corgi-charm-particles':
            limit = 17020 if mobile else 25160
        if len(raw) > limit:
            indices = ((np.arange(limit) + .5) * len(raw) / limit).astype(int)
            raw = raw[indices]
    low, high = raw.min(axis=0), raw.max(axis=0)
    step = (high - low) / 65535
    safe_step = np.where(step == 0, 1, step)
    values = np.rint((raw - low) / safe_step).astype('<u2')
    restored = low + values * step
    assert np.max(np.abs(restored[:, :3] - raw[:, :3])) < .0001
    # Material categories, masks and umbrella/head flags must survive losslessly.
    category = 6
    assert np.array_equal(np.round(restored[:, category]), np.round(raw[:, category]))
    header = struct.pack('<4sII', b'QIU1', len(raw), stride)
    header += low.astype('<f4').tobytes() + step.astype('<f4').tobytes()
    payload = gzip.compress(header + values.T.copy().tobytes(), compresslevel=9, mtime=0)
    suffix = '.mobile.qp' if mobile else '.qp'
    (ROOT / (name + suffix)).write_bytes(payload)
    print(f'{name}{suffix}: {len(payload):,} bytes (source {original.nbytes:,})')

for file in FILES:
    encode(file, False)
    encode(file, True)
