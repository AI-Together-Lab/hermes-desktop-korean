// Korean strings for the inline `en` locale tables of seven desktop bundle
// chunks that ship no Korean:
//   * settings-general        — the General settings page (groups, summaries, rows)
//   * settings-pages-copy     — settings page copy (archive, gateways, keybinds,
//                               messaging, vault, configuration, ...)
//   * onboarding              — agent settings sections, voice engine states, profile
//   * gateway-settings        — "Allow agent tools" toggle copy
//   * gateway-autostart-offer — appearance settings (text/chat/layout/device)
//   * user-device-setting     — ripgrep / commands & computer use copy
//   * first-time-copy         — splash, landing, recovery, check-in, developer view
// Every table was extracted with a brace matcher and evaluated in node; the
// values below are the exact English strings as they render.
// The plugin rewrites matching whole text nodes (whitespace preserved) and the
// aria-label / title attribute of any element whose value is an exact table
// string, and restores the byte-exact originals on dispose or when the locale
// leaves Korean.
//
// Modelled on ko-app-misc / ko-sidebar-nav: window-flag guard, ko-only,
// ownership-first translation (re-applied if the app reverts to English,
// restored byte-exact), scoped observers plus a 1500 ms self-healing sweep.
// Never touches chat transcripts, code blocks, editable fields, inputs,
// session rows, the sidebar/global navigation or roster rows.
//
// Strings that belong to sibling plugins are left to them:
//   * "This device"            — ko-app-misc translates it everywhere
//   * "Give Hermes a task"     — ko-app-misc (composer placeholder)
//   * agent section descriptions already in ko-agent-profile's dictionary
//   * brand names (Hermes, Hermes Agent) stay Latin.

export const STRINGS = Object.freeze({
  // ── settings-general-Dz9wrXXw.js (46 strings) ──────────────────────────
  'Responses': '응답',
  'Memory': '메모리',
  'Long chats': '긴 대화',
  'Project': '프로젝트',
  'Execution': '실행',
  'Subagents and multi-model setups': '서브에이전트 및 멀티 모델 구성',
  'Additional chat options': '추가 대화 옵션',
  'Budgets and compression tuning': '예산과 압축 조정',
  'Repository discovery, shell environment and file limits': '저장소 탐색, 셸 환경, 파일 제한',
  'Retries, timeouts and output limits': '재시도, 시간 초과, 출력 제한',
  'Approval timeouts, reload confirmation and private URLs': '승인 시간 초과, 다시 불러오기 확인, 비공개 URL',
  'Private network access and local URL routing': '사설 네트워크 접근과 로컬 URL 라우팅',
  'Custom endpoints and environment variables': '사용자 지정 엔드포인트와 환경 변수',
  'Toolsets and tool-use enforcement': '도구 세트와 도구 사용 강제',
  'Personality': '성격',
  'The default style for new chats. You can still steer tone in any chat.': '새 대화의 기본 말투예요. 어느 대화에서든 말투를 조정할 수 있어요.',
  'Show reasoning': '추론 표시',
  'How the model’s thinking appears, when it shares it.': '모델이 생각을 공유할 때 어떻게 표시할지 정해요.',
  'Persistent memory': '지속 메모리',
  'Save durable memories that help future chats.': '다음 대화에 도움이 되는 기억을 오래 보관해요.',
  'User profile': '사용자 프로필',
  'Keep a compact profile of your preferences.': '선호를 간단한 프로필로 보관해요.',
  'Memory provider': '메모리 제공자',
  'Where memories are stored.': '기억이 저장되는 위치예요.',
  'Context engine': '컨텍스트 엔진',
  'What keeps long chats within the model’s context.': '긴 대화를 모델의 컨텍스트 안에 유지하는 방식이에요.',
  'Auto-compression': '자동 압축',
  'Summarize older context when a chat gets long.': '대화가 길어지면 오래된 컨텍스트를 요약해요.',
  'Speech to text': '음성-텍스트 변환',
  'Turn your voice messages into text.': '음성 메시지를 텍스트로 바꿔요.',
  'Speech-to-text provider': '음성-텍스트 제공자',
  'Transcribes what you say.': '말한 내용을 받아 적어요.',
  'Read responses aloud': '응답 소리로 읽기',
  'Speak this agent’s replies automatically.': '이 에이전트의 답변을 자동으로 소리 내어 읽어요.',
  'Text-to-speech provider': '텍스트-음성 제공자',
  'Turns replies into speech.': '답변을 음성으로 바꿔요.',
  'Working directory': '작업 디렉터리',
  'Default folder for this agent’s tool and terminal work.': '이 에이전트의 도구와 터미널 작업에 쓰는 기본 폴더예요.',
  'Code execution mode': '코드 실행 모드',
  'How strictly code stays inside the current project.': '코드를 현재 프로젝트 안에 얼마나 엄격히 제한할지 정해요.',
  'Execution backend': '실행 백엔드',
  'Where terminal commands run.': '터미널 명령이 실행되는 위치예요.',
  'Max agent steps': '에이전트 최대 단계',
  'Most tool-calling turns before a run stops.': '실행이 멈추기 전까지 도구를 호출할 수 있는 최대 턴 수예요.',
  'Passwords & logins': '비밀번호 및 로그인',
  'Credentials the browser agent can use.': '브라우저 에이전트가 사용할 수 있는 자격 증명이에요.',

  // ── settings-pages-copy-Bm7e_h0G.js (55 strings; "After N days" and
  //    "N agents" are function templates handled below) ─────────────────────
  'Archive': '보관',
  'New chats': '새 대화',
  'Alerts from this browser when Hermes needs you while the tab is in the background.': '탭이 백그라운드에 있을 때 Hermes가 도움이 필요하면 이 브라우저에서 알려 줘요.',
  'Alerts from this computer when Hermes needs you while the app is in the background.': '앱이 백그라운드에 있을 때 Hermes가 도움이 필요하면 이 컴퓨터에서 알려 줘요.',
  'Key bindings for this browser. Click a shortcut to change it.': '이 브라우저의 단축키예요. 단축키를 눌러 바꿀 수 있어요.',
  'Key bindings for this computer. Click a shortcut to change it.': '이 컴퓨터의 단축키예요. 단축키를 눌러 바꿀 수 있어요.',
  'Saved to this browser': '이 브라우저에 저장됨',
  'Saved on this computer': '이 컴퓨터에 저장됨',
  'Archive after': '보관 시점',
  'Never': '안 함',
  'Archived chats': '보관된 대화',
  'Unarchive chats or delete them permanently.': '보관한 대화를 보관 해제하거나 영구 삭제해요.',
  'View archive': '보관함 보기',
  'Hide archive': '보관함 숨기기',
  'Your Nous account: plan, credits and payment. The same on every device you sign in to.': 'Nous 계정의 요금제, 크레딧, 결제 정보예요. 로그인한 모든 기기에서 같아요.',
  'Where your agents run, and the machines Hermes can reach. Agents are discovered from the machines you connect.': '에이전트가 실행되는 곳과 Hermes가 연결할 수 있는 컴퓨터예요. 연결한 컴퓨터에서 에이전트를 찾아요.',
  'Chat history and where new chats start, across all agents.': '모든 에이전트의 대화 기록과 새 대화가 시작되는 위치예요.',
  'Version details for this app and your machines.': '이 앱과 컴퓨터의 버전 정보예요.',
  'Connection mode': '연결 모드',
  'This machine': '이 컴퓨터',
  'Saved connections': '저장된 연결',
  'Every machine running Hermes that this app can reach.': '이 앱이 연결할 수 있는, Hermes가 실행 중인 모든 컴퓨터예요.',
  'Manage': '관리',
  'Remote updates and diagnostics': '원격 업데이트 및 진단',
  'What’s new': '새 소식',
  'Check for updates': '업데이트 확인',
  'Build, runtime and install details': '빌드, 런타임, 설치 정보',
  'Key bindings': '단축키',
  'Reset shortcuts to defaults': '단축키를 기본값으로 되돌리기',
  'Less common alerts': '덜 흔한 알림',
  'Browser notifications': '브라우저 알림',
  'Completion sound': '완료 소리',
  'Plan & credits': '요금제 및 크레딧',
  'Scheduled': '예약',
  'Each run starts fresh and posts where you choose.': '매 실행은 새로 시작하고, 선택한 곳에 결과를 올려요.',
  'Fallback models': '대체 모델',
  'Backup provider and model pairs tried in order if the main model fails or hits a rate limit.': '주 모델이 실패하거나 사용 한도에 걸리면 순서대로 시도하는 예비 제공자·모델 조합이에요.',
  'Add key': '키 추가',
  'Channels': '채널',
  'Messages sent here reach this agent.': '여기로 보낸 메시지가 이 에이전트에 전달돼요.',
  'Add channel': '채널 추가',
  'Reconnect': '다시 연결',
  'Saved credentials': '저장된 자격 증명',
  'Logins, cards and addresses, stored encrypted. The model never sees the password.': '암호화해 저장한 로그인, 카드, 주소예요. 모델은 비밀번호를 볼 수 없어요.',
  'Password managers': '비밀번호 관리자',
  'Unlock once per session to let the agent use them.': '세션마다 한 번 잠금을 풀면 에이전트가 사용할 수 있어요.',
  'Hermes is offline. Saved credentials appear once it reconnects.': 'Hermes가 오프라인 상태예요. 다시 연결되면 저장된 자격 증명이 나타나요.',
  'Configuration': '구성',
  "Download this agent's settings as a JSON file.": '이 에이전트의 설정을 JSON 파일로 내려받아요.',
  'Replace settings with a previously exported JSON file.': '이전에 내보낸 JSON 파일로 설정을 바꿔요.',
  'Return every setting to Hermes defaults. This cannot be undone.': '모든 설정을 Hermes 기본값으로 되돌려요. 되돌릴 수 없어요.',
  'Export': '내보내기',
  'Import': '가져오기',
  'Reset…': '초기화…',

  // ── onboarding-YRAubXpH.js, table 1 of 3: agent settings sections
  //    (38 strings; 5 descriptions belong to ko-agent-profile, 2 templates) ─
  'General': '일반',
  'Access': '접근',
  'Runtime': '실행',
  'Runtime & Limits': '실행 및 제한',
  'Browser & Logins': '브라우저 및 로그인',
  'Providers & Keys': '제공자 및 키',
  'Safety & Approvals': '안전 및 승인',
  'This setting is not part of this agent. Choose a section below.': '이 설정은 이 에이전트에 속하지 않아요. 아래에서 섹션을 고르세요.',
  'Plain text or Markdown. Changes apply to new chats.': '일반 텍스트 또는 Markdown이에요. 변경 내용은 새 대화부터 적용돼요.',
  'Characters': '글자 수',
  'Conversation': '대화',
  'Listening': '듣기',
  'Speaking': '말하기',
  'Recording, transcription, and provider options': '녹음, 받아쓰기, 제공자 옵션',
  'Automatic: nothing ready': '자동: 준비된 항목 없음',
  'Automatic (speech-to-text is off)': '자동(음성-텍스트 꺼짐)',
  'Not in your plan': '요금제에 없음',
  'No speech-to-text provider can run for this agent yet. Voice input fails until one is set up: Local Whisper below, or pick another provider.': '이 에이전트에서 실행할 수 있는 음성-텍스트 제공자가 아직 없어요. 하나를 설정할 때까지 음성 입력이 되지 않아요. 아래의 로컬 Whisper를 쓰거나 다른 제공자를 고르세요.',
  'Or use an API key instead:': '또는 API 키를 대신 사용하세요:',
  'Your Nous plan doesn’t include speech-to-text. Change your plan, or pick another provider.': 'Nous 요금제에는 음성-텍스트가 포함되지 않아요. 요금제를 바꾸거나 다른 제공자를 고르세요.',
  'View plans': '요금제 보기',
  'There are two kinds of voice call. Live voice (GPT-Live, Grok Voice, Gemini Live) talks with you in real time and hands real tasks to the agent; it needs a ChatGPT or xAI sign-in, or an API key from OpenAI, xAI or Gemini (an OpenAI API key bills $0.05 per minute for the voice layer). Voice Chat (not live) hears you, lets the agent answer, then reads the reply aloud, using the speech-to-text and text-to-speech settings below.': '음성 통화에는 두 가지가 있어요. 실시간 음성(GPT-Live, Grok Voice, Gemini Live)은 실시간으로 대화하고 실제 작업을 에이전트에 넘겨요. ChatGPT 또는 xAI 로그인이나 OpenAI, xAI, Gemini의 API 키가 필요해요(OpenAI API 키는 음성 계층에 분당 $0.05가 청구돼요). 음성 채팅(비실시간)은 말을 듣고 에이전트가 답하게 한 뒤, 아래의 음성-텍스트·텍스트-음성 설정을 사용해 답변을 소리 내어 읽어요.',
  'Name, color, and where this agent runs.': '이름, 색상, 이 에이전트가 실행되는 위치예요.',
  'Which models this agent uses, and what happens when one fails.': '이 에이전트가 쓰는 모델과, 실패했을 때의 동작이에요.',
  'How this agent talks to you and handles what you send it.': '이 에이전트가 어떻게 말하고 보낸 내용을 어떻게 처리할지 정해요.',
  'What this agent remembers between chats, and how it handles long ones.': '이 에이전트가 대화 사이에 기억하는 내용과 긴 대화를 처리하는 방식이에요.',
  'How this agent listens and talks back.': '이 에이전트가 듣고 답하는 방식이에요.',
  'Turn off any tools this agent shouldn’t use.': '이 에이전트가 쓰지 말아야 할 도구는 꺼 두세요.',
  'Choose the skills this agent can use.': '이 에이전트가 사용할 수 있는 스킬을 골라요.',
  'The plugins installed for this agent.': '이 에이전트에 설치된 플러그인이에요.',
  'Tasks this agent runs on a schedule, and where it sends the results.': '이 에이전트가 일정에 따라 실행하는 작업과 결과를 보내는 곳이에요.',
  'When this agent asks first, and what it can see and reach.': '이 에이전트가 먼저 확인하는 시점과, 보고 접근할 수 있는 범위예요.',
  'Saved logins this agent can use, and how its browser behaves.': '이 에이전트가 쓸 수 있는 저장된 로그인과 브라우저 동작 방식이에요.',

  // ── onboarding-YRAubXpH.js, table 2 of 3: agent profile (18 strings) ────
  'Identity': '기본 정보',
  'Shown in the agent list and chat headers.': '에이전트 목록과 대화 헤더에 표시돼요.',
  'Files': '파일',
  'Agent folder': '에이전트 폴더',
  'Where this agent’s config, SOUL.md and memory live.': '이 에이전트의 설정, SOUL.md, 메모리가 있는 곳이에요.',
  'Start a new agent from a copy of this one.': '이 에이전트를 복사해 새 에이전트를 시작해요.',
  'Delete agent': '에이전트 삭제',
  'Permanently removes this agent and its settings.': '이 에이전트와 설정을 영구 삭제해요.',
  'Color': '색상',
  'Tints this agent in the list.': '목록에서 이 에이전트에 색을 입혀요.',
  'Environment keys': '환경 키',
  'Variables and API keys in this agent’s .env file.': '이 에이전트의 .env 파일에 있는 변수와 API 키예요.',
  'Edit keys': '키 편집',
  'Default agent': '기본 에이전트',
  'Used for new chats when you don’t pick an agent.': '에이전트를 고르지 않으면 새 대화에 사용돼요.',
  'Used for new chats when you don’t pick an agent. To change it, make another agent the default.': '에이전트를 고르지 않으면 새 대화에 사용돼요. 바꾸려면 다른 에이전트를 기본으로 설정하세요.',

  // ── onboarding-YRAubXpH.js, table 3 of 3: voice engine states
  //    (9 strings; 6 templates below) ─────────────────────────────────────
  'Auto: live when ready': '자동: 준비되면 실시간',
  'Voice Chat (not live)': '음성 채팅(비실시간)',
  'The call button starts Voice Chat (not live).': '통화 버튼을 누르면 음성 채팅(비실시간)으로 통화해요.',
  'No live voice is set up yet. To make calls live, sign in to a Nous account with paid access (GPT-Live runs on it), or get one of the engines below ready.': '아직 실시간 음성이 설정되지 않았어요. 실시간으로 통화하려면 유료 이용 권한이 있는 Nous 계정으로 로그인하거나(GPT-Live가 여기서 실행돼요), 아래 엔진 중 하나를 준비하세요.',
  'Ready': '준비됨',
  'Ready: signed in to Nous': '준비됨: Nous 로그인 상태',
  'Not set up': '설정되지 않음',
  'Calls use Voice Chat (not live)': '통화에 음성 채팅(비실시간) 사용',
  'Live voice needs a Nous account with paid access, a ChatGPT sign-in, or an OpenAI, xAI or Gemini key': '실시간 음성에는 유료 이용 권한이 있는 Nous 계정, ChatGPT 로그인, 또는 OpenAI·xAI·Gemini 키가 필요해요',

  // ── gateway-settings-wRQBSPZo.js (3 strings) ───────────────────────────
  'Allow agent tools': '에이전트 도구 허용',
  'Let your agent run terminal and file tools on this machine over SSH.': '에이전트가 SSH로 이 컴퓨터에서 터미널과 파일 도구를 실행할 수 있게 해요.',
  'Agent tools': '에이전트 도구',

  // ── gateway-autostart-offer-CqC4sX8M.js, table 1 of 4: appearance rows
  //    (34 strings; "This device" is left to ko-app-misc) ────────────────
  'Text': '텍스트',
  'Chat': '대화',
  'Layout': '레이아웃',
  'Interface scale': '인터페이스 크기',
  'Sizes menus and controls. Ctrl/Cmd + and − work too.': '메뉴와 컨트롤 크기를 조절해요. Ctrl/Cmd + 와 − 도 돼요.',
  'Chat font': '대화 글꼴',
  'Swap in a readability face such as OpenDyslexic.': 'OpenDyslexic 같은 읽기 편한 글꼴로 바꿔요.',
  'Text direction': '텍스트 방향',
  'Auto follows each paragraph’s first letter. Code stays left-to-right.': '자동은 문단의 첫 글자를 따라요. 코드는 왼쪽에서 오른쪽으로 유지돼요.',
  'Tool calls': '도구 호출',
  'Simple hides raw payloads; Technical shows full input and output.': '간단히는 원본 데이터를 숨기고, 기술적으로는 입력과 출력 전체를 보여 줘요.',
  'Hide code diffs': '코드 차이 숨기기',
  'Show file edits as a one-line summary of lines added and removed.': '파일 편집을 추가·삭제된 줄 수를 보여 주는 한 줄 요약으로 표시해요.',
  'Link previews': '링크 미리보기',
  'Rich embeds from sites like YouTube and X.': 'YouTube, X 같은 사이트의 리치 임베드예요.',
  'Message reactions': '메시지 반응',
  'Emoji tapbacks on messages, both ways.': '메시지에 이모지 반응을 양방향으로 달아요.',
  'Vibe hearts': '하트 반응',
  'Floating hearts when you say thanks.': '고맙다고 말하면 하트가 떠다녀요.',
  'Message bubble transparency': '메시지 말풍선 투명도',
  'Solid at 0%; outline only at 100%.': '0%면 불투명, 100%면 테두리만 보여요.',
  'Collapse thinking': '생각 접기',
  'Keep Hermes’s reasoning tucked away until you open it.': 'Hermes의 추론을 펼치기 전까지 접어 둬요.',
  'Spacing': '간격',
  'How much room rows take in lists and the sidebar.': '목록과 사이드바에서 행이 차지하는 공간이에요.',
  'Reading width': '읽기 너비',
  'How wide chat messages and the composer stretch on large monitors.': '큰 모니터에서 대화 메시지와 입력창이 얼마나 넓게 펼쳐질지 정해요.',
  'Thread timeline': '대화 타임라인',
  'Navigation bars along the right edge of a conversation.': '대화 오른쪽 가장자리의 탐색 막대예요.',
  'Model pricing': '모델 가격',
  'Show per-million-token prices in the model picker.': '모델 선택기에 100만 토큰당 가격을 보여 줘요.',
  'Welcome screen': '환영 화면',
  'Wordmark and prompt on an empty chat.': '빈 대화에 워드마크와 요청 예시를 보여 줘요.',

  // ── gateway-autostart-offer-CqC4sX8M.js, table 2 of 4 (3 strings) ──────
  'Comfortable': '편안하게',
  'Wide': '넓게',
  'Full': '가득',

  // ── gateway-autostart-offer-CqC4sX8M.js, table 3 of 4 (12 strings) ─────
  'Choose how Hermes looks. Every appearance setting is on this page.': 'Hermes의 모습을 골라요. 모든 화면 설정이 이 페이지에 있어요.',
  'Reading & display': '읽기 및 표시',
  'Text size': '글자 크기',
  'Scales chat text and the composer.': '대화 텍스트와 입력창 크기를 조절해요.',
  'Default': '기본',
  'Interface language. Chats stay in whatever language you write.': '인터페이스 언어예요. 대화는 쓰는 언어 그대로 유지돼요.',
  'Tips & guided tours': '팁 및 안내 투어',
  'Occasional hints while you learn the app. Turns off after 30 days.': '앱을 익히는 동안 가끔 힌트를 보여 줘요. 30일 후에 꺼져요.',
  'Background artwork': '배경 아트워크',
  'Paints an artwork behind the app. Off leaves the plain background and its grain.': '앱 뒤에 아트워크를 그려요. 끄면 단색 배경과 그레인이 남아요.',
  'Background artwork is only available on the default Portal theme.': '배경 아트워크는 기본 Portal 테마에서만 사용할 수 있어요.',
  'Switch to Portal': 'Portal로 전환',

  // ── gateway-autostart-offer-CqC4sX8M.js, table 4 of 4 (11 strings) ────
  'Color mode': '색 모드',
  'Use light or dark colors, or follow your system setting.': '밝게 또는 어둡게 쓰거나 시스템 설정을 따라요.',
  'Accent': '강조 색',
  'Set the color for highlights and selected controls.': '하이라이트와 선택된 컨트롤의 색을 정해요.',
  'Sidebar view': '사이드바 보기',
  'Spacious cards, best if you run a few agents on one device.': '여유 있는 카드형이에요. 한 기기에서 에이전트 몇 개를 돌릴 때 좋아요.',
  'Compact': '컴팩트',
  'Slimmer rows that still leave comfortable breathing room.': '더 얇은 행이지만 여유는 남겨 둬요.',
  'Extra compact': '초간단',
  'Maximum density to fit as many chats on screen as possible.': '화면에 대화를 최대한 많이 담는 밀도예요.',

  // ── user-device-setting-Ce8JKtLg.js, table 1 of 2: ripgrep (5 strings) ─
  'Download ripgrep from GitHub to search files with rg. All agents with terminal permission on this computer can use it. Installation grants no device access.': 'rg로 파일을 검색할 수 있게 GitHub에서 ripgrep을 내려받아요. 이 컴퓨터에서 터미널 권한이 있는 모든 에이전트가 사용할 수 있어요. 설치해도 기기 접근 권한은 생기지 않아요.',
  'Download cancelled.': '내려받기를 취소했어요.',
  'Could not download or verify ripgrep.': 'ripgrep을 내려받거나 확인하지 못했어요.',
  'This copy could not be verified. Remove it before reinstalling.': '이 파일을 확인하지 못했어요. 다시 설치하기 전에 삭제하세요.',
  'Not available for this computer.': '이 컴퓨터에서는 사용할 수 없어요.',

  // ── user-device-setting-Ce8JKtLg.js, table 2 of 2: commands & computer
  //    use (7 strings; 2 templates below) ─────────────────────────────────
  'Commands and computer use': '명령 및 컴퓨터 사용',
  'Commands': '명령',
  'Computer use': '컴퓨터 사용',
  'Installed. Available in new chats.': '설치했어요. 새 대화부터 사용할 수 있어요.',
  'Could not download or verify these tools.': '이 도구들을 내려받거나 확인하지 못했어요.',
  'Could not remove these tools. An agent may still be using them.': '이 도구들을 삭제하지 못했어요. 에이전트가 아직 쓰고 있을 수 있어요.',

  // ── first-time-copy-ZlFWMPFs.js: splash / landing / recovery / check-in
  //    (116 strings; "Hermes", "Hermes Agent" stay Latin, "Give Hermes a
  //    task" belongs to ko-app-misc) ────────────────────────────────────
  'Welcome to Hermes': 'Hermes에 오신 것을 환영해요',
  'Give it a task. It learns how you work and keeps going while you’re away.': '일을 맡겨 보세요. 어떻게 일하는지 배우고, 자리를 비운 동안에도 계속 진행해요.',
  'What Hermes does': 'Hermes가 하는 일',
  'Connections': '연결',
  'Don’t just ask, assign.': '묻기만 하지 말고 맡겨 보세요.',
  'e.g. “research my 5 biggest competitors, compare their pricing, cite sources”': '예: “우리 경쟁사 5곳을 조사해서 가격을 비교하고 출처를 밝혀 줘”',
  'A team of experts. Each one gets smarter over time.': '전문가 팀이에요. 각자 시간이 갈수록 똑똑해져요.',
  'e.g. a research agent that knows your industry': '예: 업계를 잘 아는 리서치 에이전트',
  'Set it once. Hermes keeps checking.': '한 번만 설정하면 Hermes가 계속 확인해요.',
  'e.g. a table for 2 opening up, a sold-out item back in stock': '예: 2인 테이블 예약이 열렸을 때, 품절 상품이 다시 들어왔을 때',
  'Connect your everyday apps.': '매일 쓰는 앱을 연결하세요.',
  'e.g. “check my gmail, add the meeting to my calendar, post the notes in slack and create tasks in Linear”': '예: “내 Gmail 확인하고, 캘린더에 회의 추가하고, Slack에 메모 올리고, Linear에 작업을 만들어 줘”',
  'Select your style': '스타일 선택',
  'Theme and choose your Hermes artwork.': '테마와 Hermes 아트워크를 골라요.',
  'Make it yours': '나만의 것으로 만들기',
  'Your Hermes': '나의 Hermes',
  'Back': '뒤로',
  'Blue': '파랑',
  'Violet': '보라',
  'Pink': '분홍',
  'Red': '빨강',
  'Orange': '주황',
  'Yellow': '노랑',
  'Green': '초록',
  'Cyan': '청록',
  'Make it beautiful': '아름답게 꾸미기',
  'Selected': '선택됨',
  'Ascend': '어센드',
  'Cathedral': '성당',
  'Forest': '숲',
  'Angel': '천사',
  'Sword': '검',
  'Throne': '왕좌',
  'Lattice': '격자',
  'Wing': '날개',
  'Vanilla': '바닐라',
  'Ready to get started?': '시작할 준비 되셨나요?',
  'Click anywhere in the nav to close. Find this again in notifications.': '왼쪽 메뉴 아무 곳이나 누르면 닫혀요. 알림에서 다시 볼 수 있어요.',
  'Sign up': '가입',
  'Look around': '둘러보기',
  'Let’s get to work': '시작해 볼까요',
  'Hermes works in your browser too': 'Hermes는 브라우저에서도 동작해요',
  'Open your cloud machine’s agents from any browser, even your phone.': '클라우드 컴퓨터의 에이전트를 어떤 브라우저에서든, 휴대폰에서도 열 수 있어요.',
  'Open in browser': '브라우저에서 열기',
  'Dismiss': '닫기',
  'Your own Hermes, set up in about a minute.': '1분쯤이면 나만의 Hermes를 설정해요.',
  'Sign up to start': '가입하고 시작하기',
  'Meet Hermes': 'Hermes 만나 보기',
  'See what your agent can do.': '에이전트가 무엇을 할 수 있는지 보세요.',
  'Open': '열기',
  'How’s Hermes going so far?': 'Hermes는 지금까지 어떠세요?',
  'Keep going with what works, or try something new.': '잘 되는 건 계속하고, 새로운 것도 해 보세요.',
  'Welcome to Hermes Agent': 'Hermes Agent에 오신 것을 환영해요',
  'Welcome to Hermes Portal': 'Hermes Portal에 오신 것을 환영해요',
  'Give your agent a task': '에이전트에게 일 맡기기',
  'Welcome back.': '다시 오신 것을 환영해요.',
  'What would you like your agent to work on?': '에이전트가 어떤 일을 했으면 좋겠어요?',
  'Good to see you again.': '다시 만나서 반가워요.',
  'Your chats and Library are here whenever you need them.': '대화와 라이브러리는 필요할 때 언제든 여기 있어요.',
  'Create an Account': '계정 만들기',
  'Access 200+ cutting-edge models and built-in tools.': '200개가 넘는 최신 모델과 기본 제공 도구를 써 보세요.',
  'You': '나',
  'Just now': '방금',
  'I can do that': '그거 할 수 있어요',
  'Sign up and I’ll start on it right away. Your own agent will be ready in about a minute.': '가입하면 바로 시작해요. 나만의 에이전트는 1분쯤이면 준비돼요.',
  'Sign in / Recovery': '로그인 / 복구',
  'Let’s try signing in again': '다시 로그인해 볼까요',
  'The sign-in window closed before we could finish. Your request is still saved.': '로그인 창이 끝나기 전에 닫혔어요. 요청은 그대로 저장해 뒀어요.',
  'The sign-in window closed before we could finish.': '로그인 창이 끝나기 전에 닫혔어요.',
  'Where signing in stands': '로그인 진행 상황',
  'Your account': '계정',
  'One account for Hermes and Nous': 'Hermes와 Nous는 하나의 계정',
  'Unverified': '확인 안 됨',
  'Your request': '내 요청',
  'Saved': '저장됨',
  'Opening Hermes': 'Hermes 여는 중',
  'This should only take a moment': '잠시면 돼요',
  'Waiting': '대기 중',
  'Try again': '다시 시도',
  'Use another email': '다른 이메일 사용',
  'Email link expired?': '이메일 링크가 만료됐나요?',
  'Request a new one.': '새 링크를 요청하세요.',
  'Return visit / Check in': '재방문 / 확인',
  'Things to try': '해 볼 것들',
  'Turn a video into a page': '영상을 페이지로 만들기',
  'A useful way to save what you learn': '배운 내용을 남겨 두는 유용한 방법',
  'Keep me updated weekly': '매주 새 소식 받기',
  'Let a routine follow a topic for you': '루틴이 주제를 계속 지켜보게 하기',
  'Show me around again': '안내 다시 보기',
  'Reopen the product introduction': '제품 소개 다시 열기',
  'Try': '해 보기',
  'Going well': '잘 되고 있어요',
  'Could be better': '아쉬워요',
  'Contextual offer / Code detected': '상황별 제안 / 코드 감지됨',
  'Want the developer view?': '개발자 보기를 원하세요?',
  'Watch your agent work: the terminal, files and diffs it uses, beside the conversation.': '대화 옆에서 에이전트가 쓰는 터미널과 파일, 변경 내용을 지켜보세요.',
  'See the work as it happens': '작업 과정을 실시간으로 보기',
  'Terminal, files and diffs alongside the conversation': '대화 옆에 터미널, 파일, 변경 내용을 함께 표시',
  'Turn on developer view': '개발자 보기 켜기',
  'Not now': '나중에',
  'Change this anytime in Settings.': '설정에서 언제든 바꿀 수 있어요.'
})

// Strings from these tables that are deliberately NOT in STRINGS.
export const SKIPPED = Object.freeze({
  // ko-app-misc translates these text nodes anywhere in the app.
  'This device': 'ko-app-misc (Appearance group header, global text node)',
  'Give Hermes a task': 'ko-app-misc (composer placeholder, global)',
  // Brand names stay Latin.
  'Hermes': 'brand name, kept Latin',
  'Hermes Agent': 'brand name, kept Latin',
  // Artwork proper name: kept Latin like the other brand/product names.
  'Karborn': 'artwork name, kept Latin',
  // ko-agent-profile owns these exact sentences on the agent page.
  'The system prompt and persona for this agent. Every new chat starts from it.':
    'ko-agent-profile dictionary (agent page section description)',
  'Channels where you can talk to this agent outside Hermes.':
    'ko-agent-profile dictionary (agent page section description)',
  'Accounts and keys this agent uses to reach models.':
    'ko-agent-profile dictionary (agent page section description)',
  'Where this agent works and how its code runs.':
    'ko-agent-profile dictionary (agent page section description)',
  'Where this agent’s commands run, and how far a run can go.':
    'ko-agent-profile dictionary (agent page section description)'
})

const LABELS = new Map(Object.entries(STRINGS))

// Function templates from the tables, turned into anchored regexes. The
// captured parts (provider names, model names, numbers, agent names) stay
// verbatim in the Korean output.
//   settings-pages-copy:  archiveChats.afterDays  e => e===1 ? `After 1 day` : `After ${e} days`
//                         gateway.agents          e => e===1 ? `1 agent` : `${e} agents`
//   onboarding:           sttNotReady             e => `${e} isn’t ready for this agent yet. ...`
//                         sttAutomatic            e => `Automatic: ${e}`
//                         callLive                e => `The call button starts live voice with ${e}.`
//                         callNotReady            e => `The call button is set to ${e}, which is not ready yet, so calls use Voice Chat.`
//                         needsNousOrSignInOrKey  (e,t) => `Needs: Nous sign-in, ${e} sign-in or ${t} API key`
//                         needsSignInOrKey        (e,t) => `Needs: ${e} sign-in or ${t} API key`
//                         needsKey                e => `Needs: ${e} API key`
//                         menuLive                e => `Calls use live voice (${e})`
//   user-device-setting:  offer                   (e,t) => `Download ${e} from GitHub (about ${t} MB) ...`
//                         downloading             e => `Downloading… ${e}%`
const TEMPLATES = [
  [/^After (\d+) days?$/u, m => `${m[1]}일 후`],
  [/^(\d+) agents?$/u, m => `에이전트 ${m[1]}개`],
  [/^Automatic: ([^\n]{1,80})$/u, m => `자동: ${m[1]}`],
  [/^([^\n]{1,80}) isn’t ready for this agent yet\. Voice input fails until you finish the setup below\.$/u,
    m => `${m[1]}은(는) 아직 이 에이전트에서 준비되지 않았어요. 아래 설정을 마칠 때까지 음성 입력이 되지 않아요.`],
  [/^The call button starts live voice with ([^\n]{1,80})\.$/u,
    m => `통화 버튼을 누르면 ${m[1]} 실시간 음성으로 통화해요.`],
  [/^The call button is set to ([^\n]{1,80}?), which is not ready yet, so calls use Voice Chat\.$/u,
    m => `통화 버튼이 ${m[1]}(으)로 설정되어 있지만 아직 준비되지 않아 통화는 음성 채팅으로 연결돼요.`],
  [/^Needs: Nous sign-in, ([^\n]{1,40}?) sign-in or ([^\n]{1,40}?) API key$/u,
    m => `필요: Nous 로그인, ${m[1]} 로그인 또는 ${m[2]} API 키`],
  [/^Needs: ([^\n]{1,40}?) sign-in or ([^\n]{1,40}?) API key$/u,
    m => `필요: ${m[1]} 로그인 또는 ${m[2]} API 키`],
  [/^Needs: ([^\n]{1,40}?) API key$/u, m => `필요: ${m[1]} API 키`],
  [/^Calls use live voice \(([^\n]{1,80})\)$/u, m => `통화에 실시간 음성 사용(${m[1]})`],
  [/^Download ([^\n]{1,60}?) from GitHub \(about (\d+(?:\.\d+)?) MB\) so agents you allow can work on this computer\. Installing grants no device access\.$/u,
    m => `허용한 에이전트가 이 컴퓨터에서 작업할 수 있게 GitHub에서 ${m[1]}을(를) 내려받아요(약 ${m[2]} MB). 설치해도 기기 접근 권한은 생기지 않아요.`],
  [/^Downloading… (\d+)%$/u, m => `내려받는 중… ${m[1]}%`]
]
const TEMPLATE_HINT = /^(?:\d|After \d|Automatic: |Needs: |The call button |Calls use live voice|Download(?:ing… )?|[^\n]{1,80} isn’t ready for this agent yet\.)/u

export const TEMPLATE_COUNT = TEMPLATES.length
export const SWEEP_INTERVAL_MS = 1500

function templateKorean(core) {
  if (!core || core.length > 400 || !TEMPLATE_HINT.test(core)) return null
  for (const [re, to] of TEMPLATES) {
    const m = re.exec(core)
    if (!m) continue
    let ok = true
    for (let i = 1; i < m.length; i++) if (!m[i] || !m[i].trim()) ok = false
    if (!ok) continue
    const out = to(m)
    if (out && out !== core) return out
  }
  return null
}

// Whole trimmed text -> Korean (or null).
function translateCore(core) {
  if (!core) return null
  const exact = LABELS.get(core)
  if (exact) return exact !== core ? exact : null
  return templateKorean(core)
}

// Whole attribute value -> Korean (or null). Attributes match only the exact
// English string (or an anchored template on the trimmed value).
function attrKorean(value) {
  if (value === null || value === undefined) return null
  const exact = LABELS.get(value)
  if (exact) return exact !== value ? exact : null
  const core = value.trim()
  if (!core) return null
  const templated = templateKorean(core)
  if (!templated) return null
  const start = value.indexOf(core)
  return value.slice(0, start) + templated + value.slice(start + core.length)
}

// Cheap pre-filter for mutation records.
function mightMatch(core) {
  return LABELS.has(core) || TEMPLATE_HINT.test(core)
}

// Chat transcript: user/assistant content is never translated, even when a
// message happens to read like one of our labels.
const TRANSCRIPT = '[data-slot="thread"], [role="log"], [data-message-id], .aui-thread, .aui-message'
// Session rows in the sidebar hold user data (a chat can be named any word).
const SESSION_ROW = '[data-slot="sidebar-sessions"], [data-slot="session-list"], [data-slot="sidebar-session-item"], [data-session-id], a[href^="/s/"], a[href*="/session"]'
// Sidebar, global nav and roster rows: navigation chrome, agent names and
// other plugins' territory (ko-sidebar-nav, ko-agent-profile, ko-app-misc).
const NAV_SIDEBAR_ROSTER = '[data-slot="sidebar"], [data-sidebar="sidebar"], [data-slot="global-nav"], .portal-global-nav, nav[aria-label="Hermes"], [data-roster-key]'
const CODE = 'code, pre, kbd, samp'
// Editable hosts, inputs and their values are never touched.
const EDITABLE = 'textarea, input, select, option, [contenteditable=""], [contenteditable="true"], [contenteditable="plaintext-only"]'
const UNTOUCHED = `script, style, noscript, template, ${EDITABLE}, ${CODE}`
const ATTRS = ['aria-label', 'title']
const ATTR_HOST = ATTRS.map(a => `[${a}]`).join(', ')

const SHOW_TEXT = 4 // NodeFilter.SHOW_TEXT

export default {
  id: 'ko-settings-pages',
  name: '설정·온보딩 페이지 (한국어)',
  description: '한국어에서 설정 General 페이지, 설정 페이지 문구, 에이전트 온보딩·설정, 게이트웨이 도구 설정, 화면/자동 시작 제안, 사용자 기기 설정(ripgrep·명령 도구), 첫 실행 스플래시·복구·체크인·개발자 보기 문구를 번역합니다.',
  defaultEnabled: true,
  register(ctx) {
    const { body, documentElement } = document
    const flags = new URLSearchParams(window.location.search)
    // Mirror the app's main-window flags; never traverse other documents.
    if (!body || window.top !== window ||
        ['secondary', 'hud', 'browser', 'peer', 'watch'].includes(flags.get('win')) ||
        flags.get('peer') === '1' || flags.get('watch') === '1') return

    const isKorean = () => /^ko(?:-|$)/i.test(documentElement.lang)

    let owned = new Map()      // text node -> { english, korean }
    let ownedAttrs = new Map() // element -> Map(attr -> { english, korean })
    let active = false
    let timer = null

    // May this element's text/attributes be touched at all?
    function allowedHost(el) {
      if (!el) return false
      if (el.closest(UNTOUCHED)) return false
      if (el.closest(SESSION_ROW)) return false
      if (el.closest(TRANSCRIPT)) return false
      if (el.closest(NAV_SIDEBAR_ROSTER)) return false
      return true
    }

    // Translate one text node. Ownership first: a node we already translated
    // stays ours while it holds our Korean or its exact English original, and
    // the app reverting it to English re-applies Korean instead of dropping it.
    function translateTextNode(node) {
      try {
        if (!node || node.nodeType !== 3) return
        const parent = node.parentElement
        if (!parent) return
        if (!allowedHost(parent)) return

        const data = node.data
        const held = owned.get(node)
        if (held) {
          if (data === held.korean) return
          if (data === held.english) { node.data = held.korean; return }
          // The app replaced the text with something new: release ownership
          // and evaluate the new value from scratch.
          owned.delete(node)
        }

        const core = data.trim()
        if (!core) return
        const korean = translateCore(core)
        if (!korean || korean === core) return
        const start = data.indexOf(core)
        const nextData = data.slice(0, start) + korean + data.slice(start + core.length)
        owned.set(node, { english: data, korean: nextData })
        node.data = nextData
      } catch (e) { /* skip bad node */ }
    }

    // Translate aria-label / title on any element whose value is an exact
    // table string (e.g. the gateway "Allow agent tools" switch label).
    function translateAttr(el) {
      try {
        if (!el || el.nodeType !== 1) return
        if (typeof el.matches !== 'function' || !el.matches(ATTR_HOST)) return
        if (!allowedHost(el)) return
        for (const attr of ATTRS) {
          try {
            const value = el.getAttribute(attr)
            if (value === null) continue

            const held = ownedAttrs.get(el)?.get(attr)
            if (held) {
              if (value === held.korean) continue
              if (value === held.english) { el.setAttribute(attr, held.korean); continue }
              const map = ownedAttrs.get(el)
              map.delete(attr)
              if (map.size === 0) ownedAttrs.delete(el)
            }

            const korean = attrKorean(value)
            if (!korean || korean === value) continue
            let map = ownedAttrs.get(el)
            if (!map) ownedAttrs.set(el, map = new Map())
            map.set(attr, { english: value, korean })
            el.setAttribute(attr, korean)
          } catch (e) { /* skip bad attr */ }
        }
      } catch (e) { /* skip bad element */ }
    }

    // Walk a subtree once: text nodes then attribute-bearing elements.
    function walkInto(root) {
      try {
        if (!root) return
        if (root.nodeType === 3) { translateTextNode(root); return }
        if (root.nodeType !== 1) return
        try { translateAttr(root) } catch (e) { /* skip */ }
        try {
          const walker = document.createTreeWalker(root, SHOW_TEXT)
          for (let node = walker.nextNode(); node; node = walker.nextNode()) {
            try { translateTextNode(node) } catch (e) { /* skip bad node */ }
          }
        } catch (e) { /* skip bad subtree */ }
        try {
          for (const el of root.querySelectorAll(ATTR_HOST)) {
            try { translateAttr(el) } catch (e) { /* skip bad host */ }
          }
        } catch (e) { /* skip bad hosts pass */ }
      } catch (e) { /* never abort the caller */ }
    }

    // A node added to the DOM.
    function handleAddedNode(node) {
      try {
        if (!node) return
        if (node.nodeType === 3) {
          const parent = node.parentElement
          if (!parent || !allowedHost(parent)) return
          translateTextNode(node)
          return
        }
        if (node.nodeType !== 1) return
        // An attribute host may itself sit inside an excluded region; the
        // per-element guard in translateAttr decides.
        if (node.matches?.(ATTR_HOST)) translateAttr(node)
        if (node.closest?.(UNTOUCHED) || node.closest?.(SESSION_ROW) ||
            node.closest?.(TRANSCRIPT) || node.closest?.(NAV_SIDEBAR_ROSTER)) return
        walkInto(node)
      } catch (e) { /* skip bad added node */ }
    }

    // Drop ownership of nodes that left the DOM so the maps stay small.
    function pruneRemoved(node) {
      try {
        if (!node) return
        for (const [n] of owned) {
          if (n === node || (node.contains && node.contains(n))) owned.delete(n)
        }
        for (const [el] of ownedAttrs) {
          if (el === node || (node.contains && node.contains(el))) ownedAttrs.delete(el)
        }
      } catch (e) { /* ignore */ }
    }

    // Restore every edit still showing our Korean; a node/attribute the app
    // has since rewritten is left as the app wrote it.
    function restoreAll() {
      for (const [node, edit] of owned) {
        try {
          if (node.data === edit.korean) node.data = edit.english
        } catch (e) { /* skip bad node */ }
      }
      owned = new Map()
      for (const [el, map] of ownedAttrs) {
        for (const [attr, edit] of map) {
          try {
            if (el.getAttribute(attr) === edit.korean) el.setAttribute(attr, edit.english)
          } catch (e) { /* skip bad attr */ }
        }
      }
      ownedAttrs = new Map()
    }

    // One mutation batch, replayed incrementally per record so streaming
    // updates elsewhere never trigger a full-document walk.
    const changes = new MutationObserver(records => {
      try {
        if (!active || !isKorean()) return
        for (const record of records) {
          try {
            if (record.type === 'characterData') {
              const node = record.target
              if (!node || node.nodeType !== 3) continue
              if (!owned.has(node)) {
                if (!node.data) continue
                const parent = node.parentElement
                if (!parent || !allowedHost(parent)) continue
                const core = node.data.trim()
                if (!core || !mightMatch(core)) continue
              }
              translateTextNode(node)
            } else if (record.type === 'childList') {
              for (const n of record.addedNodes) handleAddedNode(n)
              for (const n of record.removedNodes) pruneRemoved(n)
            } else if (record.type === 'attributes') {
              if (ATTRS.includes(record.attributeName)) translateAttr(record.target)
            }
          } catch (e) { /* skip bad record */ }
        }
      } catch (e) { /* ignore */ } finally {
        // Our own writes are not re-entered, including restorations.
        try { changes.takeRecords() } catch (e) { /* ignore */ }
      }
    })

    // Self-healing safety net: iterates only entries this plugin owns and
    // re-applies Korean when the app reverted an owned text/attribute to its
    // exact English original.
    function sweep() {
      try {
        if (!active || !isKorean()) return
        for (const [node, edit] of owned) {
          try {
            if (!node.isConnected) { owned.delete(node); continue }
            if (node.data === edit.english) node.data = edit.korean
            else if (node.data !== edit.korean) {
              owned.delete(node)
              translateTextNode(node)
            }
          } catch (e) { /* skip bad node */ }
        }
        for (const [el, map] of ownedAttrs) {
          try {
            if (!el.isConnected) { ownedAttrs.delete(el); continue }
            for (const [attr, edit] of map) {
              try {
                const value = el.getAttribute(attr)
                if (value === edit.english) el.setAttribute(attr, edit.korean)
                else if (value !== edit.korean) {
                  map.delete(attr)
                  translateAttr(el)
                }
              } catch (e) { /* skip bad attr */ }
            }
            if (map.size === 0) ownedAttrs.delete(el)
          } catch (e) { /* skip bad element */ }
        }
      } catch (e) { /* sweep never throws */ } finally {
        try { changes.takeRecords() } catch (e) { /* ignore */ }
      }
    }

    function clearSweep() {
      if (timer === null) return
      try { window.clearInterval(timer) } catch (e) { /* ignore */ }
      timer = null
    }

    function start() {
      if (active) return
      active = true
      try {
        // Scoped to the app body: childList/characterData plus the two
        // attribute names only; individual records are filtered first.
        changes.observe(body, {
          childList: true,
          subtree: true,
          characterData: true,
          attributes: true,
          attributeFilter: ATTRS
        })
      } catch (e) { /* ignore */ }
      if (timer === null) timer = window.setInterval(sweep, SWEEP_INTERVAL_MS)
      try { walkInto(body) } catch (e) { /* ignore */ } finally {
        try { changes.takeRecords() } catch (e) { /* ignore */ }
      }
    }

    function stop() {
      clearSweep()
      if (!active) return
      active = false
      try { changes.disconnect() } catch (e) { /* ignore */ }
      restoreAll()
    }

    function syncLocale() {
      try {
        if (isKorean()) start()
        else stop()
      } catch (e) { /* ignore */ }
    }

    const locale = new MutationObserver(() => {
      try { syncLocale() } catch (e) { /* ignore */ }
    })
    ctx.onDispose(() => {
      clearSweep()
      try { locale.disconnect() } catch (e) { /* ignore */ }
      stop()
    })
    locale.observe(documentElement, { attributes: true, attributeFilter: ['lang'] })
    syncLocale()
  }
}
