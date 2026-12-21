# aws-devops-learning-blog

雲育鏈 **A05 靜態部落格上雲（AWS DevOps 實戰）** 獨立教材儲存庫範本。

## 與 `cxcxc-io/docker-study-blog` 的實際對照

| 項目 | `docker-study-blog` | 本專案 `aws-devops-learning-blog` |
| --- | --- | --- |
| Quartz 版本 | `5.5.0`（使用 `quartz.config.yaml`） | 相同（`5.5.0`） |
| Node 需求 | `>= 22.22`（`Dockerfile` 使用 `node:22-slim`） | 相同（`buildspec.yml` 指定 `nodejs: 22`） |
| `.github/workflows` | **無**（以本機 / Docker build 為主） | 改用 **`buildspec.yml`**（AWS CodeBuild / CodePipeline） |
| 內容主題 | Docker 學習筆記 | Deployment Gap × 懂業務的架構師＋雲育鏈 AWS SAA CTA 方框 |
| 測試擋關 | 無 | 新增 `scripts/check-frontmatter.mjs`（檢查 `title` 與 `date`） |

## 常用指令

```bash
# 檢查文章 frontmatter（單元 06 測試擋關）
node scripts/check-frontmatter.mjs

# 安裝相依套件並建置靜態網站
npm ci
npx quartz build
```

## 延伸課程
- [雲育鏈 AWS 雲端解決方案架構師考證班（AWS SAA）](https://www.cxcxc.io/courses/aws-saa/)
