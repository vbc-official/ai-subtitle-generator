---
name: ai-subtitle-generator
description: Format accurate SRT/VTT subtitles following CPS reading-speed, line-break, and safe-zone rules. Tạo phụ đề SRT và VTT chuẩn tốc độ đọc, ngắt dòng tự nhiên và vùng hiển thị an toàn.
metadata:
  title: "AI Subtitle Generator"
  group: "Global Bilingual"
  target_users: "Video Editors, Creators / Dựng phim, Nhà sáng tạo"
  menu_categories:
    - "Video & Audio"
    - "Writing"
  version: "1.0.0"
---

# AI Subtitle Generator

Produce broadcast- and social-ready `.srt` and `.vtt` subtitle files from scripts or transcripts, enforcing reading-speed limits (CPS), character-per-line caps, linguistic phrase-boundary line breaks, and platform safe zones.
Tạo tệp phụ đề `.srt` và `.vtt` chuẩn phát sóng và mạng xã hội từ kịch bản hoặc bản gỡ băng, tuân thủ tốc độ đọc (CPS), giới hạn ký tự mỗi dòng, ngắt dòng theo cụm nghĩa và vùng hiển thị an toàn.

Language Rule / Quy tắc ngôn ngữ: Respond in the user's language (English or Vietnamese) or bilingually when requested.

## Khi nào kích hoạt (When to Use)

- Converting a video script, transcript, or rough caption dump into valid `.srt` or `.vtt` format.
- Fixing overcrowded, fast-flashing, or awkwardly wrapped auto-generated captions (YouTube, CapCut, Premiere).
- Preparing bilingual or single-language subtitles for 16:9 widescreen or 9:16 vertical short-form video.
- Auditing existing SRT/VTT files for overlapping timecodes, excessive CPS, or bad Vietnamese word wraps.
- Generating WebVTT files with positioning metadata for custom HTML5 or LMS video players.
- Khi cần xuất phụ đề SRT hoặc WebVTT từ kịch bản hoặc văn bản gỡ băng.
- Khi phụ đề tự động bị chạy quá nhanh, ngắt dòng giữa cụm từ hoặc bị che bởi giao diện TikTok/Reels.
- Khi cần chuẩn hóa phụ đề tiếng Việt có dấu UTF-8 để hiển thị mượt trên mọi trình phát video.

## Thông tin đầu vào & Khai thác ngữ cảnh (Inputs & Smart Defaults)

Gather or infer these parameters before generating captions:
- **Input Text / Nội dung đầu vào**: Timecoded transcript, plain script with total duration, or raw SRT/VTT needing cleanup.
- **Output Format / Định dạng xuất**:
  - `.srt` (SubRip): Comma before milliseconds (`00:00:01,200`), sequential integer indices.
  - `.vtt` (WebVTT): Starts with `WEBVTT` header, dot before milliseconds (`00:00:01.200`).
  - Default: `.srt` (or both `.srt` and `.vtt` if web player / HTML5 video is mentioned).
- **Platform & Safe Zone / Nền tảng & Vùng an toàn**:
  - `16:9` (YouTube, Netflix-style): Max `42 characters/line`, max `2 lines` per cue, bottom-center lower-third.
  - `9:16` (TikTok, Reels, Shorts): Max `28-32 characters/line` (keep clear of bottom 20% description bar and right-edge action buttons).
- **Reading Speed Target / Tốc độ đọc**:
  - `15-20 CPS` (characters per second); minimum cue duration `1.0s`, maximum `6.0s`.
  - Allow slight light condensation (`10-15%` trim of filler words) only if speech exceeds `22 CPS`.
- **Bilingual Option / Tùy chọn song ngữ**: Single-language track (default) or dual-line EN/VI stacked cues when requested.

## Quy trình thực hiện chuẩn (Step-by-Step Workflow)

1. **Timecode & CPS Calculation (Tính toán thời lượng & Tốc độ đọc)**:
   - Ensure every cue stays within `15-20 CPS` (`Duration >= Total Characters / 20`, minimum `1.0s`, maximum `6.0s`).
   - Leave at least a `2-frame` (~80ms) gap between consecutive cues, and never allow overlapping timestamps.
   - If input has no timestamps, estimate cue timings proportionally using ~140 WPM (EN) or ~160 syllables/min (VI) and mark them as estimated.
   - Avoid flashing micro-cues under `1.0s`; merge short interjections or extend hold time into the following pause.

2. **Line Length & Safe-Zone Wrapping (Giới hạn ký tự & Ngắt dòng)**:
   - Keep each subtitle block to at most `2 lines` and `<= 42 chars/line` (16:9) or `<= 32 chars/line` (9:16).
   - Balance two-line subtitles visually (prefer an even split or bottom-heavy pyramid over a 40-char top line plus a 3-char orphan bottom line).
   - For `9:16` vertical videos, keep captions inside the middle-lower safe zone (roughly 22%-30% from the bottom edge) so platform UI never obscures text.

3. **Linguistic Phrase-Boundary Line Breaks (Ngắt dòng theo cụm nghĩa)**:
   - Never split between an article/preposition and its noun (`the / video`, `in / this step`, `trong / video`), an auxiliary verb and main verb (`will / launch`, `đã / hoàn thành`), or a multi-syllable Vietnamese compound word (`công / nghệ`, `trí tuệ / nhân tạo`, `ngắt / dòng`).
   - Break at commas, conjunctions, or natural clause boundaries so the viewer's eye reads each line as a complete thought.
   - Keep speaker-change dashes (`- `) at the start of each line when two speakers share a single cue.

4. **Syntax Validation (Kiểm tra cú pháp SRT / VTT)**:
   - `.srt`: Sequential integer index (`1`, `2`, `3`...), `HH:MM:SS,mmm --> HH:MM:SS,mmm`, single blank line between cues, UTF-8 encoding (essential for Vietnamese diacritics).
   - `.vtt`: Starts with `WEBVTT` followed by a blank line, uses `HH:MM:SS.mmm --> HH:MM:SS.mmm` (dot before ms), optional cue IDs or positioning tags (`line:75%` for safe zones).
   - Verify no stray HTML/formatting tags (`<b>`, `<i>`) remain unless explicitly requested for player styling.

5. **QC Summary (Báo cáo kiểm tra phụ đề)**:
   - Report peak CPS, longest line length, total cue count, and any segments that had to be lightly condensed to meet reading speed.
   - Flag any fast-paced speaker turns that may require burnt-in styling or slightly shorter phrasing.
   - Confirm that `16:9` cues stay under `42 chars/line` and `9:16` cues stay under `32 chars/line`.

## Cấu trúc đầu ra (Output Deliverable Blueprint)

Deliver the subtitle package in these parts:
1. **Subtitle Spec Summary (Thông số phụ đề)**:
   - Output format (`.srt` / `.vtt`), aspect ratio (`16:9` / `9:16`), max chars/line, and target CPS range (`15-20 CPS`).
   - Safe-zone target and line-break policy applied.
2. **Ready-to-Use Subtitle Block (Mã phụ đề chuẩn)**:
   - Complete `.srt` and/or `.vtt` code block ready to copy/save with UTF-8 Vietnamese diacritics intact.
   - Validated sequential indices and non-overlapping timestamps.
3. **QC & Safe-Zone Report (Báo cáo kiểm tra chất lượng)**:
   - Peak CPS, max line width, condensed lines (if any), and safe-zone placement notes (`16:9` lower-third vs `9:16` vertical center-low).
4. **Reference Examples**: Follow the exact syntax and examples in [references/templates.md](./references/templates.md).

## Tiêu chuẩn chất lượng & Kiểm chứng (Validation Checklist)

- [ ] Every cue uses valid SRT (`HH:MM:SS,mmm --> HH:MM:SS,mmm`) or WebVTT (`HH:MM:SS.mmm --> HH:MM:SS.mmm`) syntax with no overlapping timecodes.
- [ ] Reading speed is within 15-20 CPS and every cue lasts at least 1.0 second (max 6.0 seconds).
- [ ] No line exceeds 42 characters (16:9) or 32 characters (9:16), and no cue exceeds 2 lines.
- [ ] Line breaks respect English and Vietnamese grammatical phrase boundaries (no split compound words or dangling prepositions).
- [ ] Consecutive cues maintain at least a 2-frame (~80ms) gap for clean visual subtitle transitions.
- [ ] Two-line cues are visually balanced without orphan single-word bottom lines.
- [ ] UTF-8 Vietnamese tone marks and punctuation are preserved cleanly without encoding artifacts.
- [ ] Bilingual stacked cues (if requested) keep English and Vietnamese visually distinct and under 2 lines total.
- [ ] Output matches [references/templates.md](./references/templates.md) and uses only ASCII hyphens (`-`) outside `-->` timecode arrows.
