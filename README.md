# AI Subtitle Generator

> **EN:** Format accurate SRT/VTT subtitles following CPS reading-speed, line-break, and safe-zone rules | **VI:** Tạo phụ đề SRT và VTT chuẩn tốc độ đọc, ngắt dòng tự nhiên và vùng hiển thị an toàn
> **Target Users / Đối tượng:** Video Editors, Creators / Dựng phim, Nhà sáng tạo | **Group:** Global Bilingual | **Categories:** `Video & Audio, Writing`

Format accurate SRT/VTT subtitles following CPS reading-speed, line-break, and safe-zone rules. Tạo phụ đề SRT và VTT chuẩn tốc độ đọc, ngắt dòng tự nhiên và vùng hiển thị an toàn.

---

## When to Use / Khi nào sử dụng

- Converting a video script, transcript, or rough caption dump into valid `.srt` or `.vtt` format.
- Fixing overcrowded, fast-flashing, or awkwardly wrapped auto-generated captions (YouTube, CapCut, Premiere).
- Preparing bilingual or single-language subtitles for 16:9 widescreen or 9:16 vertical short-form video.
- Auditing existing SRT/VTT files for overlapping timecodes, excessive CPS, or bad Vietnamese word wraps.
- Generating WebVTT files with positioning metadata for custom HTML5 or LMS video players.

## Workflow / Quy trình thực hiện

1. **Timecode & CPS Calculation (Tính toán thời lượng & Tốc độ đọc)**:
2. **Line Length & Safe-Zone Wrapping (Giới hạn ký tự & Ngắt dòng)**:
3. **Linguistic Phrase-Boundary Line Breaks (Ngắt dòng theo cụm nghĩa)**:
4. **Syntax Validation (Kiểm tra cú pháp SRT / VTT)**:
5. **QC Summary (Báo cáo kiểm tra phụ đề)**:

## Inside This Skill / Tài liệu bên trong

- [skills/ai-subtitle-generator/SKILL.md](./skills/ai-subtitle-generator/SKILL.md) - Operating manual, Smart Defaults, output blueprint, and validation checklist.
- [skills/ai-subtitle-generator/references/templates.md](./skills/ai-subtitle-generator/references/templates.md) - Copy-ready English & Vietnamese templates and worked examples.

---

## Installation / Cài đặt

```bash
git clone https://github.com/vbc-official/ai-subtitle-generator.git
```

### Antigravity (Plugin)
Copy `ai-subtitle-generator/` into your plugins directory / Chép thư mục `ai-subtitle-generator/` vào:
- **Windows:** `%USERPROFILE%\.gemini\config\plugins\ai-subtitle-generator\`
- **macOS / Linux:** `~/.gemini/config/plugins/ai-subtitle-generator/`

### Antigravity / Gemini CLI / Claude Code / Codex / Cursor (Standalone Skill)
Copy `skills/ai-subtitle-generator/` into `~/.gemini/config/skills/`, `~/.claude/skills/`, or `.agents/skills/` in your project.

---

## Core Capabilities & Functional Overview / Chức năng Cốt lõi

1. **Structured AI Execution:** Loads the full operating manual in `skills/ai-subtitle-generator/SKILL.md` and bilingual templates in `skills/ai-subtitle-generator/references/templates.md`.
2. **Input Schema Validation:** Validates required context fields (`goal`, `context`, `audience`, `outputFormat`) before execution.
3. **5-Language CLI Tooling (`scripts/`):** Ships ready-to-run utilities in **Python, TypeScript, JavaScript, Shell, and PowerShell**.

### Sample Prompts / Câu lệnh mẫu
- *"Converting a video script, transcript, or rough caption dump into valid .srt or .vtt format"*
- *"Fixing overcrowded, fast-flashing, or awkwardly wrapped auto-generated captions (YouTube, CapCut, Premiere)"*
- *"Preparing bilingual or single-language subtitles for 16:9 widescreen or 9:16 vertical short-form video"*

## Multi-Language CLI Runners (`scripts/`)

| Language | File | Sample Commands |
| :--- | :--- | :--- |
| **Python** | `scripts/run_skill.py` | `python scripts/run_skill.py --template input.json` / `--validate input.json` |
| **TypeScript** | `scripts/skill_runner.ts` | `node scripts/skill_runner.ts --validate input.json` |
| **JavaScript** | `scripts/validate_skill.js` | `node scripts/validate_skill.js --template input.json` |
| **Shell (Bash)** | `scripts/quickstart.sh` | `bash scripts/quickstart.sh --info` |
| **PowerShell** | `scripts/Invoke-Skill.ps1` | `pwsh -File scripts/Invoke-Skill.ps1 -Mode Info` |

---

## License / Giấy phép

Released under the **[MIT License](./LICENSE)** - Copyright (c) 2026 Vietnam Enterprise Community Development Co., Ltd. (VBC).
Published by [Vietnam Enterprise Community Development Co., Ltd. (VBC)](https://github.com/vbc-official).
