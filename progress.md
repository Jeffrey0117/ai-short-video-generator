# AI 短視頻生成器專案分析報告

## 專案概述

這是一個 AI 驅動的英文單字學習應用，能夠根據用戶輸入的英文單字自動生成：
- 中文翻譯
- 英文例句
- 中文例句翻譯
- 語音朗讀影片

## 架構分析

### 🎯 整體架構
```
┌─────────────────┐    API 請求    ┌─────────────────┐
│   前端 (Next.js) │ ──────────────→ │   後端 (Express) │
│   Port: 3003    │                │   Port: 5002    │
└─────────────────┘                └─────────────────┘
                                            │
                                            ▼
                                   ┌─────────────────┐
                                   │  外部 API 服務  │
                                   │ • OpenAI API    │
                                   │ • Google TTS    │
                                   │ • FFmpeg        │
                                   └─────────────────┘
```

### 📁 前端結構 (Next.js)

```
app/
├── layout.tsx          # 根佈局，設定字體和基本結構
├── page.tsx           # 主頁面，自動重導向到 /generator
├── globals.css        # 全域樣式
├── favicon.ico        # 網站圖標
└── generator/
    └── page.tsx       # AI 單字生成器主要功能頁面

components/
└── ui/
    └── button.tsx     # UI 元件 (Radix UI)

lib/
└── utils.ts          # 工具函數 (Tailwind CSS 整合)
```

**前端技術棧：**
- **Next.js 15.4.4** - React 框架，支援 SSR 和 CSR
- **React 19.1.0** - 最新版本的 React
- **Tailwind CSS 4** - 實用優先的 CSS 框架
- **Radix UI** - 無樣式、可存取的 UI 元件
- **TypeScript 5** - 型別安全的 JavaScript

### 🔧 後端結構 (Express)

```
server/
├── index.js           # 主伺服器入口點
├── package.json       # 後端相依套件配置
├── routes/
│   └── generate.js    # 主要 API 路由處理
├── utils/
│   ├── openai.js      # OpenAI API 整合
│   ├── tts.js         # 文字轉語音功能
│   ├── video.js       # 影片生成處理
│   └── html2img.js    # HTML 轉圖片功能
└── public/            # 靜態檔案儲存
    ├── *.mp3          # 生成的語音檔案
    ├── *.mp4          # 生成的影片檔案
    └── *.png          # 生成的圖片檔案
```

**後端技術棧：**
- **Express.js 5.1.0** - Node.js Web 應用框架
- **OpenAI 5.15.0** - AI 內容生成
- **node-gtts 2.0.2** - Google 文字轉語音
- **fluent-ffmpeg 2.1.3** - 影片處理和合成
- **CORS 2.8.5** - 跨域資源共享
- **Multer 2.0.2** - 檔案上傳處理

## 🔄 資料流程

### 1. 用戶交互流程
```
用戶輸入單字 → 前端驗證 → API 請求 → 後端處理 → 回傳結果 → 前端顯示
```

### 2. 後端處理步驟
```
1. 接收單字請求
2. 呼叫 OpenAI API 生成：
   - 中文翻譯
   - 英文例句
   - 中文例句翻譯
3. 使用 Google TTS 生成語音檔案
4. 創建視覺內容（文字圖片）
5. 使用 FFmpeg 合成影片
6. 回傳結果給前端
```

## 🌐 網路配置

### 當前端點配置
- **前端應用**: http://localhost:3003
- **後端 API**: http://localhost:5002
- **主要 API 路由**: `/api/generate`
- **靜態檔案**: `/public`

### API 端點
```
POST /api/generate
{
  "word": "英文單字"
}

回應:
{
  "word": "單字",
  "chinese": "中文翻譯",
  "example": "英文例句",
  "translation": "例句中文翻譯",
  "videoUrl": "/public/生成的影片路徑"
}
```

## 📦 相依套件分析

### 前端核心套件
- `next`: React 框架，提供 SSR/SSG 支援
- `react` & `react-dom`: UI 函式庫
- `tailwindcss`: CSS 框架
- `@radix-ui/react-slot`: 無樣式 UI 元件
- `lucide-react`: 圖標庫

### 後端核心套件
- `express`: Web 伺服器框架
- `openai`: OpenAI API 客戶端
- `node-gtts`: Google 文字轉語音
- `fluent-ffmpeg`: 影片處理
- `cors`: 處理跨域請求
- `dotenv`: 環境變數管理

## 🔧 近期修正

### Port 配置更新
- **後端**: 5001 → 5002 (避免衝突)
- **前端**: 3000 → 3003 (避免與其他服務衝突)
- **API 端點**: 更新前端請求指向新的後端 port

### 用戶體驗改善
- **主頁面重導向**: 自動從 `/` 重導向到 `/generator`
- **API 端點修正**: 確保前後端通信正常
- **錯誤處理**: 改善錯誤提示和載入狀態

## 🚀 專案特色

### 1. AI 驅動學習
- 使用 OpenAI GPT 生成高品質的翻譯和例句
- 確保內容的準確性和教育價值

### 2. 多媒體整合
- 文字轉語音技術提供正確發音
- 視覺和聽覺結合的學習體驗
- 自動生成學習影片

### 3. 現代化技術棧
- Next.js 15 最新特性
- React 19 伺服器元件
- TypeScript 全面型別支援
- Tailwind CSS 響應式設計

### 4. 高效開發流程
- 熱重載開發環境
- 元件化 UI 設計
- RESTful API 設計
- 檔案系統路由

## 📈 未來優化建議

### 技術優化
1. **快取機制**: 實作 Redis 快取常用單字結果
2. **資料庫整合**: 使用 PostgreSQL 儲存歷史記錄
3. **CDN 整合**: 優化靜態檔案傳輸
4. **容器化**: Docker 部署設定

### 功能擴展
1. **用戶帳戶系統**: 個人化學習進度
2. **學習統計**: 視覺化學習數據
3. **詞彙測驗**: 互動式測驗功能
4. **社交分享**: 分享學習成果

### 效能提升
1. **圖片最佳化**: WebP 格式支援
2. **影片壓縮**: 更高效的編碼
3. **API 限流**: 防止濫用
4. **錯誤監控**: Sentry 整合

## 🔍 開發環境

### 啟動方式
```bash
# 後端 (Terminal 1)
cd server
node index.js

# 前端 (Terminal 2)
npm run dev -- --port 3003
```

### 環境需求
- Node.js >= 18
- npm >= 8
- FFmpeg (影片處理)
- OpenAI API Key (環境變數)

---

*最後更新: 2025年1月17日*
*專案狀態: ✅ 運行中 (前端: 3003, 後端: 5002)*