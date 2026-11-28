// Artwork-only request adapter. No provider calls. The orchestration envelope is never submitted as image prompt.
import {compileScene} from "./fs_scene_prompt_compiler_v1.mjs";
export const STYLE="Classic detailed 2D pixel-art RPG scenery, three-quarter orthographic overhead view, 32-pixel world unit, finely clustered pixels, material-specific natural colors, crisp edges, restrained top-left lighting.";
export function artworkRequest(s,stage,frozen=null){
 const plan=compileScene(s,frozen);
 if(stage!=="terrain"&&stage!=="objects")throw Error("stage");
 if(stage==="objects"&&!plan.sourcePin)throw Error("accepted terrain required");
 const forbid=/\b(?:handoff|dashboard|roadmap|pipeline|milestone|workflow|progress|validation|report|receipt|manifest|infographic|pass|fail|qa|overlay)\b/i;
 const fields=[s.material,s.mood,...s.paths.map(p=>p.kind),...s.zones.map(z=>z.kind),...s.objects.map(o=>o.kind)];
 if(fields.some(t=>forbid.test(t)))throw Error("non-art vocabulary");
 const [w,h]=s.size;
 const loc=(x,y)=>[x<w/3?"western":x>w*2/3?"eastern":"central",y<h/3?"northern":y>h*2/3?"southern":"middle"].join(" ");
 const zones=s.zones.map(z=>z.kind+" in the "+loc(z.rect[0]+z.rect[2]/2,z.rect[1]+z.rect[3]/2)).join("; ");
 const routes=s.paths.map(p=>p.kind+" from the "+loc(...p.points[0])+" area to the "+loc(...p.points.at(-1))+" area").join("; ");
 const objects=s.objects.map(o=>o.kind+" in the "+loc(o.footprint[0]+o.footprint[2]/2,o.footprint[1]+o.footprint[3]/2)).join("; ");
 const wet=s.zones.some(z=>/river|water|stream|lake|pond|lava/i.test(z.kind));
 const doors=s.objects.some(o=>o.door);
 const bridges=s.objects.some(o=>o.endpoints);
 const terrainFinish=s.type==="interior"?" Continuous floor surfaces, rugs and floor markings as appropriate, clear aisles and door thresholds, no freestanding scenery. ": " Continuous flat surfaces with walkable grass, wildflowers, moss, leaf litter and pebbles as appropriate, open clearings, paths meet their exits"+(wet?", water uninterrupted between banks":"")+", no freestanding scenery. ";
 const objectFinish=(doors?" Doorways face adjoining paths.":"")+(bridges?" Bridge ends meet both banks.":"");
 const framing="Single edge-to-edge landscape raster, no lettering, no border, no panels, no people.";
 const prompt=stage==="terrain"
  ? STYLE+" "+s.mood+" "+s.material+" "+zones+". "+routes+"."+terrainFinish+framing
  : STYLE+" "+s.mood+" "+objects+". Match the supplied terrain and placement reference exactly, complete raised objects from their base to their top, including only their own attached parts."+objectFinish+" Ground-level grass, flowers, moss, low walkable plants, fallen leaves, pebbles, ground shadows and rugs belong to the terrain, never the object layer. Leave all space around actual trunks, roots and structures fully transparent, without scenery mats or checkerboard. One transparent PNG, same framing and pixel scale as the supplied image. "+framing;
 if(forbid.test(prompt))throw Error("non-art vocabulary");
 return {providerPayload:{prompt},references:stage==="terrain"?{guideSVG:plan.groundGuideSVG}:{guideSVG:plan.layoutSVG,terrainSHA256:plan.sourcePin},metadata:{sceneId:s.id,stage,width:w,height:h,scenePlan:plan.scenePlan}};
}
