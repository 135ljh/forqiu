"""Rebuild heroine (with over-the-knee boots) and umbrella hero 3D gold point clouds."""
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


def design(man):
    name = 'male-umbrella' if man else 'person-new-fullbody'
    rgba = np.array(Image.open(ASSETS / (name + '-cutout.png')).convert('RGBA'))
    mask = rgba[:, :, 3] > 105
    gray = cv2.cvtColor(rgba, cv2.COLOR_RGBA2GRAY).astype('f') / 255

    def blur(a, sigma):
        return cv2.GaussianBlur(a.astype('f'), (0, 0), sigma)

    def region(path, feather=4):
        a = np.zeros_like(gray)
        cv2.fillPoly(a, [np.array(path, np.int32)], 1)
        return blur(a, feather)

    def line(path, width=5):
        a = np.zeros_like(gray)
        cv2.polylines(a, [np.array(path, np.int32)], False, 1, width)
        return blur(a, width * .44)

    y, x = np.ogrid[:mask.shape[0], :mask.shape[1]]
    dist = cv2.distanceTransform(mask.astype('uint8'), cv2.DIST_L2, 5)
    rim = np.exp(-dist / 4.2)
    g = blur(gray * mask, 2) / np.maximum(.01, blur(mask, 2))
    local = g - blur(g, 9)

    if not man:
        face = region([(444,119),(452,144),(448,169),(433,187),(439,218),(424,236),
                       (420,254),(398,282),(379,292),(350,279),(338,265),(392,195),(423,157)], 3)
        profile = line([(449,149),(446,164),(433,186),(433,199),(438,217),(426,224),
                        (423,239),(418,252),(403,273),(388,287),(375,288),(360,282)], 5)
        eyelid = line([(398,178),(409,184),(422,185)], 6)
        lips = line([(396,249),(406,248),(415,252),(421,250)], 5)
        strand = line([(437,117),(429,152),(408,182),(386,212),(364,242),(335,269),(300,296)], 7)
        skin = .026 + .50 * clip((g-.085)/.53)**1.42 + .58*local
        skin += .19 * profile
        skin *= (1-.90*eyelid)*(1-.84*lips)

        hand = region([(353,325),(389,332),(414,349),(440,372),(458,413),(471,460),
                       (465,468),(440,462),(425,421),(409,393),(383,376),(363,356)], 3)
        fingers = (line([(359,331),(381,335),(405,348),(421,361)], 6)
                   + line([(367,351),(389,356),(405,362),(422,375)], 6)
                   + line([(383,374),(402,380),(417,388)], 5))
        gaps = line([(361,345),(386,348),(410,357)], 6) + line([(375,369),(393,372),(411,379)], 5)
        wrist = line([(426,369),(439,388),(453,425),(461,458)], 8)
        hand_light = (.026+.31*g**1.38+.38*fingers+.13*wrist+.34*local)*(1-.90*clip(gaps))
        hand_light *= 1 - .84*line([(420,325),(416,365),(416,400)], 7)

        seam = [(197,514),(208,445),(220,391),(234,360),(258,331),(294,305),
                (317,300),(336,305),(351,323),(364,354),(373,391),(375,461),(382,563)]
        coat = line(seam, 6)
        hair = region([(147,555),(196,532),(225,370),(275,319),(326,300),(363,326),
                       (420,352),(499,117),(447,8),(194,0)], 10)
        folds = (line([(250,381),(241,429),(213,492)], 5)
                 + line([(363,360),(408,427),(455,506)], 6)
                 + line([(362,443),(361,583),(375,696),(407,857)], 6)
                 + line([(306,644),(338,621),(352,631)], 6)
                 + line([(348,900),(389,887),(416,877)], 6)
                 + line([(438,464),(470,470),(485,463)], 6))
        bag = (line([(62,591),(110,587),(170,561),(183,526),(202,529),(199,552),(174,552)], 6)
               + line([(360,598),(398,624),(465,664),(444,730)], 5)
               + line([(10,888),(32,902),(203,949),(345,968)], 5))
        skirt_hem = line([(232,1108),(355,1112),(468,1102),(552,1078)], 6)
        locks = (line([(379,37),(328,67),(257,157),(197,307),(174,405)], 5)
                 + line([(416,67),(393,102),(362,165),(315,228),(250,293)], 4)
                 + line([(476,107),(469,164),(440,228),(416,281)], 4))

        # NEW OVER-THE-KNEE BOOTS sculpting (cuffs above knee, straps, metallic buckles, chunky lugged platform soles)
        boot_region = (y > 1245) & mask
        boot_cuffs = (line([(248,1252),(315,1248),(388,1252)], 7)
                      + line([(402,1265),(448,1256),(548,1256)], 7))
        boot_straps = (line([(246,1290),(292,1292)], 5)
                       + line([(216,1400),(245,1396),(362,1400)], 6)
                       + line([(406,1304),(452,1300)], 5)
                       + line([(382,1412),(448,1414),(532,1414)], 6))
        # Metallic buckle & stud glints
        buckles = (line([(442,1402),(465,1402),(465,1428),(442,1428),(442,1402)], 5)
                   + line([(278,1291),(281,1291)], 9)
                   + line([(438,1301),(441,1301)], 9)
                   + line([(430,1335),(432,1335)], 8)
                   + line([(424,1377),(426,1377)], 8))
        # Chunky platform lugged sole welts and contours
        boot_soles = (line([(250,1744),(336,1756),(400,1756)], 5)
                      + line([(242,1798),(335,1800),(396,1786)], 5)
                      + line([(520,1676),(568,1724),(644,1752)], 5)
                      + line([(406,1754),(505,1784),(656,1774)], 6)
                      + line([(398,1812),(482,1820),(505,1802),(544,1826),(662,1804)], 6))
        # Subtle suede shaft vertical highlight so the tall black suede legs have luxurious sheen
        boot_sheen = (line([(304,1290),(308,1480),(312,1670)], 14)
                      + line([(478,1295),(476,1485),(474,1675)], 14))

        shade = .028 + .175*g + .25*local + .15*rim
        shade *= (1-.50*hair)*(1-.76*line(np.array(seam)-[10,8], 13))
        shade += .24*coat + .12*folds + .16*bag + .12*skirt_hem + .055*locks + .068*strand
        # Elevate suede over-the-knee boots from near-black so they shimmer richly in champagne gold
        shade = np.where(boot_region, np.maximum(shade, .046 + .16*rim + .065*boot_sheen), shade)
        shade += .24*boot_cuffs + .18*boot_straps + .36*buckles + .22*boot_soles
        shade = shade*(1-hand) + hand_light*hand
        shade = shade*(1-face) + skin*face
        detail = clip(face + hand + .40*(coat+folds+bag+skirt_hem) + .55*(boot_cuffs+buckles+boot_soles))
        weight = (.88 + 1.8*rim + 3.6*face + 2.6*hand + 1.4*coat + .95*(folds+bag+skirt_hem)
                  + .65*locks + profile + 1.5*boot_cuffs + 1.2*boot_straps + 2.2*buckles + 1.4*boot_soles)
    else:
        canopy = (y < 370) & ((y < 340) | (x < 636) | (x > 820))
        face = region([(658,477),(677,481),(703,465),(768,454),(801,445),(818,472),
                       (818,520),(826,546),(806,587),(751,601),(736,568),(712,573),(679,530)])
        hair = region([(606,470),(629,362),(721,344),(821,369),(849,454),(817,509),
                       (801,447),(721,460),(679,482)], 6)
        hand = region([(522,639),(561,611),(595,597),(593,684),(561,687),(581,715),(554,757),(527,708)])
        lapels = (line([(731,564),(683,648),(655,680),(687,666),(650,685),(691,875)], 7)
                  + line([(855,543),(870,634),(842,651),(869,668),(712,914),(698,1114),(704,1562)], 7))
        folds = (line([(947,654),(909,883),(880,1105),(864,1140),(941,1162)], 6)
                 + line([(619,720),(624,921),(596,1044)], 7)
                 + line([(834,1006),(889,1001),(879,1044),(833,1053),(834,1006)], 5)
                 + line([(561,1558),(678,1594),(858,1593),(958,1572)], 6))
        ribs = sum(line(p,5) for p in [
            [(581,79),(492,97),(375,156),(269,231),(166,341)],
            [(581,79),(508,116),(451,205),(398,369)],
            [(581,79),(659,110),(718,194),(782,364)],
            [(581,79),(727,109),(850,174),(995,353)],
            [(56,297),(129,265),(256,232),(400,213),(581,209),(771,215),(935,239),(1106,299)]])
        shaft = line([(581,214),(572,610)], 6)
        shade = .028+.22*g+.15*local+.17*rim+.26*lapels+.14*folds
        shade = np.where(canopy, .020+.070*g+.20*rim+.21*ribs, shade)
        shade += .24*shaft
        shade = shade*(1-.62*hair)+.065*hair*rim
        skin = .022+.145*clip((blur(g,12)-.18)/.61)+.21*rim
        shade = shade*(1-face)+skin*face
        shade = shade*(1-hand)+hand*(.032+.25*g+.55*local)
        detail = clip(.12*face+.54*hand+.36*(lapels+shaft+folds+ribs))
        weight = np.where(canopy,.54,.96)+2.8*rim+.12*face+1.65*hand+2.1*shaft+1.7*lapels+folds+1.45*ribs

    return mask, dist, weight, np.clip(shade,.004,.60), detail


def sample(maps, man, mobile):
    mask, dist, weight, shade, detail = maps
    count = (23000 if mobile else 34000) if man else (23500 if mobile else 46000)
    rng = np.random.default_rng(9721+man+2*mobile)
    y, x = np.nonzero(mask)
    coords = np.column_stack([x,y])
    w = weight[y,x].astype(float)
    points = coords[rng.choice(len(w),count,replace=False,p=w/w.sum())].astype(float)
    for _ in range(3):
        ids = cKDTree(points).query(coords, workers=4)[1]
        mass = np.maximum(.01,np.bincount(ids,w,minlength=count))
        centroid = np.column_stack([np.bincount(ids,w*a,minlength=count)/mass for a in (x,y)])
        points += .84*(centroid-points)
    u,v = points.T
    light = np.bincount(ids,shade[y,x],minlength=count)
    fine = np.bincount(ids,detail[y,x],minlength=count)/np.maximum(1,np.bincount(ids,minlength=count))
    ix,iy = np.rint(points).astype(int).T
    ix = np.clip(ix, 0, mask.shape[1]-1)
    iy = np.clip(iy, 0, mask.shape[0]-1)
    row_max = np.maximum(1, dist.max(axis=1)[iy])
    # Richer 3D sculptural relief depth so camera orbiting reveals true volume!
    z = .028 + .20*np.sqrt(np.clip(dist[iy,ix]/row_max, 0, 1))
    z += rng.normal(0,.007,count)+.024*fine
    if man:
        unit = 5.8895/1649
        # True 3D domed canopy depth!
        dome_x = np.clip((u - 581.0) / 530.0, -1, 1)
        dome_y = np.clip((355.0 - v) / 280.0, 0, 1)
        canopy_z = .04 + .21 * np.sqrt(np.clip(1.0 - dome_x**2, 0, 1)) * (.45 + .55 * np.sin(dome_y * np.pi * .75))
        z = np.where(v < 365, canopy_z, z)
        px,py = (u-756)*unit-.10, -2.89416+(2009-v)*unit
    else:
        # Subtle 3D leg depth separation: front/right leg slightly forward, rear/left leg slightly back
        front_leg = (v > 1120) & (u > 395)
        rear_leg = (v > 1120) & (u <= 395)
        z = np.where(front_leg, z + .035, np.where(rear_leg, np.maximum(.015, z - .028), z))
        px,py = (u-339.5)*5.45/1841, (.5-v/1841)*5.45
    return np.column_stack([px,py,z,light,fine])


def pack(points, target):
    xy = np.rint(points[:,:2]*1024).astype('i')
    grid = (xy-xy.min(axis=0)).astype('uint32')
    index = np.zeros(len(grid),np.uint32)
    for bit in range(13):
        for axis in range(2):
            index |= ((grid[:,axis]>>bit)&1) << (2*bit+axis)
    order = np.argsort(index)
    delta = np.diff(xy[order],axis=0,prepend=[[0,0]]).T.astype('<i2')
    z, light, fine = points[order,2:].T
    tone = np.rint(clip(np.sqrt(light/32))*255).astype('u1')
    depth = np.rint(clip(z/.26)*255).astype('u1')
    detail = np.rint(clip(fine)*15).astype('u1')
    blob = struct.pack('<4sI',b'QIU3',len(points))
    blob += (delta&255).astype('u1').tobytes()+(delta>>8).astype('u1').tobytes()
    blob += depth.tobytes()+tone.tobytes()+detail.tobytes()
    target.write_bytes(gzip.compress(blob,compresslevel=9,mtime=0))
    print(target.name,len(points),target.stat().st_size, np.percentile(light,[25,50,95,99]))


if __name__ == '__main__':
    for man, name in enumerate(['portrait-profile-v5','umbrella-v5']):
        maps = design(man)
        for mobile in (True,False):
            pack(sample(maps, man, mobile), ASSETS/(name+('.mobile' if mobile else '')+'.qp'))
