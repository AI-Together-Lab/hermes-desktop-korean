# 변경 기록

## [1.0.0] — 2026-12-28

첫 공개 릴리스. Hermes Agent Desktop 앱(버전 2026.8587 기준)의 인터페이스를 한국어로 표시하는 패키지임.

### 포함 항목

- `locales/ko.desktop.yaml` — 핵심 UI 로캘 오버레이(약 5,600개 키).
- 데스크톱 플러그인 12개(`desktop-plugins/ko-*`).
  - `ko-agent-profile` — 프로필(에이전트 디렉터리) 페이지. 새 디렉터리 구조 대응, `Your agents`, `All agents`, `AI accounts & keys`, `Open in Settings`, `기본 · This device` 등 번역.
  - `ko-app-misc` — `This device` 배지, 입력창 안내 문구(단어 분할 애니메이션 포함), 서브에이전트 작업 완료 카드 등 잔여 문구.
  - `ko-bot-context-menu` — 봇·에이전트 우클릭 메뉴 항목.
  - `ko-connections` — 연결 페이지와 앱 설명 60개.
  - `ko-data-main` — 데이터 화면 및 메인 번들의 남은 문구.
  - `ko-lib-dialogs` — 라이브러리 모음, 대화상자, 디자인 시스템 안내, 상태 표시 문구.
  - `ko-market` — Hermes 마켓과 에이전트 플러그인 페이지 정적 문구.
  - `ko-model-switch-warning` — 모델 전환 경고.
  - `ko-settings-home` — 설정 홈 화면.
  - `ko-settings-pages` — 설정 일반·게이트웨이, 온보딩·첫 실행 안내, 자동 시작 안내, 기기 설정.
  - `ko-sidebar-nav` — 사이드바의 연결·Hermes 마켓·알림 라벨.
  - `ko-voice-settings` — 에이전트 음성 설정 페이지, 설정 메뉴의 음성 항목, 음성 모드 상태줄·오류 문구(조사 이/가 처리 포함).
- 설치·제거 스크립트(`install.ps1`, `install.sh`, `uninstall.ps1`) — 데스크톱 플러그인 폴더를 이름 고정 없이 자동 탐색.
- 실행 화면 스크린샷(`docs/screenshots/`) — 대화, 연결, 설정, Hermes 마켓 화면.

### 참고

- 앱 설치 파일은 수정하지 않음. 로캘 오버레이 파일과 로컬 데스크톱 플러그인 폴더만 사용하며, 플러그인을 끄거나 제거하면 원래 영어 표시로 돌아감.
- 마켓의 플러그인 이름·설명과 각종 모델명·브랜드명은 고유명사·제공 데이터로 그대로 둠.
