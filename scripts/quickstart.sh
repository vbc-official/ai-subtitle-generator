#!/usr/bin/env bash
set -euo pipefail

SKILL_SLUG="ai-subtitle-generator"
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"

case "${1:---info}" in
  --info)
    printf 'Skill: %s\n' "${SKILL_SLUG}"
  printf '%s\n' "1. Converting a video script, transcript, or rough caption dump into valid .srt or .vtt format"
  printf '%s\n' "2. Fixing overcrowded, fast-flashing, or awkwardly wrapped auto-generated captions (YouTube, CapCut, Premiere)"
  printf '%s\n' "3. Preparing bilingual or single-language subtitles for 16:9 widescreen or 9:16 vertical short-form video"
    ;;
  --template)
    python "${SCRIPT_DIR}/run_skill.py" --template "${2:-input-template.json}"
    ;;
  --validate)
    python "${SCRIPT_DIR}/run_skill.py" --validate "${2:?Missing JSON file}"
    ;;
  *)
    echo "Usage: bash scripts/quickstart.sh [--info | --template FILE | --validate FILE]"
    exit 1
    ;;
esac
