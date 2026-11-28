"""FS D43 experimental guide compiler, not an artwork generator."""
from PIL import Image, ImageDraw
from pathlib import Path
import json, hashlib, sys

COLORS={'tree':(53,107,54,255),'wood':(105,69,39,255),'bridge':(164,110,55,255),'house':(68,102,151,255),'stall':(178,85,63,255),'wall':(126,111,94,255),'desk':(125,75,48,255),'hearth':(103,112,119,255),'table':(164,105,61,255)}
ART={'tree':'individual ancient oak with a complete leaf canopy, trunk and exposed wooden roots','bridge':'horizontal timber plank bridge, open deck and complete railings','house':'complete timber and stone building with a visible entrance','stall':'complete market canopy and wooden stall','wall':'complete cutaway timber wall','desk':'wooden reception counter','hearth':'standing stone fireplace','table':'wooden dining table and chairs'}
STYLE='Detailed classic 16-bit JRPG pixel art, three-quarter overhead orthographic view, crisp clustered pixels, restrained upper-left lighting.'

def sha(path): return hashlib.sha256(path.read_bytes()).hexdigest()
def check(v,why):
    if not v: raise ValueError(why)
def intersects(a,b): return a[0]<b[2] and b[0]<a[2] and a[1]<b[3] and b[1]<a[3]
def render(scene,out,source_dir=Path(".")):
    w,h=scene['size']; check(640<=w<=4096 and 384<=h<=4096,'canvas'); out.mkdir(parents=True,exist_ok=True)
    im=Image.new('RGBA',(w,h)); d=ImageDraw.Draw(im); ids=set(); boxes=[]; counts={}
    for obj in scene['objects']:
        k=obj['kind']; ident=obj['id']; x,y,r,b=obj['box']; box=(x,y,r,b)
        check(k in ART and ident not in ids,'unsupported object kind or duplicate ID'); ids.add(ident)
        check(0<x<r<w and 0<y<b<h,'object bounds');check(not any(intersects(box,v) for v in boxes),'overlapping guide slots');boxes.append(box); counts[k]=counts.get(k,0)+1
        ww=r-x;hh=b-y
        if k=='tree':
            d.ellipse((x,y,r-1,y+int(hh*.78)),fill=COLORS['tree']);d.rounded_rectangle((x+int(ww*.36),y+int(hh*.61),x+int(ww*.64),b-1),radius=8,fill=COLORS['wood'])
        elif k=='house':
            d.polygon([(x,y+int(hh*.4)),(x+ww//2,y),(r-1,y+int(hh*.4)),(r-1,b-1),(x,b-1)],fill=COLORS[k]);d.rectangle((x+ww//2-14,b-36,x+ww//2+14,b-1),fill=COLORS['wood'])
        elif k=='table':
            d.ellipse((x+18,y+18,r-18,b-18),fill=COLORS[k]);d.rectangle((x+ww//2-18,y,x+ww//2+18,y+17),fill=COLORS['desk']);d.rectangle((x+ww//2-18,b-17,x+ww//2+18,b-1),fill=COLORS['desk'])
        else: d.rectangle((x,y,r-1,b-1),fill=COLORS[k])
    check(im.getchannel('A').getextrema()==(0,255),'guide alpha');im.save(out/'PAR_GUIDE.png')
    desc='; '.join(f'{n} separate instances of {ART[k]}' for k,n in counts.items())
    # Art request only. The source terrain hash, layout metadata and audit notes stay outside it.
    (out/'PAR_ART_ONLY.txt').write_text(f'{STYLE} Repaint each colored silhouette as its matching complete object: {desc}. Each object stays inside its own silhouette position, with clean exposed wood or stone bases. True transparent space around and between all objects. Preserve the supplied {w} by {h} canvas and placement.',encoding='utf-8')
    (out/'GROUND_ART_ONLY.txt').write_text(f'{STYLE} {scene["terrain_art"]} A single continuous playable surface, {w} by {h} pixels.',encoding='utf-8')
    (out/'LAYOUT.json').write_text(json.dumps(scene,indent=2),encoding='utf-8')
    if scene.get('ground_source'):
        p=source_dir / scene['ground_source']; check(sha(p)==scene['ground_sha256'],'ground pin');ground=Image.open(p);check(ground.size==(w,h),'ground size');preview=Image.alpha_composite(ground.convert('RGBA'),im)
    else:
        ground=Image.new('RGB',(w,h),tuple(scene['base_color']));gd=ImageDraw.Draw(ground)
        for zone in scene['zones']:gd.rectangle(tuple(zone['box']),fill=tuple(zone['color']))
        for route in scene['paths']:gd.line([tuple(q) for q in route['points']],width=route['width'],fill=tuple(route['color']),joint='curve')
        ground.save(out/'GROUND_GUIDE.png');preview=Image.alpha_composite(ground.convert('RGBA'),im)
    preview.convert('RGB').save(out/'LAYOUT_PREVIEW_ONLY.jpg',quality=92)
    return {'id':scene['id'],'dimensions':[w,h],'slots':len(ids),'counts':counts,'guide_sha256':sha(out/'PAR_GUIDE.png'),'ground_pin':scene.get('ground_sha256'),'artwork':False}

if __name__=='__main__':
    source=Path(sys.argv[1]);dest=Path(sys.argv[2]);scenes=json.loads(source.read_text(encoding='utf-8')); results=[render(s,dest/s['id'],source.parent) for s in scenes];(dest/'GUIDE_RECEIPTS.json').write_text(json.dumps(results,indent=2),encoding='utf-8');print(json.dumps(results,indent=2))
