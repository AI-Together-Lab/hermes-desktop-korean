// Korean strings for the inline `en:{...}` tables the YAML locale overlay never
// reaches, taken from these desktop bundle chunks:
//   library-collections (library page), design-system-copy (design system
//   page), directory (agent directory / add-section dialog), entry
//   (settingsHome), job-state (chatItems pane), page-frame-copy (page frame
//   descriptions), light-portal-connect (lightSetup connect dialog),
// hidden-agent-copy (agentSettings + hiddenAgent), use-status-snapshot
// (settingsNavigation), plus the short shared labels (Close, All, Try again,
// Models, Tools, Connections, Behavior, Connected, "See all {0}",
// "{0} selected") that ko-connections only applies inside its page container,
// using the same Korean wording as ko-connections.
// The agent-dialogs chunk (agentOverview / overviewActions) is already owned by
// the installed ko-agent-profile plugin, so none of its strings live here.
//
// Modelled on ko-app-misc / ko-sidebar-nav: window-flag guard, ko-only,
// ownership-first translation (re-applied when the app reverts to English,
// restored byte-exact on dispose or when the locale leaves Korean), a scoped
// MutationObserver plus a 1500 ms self-healing sweep, try/catch around every
// pass. Text nodes are matched on their whole trimmed text; the surrounding
// whitespace is preserved. Placeholder attributes take exact values and
// templates, aria-label/title take exact values only. Editable hosts, code
// blocks, session rows and the chat transcript are never touched.

export const LIB_LABELS = Object.freeze({
  // ---- library-collections: library page ----
  Images: '이미지',
  Files: '파일',
  Links: '링크',
  'Search library': '라이브러리 검색',
  'Search images': '이미지 검색',
  'Search files': '파일 검색',
  'Search links': '링크 검색',
  Refresh: '새로 고침',
  Refreshing: '새로 고치는 중',
  'View all': '모두 보기',
  Name: '이름',
  Location: '위치',
  Path: '경로',
  Chat: '대화',
  Pages: '페이지',
  'Previous page': '이전 페이지',
  'Next page': '다음 페이지',
  'Previous image': '이전 이미지',
  'Next image': '다음 이미지',
  Created: '만든 날짜',
  'Copy path': '경로 복사',
  Download: '다운로드',
  'Open chat': '대화 열기',
  'Zoom in': '확대',
  'Zoom out': '축소',
  Fit: '화면에 맞추기',
  'Open full size': '원본 크기로 열기',
  'Nothing here yet': '아직 아무것도 없어요',
  'Images, files and links from your recent chats show up here.':
    '최근 대화에서 만든 이미지, 파일, 링크가 여기에 모여요.',
  'No matches': '검색 결과 없음',
  'The library could not load': '라이브러리를 불러오지 못했어요',
  'Your chats could not be checked. What was found before is still here.':
    '대화를 확인하지 못했어요. 이전에 찾은 항목은 그대로 남아 있어요.',
  'Loading the library': '라이브러리를 불러오는 중',
  'Image unavailable': '이미지를 표시할 수 없어요',

  // ---- design-system-copy: design system page ----
  'Design system': '디자인 시스템',
  'The tokens and primitives the redesign is built from, drawn from the code that ships them. Figma sets the direction; this page, the tokens and DESIGN.md are the reference.':
    '새 디자인을 이루는 토큰과 기본 요소를 실제로 배포되는 코드에서 뽑아 보여줘요. 방향은 Figma가 정하고, 이 페이지와 토큰, DESIGN.md가 기준이에요.',
  Contents: '목차',
  Preview: '미리 보기',
  'These change your appearance setting.': '여기서 바꾸면 모양 설정이 함께 바뀌어요.',
  Mode: '모드',
  Light: '라이트',
  Dark: '다크',
  Accent: '강조색',
  Tokens: '토큰',
  'Every token in src/app/redesign/tokens, read from the CSS. Values are resolved in the current theme; select a name to copy it.':
    'src/app/redesign/tokens에 있는 모든 토큰을 CSS에서 읽어 왔어요. 값은 현재 테마 기준으로 계산되고, 이름을 선택하면 복사돼요.',
  Primitives: '기본 토큰',
  Colour: '색상',
  Type: '타이포그래피',
  'Space and layout': '간격과 레이아웃',
  Shape: '모양',
  Motion: '움직임',
  Layers: '레이어',
  Bridge: '브리지',
  'Chat sidebar': '대화 사이드바',
  Utilities: '유틸리티',
  Components: '컴포넌트',
  'The primitives in src/components/ui and the page frame, rendered live in their variants and states.':
    'src/components/ui의 기본 요소와 페이지 프레임을 변형과 상태별로 실제 렌더링해 보여줘요.',
  Actions: '작업',
  Inputs: '입력',
  Overlays: '오버레이',
  Feedback: '피드백',
  Layout: '레이아웃',
  Text: '텍스트',
  Icons: '아이콘',
  'Not shown': '표시하지 않은 항목',
  'Files in src/components/ui this page does not render, and why.':
    'src/components/ui에 있지만 이 페이지가 렌더링하지 않는 파일과 그 이유예요.',
  'Content system': '콘텐츠 시스템',
  'How a section, its rows, a notice and a usage row share one text edge, one family and two sizes.':
    '섹션과 그 행, 안내 문구, 사용량 행이 하나의 텍스트 기준선과 하나의 글꼴, 두 가지 크기를 함께 쓰는 방식이에요.',
  'Still to unify': '아직 통일할 것',
  'Where the implementation still differs from the language, from DESIGN.md, which owns the list.':
    '구현이 아직 디자인 언어와 다른 부분이에요. 목록은 DESIGN.md에서 관리해요.',

  // ---- directory: agent directory + add-section dialog ----
  'Add section': '섹션 추가',
  'Import agent from file…': '파일에서 에이전트 가져오기…',
  'Create agent': '에이전트 만들기',
  'Section name': '섹션 이름',
  'Create section': '섹션 만들기',
  "Organize agents under a heading, like Clients. After you create it, use an agent's menu to move it here.":
    '고객사처럼 에이전트를 묶어 둘 제목을 정해요. 섹션을 만든 뒤에는 에이전트 메뉴에서 이리로 옮길 수 있어요.',

  // ---- entry: settingsHome ----
  'How Hermes works for you, across every agent. Settings for a single agent live on that agent’s page.':
    'Hermes가 모든 에이전트에서 어떻게 동작하는지 정하는 설정이에요. 에이전트 하나의 설정은 그 에이전트 페이지에 있어요.',
  'These settings apply to all your agents. Each agent has its own settings for the model it uses and the providers it connects to.':
    '이 설정은 모든 에이전트에 적용돼요. 에이전트마다 쓰는 모델과 연결한 제공자 설정은 따로 있어요.',
  'Go to agent settings': '에이전트 설정으로 이동',
  'These settings apply to every agent': '이 설정은 모든 에이전트에 적용돼요',
  'Each agent also has its own settings: its AI model, instructions, tools, and when it asks you first. Change those on the agent’s page.':
    '에이전트마다 AI 모델, 지침, 도구, 먼저 물어보는 시점 같은 설정이 따로 있어요. 그 설정은 에이전트 페이지에서 바꿔요.',
  'Got it': '알겠어요',
  'Your account and data': '계정과 데이터',
  'Who is signed in, your plan, what you have used, and your past chats.':
    '로그인한 계정, 요금제, 사용량, 지난 대화를 확인해요.',
  'Choose the main model, backup fallbacks, subagents, and provider keys.':
    '주 모델, 예비 모델, 서브에이전트, 제공자 키를 골라요.',
  'Look and feel': '화면과 분위기',
  'How Hermes looks, and how it gets your attention.':
    'Hermes의 모습과 알림 방식을 정해요.',
  'Your computers': '내 컴퓨터',
  'Where your agents run, and whether Hermes is running well there.':
    '에이전트가 실행되는 곳과 그곳에서 Hermes가 잘 동작하는지 확인해요.',
  'Help and advanced': '도움말과 고급 설정',
  'Updates, guides, and options for power users. Most people never need Advanced.':
    '업데이트, 안내서, 고급 사용자를 위한 옵션이에요. 대부분은 고급 설정을 열 필요가 없어요.',
  'Models & fallbacks': '모델과 예비 모델',
  'Your Nous account, plan and billing': 'Nous 계정, 요금제, 결제',
  'How much AI you have used, by model and by agent': '모델별, 에이전트별 AI 사용량',
  'Archiving old chats, and where new chats start': '오래된 대화 보관과 새 대화 시작 위치',
  'Main model, fallback chain, subagent delegation, and auxiliary models':
    '주 모델, 예비 모델 순서, 서브에이전트 위임, 보조 모델',
  'Back up your settings, or move them to another computer':
    '설정을 백업하거나 다른 컴퓨터로 옮기기',
  'Manage the accounts and API keys the active agent uses to access AI models.':
    '활성 에이전트가 AI 모델에 접근할 때 쓰는 계정과 API 키를 관리해요.',
  'Light or dark, text size, language and background':
    '라이트/다크 모드, 글자 크기, 언어, 배경',
  'Alerts when Hermes needs you, and its sounds':
    'Hermes가 도움이 필요할 때 오는 알림과 소리',
  'Keys for common actions, and how to change them':
    '자주 쓰는 동작의 단축키와 바꾸는 방법',
  'Computers your agents run on, and connecting more of them':
    '에이전트가 실행되는 컴퓨터와 컴퓨터 추가 연결',
  'Check that Hermes is running well on this computer, and fix problems':
    '이 컴퓨터에서 Hermes가 잘 동작하는지 확인하고 문제 해결하기',
  'Your version, and getting the latest one': '현재 버전과 최신 버전 받기',
  'Guides and answers on the Hermes website': 'Hermes 웹사이트의 안내서와 답변',
  'Settings pages added by your installed plugins': '설치한 플러그인이 추가한 설정 페이지',
  'Startup, limits, import and export, and other technical options':
    '시작, 제한, 가져오기와 내보내기 등 기술 옵션',

  // ---- job-state: chatItems pane ----
  Items: '항목',
  Library: '라이브러리',
  Web: '웹',
  'Chat items': '대화 항목',
  'Pages, graphics and long code made in this chat. A new version of the same piece stays in one card.':
    '이 대화에서 만든 페이지, 그래픽, 긴 코드가 모여요. 같은 작품의 새 버전은 한 카드에 남아요.',
  'Made for you': '에이전트가 만든 것',
  'All items': '모든 항목',
  'Pages, files and links the agent makes or finds in this chat show up here.':
    '이 대화에서 에이전트가 만들거나 찾은 페이지, 파일, 링크가 여기에 모여요.',
  'Open a chat to see what it made.': '대화를 열면 에이전트가 만든 것을 볼 수 있어요.',

  // ---- page-frame-copy ----
  'Every agent on this device and the machines you connect. Open one to see and change its settings.':
    '이 기기의 모든 에이전트와 연결한 컴퓨터를 보여줘요. 하나를 열면 설정을 보고 바꿀 수 있어요.',
  'Images, files and links your agents made or saved, all in one place.':
    '에이전트가 만들거나 저장한 이미지, 파일, 링크를 한곳에 모아요.',
  'Reach your agents from the chat apps you already use, and choose who may talk to them.':
    '이미 쓰는 채팅 앱에서 에이전트에게 연락하고, 누가 대화할 수 있는지 정해요.',
  'Tasks your agents run on a schedule. Change what a routine does in its agent’s settings.':
    '에이전트가 예약에 따라 실행하는 작업이에요. 루틴이 하는 일은 해당 에이전트 설정에서 바꿔요.',
  Webhooks: '웹훅',

  // ---- light-portal-connect: lightSetup ----
  'Welcome to Hermes Agent': 'Hermes Agent에 오신 걸 환영해요',
  'Create a Nous account or sign in to an existing one.':
    'Nous 계정을 만들거나 기존 계정으로 로그인하세요.',
  'Other ways to use Hermes': 'Hermes를 쓰는 다른 방법',
  'Connect to a self-hosted agent': '직접 운영하는 에이전트에 연결',
  'Connect to an existing Hermes': '이미 쓰는 Hermes에 연결',
  'Enter the address of the Hermes instance you already run.':
    '이미 운영 중인 Hermes 인스턴스 주소를 입력하세요.',
  'Hermes gateway URL': 'Hermes 게이트웨이 URL',
  'Choose your agents': '에이전트 선택',
  'Search agents': '에이전트 검색',
  'No agents match your search.': '검색어와 맞는 에이전트가 없어요.',
  'Signed in to': '로그인한 계정',
  'Personal account': '개인 계정',
  'Switch account': '계정 전환',
  'Sign in to another account': '다른 계정으로 로그인',
  'Choose your personal account in the browser.': '브라우저에서 개인 계정을 선택하세요.',
  'Open Nous Portal to set up a cloud agent for this account.':
    'Nous Portal을 열어 이 계정의 클라우드 에이전트를 설정하세요.',
  'After setting up your agent in Portal, refresh the list here.':
    'Portal에서 에이전트를 설정한 뒤 여기서 목록을 새로 고치세요.',
  'Refresh agent list': '에이전트 목록 새로 고침',

  // ---- hidden-agent-copy: agentSettings ----
  'Back to chat': '대화로 돌아가기',
  Overview: '개요',
  History: '기록',
  Instructions: '지침',
  Channels: '채널',
  'See all in History': '기록에서 모두 보기',
  Capabilities: '기능',
  Skills: '스킬',
  'Connectors & MCP': '커넥터와 MCP',
  Memory: '메모리',
  Provider: '제공자',
  Voice: '음성',
  Model: '모델',
  Primary: '기본',
  Fallbacks: '예비 모델',
  Access: '접근 권한',
  'Approval mode': '승인 방식',
  'Recent activity': '최근 활동',
  'Open agent': '에이전트 열기',
  'Open this agent to see its overview and change its settings.':
    '이 에이전트를 열어 개요를 보고 설정을 바꿔요.',
  Unavailable: '사용할 수 없음',
  Retry: '다시 시도',
  Configured: '설정됨',
  Disconnected: '연결 끊김',

  // ---- hidden-agent-copy: hiddenAgent ----
  'Hidden agents': '숨긴 에이전트',
  'Hide from chat list': '대화 목록에서 숨기기',
  Show: '표시',
  'Show in chat list': '대화 목록에 표시',
  'New chat with this agent': '이 에이전트와 새 대화',
  'View and manage agent': '에이전트 보고 관리하기',
  'Agent actions': '에이전트 작업',
  'Hidden, not muted': '숨김, 알림은 유지',
  'Removes this agent from your chat list only. Its chats stay in search, and it keeps working.':
    '이 에이전트를 대화 목록에서만 숨겨요. 대화는 검색에 남고, 에이전트는 계속 동작해요.',
  'Notifications still come through.': '알림은 계속 와요.',
  'If it needs you, like an approval or a failed routine, a dot shows under Hidden agents.':
    '승인 요청이나 실패한 루틴처럼 확인이 필요하면 숨긴 에이전트 아래에 점이 표시돼요.',
  'Undo anytime from Hidden agents at the bottom of your chat list.':
    '대화 목록 맨 아래의 숨긴 에이전트에서 언제든 되돌릴 수 있어요.',
  'Waiting for your approval': '승인을 기다리는 중',
  'Needs input': '입력이 필요',
  Failed: '실패',
  Running: '실행 중',
  Unread: '읽지 않음',

  // ---- use-status-snapshot: settingsNavigation ----
  'Account & Plan': '계정과 요금제',
  Machines: '컴퓨터',
  'Chats & History': '대화와 기록',
  'About & Updates': '정보와 업데이트',
  'Agent settings': '에이전트 설정',
  'Model, safety, memory and more, per agent': '에이전트별 모델, 안전, 메모리 등',

  // ---- short shared labels (same Korean as ko-connections) ----
  Close: '닫기',
  All: '전체',
  'Try again': '다시 시도',
  Models: '모델',
  Tools: '도구',
  Connections: '연결',
  Behavior: '동작',
  Connected: '연결됨'
})

const LABELS = new Map(Object.entries(LIB_LABELS))

const UNITS = { items: '항목', images: '이미지', files: '파일', links: '링크' }

// Function templates from the bundle tables, rewritten as whole-text regexes.
// Placeholders keep their original positions; captured values stay verbatim.
const TEMPLATES = [
  // library.summary / chatItems.itemsButton: "3 items", "1 item · Updated 2m ago"
  {
    re: /^(\d+) (item|items)(?: · Updated (.+))?$/,
    format: m => `${m[1]}개 항목${m[3] ? ` · ${m[3]} 업데이트` : ''}`
  },
  // library.range: "1–24 of 120 images"
  {
    re: /^(\d+)[–-](\d+) of (\d+) (items|images|files|links)$/,
    format: m => {
      const a = Number(m[1]); const b = Number(m[2]); const total = Number(m[3])
      if (!(a >= 1 && b >= a && total >= b)) return null
      return `${m[1]}–${m[2]} / ${m[3]}개 ${UNITS[m[4]]}`
    }
  },
  // library.page: "Page 3"
  { re: /^Page (\d+)$/, format: m => `페이지 ${m[1]}` },
  // library.position: "3 of 12"
  {
    re: /^(\d+) of (\d+)$/,
    format: m => {
      const a = Number(m[1]); const b = Number(m[2])
      if (!(a >= 1 && b >= a)) return null
      return `${m[1]} / ${m[2]}`
    }
  },
  // library.imageSource: "photo.png · From “Trip planning” · 2.4 MB"
  {
    re: /^([^ ·]+) · From “(.+)” · ([^·]+)$/,
    format: m => {
      if (m[2].length > 200 || m[3].length > 80) return null
      return `${m[1]} · “${m[2]}”에서 · ${m[3]}`
    }
  },
  // library.noMatchesDescription: "Nothing here matches “cats”."
  {
    re: /^Nothing here matches “(.+)”\.$/,
    format: m => `“${m[1]}”와 일치하는 항목이 없어요.`
  },
  // designSystem.copyName: "Copy --color-bg" / "Copy color.bg"
  {
    re: /^Copy (--[\w-]+|[A-Za-z][\w.-]*)$/,
    format: m => `${m[1]} 복사`
  },
  // sections.seeAll: "See all 7" — a count only, so "See all files" stays put.
  { re: /^See all (\d+)$/, format: m => `${m[1]}개 모두 보기` },
  // filters.selectedCount: "3 selected"
  { re: /^(\d+) selected$/, format: m => `${m[1]}개 선택됨` }
]

// Cheap pre-filter for text-node mutations: only these shapes can match.
const PREFIX = /^(?:\d|Page \d|See all \d|Copy |Nothing here matches |.+ · From “)/

function templateKorean(core) {
  if (!core || !PREFIX.test(core)) return null
  for (const t of TEMPLATES) {
    const m = t.re.exec(core)
    if (!m) continue
    const out = t.format(m)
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

// Whole attribute value -> Korean (or null). Exact only, unless `templated`.
function attrKorean(value, templated) {
  if (value === null || value === undefined) return null
  const exact = LABELS.get(value)
  if (exact) return exact !== value ? exact : null
  if (!templated) return null
  const trimmed = value.trim()
  if (!trimmed) return null
  const korean = templateKorean(trimmed)
  if (!korean) return null
  const start = value.indexOf(trimmed)
  return value.slice(0, start) + korean + value.slice(start + trimmed.length)
}

export const SWEEP_INTERVAL_MS = 1500

// Chat transcript: user/assistant content is out of bounds, even if a message
// literally says "Images" or "Refresh".
const TRANSCRIPT = '[data-slot="thread"], [role="log"], [data-message-id], .aui-thread, .aui-message'
// Session rows hold user data (a chat can be named anything).
const SESSION_ROW = '[data-slot="sidebar-sessions"], [data-slot="session-list"], [data-slot="sidebar-session-item"], [data-session-id], a[href^="/s/"], a[href*="/session"]'
const CODE = 'code, pre, kbd, samp'
// Editable hosts and their values are never touched (attributes may be).
const EDITABLE = 'textarea, input, select, option, [contenteditable=""], [contenteditable="true"], [contenteditable="plaintext-only"]'
const UNTOUCHED = `script, style, noscript, template, ${EDITABLE}, ${CODE}`
const PLACEHOLDER_ATTRS = ['placeholder', 'aria-placeholder', 'data-placeholder']
const ARIA_ATTRS = ['aria-label', 'title']
const ATTRS = [...PLACEHOLDER_ATTRS, ...ARIA_ATTRS]
const ATTR_HOST = ATTRS.map(a => `[${a}]`).join(', ')

const SHOW_TEXT = 4 // NodeFilter.SHOW_TEXT

export default {
  id: 'ko-lib-dialogs',
  name: '라이브러리·대화상자 문구 (한국어)',
  description: '한국어에서 라이브러리 페이지, 디자인 시스템, 에이전트 디렉터리와 섹션 추가 대화상자, 설정 홈, 채팅 항목 패널, 페이지 설명, 연결 대화상자, 숨긴 에이전트, 설정 내비게이션의 인라인 문구를 번역합니다.',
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

    // Where a text node's parent sits. Returns null when the node must be
    // left alone. Dialogs are allowed (this plugin owns several dialog
    // strings), transcripts and session rows are not.
    function allowed(parent) {
      if (!parent) return false
      if (parent.closest(UNTOUCHED)) return false
      if (parent.closest(SESSION_ROW)) return false
      if (parent.closest(TRANSCRIPT)) return false
      return true
    }

    // Translate one text node. Ownership first: a node we already translated
    // stays ours while it holds our Korean or its exact English original, so
    // the app reverting it to English re-applies Korean instead of dropping it.
    function translateTextNode(node) {
      try {
        if (!node || node.nodeType !== 3) return
        const parent = node.parentElement
        if (!parent || !allowed(parent)) return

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

    // placeholder / aria-placeholder / data-placeholder: exact + templates.
    // aria-label / title: exact dictionary values only.
    function translateAttrs(el) {
      try {
        if (!el || el.nodeType !== 1) return
        if (typeof el.matches !== 'function' || !el.matches(ATTR_HOST)) return
        const parent = el.parentElement
        if (el.closest(SESSION_ROW) || el.closest(TRANSCRIPT)) return
        // An editable host's own placeholder / aria-label is text, not its
        // value, so it is translated; values themselves are never touched.
        for (const attr of ATTRS) {
          try {
            const value = el.getAttribute(attr)
            if (value === null) continue
            const templated = PLACEHOLDER_ATTRS.includes(attr)

            const held = ownedAttrs.get(el)?.get(attr)
            if (held) {
              if (value === held.korean) continue
              if (value === held.english) { el.setAttribute(attr, held.korean); continue }
              const map = ownedAttrs.get(el)
              map.delete(attr)
              if (map.size === 0) ownedAttrs.delete(el)
            }

            const korean = attrKorean(value, templated)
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
        try { translateAttrs(root) } catch (e) { /* skip */ }
        try {
          const walker = document.createTreeWalker(root, SHOW_TEXT)
          for (let node = walker.nextNode(); node; node = walker.nextNode()) {
            try { translateTextNode(node) } catch (e) { /* skip bad node */ }
          }
        } catch (e) { /* skip bad subtree */ }
        try {
          for (const el of root.querySelectorAll(ATTR_HOST)) {
            try { translateAttrs(el) } catch (e) { /* skip bad host */ }
          }
        } catch (e) { /* skip bad hosts pass */ }
      } catch (e) { /* never abort the caller */ }
    }

    function handleAddedNode(node) {
      try {
        if (!node) return
        if (node.nodeType === 3) {
          const parent = node.parentElement
          if (!parent || parent.closest(UNTOUCHED) || parent.closest(SESSION_ROW) || parent.closest(TRANSCRIPT)) return
          translateTextNode(node)
          return
        }
        if (node.nodeType !== 1) return
        // A placeholder host is itself in UNTOUCHED (its value must stay
        // verbatim), so translate its attributes before that exclusion.
        if (node.matches?.(ATTR_HOST)) translateAttrs(node)
        if (node.closest?.(UNTOUCHED) || node.closest?.(SESSION_ROW) || node.closest?.(TRANSCRIPT)) return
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
                if (!allowed(parent)) continue
                const core = node.data.trim()
                if (!core) continue
                if (!LABELS.has(core) && !PREFIX.test(core)) continue
              }
              translateTextNode(node)
            } else if (record.type === 'childList') {
              for (const n of record.addedNodes) handleAddedNode(n)
              for (const n of record.removedNodes) pruneRemoved(n)
            } else if (record.type === 'attributes') {
              if (ATTRS.includes(record.attributeName)) translateAttrs(record.target)
            }
          } catch (e) { /* skip bad record */ }
        }
      } catch (e) { /* ignore */ } finally {
        try { changes.takeRecords() } catch (e) { /* ignore */ }
      }
    })

    // Self-healing safety net: iterates only entries this plugin owns (plus
    // elements carrying a translated attribute) — no full-DOM walk.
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
                  translateAttrs(el)
                }
              } catch (e) { /* skip bad attr */ }
            }
            if (map.size === 0) ownedAttrs.delete(el)
          } catch (e) { /* skip bad element */ }
        }
        try {
          for (const el of body.querySelectorAll(ATTR_HOST)) {
            try { translateAttrs(el) } catch (e) { /* skip bad host */ }
          }
        } catch (e) { /* ignore */ }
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
