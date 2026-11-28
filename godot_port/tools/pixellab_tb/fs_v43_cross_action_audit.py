"""Audit exact decoded RGBA reuse between source-locked V43 cycle clips.
Does not judge animation meaning, identity fidelity, or owner ART approval.
"""
from pathlib import Path
import zipfile, hashlib, json, collections, itertools, io, sys
from PIL import Image

def audit(root):
    clips = collections.defaultdict(dict)
    prefix = 'FS_TB_SHJ_V43_CYCLE_20261128_'
    for p in sorted(Path(root).glob(prefix+'*.zip')):
        with zipfile.ZipFile(p) as z:
            assert z.testzip() is None
            names = sorted(n for n in z.namelist() if n.endswith('.png') and n != 'source.png')
            assert len(names) == 9, p.name
            family,stage,action = p.stem.removeprefix(prefix).split('_')
            key = family+'_'+stage
            assert action not in clips[key], p.name
            clips[key][action] = [hashlib.sha256(Image.open(io.BytesIO(z.read(n))).convert('RGBA').tobytes()).hexdigest() for n in names]
    pairs=[]
    for identity,actions in sorted(clips.items()):
        for a,b in itertools.combinations(sorted(actions),2):
            x,y=actions[a],actions[b]
            shared=set(x)&set(y)
            pairs.append({'identity':identity,'a':a,'b':b,'shared_decoded_frames':len(shared),'only_neutral_shared': shared=={x[0]} and x[0]==y[0], 'identical_sequence':x==y})
    return {'identities':len(clips),'clips':sum(map(len,clips.values())),'pairs':len(pairs),'identical_sequences':sum(x['identical_sequence'] for x in pairs),'only_neutral_pairs':sum(x['only_neutral_shared'] for x in pairs),'pair_evidence':pairs,'semantic_art_gate':'NOT_ASSESSED_BY_HASH'}

if __name__=='__main__': print(json.dumps(audit(sys.argv[1]),indent=2))
