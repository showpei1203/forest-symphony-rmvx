"""Forest Symphony: immutable Ground gate and native PAR regression checks.
Run: python map_gate.py contract.json GROUND.png [PAR.png COMPOSITE.png]
Requires Pillow, numpy. Visual review is evidence, never inferred from pixels.
"""
import argparse, hashlib, json
from pathlib import Path
from PIL import Image
import numpy as np

def sha(path):
    return hashlib.sha256(Path(path).read_bytes()).hexdigest()

def inspect(spec, ground, par=None, composite=None):
    g=Image.open(ground); G=np.array(g.convert('RGBA')); h=sha(ground)
    size=tuple(spec['canvas']); reviews=spec.get('ground_reviews',{})
    blocked=spec.get('rejected_sha256',[])
    checks={'ground_size':g.size==size,'ground_opaque':bool(np.all(G[:,:,3]==255)),
            'ground_not_known_reject':h not in blocked,'ground_source_pin':h==spec.get('ground_sha256'),
            'ground_reference_gate':spec.get('reference_style')=='PASS' or (spec.get('pilot_only',True) and spec.get('reference_style')=='PILOT_ONLY_NO_INTERIOR_REFERENCE'),
            'ground_review_bound':all(reviews.get(k,{}).get('sha256')==h and reviews[k].get('verdict')=='KEEP' and bool(reviews[k].get('evidence')) for k in ('chatgpt','bot'))}
    out={'profile':spec['id'],'ground_sha256':h,'checks':checks,'regions':{},'stage':'GROUND_HOLD'}
    if not all(checks.values()): return out
    out['stage']='PILOT_GROUND_LOCKED' if spec.get('pilot_only',True) else 'GROUND_LOCKED'
    if par is None or composite is None: return out
    p=Image.open(par); c=Image.open(composite); ph=sha(par); ch=sha(composite)
    out.update(par_sha256=ph,composite_sha256=ch)
    checks.update(par_not_known_reject=ph not in blocked,par_rgba=p.mode=='RGBA',same_canvas=p.size==c.size==g.size)
    out['stage']='PAIR_TECH_HOLD'
    if not all(checks.values()): return out
    P=np.array(p); C=np.array(c.convert('RGBA')); a=P[:,:,3]; exact=np.array(Image.alpha_composite(g.convert('RGBA'),p))
    out['alpha']={'zero':int(np.sum(a==0)),'solid_ge128':int(np.sum(a>=128)),'max':int(a.max())}
    checks.update(true_alpha=bool(np.any(a==0)),visible_objects=bool(np.any(a>=128)),exact_composite=bool(np.array_equal(C,exact)),unchanged_clear_pixels=bool(np.array_equal(C[a==0],G[a==0])))
    for name,rule in spec.get('regions',{}).items():
        x0,y0,x1,y1=rule['xyxy']
        if not (0<=x0<x1<=size[0] and 0<=y0<y1<=size[1]): raise ValueError('invalid region '+name)
        fraction=float(np.mean(a[y0:y1,x0:x1]>=128)); out['regions'][name]=fraction
        checks['region_'+name]=rule.get('min',0)<=fraction<=rule.get('max',1)
    if not all(checks.values()): return out
    out['stage']='PAIR_ART_HOLD'
    art=spec.get('pair_reviews',{})
    for k in ('chatgpt','bot'):
        r=art.get(k,{})
        checks[k+'_pair_review_bound']=r.get('ground_sha256')==h and r.get('par_sha256')==ph and r.get('composite_sha256')==ch and r.get('par_verdict')=='KEEP' and r.get('composite_verdict')=='KEEP' and bool(r.get('evidence'))
    checks['reference_style_pass']=spec.get('reference_style')=='PASS'
    checks['not_pilot_only']=not spec.get('pilot_only',True)
    checks['conditioning_evidence_present']=bool(spec.get('conditioning_evidence'))
    if all(checks.values()): out['stage']='ART_APPROVAL_ELIGIBLE'
    return out

if __name__=='__main__':
    ap=argparse.ArgumentParser(); ap.add_argument('contract'); ap.add_argument('ground'); ap.add_argument('par',nargs='?'); ap.add_argument('composite',nargs='?'); a=ap.parse_args()
    if bool(a.par)!=bool(a.composite): ap.error('PAR and composite required together')
    print(json.dumps(inspect(json.loads(Path(a.contract).read_text()),a.ground,a.par,a.composite),indent=2))
