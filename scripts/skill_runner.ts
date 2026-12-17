import fs from "node:fs";
import path from "node:path";

export interface AiSkillSpec {
  slug: string;
  title: string;
  description: string;
  prompts: string[];
  requiredFields: string[];
}

export const SKILL_SPEC: AiSkillSpec = {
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

export function createTemplate(): Record<string, string> {
  const out: Record<string, string> = {};
  for (const f of SKILL_SPEC.requiredFields) out[f] = "";
  return out;
}

export function validateInput(payload: Record<string, unknown>): { slug: string; ready: boolean; missing: string[] } {
  const missing = SKILL_SPEC.requiredFields.filter((f) => {
    const v = payload[f];
    return v === undefined || v === null || String(v).trim() === "";
  });
  return { slug: SKILL_SPEC.slug, ready: missing.length === 0, missing };
}

if (process.argv[1] && process.argv[1].endsWith("skill_runner.ts")) {
  const args = process.argv.slice(2);
  const valIdx = args.indexOf("--validate");
  if (valIdx !== -1 && args[valIdx + 1]) {
    const parsed = JSON.parse(fs.readFileSync(path.resolve(args[valIdx + 1]), "utf8")) as Record<string, unknown>;
    console.log(JSON.stringify(validateInput(parsed), null, 2));
  } else {
    console.log(JSON.stringify({ slug: SKILL_SPEC.slug, title: SKILL_SPEC.title, fields: SKILL_SPEC.requiredFields }, null, 2));
  }
}
