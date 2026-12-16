import sys, gzip, struct
from pathlib import Path
import numpy as np
sys.path.insert(0,'work')
from resample_profile import pack, ASSETS
for name in ['dog-particles','deer-surface','corgi-charm-particles','butterfly-charm-particles','male-umbrella-particles']:
 p=ASSETS/f'{name}.mobile.qp'
 raw=gzip.decompress(p.read_bytes())
 _,count,stride=struct.unpack_from('<4sII',raw)
 offsets,steps=np.frombuffer(raw,dtype='<f4',offset=12,count=stride*2).reshape(2,-1)
 codes=np.frombuffer(raw,dtype='<u2',offset=12+8*stride).reshape(stride,count)
 points=codes.T*steps+offsets
 if stride==7:points[:,6]=np.round(points[:,6])
 pack(points, ASSETS/f'{name}-compact.mobile.qp')
