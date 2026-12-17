#!/usr/bin/env node
"use strict";

const fs = require("fs");
const path = require("path");
const SKILL_SPEC = {
  "slug": "ai-subtitle-generator",
  "title": "AI Subtitle Generator - Format accurate SRT/VTT subtitles following CPS reading-speed, line-break, and safe-zone rules | Tạo phụ đề SRT và VTT chuẩn tốc độ đọc, ngắt dòng tự nhiên và vùng hiển thị an toàn",
  "description": "Format accurate SRT/VTT subtitles following CPS reading-speed, line-break, and safe-zone rules. Tạo phụ đề SRT và VTT chuẩn tốc độ đọc, ngắt dòng tự nhiên và vùng hiển thị an toàn. Target: Video Editors, Creators / Dựng phim, Nhà sáng tạo.",
  "prompts": [
    "Converting a video script, transcript, or rough caption dump into valid .srt or .vtt format",
    "Fixing overcrowded, fast-flashing, or awkwardly wrapped auto-generated captions (YouTube, CapCut, Premiere)",
    "Preparing bilingual or single-language subtitles for 16:9 widescreen or 9:16 vertical short-form video"
  ],
  "requiredFields": [
    "goal",
    "context",
    "audience",
    "outputFormat"
  ]
};

function buildTemplate() {
  const tpl = {};
  for (const f of SKILL_SPEC.requiredFields) tpl[f] = "";
  return tpl;
}

function validateInput(payload) {
  const missing = SKILL_SPEC.requiredFields.filter((f) => payload[f] === undefined || payload[f] === null || String(payload[f]).trim() === "");
  return { slug: SKILL_SPEC.slug, ready: missing.length === 0, missing };
}

if (require.main === module) {
  const args = process.argv.slice(2);
  const tplIdx = args.indexOf("--template");
  if (tplIdx !== -1 && args[tplIdx + 1]) {
    fs.writeFileSync(path.resolve(args[tplIdx + 1]), JSON.stringify(buildTemplate(), null, 2) + "\n", "utf8");
  } else {
    console.log(JSON.stringify({ slug: SKILL_SPEC.slug, title: SKILL_SPEC.title, fields: SKILL_SPEC.requiredFields }, null, 2));
  }
}
module.exports = { SKILL_SPEC, buildTemplate, validateInput };
