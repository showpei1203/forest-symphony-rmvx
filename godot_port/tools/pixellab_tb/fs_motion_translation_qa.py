"""Shadow QA: measure translation vs deformation; no image mutation or art approval."""
import argparse, io, json, zipfile
from pathlib import Path
import numpy as np
from PIL import Image

def mask(data):
    im=Image.open(io.BytesIO(data)); im.load()
    if im.mode!='RGBA' or im.format!='PNG': raise ValueError('native RGBA PNG expected')
    return np.asarray(im)[:,:,3]>0

def best_alignment(a,b,radius=8):
    if a.shape!=b.shape or not a.any() or not b.any(): raise ValueError('invalid masks')
    h,w=a.shape; pad=np.pad(a,radius); an=int(a.sum()); bn=int(b.sum()); best=(-1.0,0,0)
    for dy in range(-radius,radius+1):
        for dx in range(-radius,radius+1):
            v=pad[radius+dy:radius+dy+h,radius+dx:radius+dx+w]
            inter=int((v&b).sum()); score=inter/(an+bn-inter)
            if score>best[0] or (score==best[0] and abs(dx)+abs(dy)<abs(best[1])+abs(best[2])): best=(score,dx,dy)
    return best

def analyze(path):
    out=[]
    with zipfile.ZipFile(path) as z:
        if z.testzip() is not None: raise ValueError('CRC')
        m=json.loads(z.read('manifest.json'))
        for c in m['clips']:
            n=c['clip']; a=mask(z.read(f'clips/{n}/source.png')); scores=[]
            for i in range(c['frames']):
                b=mask(z.read(f'clips/{n}/raw/F{i:02d}.png')); scores.append(best_alignment(a,b))
            minimum=min(v[0] for v in scores); shift=max(abs(v[1])+abs(v[2]) for v in scores)
            out.append({'clip':n,'art':c['art'],'min_translation_aligned_iou':round(minimum,6),'max_manhattan_shift':shift,'warning':'TRANSLATION_DOMINANT_REVIEW' if minimum>=.90 and shift>=3 else None})
    return out

if __name__=='__main__':
    p=argparse.ArgumentParser();p.add_argument('packs',nargs='+'); args=p.parse_args()
    print(json.dumps({'status':'SHADOW_ONLY','method':'full-pixel mask IoU with translation alignment; no clipping or wrap; never art approval','clips':[c for p in args.packs for c in analyze(Path(p))]},indent=2))
