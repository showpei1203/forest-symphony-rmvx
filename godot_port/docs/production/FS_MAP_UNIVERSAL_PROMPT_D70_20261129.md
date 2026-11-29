## 2026-11-29 — D77 OWNER layer correction: walkable crossing surfaces belong to Ground
Owner identifies bridge floor as Ground; PAR only railings and other above-deck objects. This explicitly supersedes historical D70–D76 whole-bridge/boardwalk/dock PAR briefs, not the D69 immutable diverse terrain principle. Classify components by actor-relative semantics, NOT by natural/artificial or object category: Ground = continuous walkable surfaces (bridge/boardwalk/dock deck, threshold, terrain stairs, rugs, elevated walkways) plus their integrated below-deck structural body when normally below actor; PAR = above-surface occluding attachments (side railings, parapets, posts, lamps, banners, walls/furniture/trees). A bridge may need conditional occlusion if actors can traverse underneath; do not use a single static always-front PAR as runtime. Back railing behind deck-level actor and front railing in front, with level-aware ordering and collision separately; never draw crosswise end rails over open entries. Decorative raised posts are PAR, structural abutment below deck belongs Ground. Ground and PAR art distinct from runtime depth layers. 
New [V4 compiler](https://github.com/showpei1203/forest-symphony-rmvx/blob/feat/fs-pixellab-tc-map-20261121/godot_port/tc_factory/biomes/fs_universal_map_prompt_v4.mjs), commit ad9a5c3187e5ec02c8996b97eb9382bfe94c2737 exact readback, V3 preserved historically. Updated Ground/PAR cores, guide interpretation, cave/wetland/coast modules and four crossing scene briefs. Offline actual JS 59/59 tests (previous 51 plus eight crossing-specific checks; synthetic fixtures, not image or review approval). Whole-crossing brief regex catches limited explicit patterns only; semantic review remains necessary. Ground-first remains; SPAN guides for deck/approaches belong to Ground planning/QA; actual returned deck edges then guide PAR attachments only. No third full bridge PAR reroll. Next new bridge-bearing Ground candidate from D74 source, preserve previous original and all D76 experiments, do not overwrite, flatten or redesign terrain to ease PAR. Existing motion frames/masks tied to old source; after new deck accepted, recompute lava-only mask excluding bridge, rebuild derivative frames against new frozen source; do not reuse previous animation as if registered to new version. 
D76 results already reported: phase2 B warm colors restored but raw outside-mask drift ~99.87%, derived mask composite outside diff 0, inward 12px feather candidate; bridge B shorter but closed transverse railings. No new D76 cloud hash or pack readback established in D77; preserve candidate status, not production approval. No new generated art, BOT independent review, Godot runtime or Windows Skill install in D77. 
Next Ground art-only prompt (original D74 reference, not failed PAR): Edit the attached original volcanic gorge terrain into a NEW bridge-bearing Ground version. Preserve its irregular basalt terraces, existing lava river, shoreline, stairs, winding paths, camera, scale and canvas (1448 × 1086). Add one narrow walkable basalt stone bridge deck and its integrated below-deck arch/body connecting the existing opposing rock platforms. Both open deck ends join the paths on the actual platforms, approximately (445,492) and (803,575), projected length 367 px and width 50 px. The deck runs gently down-right in screen projection. Keep the same terrain design; do not redraw or simplify the surrounding geography. The bridge deck is a continuation of the walking surface. No railings, raised parapets, lanterns, bollards, decorative posts, freestanding pillars in lava, trees, standalone rock formations, characters or guide graphics. Match the original handcrafted 2D JRPG pixel-art materials, perspective and lighting. Return one complete opaque terrain PNG.
---

# D70 Universal Scene Prompt V3 (candidate)

Owner rule: Ground diversity immutable, separate GROUND/PAR chats. Prior D69 guide optional. All 12 briefs below are invented test scenes, NOT canonical plot or approved images. No PAR generated from a synthetic witness. Use same style reference, generate only Ground first. R&D review actual pixels and independent BOT (if unavailable HOLD). Then compile actual native dimensions, SHA, observed terrain and optional guide. No provider calls in compiler. 

## Ground core
Classic handcrafted detailed 2D JRPG pixel-art environment matching the attached Forest Symphony style reference: three-quarter overhead orthographic view, coherent actor-relative scale and pixel density, crisp clustered pixel textures, consistent lighting and material-specific palette. No perspective vanishing point or UI.

Paint only the continuous terrain architecture and walkable surface: land, water, paths, natural cliffs, integrated cave openings, terrain steps and ramps, floor materials, rugs, flat markings and low walkable ground detail where appropriate. Preserve the requested geography, entrances, elevation and story-specific topology, including narrow or complicated terrain. Do not simplify terrain for later objects. No independent raised objects, freestanding furniture, tree trunks, buildings, constructed interior walls, characters or baked-in object shadows. One complete opaque PNG, no text, labels, panels or guide marks.

## PAR core
Draw one complete independent object-only layer on a truly transparent canvas. The first attached image is the exact immutable Ground placement reference, not part of the output. Preserve its native canvas, origin, framing, scale and perspective. Draw all requested non-Ground objects, each with its complete physically supported base and visible structure. Never repaint, crop, shift, scale or reproduce the terrain. Keep paths, entrances and elevation transitions usable. Adapt object size and shape to the real terrain instead of changing terrain. Distinguish solid contact footprint from projected silhouette: supported roofs, crowns and overhangs may extend beyond their base without floating supports. Low walkable plants, floor decals, rugs, terrain cliffs and cave openings already in Ground must not be duplicated. Background and gaps must have alpha zero; solid interiors visually opaque, natural edge alpha only. No guide marks, checkerboard, ground mats, terrain, labels, frames, panels or characters. Return only one complete transparent PNG.

If a placement guide is attached as the second image, its markings indicate physical contacts, reserved travel surfaces and exact required endpoints, not artwork or total projected object bounds. Follow mandatory contacts precisely; optional anchors are suggestions, not quotas or exclusive zones. A bridge is a designed span: deck and open ends must join both actual landings, with supports appropriate to the span. Never extend a bridge beyond marked terminals. A door threshold must directly join its actual approach; do not obstruct the opening. Any additional style reference is style only, never an atlas to paste.

## Twelve isolated GROUND prompts (copy only the art text)
### D70_TEST_FOREST

```text
Classic handcrafted detailed 2D JRPG pixel-art environment matching the attached Forest Symphony style reference: three-quarter overhead orthographic view, coherent actor-relative scale and pixel density, crisp clustered pixel textures, consistent lighting and material-specific palette. No perspective vanishing point or UI.

Ancient dense elven woodland.

Canvas 1448 × 1086 pixels.

Winding trail with narrow irregular terraces, two ramps, a lower passage behind a high ledge, branching routes and a clearing. Preserve the complex topology.

Honor branches, loops, dead ends, entrances and any intended barriers or crossings. Keep terrain-only corridors recognizable.

Moss, soil, natural trails and low woodland plants.

Paint only the continuous terrain architecture and walkable surface: land, water, paths, natural cliffs, integrated cave openings, terrain steps and ramps, floor materials, rugs, flat markings and low walkable ground detail where appropriate. Preserve the requested geography, entrances, elevation and story-specific topology, including narrow or complicated terrain. Do not simplify terrain for later objects. No independent raised objects, freestanding furniture, tree trunks, buildings, constructed interior walls, characters or baked-in object shadows. One complete opaque PNG, no text, labels, panels or guide marks.
```

Planned PAR brief (not for Ground): Dense natural groups of varied broadleaf trees, small trees on narrow ledges, mature trees on stable broad areas, raised stumps where appropriate.

### D70_TEST_SNOW

```text
Classic handcrafted detailed 2D JRPG pixel-art environment matching the attached Forest Symphony style reference: three-quarter overhead orthographic view, coherent actor-relative scale and pixel density, crisp clustered pixel textures, consistent lighting and material-specific palette. No perspective vanishing point or UI.

Quiet frozen mountain ravine.

Canvas 1448 × 1086 pixels.

Two winding snow trails across uneven ridges, a frozen pool, steep cliffs, a narrow pass and a dead-end overlook.

Honor branches, loops, dead ends, entrances and any intended barriers or crossings. Keep terrain-only corridors recognizable.

Snow, ice, frozen soil and cold rock textures.

Paint only the continuous terrain architecture and walkable surface: land, water, paths, natural cliffs, integrated cave openings, terrain steps and ramps, floor materials, rugs, flat markings and low walkable ground detail where appropriate. Preserve the requested geography, entrances, elevation and story-specific topology, including narrow or complicated terrain. Do not simplify terrain for later objects. No independent raised objects, freestanding furniture, tree trunks, buildings, constructed interior walls, characters or baked-in object shadows. One complete opaque PNG, no text, labels, panels or guide marks.
```

Planned PAR brief (not for Ground): Snowy conifers, rooted ice columns and a small trail sign, leaving passage clear.

### D70_TEST_DESERT

```text
Classic handcrafted detailed 2D JRPG pixel-art environment matching the attached Forest Symphony style reference: three-quarter overhead orthographic view, coherent actor-relative scale and pixel density, crisp clustered pixel textures, consistent lighting and material-specific palette. No perspective vanishing point or UI.

Wind-carved ochre canyon.

Canvas 1448 × 1086 pixels.

Dry braided stream, steep sandstone ridges, a narrow winding ledge and two different-height plateaus.

Use the specified landforms, rock strata, water boundaries and elevation transitions; let the geography remain irregular.

Sand, dry channels, sandstone, gravel and oasis water if requested.

Paint only the continuous terrain architecture and walkable surface: land, water, paths, natural cliffs, integrated cave openings, terrain steps and ramps, floor materials, rugs, flat markings and low walkable ground detail where appropriate. Preserve the requested geography, entrances, elevation and story-specific topology, including narrow or complicated terrain. Do not simplify terrain for later objects. No independent raised objects, freestanding furniture, tree trunks, buildings, constructed interior walls, characters or baked-in object shadows. One complete opaque PNG, no text, labels, panels or guide marks.
```

Planned PAR brief (not for Ground): Irregular standing rock pillars and sparse palms in suitable moist pockets.

### D70_TEST_LAVA

```text
Classic handcrafted detailed 2D JRPG pixel-art environment matching the attached Forest Symphony style reference: three-quarter overhead orthographic view, coherent actor-relative scale and pixel density, crisp clustered pixel textures, consistent lighting and material-specific palette. No perspective vanishing point or UI.

Ancient basalt lava gorge.

Canvas 1448 × 1086 pixels.

Diagonal lava channel cutting the route into two distinct landings, jagged basalt terraces and a narrow side trail.

Use the specified landforms, rock strata, water boundaries and elevation transitions; let the geography remain irregular.

Basalt, ash, lava channels and rock ledges.

Paint only the continuous terrain architecture and walkable surface: land, water, paths, natural cliffs, integrated cave openings, terrain steps and ramps, floor materials, rugs, flat markings and low walkable ground detail where appropriate. Preserve the requested geography, entrances, elevation and story-specific topology, including narrow or complicated terrain. Do not simplify terrain for later objects. No independent raised objects, freestanding furniture, tree trunks, buildings, constructed interior walls, characters or baked-in object shadows. One complete opaque PNG, no text, labels, panels or guide marks.
```

Planned PAR brief (not for Ground): One raised stone bridge with precisely matched open ends, standing basalt columns and sparse scorched trunks.

### D70_TEST_VILLAGE

```text
Classic handcrafted detailed 2D JRPG pixel-art environment matching the attached Forest Symphony style reference: three-quarter overhead orthographic view, coherent actor-relative scale and pixel density, crisp clustered pixel textures, consistent lighting and material-specific palette. No perspective vanishing point or UI.

A hillside woodland village.

Canvas 1448 × 1086 pixels.

Winding hillside streets on three irregular terraces, stepped connections, a small plaza, dead-end yards and varied approaches. No regularized plots.

Use the requested streets, plazas, courtyards, terraces and door approaches as terrain surfaces, without buildings or stalls.

Moss, soil, natural trails and low woodland plants.

Paint only the continuous terrain architecture and walkable surface: land, water, paths, natural cliffs, integrated cave openings, terrain steps and ramps, floor materials, rugs, flat markings and low walkable ground detail where appropriate. Preserve the requested geography, entrances, elevation and story-specific topology, including narrow or complicated terrain. Do not simplify terrain for later objects. No independent raised objects, freestanding furniture, tree trunks, buildings, constructed interior walls, characters or baked-in object shadows. One complete opaque PNG, no text, labels, panels or guide marks.
```

Planned PAR brief (not for Ground): Timber-stone homes with doors aligned to actual approaches, a market canopy, fences, trees and raised lanterns.

### D70_TEST_OASIS

```text
Classic handcrafted detailed 2D JRPG pixel-art environment matching the attached Forest Symphony style reference: three-quarter overhead orthographic view, coherent actor-relative scale and pixel density, crisp clustered pixel textures, consistent lighting and material-specific palette. No perspective vanishing point or UI.

A warm desert oasis settlement.

Canvas 1448 × 1086 pixels.

Irregular oasis shore, courtyard network, two narrow alleys, raised sandstone terrace and a southern entrance.

Use the requested streets, plazas, courtyards, terraces and door approaches as terrain surfaces, without buildings or stalls.

Sand, dry channels, sandstone, gravel and oasis water if requested.

Paint only the continuous terrain architecture and walkable surface: land, water, paths, natural cliffs, integrated cave openings, terrain steps and ramps, floor materials, rugs, flat markings and low walkable ground detail where appropriate. Preserve the requested geography, entrances, elevation and story-specific topology, including narrow or complicated terrain. Do not simplify terrain for later objects. No independent raised objects, freestanding furniture, tree trunks, buildings, constructed interior walls, characters or baked-in object shadows. One complete opaque PNG, no text, labels, panels or guide marks.
```

Planned PAR brief (not for Ground): Sandstone homes, market awnings, palms, raised well structure and door thresholds facing the actual lanes.

### D70_TEST_INN

```text
Classic handcrafted detailed 2D JRPG pixel-art environment matching the attached Forest Symphony style reference: three-quarter overhead orthographic view, coherent actor-relative scale and pixel density, crisp clustered pixel textures, consistent lighting and material-specific palette. No perspective vanishing point or UI.

A welcoming timber inn.

Canvas 1280 × 928 pixels.

Irregular L-shaped roofless floor plan, plank floor, stone hearth pad, flat rugs, a narrow service corridor, distinct rooms and south entry threshold.

Draw a roofless cutaway floor plan with room boundaries expressed by floor edges/materials, thresholds, rugs and circulation; no constructed upright wall or furniture. Preserve room shape and floor-level changes.

Floorboards, stone, tiles, rugs and thresholds appropriate to the scene.

Paint only the continuous terrain architecture and walkable surface: land, water, paths, natural cliffs, integrated cave openings, terrain steps and ramps, floor materials, rugs, flat markings and low walkable ground detail where appropriate. Preserve the requested geography, entrances, elevation and story-specific topology, including narrow or complicated terrain. Do not simplify terrain for later objects. No independent raised objects, freestanding furniture, tree trunks, buildings, constructed interior walls, characters or baked-in object shadows. One complete opaque PNG, no text, labels, panels or guide marks.
```

Planned PAR brief (not for Ground): Complete constructed walls and partition doors, hearth on the stone pad, counter, tables, beds and shelves; clear all doorways and circulation.

### D70_TEST_TEMPLE

```text
Classic handcrafted detailed 2D JRPG pixel-art environment matching the attached Forest Symphony style reference: three-quarter overhead orthographic view, coherent actor-relative scale and pixel density, crisp clustered pixel textures, consistent lighting and material-specific palette. No perspective vanishing point or UI.

An ancient stone sanctuary.

Canvas 1280 × 928 pixels.

Asymmetric cutaway stone floor plan with raised sanctuary reached by stairs, two side rooms, tiled aisles and entrance thresholds.

Draw a roofless cutaway floor plan with room boundaries expressed by floor edges/materials, thresholds, rugs and circulation; no constructed upright wall or furniture. Preserve room shape and floor-level changes.

Floorboards, stone, tiles, rugs and thresholds appropriate to the scene.

Paint only the continuous terrain architecture and walkable surface: land, water, paths, natural cliffs, integrated cave openings, terrain steps and ramps, floor materials, rugs, flat markings and low walkable ground detail where appropriate. Preserve the requested geography, entrances, elevation and story-specific topology, including narrow or complicated terrain. Do not simplify terrain for later objects. No independent raised objects, freestanding furniture, tree trunks, buildings, constructed interior walls, characters or baked-in object shadows. One complete opaque PNG, no text, labels, panels or guide marks.
```

Planned PAR brief (not for Ground): Complete walls, door frames, altar, standing pillars, benches and raised fixtures aligned to actual floor.

### D70_TEST_CAVE

```text
Classic handcrafted detailed 2D JRPG pixel-art environment matching the attached Forest Symphony style reference: three-quarter overhead orthographic view, coherent actor-relative scale and pixel density, crisp clustered pixel textures, consistent lighting and material-specific palette. No perspective vanishing point or UI.

A crystalline subterranean passage.

Canvas 1448 × 1086 pixels.

Natural cavern openings, an underground pool, irregular ledges and branching rock-floor corridors.

Retain cavern floors, rock-face terrain, natural openings, pools, ledges and slopes as integral terrain; do not add freestanding columns or props.

Cavern rock, mineral floor, pools and natural ledges.

Paint only the continuous terrain architecture and walkable surface: land, water, paths, natural cliffs, integrated cave openings, terrain steps and ramps, floor materials, rugs, flat markings and low walkable ground detail where appropriate. Preserve the requested geography, entrances, elevation and story-specific topology, including narrow or complicated terrain. Do not simplify terrain for later objects. No independent raised objects, freestanding furniture, tree trunks, buildings, constructed interior walls, characters or baked-in object shadows. One complete opaque PNG, no text, labels, panels or guide marks.
```

Planned PAR brief (not for Ground): Freestanding crystals, stalagmites and a raised crossing if supported by actual banks.

### D70_TEST_WETLAND

```text
Classic handcrafted detailed 2D JRPG pixel-art environment matching the attached Forest Symphony style reference: three-quarter overhead orthographic view, coherent actor-relative scale and pixel density, crisp clustered pixel textures, consistent lighting and material-specific palette. No perspective vanishing point or UI.

A misty marsh maze.

Canvas 1448 × 1086 pixels.

Braided water channels, uneven muddy islands, winding approaches and two disconnected banks for a required crossing.

Honor branches, loops, dead ends, entrances and any intended barriers or crossings. Keep terrain-only corridors recognizable.

Mud, shallow water, reeds at ground level and winding channels.

Paint only the continuous terrain architecture and walkable surface: land, water, paths, natural cliffs, integrated cave openings, terrain steps and ramps, floor materials, rugs, flat markings and low walkable ground detail where appropriate. Preserve the requested geography, entrances, elevation and story-specific topology, including narrow or complicated terrain. Do not simplify terrain for later objects. No independent raised objects, freestanding furniture, tree trunks, buildings, constructed interior walls, characters or baked-in object shadows. One complete opaque PNG, no text, labels, panels or guide marks.
```

Planned PAR brief (not for Ground): Raised wetland trees, supported wooden boardwalk crossing and sparse tall reeds that do not block routes.

### D70_TEST_COAST

```text
Classic handcrafted detailed 2D JRPG pixel-art environment matching the attached Forest Symphony style reference: three-quarter overhead orthographic view, coherent actor-relative scale and pixel density, crisp clustered pixel textures, consistent lighting and material-specific palette. No perspective vanishing point or UI.

A rugged coastal headland.

Canvas 1448 × 1086 pixels.

Rocky shoreline, cliff-top route, beach path and natural sea cave opening.

Use the specified landforms, rock strata, water boundaries and elevation transitions; let the geography remain irregular.

Sand, cliffs, rocky shore, surf and paths.

Paint only the continuous terrain architecture and walkable surface: land, water, paths, natural cliffs, integrated cave openings, terrain steps and ramps, floor materials, rugs, flat markings and low walkable ground detail where appropriate. Preserve the requested geography, entrances, elevation and story-specific topology, including narrow or complicated terrain. Do not simplify terrain for later objects. No independent raised objects, freestanding furniture, tree trunks, buildings, constructed interior walls, characters or baked-in object shadows. One complete opaque PNG, no text, labels, panels or guide marks.
```

Planned PAR brief (not for Ground): A dock connected to an actual shore landing, coastal shrubs tall enough to occlude, and raised rocks.

### D70_TEST_CITY

```text
Classic handcrafted detailed 2D JRPG pixel-art environment matching the attached Forest Symphony style reference: three-quarter overhead orthographic view, coherent actor-relative scale and pixel density, crisp clustered pixel textures, consistent lighting and material-specific palette. No perspective vanishing point or UI.

A lively medieval hill town.

Canvas 1448 × 1086 pixels.

Asymmetric paved streets and stairs, narrow alley, upper plaza and two entrances.

Use the requested streets, plazas, courtyards, terraces and door approaches as terrain surfaces, without buildings or stalls.

Paving, courtyards, alleys, stairs and material boundaries.

Paint only the continuous terrain architecture and walkable surface: land, water, paths, natural cliffs, integrated cave openings, terrain steps and ramps, floor materials, rugs, flat markings and low walkable ground detail where appropriate. Preserve the requested geography, entrances, elevation and story-specific topology, including narrow or complicated terrain. Do not simplify terrain for later objects. No independent raised objects, freestanding furniture, tree trunks, buildings, constructed interior walls, characters or baked-in object shadows. One complete opaque PNG, no text, labels, panels or guide marks.
```

Planned PAR brief (not for Ground): Complete shops and houses with aligned doorways, street lanterns, market stalls and fences.

## Test evidence
- PASS D70_TEST_FOREST ground excludes object brief
- PASS D70_TEST_FOREST par pinned separate transparent
- PASS D70_TEST_FOREST references ordered
- PASS D70_TEST_SNOW ground excludes object brief
- PASS D70_TEST_SNOW par pinned separate transparent
- PASS D70_TEST_SNOW references ordered
- PASS D70_TEST_DESERT ground excludes object brief
- PASS D70_TEST_DESERT par pinned separate transparent
- PASS D70_TEST_DESERT references ordered
- PASS D70_TEST_LAVA ground excludes object brief
- PASS D70_TEST_LAVA par pinned separate transparent
- PASS D70_TEST_LAVA references ordered
- PASS D70_TEST_VILLAGE ground excludes object brief
- PASS D70_TEST_VILLAGE par pinned separate transparent
- PASS D70_TEST_VILLAGE references ordered
- PASS D70_TEST_OASIS ground excludes object brief
- PASS D70_TEST_OASIS par pinned separate transparent
- PASS D70_TEST_OASIS references ordered
- PASS D70_TEST_INN ground excludes object brief
- PASS D70_TEST_INN par pinned separate transparent
- PASS D70_TEST_INN references ordered
- PASS D70_TEST_TEMPLE ground excludes object brief
- PASS D70_TEST_TEMPLE par pinned separate transparent
- PASS D70_TEST_TEMPLE references ordered
- PASS D70_TEST_CAVE ground excludes object brief
- PASS D70_TEST_CAVE par pinned separate transparent
- PASS D70_TEST_CAVE references ordered
- PASS D70_TEST_WETLAND ground excludes object brief
- PASS D70_TEST_WETLAND par pinned separate transparent
- PASS D70_TEST_WETLAND references ordered
- PASS D70_TEST_COAST ground excludes object brief
- PASS D70_TEST_COAST par pinned separate transparent
- PASS D70_TEST_COAST references ordered
- PASS D70_TEST_CITY ground excludes object brief
- PASS D70_TEST_CITY par pinned separate transparent
- PASS D70_TEST_CITY references ordered
- PASS missing actual Ground
- PASS wrong Ground scene
- PASS primary HOLD
- PASS BOT missing
- PASS nonopaque Ground
- PASS invalid hash
- PASS wrong guide size
- PASS stale guide hash
- PASS bad origin
- PASS invalid scene type
- PASS ground simplification instruction
- PASS infographic contamination
- PASS bad stage
- PASS actual native size replaces requested size
- PASS no guide optional

Tests use synthetic pins, not live art. Actual generation, visual review, support and traversal remain untested. Each scene should be tested with two independent maps before stability is asserted. Do not repeat a held map just to meet count.
