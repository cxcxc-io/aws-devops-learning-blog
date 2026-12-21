---
title: 第二篇：從 GitHub 搬到 AWS DevOps 流水線
date: 2026-12-21
tags: [aws, devops, codecommit, codepipeline, codebuild, amplify]
---
把同一份 Quartz 靜態部落格從 GitHub 搬到 AWS，每一個環節其實都找得到一對一的對應：

| 開發環節 | 本地／GitHub 方案 | AWS DevOps 方案 |
| --- | --- | --- |
| 專案與帳本 | GitHub 個人帳號 | 新版 AWS 專案制帳號（設預算提醒） |
| 程式碼託管 | GitHub Repository | **AWS CodeCommit** |
| 自動化流水線 | GitHub Actions 觸發器 | **AWS CodePipeline** |
| 測試與建置 | `npm ci` + `quartz build` | **AWS CodeBuild**（`buildspec.yml`） |
| 網站託管與 HTTPS | GitHub Pages | **AWS Amplify Hosting** |
| 錯誤調查與日誌 | Actions Log | **CloudWatch Logs + AWS assistant** |

當程式碼、建置、部署、日誌與權限都集中在同一個雲端平台裡，**單一安全邊界**與**雲端 AI 監管排錯**的優勢才會真正發揮出來。
