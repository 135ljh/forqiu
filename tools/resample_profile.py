"""Rebuild both point clouds from the original local cutouts, never shipped as textures."""
from pathlib import Path
import gzip
import struct
import cv2
import numpy as np
from PIL import Image
from scipy.spatial import cKDTree

ASSETS = Path('outputs/assets') if Path('outputs/assets').exists() else Path('assets')
clip = lambda v: np.clip(v, 0, 1)


def design(man):
    name = 'male-umbrella' if man else 'person-new-fullbody'
    rgba = np.array(Image.open(ASSETS / (name + '-cutout.png')).convert('RGBA'))
    mask = rgba[:, :, 3] > 105
    gray = cv2.cvtColor(rgba, cv2.COLOR_RGBA2GRAY).astype('f') / 255
    # Normalise at the matte to prevent light leaking from the removed background.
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
    rim = np.exp(-dist / 4)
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
        skin = .021 + .48 * clip((g-.085)/.53)**1.45 + .58*local
        skin += .17 * profile
        skin *= (1-.91*eyelid)*(1-.85*lips)
        hand = region([(353,325),(389,332),(414,349),(440,372),(458,413),(471,460),
                       (465,468),(440,462),(425,421),(409,393),(383,376),(363,356)], 3)
        fingers = (line([(359,331),(381,335),(405,348),(421,361)], 6)
                   + line([(367,351),(389,356),(405,362),(422,375)], 6)
                   + line([(383,374),(402,380),(417,388)], 5))
        gaps = line([(361,345),(386,348),(410,357)], 6) + line([(375,369),(393,372),(411,379)], 5)
        wrist = line([(426,369),(439,388),(453,425),(461,458)], 8)
        hand_light = (.022+.29*g**1.4+.38*fingers+.12*wrist+.34*local)*(1-.92*clip(gaps))
        hand_light *= 1 - .86*line([(420,325),(416,365),(416,400)], 7)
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
        locks = (line([(379,37),(328,67),(257,157),(197,307),(174,405)], 5)
                 + line([(416,67),(393,102),(362,165),(315,228),(250,293)], 4)
                 + line([(476,107),(469,164),(440,228),(416,281)], 4))
        shade = .021 + .155*g + .24*local + .12*rim
        shade *= (1-.56*hair)*(1-.8*line(np.array(seam)-[10,8], 13))
        shade += .23*coat + .11*folds + .15*bag + .036*locks + .056*strand
        shade = shade*(1-hand) + hand_light*hand
        shade = shade*(1-face) + skin*face
        detail = clip(face+hand+.38*(coat+folds+bag))
        weight = .85+1.6*rim+3.6*face+2.6*hand+1.4*coat+.9*(folds+bag)+.5*locks+profile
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
        shade = .018+.20*g+.13*local+.13*rim+.23*lapels+.12*folds
        shade = np.where(canopy, .012+.053*g+.16*rim+.17*ribs, shade)
        shade += .22*shaft
        shade = shade*(1-.70*hair)+.04*hair*rim
        # Keep only the bowed silhouette and the broad light falling on his cheek.
        skin = .016+.125*clip((blur(g,12)-.18)/.61)+.19*rim
        shade = shade*(1-face)+skin*face
        shade = shade*(1-hand)+hand*(.025+.23*g+.53*local)
        detail = clip(.09*face+.54*hand+.33*(lapels+shaft+folds+ribs))
        weight = np.where(canopy,.49,.94)+2.7*rim+.08*face+1.6*hand+2.1*shaft+1.6*lapels+folds+1.3*ribs
    return mask, dist, weight, np.clip(shade,.002,.56), detail


def sample(maps, man, mobile):
    mask, dist, weight, shade, detail = maps
    count = (23000 if mobile else 34000) if man else (21800 if mobile else 43200)
    rng = np.random.default_rng(9721+man+2*mobile)
    y, x = np.nonzero(mask)
    coords = np.column_stack([x,y])
    w = weight[y,x].astype(float)
    points = coords[rng.choice(len(w),count,replace=False,p=w/w.sum())].astype(float)
    # Relax clusters, keeping a little irregularity in each gold grain.
    for _ in range(3):
        ids = cKDTree(points).query(coords, workers=4)[1]
        mass = np.maximum(.01,np.bincount(ids,w,minlength=count))
        centroid = np.column_stack([np.bincount(ids,w*a,minlength=count)/mass for a in (x,y)])
        points += .84*(centroid-points)
    u,v = points.T
    # Each grain carries the light of its own cell, so densely sampled skin
    # doesn't turn into a white patch when neighbouring grains overlap.
    light = np.bincount(ids,shade[y,x],minlength=count)
    fine = np.bincount(ids,detail[y,x],minlength=count)/np.maximum(1,np.bincount(ids,minlength=count))
    ix,iy = np.rint(points).astype(int).T
    z = .025 + .18*np.sqrt(dist[iy,ix]/np.maximum(1,dist.max(axis=1)[iy]))
    z += rng.normal(0,.006,count)+.025*fine
    if man:
        unit = 5.8895/1649
        z = np.where(v<355,.04+.14*np.sin((u-50)*np.pi/1065),z)
        px,py = (u-756)*unit-.10, -2.89416+(2009-v)*unit
    else:
        px,py = (u-339.5)*5.45/1841, (.5-v/1841)*5.45
    return np.column_stack([px,py,z,light,fine])


def pack(points, target):
    # Morton-order delta coding, 1/1024 world units, shared gold ramp at decode.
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
