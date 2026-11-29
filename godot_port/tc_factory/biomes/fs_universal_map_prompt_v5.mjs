// D82 grid32 + occlusion V5 candidate. Offline tests are not image or runtime approvals.
const core={
  "style": "Classic handcrafted detailed 2D JRPG pixel-art environment matching the attached Forest Symphony style reference: three-quarter overhead orthographic view, coherent 32 x 32 pixel map-cell actor-relative scale and pixel density, crisp clustered pixel textures, consistent lighting and material-specific palette. No perspective vanishing point or UI.",
  "ground": "Paint only the continuous terrain architecture and walkable surface: land, water, paths, natural cliffs, integrated cave openings, terrain steps and ramps, specified walkable bridge decks and their below-deck structural bodies, boardwalk and dock decks, floor materials, rugs, flat markings and low walkable ground detail where appropriate. Preserve the requested geography, entrances, elevation and story-specific topology, including narrow or complicated terrain. Do not simplify terrain for later objects. Keep all specified crossings connected to their actual approaches, without above-deck railings, parapets, lanterns or other raised decorations. No independent raised objects, freestanding furniture, tree trunks, buildings, constructed interior walls, characters or baked-in object shadows. Use the requested native canvas size, divisible by 32. Preserve any visually complex terrain and height transitions; keep explicit travel openings recognizable. One complete opaque PNG, no text, labels, panels or guide marks.",
  "par": "Draw one complete independent object-only layer on a truly transparent canvas. The first attached image is the exact immutable Ground placement reference, not part of the output. Preserve its native canvas, origin, framing, scale and perspective. Draw all requested non-Ground objects, each with its physically supported base and visible above-surface structure. For existing bridges, docks, boardwalks and elevated walkways, draw only specified above-deck railings, parapets, posts, lamps and decorations. Never reproduce the walkable deck, structural body below it, stairs or approach paving. Keep both ends and the walking strip open. Never repaint, crop, shift, scale or reproduce the terrain. Keep paths, entrances and elevation transitions usable. Adapt object size and shape to the real terrain instead of changing terrain. Distinguish solid contact footprint from projected silhouette: supported roofs, crowns and overhangs may extend beyond their base without floating supports. Low walkable plants, floor decals, rugs, terrain cliffs and cave openings already in Ground must not be duplicated. Background and gaps must have alpha zero; solid interiors visually opaque, natural edge alpha only. Keep actual wall and partition base contacts separate from upper silhouettes; do not invent new stairs, portals or change existing uncertain terrain boundaries. Preserve gap between independent raised objects wherever visually appropriate. No guide marks, checkerboard, ground mats, terrain, labels, frames, panels or characters. Return only one complete transparent PNG.",
  "guide": "If a placement guide is attached as the second image, its markings indicate physical contacts, reserved travel surfaces and exact required endpoints, not artwork or total projected object bounds. Follow mandatory contacts precisely; optional anchors are suggestions, not quotas or exclusive zones. An existing crossing deck belongs to Ground. In PAR, align only requested above-deck attachments to its actual side edges; leave both end thresholds and the central walking strip open. Do not draw end barriers or replicate the deck. A door threshold must directly join its actual approach; do not obstruct the opening. Any additional style reference is style only, never an atlas to paste."
};
const modules={
  "terrain": {
    "g": "Use the specified landforms, rock strata, water boundaries and elevation transitions; let the geography remain irregular.",
    "p": "Place only standing natural objects or specified structures, scaled to their actual supported surfaces; match local materials."
  },
  "maze": {
    "g": "Honor branches, loops, dead ends, entrances and any intended barriers or crossings. Keep terrain-only corridors recognizable.",
    "p": "Create natural irregular object clusters and sightlines; preserve the specified routes and intentional obstacles, never seal an unintended exit."
  },
  "settlement": {
    "g": "Use the requested streets, plazas, courtyards, terraces and door approaches as terrain surfaces, without buildings or stalls.",
    "p": "Construct complete buildings, fences, market props and other specified objects. Align foundations and entrance thresholds with real plots and approaches; leave walkable aisles. Roof overhang is distinct from foundation."
  },
  "interior": {
    "g": "Draw a roofless cutaway floor plan with room boundaries expressed by floor edges/materials, thresholds, rugs and circulation; no constructed upright wall or furniture. Preserve room shape and floor-level changes.",
    "p": "Draw the complete intended constructed walls, partitions, doors, furniture and elevated fixtures aligned to the actual floor edges. Keep door gaps and aisles; maintain visible wall continuity where intended. Flat rugs remain Ground."
  },
  "cave": {
    "g": "Retain cavern floors, rock-face terrain, natural openings, pools, ledges and slopes as integral terrain; do not add freestanding columns or props.",
    "p": "Add freestanding rock columns, stalagmites, crystals and requested raised props only; do not duplicate integrated cave mouths or cliff faces. Preserve cavern passages."
  }
};
const biomes={
  "forest": {
    "g": "Moss, soil, natural trails and low woodland plants.",
    "p": "Varied trees and raised woodland objects; dense overlapping irregular crowns where requested, no vegetation carpet."
  },
  "snow": {
    "g": "Snow, ice, frozen soil and cold rock textures.",
    "p": "Snow-laden trees, grounded ice columns and specified structures; no floating icicles unless visibly attached."
  },
  "desert": {
    "g": "Sand, dry channels, sandstone, gravel and oasis water if requested.",
    "p": "Supported sandstone structures, palms, rock pillars and requested props; no repeated ground sand mats."
  },
  "volcanic": {
    "g": "Basalt, ash, lava channels and rock ledges.",
    "p": "Heat-weathered structures and raised rock objects; supports must suit actual lava and rock boundaries."
  },
  "wetland": {
    "g": "Mud, shallow water, reeds at ground level and winding channels.",
    "p": "Raised rooted vegetation, above-deck boardwalk railings and raised fixtures where requested; feet and supports must be credible."
  },
  "coast": {
    "g": "Sand, cliffs, rocky shore, surf and paths.",
    "p": "Raised shore objects and above-deck dock fixtures if requested, with actual deck contact."
  },
  "urban": {
    "g": "Paving, courtyards, alleys, stairs and material boundaries.",
    "p": "Complete buildings, raised street fixtures and other requested objects; entrances connect to actual streets."
  },
  "interior": {
    "g": "Floorboards, stone, tiles, rugs and thresholds appropriate to the scene.",
    "p": "Walls, furniture, doors, shelves and raised fixtures appropriate to the actual room."
  },
  "cavern": {
    "g": "Cavern rock, mineral floor, pools and natural ledges.",
    "p": "Freestanding crystals, rock pillars and specified structures, with supported bases."
  }
};
function gridPlan(size){if(!Array.isArray(size)||size.length!==2||!size.every(n=>Number.isInteger(n)&&n>=256&&n<=4096))throw Error("invalid decoded size");const padded=size.map(n=>Math.ceil(n/32)*32);return {native:[...size],padded,cells:padded.map(n=>n/32),padding:[padded[0]-size[0],padded[1]-size[1]],origin:[0,0],grid:32,paddingWalkable:false,resample:false};}
function layerGate(ground,layer){if(!ground||!layer||!Array.isArray(ground.size)||!Array.isArray(layer.size)||ground.size.length!==2||layer.size.length!==2||ground.origin!=="top-left"||layer.origin!=="top-left"||!ground.size.every((n,i)=>n===layer.size[i])||layer.groundSHA256!==ground.sha256||!/^[a-f0-9]{64}$/.test(ground.sha256)||!/^[a-f0-9]{64}$/.test(layer.sha256))return "HOLD";return layer.registration==="PASS"?"REGISTERED_CANDIDATE":"HOLD";}
function transitionGate(edge){return edge&&["OPEN","STAIRS","RAMP","UNDERPASS"].includes(edge.kind)&&edge.evidence==="PASS"&&edge.from!==edge.to&&!!edge.from&&!!edge.to;}

function compile(s,stage,frozen=null){
 const assert=(v,m)=>{if(!v)throw Error(m)};
 const clean=t=>typeof t==="string"&&t.trim().length>0&&t.length<=2000&&!/[<>]/.test(t)&&!/\b(?:dashboard|infographic|handoff|progress report|pipeline|workflow diagram)\b/i.test(t);
 assert(s&&/^[A-Z0-9_]+$/.test(s.id)&&Object.hasOwn(modules,s.type)&&Object.hasOwn(biomes,s.biome),"scene id/type/biome");
 assert(Array.isArray(s.size)&&s.size.length===2&&s.size.every(n=>Number.isInteger(n)&&n>=256&&n<=4096&&n%32===0),"target size must be multiple of 32");
 assert(clean(s.terrain)&&clean(s.objects)&&clean(s.mood),"art fields");
 assert(!/\b(?:simplify|flatten|widen|redesign|regenerate)\s+(?:the\s+)?(?:ground|terrain)\s+(?:for|to fit|to accommodate)\b/i.test(s.objects),"ground adaptation forbidden");
 assert(["ground","par"].includes(stage),"stage");
 // Catch unambiguously misrouted whole-crossing briefs; semantic review still required.
 assert(!/\b(?:draw|create|add|build|one|a)\s+(?:new\s+|raised\s+|stone\s+|wooden\s+|basalt\s+|supported\s+|complete\s+)*(?:bridge|boardwalk|dock|pier)(?:\s+deck)?(?=\s*(?:[,.;]|$|across\b|spanning\b|with\b|connected\b|crossing\b))/i.test(s.objects),"whole walkable crossing belongs to Ground");
 let dims=s.size;
 if(stage==="par"){
   assert(frozen&&/^[a-f0-9]{64}$/.test(frozen.sha256)&&frozen.opaque===true&&Array.isArray(frozen.size)&&frozen.size.length===2&&frozen.size.every(n=>Number.isInteger(n)&&n>=256&&n<=4096),"actual ground pin required");
   assert(frozen.sceneId===s.id&&frozen.origin==="top-left","ground identity/origin");
   assert(frozen.primary==="PASS"&&frozen.bot==="PASS","dual ground gate");
   assert(clean(frozen.observation),"actual ground observations");
   if(frozen.guide)assert(frozen.guide.groundSHA256===frozen.sha256&&JSON.stringify(frozen.guide.size)===JSON.stringify(frozen.size)&&/^[a-f0-9]{64}$/.test(frozen.guide.sha256),"guide pin mismatch");
   dims=frozen.size;
 }
 const size=`Canvas ${dims[0]} × ${dims[1]} pixels. Physical scale basis: 32 × 32 pixels per logical map cell.`;
 const g=stage==="ground";
 const prompt=g?[core.style,s.mood,size,s.terrain,modules[s.type].g,biomes[s.biome].g,core.ground].join("\n\n"):[core.style,size,s.mood,"Actual terrain: "+frozen.observation,"Requested objects: "+s.objects,modules[s.type].p,biomes[s.biome].p,core.par,frozen.guide?core.guide:"Use actual ground landmarks for contact points; a separate placement guide is not supplied. Exact required contacts must be specified from the real terrain before generation."].join("\n\n");
 return {stage,sceneId:s.id,prompt,referenceOrder:g?["style reference","optional story-driven terrain guide"]:["exact frozen Ground",...(frozen.guide?["same-size placement guide"]:[]),"optional object art style reference"],size:dims,runtimeGrid:gridPlan(dims),groundSHA256:g?null:frozen.sha256,guideSHA256:g?null:frozen.guide?.sha256||null,dispatch:false};
}
const scenes=[
  {
    "id": "D70_TEST_FOREST",
    "type": "maze",
    "biome": "forest",
    "size": [
      1472,
      1088
    ],
    "mood": "Ancient dense elven woodland.",
    "terrain": "Winding trail with narrow irregular terraces, two ramps, a lower passage behind a high ledge, branching routes and a clearing. Preserve the complex topology.",
    "objects": "Dense natural groups of varied broadleaf trees, small trees on narrow ledges, mature trees on stable broad areas, raised stumps where appropriate."
  },
  {
    "id": "D70_TEST_SNOW",
    "type": "maze",
    "biome": "snow",
    "size": [
      1472,
      1088
    ],
    "mood": "Quiet frozen mountain ravine.",
    "terrain": "Two winding snow trails across uneven ridges, a frozen pool, steep cliffs, a narrow pass and a dead-end overlook.",
    "objects": "Snowy conifers, rooted ice columns and a small trail sign, leaving passage clear."
  },
  {
    "id": "D70_TEST_DESERT",
    "type": "terrain",
    "biome": "desert",
    "size": [
      1472,
      1088
    ],
    "mood": "Wind-carved ochre canyon.",
    "terrain": "Dry braided stream, steep sandstone ridges, a narrow winding ledge and two different-height plateaus.",
    "objects": "Irregular standing rock pillars and sparse palms in suitable moist pockets."
  },
  {
    "id": "D70_TEST_LAVA",
    "type": "terrain",
    "biome": "volcanic",
    "size": [
      1472,
      1088
    ],
    "mood": "Ancient basalt lava gorge.",
    "terrain": "Diagonal lava channel, jagged basalt terraces and a narrow side trail. A walkable anchored basalt bridge deck and its below-deck arch connect the two actual landings, with no above-deck fixtures.",
    "objects": "Side railings and lanterns on the existing basalt bridge deck, open ends, standing basalt columns and sparse scorched trunks."
  },
  {
    "id": "D70_TEST_VILLAGE",
    "type": "settlement",
    "biome": "forest",
    "size": [
      1472,
      1088
    ],
    "mood": "A hillside woodland village.",
    "terrain": "Winding hillside streets on three irregular terraces, stepped connections, a small plaza, dead-end yards and varied approaches. No regularized plots.",
    "objects": "Timber-stone homes with doors aligned to actual approaches, a market canopy, fences, trees and raised lanterns."
  },
  {
    "id": "D70_TEST_OASIS",
    "type": "settlement",
    "biome": "desert",
    "size": [
      1472,
      1088
    ],
    "mood": "A warm desert oasis settlement.",
    "terrain": "Irregular oasis shore, courtyard network, two narrow alleys, raised sandstone terrace and a southern entrance.",
    "objects": "Sandstone homes, market awnings, palms, raised well structure and door thresholds facing the actual lanes."
  },
  {
    "id": "D70_TEST_INN",
    "type": "interior",
    "biome": "interior",
    "size": [
      1280,
      928
    ],
    "mood": "A welcoming timber inn.",
    "terrain": "Irregular L-shaped roofless floor plan, plank floor, stone hearth pad, flat rugs, a narrow service corridor, distinct rooms and south entry threshold.",
    "objects": "Complete constructed walls and partition doors, hearth on the stone pad, counter, tables, beds and shelves; clear all doorways and circulation."
  },
  {
    "id": "D70_TEST_TEMPLE",
    "type": "interior",
    "biome": "interior",
    "size": [
      1280,
      928
    ],
    "mood": "An ancient stone sanctuary.",
    "terrain": "Asymmetric cutaway stone floor plan with raised sanctuary reached by stairs, two side rooms, tiled aisles and entrance thresholds.",
    "objects": "Complete walls, door frames, altar, standing pillars, benches and raised fixtures aligned to actual floor."
  },
  {
    "id": "D70_TEST_CAVE",
    "type": "cave",
    "biome": "cavern",
    "size": [
      1472,
      1088
    ],
    "mood": "A crystalline subterranean passage.",
    "terrain": "Natural cavern openings, an underground pool, irregular ledges and branching rock-floor corridors; if the intended crossing is included, its walkable surface and below-deck body connect the actual banks.",
    "objects": "Freestanding crystals and stalagmites; only above-deck fixtures on a crossing if present."
  },
  {
    "id": "D70_TEST_WETLAND",
    "type": "maze",
    "biome": "wetland",
    "size": [
      1472,
      1088
    ],
    "mood": "A misty marsh maze.",
    "terrain": "Braided water channels, uneven muddy islands, winding approaches and a supported wooden boardwalk deck connecting the required crossing banks.",
    "objects": "Raised wetland trees, side railings on the existing boardwalk and sparse tall reeds that do not block routes."
  },
  {
    "id": "D70_TEST_COAST",
    "type": "terrain",
    "biome": "coast",
    "size": [
      1472,
      1088
    ],
    "mood": "A rugged coastal headland.",
    "terrain": "Rocky shoreline, cliff-top route, beach path and natural sea cave opening; a walkable dock deck connects to the actual shore landing.",
    "objects": "Above-deck dock posts and side railings, coastal shrubs tall enough to occlude, and raised rocks."
  },
  {
    "id": "D70_TEST_CITY",
    "type": "settlement",
    "biome": "urban",
    "size": [
      1472,
      1088
    ],
    "mood": "A lively medieval hill town.",
    "terrain": "Asymmetric paved streets and stairs, narrow alley, upper plaza and two entrances.",
    "objects": "Complete shops and houses with aligned doorways, street lanterns, market stalls and fences."
  }
];
const fixture=s=>({sceneId:s.id,sha256:"a".repeat(64),opaque:true,size:[...s.size],origin:"top-left",primary:"PASS",bot:"PASS",observation:"Synthetic test witness only; actual observed landings and door approaches.",guide:{groundSHA256:"a".repeat(64),size:[...s.size],sha256:"b".repeat(64)}});
function tests(){
 let results=[];const check=(name,fn)=>{try{if(!fn())throw Error("false");results.push({name,pass:true})}catch(e){results.push({name,pass:false,error:String(e)})}};
 const rejects=(name,fn)=>check(name,()=>{try{fn();return false}catch(e){return true}});
 for(const s of scenes){const g=compile(s,"ground"),p=compile(s,"par",fixture(s));check(s.id+" ground excludes object brief",()=>!g.prompt.includes(s.objects)&&g.prompt.includes(s.terrain)&&g.prompt.includes("opaque PNG"));check(s.id+" par pinned separate transparent",()=>p.prompt.includes(s.objects)&&p.prompt.includes("transparent PNG")&&p.groundSHA256==="a".repeat(64)&&!p.dispatch);check(s.id+" references ordered",()=>p.referenceOrder[0]==="exact frozen Ground"&&p.referenceOrder[1]==="same-size placement guide");}
 const s=scenes[0],f=fixture(s);
 rejects("missing actual Ground",()=>compile(s,"par"));rejects("wrong Ground scene",()=>compile(s,"par",{...f,sceneId:"OTHER"}));rejects("primary HOLD",()=>compile(s,"par",{...f,primary:"HOLD"}));rejects("BOT missing",()=>compile(s,"par",{...f,bot:"NOT_RUN"}));rejects("nonopaque Ground",()=>compile(s,"par",{...f,opaque:false}));rejects("invalid hash",()=>compile(s,"par",{...f,sha256:"bad"}));rejects("wrong guide size",()=>compile(s,"par",{...f,guide:{...f.guide,size:[1000,1000]}}));rejects("stale guide hash",()=>compile(s,"par",{...f,guide:{...f.guide,groundSHA256:"c".repeat(64)}}));rejects("bad origin",()=>compile(s,"par",{...f,origin:"center"}));rejects("invalid scene type",()=>compile({...s,type:"random"},"ground"));rejects("ground simplification instruction",()=>compile({...s,objects:"Simplify the terrain to fit large trees."},"par",f));rejects("infographic contamination",()=>compile({...s,terrain:"Make a dashboard"},"ground"));rejects("bad stage",()=>compile(s,"both"));
 check("actual native size replaces requested size",()=>{const z=compile(s,"par",{...f,size:[1473,1068],guide:null});return z.size[0]===1473&&z.prompt.includes("1473 × 1068")});check("no guide optional",()=>compile(s,"par",{...f,guide:null}).referenceOrder.length===2);
 for(const id of ["D70_TEST_LAVA","D70_TEST_WETLAND","D70_TEST_COAST","D70_TEST_CAVE"]){const z=scenes.find(x=>x.id===id);check(id+" crossing surface Ground only",()=>compile(z,"ground").prompt.includes(z.terrain)&&compile(z,"ground").prompt.includes("walkable bridge decks")&&compile(z,"par",fixture(z)).prompt.includes("Never reproduce the walkable deck")&&compile(z,"par",fixture(z)).prompt.includes(z.objects));}
 for(const objects of ["Create a stone bridge across lava.","Add a wooden boardwalk.","A dock connected to shore."]){rejects("reject whole crossing "+objects,()=>compile({...s,objects},"par",f));}
 check("allow existing deck side attachments",()=>compile({...s,objects:"Side railings and lanterns on the existing bridge deck."},"par",f).prompt.includes("Side railings"));return results;
}
function d82Tests(){const r=tests(), check=(name,pass)=>r.push({name,pass});const s=scenes[0],f=fixture(s);check("all target dimensions grid32",scenes.every(z=>z.size.every(n=>n%32===0)));let rejected=false;try{compile({...s,size:[1448,1086]},"ground")}catch(e){rejected=true}check("reject non-grid target",rejected);const p=compile(s,"par",{...f,size:[1473,1068],guide:null});check("raw source dimensions unchanged",p.size.join()==="1473,1068");check("grid padding exact",p.runtimeGrid.padded.join()==="1504,1088"&&p.runtimeGrid.padding.join()==="31,20"&&p.runtimeGrid.cells.join()==="47,34"&&!p.runtimeGrid.resample&&!p.runtimeGrid.paddingWalkable);const g={size:[1473,1068],origin:"top-left",sha256:"a".repeat(64)},l={size:[1473,1068],origin:"top-left",sha256:"b".repeat(64),groundSHA256:g.sha256,registration:"PASS"};check("matching size alone not registration",layerGate(g,{...l,registration:"UNKNOWN"})==="HOLD");check("dimension mismatch holds",layerGate(g,{...l,size:[1472,1068]})==="HOLD");check("stale source holds",layerGate(g,{...l,groundSHA256:"c".repeat(64)})==="HOLD");check("registered candidate not art pass",layerGate(g,l)==="REGISTERED_CANDIDATE");check("unknown portal rejected",!transitionGate({from:"hall",to:"guest",kind:"OPEN",evidence:"HOLD"}));check("real explicit stair evidence",transitionGate({from:"lower",to:"upper",kind:"STAIRS",evidence:"PASS"}));check("unknown or same-region rejected",!transitionGate({from:"hall",to:"hall",kind:"OPEN",evidence:"PASS"})&&!transitionGate({from:"hall",to:"guest",kind:"UNKNOWN",evidence:"PASS"}));return r;}
export {compile,core,modules,biomes,scenes,tests,d82Tests,gridPlan,layerGate,transitionGate};
