# AI 短視頻生成器

一個基於 AI 的英文單字學習應用，能夠自動生成包含翻譯、例句和語音的學習視頻。

## ✨ 功能特色

- 🤖 **AI 驅動**: 使用 OpenAI GPT 生成高品質翻譯和例句
- 🎵 **語音合成**: Google TTS 提供標準英文發音
- 🎬 **視頻生成**: 自動合成包含文字和語音的學習視頻
- 💨 **快速響應**: 現代化的 React 界面，流暢的用戶體驗
- 📱 **響應式設計**: 支援各種設備尺寸

## 🛠 技術棧

### 前端
- **Next.js 15** - React 框架
- **TypeScript** - 類型安全
- **Tailwind CSS** - 樣式框架
- **Radix UI** - 無障礙 UI 組件

### 後端
- **Express.js** - Web 服務器
- **OpenAI API** - AI 內容生成
- **Google TTS** - 文字轉語音
- **FFmpeg** - 視頻處理

## 🚀 快速開始

### 環境需求

- Node.js >= 18
- npm >= 8
- FFmpeg (用於視頻處理)

### 安裝步驟

1. **克隆專案**
   ```bash
   git clone <repository-url>
   cd ai-short-video-generator
   ```

2. **安裝前端依賴**
   ```bash
   npm install
   ```

3. **安裝後端依賴**
   ```bash
   cd server
   npm install
   ```

4. **環境變數設定**
   
   在 `server/` 目錄下創建 `.env` 檔案：
   ```
   OPENAI_API_KEY=your_openai_api_key_here
   PORT=5002
   ```

### 運行專案

1. **啟動後端服務器**
   ```bash
   cd server
   node index.js
   ```

2. **啟動前端應用** (新終端)
   ```bash
   npm run dev -- --port 3003
   ```

3. **訪問應用**
   
   打開瀏覽器訪問: http://localhost:3003

## 📖 使用方法

1. 在輸入框中輸入任意英文單字
2. 點擊「搜尋」按鈕或按 Enter
3. 等待 AI 生成內容（通常需要 10-30 秒）
4. 查看生成的翻譯、例句和學習視頻

## 📁 專案結構

```
ai-short-video-generator/
├── app/                    # Next.js 應用目錄
│   ├── generator/         # 生成器頁面
│   ├── layout.tsx         # 根布局
│   └── page.tsx          # 主頁面
├── components/            # React 組件
├── lib/                   # 工具函數
├── server/                # 後端服務器
│   ├── routes/           # API 路由
│   ├── utils/            # 後端工具函數
│   └── public/           # 生成的媒體文件
└── public/               # 靜態資源
```

## 🔧 API 端點

### POST `/api/generate`

生成單字學習內容

**請求體:**
```json
{
  "word": "英文單字"
}
```

**回應:**
```json
{
  "word": "單字",
  "chinese": "中文翻譯",
  "example": "英文例句",
  "translation": "例句中文翻譯",
  "videoUrl": "/public/生成的視頻路徑"
}
```

## 🌐 部署

### 開發環境
- 前端: http://localhost:3003
- 後端: http://localhost:5002

### 生產環境建議
- 使用 PM2 或 Docker 容器化部署
- 配置反向代理 (Nginx)
- 設置環境變數和日誌管理

## 🤝 貢獻

1. Fork 此專案
2. 創建您的功能分支 (`git checkout -b feature/AmazingFeature`)
3. 提交您的更改 (`git commit -m 'Add some AmazingFeature'`)
4. 推送到分支 (`git push origin feature/AmazingFeature`)
5. 開啟 Pull Request

## 📄 許可證

此專案採用 MIT 許可證 - 查看 [LICENSE](LICENSE) 文件了解詳情

## 🐛 問題回報

如果您發現任何問題或有功能建議，請在 [Issues](../../issues) 頁面提出。

## 📞 聯繫方式

- 專案維護者: [您的姓名]
- 電子郵件: [您的郵箱]

---

**⭐ 如果這個專案對您有幫助，請給個 Star！**