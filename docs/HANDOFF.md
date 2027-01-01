# hk-tenancy-guard 接手紀錄

## 專案定位與地區標記
- **產品名稱**：HK Tenancy Fixed/Break Check（中文：香港租約生約死約與雜費分攤）
- **Slug / Repo**：`hk-tenancy-guard` / `peterkuo/hk-tenancy-guard`（待建立）
- **地區分類**：**(A) 類硬法規／硬格式地區限定 App**，ISO 3166-1 alpha-2 地區代碼：**`HK`**（公開清單 `webApps` 投遞標記 `data-region="HK"`）。
- **語系政策**：依 `webapp-kit/languages.md` 規範，Beta 期產品內文 UI 提供 `zh-TW`（支援 `zh-HK`/`zh-MO`/`zh-Hant`）＋ `en`（其餘首選語系回退 `en`）；`tools/directory-names.json` 已填齊全部 18 語系簡短名稱並附香港地區標示。
- **目前版本**：`v001 · Beta`（`version.js` 為 `v001`，頁首低調純文字顯示 `v001 · Beta by TaiOne`）。

## 預覽編號與離線單檔
- 執行 `node tools/icons.mjs` 產生圖示、`node tools/prepare-preview.mjs` 確認 `v001` 並建置 `offline.html`。
- `offline.html` 為單檔零 CDN 離線包，僅保留 `#moreApps`（固定 `https://peterkuo.github.io/webApps/`）與 `#feedback` 兩條白名單外部連結，含完整 MIT License。
- 雙導流按鈕：`#moreApps` 僅置於「？」說明彈窗底部，`#share` 依 R053 置於「？」說明彈窗頂端，守住主頁極簡。

## 本機預覽、測試與發布指令
```sh
node tools/icons.mjs
node tools/prepare-preview.mjs
node --test tools/verify.mjs
node tools/preview.mjs
```
共用庫品質閘門：
```sh
node C:\projects\webApp\webapp-kit\tools\stability-lint.mjs hk-tenancy-guard --strict
node C:\projects\webApp\webapp-kit\tools\stability-smoke.mjs hk-tenancy-guard
```

## GitHub 儲存庫、Pages 與公開目錄狀態
- **目前狀態**：已完成功能實作、全部驗收測試與本機乾淨 `main` 分支提交；**待 GH 發布員統一建倉、推送、啟用 Pages 與投遞 directory-queue**。
- **預定儲存庫**：`https://github.com/peterkuo/hk-tenancy-guard`（Public，主分支 `main`，Pages 來源 `main` `/` 根目錄）
- **預定 Pages 網址**：`https://peterkuo.github.io/hk-tenancy-guard/`
- **Local 測試清單**：已透過 `catalog.mjs --add hk-tenancy-guard "HK Tenancy Fixed/Break Check"` 登記。

## 已測項目與結果
- `node tools/icons.mjs`：PASS（產出 `180/192/512` PNG 圖示）
- `node tools/prepare-preview.mjs`：PASS（`v001`，同步產出 `offline.html`）
- `node --test tools/verify.mjs`：19/19 PASS（含香港 1+1 生死約日期與月底／閏年邊界、2+1 按金與第 117 章印花稅、劏房第 IVA 部 2 個月按金上限警示、`(A)` 類 `zh-TW`+`en` 語系回退、18 語 `directory-names.json`、雙導流白名單與 SW 一致性）
- `node C:\projects\webApp\webapp-kit\tools\stability-lint.mjs hk-tenancy-guard --strict`：PASS（0 error, 0 warn）
- `node C:\projects\webApp\webapp-kit\tools\stability-smoke.mjs hk-tenancy-guard`（concurrency-gate 保護）：PASS（5/5 gates）
- 無頭 Edge 深度互動與 Hit-Test（`1280x800` 桌面 + `390x844` 手機 `en` / `zh-TW`、`file://offline.html`、Term/SDU/Deposit/Checklist/Reset+Undo/`localStorage` 重載還原/`?` 彈窗）：ALL PASS（0 溢位、0 遮擋、手機按鈕全數 ≥ 44×44px）

## 免責與 2025–2026 法規常數依據
- 主畫面結果區與「？」說明頁均明示「僅供本機試算參考，非正式法律／稅務／財務意見」。
- 法規與常數依據：香港 1+1 住宅租約生約／死約通知期慣例（含「死約後才可出信」與「死約最後一個月提早出信」兩種寫法）、《印花稅條例》（第 117 章）附表 1 第 1(2) 類（≤1 年 0.25% 總租金、>1–3 年 0.50% 平均年租、>3 年 1.00% 平均年租＋複本 HK$5）、差估署 Form CR109 1 個月申報規則、《業主與租客（綜合）條例》（第 7 章）第 IVA 部劏房 2 個月按金上限、差餉（5%–12%）與地租（3%）及管理費分攤慣例。

## 已知限制與下一步
- 由 GH 發布員統一執行建倉、推送、啟用 Pages 與投遞 `directory-queue`（標記 `data-region="HK"` 與 `Beta`）。
- 轉正（移除 `Beta`）前可補齊 5 角色黑盒假人驗貨（Persona QA）與實機 Safari / Chrome 安裝測試。

## GitHub 發布紀錄（GH 發布員）
- **發布時間**：2026-12-26T21:03:22.105Z
- **GitHub 儲存庫**：https://github.com/peterkuo/hk-tenancy-guard（Public，分支 `main`）
- **Pages 來源**：`main` 根目錄（`/`）
- **正式網址**：https://peterkuo.github.io/hk-tenancy-guard/
- **發布版號**：v001
- **公關佇列**：已透過 `publish-app.mjs hk-tenancy-guard --sync --queue` 投遞至 `webApps` 待合批收錄。

- 2026-12-27 (v002): 依 R105/R154 補齊 `[hidden] { display: none !important; }` / `#toast:not(:popover-open):not(.show)` 防護，`stability-lint` 0 錯誤與 `stability-smoke` 8/8 通過。

- 2026-12-29 v003 本機候選修正 HK-TENANCY-GUARD-P1-001 不同死約月數沿用固定 12／13 月說明。原例、恢復、離線與工具檢查見 T3 wave2 回條。未提交、未發布，待獨立複驗。

- T3 phase9 v003，本機靜態修正 css-grid-unbounded-single-col、css-top-gap-double-safe-area、header-language-select、missing-data-region。網頁與離線測試見 phase9/T3/hk-tenancy-guard.json。LAW_META 與複核提示待查證，未找到原有 reviewDue，未推定日期或更動公式。未提交或發布，待獨立複驗。

## 2027-01-01 T3-LOW #22 法規修繕與 `calculator-kit v1.2` (`v1.1.0-shell`) 升級（`v003`）
- **測試範圍設定**：[test-profile.json](../tools/test-profile.json)（`status: confirmed`，`checkedVersion: v003`）
- **法規規格書**：[LAW-SPEC.md](LAW-SPEC.md)（`R0-VERIFIED`，2022-01-22 至 2026-12-31，`reviewDue: 2027-01-01`）
- **修繕內容**：
  1. 升級至 `calculator-kit v1.2` 單引擎（`tools/calculator-kit/descriptor.json` → `calc-descriptor.js` + `calc.js`）與鎖定殼層 `v1.1.0-shell`（`shell.lock.json`）。
  2. 完整實作香港《業主與租客（綜合）條例》（第 7 章第 IVA 部）劏房次期續租加幅上限 `min(rvdIndexChangePct, 10%)`、負指數強制減租、2 個月按金上限警示，採整數港仙（BigInt cents）與 `HALF_UP` 進位。
  3. 修正《印花稅條例》（第 117 章）附表 1 第 1(2) 類租約印花稅：先將計稅租金基數向上無條件進位至每 HK$100（`CEIL`），再將稅額進位至每 HK$1（最低 HK$1）並加計複本 HK$5。
  4. 建立 34 組獨立手算 Oracle（`tools/oracles/compact.json` → `tools/oracles/index.json` + `tools/r230-probes.json`），保留原 18 語系 `tools/directory-names.json`。
