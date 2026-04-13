# 🛠️ Leet-Gen (LeetCode Workspace Generator)

一個基於 Node.js 與 TypeScript 開發的命令列工具 (CLI)，旨在自動化 LeetCode 解題環境的建置流程。
透過輸入 LeetCode 題目連結，自動生成對應的資料夾結構、題目敘述 (Markdown)、TypeScript 解答樣板與測試檔案，讓你專注於演算法本身，而非繁瑣的環境設定。

## 🚀 技術棧 (Tech Stack)

* **核心執行環境**: Node.js
* **主要語言**: TypeScript
* **CLI 框架**: Commander.js
* **檔案操作**: fs-extra
* **HTTP 客戶端**: Axios
* **終端機 UI**: Chalk

## 📂 專案架構 (Project Structure)

本專案採用將終端機入口 (`bin`) 與核心邏輯 (`src`/`dist`) 分離的現代化架構：

```text
leet-gen/
├── bin/                # CLI 終端機進入點 (提供給作業系統執行)
│   └── index.js        # 透過 Shebang 啟動 Node 並引入 dist/ 邏輯
├── src/                # 原始碼 (TypeScript)
│   ├── commands/       # CLI 指令邏輯 (如: create, ping)
│   ├── core/           # 核心邏輯 (LeetCode API 串接、樣板引擎)
│   ├── templates/      # 生成解答與測試用的樣板檔案
│   ├── utils/          # 共用工具函式 (檔案讀寫、字串處理)
│   └── index.ts        # 程式核心進入點
├── dist/               # TypeScript 編譯後的 JavaScript 檔案輸出位置
├── package.json        # 專案依賴與腳本設定
└── tsconfig.json       # TypeScript 編譯設定
```