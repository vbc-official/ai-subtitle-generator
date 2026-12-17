# AI Subtitle Generator - Bilingual Reference Templates

## 1. English Example: 16:9 YouTube Tutorial (`.srt` Format)

### Subtitle Spec Summary
- **Format**: `.srt` (SubRip)
- **Aspect Ratio**: `16:9` (Max 42 chars/line, max 2 lines)
- **Target Speed**: `15-20 CPS`

```srt
1
00:00:00,400 --> 00:00:03,600
Welcome back to our quick guide
on building faster workflows.

2
00:00:03,700 --> 00:00:07,300
Today, you will learn how to automate
your daily reports in three steps.

3
00:00:07,400 --> 00:00:10,600
First, open the settings panel
and connect your data source.
```

**QC Check (EN)**:
- Cue 1: 59 chars / 3.2s = `18.4 CPS`; Cue 2: 68 chars / 3.6s = `18.9 CPS`; Cue 3: 58 chars / 3.2s = `18.1 CPS`.
- Line breaks fall cleanly before prepositions (`on building`) and conjunctions (`and connect`).

---

## 2. Vietnamese Example: 9:16 Reels / TikTok (`.vtt` WebVTT Format)

### Thông số phụ đề
- **Định dạng**: `.vtt` (WebVTT, dấu chấm trước mili-giây)
- **Tỷ lệ khung hình**: `9:16` (Tối đa 32 ký tự/dòng để không bị che bởi giao diện)
- **Vùng an toàn**: Đặt phụ đề ở khoảng 22%-30% tính từ đáy màn hình

```vtt
WEBVTT

00:00:00.300 --> 00:00:02.800
Bạn thường mất bao lâu
để tạo phụ đề cho video?

00:00:02.900 --> 00:00:05.700
Với công cụ AI mới này,
mọi thứ chỉ tốn vài giây.

00:00:05.800 --> 00:00:08.900
Hãy cùng xem cách ngắt dòng
chuẩn xác và dễ đọc nhất nhé.
```

**Kiểm tra chất lượng (VI)**:
- Dòng dài nhất: `để tạo phụ đề cho video?` (24 ký tự <= 32 ký tự giới hạn 9:16).
- Tốc độ đọc Cue 1: 45 ký tự / 2.5s = `18.0 CPS` (đạt chuẩn 15-20 CPS).
- Không tách rời từ ghép tiếng Việt (`công cụ`, `ngắt dòng`, `chuẩn xác`).

---

## 3. Phrase-Boundary Line Break Cheat Sheet (Quy tắc ngắt dòng)

- **Good (EN)**: `Open the settings panel` / `and connect your account.`
- **Bad (EN)**: `Open the settings panel and` / `connect your account.`
- **Good (VI)**: `Hãy cùng xem cách ngắt dòng` / `chuẩn xác và dễ đọc nhất nhé.`
- **Bad (VI)**: `Hãy cùng xem cách ngắt` / `dòng chuẩn xác và dễ đọc nhất nhé.`
