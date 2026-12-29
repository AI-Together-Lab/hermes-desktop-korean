# Hermes Agent Desktop 한국어 언어팩 (헤르메스 한글 패치 · 한글화)

Hermes Agent Desktop 한국어 언어팩(헤르메스 한글 패치 · 한글화). 헤르메스 한글·한글화로 메뉴, 연결, 설정, 대화 화면을 바꿔 줍니다. Korean UI patch · Korean language pack · Korean localization for Hermes Desktop.

검색어: 헤르메스 한글 · 헤르메스 한글화 · 헤르메스 한국어 · 한국어 언어팩 · Hermes 한글 · Hermes 한글화 · Hermes 한국어 · Hermes Korean · Hermes Korean localization · Hermes Korean UI · Hermes Korean language pack · Hermes Agent 한글 패치 · Hermes Desktop Korean · hermes-desktop-korean · 한국어 UI 패치.

현재 버전: **v1.0.0** (2026-12-28) · [릴리스 v1.0.0 및 설치 파일(zip)](https://github.com/AI-Together-Lab/hermes-desktop-korean/releases/tag/v1.0.0) · [전체 릴리스 목록](https://github.com/AI-Together-Lab/hermes-desktop-korean/releases) · [변경 기록](CHANGELOG.md)

Hermes Agent 데스크톱 앱은 아직 한국어 인터페이스를 지원하지 않습니다. 이 저장소는 앱을 수정하지 않고, 앱이 읽는 로캘 오버레이 파일 하나(`locales/ko.desktop.yaml`)와 앱이 직접 읽지 못하는 나머지 문구를 화면에서 바꿔 주는 데스크톱 플러그인들(`desktop-plugins/ko-*`)로 한국어 UI를 적용합니다.

## 실행 화면

![Hermes Agent 한국어 UI 적용 화면 — 사이드바 메뉴, 대화 화면, 입력창 안내 문구](docs/screenshots/hermes-korean-ui.png)

사이드바 메뉴(대화·프로필·연결·Hermes 마켓·라이브러리·예약된 작업·받은편지함·알림·설정), 입력창 안내 문구(홈_샤샤에게 무엇이든 물어보세요), 대화 영역이 한국어로 표시되는 실제 앱 화면임.

### 연결 화면

![연결 화면 — 제목, 탭, 검색, 필터, 카드 설명, 관리 버튼이 한국어로 표시됨](docs/screenshots/connections.png)

### 설정 화면

![설정 화면 — 설정 홈의 검색, 안내 배너, 계정 및 데이터·모델·화면과 알림 구역이 한국어로 표시됨](docs/screenshots/settings.png)

### Hermes 마켓 화면

![Hermes 마켓 화면 — 제목, 부제목, 탭(플러그인·스킬), 검색창, 필터, 구역 제목이 한국어로 표시됨](docs/screenshots/market.jpg)

플러그인 이름과 설명은 마켓 제공 데이터라 영어 원문 그대로 표시됨.

## 번역 범위

| 대상 | 내용 |
| --- | --- |
| `locales/ko.desktop.yaml` | 핵심 UI 로캘 오버레이. 앱 번들의 영어 라벨 키를 한국어로 덮어씁니다. |
| `ko-agent-profile` | 에이전트 프로필 페이지 라벨 (앱 번들에 포함되어 YAML로 닿지 않는 문구) |
| `ko-app-misc` | "This device" 배지, 채팅 입력창 자리표시자/제안 라벨, "Subagent Task Completed" 카드 제목 등 잔여 문구 |
| `ko-bot-context-menu` | 봇/에이전트 컨텍스트 메뉴 항목 |
| `ko-connections` | Connections 페이지(제목, 탭, 검색, 필터, 앱 카드, 시트/대화상자)와 앱 설명 60개 |
| `ko-data-main` | 데이터 화면 및 메인 번들의 남은 문구 |
| `ko-model-switch-warning` | 모델 전환 경고 문구 |
| `ko-settings-home` | 설정 홈 페이지(검색, 배너, 섹션 카드) |
| `ko-sidebar-nav` | 좌측 사이드바의 Connections / Hermes Market / Notifications 행 라벨 |
| `ko-voice-settings` | 에이전트 음성(Voice) 설정 페이지와 음성 관련 설정 메뉴 |
| `ko-settings-pages` | 설정 일반·게이트웨이, 온보딩·첫 실행 안내, 자동 시작 안내, 기기 설정 |
| `ko-lib-dialogs` | 라이브러리 모음, 대화상자, 디자인 시스템 안내, 상태 표시 문구 |
| `ko-market` | Hermes 마켓 페이지와 에이전트 플러그인 페이지의 정적 문구 |

앱 자체에 원래 한국어가 들어 있는 부분은 그대로 두고, 영어로만 표시되던 문구를 한국어로 바꾸는 방식입니다.

## 요구 사항

- Hermes Agent 데스크톱 앱 (Windows에서 개발/검증, 앱 버전 **2026.8587** 기준)
- Windows: **PowerShell 5.1 이상**
- macOS/Linux: `bash` (참고용 스크립트 — Hermes 홈은 `~/.hermes` 또는 `$HERMES_HOME`)
- 네트워크(설치 파일 다운로드용), `git`(선택)

> 앱 버전은 보장되지 않습니다. 앱 업데이트로 새 영어 문구가 추가되면 그 부분은 영어로 남을 수 있습니다. [업데이트 시 동작](#업데이트-시-동작) 참고.

## 빠른 설치 (Windows)

PowerShell에서 아래 한 줄을 실행합니다. 저장소 zip을 임시 폴더에 내려받아 `install.ps1`을 실행하고, 기존 파일은 자동으로 백업합니다.

```powershell
$r="$env:TEMP\hdk"; Remove-Item $r -Recurse -Force -EA 0; irm https://codeload.github.com/AI-Together-Lab/hermes-desktop-korean/zip/refs/heads/main -OutFile "$r.zip"; Expand-Archive "$r.zip" $r -Force; & "$((Get-ChildItem $r -Directory)[0].FullName)\install.ps1"
```

먼저 무엇이 바뀔지 확인만 하려면 끝에 `-DryRun`을 붙입니다.

```powershell
$r="$env:TEMP\hdk"; Remove-Item $r -Recurse -Force -EA 0; irm https://codeload.github.com/AI-Together-Lab/hermes-desktop-korean/zip/refs/heads/main -OutFile "$r.zip"; Expand-Archive "$r.zip" $r -Force; & "$((Get-ChildItem $r -Directory)[0].FullName)\install.ps1" -DryRun
```

스크립트 실행 정책 때문에 막히면 `powershell -ExecutionPolicy Bypass -File .\install.ps1` 형태로 실행하세요.

git 저장소를 직접 받는 방법:

```powershell
git clone https://github.com/AI-Together-Lab/hermes-desktop-korean.git
cd hermes-desktop-korean
powershell -ExecutionPolicy Bypass -File .\install.ps1
```

## 빠른 설치 (macOS / Linux)

```bash
curl -fsSL https://codeload.github.com/AI-Together-Lab/hermes-desktop-korean/tar.gz/refs/heads/main | tar xz
bash hermes-desktop-korean-main/install.sh        # 미리 보기: --dry-run
```

```bash
git clone https://github.com/AI-Together-Lab/hermes-desktop-korean.git && bash hermes-desktop-korean/install.sh
```

`~/.hermes` 대신 다른 경로를 쓰려면 `HERMES_HOME=/경로 bash install.sh` 또는 `--hermes-home /경로`를 사용합니다.

## 수동 설치

스크립트를 쓰지 않고 직접 복사해도 됩니다. 아래 `<HERMES_HOME>`은 Windows에서 `%LOCALAPPDATA%\hermes`, macOS/Linux에서 `~/.hermes`입니다.

1. Hermes 데스크톱 앱을 **완전히 종료**합니다.
2. 기존 파일이 있으면 백업합니다: `<HERMES_HOME>\locales\ko.desktop.yaml`, `<HERMES_HOME>\desktop-plugins\ko-*\plugin.js`
3. 복사합니다.

   ```text
   locales\ko.desktop.yaml                 ->  <HERMES_HOME>\locales\ko.desktop.yaml
   desktop-plugins\ko-*\plugin.js                    ->  <HERMES_HOME>\desktop-plugins\ko-*\plugin.js
   (desktop-plugins 아래 ko-* 폴더에 plugin.js가 있으면 모두 복사)
   ```

4. (선택) 언어를 `ko`로 설정합니다.

   ```powershell
   hermes config set display.language ko
   ```

5. Hermes 데스크톱 앱을 다시 실행합니다.

## 설치 스크립트 옵션

| 스크립트 | 옵션 | 설명 |
| --- | --- | --- |
| `install.ps1` | `-HermesHome <경로>` | Hermes 홈 지정. 기본값은 `%LOCALAPPDATA%\hermes`, 없으면 `$HOME\.hermes` |
| `install.ps1` | `-SourceDir <경로>` | 저장소 폴더 지정. 기본값은 스크립트가 있는 폴더 |
| `install.ps1` | `-DryRun` | 폴더 생성/백업/복사/CLI 설정을 하지 않고 예정 작업만 출력 |
| `install.sh` | `--hermes-home <경로>` | Hermes 홈 지정. 기본값은 `$HERMES_HOME`, 없으면 `~/.hermes` |
| `install.sh` | `--source-dir <경로>` | 저장소 폴더 지정 |
| `install.sh` | `--dry-run`, `-n` | 예정 작업만 출력 |
| `uninstall.ps1` | `-HermesHome <경로>`, `-DryRun` | 오버레이 파일과 `desktop-plugins\ko-*` 폴더 제거 (plugin.js가 있는 폴더를 자동 열거, 미리 보기 지원) |

두 설치 스크립트 모두:

- 기존 `ko.desktop.yaml` 과 각 `plugin.js` 를 `<파일>.bak_<yyyyMMdd_HHmmss>` 로 백업한 뒤 덮어씁니다. 여러 번 실행해도 안전합니다(실행할 때마다 새 타임스탬프 백업).
- `hermes` CLI 가 PATH에 있으면 `hermes config set display.language ko` 를 실행하고, 없거나 실패하면 경고만 출력하고 계속 진행합니다. 이 경우 앱 설정에서 언어를 직접 `한국어`로 고르세요.
- 마지막에 앱을 **완전히 종료했다가 다시 실행**하라고 안내합니다.

## 동작 방식 / 파일 맵

```text
hermes-desktop-korean/
├─ locales/
│  └─ ko.desktop.yaml          # 로캘 오버레이 (약 371KB) — 앱의 영어 키를 한국어로 덮어씀
├─ docs/screenshots/           # README에 넣은 실행 화면 캡처
├─ desktop-plugins/            # 앱이 자동으로 읽는 데스크톱 플러그인 (각 폴더에 plugin.js)
│  ├─ ko-agent-profile/
│  ├─ ko-app-misc/
│  ├─ ko-bot-context-menu/
│  ├─ ko-connections/
│  ├─ ko-data-main/
│  ├─ ko-lib-dialogs/
│  ├─ ko-market/
│  ├─ ko-model-switch-warning/
│  ├─ ko-settings-home/
│  ├─ ko-settings-pages/
│  ├─ ko-sidebar-nav/
│  └─ ko-voice-settings/
├─ install.ps1                 # Windows 설치 스크립트 (PowerShell 5.1+)
├─ install.sh                  # macOS/Linux 설치 스크립트 (bash)
├─ uninstall.ps1               # Windows 제거 스크립트
├─ LICENSE                     # MIT
└─ .gitignore
```

- **YAML 오버레이**: 앱이 UI 문자열을 로드할 때 `locales/ko.desktop.yaml` 의 키가 영어 기본값을 덮어씁니다. 앱을 수정하지 않으므로 업데이트 후에도 그대로 동작합니다.
- **데스크톱 플러그인**: 앱 번들에 하드코딩되어 YAML로 닿지 않는 문구를, 렌더링된 텍스트 노드를 제자리에서 바꾸는 방식으로 번역합니다. 플러그인이 해제(dispose)되면 원래 텍스트로 되돌립니다. 번역 대상 라벨만 정확히 매칭하고, 모르는 라벨은 건드리지 않습니다.
- 앱 코드, 실행 파일, 데이터베이스는 전혀 수정하지 않습니다. 파일 복사만 합니다.

## 업데이트 시 동작

- 앱 업데이트로 **새 영어 문구가 추가**되면 해당 문구는 번역이 없어 영어로 표시됩니다. 기존 키의 의미가 바뀐 경우에도 영어 원문이 보일 수 있습니다.
- 앱 업데이트가 사용자 추가 파일(`locales/`, `desktop-plugins/`)을 지우지 않으면 오버레이는 계속 유지됩니다. 업데이트 후 영어가 다시 보인다면 `install.ps1`을 다시 실행하면 됩니다(기존 파일은 자동 백업).
- 새 번역을 추가하려면 `locales/ko.desktop.yaml` 에 키를 추가하거나, 하드코딩 문구라면 해당 `plugin.js` 에 라벨 매핑을 추가한 뒤 앱을 재시작하세요.

## 비활성화 / 제거

- **잠시 끄기**: 앱 설정에서 표시 언어를 `English`(또는 다른 언어)로 바꾸거나, `hermes config set display.language en` 을 실행합니다. 또는 `<HERMES_HOME>\locales\ko.desktop.yaml` 과 `desktop-plugins\ko-*` 폴더의 이름을 바꿔 두면 앱이 읽지 않습니다.
- **제거 (Windows)**:

  ```powershell
  powershell -ExecutionPolicy Bypass -File .\uninstall.ps1 -DryRun   # 미리 보기
  powershell -ExecutionPolicy Bypass -File .\uninstall.ps1
  ```

  `locales\ko.desktop.yaml` 과 `desktop-plugins\ko-*` 폴더(plugin.js가 있는 폴더를 자동으로 찾아 모두 삭제)를 지웁니다. 설치 때 만든 `*.bak_*` 백업은 남겨 둡니다.
- **제거 (macOS/Linux)**: `rm -f ~/.hermes/locales/ko.desktop.yaml && rm -rf ~/.hermes/desktop-plugins/ko-*`
- 제거 후 앱을 완전히 재시작하세요. 원래 영어로 되돌리려면 `hermes config set display.language en` 을 실행합니다.

## 개인정보

- 자격 증명, API 키, 토큰, 대화 기록, 개인 데이터를 **수집하거나 포함하지 않습니다**. 저장소에는 UI 문자열과 이를 적용하는 스크립트만 있습니다.
- 스크립트는 네트워크로 아무것도 전송하지 않습니다. 로컬 파일 복사와 `hermes config set` 호출만 합니다.
- `hermes config set display.language ko` 는 Hermes 설정 파일의 표시 언어 항목 하나만 바꿉니다.

## 라이선스

MIT — [LICENSE](LICENSE). Copyright (c) 2026 AI Together Lab.
