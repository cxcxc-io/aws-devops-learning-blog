import fs from "node:fs";
import path from "node:path";

const contentDir = path.resolve("content");
const files = fs
  .readdirSync(contentDir)
  .filter((name) => name.endsWith(".md"))
  .sort();

const errors = [];

for (const file of files) {
  const fullPath = path.join(contentDir, file);
  const raw = fs.readFileSync(fullPath, "utf8");
  const match = raw.match(/^---\r?\n([\s\S]*?)\r?\n---/);

  if (!match) {
    errors.push(`[缺 frontmatter] ${file}：開頭缺少 --- 區塊`);
    continue;
  }

  const frontmatter = match[1];
  const hasTitle = /^title:\s*.+/m.test(frontmatter);
  const dateMatch = frontmatter.match(/^date:\s*(\d{4}-\d{2}-\d{2})\s*$/m);

  if (!hasTitle) {
    errors.push(`[缺 title] ${file}：請補上 title 欄位`);
  }
  if (!dateMatch) {
    errors.push(`[缺或格式錯誤 date] ${file}：請使用 YYYY-MM-DD 格式（例如 date: 2026-12-21）`);
  }
}

if (errors.length > 0) {
  console.error("❌ Frontmatter 檢查未通過，已中斷建置：");
  for (const err of errors) {
    console.error("  - " + err);
  }
  process.exit(1);
}

console.log(`✅ Frontmatter 檢查通過（共檢查 ${files.length} 篇 Markdown 檔案）`);
