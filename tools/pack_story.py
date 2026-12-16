"""Pack the CC0 Quaternius mesh for offline playback.
Run from the site root with the original Deer.gltf as argument.
"""
import base64
import gzip
import json
from pathlib import Path
import struct
import sys
import numpy as np

assets = Path('assets')


def write(name, data):
    path = assets / ('story-' + name + '.qp')
    path.write_bytes(gzip.compress(data, compresslevel=9, mtime=0))
    print(path.name, path.stat().st_size)


def deer(path):
    g = json.loads(Path(path).read_text())
    buffers = [base64.b64decode(b['uri'].split(',')[1]) for b in g['buffers']]
    def accessor(i):
        ac = g['accessors'][i]
        bv = g['bufferViews'][ac['bufferView']]
        size = {'VEC3':3,'SCALAR':1}[ac['type']]
        dt = np.dtype({5126:'<f4',5125:'<u4',5123:'<u2',5121:'u1'}[ac['componentType']])
        off = bv.get('byteOffset',0) + ac.get('byteOffset',0)
        stride = bv.get('byteStride', dt.itemsize*size)
        return np.ndarray((ac['count'],size),dtype=dt,buffer=buffers[bv['buffer']],
                          offset=off,strides=(stride,dt.itemsize))
    triangles, mats = [], []
    for primitive in g['meshes'][0]['primitives']:
        pos = accessor(primitive['attributes']['POSITION'])
        idx = accessor(primitive['indices']).ravel()
        triangles.append(pos[idx])
        mats.extend([primitive.get('material',0)]*(len(idx)//3))
    points = np.concatenate(triangles)[:,[2,1,0]] * [1,1,-1]
    vertices, indices = np.unique(np.rint(points*2048).astype('<i2'),axis=0,return_inverse=True)
    assert len(vertices)<65536
    write('deer', struct.pack('<HH',len(vertices),len(mats))+vertices.tobytes()
          +indices.astype('<u2').tobytes()+bytes(mats))


deer(sys.argv[1])
