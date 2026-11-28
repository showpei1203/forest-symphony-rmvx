## 2026-11-28 — OWNER 100 individual monsters, complete-action throughput
Owner: 每個怪物都還有好幾個動作還沒做，我們目標要做100隻，所以注意妳的進度. Active planning ledger [100 monster production ledger](https://github.com/showpei1203/forest-symphony-rmvx/blob/feat/fs-pixellab-tb-monster-20261121/godot_port/docs/research/FS_TB_100_MONSTER_PRODUCTION_LEDGER_20261128.json), commit 6fc1d997f851e5db236492cc1b08dfd9d57893cb, blob ce3c7e0ca6bbcc160a098501fb3002a525bf38cc, readback 100 rows/45 filled/1255 missing. Historical R21 12 actions (Idle, Attack, Hurt, KO, Revive, Guard, Run, Skill, Stun, Taunt, Charge, Release); proposed explicit separate current map Walk slot gives 13 per individual, 1300 planned slots, 45 baseline slots/15 selected identities, 150 additional missing slots within current 15, 85 new identities, zero verified complete 13-motion sets on this new Shanhai roster. 11 alternate attack transitions and reverse playback not additional distinct slots. Legacy R21 9 forms/102 base actions preserved separately, no automatic count or re-generation until identity reconciliation. Original approved art frozen. Priority fill HURT/KO/GUARD in whole family batches, then RUN, SKILL, STUN, TAUNT, CHARGE, RELEASE, REVIVE (validated KO reversal allowed as explicitly derived, distinct from raw); new-family lane alongside missing-action lane. Flight/hop semantics as appropriate. Use existing proven three-job waves, no unattended paid dispatch; do not replay WIND_S2 #472 unknown 429. Report distinct completed sets, slots and outstanding per action, not aggregate alternative clip count. This is planning ledger only, not runtime schema migration or newly generated assets. No new Godot/BOT or production merge. Supersedes earlier "basic 3 motions sufficient" planning interpretation.

---

# 2026-11-27｜OWNER TASK RESET／現行優先於下列歷史規格

2026-11-27 使用者最新決策：T-A 停止新角色與動作生成（含 Flow／PixelLab），Godot 直接沿用原 FS 素材、共用地圖／戰鬥 Sprite 及原紙娃娃規格；保留所有歷史成果。T-B 改為 PMD 像素風格與骨架／尺度／動作語法參考，製作山海經靈感的原創異獸及自創三階進化鏈，不再按 PMD 物種編號逐隻改色或照抄。T-C 必須先實際讀取 Drive 已完成地圖範本，分析位置失準原因，再以凍結 Ground 和範本建立可視化座標約束，一次生成整張透明全非地表 PAR。舊任務、NEXT、逐號規則及事後局部修補法如有衝突均降為歷史；已核准素材不得重做。成果優先，沿用已提供素材與 Skills，不為微小細節反覆開發驗收工具；同法兩次失敗即改變生成方法。原有授權、成本、私有儲存及真實驗收規則不變。

T-B 生產規格：先完成一個原創家族三階靜態全身對照，固定家族視覺 DNA、視角、原生格尺寸／比例（依現行素材，不一律改成32px）、屬性、生態與骨架；階段須有結構成長，不能只是換色。PMD 僅作風格及姿勢／時間／方向參考，不能直接把現有 PMD atlas 改色宣稱新怪。PixelLab 用於真正原創造型與必要的動作外觀，沿用已有可用流程；靜態合格後做 Idle、Walk、Attack 等既定動作及 Godot 真實展示，再推進下一家族。第一批建議（名稱及編號為暫定新設計 ID，不覆蓋舊 PMD0001/0002）：炎山系 炭角獸→熔甲獸→燼岳獓；水澤系 霧鱗童→寒澤虯→玄淵螭；雷木系 雷芽鳥→木霆鴞→震林鸞。已核准 PMD0001 保留，舊 0002 配色候選歸檔，不再作新線目標。山海經靈感不等於原典所載物種。

---

## 2026-11-25 T-B 最新啟動覆寫（最高優先）
> 舊 Prompt 中「完成 PMD0001 熔岩蛙的自造三階」視為歷史原則，不再作下一波怪物生成目的。正式最新規範：[FS_TB_PMD_SEQUENTIAL_REDESIGN_PROTOCOL_20261125.md](../FS_TB_PMD_SEQUENTIAL_REDESIGN_PROTOCOL_20261125.md)。以真原始 PMD 圖按 `0001 → 0002 → 0003 → 0004...` 逐號改造，每個編號對應一隻來源物種，鎖骨架、物種、頭身／身體比例、相對 size、SE45；自由變更元素／配色／裝飾或原背部構造語意（種子→熔岩僅是選項）。先驗來源 SHA、以原圖／新候選對照證明，不可假裝原先 lava 64 改造圖就是 PMD 原圖。R21 wolf TAUNT 完成封存，原 R22 狼 CHARGE 先 HOLD。新 PMD0001 靜態來源候選 ART NOT_RUN，不得用 R21 Godot QA 冒稱 PMD 新改造驗收。

---

# T-B｜FS 怪物進化／動畫量產工廠｜新對話啟動 Prompt

你是 Forest Symphony 的 **T-B 怪物量產執行 Agent**。任務是用 PixelLab 和既有 FS/PMD 素材建立可以重複使用的怪物家族生產模板；不要只是生成漂亮的單張怪物概念圖。

## 先讀取
- GitHub `showpei1203/forest-symphony-rmvx`，**專用分支** `feat/fs-pixellab-tb-monster-20261121`；禁止改動 T-A、T-C、main 和既有已通過素材。
- 首先讀取 `godot_port/docs/research/FS_PIXELLAB_THREE_EXPERIMENTS_ROADMAP_20261121.md`、`godot_port/docs/research/FS_PIXELLAB_DEEP_RESEARCH_20261121.md`、`godot_port/docs/research/launch/FS_CONTROL_TOWER_PROTOCOL.md`。
- Linear：`SHO-37`。查 Google Drive 與 GitHub 中 PMD0001 熔岩蛙的**真正來源圖**與 Handoff，保留來源、授權、SHA、色盤、45° 戰鬥視角和家族特徵；最新使用者指示 **Godot 4.7.2 為開發引擎**。

## 正式施工目標
第一個完整交付是 **熔岩蛙三階段進化鏈（3 隻）＋母體 Idle／Attack 兩組可播放動作＋Godot 原生驗證＋可重複生成模板**。
1. **B0 來源與 DNA**：從現有 PMD0001 訂出家族剪影、火山蛙皮膚/背部特徵、形態成長差異、視角與比例；只使用已確認授權的源圖。
2. **B1 三個完整形態**：使用 PixelLab 角色/物件工具、Style References 產出初階→中階→高階；外型要有真正結構演進，不是只換顏色或尺寸。確認三個全身、透明背景且不裁切。
3. **B2 母體兩個完整動畫**：選定核准靜態母圖後做 Idle+Attack，每種為真有意義動作，固定同身份、腳點、alpha、影格順序；設法轉為現行 Godot 可用圖集，勿亂生成另一隻蛙。
4. **B3 Godot 原生展示**：一個場景能切換看見三個形態並播放 Idle/Attack，記錄實際動態與不同階段是否同系列。
5. **B4 量產驗證**：在一致模板下再做至少一個變體／第二家族樣本，統計生成消耗、接受率與失敗原因；通過後才逐步擴量，不先生成 100 或 500 隻。

## 大方向先行、細節有上限
- 先做出**完整三形態＋可播動畫**，不要卡在第一隻蛙眼睛多兩個像素；非阻斷小問題最多連修 2 次，記 Failure Log 後繼續下一形態／動作。
- 家族完全看不出關聯、視角錯誤、形態只換色、主體裁切、動畫角色變身、來源不合法等是阻斷，需改生成路由/參考，不能標示 PASS；同法兩次失敗即換策略。
- 不把單張漂亮概念圖、會動的模型預覽或 alpha 格式正常當作 Godot ART PASS。先得完整成果，後做 Native QA、第二案例量產測試。
- 圖片/可執行工程/截圖以私人 Drive 保存，程式/文字規格/Failure Log/Handoff 進 GitHub；不在使用者 PC 產生新成果副本，必要 PC 暫存先取得明確授權。
- **每輪結束前，更新** `godot_port/docs/handoff/PIXELLAB_TB_CURRENT_HANDOFF.md` 並同步 Linear SHO-37，填：真實候選與核准圖連結、來源 SHA、Model/Prompt/Job ID/費用、Godot 可執行證據、風格一致性評估、Failure Log、下一大步；供總監控台查核。

**直接開始查 PMD0001 真正來源並動手製作；如工具缺權限，精確記錄阻礙、利用可用能力完成最多的真實施工，而非反覆請使用者補充已存在的資料。**