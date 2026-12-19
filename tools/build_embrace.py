"""Build seamless 3D split embrace particle clouds (embrace-her-v5 + embrace-him-v5)
from the user's embrace photo (updated with matching over-the-knee boots).
Uses soft, dreamy atmospheric particle shading on both faces to match earlier scenes.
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
    # Remove tiny enclosed pure-white gap between back hair and sweater shoulder (x~140..205, y~240..335)
    h, w = mask.shape
    y, x = np.ogrid[:h, :w]
    pure_white = np.min(rgba[:, :, :3], axis=2) > 236
    hair_gap = pure_white & (x >= 135) & (x <= 215) & (y >= 230) & (y <= 345)
    mask = mask & (~hair_gap)

    gray = cv2.cvtColor(rgba, cv2.COLOR_RGBA2GRAY).astype('f') / 255.0

    def blur(a, sigma):
        return cv2.GaussianBlur(a.astype('f'), (0, 0), sigma)

    def region(path, feather=4):
        a = np.zeros_like(gray)
        cv2.fillPoly(a, [np.array(path, np.int32)], 1)
        return blur(a, feather)

    def line(path, width=5):
        a = np.zeros_like(gray)
        cv2.polylines(a, [np.array(path, np.int32)], False, 1, width)
        return blur(a, width * 0.45)

    dist = cv2.distanceTransform(mask.astype('uint8'), cv2.DIST_L2, 5)
    rim = np.exp(-dist / 4.2)
    g = blur(gray * mask, 2.0) / np.maximum(0.01, blur(mask, 2.0))
    local = g - blur(g, 8)

    # Both faces: soft, hazy, atmospheric stardust (matching the dreamy vibe of previous scenes!)
    her_face = region([(256,198),(306,184),(336,204),(326,256),(302,298),(268,290),(248,252)], 5)
    his_face = region([(264,104),(346,84),(382,110),(368,164),(324,186),(286,162)], 5)
    hair = (region([(124,415),(164,252),(226,154),(276,128),(324,158),(266,225),(215,320)], 7)
            + region([(234,116),(244,44),(320,16),(394,46),(406,106),(342,96),(278,118)], 7))
    hair_locks = (line([(260,148),(212,202),(172,286),(146,374)], 4)
                  + line([(282,164),(242,226),(206,304)], 4)
                  + line([(266,46),(328,32),(384,54)], 4))

    # Embracing arms & hands
    arms_hands = (region([(144,358),(202,356),(200,458),(142,456)], 4)
                  + region([(438,412),(498,410),(498,476),(440,476)], 4))
    arm_contours = (line([(466,250),(394,344),(302,374),(194,380)], 5)
                    + line([(442,354),(354,424),(196,446)], 5)
                    + line([(192,378),(194,448)], 5)
                    + line([(204,454),(322,456),(444,444)], 5)
                    + line([(154,394),(190,394)], 4)
                    + line([(152,418),(190,418)], 4))

    # Her brown shoulder tote bag & strap
    bag = (line([(18,608),(68,452),(144,446),(186,472),(250,516),(202,664),(108,656),(18,608)], 5)
           + line([(126,448),(164,342),(202,294)], 4)
           + line([(66,458),(106,574),(132,650)], 4))

    # His tailored wool coat lapels, pocket, hem & folded umbrella tip
    lapels = (line([(444,136),(384,216),(316,324)], 5)
              + line([(392,154),(344,234),(298,320)], 4)
              + line([(352,534),(452,526)], 4)
              + line([(278,926),(394,926),(502,918)], 5)
              + line([(294,932),(305,1018)], 4))

    # Her leather mini skirt hem & NEW over-the-knee lug-sole buckled boots
    skirt_hem = line([(132,762),(218,768),(298,764)], 5)
    boot_region = (y > 868) & (x < 312) & mask
    boot_cuffs = (line([(144,872),(194,874),(234,882)], 6)
                  + line([(236,874),(274,874)], 5))
    boot_straps = (line([(142,900),(176,902)], 4)
                   + line([(112,958),(156,964),(204,968)], 5)
                   + line([(148,954),(164,954),(164,974),(148,974),(148,954)], 5)
                   + line([(146,916),(148,916)], 7) + line([(140,940),(142,940)], 6))
    boot_soles = (line([(96,1176),(176,1200),(252,1190)], 5)
                  + line([(94,1216),(164,1224),(186,1216),(254,1218)], 5)
                  + line([(182,1152),(248,1174),(310,1174)], 4)
                  + line([(220,1200),(312,1200)], 4))
    boot_sheen = line([(174,904),(162,1040),(152,1148)], 11) + line([(238,900),(228,1040),(220,1125)], 10)
    his_shoes = (line([(282,1174),(366,1138),(402,1172)], 4)
                 + line([(336,1228),(406,1170),(498,1208)], 5)
                 + line([(334,1246),(420,1252),(498,1228)], 5))

    shade = 0.028 + 0.18 * g + 0.24 * local + 0.16 * rim
    shade *= (1.0 - 0.50 * hair)
    shade += (0.24 * arm_contours + 0.18 * bag + 0.22 * lapels + 0.14 * skirt_hem
              + 0.06 * hair_locks + 0.18 * his_shoes)
    shade = np.where(boot_region, np.maximum(shade, 0.045 + 0.16 * rim + 0.055 * boot_sheen), shade)
    shade += 0.24 * boot_cuffs + 0.26 * boot_straps + 0.22 * boot_soles

    # Dreamy, hazy atmospheric particle faces (matching earlier umbrella-hero & side-profile stardust vibe!)
    soft_g = blur(g, 9.0)
    her_skin = 0.020 + 0.175 * clip((soft_g - 0.12) / 0.58) + 0.16 * rim + 0.08 * local
    his_skin = 0.018 + 0.155 * clip((soft_g - 0.14) / 0.60) + 0.17 * rim
    hand_skin = 0.032 + 0.24 * (g ** 1.32) + 0.36 * local + 0.20 * arm_contours

    shade = shade * (1.0 - arms_hands) + hand_skin * arms_hands
    shade = shade * (1.0 - her_face) + her_skin * her_face
    shade = shade * (1.0 - his_face) + his_skin * his_face

    # Keep facial detail LOW (~0.16) so faces stay misty, sparkling, atmospheric stardust rather than crisp photo patches!
    detail = clip(0.16 * her_face + 0.14 * his_face + 0.52 * arms_hands
                  + 0.36 * (arm_contours + bag + lapels + boot_cuffs + boot_straps + boot_soles))
    weight = (0.92 + 1.85 * rim + 0.35 * her_face + 0.25 * his_face + 1.8 * arms_hands
              + 1.5 * arm_contours + 1.2 * bag + 1.4 * lapels
              + 1.5 * boot_cuffs + 1.8 * boot_straps + 1.4 * boot_soles)
    return mask, dist, weight, np.clip(shade, 0.005, 0.60), detail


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
    rng = np.random.default_rng(8821 + int(mobile) * 37)

    y, x = np.nonzero(mask)
    coords = np.column_stack([x, y])
    w_arr = weight[y, x].astype(float)
    points = coords[rng.choice(len(w_arr), total, replace=False, p=w_arr / w_arr.sum())].astype(float)
    for _ in range(3):
        ids = cKDTree(points).query(coords, workers=4)[1]
        mass = np.maximum(0.01, np.bincount(ids, w_arr, minlength=total))
        centroid = np.column_stack([np.bincount(ids, w_arr * a, minlength=total) / mass for a in (x, y)])
        points += 0.82 * (centroid - points)

    u, v = points.T
    h, w_img = mask.shape
    # Match exact standing height of Chapter 07 (shoes y=-2.894, top of his hair y=+3.05)
    unit = 5.94 / 1236.0
    area_ratio = (unit / 0.00315) ** 2
    light = np.bincount(ids, shade[y, x], minlength=total) * area_ratio
    fine = np.bincount(ids, detail[y, x], minlength=total) / np.maximum(1, np.bincount(ids, minlength=total))

    ix = np.clip(np.rint(u).astype(int), 0, w_img - 1)
    iy = np.clip(np.rint(v).astype(int), 0, h - 1)
    row_max = np.maximum(1.0, dist.max(axis=1)[iy])
    z = 0.032 + 0.19 * np.sqrt(np.clip(dist[iy, ix] / row_max, 0, 1)) + rng.normal(0, 0.007, total) + 0.020 * fine
    wrapping_arm = (v > 350) & (v < 470) & (u > 145) & (u < 430)
    z = np.where(wrapping_arm, np.minimum(0.255, z + 0.038), z)

    # Center couple horizontally around x = -0.96
    cx_px = 278.0
    px = (u - cx_px) * unit - 0.96
    py = -2.894 + (1250.0 - v) * unit

    full = np.column_stack([px, py, z, light, fine])
    split_key = px + rng.normal(0, 0.12, total)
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
