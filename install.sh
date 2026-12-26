#!/usr/bin/env bash
# Hermes Agent 데스크톱 앱용 한국어 UI 오버레이 설치 스크립트 (macOS / Linux)
# - locales/ko.desktop.yaml 과 desktop-plugins/*/plugin.js 를
#   $HERMES_HOME (기본 ~/.hermes) 아래로 복사합니다.
# - 기존 파일이 있으면 <파일>.bak_<yyyyMMdd_HHmmss> 로 백업한 뒤 덮어씁니다.
# - hermes CLI 가 있으면 display.language 를 ko 로 설정합니다 (실패는 경고만).
set -euo pipefail

DRY_RUN=0
HERMES_HOME_ARG=""
SOURCE_DIR=""

usage() {
  cat <<'EOF'
사용법: bash install.sh [옵션]
  --hermes-home <경로>   Hermes 홈 디렉터리 (기본: $HERMES_HOME, 없으면 ~/.hermes)
  --source-dir <경로>    저장소 폴더 (기본: 이 스크립트가 있는 폴더)
  --dry-run, -n          실제 변경 없이 예정된 작업만 출력
  -h, --help             이 도움말
EOF
}

while [ $# -gt 0 ]; do
  case "$1" in
    --dry-run|-n) DRY_RUN=1; shift ;;
    --hermes-home)
      [ $# -ge 2 ] || { echo "오류: --hermes-home 값이 필요합니다" >&2; exit 2; }
      HERMES_HOME_ARG="$2"; shift 2 ;;
    --hermes-home=*) HERMES_HOME_ARG="${1#*=}"; shift ;;
    --source-dir)
      [ $# -ge 2 ] || { echo "오류: --source-dir 값이 필요합니다" >&2; exit 2; }
      SOURCE_DIR="$2"; shift 2 ;;
    --source-dir=*) SOURCE_DIR="${1#*=}"; shift ;;
    -h|--help) usage; exit 0 ;;
    *) echo "알 수 없는 옵션: $1" >&2; usage >&2; exit 2 ;;
  esac
done

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"

if [ -z "$SOURCE_DIR" ]; then
  SOURCE_DIR="$SCRIPT_DIR"
fi
if [ ! -d "$SOURCE_DIR" ]; then
  echo "오류: 소스 폴더를 찾을 수 없습니다: $SOURCE_DIR" >&2
  exit 1
fi
SOURCE_ROOT="$(cd "$SOURCE_DIR" && pwd)"

SRC_LOCALE="$SOURCE_ROOT/locales/ko.desktop.yaml"
SRC_PLUGINS="$SOURCE_ROOT/desktop-plugins"

if [ ! -f "$SRC_LOCALE" ]; then
  echo "오류: 소스 파일이 없습니다: $SRC_LOCALE" >&2
  exit 1
fi
if [ ! -d "$SRC_PLUGINS" ]; then
  echo "오류: 소스 폴더가 없습니다: $SRC_PLUGINS" >&2
  exit 1
fi

PLUGIN_NAMES=()
PLUGIN_FILES=()
for dir in "$SRC_PLUGINS"/*/; do
  [ -d "$dir" ] || continue
  name="$(basename "$dir")"
  if [ -f "$dir/plugin.js" ]; then
    PLUGIN_NAMES+=("$name")
    PLUGIN_FILES+=("${dir}plugin.js")
  fi
done
if [ "${#PLUGIN_NAMES[@]}" -eq 0 ]; then
  echo "오류: desktop-plugins 아래에 plugin.js 를 가진 플러그인 폴더가 없습니다: $SRC_PLUGINS" >&2
  exit 1
fi

if [ -n "$HERMES_HOME_ARG" ]; then
  HERMES_HOME_TARGET="$HERMES_HOME_ARG"
elif [ -n "${HERMES_HOME:-}" ]; then
  HERMES_HOME_TARGET="$HERMES_HOME"
else
  HERMES_HOME_TARGET="$HOME/.hermes"
fi

if [ ! -d "$HERMES_HOME_TARGET" ]; then
  echo "오류: Hermes 홈 디렉터리를 찾을 수 없습니다: $HERMES_HOME_TARGET" >&2
  echo "      Hermes Agent 데스크톱 앱을 먼저 한 번 실행했는지 확인하거나 --hermes-home 으로 지정하세요." >&2
  exit 1
fi
HERMES_HOME_TARGET="$(cd "$HERMES_HOME_TARGET" && pwd)"

TARGET_LOCALES_DIR="$HERMES_HOME_TARGET/locales"
TARGET_LOCALE="$TARGET_LOCALES_DIR/ko.desktop.yaml"
TARGET_PLUGINS_DIR="$HERMES_HOME_TARGET/desktop-plugins"
STAMP="$(date +%Y%m%d_%H%M%S)"

if [ "$DRY_RUN" -eq 1 ]; then
  echo "== Hermes 데스크톱 한국어 UI 오버레이 설치 (dry-run: 실제 변경 없음) =="
else
  echo "== Hermes 데스크톱 한국어 UI 오버레이 설치 =="
fi
echo "소스       : $SOURCE_ROOT"
echo "Hermes 홈  : $HERMES_HOME_TARGET"
echo

step() {
  if [ "$DRY_RUN" -eq 1 ]; then
    echo "[dry-run] $1"
  else
    echo "$1"
  fi
}

CREATED_DIRS=()
COPIED_FILES=()
BACKUP_FILES=()

ensure_dir() {
  local d="$1"
  if [ -d "$d" ]; then
    return 0
  fi
  step "폴더 생성: $d"
  if [ "$DRY_RUN" -eq 0 ]; then
    mkdir -p "$d"
  fi
  CREATED_DIRS+=("$d")
}

install_one_file() {
  local src="$1"
  local dst="$2"
  ensure_dir "$(dirname "$dst")"
  if [ -f "$dst" ]; then
    local bak="${dst}.bak_${STAMP}"
    step "백업: $dst -> $bak"
    if [ "$DRY_RUN" -eq 0 ]; then
      cp -p "$dst" "$bak"
    fi
    BACKUP_FILES+=("$bak")
  else
    step "신규: $dst"
  fi
  step "복사: $src -> $dst"
  if [ "$DRY_RUN" -eq 0 ]; then
    cp "$src" "$dst"
  fi
  COPIED_FILES+=("$dst")
}

ensure_dir "$TARGET_LOCALES_DIR"
ensure_dir "$TARGET_PLUGINS_DIR"
for name in "${PLUGIN_NAMES[@]}"; do
  ensure_dir "$TARGET_PLUGINS_DIR/$name"
done

install_one_file "$SRC_LOCALE" "$TARGET_LOCALE"
for i in "${!PLUGIN_NAMES[@]}"; do
  name="${PLUGIN_NAMES[$i]}"
  install_one_file "${PLUGIN_FILES[$i]}" "$TARGET_PLUGINS_DIR/$name/plugin.js"
done

echo
if ! command -v hermes >/dev/null 2>&1; then
  echo "[경고] hermes CLI 를 PATH 에서 찾지 못해 display.language 설정을 건너뜁니다. 앱 설정에서 언어를 '한국어'로 직접 선택하세요."
elif [ "$DRY_RUN" -eq 1 ]; then
  echo "[dry-run] 실행 예정: hermes config set display.language ko"
else
  if hermes config set display.language ko >/dev/null 2>&1; then
    echo "CLI 설정 완료: display.language = ko"
  else
    echo "[경고] hermes config set display.language ko 가 실패했습니다. 앱 설정에서 언어를 '한국어'로 직접 선택하세요."
  fi
fi

echo
echo "== 요약 =="
if [ "$DRY_RUN" -eq 1 ]; then
  echo "모드: dry-run (파일/폴더/설정 변경 없음)"
else
  echo "모드: 실제 설치 완료"
fi

echo "복사할/복사된 파일: ${#COPIED_FILES[@]}개"
for f in "${COPIED_FILES[@]}"; do
  echo "  - $f"
done

if [ "${#BACKUP_FILES[@]}" -gt 0 ]; then
  echo "백업 생성: ${#BACKUP_FILES[@]}개"
  for b in "${BACKUP_FILES[@]}"; do
    echo "  - $b"
  done
else
  echo "백업 생성: 없음 (덮어쓴 기존 파일 없음)"
fi

if [ "${#CREATED_DIRS[@]}" -gt 0 ]; then
  echo "폴더 생성: ${#CREATED_DIRS[@]}개"
  for d in "${CREATED_DIRS[@]}"; do
    echo "  - $d"
  done
fi

echo
echo "다음 단계: Hermes 데스크톱 앱을 완전히 종료한 뒤 다시 실행하세요."
echo "  (창만 닫는 것으로는 부족합니다. 앱이 백그라운드에 남아 있으면 변경 사항이 반영되지 않습니다.)"
