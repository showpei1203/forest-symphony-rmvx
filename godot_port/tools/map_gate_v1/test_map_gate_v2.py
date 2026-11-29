"""D58 real fixture and synthetic adversarial tests, not art generation.
Run: python test_map_gate_v2.py <historical-fixture-directory> [D58-pack-directory]
"""
import copy, json, sys, tempfile
from pathlib import Path
from PIL import Image
import numpy as np
from map_gate_v2 import inspect
R=Path(sys.argv[1]);D=Path(__file__).parent; A=Path(sys.argv[2]) if len(sys.argv)>2 else D
s=json.loads((D/'inn_d58_retry_contract.json').read_text());g=R/'FS_TC_D57_GROUND_RAW.png';p=A/'FS_TC_D58_PAR_A_RAW.png';c=A/'FS_TC_D58_COMPOSITE_A.png';results=[]
def test(name, report, stage, yes=(), no=()):
    assert report['stage']==stage,(name,report['stage'],stage)
    for k in yes:assert report['checks'].get(k) is True,(name,k)
    for k in no:assert report['checks'].get(k) is False,(name,k)
    results.append(dict(case=name,stage=stage,pass_=True,positive_checks=list(yes),negative_checks=list(no)))
base=inspect(s,g,p,c)
test('D57 source remains locked',inspect(s,g),'PILOT_GROUND_LOCKED',('ground_source_pin','ground_review_bound'))
test('D58 actual A genuine transparent but five geometric holds',base,'PAIR_TECH_HOLD',('meaningful_transparency','exact_composite','unchanged_clear_pixels','study_route_clear','region_door_core','region_central_corridor','region_hearth_beyond_pad'),('region_south_left','region_south_right','clear_central_rug_full','clear_lower_left_rug','clear_lower_right_rug'))
test('D55 historical PAR on D57: no promotion',inspect(s,g,R/'FS_TC_D55_PAR_A_RAW.png',R/'fs_d57'/'D57_DIAGNOSTIC_D55_PAR.png'),'PAIR_TECH_HOLD',('exact_composite',),('clear_central_rug_full',))
for name in ['D58_B_REJECTED.png','D58_C_REJECTED.png','D58_D_REJECTED.png']:
    test(name,inspect(s,g,A/name,c),'PAIR_TECH_HOLD',(),('par_not_known_reject','meaningful_transparency'))
for name in ['a_highly_detailed_top_down_2d_pixel_art_interior.png','a_top_down_pixel_art_rpg_interior_scene_of_a_cozy.png']:
    test(name,inspect(s,g,R/name,c),'PAIR_TECH_HOLD',(),('par_not_known_reject','meaningful_transparency'))
for name,key in [('wrong ground SHA','ground_source_pin'),('stale bot SHA','ground_review_bound'),('unapproved reference','ground_reference_gate')]:
    x=copy.deepcopy(s)
    if key=='ground_source_pin':x['ground_sha256']='0'*64
    elif key=='ground_review_bound':x['ground_reviews']['bot']['sha256']='0'*64
    else:x['reference_style']='PENDING'
    test(name,inspect(x,g,p,c),'GROUND_HOLD',(),(key,))
with tempfile.TemporaryDirectory() as t:
    t=Path(t); gi=Image.open(g).convert('RGBA'); orig=np.array(Image.open(p));
    def variant(name,arr,yes=(),no=()):
        f=t/'v.png'; q=t/'c.png';im=Image.fromarray(arr,'RGBA');im.save(f);Image.alpha_composite(gi,im).save(q);test(name,inspect(s,g,f,q),'PAIR_TECH_HOLD',yes,no)
    a=orig.copy();a[:,:,3]=255;a[500,740,3]=0;variant('single transparent pixel is not genuine layer',a,('true_alpha',),('meaningful_transparency',))
    a=orig.copy();a[:,:,3]=0;a[200,200,3]=255;variant('one opaque speck on empty canvas',a,('true_alpha','visible_objects'),('meaningful_transparency',))
    a=orig.copy();a[880:940,665:811,3]=255;variant('blocked entry corridor fails route clearance',a,(),('study_route_clear',))
    a=orig.copy();a[940:1024,680:800,3]=255;variant('sealed entrance',a,(),('region_door_core','study_route_clear'))
    a=orig.copy();a[320:345,1160:1460,3]=255;variant('hearth overflow regression',a,(),('region_hearth_beyond_pad',))
    a=orig.copy();a[350:880,690:840,3]=255;variant('central corridor obstruction',a,(),('region_central_corridor','clear_central_rug_full','study_route_clear'))
    a=orig.copy();a[920:1000,80:600,3]=0;variant('missing south wall',a,(),('region_south_left',))
    bad=Image.open(c).convert('RGBA');bad.putpixel((740,500),(0,0,0,255));bad.save(t/'bad.png');test('composite pixel tampering',inspect(s,g,p,t/'bad.png'),'PAIR_TECH_HOLD',(),('exact_composite',))
print(json.dumps({'count':len(results),'results':results},indent=2))
