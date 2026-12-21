---
title: 第三篇：自動化測試擋關與 CloudWatch AI 排錯
date: 2026-12-21
tags: [testing, ci-cd, cloudwatch, aws-assistant]
---
自動化不是只負責「幫你推上去」，更重要的是**把會出錯的東西擋在上線前**。

在本專案的 `buildspec.yml` 中，我們在 `pre_build` 階段加上了一支格式檢查腳本（`scripts/check-frontmatter.mjs`）：

1. 自動掃描 `content/*.md` 每一篇筆記。
2. 確認開頭的 frontmatter 都寫有 `title` 與合法的 `date`（`YYYY-MM-DD`）。
3. 只要有任何一篇漏寫日期，CodeBuild 就會回傳錯誤碼 `1`、**立刻中斷 CodePipeline**，線上網站會安全保留上一個正常版本。

當流水線亮紅燈時，我們也不必瞎猜：從 CodePipeline 點進 CodeBuild 與 **CloudWatch Logs**，再搭配 **AWS assistant** 協助判讀錯誤訊息，就能快速找出問題並修正重跑。
