# 🔒 安全指南

## ⚠️ 重要安全注意事項

### API Key 安全管理

1. **環境變數保護**
   - ✅ `.env` 檔案已在 `.gitignore` 中被排除
   - ✅ 使用 `.env.example` 作為模板
   - ❌ 絕對不要將真實的 API Key 提交到版控

2. **OpenAI API Key 設定**
   ```bash
   # 複製範例檔案
   cp server/.env.example server/.env
   
   # 編輯並填入真實的 API Key
   nano server/.env
   ```

3. **生產環境建議**
   - 使用雲端密鑰管理服務 (AWS Secrets Manager, Azure Key Vault)
   - 設定 API Key 輪換機制
   - 監控 API 使用量和異常存取

### Git 安全檢查

如果您曾經意外提交過含有 API Key 的檔案：

1. **立即撤銷 API Key**
   ```
   前往 OpenAI Dashboard → API Keys → 撤銷受影響的 Key
   ```

2. **清理 Git 歷史** (慎重操作)
   ```bash
   # 移除敏感檔案的所有歷史記錄
   git filter-branch --force --index-filter \
     "git rm --cached --ignore-unmatch server/.env" \
     --prune-empty --tag-name-filter cat -- --all
   
   # 強制推送 (會覆寫遠端歷史)
   git push origin --force --all
   ```

### 額外安全措施

1. **API 限制設定**
   - 在 OpenAI Dashboard 設定使用限額
   - 限制 API Key 的存取權限
   - 設定費用警告

2. **伺服器安全**
   - 使用 HTTPS (生產環境)
   - 實作 Rate Limiting
   - 加入請求驗證

3. **監控和日誌**
   ```javascript
   // 在 server/index.js 中加入安全日誌
   app.use((req, res, next) => {
     console.log(`${new Date().toISOString()} - ${req.method} ${req.path}`);
     next();
   });
   ```

### 部署安全檢查清單

- [ ] 環境變數正確設定
- [ ] 敏感檔案不在版控中
- [ ] API Key 有設定使用限額
- [ ] 啟用 HTTPS (生產環境)
- [ ] 設定防火牆規則
- [ ] 定期更新依賴套件

### 報告安全問題

如果發現安全漏洞，請：
1. 不要在公開場合討論
2. 直接聯繫專案維護者
3. 提供詳細的漏洞描述

---

**記住：安全是一個持續的過程，而不是一次性的任務！**