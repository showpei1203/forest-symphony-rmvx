"""Candidate Ground/PAR preflight. Water-color topology is a scene-specific heuristic, not art or collision QA."""
import hashlib, io, json
import numpy as np
from PIL import Image
from scipy import ndimage


def raster_facts(raw):
    im=Image.open(io.BytesIO(raw)); im.load()
    a=np.asarray(im.convert('RGBA'))[:,:,3]
    return dict(size=list(im.size),mode=im.mode,sha256=hashlib.sha256(raw).hexdigest(),
                alpha0=int((a==0).sum()),partial=int(((a>0)&(a<255)).sum()),opaque=int((a==255).sum()))


def river_probe(raw, x_fraction=(.22,.78), gap_rows=(550,580)):
    """For the turquoise north-south forest river only. Other water palettes/topologies need new calibration."""
    im=Image.open(io.BytesIO(raw)).convert('RGB')
    r,g,b=np.asarray(im,dtype=np.int16).transpose(2,0,1)
    mask=(b>r+30)&(g>r+30)&(b>45)&(g>55)
    h,w=mask.shape; x0,x1=map(lambda v:int(w*v),x_fraction)
    if not(0<=x0<x1<=w and 0<=gap_rows[0]<=gap_rows[1]<h and h>50):raise ValueError('invalid river probe region')
    roi=mask[:,x0:x1]
    closed=ndimage.binary_closing(roi,iterations=3,border_value=0)
    labels,_=ndimage.label(closed)
    start=set(labels[8:25,:].ravel())-{0}; end=set(labels[-25:-8,:].ravel())-{0}
    counts=roi[gap_rows[0]:gap_rows[1]+1].sum(axis=1)
    return dict(connected_north_south=bool(start&end),sample_rows=list(gap_rows),
                min_water_pixels=int(counts.min()),max_water_pixels=int(counts.max()),
                zero_water_rows=int((counts==0).sum()),probe='cyan-color heuristic; visual review required')


def ground_gate(raw,semantic_review,river=None):
    m=raster_facts(raw)
    m['opaque_ground']=m['alpha0']==0 and m['partial']==0
    m['semantic_review']=semantic_review
    if river is not None:m['river']=river
    m['status']='GROUND_CANDIDATE_READY' if m['opaque_ground'] and semantic_review=='PASS' and (river is None or river['connected_north_south']) else 'GROUND_HOLD'
    return m


def par_gate(raw,ground_raw,ground_status,semantic_review,art_review,expected_ground_sha256):
    p=raster_facts(raw);g=raster_facts(ground_raw)
    p['same_native_canvas']=p['size']==g['size']
    p['true_alpha']=p['mode']=='RGBA' and p['alpha0']>0 and p['partial']+p['opaque']>0
    p['ground_sha256']=g['sha256'];p['ground_status']=ground_status
    p['source_locked']=g['sha256']==expected_ground_sha256
    p['semantic_review']=semantic_review
    dims=('variation','composition','scale','lighting_contact','terrain_continuity','layer_semantics','sample_style','full_map_parity')
    p['status']='ART_CANDIDATE_READY' if ground_status=='GROUND_CANDIDATE_READY' and p['source_locked'] and p['same_native_canvas'] and p['true_alpha'] and semantic_review=='PASS' and all(art_review.get(k)=='PASS' for k in dims) else 'ART_HOLD'
    return p
