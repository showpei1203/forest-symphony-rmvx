"""FS V46 objective cross-action QA. No provider calls, no art approval."""
import hashlib, io, itertools, json, pathlib, zipfile
from PIL import Image

def decoded(b):
    im=Image.open(io.BytesIO(b)).convert("RGBA")
    return (im.size, im.tobytes())

def load_clip(path):
    with zipfile.ZipFile(path) as z:
        if z.testzip() is not None: raise ValueError("CRC")
        names=[f"raw/F{i:02}.png" for i in range(9)]
        frames=[z.read(n) for n in names]
        if len({decoded(b) for b in frames})!=9: raise ValueError("not nine distinct decoded frames")
        meta=json.loads(z.read("receipt.json"))
        source=z.read("source.png")
        if hashlib.sha256(source).hexdigest()!=meta["source_sha256"]: raise ValueError("source mismatch")
        return {"frames":frames,"source_sha":meta["source_sha256"]}

def compare(a,b):
    if a["source_sha"]!=b["source_sha"]: raise ValueError("different identities")
    x,y=a["frames"],b["frames"]
    dx,dy=list(map(decoded,x)),list(map(decoded,y))
    same=[i for i,(u,v) in enumerate(zip(dx,dy)) if u==v]
    raw=[i for i,(u,v) in enumerate(zip(x,y)) if u==v]
    cross=sum(u==v for u in dx for v in dy)
    return {"same_index_pixels":same,"same_index_bytes":raw,"cross_pair_equal_count":cross,"exact_duplicate":len(same)==9,"visual_semantics":"REVIEW_REQUIRED"}

def gate(bot_decision,objective,primary):
    # Explicit contradiction between measured exact equality and reviewer assertion.
    reasons=[]
    if bot_decision.get("claims_exact_duplicate") is True and objective["exact_duplicate"] is not True: reasons.append("MODEL_FACTUAL_CONFLICT")
    if objective["exact_duplicate"]: reasons.append("EXACT_CYCLE_DUPLICATE")
    if bot_decision.get("status")!="KEEP": reasons.append("BOT_NOT_KEEP")
    if primary.get("status")!="KEEP": reasons.append("PRIMARY_NOT_KEEP")
    if bot_decision.get("semantic_label") and bot_decision["semantic_label"]!=primary.get("requested_action"): reasons.append("SEMANTIC_LABEL_CONFLICT")
    return {"status":"HOLD" if reasons else "REVIEW_CANDIDATE_ONLY","reasons":reasons,"owner_approval":False}
