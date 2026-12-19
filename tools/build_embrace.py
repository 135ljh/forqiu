"""Build seamless 3D split embrace particle clouds (embrace-her-v5 + embrace-him-v5)
from the studio-isolated full-body tight embrace cutout.
Global Voronoi integration ensures 100% seamless luminance & density across both halves.
"""
from pathlib import Path
import gzip
import struct
import cv2
import numpy as np
from PIL import Image
from scipy.spatial import cKDTree

BASE = Path(__file__).resolve().parents[1]
ASSETS = BASE / 'outputs' / 'assets'
clip = lambda v: np.clip(v, 0, 1)


def design_embrace():
    rgba = np.array(Image.open(ASSETS / 'couple-embrace-cutout.png').convert('RGBA'))
    mask = rgba[:, :, 3] > 95
    gray = cv2.cvtColor(rgba, cv2.COLOR_RGBA2GRAY).astype('f') / 255.0

    def blur(a, sigma):
        return cv2.GaussianBlur(a.astype('f'), (0, 0), sigma)

    def region(path, feather=3):
        a = np.zeros_like(gray)
        cv2.fillPoly(a, [np.array(path, np.int32)], 1)
        return blur(a, feather)

    def line(path, width=4):
        a = np.zeros_like(gray)
        cv2.polylines(a, [np.array(path, np.int32)], False, 1, width)
        return blur(a, width * 0.45)

    h, w = mask.shape
    y, x = np.ogrid[:h, :w]
    dist = cv2.distanceTransform(mask.astype('uint8'), cv2.DIST_L2, 5)
    rim = np.exp(-dist / 3.6)
    g = blur(gray * mask, 1.6) / np.maximum(0.01, blur(mask, 1.6))
    local = g - blur(g, 7)

    # Both faces (refined gentle sculptural stardust preserving peaceful smiling expressions)
    her_face = region([(140,162),(168,150),(194,166),(202,202),(194,236),(178,258),(148,252),(132,216)], 3)
    his_face = region([(162,76),(218,74),(250,94),(252,132),(218,164),(190,158),(164,126)], 3)
    her_profile = line([(196,174),(198,200),(193,222),(182,244),(162,254)], 3)
    her_eyes_lips = line([(166,198),(180,203),(195,202)], 3) + line([(174,235),(184,237),(190,234)], 3)
    his_glasses = (line([(162,108),(180,104),(196,110),(182,126),(164,122),(162,108)], 3)
                   + line([(196,108),(236,92)], 3))
    his_smile = line([(182,135),(195,134),(204,129)], 3)

    # Hair zones
    hair = (region([(22,380),(46,246),(95,146),(146,116),(182,134),(142,175),(120,256),(62,360)], 5)
            + region([(134,92),(144,32),(200,12),(258,34),(268,94),(232,88),(170,104)], 5))
    hair_locks = (line([(146,126),(104,164),(72,246),(46,348)], 3)
                  + line([(164,142),(126,192),(94,264),(68,332)], 3)
                  + line([(154,36),(196,24),(242,40)], 3))

    # Embracing arms & hands — the emotional visual signature!
    arms_hands = (region([(42,398),(86,396),(92,456),(46,456)], 3)
                  + region([(74,418),(156,416),(160,486),(80,488)], 3)
                  + region([(314,394),(362,396),(362,448),(316,448)], 3))
    arm_contours = (line([(334,264),(278,344),(214,390),(148,422)], 4)
                    + line([(314,344),(248,412),(168,480)], 4)
                    + line([(148,424),(172,482)], 4)
                    + line([(110,274),(156,304),(190,368)], 4)
                    + line([(80,432),(132,430)], 3)
                    + line([(80,450),(136,448)], 3)
                    + line([(86,468),(136,464)], 3))

    # His tailored wool coat lapels, pocket & hem
    lapels = (line([(274,138),(266,222),(218,308),(194,358)], 4)
              + line([(294,148),(274,218),(236,304)], 3)
              + line([(254,466),(336,462)], 3)
              + line([(152,816),(214,834),(376,804)], 4))

    # Her brown sweater hem, leather mini skirt & NEW over-the-knee boots
    skirt_hem = line([(32,692),(106,698),(170,694)], 4) + line([(50,524),(124,528),(176,538)], 3)
    boot_region = (y > 768) & (x < 208) & mask
    boot_cuffs = line([(42,774),(78,772)], 4) + line([(70,782),(148,782)], 4)
    boot_straps = (line([(22,844),(138,846)], 3) + line([(56,862),(136,862)], 4)
                   + line([(82,854),(98,854),(98,872),(82,872),(82,854)], 4)
                   + line([(86,804),(88,804)], 6) + line([(80,824),(82,824)], 5))
    boot_soles = (line([(16,1042),(66,1050)], 4)
                  + line([(62,1048),(135,1066),(198,1052)], 4)
                  + line([(60,1072),(132,1078),(198,1070)], 4))
    his_shoes = (line([(156,1022),(235,994),(282,1020)], 3)
                 + line([(282,1078),(316,1018),(358,1064)], 4))

    shade = 0.032 + 0.19 * g + 0.25 * local + 0.17 * rim
    shade *= (1.0 - 0.44 * hair)
    shade += (0.24 * arm_contours + 0.22 * lapels + 0.14 * skirt_hem
              + 0.065 * hair_locks + 0.18 * his_shoes)
    shade = np.where(boot_region, np.maximum(shade, 0.048 + 0.16 * rim), shade)
    shade += 0.24 * boot_cuffs + 0.26 * boot_straps + 0.22 * boot_soles

    # Refined skin shading on both faces and embracing hands
    her_skin = (0.032 + 0.44 * clip((g - 0.10) / 0.56) ** 1.38 + 0.42 * local + 0.14 * her_profile) * (1.0 - 0.72 * clip(her_eyes_lips))
    his_skin = (0.030 + 0.40 * clip((g - 0.12) / 0.58) ** 1.38 + 0.36 * local + 0.14 * rim + 0.18 * his_glasses) * (1.0 - 0.58 * clip(his_smile))
    hand_skin = 0.036 + 0.36 * (g ** 1.30) + 0.45 * local + 0.22 * arm_contours

    shade = shade * (1.0 - arms_hands) + hand_skin * arms_hands
    shade = shade * (1.0 - her_face) + her_skin * her_face
    shade = shade * (1.0 - his_face) + his_skin * his_face

    detail = clip(her_face + his_face + 0.85 * arms_hands + 0.42 * (arm_contours + lapels + boot_cuffs + boot_straps + boot_soles + his_glasses))
    weight = (0.90 + 1.8 * rim + 3.4 * her_face + 3.0 * his_face + 2.6 * arms_hands
              + 1.6 * arm_contours + 1.4 * lapels + 1.5 * boot_cuffs + 1.8 * boot_straps + 1.3 * boot_soles)
    return mask, dist, weight, np.clip(shade, 0.005, 0.62), detail


def pack(points, target):
    xy = np.rint(points[:, :2] * 1024).astype('i')
    grid = (xy - xy.min(axis=0)).astype('uint32')
    index = np.zeros(len(grid), np.uint32)
    for bit in range(13):
        for axis in range(2):
            index |= ((grid[:, axis] >> bit) & 1) << (2 * bit + axis)
    order = np.argsort(index)
    delta = np.diff(xy[order], axis=0, prepend=[[0, 0]]).T.astype('<i2')
    z, light, fine = points[order, 2:].T
    tone = np.rint(clip(np.sqrt(light / 32.0)) * 255).astype('u1')
    depth = np.rint(clip(z / 0.26) * 255).astype('u1')
    detail = np.rint(clip(fine) * 15).astype('u1')
    blob = struct.pack('<4sI', b'QIU3', len(points))
    blob += (delta & 255).astype('u1').tobytes() + (delta >> 8).astype('u1').tobytes()
    blob += depth.tobytes() + tone.tobytes() + detail.tobytes()
    target.write_bytes(gzip.compress(blob, compresslevel=9, mtime=0))
    print(f'{target.name}: {len(points)} pts, {target.stat().st_size:,} bytes, light p50/p95={np.percentile(light, [50, 95]).round(2)}')


def build_edition(maps, mobile):
    mask, dist, weight, shade, detail = maps
    her_n = 23500 if mobile else 46000
    him_n = 23000 if mobile else 34000
    total = her_n + him_n
    rng = np.random.default_rng(7719 + int(mobile) * 31)

    y, x = np.nonzero(mask)
    coords = np.column_stack([x, y])
    w_arr = weight[y, x].astype(float)
    points = coords[rng.choice(len(w_arr), total, replace=False, p=w_arr / w_arr.sum())].astype(float)
    # 3 rounds of global Voronoi relaxation over ALL points together -> 100% seamless density!
    for _ in range(3):
        ids = cKDTree(points).query(coords, workers=4)[1]
        mass = np.maximum(0.01, np.bincount(ids, w_arr, minlength=total))
        centroid = np.column_stack([np.bincount(ids, w_arr * a, minlength=total) / mass for a in (x, y)])
        points += 0.82 * (centroid - points)

    u, v = points.T
    h, w_img = mask.shape
    # World unit matching exact Chapter 07 standing height (shoes y=-2.894, head top y=+3.05)
    unit = 5.94 / 1080.0
    # Calibrate Voronoi integrated luminance to exact shader reference scale (0.00315)
    area_ratio = (unit / 0.00315) ** 2
    light = np.bincount(ids, shade[y, x], minlength=total) * area_ratio
    fine = np.bincount(ids, detail[y, x], minlength=total) / np.maximum(1, np.bincount(ids, minlength=total))

    ix = np.clip(np.rint(u).astype(int), 0, w_img - 1)
    iy = np.clip(np.rint(v).astype(int), 0, h - 1)
    row_max = np.maximum(1.0, dist.max(axis=1)[iy])
    # Sculpted 3D volume: her foreground shoulder/boots & his wrapping arm project subtly forward in Z!
    z = 0.032 + 0.19 * np.sqrt(np.clip(dist[iy, ix] / row_max, 0, 1)) + rng.normal(0, 0.007, total) + 0.022 * fine
    wrapping_arm = (v > 375) & (v < 495) & (u > 72) & (u < 260)
    z = np.where(wrapping_arm, np.minimum(0.255, z + 0.038), z)

    # Center horizontally around x = -0.96 (exact couple focal center of Chapter 07!)
    cx_px = 197.0
    px = (u - cx_px) * unit - 0.96
    py = -2.894 + (1094.0 - v) * unit

    full = np.column_stack([px, py, z, light, fine])
    # Feathered left/right split so her 46k particles morph from the left into her half
    # and his 34k particles morph from the right into his half, with zero visible seam!
    split_key = px + rng.normal(0, 0.11, total)
    order = np.argsort(split_key)
    her_pts = full[order[:her_n]]
    him_pts = full[order[her_n:]]

    suffix = '.mobile.qp' if mobile else '.qp'
    pack(her_pts, ASSETS / ('embrace-her-v5' + suffix))
    pack(him_pts, ASSETS / ('embrace-him-v5' + suffix))


if __name__ == '__main__':
    maps = design_embrace()
    build_edition(maps, mobile=True)
    build_edition(maps, mobile=False)
