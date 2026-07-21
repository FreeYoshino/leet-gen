# 🛠️ Leet-Gen (LeetCode Workspace Generator)

一個基於 Node.js 與 TypeScript 開發的命令列工具 (CLI)，旨在自動化 LeetCode 解題環境的建置流程。只需輸入題目連結或 slug，一鍵生成包含題目說明 (Markdown) 與 TypeScript 解答模板的工作目錄。

## ✨ 功能

- 🔗 **智能輸入辨識** — 支援 LeetCode URL (`leetcode.com` / `leetcode.cn`) 與題目 slug（如 `two-sum`）
- 📄 **HTML → Markdown 轉換** — 自動將 LeetCode 的 HTML 題目內容轉為格式化的 Markdown
- 📝 **TypeScript 模板提取** — 自動從 API 回應中提取 TypeScript 程式碼片段
- 📂 **一鍵生成工作目錄** — 自動建立 `{題號}-{slug}/` 目錄，內含 `README.md` 與 `solution.ts`
- 🧪 **內建測試框架** — 生成的 `solution.ts` 預設 `TestCase` 介面與測試迴圈，寫完解法即可本地驗證
- 🔍 **唯讀查詢模式** — `get` 命令讓你快速預覽題目資訊，不產生任何檔案

## 🚀 技術棧 (Tech Stack)

| 類別            | 技術             |
| :-------------- | :--------------- |
| 執行環境        | Node.js          |
| 語言            | TypeScript (ESM) |
| CLI 框架        | Commander.js     |
| HTTP 客戶端     | Axios            |
| HTML → Markdown | Turndown         |
| 檔案操作        | fs-extra         |
| 終端機輸出      | Chalk            |
| 測試框架        | Vitest           |

## 📥 安裝 (Installation)

```bash
# 1. 克隆專案
git clone https://github.com/FreeYoshino/leet-gen.git
cd leet-gen

# 2. 安裝依賴
npm install

# 3. 編譯 TypeScript
npm run build

# 4. 建立全域指令連結（可選）
npm link
```

執行 `npm link` 後，即可在終端機的任何位置直接使用 `leet-gen` 指令。

## 🏃 快速開始 (Quick Start)

```bash
# 使用題目 slug 生成工作目錄（最快用法）
leet-gen two-sum

# 使用 LeetCode URL 生成
leet-gen "https://leetcode.com/problems/lru-cache/"

# 指定輸出目錄
leet-gen two-sum -o ./my-solutions

# 唯讀查詢：只看題目資訊，不建立檔案
leet-gen get two-sum
```

執行後，當前目錄下會自動生成：

```
1-two-sum/
├── README.md     # 題目說明（Markdown 格式，可直接預覽）
└── solution.ts   # TypeScript 解答模板（含 LeetCode 程式碼片段 + TestCase 框架）
```

## 📋 指令參考 (Command Reference)

### `leet-gen <input>` （預設行為）

直接輸入 URL 或 slug，建立工作目錄。等同於 `leet-gen gen <input>`。

```bash
leet-gen <input> [-o <directory>]
```

| 參數                 | 說明                       | 必要 |
| :------------------- | :------------------------- | :--- |
| `<input>`            | LeetCode URL 或題目 slug   | ✅   |
| `-o, --output <dir>` | 輸出目錄（預設為當前目錄） | ❌   |

### `leet-gen gen <input>`

與預設行為相同，明確指定使用 `gen` 子命令。

```bash
leet-gen gen <input> [-o <directory>]
```

### `leet-gen get <input>`

唯讀查詢模式：獲取並顯示題目資訊，**不建立任何檔案**。

```bash
leet-gen get <input>
```

### 行為對照

|                     | `leet-gen <input>` | `leet-gen gen <input>` | `leet-gen get <input>` |
| :------------------ | :----------------- | :--------------------- | :--------------------- |
| 建立工作目錄        | ✅                 | ✅                     | ❌                     |
| 輸出 `-o, --output` | ✅                 | ✅                     | —                      |
| URL 輸入            | ✅                 | ✅                     | ✅                     |
| slug 輸入           | ✅                 | ✅                     | ✅                     |
| 顯示 TS 程式碼片段  | ❌                 | ❌                     | ✅                     |

## 📂 專案架構 (Project Structure)

```text
leet-gen/
├── bin/
│   └── index.js                # CLI 進入點 (Shebang)
├── src/
│   ├── commands/
│   │   ├── gen.ts              # gen 命令：建立工作目錄
│   │   └── get.ts              # get 命令：唯讀查詢
│   ├── core/
│   │   ├── api.ts              # GraphQL API 請求層
│   │   ├── client.ts           # Axios 客戶端配置
│   │   ├── generator.ts        # 檔案生成引擎（模板渲染 + 寫入）
│   │   ├── leetcode.ts         # TypeScript 型別定義
│   │   └── queries.ts          # GraphQL Query 字串
│   ├── templates/
│   │   ├── readme.md.template  # README 模板
│   │   └── solution.ts.template# TypeScript 解答模板
│   ├── tests/
│   │   ├── api.test.ts         # API 請求測試
│   │   ├── commands.test.ts    # CLI 命令整合測試
│   │   ├── generator.test.ts   # 檔案生成測試
│   │   ├── html-to-md.real.test.ts  # 真實 API 整合測試（手動啟用）
│   │   ├── html-to-md.test.ts  # HTML → MD 轉換測試
│   │   ├── normalizer.test.ts  # 資料正規化測試
│   │   ├── parser.test.ts      # URL 解析測試
│   │   └── slug-resolver.test.ts   # Slug 解析測試
│   ├── utils/
│   │   ├── html-to-md.ts       # HTML → Markdown 轉換器 (Turndown)
│   │   ├── normalizer.ts       # API 資料正規化
│   │   ├── parser.ts           # LeetCode URL 解析器
│   │   └── slug-resolver.ts    # 智能輸入辨識（URL / slug）
│   └── index.ts                # CLI 主進入點（Commander.js 配置）
├── package.json
├── tsconfig.json
└── vitest.config.ts
```

## 🔄 資料流程 (Data Flow)

```
leet-gen two-sum
    │
    ▼
┌──────────────────────────────────────┐
│  resolveSlug(input)                  │  src/utils/slug-resolver.ts
│  智能辨識：URL → 提取 slug            │
│            slug → 驗證格式            │
└──────────────────────────────────────┘
    │ titleSlug: "two-sum"
    ▼
┌──────────────────────────────────────┐
│  fetchQuestionDetail(titleSlug)      │  src/core/api.ts
│  POST https://leetcode.com/graphql   │
│  → 原始 GraphQL JSON                 │
└──────────────────────────────────────┘
    │ rawData: { question: {...} }
    ▼
┌──────────────────────────────────────┐
│  normalizeResponse(rawData)          │  src/utils/normalizer.ts
│  ├─ 提取 TS 程式碼片段                │
│  ├─ HTML content → Markdown          │  src/utils/html-to-md.ts (Turndown)
│  └─ 錯誤處理（null / 缺 TS 模板）      │
└──────────────────────────────────────┘
    │ NormalizedProblem
    ▼
┌──────────────────────────────────────┐
│  generateWorkspace(problem, dir)     │  src/core/generator.ts
│  ├─ 建立 {id}-{slug}/ 目錄           │
│  ├─ 渲染 README 模板                 │  src/templates/readme.md.template
│  └─ 渲染 solution 模板               │  src/templates/solution.ts.template
└──────────────────────────────────────┘
    │
    ▼
1-two-sum/
├── README.md
└── solution.ts
```

## 🧪 測試 (Testing)

本專案使用 [Vitest](https://vitest.dev/) 作為測試框架，共 **7 個測試檔案、58 個測試案例**。

```bash
# 執行全部測試
npm test

# Watch 模式（開發時使用）
npm run test:watch
```

### 測試覆蓋範圍

| 測試檔案                | 測試對象             | 案例數 |
| :---------------------- | :------------------- | :----- |
| `parser.test.ts`        | URL 解析器           | 5      |
| `api.test.ts`           | GraphQL API 請求     | 3      |
| `html-to-md.test.ts`    | HTML → Markdown 轉換 | 3      |
| `normalizer.test.ts`    | 資料正規化           | 5      |
| `generator.test.ts`     | 檔案生成引擎         | 10     |
| `slug-resolver.test.ts` | Slug 解析器          | 13     |
| `commands.test.ts`      | CLI 命令整合         | 15     |

另有 `html-to-md.real.test.ts` 為真實 API 整合測試，需設定環境變數 `RUN_REAL_LEETCODE_TEST=1` 手動啟用。

## 🛠️ 開發指南 (Development)

```bash
# 安裝依賴
npm install

# 開發模式（直接執行 .ts，不產生 dist）
npm run dev

# 編譯 TypeScript → JavaScript
npm run build

# Watch 模式（存檔自動編譯）
npm run watch

# 執行編譯後的 CLI
npm start

# 本地測試（需先 npm link）
leet-gen two-sum
```

建議開發時開啟兩個終端機：一個執行 `npm run watch` 自動編譯，另一個用來執行 `leet-gen` 指令測試。

> 如果 `npm run dev` 執行時遇到 ESM 模組錯誤，請改用 `npm run build && npm start`。

## 📄 授權 (License)

[![License: ISC](https://img.shields.io/badge/License-ISC-blue.svg)](https://opensource.org/licenses/ISC)

本專案採用 [ISC License](LICENSE) 授權。
