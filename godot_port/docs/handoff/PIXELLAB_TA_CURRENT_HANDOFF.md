# 2026-11-27｜OWNER STOP：停止新角色生成，回用原版素材

> **2026-12-05 本地AI任務分工（使用者核准）**：[共用調度指引](https://github.com/showpei1203/chatgpt-pc-bridge/blob/main/control_tower/LOCAL_AI_ROUTING_20261205.md)。保持使用者STOP：僅重用原版角色；可在核准範圍進行中繼資料檢查，禁止新生圖、付費或重派。 新模型/通用批次尚未驗證；不變更既有權限、STOP/HOLD、審查與發布要求。


使用者明確指示「角色生成的任務停止吧，我用我原本的素材，我放棄要你生成了。」立即停止 T-A 與任何衍生 Flow/PixelLab 角色新圖、動作生成及其付費或測試任務。既有成果與歷史紀錄保留，不刪除、不覆寫。Godot 移植直接沿用原 FS 角色素材及地圖/戰鬥共用 Sprite、原始動作與紙娃娃規格；不得把新角色生成設為移植前置條件。此停止令覆蓋以下所有歷史 NEXT；除非使用者日後明確重啟，不再調度 T-A 生成。

---

# PIXELLAB T-A｜CURRENT HANDOFF

## 2026-11-26 20:01｜人物戰鬥動作範本＝角色 Sprite 原始權威（最新使用者指示）
每位角色新生成前必須實際讀取 Drive「人物戰鬥動作範本」，確認資料庫 ID 和原始素材檔名的對應，下載原始走路及戰鬥圖、視覺檢查眼睛、髮型、服裝、比例、原生格尺寸，記錄 SHA。先重用原始合格動作，缺少的才生成。米亞 ACTOR02 原始素材為使用者確認的 $Actor5 系列，實際十張已核實，96×128 3×4 32px 格，綠短髮、藍眼、尖耳、藍灰衣，紅色 ex 另列；不可用棕髮花飾新版，全部 owner ART FAIL。舊 64px A62 是不同既有契約，不可強制將米亞原圖拉伸。保留地圖戰鬥共用規格。來源和十張 SHA 見 [Flow source lock](https://github.com/showpei1203/forest-symphony-rmvx/blob/67fee641c62e0b4e9f98d29f9c18a0f9dbff1642/tools/agent_orchestration/flow_motion_factory/ACTOR02_MIA_ORIGINAL_SOURCE_LOCK_20261126.json)。原版動作行與方向映射、其他角色檔名尚待原始來源查驗；不猜測、不盲生。無新生成、無程式或 PC 修改。


## 2026-11-26 09:25｜最新使用者更正：地圖／戰鬥共用 Sprite 不變
[現行相容性硬規則](https://github.com/showpei1203/forest-symphony-rmvx/blob/feat/fs-pixellab-tb-monster-20261121/godot_port/docs/research/FS_SHARED_MAP_BATTLE_SPRITE_COMPATIBILITY_20261126.md)：禁止自行提高全局素材解析度、像素密度、角色尺寸或切換成新版高細節畫風；撤銷 128px 級優先提案。高解析母圖只能是暫時姿勢參考，若無法回到原角色/地圖美術基準則淘汰。保留已核准 A62 原圖、V3 64px 戰鬥素材契約（不是所有地圖圖格尺寸）、既有地圖及戰鬥共用 Sprite，原有足點/遮擋/站位與紙娃娃分層不變。ACTOR01 先修不合格圖；ACTOR02 米亞用原角色風格和尺度建立母圖，不要求整套資產重製。新增動作可使用既有可變幀契約，不分裂成兩組角色素材。先原地圖+戰鬥實際尺度美術驗收再整合。全局規格變更必須事先得到使用者明確核准。這次只更新規範，無新圖、付費、引擎或 PC 改動。先前高解析新母圖均概念候選，不能當核准素材。


## R27 LATEST | 2026-11-25 | Pixel facial expression Skills studied + R26 PROVEN workflow archived + future head-motion model DRYRUN PASS

**Owner latest instruction**: research pixel-expression-related SKILL.md and absorb usable principles, include **head motion** in FUTURE source-generated pose model, preserve genuine R26 successful generation and owner-art-preview workflow in GitHub + PRIVATE Drive. **NO NEW ART GENERATION / NO NEW PAID PROVIDER / NO PIXEL EDIT / NO NEW GODOT QA** this turn.

**R26 actual success immutable**: PC Bridge #133 SHA/balance validated, #134 no-cost selftest, #135 real PixelLab `estimate-skeleton` **18 joints/0.1 generations**, #136 real `animate-with-skeleton-v3` **four genuinely NEW 64px F03/F05/F07/F09 frames / 3.0 generations**, F00 exact approved source SHA `70a8e6...`, 5 distinct frames, raw source and 63,216B ZIP SHA `43e3006...` privately archived. Total historical charged **3.1 generations**; NEVER retry #135/#136; journal prior to paid POST, no duplicate credits. [Owner R26 source Drive](https://drive.google.com/drive/folders/10r8kphLlS0ludVAN0uPzMPdVpGd8eRYL), [true art preview](https://drive.google.com/file/d/1YLgLubUxuqFE02ZEQ60a6kozJkOaixBN/view), [true GIF](https://drive.google.com/file/d/1_vfLFuPD24_u2-mpnlKZFo0WL6aihkr5/view). R26 ART still **HOLD** (F03 over-extended hand, F07 hit/grip, F09 sword foot area), new native Godot/FsBattle not run.

**R27 genuine source finding**: inspected PRIVATELY stored R26 job receipt; all four target skeleton poses keep **NOSE / LEFT+RIGHT EYE / LEFT+RIGHT EAR frozen at original F00 coordinates**, while NECK alone shifts ~(-0.88,-0.48,+1.52,+0.80) source pixels horizontally. Hence no deliberate head/face landmarks were authored. It does NOT prove rendered pixel face is static. **New future model candidate only**: F03 face group (-1,+1), F05 (0,-1), F07 (+1,0), F09 (0,+1) source px relative to existing targets, NECK half shift, 12 other joints unchanged; visual expression tags focus/effort/impact/recovery are NOT PixelLab API params. Original F00 and R26 PNGs untouched. Offline script tested exact 18 labels, wrong SHA reject, missing joint reject, face-group integrity and private receipt four poses; PASS; **new provider calls 0 / new art 0**.

**External Skills actually READ and synthesized (not installed)**: ForestSenYT/concept-to-pixel-assets (1× head block / blink expression transition / hair motion), willibrandon/pixel-plugin (Aseprite linked cels, animation tags; Aseprite MCP unverified), ervareza/agent-skill-pixel-art (palette/alpha/frame QA and readable arcs), scenario-labs sprite animation (frame order/atlas QA; Scenario MCP not connected), tachikomared game-character-sprites (fixed 64px QA; tool unavailable). PixelLab official skeleton editor advises fixed head for identity when little motion, **not a confirmed REST v3 `fixed_head` field**. Do not silently install third-party skills, force their palette, or adopt their canvas size.

**Formal artifacts**: [PRIVATE R27 9-file Drive folder](https://drive.google.com/drive/folders/1CdDyGICFXeni7w2qVbMyi0ClG6blBXDD); [R27 complete 8-member ZIP](https://drive.google.com/file/d/1xlljQwlZ8BbL4jfNpzRSoIZwL8cy8ACb/view) 15,152B SHA256 `1ea803115e5f4a761b533383a7dee892e732799972528548d14fdc5297bd3323`; GitHub [R27 authority](../authority/FS_TA_R27_PIXEL_EXPRESSION_SKILLS_AND_R26_SUCCESS_PLAYBOOK_20261125.md), [Skill](../research/skills/fs-ta-pixel-expression/SKILL.md), [head-motion model JSON](TA_R27_HEAD_MOTION_MODEL_CANDIDATE_20261125.json), [dryrun script](../../tools/ta_r27_head_motion_dryrun.py) and Failure Log. GitHub+Drive saved, common Skill repo mirrors for future use; auto-load status not guaranteed.

**NEXT**: first owner visual review of true R26 art, then when owner explicitly endorses a paid revision, fix F03/F07/F09 actual sword motion with future head pose included. Local expression pixels are a separate stage ONLY if necessary. Provide 1×, 4×, head crops, GIF and actual provider costs. Do not generate 12F or claim art pass prematurely; Godot 4.7.2 remains final engine.

---

## R26 ACTUAL NEW PIXELLAB ART | 2026-11-25 | First real Skeleton v3 FOUR new A62 64px poses, 5×64 keypose sprite strip | FORMAT PASS, USER ART HOLD

**True PixelLab provider work completed:** [Private PC Bridge #135](https://github.com/showpei1203/chatgpt-pc-bridge/issues/135) one source-locked /v2/estimate-skeleton 18 real joints, billed **0.1 generations**, followed by [#136](https://github.com/showpei1203/chatgpt-pc-bridge/issues/136) one source-locked `/v2/animate-with-skeleton-v3` animation job, billed **3.0 generations**, returned **four novel 64×64 transparent full-body character poses** F03/F05/F07/F09. F00 is exact approved A62 64×64 SHA `70a8e6...` unchanged; five distinct RGBA poses. Total **3.1 measured generations**, no duplicate call. All provider raw PNG/GIF, exact usage, 18-key start/4-key targets, journal and 63,216-byte CRC PASS real private source ZIP preserved [PRIVATE DRIVE](https://drive.google.com/drive/folders/10r8kphLlS0ludVAN0uPzMPdVpGd8eRYL). Actual archive [63KB ZIP](https://drive.google.com/file/d/12RpDnEbKBxv-3c3ULW7b6X6r4D7XAjOt/view) SHA 43e300... CRC PASS.

**REAL preview now ready for owner:** [five new PixelLab pose contact](https://drive.google.com/file/d/1YLgLubUxuqFE02ZEQ60a6kozJkOaixBN/view), [1× original sprite sheet](https://drive.google.com/file/d/16gqSecMji0HIiqffZlsamyCCp9E_WNMu/view), [4× nearest](https://drive.google.com/file/d/1YEwtXeb97dDZobuBIHOmfbV0plkhn1JI/view), [true new sprite GIF](https://drive.google.com/file/d/1_vfLFuPD24_u2-mpnlKZFo0WL6aihkr5/view). Independent real `ta_r26_preview_gate.py ingest` on provider 5 real frames PASS: 64×64 transparent, 5 unique, F00 RGBA exact, alpha not clipped. **Actual sword technical composite** retained separately (A52 original 7×21 sword SHA c706... on R24 path, 128px canvas, offline, NOT GODOT): [contact](https://drive.google.com/file/d/1jXbfhbaOxt2Cl9fNiJjyGcI_ZliT3nmq/view) / [GIF](https://drive.google.com/file/d/1EYh6V4UuZV6eK6Lg8KqgBorgldsGC6ph/view).

**Own visual QC ART HOLD:** F03 far-left extended arm, F07 gesture still reads ambiguous sword strike, F09 sword tip extends below boot level. Do NOT call this final Sword Slash. No new PixelLab fix job until owner reviews actual visuals. This is genuine PixelLab new art, not R25 source chop; but source-native hidden LPC outfit modules remain unverified, and sword hilt alignment not approved. New native Godot 4.7.2 QA NOT_RUN, formal FS ACT/ATB/HP NOT_RUN because art gate awaits owner. Main/T-B/T-C and A52/A62 original sources unchanged; Codex/Remote 0.

[Formal R26 PixelLab proof and art audit](../authority/FS_TA_R26_TRUE_PIXELLAB_SKELETON_V3_FIVE_KEYPOSE_OWNER_ART_HOLD_20261125.md). Older R26 offline skeleton diagram ZIP is TECHNICAL GUIDE only, never claim it is the actual provider art. Future QA only after owner ART Gate.

---

## R26 LATEST 2026-11-25 | REAL PixelLab connection recovered, 18-joint source estimated; four-frame original-generation pending

**Real production change:** Latest owner direction is a five-key native A62 (F00 source + four genuinely new F03/F05/F07/F09) big *armed sword slash* preview FIRST, not further old source clipping. A62 immutable F00 SHA `70a8e6...`, 64x64 southeast 3/4. Proper native 1x / nearest 4x / animated GIF/user art gate before 12 frames or formal FS Battle.

**Owner PC remote tested** via PRIVATE GitHub self-hosted PC Bridge, without Codex or Desktop Remote. Orca installed and 9 Skills physical but API `runtime_unavailable`: read-only [#129](https://github.com/showpei1203/chatgpt-pc-bridge/issues/129), [#130](https://github.com/showpei1203/chatgpt-pc-bridge/issues/130), [#131](https://github.com/showpei1203/chatgpt-pc-bridge/issues/131). The alternative working path is PixelLab REST with fixed job via owner Windows Runner. [Read-only #133](https://github.com/showpei1203/chatgpt-pc-bridge/issues/133) **SourceLocated=True; SourceApprovedSHA=True; TokenPresent=True; ProviderBalanceGET=HTTP200**. First #132 task originally failed because git command not in Runner PATH, fixed in private bridge. Actual restricted [provider offline selftest #134](https://github.com/showpei1203/chatgpt-pc-bridge/issues/134) SUCCESS. Actual first PAID PixelLab `/v2/estimate-skeleton` [#135](https://github.com/showpei1203/chatgpt-pc-bridge/issues/135) SUCCESS, exact original A62 **18 joints returned**, retained private job journal. Restricted SINGLE true four-frame `/v2/animate-with-skeleton-v3` [#136](https://github.com/showpei1203/chatgpt-pc-bridge/issues/136) was submitted at latest check; **do not mark completed or art available until actual provider artifact is fetched from PRIVATE Drive**. No repeat POST if pending/unknown; no secrets or source pixels in Issue. The new tasks in private [bridge commit e85edcc](https://github.com/showpei1203/chatgpt-pc-bridge/commit/e85edcc34881f7ed635d3352276b173ff6e35fa6) have SHA-pinned scripts and fixed model/source/cost guard.

**R26 zero-cost sprite preview/fail-closed tool**: `godot_port/tools/ta_r26_preview_gate.py` checks five source-locked 64x64 frames, exact F00, nonduplicate RGBA, transparent bboxes, produces real 1x/4x/GIF/contact after genuine new provider images arrive. Offline negative tests: duplicate F00 all five rejected; F00 tamper rejected. The *currently uploaded* <https://drive.google.com/drive/folders/10r8kphLlS0ludVAN0uPzMPdVpGd8eRYL> skeleton reference/contact is TECHNICAL GUIDE ONLY, not the new paid animated art; [12-member preview QA ZIP](https://drive.google.com/file/d/1n0UlNIRuvzeCx5cElABgPlTGDXB_RmNH/view) 47,625B CRC PASS. Actual four-frame new PixelLab provider request is a different private output pending. Assistant native image generation attempt FAILED; no hidden retry.

**QA separate:** ORIGINAL_SOURCE PASS, PIXELLAB_ESTIMATION 18JOINT PASS, BUILDER OFFLINE_NEGATIVES PASS, NEW_PIXELLAB_ANIMATION PENDING, GODOT_NATIVE_NEW_ART NOT_RUN, ACTUAL_OWNER_ART_REVIEW PENDING_NOT_AVAILABLE, full original FSBattle NOT_RUN. Past R19–R25 attack ART remains OWNER_REJECTED; A52, A62 original bytes and T-B/T-C/main unchanged. Next full unit after provider output: inspect original 1x generated images and QA, provide owner concrete new animation art preview. No new 12F production without owner ART pass.

---

## 2026-11-24 LATEST OWNER ART REJECTION + OFFICIAL PIXELLAB V3 TECH CORRECTION

**IMPORTANT:** Owner explicitly REJECTED R19–R25 attack VISUAL ART on 2026-11-24. Prior `ART HOLD` means `ART_REJECTED_FOR_PRODUCTION`, not partial approval. R25 has **ZERO newly generated art pixels and ZERO new PixelLab invocations**: it only repartitioned old A52 flattened visible RGB, including F04 hand 1 pixel, and moved the source fragments with Godot Bone2D. The 195 Godot assertions are honest ENGINE PASS, **not an ART PASS**. Never continue source chopping or geometric sprite-belly replacement as T-A art generation.

**Verified actual modern PixelLab workflow:** PixelLab API v2 `estimate-skeleton` → `animate-with-skeleton-v3` (3–15 genuinely generated frames from ONE approved A62 character image and separate skeleton per frame); selectively `inpaint-v3` or `edit-animation-v2` to repair shoulder, gripping hand and wardrobe consistency. Make FIRST just five *real* full-body key poses, preserve native 64×64 45° source and 1× quality; owner ART Gate before 12-frame or Godot battle promotion. Keep independent A52 Sword/Weapon and FX under existing R24 code. **Do not misclassify PixelLab's per-frame pose generator as genuine modular LPC hidden costume source.**

**Provider access 2026-11-24:** no PixelLab connected tool available DIRECTLY in this conversation. Historic Orca PixelLab setup not newly verified. No paid API call, no authority to spend, no new art generated in this protocol update. Do not use arbitrary Windows/GUI/Codex. All assets remain privately in Drive. Full official-source [authority](../authority/FS_TA_PIXEL_LAB_V3_OFFICIAL_REBUILD_PROTOCOL_20261124.md). Parallel Aether Pulsar pilot remains separate; no art acceptance.

---

> **Parallel Aether Pulsar V2 provider pilot (2026-11-24):** [adapter + test handoff](../../../tools/animation/aether_pulsar_v2/HANDOFF.md). 17/17 isolated JS helper tests PASS and exact GitHub readback; authentication BLOCKED, Orca binding/provider animation/Godot NOT_RUN, ART HOLD. This is not a numbered R25 successor, no original source or skeleton change, no paid calls. Use live R25 or any newer numbered authority for battle work.


## R25 LATEST | 2026-11-24 | ORIGINAL A62/A52 TORSO+ARMS ACTUALLY BOUND TO R24 Bone2D, real Godot 195 PASS, ART HOLD

Previous R24 sword swung on eight real Bone2D while original A62 full-body stayed STATIC. **Now actual source sprites move:** R25 subclasses R24, attaches 9 separate source-only 64px Sprite2D visible-owner parts to chest, pelvis, far/near upper shoulder, elbow and wrist; real original A52 F00..F11 source head/torso/belt/legs atlases change through the animation and original F04/F05 donor near arm is split into 3 source-exact chips. F00/F11 original approved A62 full-body restored with **0 native RGBA diff**. Sword remains true original independent A52 art on R24 wrist. No RGB belly redraw or new source pixels.

**M1** Original seven-owner F00 RGBA parity PASS, 576 opaque original pixels; original identity SHA 70a8e6..., original A52 atlas SHA a10ea14.... **M2** Godot 4.7.2 isolated Linux Xvfb Mesa true GPU 195/195 PASS, 24 native 12-key screenshots + 8 sword-hidden source-body screenshots; original belly source layer at F07 hidden => 85 changed GPU pixels, restore =>0. With sword hidden, actual character F03→F07 differs by 643px overhead/610px diagonal. Actual R24 Bone2D, 2 big slash AnimationPlayers, F7 .630s single hit and .070s requested hitstop preserved. **M3** fixed original manual pose skin visibility bug, packaged missing near-arm atlas, fresh class cache import prerequisite. One 54ms physical hitstop sample failed, unchanged retry measured 70ms PASS; cannot guarantee deterministic measured hitstop on target Windows. **M4** overhead donor F04 / diagonal F05 both actual native run PASS. Never claim **ART PASS**: original LPC hidden garment underpaint MISSING, donor F04 hand only 1 source pixel, not complete poseable native LPC clothing, and actual main FSBattle ACT/ATB/HP NOT_RUN.

[Private 14-file R25 Drive folder](https://drive.google.com/drive/folders/1CQSo09VKNLHB5_r5n0P_wqfQ-omWmeBs) | [80-member reproducible 199,994-byte original-pixel/private Godot ZIP](https://drive.google.com/file/d/1IW6VrXnxAdvi49E0O4KlvbTOc8dGgbfj/view) SHA 210c13f.../CRC PASS | [Real 1× native view](https://drive.google.com/file/d/1Ps1wAGhs2WBEx4MBN3k5DqK5jGfHPb0x/view) | [Overhead GIF](https://drive.google.com/file/d/1YjOopAspYdIe8ntaaoj4P2rM8GdMFNyk/view) | [Diagonal GIF](https://drive.google.com/file/d/1M1yJAQ9JyWVpSwwjnj-HIu82JqmZx7C3/view). [R25 authority](../authority/FS_TA_R25_ORIGINAL_SOURCE_BONE_BOUND_SLASH_ART_HOLD_20261124.md). NEXT: genuine missing sleeve/hand underpaint 1× art and correct grip, use R25 bones, then formal FSBattle. Original A52/A62/T-B/T-C/main and owner PC unchanged; PixelLab new job NOT_RUN, Codex/Remote 0.

---

## R24 LATEST | 2026-11-24 | REAL Skeleton2D/Bone2D-driven LARGE SWORD SLASH | Native Godot 4.7.2 PASS, ART HOLD

Owner latest feedback changes this new experimental ATTACK from previous unarmed to LARGE ARMED SLASH; old historical R16-R23 unarmed tests remain preserved and are NOT converted into production automatically. R23 only partitioned visible pixels, not a poseable source paper doll. Actual new R24 independent rig has Skeleton2D + 8 Bone2D (pelvis, chest, near shoulder/elbow/wrist, far arm, lead/rear leg), analytic 2-bone IK and actual original A52 sword attached to wrist grip, REAL 12-key AnimationPlayer. Original A62 approved 64x64 BODY remains STATIC as source identity, never fake weight/underpaint.

M1 two full kinetic profiles: overhead 278deg, diagonal 250deg; F4->F7 tip travels 55.14/55.62px, F7->F9 35.65/28.34px, 128px safe weapon canvas; preserve original 64px A62 char. M2 REAL isolated Godot 4.7.2 Linux Xvfb/Mesa OpenGL 24 native PNG and 128 PASS assertions, two actually animated Bone2D profiles, real single F7 0.63 sec contact, 70ms Hitstop, no clip. M3 first run warnings det=0 due initial bone rest and partial SceneTree registration, corrected by building whole detached hierarchy and explicit Bone2D rest. Source mutation negative tests reject private A52 weapon and A62 body pixel changes. M4 diagonal second full 12-key independent playback PASS.

**ART HOLD**: BODY source is STILL STATIC; debug arm joint overlay and moving original sword show mechanical skeleton motion, not real weighted/animated paper doll skin. Original hidden sleeve/cloth/torso underpaint missing, 1x natural torso/guard slash artist not approved. Cannot merge. Full original FS Battle/ATB/HP integration NOT RUN. No user PC/Remote/Codex/PixelLab fee, main/T-B/T-C/A52/A62 original unchanged.

[R24 private 19-file Drive](https://drive.google.com/drive/folders/1gvojm4M5eBZOIvskmGJH3FW1SuxKhqYK) | [52-file reproducible original art+Godot QA ZIP](https://drive.google.com/file/d/1hy43QLVCDOnf9tsxsrx6xHLMqOl0Lwcm/view) SHA256 c206d7ff6... 144235B 24 native captures, CRC PASS | [overhead GIF](https://drive.google.com/file/d/1hPWse6uvw_fvwmmnGVIiCO5EPvIs_cAd/view) | [diagonal GIF](https://drive.google.com/file/d/10syXS2BZEGlCyDcI-oXjlYawkslvmX5h/view) | [actual Godot F3/F5/F7/F9 compare](https://drive.google.com/file/d/1k3JUU5STDrqqwsrNqfNpqajsXWFFwuK2/view). Authority: FS_TA_R24_REAL_BONE2D_LARGE_SLASH_SOURCE_AND_ART_GATE_20261124.md. Next: genuine source-part underpaint & bone-skinned body/arms, human 1x visual gate, then main FS Battle.

---
## R23 LATEST | 2026-11-23 | Correct A62 source 7 VISIBLE layers, 12 ORA pose files, actual independent 7-sprite GODOT 4.7.2 native 12/12, ART HOLD

**Actually constructed:** from original approved A62 64px F0 SHA 70a8e6... and A52 original 12x64 Body SHA a10ea14..., generated 7 exclusive visible-pixel owner atlases (head/hair, far sleeve, near sleeve, whole original coat/torso/belly, belt, pants, boots), 12 independent source-owned ORA editable files, and a Godot SubViewport renderer with 7 separate Sprite2Ds. All reconstructed whole bodies match original A52 12/12 original RGBA exactly, ZERO added art pixel.

**Real M2 native GPU QA:** official Godot 4.7.2 isolated Linux Xvfb Mesa llvmpipe OpenGL, 12/12 actual 7-layer native captures match original A52 source (zero pixel diff). **M3:** disable the original visible torso/belly coat layer at F07 -> 85 real GPU source pixel differences; restore -> zero. Source tamper / drop layer negatives correctly rejected. M4 F07 and other original source frames through same compositor proven technical reproducibility, not new art reproduction.

**CRITICAL NON-PROMOTION:** seven masks are exclusive original flattened VISIBLE pixel ownership, NOT real LPC original hide-under-coat arm/belly pieces or individual poseable clothing source modules. Although 12 edit-ready ORAs exist, independent skeletal manipulation remains blocked by missing underpaint. A newly made 5-key pixel-looking 2172x724 concept was rejected/quarantined because it is NOT authentic original 64px A62 proportions/face/costume, has baked checkerboard, NOT made playable. No genuinely new clenched-fist boxing 12 poses, ART HOLD. Prior R22 retiming sword-holding art remains only technical timing. Formal full original FSBattle/ACT/ATB NOT_RUN. No paid PixelLab, no Windows Orca GUI permissions, Codex 0, Desktop Remote 0. Original A52/A62, main and T-B/T-C untouched.

[Private 12-file R23 Drive folder](https://drive.google.com/drive/folders/1FwtnP_zZOOe3SeEAsoXaoJO5OjjpsbbH) | [Complete 91-item original art + 12 ORA + Godot native archive](https://drive.google.com/file/d/1mj7pcxEt53uj1CmPpOISqRYLCalKJCXQ/view), 1,546,143B sha333965... exactly cloud SHA/bytes/CRC | [Godot 1x](https://drive.google.com/file/d/125wWAnbMGR-Yz5yc65vjfMTQLritJ1VM/view) | [Godot GIF](https://drive.google.com/file/d/1Le4Mhp7l_CW5BPOuaq0LZD-hY-fACGWZ/view) | [F07 mask evidence](https://drive.google.com/file/d/1u7M-64uN7cZN13efu_Z76iiktKEz355L/view). Authority: FS_TA_R23_VISIBLE_LAYER_NATIVE_EXACT_ART_HOLD_20261123.md.

**NEXT FULL UNIT:** true artist-authored A62 64px faithful 45-degree natural unarmed 5 key poses, original outfit underpaint/pose-fidelity, owner 1x art gate, then 12-frame original art and native FSBattle. No fake extra R22 retiming or R19 polygon belly.

---
## R22 LATEST | 2026-11-23 | TWO REAL 12-SLOT UNARMED FULL-BODY RE-TIMINGS, native Godot 4.7.2 PASS, ART HOLD

**No new art fabricated and original A62 character source preserved.** Used original A52 full-body 12 poses unchanged *per RGBA frame*; only changed timing/index assignment. R22A F7=source F4 reaches exposed right hand at (45,36.5), up 6.5px vs R21 y43 F7. R22B F7=source F5 (47,39), up 4px. A has 8 and B 9 unique original whole-body poses, each Body 256x192 / 12x64, Weapon and FX alpha-zero. No invented belly, no pseudo outfit paper-doll.

Actual isolated Godot 4.7.2 Linux Xvfb Mesa llvmpipe native GPU two projects, 24 screenshots total; **each 12/12 source-GPU pixel mismatches 0**, no cut, F7 at 0.630s one event, 70ms Hitstop, back to idle. Both actual native QA PASS. Source provenance negative mutation test changes one copied torso pixel; complete validator rejects then restores. Private QA ZIP 738 members CRC PASS, cloud readback actual SHA 95679567... (3,266,546B); differs from pre-upload package SHA, reflected honestly in Failure Log/Receipt, critical members identical.

**ART HOLD:** these are A52 legacy sword-holding gestures re-timed; still NOT a credible new clenched-fist boxer with proper near/far glove, torso/hip drive, 1× human approval or source-native LPC costume underpaint. R22A is *technical preferred* only. Main FS Battle integration NOT_RUN; user PC untouched, PixelLab charged 0, Codex 0, Desktop Remote 0. Avoid further cosmetic permutation cycles; next macro requires genuinely new full-body source-matched artwork.

[Private 15-item R22 folder](https://drive.google.com/drive/folders/1XPmUUk0bb_9XYYQDkoj_LkB0Jye5UXVe) | [full 738-entry ZIP](https://drive.google.com/file/d/1kDoLVuhAiLzLM6QS2oftAHp1dkHZ9RtB/view) | [true native A/B art comparison](https://drive.google.com/file/d/1MP8vL2czYwP0a5Gc_7Pev8iElvjt_yjs/view). Formal authority `godot_port/docs/authority/FS_TA_R22_SOURCE_RETIMED_F7_ART_HOLD_20261123.md`. A52/A62 original and T-B/T-C/main unchanged.

---

## R21 LATEST | 2026-11-23 | Correct A62 64px F0 source restored; real native RUN/ATTACK source replay, ART HOLD

SOURCE identity correction: approved A62 64x64 PNG SHA 70a8e6... in A52 private zip is pixel-exact A62_PROVIDER_RAW_F0 48px plus 8px transparent border; the R20 pre-provider A62_SOURCE_F0_48 differed by 47 RGBA pixels. Old R20 7 visible ownership layers are historically valid only for the pre-provider source, NOT the approved combat identity.

M1: complete 12-slot Body 256x192 for RUN (three true provider poses repeated 0,1,0,2 x3) and ATTACK (original unchanged A52 Body, 11 unique poses). Same approved original F0; independent Weapon and FX zero-alpha layers. No invented polygons, no newly generated 12 unique boxing frames.

M2: OFFICIAL Godot 4.7.2 isolated Linux Xvfb Mesa llvmpipe REAL private source GPU: RUN 12/12, ATTACK 12/12 source vs renderer exact premultiplied RGBA, 24 private native captures. RUN 13 frame changed events in 1.09s; ATTACK F7 0.63s single event, 70ms Hitstop, idle return. This is original isolated A52 actor test, NOT migrated original FS full Battle. Owner PC GPU NOT_USED.

M3: fixed mismatched R20 F0, frame_post_draw headless hang by Xvfb, RUN F3/F7/F11 atlas ordinal mapping. Two source-mutation negative tests PASS. M4 second action reuse of same atlas and native QA contract TECH PASS only, art reproducibility UNPROVEN.

**ART HOLD/FAIL**: RUN only 3 unique poses and no human approval, ATTACK originally holds sword; blank Weapon/FX does not create a believable fist punch. True independent 45degree LPC outfit hidden pixels still missing; main FS ACT/ATB integration NOT_RUN. PixelLab paid job NOT_RUN, Codex 0, Desktop Remote 0, no user PC writes. No changes to A52/A54, T-B/T-C or main.

[Private R21 folder](https://drive.google.com/drive/folders/1pv4vLrtlAA8XKcKAXwQVaoec2ZDHwgv2) / [501-item native QA ZIP](https://drive.google.com/file/d/1Yr8HFNeiP7vLaAJo4wyBVrje9CQHJ9pr/view) SHA aa48c5d9... / [GPU GIF](https://drive.google.com/file/d/17Vw0Wbd-TuL0r2Rx-AYqiZfPSJF01FY0/view) / [Source identity and status authority](../authority/FS_TA_R21_A62_CORRECT_F0_SOURCE_CONTRACT_20261123.md). Next macro unit: actual new source-locked unarmed art with closed fists and human 1x review, not old sword/rig repurpose.

---

## R20 LATEST | 2026-11-22 | A62 TRUE FULL BODY 48px SOURCE LOCK | PARITY PASS, NATIVE MODULAR SOURCE BLOCKED

R19 visual fail traced to non-source polygon abdomen. Actual A62 source ZIP recovered from Drive: `A62_SOURCE_F0_48.png`, 48×48, SHA256 `0ca4ce9f55a718882b801114602c14e3d288ea4371806fe8afcb3d9b64510c37`, all 575 visible original pixels preserved. Original F0 and provider-generated F0 differ by 47 RGBA pixels. The 64×64 reference previously used is NOT a pixel-identical 48x48 pad of source, so never mix 32/48/64 identity without approval.

Produced new **source-exact** 7-part visible pixel ownership .ora (head, near/far arm visible, chest/abdomen original, belt original, pants original, boots original); all layers reconstruct A62 F0 RGBA exactly, 0 changed pixels. ORA ZIP checks PASS, 575/575 alpha ownership PASS, negative fake RGB/false modular layer PASS. **This is a decomposed single original flattened F0, not native LPC source modules**; hidden original pixels not obtainable by simple segmentation. R20 has no new attack frames, no artistic approval or engine QA. Complete outfit source for 45degree 8dir attack missing => SOURCE_LAYER_BLOCKED. The correct F0 identity has been restored WITHOUT inventing a stomach.

PRIVATE [Drive R20 Art Source Folder](https://drive.google.com/drive/folders/1xUplinX5tyL2CTRG7am_BZrpDgoFUoe-), [ZIP 31,470 bytes /18 members /CRC PASS /SHA 3701ef97...](https://drive.google.com/file/d/14R0rvUeds1CxQVxoAj7tluCRTG8Mht6s/view), original A62 source full png and seven visible parts. Repro builder + full validator saved. Current rule: `godot_port/docs/authority/FS_TA_R20_A62_SOURCE_LOCK_PAPER_DOLL_AUDIT_20261122.md`. Do not resume R19 procedural art, do not claim 7 masks are original LPC costume authoring layers. A52/A62 originals, main and T-B/T-C remain intact.

---

## R19 SOURCE CONTRACT ERROR | 2026-11-22 | ART_REJECTED + SOURCE_LAYER_BLOCKED (supersedes R19 pending)

Owner rejected R19 belly/waist proportions and asked whether the paper-doll compositor was used. **No**: R19 script copied only A62 approved head crop, and painted torso, green shirt, belt, arms, pants, boots using standalone Pillow polygons. This violated A62 full-body master retention and modular LPC outfit sourcing. Verified actual LPC original diagonal WALK ORA stack only torso/arms/head layers; full corresponding forest-green outfit/boots for this 45° attack NOT verified. R19A/B art must NOT be used as attack baseline. Do not run R20 or 12-frame expansion by filling missing source parts with fake shapes. Forest Symphony Tankentai independent Weapon sheet is a distinct system; Weapon/FX=0 never establishes full source-paper-doll art.

NEW AUTHORITY: `godot_port/docs/authority/FS_TA_PAPER_DOLL_SOURCE_CONTRACT_20261122.md`. NEW GUARD `godot_port/tools/ta_actor_paper_doll_source_gate.py`, negative audit of existing R19 source manifest. First locate actual same pose/direction layer provenance body, torso outfit, near/far sleeves, pants, boots plus approved A62 head/body; otherwise SOURCE_LAYER_BLOCKED. All original R16-R19 artifacts remain evidence, NOT production art. Historical R19 lines below are superseded where they say art pending. A52/main/T-B/T-C unaffected.

---

## R19 LATEST | 2026-11-22 | Five independently redrawn 64×64 boxing key poses | ART GATE PENDING

Following owner's full rejection of R16-R18, actually generated **F0 GUARD / F3 COIL / F5 DRIVE / F7 IMPACT / F9 RECOVER** as five source-coordinate-authored 64px opaque/transparent pixel silhouettes, each a complete separately hand-placed torso, both legs/boots, front/back arms and compact fist. Preserved byte-identical A62 hair/face pixel source (approved SHA `70a8e6aaddbad052e3ea12fe8def8be90fe8932f89154da3c93da98edfddea1e`) over independent 45° body art. No re-use of prior R16-R18 rotation scripts and no claiming LPC original 8-dir WALK is a native ATTACK.

R19A first five-key render was inspected at real 1× and 4×: rear guard hand under hair/torso was barely visible and the chest twist understated. Preserved draft. R19B repainted rear offhand in front of lower cheek/behind character's eyes and added per-pose individually drawn chest folds, generated new all-five 64×64 PNGs, a 320×64 5-cell sheet, actual 1×/4×/8× contact boards, and 5-key blocking GIF. Source and image file validation PASS: five unique poses, 64×64 alpha-only each, source atlas matches all five exact RGBA. **This is NOT human visual ART PASS**: boxer silhouette / F7 elbow may still be stiff; owner art gate is pending.

Private owner E source and artifacts: `E:\LPC_Original_20261121\FS_R19_ACTOR01_FIVE_HAND_PAINTED_BOXING_KEYS` and source generator `E:\LPC_Original_20261121\FS_R19_FIVE_HAND_PAINTED_KEYPOSES.py`. QA ZIP 20 entries, 92569 bytes, SHA256 `cc1cc02e143bf6c2c3488950e8b2b2d4bcdf46c25b27abda80af39e31d2c3377`, CRC PASS. 18 primary files verified SHA equal at Google Drive Desktop G mount; independent cloud metadata confirmation still needed. No weapons/FX or completed 12-frame atlas: five-art-key gate FIRST. No Godot run, no formal FS Battle / ATB. A52/A62, main and T-B/T-C untouched. PixelLab paid API NOT_RUN.

R19 failure log: initial script SyntaxError on final POSES list terminator, fixed; then R19A posterior hand occlusion issue observed and repainted in R19B. Still ART GATE PENDING; require human approval of exact 1× moving silhouette BEFORE next seven attack frames and real engine tests. Relevant source: `godot_port/tools/ta_r19_five_key_boxing_redraw.py`, `godot_port/docs/handoff/TA_R19_FIVE_KEYPOSE_SOURCE_MANIFEST_20261122.json`, `godot_port/docs/handoff/TA_R19_FAILURE_LOG_20261122.md`.

---

## R18 retrospective correction | 2026-11-22 | ART REJECTED, abandon procedural limb-rotation line

Owner explicitly rejected R16/R17 artwork, not just asked for minor touch-ups. Root cause: original LPC 8dir diagonal WALK poses were repeatedly repositioned as if that produces boxing attack animation. Fist, full-body power transfer and natural 1x sprite acting never passed. Official source/native CI 73/73 never proved art; R16/R17 retrospective art status changed from HOLD to REJECTED.

R18A and R18B were actual newly built 12-frame body candidate (separate hand-keyed pose silhouettes with original SHA-protected A62 white head, zero Weapon/FX). R18A initial F0-F11 shoe offset assertion FAILED and was fixed. R18B ran actual Windows Godot 4.7.2 RX 6700 XT 73/73 native 60Hz frames, 12/12 source vs render full RGBA zero mismatch, visual F7 0.630s once, source BODY SHA `a6ee6180b05b6e7940d1cbb294bde34be1e15deea63e229fed4ef4218a2f33d4`. Private 92-file QA ZIP CRC PASS SHA `f82235e2251467dda54b9e20e9831619811f2feaa904269c698bcebc2cd6120e`, real 13-item private [Drive folder](https://drive.google.com/drive/folders/1OQGma8keUxoHMT7wKG-5rr-VPOyPa1tV) readback. **But both R18A/R18B are visually REJECTED**: stiff boots/weight transfer and bar-like fist/arm, no realistic torso rotation. These are debug/rejected comparisons only, not new production art or ATB integration. No paid PixelLab, no main/T-B/T-C/A52 modification.

**NEW HARD AUTHORITY**: `godot_port/docs/authority/FS_TA_ART_REJECTION_AND_KEYPOSE_RESTART_20261122.md`. Start FIVE individually repainted 45° 64px art key poses (guard, load, drive, clenched impact, recovery) with full-body leg+hip+chest+fist action, verify 1× motion and user art approval BEFORE generating all 12, running Godot CI or adding to formal Battle. Do not repeat microfix limb geometry. Original LPC 8dir WALK is reference, NOT native attack.

---

## R17 LATEST | 2026-11-22 | Full 12-frame source-based unarmed boxing alternate, actual native Godot QA PASS / ART HOLD

Actually generated new R17 private Body/Weapon/FX (12 frames at 64px; Body 256×192, 11 unique + F11=F0). Reposed front/back elbow, upper chest pre-load and drive, selectively compacted only distal original source skin contour; no newly drawn arm connector, sword or FX. Original true 8dir LPC ORA WALK anatomy, original A62 approved white hair/face/green identity preserved. R17 original Body SHA `1a3001f87278b9244e7282cf0baa110ce10dfd0b159badcb76c4d911e1981587`.

REAL owner Windows RX 6700 XT official Godot 4.7.2 OpenGL: 73/73 native 60Hz 64px captures, 12/12 key-pose exact full RGBA byte equality, single visual F7 0.630s contact event. Isolated sprite presenter, not live FSBattle. QA ZIP 249356 bytes / 91 entries / CRC PASS / SHA `1140ca1b3b9ed358ffa9466e3726c583c2c09fb161274e375e6f26dd884d05cb`. Owner E private original binary; 13 R17 files copied to Google Drive Desktop G mount with source/dest SHA equality; cloud presence to be verified separately. See `godot_port/docs/authority/FS_TA_R17_FULL_BOXING_ART_HOLD_20261122.md` and `godot_port/docs/handoff/TA_R17_FAILURE_LOG_20261122.md`.

**ART HOLD:** actual visual R16 vs R17 4x comparison still shows elongated palm/stump at F7 and limited 1x face acting, weight transfer not credible enough. Do NOT promote, do NOT merge to FS Battle, no new PixelLab paid job. Continue with visually coherent full-body/fist redrawing, not more tiny structural checks. No prior R16 overwrite.

---

## R16 LATEST | 2026-11-22 | Real 8-dir LPC, unarmed Actor01, actual SHOULDER-HAIR DEPTH repair and waist-anchor native QA

User expects actual artwork, not endless R9/4-direction/geometry-only fixes. R15 original Godot 4x still visually appeared to show a disconnected near fist/sleeve at A62 hair. R16 is a new candidate built from the VERIFIED original LPC eight-direction diagonal 9x8 walk ORA torso/arms/head, preserving exact approved A62 white-haired identity and true 64px, no weapon/FX. Original 8dir art is WALK/RUN, not verified native 8dir ATTACK, current 12-frame attack is reauthored and remains ART HOLD.

Actual R16 changes: (1) source-original chest/shoulder row y<=46 can shift up to two source pixels with swing while the original LPC source hip y>=42 underpaints torso joint and original source boots y>=52 are COMPLETELY UNMOVED; (2) original near-side green sleeve and fist are rendered in front of ONLY far-right/lower hair boundary for true 3/4 arm depth without a synthetic connector line or face-eye overwrite; (3) QA rejects disconnected arm or waist BEFORE head overlay and counts actual 8-neighbor shoulder contact between SOURCE torso and SOURCE near arm, rather than whole-human connectivity after hair. Actual F7 near-shoulder source contact count 7, all 12 >=2; all 12 body silhouettes one component before hair, all source boot rows exactly preserved. Native 64px face/stroke naturalness still needs HUMAN ART approval, and source cuff over hair does not automatically solve all visual issues.

Original R16 SHA256 Body256×192 12×64 = 9344325b4bd62ba1b1bf6cdf044cc61b17d56fe3af7c14018e9cfd9ae0c04f62. 11 unique + F0/F11 exact, independent Weapon/FX alpha ZERO, zero debris removed, owner original A62 SHA70a8e6.... Official Windows Godot 4.7.2 OpenGL native original source captured 73/73 real 64px frames at 60Hz; all 12 source vs GPU pixel exact RGBA zero differences; visual F7 0.630 sec event exactly once. Native isolated sprite presenter only, NO full original FS battle ATB/damage integration, no paid PixelLab.
Private owner E folder E:\LPC_Original_20261121\FS_R16_ACTOR01_EIGHTDIR_TWO_JOINT_UNARMED_45 includes actual 73 screenshots, 1×/4× contacts, 60Hz true native GIF, R15 source vs R16 real Godot side-by-side, manifest, source and 91-file CRC QA ZIP. ZIP size 255759 bytes, SHA256 bb546d8f1a49c961107af4fa31adf771c7f1689393db456dd31800f50b4e9f2f, CRC PASS.
Also COPIED with full source-to-dest SHA equality through owner's mounted Google Drive Desktop G: to FS_GameAsset_Backups/FS_SBS_Character_Actions_20261101/T_A_R16_LPC8_ACTOR01_UNARMED_20261122; folder ID 18xi8diiSEg_4Wwi32EJXFS6B8FCdOPLj confirmed through Drive server. File upload completion not claimed before checking synced file metadata. Original licensed LPC source zip and full QA including private images live only on owner E and private Drive Desktop, not committed to public GitHub. T-A source code + GDScript + QA JSON + reproducible pack committed at godot_port/tools/ta_r16_8dir_actor01_shoulder_depth.py, ta_r16_8dir_native_qa_pack.py, godot_port/tests/capture_ta_r16_unarmed_native.gd, godot_port/docs/handoff/TA_R16_8DIR_SHOULDER_SOURCE_MANIFEST_20261122.json, TA_R16_NATIVE_GODOT_QA_20261122.json.

FAILURES RECORDED: first R16 torso-only shear severed F6 into 282 and 207 px before head; fixed authentic original LPC waist y>=42 overlap. Next R16 checker required SAME-PIXEL torso+arm alpha and falsely failed F7, replaced with SOURCE 8-neighbor contact. QA ZIP first attempt inherited wrong comparison filename R14_VS_R16, corrected to generated R15_VS_R16 and repacked 91 files with CRC. No failures hidden.
CURRENT RULE godot_port/docs/authority/FS_TA_R16_8DIR_SHOULDER_HAIR_DEPTH_20261122.md. STATUS: TRUE native source/ENGINE QA PASS; HUMAN ART HOLD due 1x punch silhouette, shirt/wrist connection, torso torque, source walk feet and subtle facial acting. Do not promote to production or return to old R12 cut-and-paste or restore a sword.

---


## R15 LATEST 2026-11-22 | Correct actual R14 high/hairline fist, eight-dir original LPC unarmed 45 candidate, native 73 PNG PASS, ART HOLD

R14 retrospective ART blocker verified from real enlarged Godot F7: the fist rises too high and visually appears to join white hair instead of the shoulder. 12/12 contiguous connected silhouette checks were misleading: source image connectivity is not anatomical arm/shoulder correctness. Mark R14 F7 visually rejected as production art. Keep originals, no main/T-B/T-C changes.

R15 actual new 12-frame original-LPC eight-direction BODY candidate builds on R14's source-locked ORIGINAL ORA layered two-joint arm/forearm, but explicitly reroutes fist to jaw/upper-chest height and adds hard screen-space kinematic bounds and motion direction QA. F5 wrist estimate (39.554,35.820) -> F6 (48.407,33.100) -> F7 CONTACT (52.325,31.142), then F8 (48.915,33.370) -> F9 (42.080,36.652). Previous R14 F7 estimate ~ (54.164,27.605); R15 F7 lowered ~3.54px so no projected hairline impact. These are arm-joint geometry ESTIMATES, NOT verified true 1x anatomical arm-pixel connectivity or artist visual PASS. Approved white-haired A62 identity sha70a8e6..., original eight-dir row7 torso/legs, no stretching, zero weapons/FX. Original LPC eight-direction ART is WALK/RUN only; the attack is new generated art, not a verified original attack sprite.

R15 source Body 256x192 12x64 RGBA SHA dba04b8c0375635789799340e2e6b74df9a9b7410817cb4f52dbef2b549cd675. Exactly 11 distinct + original F11=F0, 12/12 single 8-connected body, 0 removed debris, zero Weapon/FX pixels. Source godot_port/tools/ta_r15_8dir_actor01_punch_kinematics.py, manifest godot_port/docs/handoff/TA_R15_8DIR_UNARMED_SOURCE_MANIFEST_20261122.json.

**ACTUAL official Godot 4.7.2 native 73/73 Windows OpenGL 64px GPU frames at 60Hz**, all 12 poses, F7 visual 0.630sec event once, 12/12 source vs GPU full RGBA bytes exactly equal; isolated sprite viewer only. Real QA: godot_port/tests/capture_ta_r15_unarmed_native.gd, godot_port/docs/handoff/TA_R15_8DIR_UNARMED_NATIVE_QA_20261122.json and source-only pack tool godot_port/tools/ta_r15_8dir_native_qa_pack.py. Owner-authorized PC E:\LPC_Original_20261121\FS_R15_ACTOR01_EIGHTDIR_TWO_JOINT_UNARMED_45 . Native GIF R15_GODOT472_ACTUAL_73_FRAMES_60HZ.gif, true native 1x/4x contacts, R14 source vs R15 native 12pose 4x comparison. ZIP FS_TA_R15_8DIR_TWO_JOINT_UNARMED_NATIVE_73FRAMES_QA_20261122.zip 250953 bytes, 91 entries ZIP CRC PASS SHA b513bc18db9e05aab786b44fbf319e0611b6c011d455133ef486ef150706dfdc. Owner E PRIVATE image/ZIP (not claimed Drive binary).

R15 FAIL first pack attempt used stale screenshot R13_VS_R15 filename despite having generated R14_VS_R15; fixed correct filename and repacked ZIP 91 entries CRC pass. Source editor's geometric gate itself PASS, but **ART HOLD** because wrist silhouette / green sleeve attachment, torso rotation, 1x original expressive acting, near-far leg stepping need human acceptance. No real original FS combat gameplay, no original 8-dir attack source, no paid PixelLab. Formal newest source rule godot_port/docs/authority/FS_TA_R15_8DIR_CHEST_LEVEL_PUNCH_ART_AUTHORITY_20261122.md.

---


## R14 LATEST | 2026-11-22 | TWO-JOINT REAL EIGHT-DIR LPC UNARMED ACTOR01 + 73 REAL GODOT FRAMES

Current owner goal: authentic 8-direction LPC diagonal body, retain approved A62 white hair/face/green outfit, NEW attack without weapon/FX or rubber limb deformation. User is away from PC, no user action required. R14 is created on dedicated T-A branch only, older A52/R8-R13 unmodified.

WHAT R14 CHANGES: Original real LPC 8dir male diagonal ORA source (3 actual layers head, arms, torso; artist TheraHedwig based on Redshrike; original ORA SHA256 63c990cbf5c882415414a67819de6350a094d130477ac3533c938306483b349c). R13 rotated each ENTIRE arm about its shoulder, resulting in a rigid unbending fist. R14 splits the ORIGINAL diagonal arm shapes at each original elbow into independently rotating upper-arm and forearm rigid source-pixel segments. Shoulder and elbow linked by fixed 8 pixel original bone (front/back); no non-uniform scaling, no elastic sticks, no weapon. Recoil and punch have distinct shoulder/forearm bend values; original diagonal lower torso and stepping preserved, 2px forward shift at contact. Source A62 original white-haired face unchanged in identity, but only approved opaque face pixels are changed by expression: neutral/focus/grit/shout/breath, actual per-frame changed source pixels [0,2,2,2,4,4,5,5,5,1,1,0]. This is visually a new ART CANDIDATE not yet owner approved.

R14 Body: 256×192 / 12×64 RGBA, SHA256 9456aec56f867377a9cea93bdfb86b9b9597efe36a66518a73ce93b2a9e60497, 11 distinct + last F11 matches F0 exactly, all 12 body silhouettes 8-connected, no detached/removed pixels. Weapon+FX alpha zero. Source script godot_port/tools/ta_r14_8dir_two_joint_actor01_unarmed.py, exact source/pose manifest godot_port/docs/handoff/TA_R14_LPC8_TWO_JOINT_SOURCE_MANIFEST_20261122.json.

ACTUAL official Windows Godot 4.7.2 OpenGL screenshot QA: 73/73 real 64px frames at 60Hz, all 12 frames visited; 12/12 source vs captured native EXACT RGBA bytes, 0 diff; F7 visual contact local 0.630s exactly ONCE. This is ISOLATED native sprite viewer test, not full FS battle ATB/damage integration. Godot script godot_port/tests/capture_ta_r14_unarmed_native.gd and documented real QA godot_port/docs/handoff/TA_R14_LPC8_TWO_JOINT_NATIVE_QA_20261122.json, QA pack reproducer godot_port/tools/ta_r14_8dir_native_qa_pack.py.

Owner-authorized private E folder E:\LPC_Original_20261121\FS_R14_ACTOR01_EIGHTDIR_TWO_JOINT_UNARMED_45 . Real 60Hz actual-native GIF R14_GODOT472_ACTUAL_73_FRAMES_60HZ.gif, native key-pose boards 1×/4×, R13 old vs R14 native 12-pose side-by-side, source actual Body/Weapon/FX, rig/face manifests and Godot logs. Exact QA ZIP FS_TA_R14_8DIR_TWO_JOINT_UNARMED_NATIVE_73FRAMES_QA_20261122.zip; size 258698 bytes, 91 members, ZIP CRC PASS, SHA256 2cc06ce2e562588363a0d984f89c29d0ea7439c0c3262994eb505b71729df00b. Art/images remain private E, NOT claimed uploaded to Drive or Github.

RESEARCH: The verified original LPC bundle contains original eight-direction diagonal WALK/RUN, but original eight-direction ATTACK sprite from same source is NOT verified. R14 attack is newly authored from original layered diagonal anatomy. Never say original LPC lacks eight directions, never claim source-native 8dir attack. Web results show standard four-direction slash/reverse slash but not verified original 8dir attack.

STATUS: SOURCE/ENGINE/STRUCTURAL PASS, **HUMAN ART HOLD**. Shoulder transitions, boxing strike momentum and 1× face legibility still need pixel art review; no full FS combat integration/merge or PixelLab paid job. The earlier R14 facial test initially falsely counted changed RGB CHANNELS/4, asserted incorrectly; corrected to count actual original RGBA PIXEL differences and reran all source and Godot QA. Keep this in Failure Log. Next appropriate whole unit: art-grade full-body diagonal 12-frame forearm/shoulder and head polish, real 1× visual approval then integrate with T-C.
Formal newest rule godot_port/docs/authority/FS_TA_R14_LPC8_TWO_JOINT_UNARMED_AUTHORITY_20261122.md.

---


## R13 ACTUAL ATTACK CONSTRUCTION LATEST | 2026-11-22 | TRUE 8-DIR LPC ANATOMY + RE-AUTHORED WEAPONLESS ATTACK, Godot PASS / ART HOLD

Following 8dir source verification R13, T-A has NOW actually constructed a NEW 12-frame ACTOR01 UNARMED ATTACK candidate from genuine original LPC diagonal artwork. This supersedes earlier text in this same Handoff which says "R13 attack NOT YET CREATED" (that was correct at the earlier research checkpoint only). User rightly insisted original LPC 8-dir source exists. Pin REAL artist ORA LPC_male_diagonal_walkcycle.ora with 3 layers torso/arms/head, 9×8 direction source; use forward-right diagonal row7, NOT old R12 4-direction splice. Source owner E:\LPC_Original_20261121\LPC_8DIR_ORIGINAL_DIAGONAL . Original archive SHA278bba048b4f25b8c8d9601b2cc27402c298cf1c68c554be9e68c8e11c2ee716, 13 members CRC pass. Source is 8-dir WALK, NOT SOURCE-NATIVE ATTACK: R13 attack is newly authored by moving true original complete arm shapes around 45° shoulders (rigid nearest neighbour, no stretching) and original diagonal pelvis/feet, applying approved A62 white-haired face original SHA70a8e6aaddbad052e3ea12fe8def8be90fe8932f89154da3c93da98edfddea1e. Entirely zero weapon/FX layers.

Concrete R13 artwork: godot_port/tools/ta_r13_lpc8_actor01_unarmed_attack.py, manifest godot_port/docs/handoff/TA_R13_TRUE_8DIR_UNARMED_ATTACK_MANIFEST_20261122.json. Real private Body256×192 12×64 frames SHA256 04478beeececa0e52e617bf70ca00679bdd77ec8a0c687e50c9a6f7e7010812e. 11 distinct attack frames + F0/F11 exact idle loop, no disconnected parts, no sword shield or FX. Original A52 and older R12 are not modified.

ACTUAL official Windows Godot 4.7.2 native OpenGL private source 73/73 60Hz captured 64px PNG frames; 12/12 source native screenshot RGBA byte mismatch ZERO; visual F7 t=0.630 once; weapon and FX alpha=0. Actual native 60Hz GIF created FROM the 73 screen captures, not invented artwork. Owner E R13 path E:\LPC_Original_20261121\FS_R13_ACTOR01_EIGHTDIR_UNARMED_45_ART\ and zip FS_TA_R13_REAL_8DIR_UNARMED_73_NATIVE_QA_20261122.zip, 261925 bytes, 90 entries CRC PASS, SHA256 f875f8015d8a515e21c280c862e8560c2c3178149fab36001436067815196c7b. Reproducer and GDScript godot_port/tools/ta_r13_lpc8_native_qa_pack.py and godot_port/tests/capture_ta_r13_lpc8_unarmed_native.gd; QA manifest godot_port/docs/handoff/TA_R13_8DIR_UNARMED_NATIVE_QA_20261122.json.

HUMAN ART HOLD: visually stiff shoulder pivots, need natural 45° re-paint, arm/fist articulation and facial readability at original 1×. This is NOT a source-native LPC 8-direction ATTACK asset, only a newly created ATTACK using authentic original LPC 8-direction WALK BODY. Full original FS gameplay ATB damage not run. No PixelLab run/cost. New absolute latest rule godot_port/docs/authority/FS_TA_R13_LPC8_UNARMED_ATTACK_REAUTHORED_20261122.md. Do not re-add sword or return to old 4-way splice.

---


## R13 LATEST — VERIFIED REAL EIGHT-DIRECTION LPC ORIGINAL — 2026-11-22

USER WAS RIGHT: LPC wider original art ecosystem DOES include real diagonal/eight-direction pixel sprites. Our prior blanket "LPC only four directions" claims across R10-R12 were WRONG, and the repeated decision to fuse front+side because "no native diagonal LPC exists" is invalid. This is formally superseded by godot_port/docs/authority/FS_TA_R13_VERIFIED_LPC_EIGHT_DIRECTION_CORRECTION_20261122.md .

Actually downloaded ORIGINAL diagonal LPC source, OpenGameArt https://opengameart.org/content/lpc-runcycle-and-diagonal-walkcycle ; author Wolthera van Hövell tot Westerflier (TheraHedwig). User authorized E: E:\LPC_Original_20261121\LPC_8DIR_ORIGINAL_DIAGONAL\LPC_diagonalwalknruncycle.zip, real bytes 2939150, SHA256 278bba048b4f25b8c8d9601b2cc27402c298cf1c68c554be9e68c8e11c2ee716, 13 archived members CRC PASS, extracted. Verified male diagonal walk 576x512 = 9 source poses × 8 ORIGINAL direction rows, PNG SHA256 2e8c83857c9456f3c336d058f4152d0e1b57b9b9eecd2ba9b0d2ffde8bcc6261. Editable ORA has 3 original layers. Four actual diagonal rows [1,3,5,7] rendered to owner-private original source contact and entire 8-row contact. Original source audit and manifest tracked in T-A GitHub; no copyrighted original PNG uploaded publicly.

SOURCE SCOPE: verified zip has EIGHT-DIR WALK and RUN only, NOT eight-dir ATTACK. Do not claim verified diagonal attack frames yet; find/verify them separately or redraw attack atop authentic 8-dir diagonal body and realistic full-arm gestures. Existing R12 4-cardinal front/right composite is now HISTORICAL ART HOLD, not authoritative 45-degree master. For all new FS actor art use real diagonal source anatomy, A62 approved white-haired identity, no weapon/no FX/no magic symbols/no rubber arms, original F7 visual 0.630 event and Godot 4.7.2 QA after creating real new attack frames. New ART must be reviewed in 1x before declaring PASS. The 8-dir source proof is PASS; no R13 native 12-frame attack has been produced yet.

---

## R12 LATEST | 2026-11-22 | Original LPC whole-body ATTACK, unarmed, improved 3/4 pose blend, dynamic-face pixel acting

User's latest instructions remain the HARD RULE: use the COMPLETE actual original paper doll LPC source action as the basis for ACTOR01, preserve approved A62 white-haired identity, NEVER add any weapon, sword, arc, debug mark or rubber-arm line. User authorized E storage. ORIGINAL full LPC upstream snapshot pinned SHA86a3719ee4a7e2e9fb27c7c152e29a741d3e930a at E:\LPC_Original_20261121, 89,359 files. The upstream contains only FOUR CARDINAL directions; this is still a source-adapted 3/4 angle candidate, NOT a genuinely hand-painted 45-degree complete art acceptance.

REAL R12 new art source: use all original full-body authentic LPC backslash 13-key source poses, source index map [12,0,1,2,3,6,7,8,9,10,11,12] (R11B repeated most recovery poses; R12 uses distinct original recovery poses). Same original A62 face/hair SHA70a8e6..., facial in-place pixel phases neutral/focus/grit/exert/recover (1x visibility still ART HOLD). New pixel-safe opaque-overlap curved chest/hip blend; preserves authentic whole side arm/legs with no stretch and no detached symbols. Entirely empty independent Weapon and FX. Original A52 and R8/R9/R11B preserved. Every one of the 12 poses is exactly ONE 8-connected character silhouette; F0/F11 exact loop seam.

R12 Body 256x192, 12x64 RGBA, SHA256 d72366a8945dd0a2824252746b03aa98e209c8aceddffb0d7e30555c1dcb69bb. Source reproducer godot_port/tools/ta_r12_actor01_lpc_unarmed_3q.py; source-manifest godot_port/docs/handoff/TA_ACTOR01_R12_LPC_SOURCE_MANIFEST_20261122.json; real native QA godot_port/docs/handoff/TA_ACTOR01_R12_NATIVE_QA_20261122.json. Source-only software in GitHub on this T-A branch, owner-private PNG stays E.

ACTUAL official Windows Godot 4.7.2 original-source 64px GPU 60Hz: 73/73 PNG outputs, all 12 action poses sampled, presentation-only F7/0.630sec contact once. Source vs rendered native 12/12 EXACT RGBA zero mismatches, alpha zero mismatches. 12/12 body components exactly one silhouette; Weapon/FX alpha zero. Not true FS battle/ATB/damage integration. Official local QA ZIP E:\LPC_Original_20261121\FS_R12_ACTOR01_UNARMED_45_STUDY\FS_TA_ACTOR01_R12_UNARMED_LPC_GODOT472_73FRAME_QA.zip; 253112 bytes, 91 files, CRC PASS, SHA256 eb06ec721516fc7f7957d5e707746134c793104bd973d370f6072c5a709a5926. Native GIF: E:\LPC_Original_20261121\FS_R12_ACTOR01_UNARMED_45_STUDY\R12_GODOT472_TRUE_NATIVE_60HZ.gif. 1x original native contact + 4x storyboard in same folder.

Honest blockers: **ART HOLD** because shoulder connection and 45-degree front/side depth still not completely artist-redrawn; tiny face-pixel changes are not yet guaranteed legible at native 1x, full FS battle NOT RUN; no fresh paid PixelLab job. Fix these blockers as ONE full twelve-frame art unit, no further unbounded local pixel micro-adjustments.

Run failures recorded: initial R12 generator loop equality assertion FAIL because hip dither used frame index; changed to x+y position-only and passed. First R12 QA ZIP failed due stale "capture_r11b_unarmed.gd" include name, corrected to R12 and rerun full 91-member ZIP PASS. Never falsely claim first failed trial PASS. Formal rule godot_port/docs/authority/FS_TA_R12_LPC_ACTOR01_UNARMED_20261122.md.

---


## R11B NEW LATEST 2026-11-22 | official complete LPC, ACTOR01 unarmed 3/4 source-based study

User rejected rubber limbs and strange signs, requested a NEW LPC-based 45-degree attack with NO WEAPON. Full official LPC source commit 86a3719ee4a7e2e9fb27c7c152e29a741d3e930a at E:\LPC_Original_20261121 (user authorized E) ZIP 150940625 bytes SHA256 C3E73FAFE062A80DCABA6CEF3DCA367B988F6E09D983AA5C9AB3FF05673185DC. Real full source 89359 files incl 88130 PNG, LICENSE/CREDITS preserved. Original A62 white-haired identity SHA256 70a8e6aaddbad052e3ea12fe8def8be90fe8932f89154da3c93da98edfddea1e.

R11B generator uses REAL original LPC backslash 13 frame per four-cardinal-direction body, chest/near leg from front, whole arm/side motion from right, original A62 face, no stretch or artificial arm. 12 source map [12,0,1,2,3,6,7,9,10,11,12,12]. Weapon and FX absolutely zero alpha, no weapon. Original A52/R8/R9 unchanged.
R11 was found to have disjoint 3-pixel leg artifacts at five frames (15 total). R11B now clears <=3px islands, fails for larger disconnected limb; ALL 12 frames one 8-connected silhouette. R11B Body SHA256 fcd2c7ee0c16acca95cb1497e75514c1ec9fe0c7907e380ce01514ea24540018.
TRUE owner-PC Godot 4.7.2 OpenGL native 64px 60Hz captures 73/73 (12 poses, visual F7 0.630 seconds once). Source-to-GPU all 12 full RGBA exact diff=0; alpha diff=0; 0 Weapon/FX. Isolated motion test only, not live FSBattle/ATB/damage.
Private owner E ZIP E:\LPC_Original_20261121\FS_R11B_ACTOR01_UNARMED_45_STUDY\FS_TA_ACTOR01_R11B_UNARMED_LPC_GODOT472_73FRAME_QA.zip, size 242390, 91 files, CRC PASS, SHA256 7a878c581342faecc46ed56a224c52c61e46a87d0351f854ea6e0dac180755ef. Native preview GIF and 1x/4x contact there. Source-only scripts and manifest here in T-A GitHub, full original LPC art remains E, no unlicensed GitHub upload.
**HONEST STATUS: ART HOLD.** Original LPC has only 4 cardinal directions. Current original-source 3/4 mix IS NOT a newly hand-painted real 45-degree animation. Dynamic face and shoulders/hips silhouette still need manual art. No paid PixelLab job. No production merge. User visual art approval is still needed. New rule godot_port/docs/authority/FS_TA_R11B_LPC_UNARMED_DIAGONAL_20261122.md.

---


## R10 2026-11-21 — COMPLETE OFFICIAL LPC SOURCE + FIRST UNARMED ACTOR01 ORIGINAL-POSE STUDY (LATEST)

User explicitly authorized downloading the complete LPC upstream original to E: or Drive, rejected R8/R9 rubber arms and signs, and requested NO WEAPON. Verified official current upstream master commit 86a3719ee4a7e2e9fb27c7c152e29a741d3e930a. Downloaded from official codeload to E:\LPC_Original_20261121\Universal_LPC_FULL_86a3719e.zip: 150940625 bytes, SHA256 C3E73FAFE062A80DCABA6CEF3DCA367B988F6E09D983AA5C9AB3FF05673185DC. Zip complete CRC test NONE, 95613 entries / 89359 files; unpacked exactly 89359, including 88130 PNG. Original README, LICENSE, CREDITS and folders present. Source root E:\LPC_Original_20261121\Universal-LPC-Spritesheet-Character-Generator-86a3719ee4a7e2e9fb27c7c152e29a741d3e930a. THIS is the full pinned upstream, not old partial 11-layer P1C or full Git history.

Constructed first R10 NO WEAPON 12x64x64 Body/Weapon/FX using six original actual LPC male/slash 4-dir row-right whole-body keyposes (not stretched limbs), preserving original approved A62 head and white hair SHA70a8e6..., new green garment palette; expanded to 12 time slots with original holds, not 12 freshly illustrated poses. Both Weapon/FX RGBA atlases entirely transparent. Actual R10 body SHA256 819313100674a1c55a6bd93a250a2ab07df4c0b2fbca4126331b439b46d2d33f, QA 4x contact sheet and GIF, generation script and exact source-manifest in owner-authorized E:\LPC_Original_20261121\FS_R10_ACTOR01_UNARMED_SOURCE_STUDY. GitHub reproducer godot_port/tools/ta_r10_lpc_actor01_unarmed.py. SOURCE QA PASS only; human ART HOLD, 45-degree hand-drawn adaptation NOT DONE, Godot R10 native GPU NOT RUN. Four native LPC directions are CARDINAL; cannot claim native 45-degree poses. Strict new authority godot_port/docs/authority/FS_TA_R10_FULL_LPC_UNARMED_AUTHORITY_20261121.md.

---


**CI gate note / current validated commit:** GitHub first public CI run 44918945179 FAILED specifically because the source-free R9 --self-test module imported a private default /mnt/data output folder at top level on hosted runner. Fixed by deferring OUT.mkdir to production main(); neither private art nor generated output changed. New GitHub public Godot 4.7.2 CI: **SUCCESS** https://github.com/showpei1203/forest-symphony-rmvx/actions/runs/44919186389 . Geometry native cloud proof remains separate from public synthetic CI. Current private R9 authority is https://docs.google.com/document/d/19vnoZ8Kf5c8Fhxtn8JPXZdiCIEiNsIOJ/edit .

## R9 2026-11-21 | R8 RUBBER-ARM / UNIDENTIFIED MARKS REJECTED; FIXED BONE SOURCE CANDIDATE (LATEST)

**User's R8 visual rejection is binding:** old `R8` sleeve scaled as a variable-length line and invented gold shoulder-ring glyph. Old FX from A52 became a detached turquoise parenthesis for the new blade path. R8 is REJECTED; R9 is a new separate candidate, NOT art-approved and NOT merged into original A52 or accepted gameplay. Preserve the authentic LPC full-body stance source and approved ACTOR01 identity with no outfit replacement.

**Actual implementation:** `godot_port/tools/ta_r9_lpc_fixed_bone.py` is exact reproducible source: shoulder→elbow upper bone **10px**, elbow→wrist forearm **10px** via two-circle inverse kinematics with unreachable hand rejection; nearest-neighbor fixed-width sleeve capsules, silhouette stable by confirmed original A52 pixels, original face/hair foreground masking; NONE of R8's decorative gold ring/cross markers. Sword is sourced from authentic A52 F1 connected blade and 1:1 rotation only (no scaling). All 10 active arm poses pass floating bone-length=10.0000 each. All sword frame bboxes strictly remain within the 64px canvas, 0 isolated stray component pixels were found after crop. This is geometric, NOT human art PASS.

**Visual FX policy:** the original source A52 F7 turquoise crescent (bbox x50..62,y26..39) floats disconnected after adapting R8/9's sword path. R9 explicitly DISABLES this glyph in its independent FX atlas; F7 0.630sec visual contact EVENT remains unchanged in Godot; original A52 FX source unchanged/hash locked, **new approved impact FX is NOT YET BUILT**. Do not misrepresent empty FX as a finished impact effect. Original source images untouched. Godot 4.7.2 ONLY.

**Private Godot native proof:** same isolated private R8 versus R9 genuine 6 atlas sources; Godot 4.7.2.stable.official.ed1daf0bf, Xvfb Mesa OpenGL native 12/12 keypose capture and 67/67 60Hz GPU PNG, exactly **1** presentation-only F7 contact; no full FSBattle integrated combat test. Official 4.7.2 engine logs and 95-file private ZIP CRC-verified (354468 bytes) SHA256 `4aaeef46371d3713afdf4d65d97146a544dbcad52844e9d358599c3dd9ab52ce`.

**Artifacts:** Source-verified private R9 final ZIP https://drive.google.com/file/d/1oEKI-SDfJ05D-RoenJrGR75i1F2q2O2D/view ; native R8-vs-R9 12key 4x PNG https://drive.google.com/file/d/1J_a-x7xGQQdBZhm9fzf0VZ_lfQ0HpIMK/view ; Body https://drive.google.com/file/d/1zKRVB5rE_iKY1PFPpapZVJvYddkzOMQs/view ; Weapon https://drive.google.com/file/d/1_YpONrLeSOL0aVlmiNScVYL0A3WFSA7Q/view ; FX transparent https://drive.google.com/file/d/104nxGoxJSKydp_LnxPrAKrCex0HVLpN1/view . All source files remain private and the full generator in public GitHub is only text. No user's PC storage, PixelLab new job NONE, spending 0.

**R9 SHA256:** Body 98b712ad3eed01cc35ed8cd9e8985cc881e58e2e1d7c45fb9402ff08d3d96801; Weapon 645de27ed22ca6e4afcc16b5352ea3432104c2324cf2811915d2eb3c2a9f936f; FX ef58c9f85c4dd5bf843466dffb5c06114c7286fa4d11f19191367e468799e2a7.

**GATES:** SOURCE SHA PASS, 10x fixed bone-length inverse kinematics PASS, zero introduced ring/unknown symbol, weapon 1:1 no-scaling PASS, Godot native timeline PASS. **HUMAN ART HOLD**: shoulder-elbow transition could still feel puppeted; F7 weapon/FX integration unfinished, original true live FSBattle action queue NOT RUN. Do NOT declare R9 accepted until artist-facing 1× motion approved. Next complete macro unit: hand-paint or use proper skeleton-driven arm sprites with bone lengths locked and composition/occlusion, re-author FX at sword tip; then perform in-game FSBattle action QA.

---


## R8 LATEST | 2026-11-21 | VERIFIED LPC POSE REFERENCES → APPROVED ACTOR01 identity; first 12-frame retarget MADE

**USER DESIGN OVERRIDE:** R7 attack was REJECTED. Replaced art authority with authentic LPC whole-body motion pose references plus unchanged approved white-haired green-outfit ACTOR01 identity. Formal GitHub policy `godot_port/docs/authority/FS_TA_R8_LPC_ACTOR01_ART_AUTHORITY_20261121.md` and owner-private Drive policy https://docs.google.com/document/d/1QiSgz3-E6f1ufP7O8CTE5_FNohNe0jAB/edit are already saved, verified and apply before every new round. No substitution of armored LPC art for Actor01. No return to partial R7 pixel twisting.

### Truly executed R8 construction, NOT only analysis
- Downloaded and SHA-checked **entire owner-private P1C LPC source** 42,949,107 bytes / ZIP SHA256 `5fbfc15c36e122d7bd38dcaafe2ca03f53e83330bd72338c1d6be18a2f3de582`; original 11 independently editable slots of `custom:slash_128`, exactly 4 CARDINAL directions × 6 poses × 128 cell. Used source `body_slash_64.png` right-facing hand/foot morphology. Owner-private source https://drive.google.com/file/d/1C0vaqsFkYxfIhxXUK8-0r0raqCdTrkFp/view
- Also downloaded and SHA-checked the 2,201,550-byte **P1 18-motions source composite** SHA256 `e6d57dbb38e86a80001edd676754b4b432d710fd481841d531c181a97f9de0c7`, containing `custom_backslash_128`, slash, halfslash, attack_slash, combat_idle. It is composite evidence, **not** the missing 147 original independent LPC layers. https://drive.google.com/file/d/1HpZ33mefXE2lD0sghYUJoy4a56pfUr2H/view
- R8 builds an entire 12-frame 64×64 one-handed diagonal slash with a new **source-based motion mapping**: neutral, set step, hip coil, raise, high guard, hip drive, acceleration, F7 contact, followthrough, recover, settle, neutral. New poses transform approved white-hair/head+chest and paint an articulated Actor01 green sleeve/arm, select A52 source leg stances and alter facial pixels. Exactly original A52 sword source material/approved face, outfit palette. 3 independent 256×192 RGBA atlases, original A52/R7 untouched. **Artist-authored 45° adaptation**, do not claim LPC supplied native diagonal 45° frames or PixelLab V3 new animation.
- Original A52 Body SHA `a10ea14eddd3173c48a87a31227a6a017ba8092713f6d56f95cc5d82a46fd12f`, Weapon `6d274e0b1c410d1427059abe5cd4e72ae1a75a0bd43a28fc7664afe68c4a560b`, FX `46f02a3c06958a380e8333e86929a69cea7cfd6c7eec55fe616de0b6d9bec73c`; A62 `70a8e6aaddbad052e3ea12fe8def8be90fe8932f89154da3c93da98edfddea1e` verified. Body F0 and F11 identical original A52 neutral; F7 impact FX pixel-exact preserved; F7 is VISUAL ONLY at 0.630 sec.
- Output SHA256: Body `45c564864e38200429ebcfeb6c301ab49af94a43c0547b7ab4c0ab694d7f8ff8`; Weapon `2644df69b66cc44a5c9d600f3afc6ad82109217bfca43d53a6347636bf7beeb8`; FX `110ba1a509686a47e690e254e294c293c71f58672c16c38ace08cd8ea5dbc210`.

### Actual Godot 4.7.2 native + private RAW source proof
- Isolated cloud official 4.7.2.stable.official.ed1daf0bf, Mesa OpenGL 4.5 llvmpipe via Xvfb. **R8 vs R7 both REAL source atlases** from private Drive/local authorized artifact, native SubViewport. 12/12 R7/R8 side-by-side 128×64 GPU pose shots, **67/67 real 60 Hz GPU timeline frames**, exit 0, one F7 visual contact at elapsed 0.630 sec; no battle damage or MP mutation. R7 vs R8 α pixels match CPU source composite in all 12 pose shots, RGB source/native differ 56 pixels total (blend). Not synthetic CI; actual present project main FSBattle combat integration still NOT RUN.
- R8 complete private QA ZIP **93 files, 399,573 bytes, ZIP CRC PASS, SHA256 `a996c145cadbee7199c3a6a205238230e8647805d30b14effb9f897bb5f2a017`** includes 79 original native GPU PNGs, 12-pose montage 1×/4×, 60 FPS MP4, motion GIF, 3 full new layer PNG atlases, source-lock original generator Python (PRIVATE ZIP, not uploaded as code file to GitHub), JSON pose mapping/QA, original 4.7.2 GPU capture GDScript and log. Drive WRITE + folder LIST READBACK confirmed:
  - Body: https://drive.google.com/file/d/1eJwVEyc18xbo5SaygA3_uRa7TXoNv48O/view
  - Weapon: https://drive.google.com/file/d/1mzI76lXZ2QxOj1ftwZrjdHPgguSFMg4K/view
  - FX: https://drive.google.com/file/d/14Bd7Vq8ESZhRzNFrHwPXGW3tTq7i-8eG/view
  - True GPU 4× R7/R8 comparison: https://drive.google.com/file/d/1gOYMZwe5obVGWKzmvfXNp7rnuS2gJzEI/view
  - **FULL R8 NATIVE QA ZIP**: https://drive.google.com/file/d/1l0BLyGjJYzREVdmuDtp1SvekLGEGv4YO/view

### R8 source-and-CI postscript
- The ENTIRE deterministic real-source retargeting Python generator (no private PNG bytes) is now checked into this dedicated GitHub branch: `godot_port/tools/ta_r8_lpc_actor01_retarget.py`, with environment-configurable `TA_R8_INPUT_ROOT` and `TA_R8_OUTPUT_DIR`. GitHub source/code commit `d801208a7ab7f844ec404204e493b7f66ac65ff3`.
- R8 source pose mapping/locked SHA contract: `godot_port/docs/handoff/TA_ACTOR01_R8_LPC_SOURCE_POSE_MANIFEST_20261121.json`. The complete raw source generator itself also remains owner-private Drive at https://drive.google.com/file/d/1AzJR99ZKOtg2BmW991z-XeISjy8aI1UB/view and in the QA ZIP.
- CI workflow added a **synthetic public source-code syntax / 12-frame pose-contract validation** on official Godot 4.7.2 test branch. Triggered run https://github.com/showpei1203/forest-symphony-rmvx/actions/runs/44917155442 ; verify this run's status before claiming CI PASS. The actual private PNG GPU proof is the separate isolated local/cloud real source log in the archived ZIP, not a public GitHub action with licensed sprites.
- R8 text-only generator may be reused from GitHub if the six original/approved private sources are supplied from Drive and verify exact SHA. No user PC writes authorized or performed.

### PASS/HOLD/NOT RUN (do not overstate)
- SOURCE ZIP/hash/license lineage: PASS; **no new paid PixelLab model**, 0 units; LPC data are original 4 cardinal only, 45° must be human-approved. First full 12×64x64 draft: M1 CANDIDATE BUILT. Godot source 79 actual GPU frames plus timeline and 1 contact: M2 NATIVE PASS.
- **S6 USER ART ACCEPTANCE: ART HOLD.** Procedural drawn sleeve/elbow may look too mechanical; body turn/face/45° and foot weight shift still need artistic revision. R7 was rejected and is comparison only. One complete R8 strategy pass, no repeated micro-pixel loops. Do not merge into existing production Actor01.
- Actual FSBattle queue-integrated character playback, M4 second character/animation, PixelLab V3: NOT RUN.
- NEXT MACRO UNIT: artist/skeleton-v3 whole-body repaint from this *specific* verified LPC 12-pose storyboard, not more software-only GPU verification; then actual in-game Godot ACT presentation and owner Art Gate. No user PC writes this round, originals not overwritten.

---


## R8 NEW USER OVERRIDE｜LPC skeleton x approved ACTOR01 identity (2026-11-21)

**This takes priority over R1-R7 methods and replaces their procedural-pixel-rotation as the default.** The current user specifically rejected R7 and requested true LPC original paper-doll whole-body motion reference while preserving the already approved white-haired, dark-green ACTOR01 art, face, and one-handed sword identity. Original LPC 11 layer 24 frame archive and 18-animation composite archive were actually downloaded and source ZIP SHA verified. They have four CARDINAL directions only, not preapproved 45 degree frames. Never say LPC has true 45 degree native slash; translation to approved 3/4 is an ART gate.

**The formal rule is now in:** `godot_port/docs/authority/FS_TA_R8_LPC_ACTOR01_ART_AUTHORITY_20261121.md` and the same owner-private Drive document https://docs.google.com/document/d/1QiSgz3-E6f1ufP7O8CTE5_FNohNe0jAB/edit . Scope only T-A, never rewrite other workstreams.

**P0 physical acting:** full foot stance, hip yaw, torso/shoulder turn, elbow, wrist, head/eyes, face and one-handed sword in one connected 12-frame action; no more motionless legs or only-weapon wrist arc. **P0 source:** authentic LPC `custom:slash_128/right`, `custom:backslash_128/right`, normal slash/backslash visible full-pose reference; 11 independent original slots verified for `slash_128` ONLY; other LPC motions have composite source, not a claimed independent 147-layer copy. User-approved Actor01 identity always wins over LPC costume/shape. Godot 4.7.2 F7 visual 0.630s and 70ms hitstop metadata unchanged. 12x64 RGB pixel art Body/Weapon/FX atlas256x192, SHA/permissions traced and original unchanged. Private sprites and QA Drive only; source/policy code GitHub; no user PC.

**Status at this transition:** R7 ART REJECTED BY USER. R8 policy: SOURCE VERIFIED. R8 retargeted new ART: IN PROGRESS / NOT YET APPROVED. No new PixelLab v3 job claimed. Future Handoffs must give actual image/Godot 1x evidence and source-based pose map; engine-only PASS never means ART PASS.

---


## R7 | 2026-11-21 | Internet-referenced full-body overhead sword strike & facial acting (LATEST)

User rejected R6: face not expressive and backswing not high enough. R7 changes the COMPLETE 12-frame attack candidate, not just a single-pixel detail. T-A branch only; retains unmodified A52 originals and R6 candidate in Drive/GitHub.

Technique / animation sources studied:
- HEMA Roof / Vom Tag high guard (sword raised above head or shoulder): https://www.hema101.com/post/beginner-s-guide-to-fencing-with-the-longsword
- Kendo swing shoulder/elbow/wrist, blade tip arc: https://kendojidai.com/2021/02/01/shinzato-chikano/
- Kendo leg/back/shoulder power transfer: https://kendonotes.wordpress.com/2022/05/16/time-sequence-breakdown-of-the-small-men-uchi/
- Pixel sword anticipation / impact / followthrough: https://www.slynyrd.com/blog/2018/9/8/pixelblog-9-melee-attacks
- Game animation follow-through and expressive head: https://www.gamedeveloper.com/production/the-12-principles-of-animation-in-video-games
Reference adaptation is to Actor01's one-handed 45-degree 3/4 fantasy sword, not literal 2-handed Kendo technique.

REAL DELTA:
- F1..F3 raises hand + elbow progressively, F4 REAL HIGH GUARD. F4 hand target (50,19) versus R6 approximate y37 (18px higher). Actual R6 F4 source sword top y15, R7 pixel top y5 (10px upward). F5 lowers into F6..F8 original R6 full-body forward cut, F7 original A52 FX contact preserved.
- Facial acting anchored to actual approved face-skin pixels: F1-F3 focus, F4-F5 clenched teeth, F6-F8 exertion/open mouth, F9-F10 breath recovery; F0/F11 exact neutral. Face pixels actually differ across all F1..F10 (10/10), but 1x emotional readability still ART HOLD.
- Right shoulder/elbow/hand geometrically linked, independent original A52-sourced sword recolored by NONE, rigid pivot-rotated and reattached. No extra fake FX stripe over white hair; no cut edges. Feet Y51..63 exactly unchanged. Three independent 256x192, 12x64x64 atlases.
- Source SHA locked reproducible Python implementation: godot_port/tools/ta_actor01_attack_r7_high_guard_expression.py, taken by authorized Google Drive raw-file fetch, no private raster image committed to GitHub.
- This is procedural pixel-art source reposing based on already genuine A52/R6 model sprites, NOT fresh PixelLab Text v3/Skeleton v3 generation. New job NONE, actual new model spend 0.
- True PRIVATE original-source Godot 4.7.2 60Hz GPU capture PASSED 181/181 native 64px PNGs; Xvfb + Mesa OpenGL4.5 llvmpipe. First standalone --headless Dummy GPU failed at tick0, fixed with Xvfb OpenGL. Rig source F7 0.63sec timing metadata untouched. Full real FSBattle ATB queue scene NOT RUN.

SHA256 outputs:
BODY fe38faefe88ffc131368e6e6a902dc502ae94e494802554b51274b3b4e365f92
WEAPON 3a09aaaa82fff6f597150afcc5f7131d91437d011a96a3b3efb2dc9a64502dfd
FX ab805496de7fdab088a01458e4825f28afae868ba9e4650464086a29cbdf196a

Drive original-private assets (upload READBACK):
- BODY https://drive.google.com/file/d/1CjCqaUJqowbHrCiG-A7IlyGbKgAsczbr/view
- WEAPON https://drive.google.com/file/d/1_g-NYxe2aJqzZMx5JAGh6pC5c9KF0TZo/view
- FX https://drive.google.com/file/d/139TYJBkVoBykJBQlWojxLMdnHSRW6eLI/view
- source-locked reproducible Python source https://drive.google.com/file/d/1Md9B0fa-hBlTuyPsXe1FlboJbUbEupLB/view
- 12 frame original-source native 4x PNG comparison https://drive.google.com/file/d/1XBdSCdiEvqiZOV0AcPhjugJs7TG7V59u/view
- Synchronized R6 versus R7 true native 60 FPS MP4 https://drive.google.com/file/d/1MJfB_3d2sRLr9kN8te_aM86EOxg8iBkj/view
- Synchronized native action GIF https://drive.google.com/file/d/1HTlvrrPe5th7ZDkE-mAZQGPbQSykMvpc/view
- FINAL private 195-file native source/frames/source code/QA ZIP https://drive.google.com/file/d/1RLpMnw_RwgCq3pBNbaI9CvUN8fPV82hn/view
- FINAL ZIP SHA256 ea689fe622e03cb8092f43596e67a9082c3b4d82d41112fd13ef6f4f6d462569 CRC PASS.

GATES: source SHA/provenance PASS; real Godot 4.7.2 181/181 GPU PASS; geometric high-guard/expression pixel deltas PASS; actual user ART HOLD, 1x face subtle; integrated full battle NOT RUN; second sample NOT RUN. Original A52 untouched. Next full unit: owner 1x full animation art judgment, model-based Skeleton v3 if connected to improve naturalness, then actual FS battle ACTION playback integration with source authority kept.

---



## R6｜2026-11-21｜修復「只有劍動、頭與軀幹不動」根本缺陷（當前最新）

**TARGET:** T-A / ACTOR01. **M1:** complete ATTACK12 articulated-candidate. **M2:** genuine Godot 4.7.2 private-source 181/181 GPU frames PASS. **M3:** ART HOLD, requires whole-action art review and possibly genuine Skeleton V3 frames. **M4:** other motion/character NOT RUN.

### User correction is the new blocking design authority
User identified the actual old systemic defect: the A52 12-frame attack primarily moved arm/weapon, while white-haired ACTOR01 head, shoulder and chest stayed nearly locked. Earlier R3-R5 invested in run/gpu testing while silently reusing this flawed ATTACK source. STOP accepting technically runnable but still static-torso attack as success.

### Implemented this round
- Constructed new R6 **entire 12-frame ATTACK** in an isolated working area, not just single F7 pixels. Each frame uses original approved A52 artist-authored pixels but reposes head/shoulder/chest over waist-anchored nearest-neighbor articulated warp. Windup F1-4 backward, F5 transition, F6-F8 forward head-shoulder-followthrough, F9-11 recovery. No new face, no change to actor ID, original equipment, 3/4 camera or base art.
- Added source weapon wrist-following shifts and fixed **source-existing detached late recovery sword F8-F10**. The actual A52 F7 FX is unchanged. RUN continues to use previous separate R5B candidate. Original A52 originals are unmodified, with source SHA locks. No PC repo, no edits to other branches or gameplay damage authority.
- New public GitHub exact-source-locked **R6 generation script + static-head/chest regression gate**, with dedicated CI hook. The static geometry gate is *necessary*, not user ART approval. The full Python production script and authentic native QA source are also bundled in private ZIP.
- Full Godot 4.7.2 60Hz **R5B RUN→R6 ATTACK** original-source timeline with **181/181 native GPU readbacks EXIT0**. A52 original GPU-vs-R6 GPU side-by-side slow GIF and 60Hz MP4 are included; both Godot, not a composite CPU substitute. Existing F7 0.63 sec frame index and combat source authority remain unchanged. Actual integrated combat FSBattle queue still NOT RUN.

### Verified R6 source and artifacts
- Original UNMODIFIED approved A52 ATTACK Body SHA256: a10ea14eddd3173c48a87a31227a6a017ba8092713f6d56f95cc5d82a46fd12f
- Original A52 weapon SHA256: 6d274e0b1c410d1427059abe5cd4e72ae1a75a0bd43a28fc7664afe68c4a560b
- Original A52 FX SHA256: 46f02a3c06958a380e8333e86929a69cea7cfd6c7eec55fe616de0b6d9bec73c
- R6 new Body candidate SHA256: 573a1a707bee819408e3e75c24a07387dbb56e56ab172a04f9d36943c3b3e53d
- R6 new Weapon candidate SHA256: 47d0623084372068f38f30ceedf3cefe232b8a41927f90c38604af43b54755b6
- R6 FX independently layered SHA256: ab805496de7fdab088a01458e4825f28afae868ba9e4650464086a29cbdf196a
- All three 256×192 RGBA, 12×64×64, Body/Weapon/FX. F0/F11 exact original poses, feet y51..63 100% unchanged.
- At original A52 F7 / presentation time 0.630s: **293 head-region changed pixels** in y14..31; **260 torso-region changed pixels** y32..44; **567 total body changed pixels**; **0 changed feet pixels**; F7 approved A52 attack FX unchanged. Whole original F7 head centroid moves approximately 4.478 pixels and chest centroid 1.308 pixels. Geometry change proves the old static head/torso defect was addressed, NOT art naturalness.
- F8/F9/F10 original A52 detached recovery sword fixed with -3/-2/-3 px source-blade retarget; 12/12 frame source body/weapon contact when weapon is visible (10 weapon-on frames) by alpha overlap. F0/F11 no drawn blade as in original.
- Stage: **R6 candidate from original A52 procedural articulated torso/head rotation / vertical squash / shoulder twist**. Not a new PixelLab image generation; NOT an actual new skeleton-authored frame. Price/spend 0. R5B RUN remains separately ART HOLD; no changes to original A52, main, or phase1 battle.
- **Real source Godot 4.7.2**: Official executable 4.7.2.stable.official.ed1daf0bf, native OpenGL 4.5 Mesa llvmpipe, 181/181 60Hz frames EXIT0, comparing A52 original GPU versus R6 candidate GPU at exactly same action ticks. This is standalone source-private engine QA, NOT full integrated FS ACT/ATB gameplay.
- Godot R6 QA ZIP **196 files, 813,320 bytes, ZIP CRC PASS**, containing 181 genuine native PNGs, the 60fps A52-vs-R6 comparison MP4, slower original/modified native GIF, 1×/4× comparison, private source manifests, detailed verification JSON, logs and generation script. SHA256: 82998fac77a77eaa5894f4625c0a1dfadf72c01f50db84f3c258f550dd303f0d .
- Private Drive ZIP: https://drive.google.com/file/d/1OL6d8d8vzemJmPaDxERaxGc1l3KZd5wa/view
- Direct private Drive slow original-vs-new real Godot GPU GIF: https://drive.google.com/file/d/1DiltvPJCGjQgJtKBBPFIQTobvXULedk0/view
- Private 4× original-vs-new keypose comparison PNG: https://drive.google.com/file/d/1zaxPU7UY0GHA3l4TRqj7k9djVXX0A-AE/view
- Private R6 Body: https://drive.google.com/file/d/1ukhU0eg3L__ZX6gvmx6tx-UGIG9vWm0W/view
- Private R6 Weapon: https://drive.google.com/file/d/1EPKsnCVOjYSq2syRdloG4HIVmEZ9fx2w/view
- Private R6 FX: https://drive.google.com/file/d/1gZcS4kWCIdEcKVT7otttCRDPxWjgUVdb/view
- Reproduction generator in public text-only GitHub: godot_port/tools/ta_actor01_attack_r6_fullbody.py, source SHA-locked. New regression gate: godot_port/tools/ta_actor01_attack_body_gate.py; must block static-head/static-chest instead of treating engine frame count as animation quality.
- **VISUAL ART HOLD** until original identity/proportions, deliberate rotation, sword followthrough, upper/lower torso silhouette and 45° angle are reviewed. A procedure modifying 293+260 pixels is a necessary geometric advance, NOT a sufficient full-body high-quality sprite-sheet art PASS.

### Current independent gates
- Original A52 SHA and R6 source actor identity, 12×64×64 sprite format, head/torso actual changed-pixel QA, feet pivot stable, legal original weapon and effect layers: **PASS as candidate geometry**.
- Real staged R5B RUN + R6 ATTACK Godot 4.7.2 native 181/181 GPU capture: **PASS**; GPU alone never means good animations.
- Public GitHub automated head/torso regression: **pending until R6 CI conclusion checked**.
- Art Gate: **HOLD**, because per-pixel nearest-source rotation can still visibly deform head/torso or not have authentic hand-drawn twist. User visual approval NOT RUN. A52 remains fallback, do not promote R6 to official canonical sprite yet.
- PixelLab v3/Skeleton v3 new job: **NOT RUN**. API connector unavailable; no fabricated model job or price.
- NEXT COMPLETE UNIT: evaluate R6 full animation **as a whole** with approved ACTOR01 45° reference. If pose warp is judged artificial, author a complete **full-body 12-frame Skeleton V3 sequence**, then new real native gameplay ACT animation QA; stop revisiting leg-run/weapon-tip polish instead of actual full-attack posture.

---


## R5B｜2026-11-21｜完整 RUN12 原圖重編＋A62 中立步態橋接＋181/181 真 Godot 4.7.2 GPU（目前最新）

**TARGET:** T-A ACTOR01. **M1:** New full run candidate R5B created and separately preserved. **M2:** Standalone owner-private R5B 60Hz real-source GPU proof PASS. **M3:** ART HOLD; natural gait and in-game FSBattle remain NOT RUN. **M4:** Second different character/action NOT RUN.

### REAL delta since R4
1. Examined actual original A35 8-frame source: A35 F6/F7 had earlier ART HOLD with exaggerated stride. **R5a** regenerated all 12 by retaining authentic F0-F5 + 6 code optical frames, but direct F5→F0 transition had **86 alpha silhouette difference pixels**, worse than R4 original seam **20**. R5a was **REJECTED as a gait loop**, not promoted.
2. Changed the **complete-loop strategy** to **R5B**: 6 UNMODIFIED A35 original real PixelLab poses F0..F5 + 1 original approved A62 IDLE neutral in the foot-switch portion + 5 CV2 nearest-source-color algorithmic in-betweens. Output Body 256×192 RGBA 12 UNIQUE poses, weapon from original A52 F5 12 rigid hand-targeted original blade (independent layer), RUN FX empty by design. **Still not new PixelLab creation**. R5B seam alpha silhouette delta **62** vs original R4 **20**, so its continuity isn't approved! There may be an unnatural standstill beat around A62; ART HOLD.
3. Original A52 ATTACK12 six private inputs preserved SHA exact. New self-contained deterministic source-locked rebuild tool: godot_port/tools/ta_actor01_run_r5b.py. Anti-source-swap SHA tests, 12 independent frames. R5B real native GPU capture script: godot_port/tests/capture_ta_actor01_r5b_private.gd. These T-A-only code files and CI trigger added without modifying main, phase1 gameplay, T-B or T-C.
4. Actual owner-private **Godot 4.7.2 stable official** + Xvfb Mesa llvmpipe GL compatibility rendered **181/181 native 64×64 PNG frames** with R5B RUN x2 followed by unchanged A52 ATTACK. 24/24 distinct (motion,frame) pairs. Owner-source native RUN GPU vs Pillow source composition **0 RGBA pixel mismatches** across 12 unique frames; ATTACK **0 alpha pixel mismatches** and **59 RGB composite mismatch pixels** across 5 of its 12 unique frames, matching R3 known FX blending. This proves R5B renderability; time sequencing was **standalone source-based playback**, NOT the actual FSBattle live ACT queue.
5. Engine CI: link to current workflow run https://github.com/showpei1203/forest-symphony-rmvx/actions/runs/44872901830 ; **check its actual conclusion before claiming CI PASS**. The owner's original private GPU capture was independently executed, EXIT0, not public CI. Do not publish original PNGs in public GitHub.

### SOURCE SHA / MANIFEST
- A35 RUN8 original PixelLab: ec0c7a59fb5983f13b1b3385323218edf0e77c23890db074c18c6e114e74408b
- A62 approved idle (bridge): 70a8e6aaddbad052e3ea12fe8def8be90fe8932f89154da3c93da98edfddea1e
- A52 original sword: 6d274e0b1c410d1427059abe5cd4e72ae1a75a0bd43a28fc7664afe68c4a560b
- R5B new Body 12 frames: 122f306454157084115b8348d3c4b6af7aceadbe096b64a3bd28557e5ea34027
- R5B new Weapon 12 frames: c829788d1ffe309488a9be6f9d8d937932b5b9fb82d89a12e192770a82dd68cd
- R5B RUN FX transparent by intentional design: ef58c9f85c4dd5bf843466dffb5c06114c7286fa4d11f19191367e468799e2a7
- A52 attack Body/Weapon/FX source unchanged from R4. Official build uses source PixelLab generations from historical A35 and A52; this round new PixelLab Animate Text v3 / Skeleton v3 **NOT RUN**. New paid job NONE, cost 0.

### PRIVATE owner-cloud artifacts, upload + folder readback verified
- R5B actual Godot 4.7.2 continuous 60Hz MP4, directly viewable owner-private Drive: https://drive.google.com/file/d/1OUi9zMAseCKKYnk1yyN1yGH0SOmriVuP/view
- R5B original PNG Body: https://drive.google.com/file/d/1ftppVAF6LGb-0R9u0AR1qqXbma9M_muw/view
- R5B original PNG Weapon: https://drive.google.com/file/d/11kEvmrDbMe__OncpMdXx7GNh7uJdOVvO/view
- R5B 24-frame native 4× PNG storyboard: https://drive.google.com/file/d/1DTlmHDumz1EpPmhQkkYPEEfAZvGWGL0y/view
- R5B **full actual QA ZIP** (193 entries, 181 GPU frames + 60fps MP4 + 30fps GIF + logs + standalone source code + SHA manifest, CRC PASS): https://drive.google.com/file/d/1iGvTqTxRpyHY--TgXdAoeRt5iOHvNpAq/view . Local ZIP SHA256 1e1d5caacfd1afc7ddd119e134017e288c26ce1d4299e76d6cf46a9877822651 .
- Folder readback: https://drive.google.com/drive/folders/1Di5InlU4yuiFMsMzcHw21YPiqTKLUmeT . Original, approved A52 assets are retained in original private Drive locations. No user PC project or file touched.

### SEPARATE QA GATES and NEXT MACRO
- **SOURCE SHA PASS**; 12 unique frames and separate Body/Weapon/FX, 256×192 dimensions PASS.
- **Standalone private owner-source Godot 4.7.2 GPU PASS 181/181**, with nonzero ATTACK FX RGB blend differences transparently recorded.
- **ART HOLD**: the new complete-loop strategy replaces bad A35 F6/F7 but R5B neutral bridging may stop running and has 62 silhouette seam pixels, so it does NOT count as a corrected professionally approved RUN12. PixelLab generation API not connected, no fresh model-backed 12-frame run created. The user's final visual approval NOT RUN.
- **Actual Godot FSBattle ACT queue + this new R5B** NOT RUN, do not conflate standalone playback and battle integration.
- **NEXT_MACRO_UNIT:** stop source-image optical-flow redesign now. Using a connected, credentialed PixelLab Animate Text v3/Skeleton v3 route, make a genuine independent 12-frame left-right alternating cycle from approved A62, preserving identity, separate original A52 sword and 45° angle; one whole candidate -> Godot source GPU native -> final human ART gate. If no PixelLab provider available, mark the blocker, do not falsely declare new generation or endlessly repeat mid-frame arithmetic.

---

## R4 2026-11-21｜真實原始素材 60Hz 連續 Godot 4.7.2 渲染（最新）

**TARGET T-A ACTOR01. M1=complete candidate; M2=isolated real-source full-motion native proof PASS; M3=ART HOLD; M4=NOT RUN.**

### REAL DELTA
- New Godot actual sequence controller: godot_port/scripts/animation/FSTAActor01ContinuousShowcase.gd . A standalone scene at godot_port/scenes/ta_actor01/TAActor01ContinuousShowcase.tscn allows 12-frame RUN for two complete loops, then preserved original A52 ATTACK12. Three Body/Weapon/FX layers. Source exact private SHA locks. No gameplay HP/MP or battle queue authority mutation, no changes to T-B/T-C/main/VX/A52.
- Synthetic native Godot 4.7.2 CI, including full RUN x2 → ATTACK, one-shot visual contact at F7 / attack-local 0.630sec, cancel, big delta: **PASS** https://github.com/showpei1203/forest-symphony-rmvx/actions/runs/44837631706 . Code commit f6136606a50457158139d0bd174d21cd0caf7adf.
- Actual private owner-source native Godot capture was executed SEPARATELY in isolated cloud using official Godot 4.7.2 and Mesa llvmpipe OpenGL 4.5: **181/181 PNG** 64×64 real rendered frames, 60Hz deterministic stepped 0...3.0sec, both motion frame IDs 0..11 seen. Real six original/candidate private 256×192 PNG inputs SHA verified, no private images uploaded to GitHub.
- RUN loop x2 → ATTACK at first 60Hz capture t=1.933333sec; ATTACK completes at t=2.983333sec. Original F7 presentation contact emits ONE event exactly 0.630sec into attack; first 60Hz frame observation at global 2.566666sec, tick154. This is one stable single presentation clock, not proof of full live FSBattle queue choreography.
- True GPU pixels vs original CPU alpha composites: **0 alpha mismatch pixels / 181 frames**, 382 RGB blend differences total (attack FX overlays). Do NOT claim exact RGB equality. User-approved art remains ART HOLD.
- Exact source SHA: RUN Body fab73bc51109ad0b896333899c82ff80a7f5340d0ee25e4d0f7e94f6fd9f0bfb; RUN Weapon ff3be6c132da2d8ac285ef60db48be195549b155f22ea5ac490c86a85f120eb7; RUN FX ef58c9f85c4dd5bf843466dffb5c06114c7286fa4d11f19191367e468799e2a7; ATTACK Body a10ea14eddd3173c48a87a31227a6a017ba8092713f6d56f95cc5d82a46fd12f; ATTACK Weapon 6d274e0b1c410d1427059abe5cd4e72ae1a75a0bd43a28fc7664afe68c4a560b; ATTACK FX 46f02a3c06958a380e8333e86929a69cea7cfd6c7eec55fe616de0b6d9bec73c.
- Source-locked private capture script: godot_port/tests/capture_ta_actor01_continuous_private.gd. Capture proven at real source, unlike public synthetic CI.

### VERIFIED CLOUD ARTIFACTS
- Private Drive ZIP **181 native PNG frames + timeline JSON + actual source 60fps MP4 + annotated 4x GIF + QA + Godot logs + reproduction scripts; ZIP CRC PASS**: https://drive.google.com/file/d/1W7WHwgtAGFKaRE2RR_SPdWV4AKf3rOxk/view
- 60Hz native selected frames with RUN loops & F7 contact at tick 154, owner-private QA: https://drive.google.com/file/d/1LBFpHdDNE7MHVFbXBeFYNEbT_skqIeDv/view
- Private folder: https://drive.google.com/drive/folders/1Di5InlU4yuiFMsMzcHw21YPiqTKLUmeT . Upload/readback verified. No user PC asset repository.

### GATES / IMPORTANT LIMITATIONS
- SHA provenance, 12-frame atlas/independent layers, true GPU render 181/181, standalone full-motion timing and once-only F7 0.630sec **PASS**.
- Formal existing FSBattle ACT action queue control and integrated game battle: **NOT RUN**. The source gameplay branch already contains FSBattleActor01Presenter; read-only observed, deliberately not overwritten to avoid conflict.
- A35 original RUN F6/F7 alternating boot stance remains **ART HOLD**, four optical-flow inbetween frames do not constitute new model art. User ART acceptance NOT RUN.
- PixelLab Text v3/Skeleton v3 new job **NOT RUN**, model charge **0 new units**, no fabricated job. M4 second character/motion **NOT RUN**.
- NEXT MACRO UNIT: genuine PixelLab v3 or Skeleton v3 FULL corrected RUN12 grounded in approved white-haired 45-degree Actor01 and A52 sword; after visual validation, source-based active FSBattle queue hookup and owner ART acceptance. Do not waste loops on individual pixel polish.

---

## R3 2026-11-21｜私人真實原圖 Godot 4.7.2 Native GPU PROOF（最新）

### REAL DELTA (not mocked)
- GitHub public CI downloaded the exact official Godot 4.7.2 stable binary; engine-only artifact run: https://github.com/showpei1203/forest-symphony-rmvx/actions/runs/44833614643
- Godot executable was securely copied to an **isolated cloud execution container**, verified version 4.7.2.stable.official.ed1daf0bf. No user PC asset repo used.
- From owner-private Drive, the actual approved A35-derived RUN Body, R2 A52-weapon-retarget RUN Weapon, transparent RUN FX by design, and unchanged A52 ATTACK Body/Weapon/FX were separately staged. All six 256x192 source PNGs and SHA hashes verified before render.
- Native renderer: OpenGL 4.5 / Mesa llvmpipe software GPU, Godot 4.7.2 official. 24/24 **actual private source** rendered 64x64 PNGs (12 RUN + 12 ATTACK), process EXIT0.
- GPU vs alpha-composite original PNG comparison: **RUN 12/12 all 0 RGBA pixel mismatches**; ATTACK 0 alpha mismatches over all 12 frames, only **59 RGB pixel differences total** in 5 frames (F5-F9), concentrated on FX overlaps; do not incorrectly claim zero RGB mismatch for ATTACK.
- Source-oriented native capture tool committed: godot_port/tests/capture_ta_actor01_private_source.gd; requires the six private PNG assets to be staged, fails closed without them. Does not expose source PNGs to GitHub. See private QA ZIP including 24 native frame PNGs, native 4× animations, source SHA/metrics JSON and native GPU log.
- **Owner-private QA ZIP (readback verified):** https://drive.google.com/file/d/1iNuBTTvC0Zyfs3yHp1Lovobu8vnMU0CF/view
- GPU RUN 1× Atlas: https://drive.google.com/file/d/13M9gUrwemvWTbYEQTXRKUEajZ_CJTTcl/view
- GPU ATTACK 1× Atlas: https://drive.google.com/file/d/1k4U4YffBJCeeGAC4fU6a4UGwqr6hb7KH/view
- Native 24-frame comparison at 2×: https://drive.google.com/file/d/18NRzyFQNEdLbRQqyzyZM17eM0ds1jOPW/view
- Native 24-frame comparison at 4×: https://drive.google.com/file/d/1qBH5X8t5zUY8gMxkqn1-xcnMpGCsK-9K/view
- Attack F7 4× GPU-vs-CPU pixels: https://drive.google.com/file/d/1Ro1jsX8wV5lu89276aDNZtoEp5VvbXWi/view

### QA UPDATED, 3 gates kept separate
- Source SHA / format / RUN Weapon 12/12 connected: **PASS**.
- Official Godot 4.7.2 **real private asset 24/24 native frame GPU rendering: PASS**, with 59 Attack FX RGB-blend mismatch pixels duly recorded. The original public native rig timing CI remains PASS (run 44833193171); that CI uses synthetic textures.
- Original approved private asset **continuous live runtime through the actual FS gameplay scene**: **NOT RUN**. This standalone proof intentionally steps 24 frames, rather than proving in-game ATB choreography and full frame-rate timing. Attack presentation F7 t=0.63sec and 70ms Hitstop had been tested in rig CI but not revalidated with private assets under actual gameplay.
- **ART: HOLD**. RUN A35 F6/F7 known pose defect and optical-flow-inbetween motion semantics remain; real pixel render cannot magically correct running motion. The user has not approved the 1× full loop.
- New PixelLab V3: **NOT RUN**; new job NONE; new model spend 0. Original A52 ATTACK artwork unmodified.
- M4 second fresh sample **NOT RUN**.
- Next macro unit: full 12-frame run newly produced or corrected with genuine PixelLab V3/Skeleton V3, correct alternating legs and approved sword, then validate full continuous in-engine gameplay motion and 0.63sec attack marker with authentic sources, ART approval. Do not return to one-pixel fixes.

---

## 2026-11-21 R2 最新增量｜完整 12 幀 RUN 持劍候選

**狀態：M1 完整候選已補齊 Body/Weapon/FX，M2 Godot ENGINE PASS，ART HOLD。**
R1 武器為透明佔位的記錄在下方保留作為歷史；R2 已有原始 A52 真實長劍素材之 12 幀獨立 Weapon atlas。

- RUN Body 沿用 A35 8 幀真實 PixelLab 素材，加 4 幀光流補間，SHA256：fab73bc51109ad0b896333899c82ff80a7f5340d0ee25e4d0f7e94f6fd9f0bfb
- RUN Weapon：A52 真實 PixelLab 長劍 F5 原樣平移（不重新繪畫或生成），對齊 12 幀的握劍 hand anchor；來源 A52 Weapon SHA256：6d274e0b1c410d1427059abe5cd4e72ae1a75a0bd43a28fc7664afe68c4a560b；新圖 SHA256：ff3be6c132da2d8ac285ef60db48be195549b155f22ea5ac490c86a85f120eb7。
- RUN FX 獨立透明是因為跑步時沒有攻擊特效，並非缺少武器。FX SHA256：ef58c9f85c4dd5bf843466dffb5c06114c7286fa4d11f19191367e468799e2a7。
- 全部 12/12 影格武器有可見像素，12/12 武器和人物 alpha 區域重疊；重疊像素分別為 12、8、13、10、11、28、30、17、16、11、11、11；全部武器沒有裁切或碰邊。
- 已把方法寫成來源 SHA 鎖定的可重用建構器：godot_port/tools/ta_actor01_run_weapon.py。相同原圖重新跑出完全相同武器 SHA256；原圖更換即拒絕。
- 新 Godot 4.7.2 FSTAActorMotionRig 增加 Body/Weapon 不可為全透明的防呆驗證；RUN FX 可空。專屬 GitHub Actions 原生 + Python mock self-test 成功：https://github.com/showpei1203/forest-symphony-rmvx/actions/runs/44833193171
- **驗收界線**：真實 PNG 來源、格式、武器接觸幾何已核對；公開 CI 只驗證 synthetic atlas 的 Godot engine，不代表真正私人素材 GPU 1× 動態渲染通過。A35 F6/F7 的腿部美術問題尚未解除；ART HOLD，M4 NOT RUN。
- 這輪 PixelLab Animate with Text V3／Skeleton V3 均 NOT RUN；新模型 job NONE，新增費用 0；A52 ATTACK 原始 12 幀保留不動。
- **下一個大單位**：一次生成或骨架修復 RUN12 完整換腳／原武器整組，接入 Godot 私人 6 PNG，產生真正 1× GPU 動態 QA，再評估 ART Gate，不修零碎單影格。

私人 Drive 素材 / QA（均已 upload + list/readback）：
- https://drive.google.com/drive/folders/1Di5InlU4yuiFMsMzcHw21YPiqTKLUmeT
- RUN12 R2 Weapon：https://drive.google.com/file/d/1zSNUKTpGR5FXd8ni1RXtdLmspILHD-cU/view
- RUN12 R2 FX：https://drive.google.com/file/d/1CpTeXJFvGcZgDG6hy-mLIwUdKNEXrrVG/view
- 1× 對照：https://drive.google.com/file/d/1y1qXJeLuzaS6dGSOcbDRE5iVHZuBuOzB/view
- 3× 對照：https://drive.google.com/file/d/1xplRRIJtrTkDUtwiMLzKIK7Tjr4KMBYt/view
- 合成畫面 QA（非遊戲素材）：https://drive.google.com/file/d/1vuJGkQoBGYALtOh2i06Ci2KlaX_5_PFm/view

---
Updated: **2026-11-21 Asia/Taipei**. Owner: T-A character/motion branch.

**TARGET:** T-A / ACTOR01, 45° 3/4 battle-view white hair. **STAGE:** M1 real 12-frame candidate + M2 runtime-engineer wiring; M3 blocking artwork remains. **STATUS:** ART_HOLD (NOT VERIFIED_PASS).

## BASELINE
- Repository: `showpei1203/forest-symphony-rmvx` dedicated branch `feat/fs-pixellab-ta-actor-20261121`.
- Source A62 original approved idle SHA256 `70a8e6aaddbad052e3ea12fe8def8be90fe8932f89154da3c93da98edfddea1e`.
- A35 PixelLab RUN 8 source SHA256 `ec0c7a59fb5983f13b1b3385323218edf0e77c23890db074c18c6e114e74408b`.
- A52 real PixelLab Skeleton V3 original Body SHA256 `a10ea14eddd3173c48a87a31227a6a017ba8092713f6d56f95cc5d82a46fd12f`; original A52 job `094a45f9-c279-4c06-94e4-a1708a13daac`; original Handoff https://docs.google.com/document/d/1D1n1NSHW4xQS_vhkq79BkxMZr_V5xvKe/edit .
- No A54 newer source found via this round's accessible Google Drive/GitHub search; no unverified override of A52.

## DELTA: what was actually done
1. Read original approved A62 / A35 RUN / A52 ATTACK Body, Weapon, FX bytes from private Drive; computed raw sha256 and inspected candidate motion sheet.
2. **RUN12 candidate atlas** produced from actual A35 RUN8 plus 4 algorithmic optical-flow in-between frames; confirmed 12 different image frames at 64×64 and 256×192. A35 original leg exchange is visible. This is **not a new PixelLab model result**.
3. Kept existing A52 **ATTACK12** original source exact, including distinct Body/Weapon/FX, F7 at 0.63 sec and 70ms hitstop metadata. No already-passed old animation was overwritten.
4. New public *Godot 4.7.2* rig: `godot_port/scripts/animation/FSTAActorMotionRig.gd`, 3 separate sprites, 12-frame RUN and ATTACK timing and fail-closed cloud private atlas loader. Isolated `TAActor01Preview.tscn` + script to play RUN/ATTACK with staged private Drive files. No change to damage, map, old ATB, VX or main.
5. Dedicated CI regression in `.github/workflows/fs-ta-actor.yml`; 4.7.2 official download + headless engine tests, no owner-private images inside public CI.
6. Motion manifest in `godot_port/docs/handoff/TA_ACTOR01_MOTION_CANDIDATE_MANIFEST_20261121.md`, failure log in `godot_port/docs/handoff/TA_ACTOR01_FAILURE_LOG_20261121.md`.

## ARTIFACTS (PRIVATE GOOGLE DRIVE, verified cloud readback)
- Folder: https://drive.google.com/drive/folders/1Di5InlU4yuiFMsMzcHw21YPiqTKLUmeT
- RUN body real candidate: https://drive.google.com/file/d/1_iP5j4LRtPXyd-VKpmDiotmlr-Z7_ziX/view
- RUN Weapon placeholder: https://drive.google.com/file/d/1377yLyqjLh8a5T8jnmhWIxrVdX3HbLLs/view
- RUN FX placeholder: https://drive.google.com/file/d/1p2878CC0FXnHQSR8exER_YJPVwgKH5k9/view
- 12+12 storyboard: https://drive.google.com/file/d/1tmdxXfHbt5gPyROa48kXrTWgu2PhmWfF/view
- A52 original Body/Weapon/FX remain only in their previous private Drive location.
- Source SHA256 and requested staging filenames: [Motion Manifest](TA_ACTOR01_MOTION_CANDIDATE_MANIFEST_20261121.md).

## PIXELLAB
- 2026-11-21 `Animate with Text v3`: **NOT RUN**. `Skeleton v3`: **NOT RUN**. API/model job: **NONE**. New model expense: **0**, no invented price.
- Existing A52 Skeleton V3 paid 3.0 units already completed Nov 16, **not today's expenditure**.
- Cause: available connected tools do not expose PixelLab generation API or authenticated provider action. Never call offline optical flow "real PixelLab" generation.

## QA gates, do not conflate
- **SOURCE SHA / IMAGE FORMAT:** PASS on input PNG SHA and candidate atlas 256×192 / 12 distinguishable cells. Approved source identity preserved in source selection; candidate full animation visual remains HOLD.
- **NEW GODOT ENGINE RIG (synthetic in-memory atlas):** PASS in official GitHub Actions Godot 4.7.2 run https://github.com/showpei1203/forest-symphony-rmvx/actions/runs/44830768516 : layers, loop, F7 0.63 contact once, cancel. This runner was from first rig commit. The **preview scene + rig** follow-up official Godot 4.7.2 native run also PASSED: https://github.com/showpei1203/forest-symphony-rmvx/actions/runs/44831183948 (fresh editor import + scene resource import + 12-frame layered rig/timing). This continues to use **synthetic/in-memory test textures**, NOT real private Drive art.
- **GODOT NATIVE REAL PRIVATE PIXELS:** NOT RUN (no authorized private Drive-to-runner staging); original A52 prior proof does not count as new T-A candidate art proof.
- **ART:** HOLD: A35 F6/F7 remains suspect, four newly interpolated in-betweens need whole-motion review, RUN has no validated equipped sword, 12 distinct frames is not same as 12 valid run poses; ATTACK is existing approved A52 reused, not a second fresh animation.
- **M4 REPRODUCIBILITY:** NOT RUN.

## FAILURE LOG / blocker gate
- B1 Major / ART: RUN weapon layer transparent placeholder, identity/equipped weapon **not preserved**. Need real separate weapon consistent with source.
- B2 Major / ART: A35 RUN F6/F7 previous deformation not resolved; new interpolation does not repair existing source.
- B3 Major / AUTH: fresh PixelLab v3 unavailable in current tool connections; no new provider-backed run.
- B4 Major / TEST: private source image staging not present in public GitHub CI, cannot claim genuine private-art Godot GPU PASS.
- No micro-pixel fine-tune cycles. **0/2** repeated minor-fix loops.

## NEXT_MACRO_UNIT
Generate **one entire native PixelLab Text v3 RUN12 cycle** grounded in original A62, selecting correct left/right boot poses, 45° view and separate sword all at once; if this fails twice, switch to Skeleton V3 keyed limbs. Replace only RUN candidate on T-A branch/private Drive, then stage six legal atlases into isolated Godot preview, capture actual 1× GPU animation, verify 0.63 attack contact and artwork side-by-side; then validate second motion/character for M4. Do not revert to VX or rewrite unrelated game systems.

## STORAGE / SAFETY
Only T-A branch GitHub text/GDScript and owner-private Drive binary sprites/QA. No user's PC new repository. Existing baseline unchanged, not merged into main. Google Drive folder list READBACK passed. No PixelLab paid retry or API secrets.
