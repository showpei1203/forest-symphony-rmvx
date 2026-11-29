"""D58 scene-specific additive regression gate. Does not approve art automatically.
Use alongside the unchanged D56 map_gate.py. Pillow, numpy, scipy.
"""
import json, argparse
from pathlib import Path
from PIL import Image
import numpy as np
from scipy.ndimage import distance_transform_edt, label
from map_gate import inspect as inspect_v1

def inspect(spec, ground, par=None, composite=None):
    out=inspect_v1(spec,ground,par,composite)
    if par is None or composite is None or out['stage']=='GROUND_HOLD': return out
    im=Image.open(par)
    if im.mode!='RGBA' or im.size!=tuple(spec['canvas']): return out
    a=np.asarray(im)[:,:,3]; rules=spec.get('extra_checks',{}); checks=out['checks']; extra={}
    lo,hi=rules['zero_alpha_fraction_range']; z=float((a==0).mean())
    extra['zero_alpha_fraction']=z; checks['meaningful_transparency']=lo<=z<=hi
    for name,r in rules.get('clear_regions',{}).items():
        x,y,X,Y=r['xyxy']
        if not (0<=x<X<=a.shape[1] and 0<=y<Y<=a.shape[0]): raise ValueError('invalid ROI '+name)
        crop=a[y:Y,x:X]; v=float((crop>=128).mean()); extra[name]=v
        checks['clear_'+name]=v<=r['max']
    if rules.get('route_mask'):
        room=np.zeros_like(a,dtype=bool)
        for x,y,X,Y in rules['route_mask']:room[y:Y,x:X]=True
        d=distance_transform_edt((a<128)&room)
        points=rules['route_points']; sx,sy=points['entry']; routes={}
        for r in rules['route_radii']:
            lab,_=label(d>=r);root=lab[sy,sx]
            routes[str(r)]={name:{'connected':bool(root and lab[y,x]==root),'clearance_px':float(d[y,x])} for name,(x,y) in points.items()}
        extra['image_space_routes']=routes
        checks['study_route_clear']=all(v['connected'] for v in routes[str(rules['required_route_radius'])].values())
    out['extra']=extra
    extra_keys=['meaningful_transparency']+['clear_'+n for n in rules.get('clear_regions',{})]+(['study_route_clear'] if rules.get('route_mask') else [])
    if not all(checks[k] for k in extra_keys):out['stage']='PAIR_TECH_HOLD'
    return out

if __name__=='__main__':
    p=argparse.ArgumentParser();p.add_argument('contract');p.add_argument('ground');p.add_argument('par',nargs='?');p.add_argument('composite',nargs='?');a=p.parse_args()
    if bool(a.par)!=bool(a.composite):p.error('PAR and composite required together')
    print(json.dumps(inspect(json.loads(Path(a.contract).read_text()),a.ground,a.par,a.composite),indent=2))
