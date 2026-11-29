import copy,json,sys,tempfile
from pathlib import Path
from PIL import Image
from map_gate import inspect
ROOT=Path(sys.argv[1]); DIR=Path(__file__).parent
s=json.loads((DIR/'inn_d55_contract.json').read_text()); new=json.loads((DIR/'inn_next_ground_contract.json').read_text()); g=ROOT/'FS_TC_D53_GROUND_RAW.png'; p=ROOT/'FS_TC_D55_PAR_A_RAW.png'; c=ROOT/'FS_TC_D55_COMPOSITE_A.png'; results=[]
def expect(name, report, stage, check=None):
    assert report['stage']==stage,(name,report['stage'],stage)
    if check: assert not report['checks'][check],(name,check)
    results.append({'case':name,'stage':report['stage'],'expected':stage,'pass':True})
expect('D55 original Ground gate',inspect(s,g),'PILOT_GROUND_LOCKED')
expect('D55 native tech passes but actual composite HOLD',inspect(s,g,p,c),'PAIR_ART_HOLD','bot_pair_review_bound')
expect('D54 missing south wall regression',inspect(s,g,ROOT/'FS_TC_D54_PAR_A_RAW.png',ROOT/'FS_TC_D54_COMPOSITE_A.png'),'PAIR_TECH_HOLD','region_south_left')
expect('D53 new Ground cannot inherit previous approval',inspect(new,g),'GROUND_HOLD','ground_source_pin')
for name in ['a_top_down_pixel_art_rpg_tileset_style_floor_plan.png','a_highly_detailed_top_down_pixel_art_rpg_interior.png','FS_TC_D55_VILLAGE_GROUND_MISROUTE_REJECTED.png','FS_TC_D55_FOREST_GROUND_MISROUTE_REJECTED.png','FS_TC_D55_INN_GROUND_MISROUTE_REJECTED.png']:
    expect(name,inspect(new,ROOT/name),'GROUND_HOLD','ground_not_known_reject')
for name in ['FS_TC_D53_PAR_A_REJECTED.png','FS_TC_D53_PAR_B_REJECTED.png','FS_TC_D54_B_MISROUTE_REJECTED.png','FS_TC_D54_C_MISROUTE_REJECTED.png']:
    expect(name,inspect(s,g,ROOT/name,c),'PAIR_TECH_HOLD','par_not_known_reject')
x=copy.deepcopy(s); x['ground_reviews']['bot']['sha256']='0'*64; expect('stale BOT approval',inspect(x,g),'GROUND_HOLD','ground_review_bound')
x=copy.deepcopy(s); del x['ground_reviews']['bot']; expect('missing BOT approval',inspect(x,g),'GROUND_HOLD','ground_review_bound')
x=copy.deepcopy(s); x['reference_style']='PENDING'; expect('reference review pending',inspect(x,g),'GROUND_HOLD','ground_reference_gate')
with tempfile.TemporaryDirectory() as t:
    t=Path(t); im=Image.open(c).convert('RGBA'); im.putpixel((768,500),(0,0,0,255)); im.save(t/'bad.png'); expect('changed composite pixel',inspect(s,g,p,t/'bad.png'),'PAIR_TECH_HOLD','exact_composite')
    im=Image.open(p).convert('RGBA'); im.putalpha(255); im.save(t/'opaque.png'); expect('false transparent layer',inspect(s,g,t/'opaque.png',c),'PAIR_TECH_HOLD','true_alpha')
    Image.open(p).resize((768,512)).save(t/'small.png'); expect('resized PAR',inspect(s,g,t/'small.png',c),'PAIR_TECH_HOLD','same_canvas')
print(json.dumps({'count':len(results),'results':results},indent=2))
