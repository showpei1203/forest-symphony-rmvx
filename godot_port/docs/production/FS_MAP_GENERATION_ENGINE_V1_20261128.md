# 綠曲 Forest Symphony｜通用地圖生成引擎 v1 研發契約
日期 2026-11-28；T-C 專屬分支；OWNER 最新方向：先成熟通用技術與 Prompt，暫不追求十二圖數量。狀態 COMPILER_CANDIDATE / ART_PIPELINE_NOT_QUALIFIED。不是已成熟的量產系統。

## 2026-11-28 — D41 actual ChatGPT Ground candidate / external exact-prompt critique / PAR routing failure
Owner direction: ChatGPT primary art, other models critique. Actual image call b02e50a5-c7c5-43a8-8e2c-128c933e2f09 returned a standalone rich moss-green forest ground with continuous river and interrupted east-west trail, northern branch. Native 1473x1068 RGB (not 1280x928; no resize), 3982109 bytes SHA256 48eb202ca4704198ca4d2584b9185b4d2ee23ddee056f6e29d92845a0c7f32b9, [private original](https://drive.google.com/file/d/1pSwu9SuRHXymBEmiX66uQilbkzcQzu8k/view) owner-only and exact raw readback hash. D41 Ground candidate, visually detailed compared to D38B, brighter than SAMPLE MAPS; not owner-approved. Image provider prompt metadata empty, actual transmitted prompt unverified; visible preceding artwork-only description recorded as cue, not claimed as exact backend payload. Three actual subsequent transparent object requests returned Chinese project dashboards, all REJECTED (1536x1024 RGBA, alpha minima 189,58,117, no true transparent pixels; dimensions also incompatible). Dashboard claims 3/12 and fake delivered filenames are false. Attempt 3 used positive-only placement description, so shorten/negative-word hypotheses alone have not solved this context failure. No more same-conversation PAR calls, no extracting or cropping dashboard art. 
Actual external [MausBot #494](https://github.com/showpei1203/chatgpt-pc-bridge/issues/494), 72s, Antigravity Gemini-3.8-flash, one completed text-only root, exact V2 forest prompt included plus D39 measured defect, no image vision; #493 malformed input denied. Reviewer hypothesized negative constraint leakage, scenery/raster vocabulary, client context/middleware misrouting. Adopt positive artwork descriptions and minimal metadata, distinguish hypotheses from proven findings; both A/B routes returning tiles would not prove the negative-word hypothesis. Provider usage unknown. Reviewer suggested short positive ground prompt; actual D41 call succeeded while model job was pending, so do NOT attribute D41 success causally to this review. 
Rebased proposed bridge/placement guide on actual D41 geometry: y=510..560 water central run x=690..854 (RGB heuristic); proposed bridge inclusive rect [650,495,880,567], endpoints [650,535] / [880,535]. Same native canvas RGBA guide (not PAR artwork), SHA 07f676ab46e6628c98b408f7f09f784a404a2c87d78de2b111b1721b21d73270. [Owner-private D41 evidence ZIP](https://drive.google.com/file/d/1CFGhCBfse6Sj4dtHdTIQzC-kpowKujJe/view), 17680239 bytes, SHA256 27a225e8c3a6ab5e10d1ae531e9bc8718c3c627e342815bbd3ee6ff56660556a, 8 entries, raw readback hash and CRC exact, includes actual ground, 3 rejected images, native guide, placement preview, manifest and text review. Guide composite is not finished composite. No new Flow, PixelLab, Cherry call or per-map Godot. Actual 1 Ground candidate, 0 true PAR, 0/12 approved maps. Next isolate artwork-only image context with only frozen D41 ground and placement reference; no reports/history or other scene requests, actual output must be native same size and have real alpha=0. If isolated context unavailable, HOLD and report rather than repeat failed route or switch primary artist. 
   
---

## 2026-11-28 — OWNER: ChatGPT 主創作，外部模型審查與反證
使用者明示：FS 地圖美術與 Prompt 由 ChatGPT 主導；MausBot、Antigravity、Cherry 等其他模型主要審查 ChatGPT 的實際成果、Prompt 與問題，而不是接管主美術。此為 T-C 最新分工，覆蓋舊版「Flow 作為下一個主要生成入口」的優先順序，不影響其他專案工具調度。保留 D35/D37/D39 失敗與 D38B/D40 候選證據，不重播完全相同的失敗請求，不重裝工具。先讓審查者看明確版本的 Prompt、可分享的實際生成圖（只有模型已驗證能接收圖像且資料允許時）或精確的實測缺陷摘要；要求區分觀察、假說、可驗證的最小改動與可證偽條件。文字模型不得宣稱看過圖；不傳授權未明的 SAMPLE MAPS 原像素或憑證。ChatGPT 整合與選擇修改，負責下一張純 Ground 實際創作；在新的隔離創作上下文或其他可控的 ChatGPT 圖像生成路徑測試，不把工程報告與圖像指令混入；若仍無法取得獨立原畫，明示 HOLD，而非冒充成功。Ground 合格後鎖定尺寸/原點/SHA，依同藍圖生成完整透明 PAR，合成只做檢視；不反切、不假透明、不改成拼貼工廠。其他生成工具只作有限對照或技術備援，不接管美術方向。每次評審記錄實際模型、輸入版本、回覆、採納/拒絕原因與新圖證據；只看 Prompt 的審查不等於視覺驗收。先成熟迷宮、城鎮、室內通用技術，再量產 12 圖；逐圖 Godot 原生測試仍依使用者指示省略。此輪為使用者指示同步，沒有新圖或新模型派工；原 0/12 美術核准狀態不變。
 
---

## 2026-11-28 continued: artwork-only payload V2 (candidate)
Actual text-only MausBot research #480 completed, 36s, Gemini via Antigravity. Findings are hypotheses. D39 rejected status poster again; current-chat image tool not suitable for explicit isolated payload in observed attempts. New source `godot_port/tc_factory/biomes/fs_scene_image_payload_v2.mjs` commit c8bbe2609657137f909c16dad429b7d360886752, 18 final offline checks. Only `providerPayload.prompt` is submitted as artwork text; never send metadata envelope, job history, Handoff, status, example comparisons, or entire conversation. References handled separately only through a qualified provider. Ground prompt excludes raised object names; terrain cues depend on archetype; Complete PAR prompt still requires accepted source and true transparent PNG. These are unvalidated candidate prompts, not a mature image engine. Details in CURRENT_HANDOFF. No live provider proof of revised payload.

## 最新實作增補（同輪最終版本）
編譯器最新 commit b16dbdcf164729c8f1b85f6bc25609a54a2879c0 / blob 6936c05076e2e291beb0e3c4177680bb81e58c1d；原17項擴至29/29實際離線檢查，來源完整回讀相同。Ground prompt將非地表物件名稱替換成無名矩形預留區；groundGuideSVG去掉物件占地與腳點標記，PAR layoutSVG保留完整布局；水面在地表guide中覆蓋道路，森林側徑停於西岸，村屋門腳點各有連接路徑。兩階段共享座標與凍結blueprint。先前第3節所述未拆guide的問題已修改；模型是否接受參考並遵守，仍未實測。初次擴展檢查錯把地板材質hearth floor中合法的hearth當物件名；修正檢查為排除物件footprint語句，不更改藝術標準。無新圖、無Bot/Cherry真實推論、無付費API、無Godot。下一步實際接通原畫生成輸出，不再擴建無關測試工具。

## 1. 目標與現況
以自然語言劇情描述轉成可遊玩場景，再產出風格一致的 Ground + Complete PAR。城鎮、村落、自然地形、迷宮、屋內、洞窟可共用規則；正式劇情、既有世界地名、事件不自行改寫。12張是第一批產品，不是技術成熟的替代指標。D35美術FAIL、D37 infographic FAIL、D38B結構PASS藝術HOLD；保留全部歷史，不重播、不量產程序化畫風。0/12藝術核准。Godot逐張測試依使用者指示省略。

## 2. 三段 prompt（候選，不是已通過實際生成的封版）
A. 劇情→Scene Blueprint：給文字規劃模型，不給圖像模型。
「你是綠曲 RPG 的地圖設計師。根據使用者場景描述及 FS 正式世界設定，選擇 settlement / maze / interior，保持原劇情、NPC事件與地名。規劃同一個左上原點的畫布、地表材質、路徑寬度及像素中心線、出入口、地表區域、非地表物件的足點/占地、門腳點、橋兩端、保留通路。給出結構化 Scene Blueprint JSON，字段 id,type,size,material,mood,paths,exits,zones,objects,clear。把推定項目列於獨立備註而非圖像 prompt；不杜撰正式劇情，沒有指定就用可逆的場景設計預設。室內地板、地毯留地表；牆壁、家具、立體裝置完整放 PAR。自然迷宮有分岔可回路，聚落門口與道路連通。禁止要求圖像模型畫報告、文件、比較圖或進度。」
B. Ground image：僅發送編譯器產出的 groundPrompt 與地表專用空間參考；每次單獨一張原畫，無報告上下文、工程清單、展示版面、文字。32px 世界尺度、3/4正投影、細密成簇像素、自然材質過渡、統一光照、同FS視覺語言；1280×928是參考，不將不支援尺寸冒稱原生。圖像生成後先實測尺寸，核對是否真正單張地表；如實際尺寸不同，需重新建立一致的像素藍圖而非暗中拉伸。凍結原始PNG SHA、實際尺寸、藝術判定與scenePlan；不以測試fixture假SHA代替真圖。
C. Complete PAR image：使用原畫、同座標藍圖與編譯器 parPrompt，單獨產出整張真RGBA透明圖，所有非地表完整物件，橋與門腳點須吻合，不反切Master、不事後平移、不裁拼移植、不假透明。ground批准才允許編譯PAR；獨立保存PNG，原位合成只作檢視。模型是否真正支援這些參考輸入與透明，須實際確認。

## 3. 可執行候選
fs_scene_prompt_compiler_v1.mjs，commit f54f531637185d76fffbe35d11ea4ff9e3f38d57，blob a36a66d1fbe22b7aa0c31e3d39827cb63d81a2b7，readback exact。三個虛構測試scene：forest/settlement/inn；輸出兩階段 image prompt、共同 plan 和座標 SVG guide。17個實際離線檢查：每類四項（Ground-only、同guide、來源pin、沒有進度標籤）；另5項拒絕bad hash、wrong canvas、未接受藝術、改藍圖、不透明未通過。這些是編譯器測試，不是真實圖片/自動劇情理解/幾何路徑證明或圖像模型控制。SVG是布局示意而非最終原畫；目前尚無驗證可直接使用SVG作provider輸入，若需PNG需獨立渲染並驗證座標。Ground prompt目前仍描述未來物件預留，可能誘發模型畫物件；下一次真圖對照應將它改為無名留空區、把跨水路徑拆成兩岸、與PAR guide分開但同一座標。先修正這些上游條件，不加重QA框架。

## 4. 研發實驗：最少變因、先解主問題
R1 原畫輸出：新獨立明確payload route（優先Flow新場景與原圖下載，或合法受控顯式API）；不得重播D34/36/37的資訊圖路徑或#371已消耗Flow任務。確定輸出真PNG與實際尺寸；同一固定森林藍圖對照純prompt及帶座標參考；若A已合格不必浪費付費B。先記錄路由、模型、參考輸入、實際原圖、耗用與缺陷。禁止把失敗看板當素材。
R2 空間約束：先一張合格Ground，再完整透明PAR。比較凍結Ground單參考與Ground+同座標guide（如支援）；只變更輸入約束，不同時換風格/尺寸。橋兩岸、門口、路徑、邊界與完整物件不能偏位。若模型不服從像素座標，換可控制空間的圖像生成路線，不反切、不無限prompt微修。
R3 泛化：用同一版模板、不同描述完成至少森林迷宮、村落、室內各一對，依成果決定第二個不同場景/seed，至少每類兩個獨立成功候選才建議宣稱穩定，仍是建議門檻不是統計保證。先評圖再擴大正式12圖。每輪完整地圖為單位，藝術合格、生成可重複、保存回讀，無逐圖引擎測試。所有圖片/劇情私密內容留Drive，不上公開repo。現有SAMPLE MAPS權利未明，內部目視與描述，不直接傳第三方原始像素。

## 5. 多模型分工（待實際派工）
ChatGPT：主調度/場景藍圖/生成與最終美術判定。MausBot/Antigravity：非PC、文字分析，專注失敗原因假設、約束衝突、最小對照測試；不當視覺QA。Cherry：按需另一模型或文獻分析，特別評估圖像空間參考、透明輸出、固定畫布與風格一致；不重複同問題、不可假裝已執行。Flow：生成候選，需能實際提交新prompt、取得原PNG；既有#382只讀，不是可重用新圖生成。PixelLab：現有640×384真雙圖但藝術失敗且消耗50代，非預設。程序化D38B可借其座標規劃，不把畫風當標準。
固定文本研究委派提案（非現行允許的Runner task）：「Analyze a two-pass classic pixel RPG map pipeline: opaque terrain first, immutable canvas then all non-ground objects in one transparent overlay. Prior failures: provider returned a dashboard instead of a raw image; valid 640x384 pair missed visual style; deterministic 1280x928 geometry looked too procedural. Propose 3 competing causes, a minimal discriminating test and concrete prompt edits, no tools, no files, no private assets, no code execution or image generation. Distinguish evidence from hypotheses.」
實際讀取已驗證MausBot#438 fixed wood task源碼，不能拿它發新地圖題；現行Cherry只冷啟動已證明，非模型派工。新固定地圖分析任務/Cherry模型呼叫尚未驗證；本輪未派工，沒有獨立模型分析結果、無新增provider費用。不要重裝、不要繞過固定allowlist或存取憑證。

## 6. 下一施工單位
先把R1的顯式單張原畫路由與原圖取得做成真實可操作能力，再用同一套新版Prompt完成R2。技術成熟前暫緩擴圖。不得以編譯器、SOP、圖像工具的看板或歷史PASS代替真實原畫成果。
