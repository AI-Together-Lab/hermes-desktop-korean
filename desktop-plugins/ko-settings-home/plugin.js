// Korean labels for the Settings home page: the page headed 설정 with the
// search pill, the blue banner, and the five section cards. Its catalog ships
// inside the app bundle's settings chunk, and the Korean locale overlay has no
// entries for those keys, so they render in English. This plugin rewrites the
// rendered text nodes in place and restores them on dispose.
//
// Modelled on ko-agent-profile: window-flag guard, ko-only, text nodes only
// (never innerHTML), an ownership map so restores are exact, and a scoped
// MutationObserver instead of polling.

// The five section headers double as the page anchor: the nearest ancestor
// holding at least two of them is the settings page container. "Models" is a
// common nav word elsewhere, so only the four distinctive headers start the
// search; the container still has to hold two of the five.
const HEADER_TEXTS = [
  'Your account and data',
  'Models',
  'Look and feel',
  'Your computers',
  'Help and advanced'
]
const HEADER_SET = new Set(HEADER_TEXTS)
const ANCHOR_SET = new Set([
  'Your account and data',
  'Look and feel',
  'Your computers',
  'Help and advanced'
])
const HEADER_HINT = /Your account and data|Look and feel|Your computers|Help and advanced/u

// Chat transcript / message bubbles are out of bounds even when they happen
// to sit inside the page container.
const TRANSCRIPT = '[data-slot="thread"], [role="log"], [data-message-id], .aui-thread, .aui-message'

// The settings search box: this plugin only ever touches its placeholder
// attribute, and only when its accessible name is the settings search.
const SEARCH_NAME = /^(?:Search settings|설정 검색)/u
const SEARCH_PLACEHOLDER = '설정 검색...'
const SEARCH_SELECTOR = '[data-slot="settings-home-heading"], .settings-home-search, input[type="search"]'

// Exact English text -> Korean. Only whole text nodes match, so model names,
// paths, product names and numbers that merely contain a word stay verbatim.
const LABELS = new Map([
  ['How Hermes works for you, across every agent. Settings for a single agent live on that agent’s page.', 'Hermes가 모든 에이전트에 어떻게 동작하는지 설정해요. 개별 에이전트 설정은 그 에이전트 페이지에서 해요.'],
  ['These settings apply to all your agents. Each agent has its own settings for the model it uses and the providers it connects to.', '이 설정은 모든 에이전트에 적용돼요. 에이전트마다 쓰는 모델과 연결하는 제공자는 각자 설정해요.'],
  ['Go to agent settings', '에이전트 설정으로 가기'],
  ['These settings apply to every agent', '이 설정은 모든 에이전트에 적용돼요'],
  ['Each agent also has its own settings: its AI model, instructions, tools, and when it asks you first. Change those on the agent’s page.', '에이전트마다 자체 설정도 있어요. AI 모델, 지침, 도구, 실행 전 확인 시점이 여기에 해당하며 에이전트 페이지에서 바꿔요.'],
  ['Got it', '확인'],
  ['Your account and data', '계정 및 데이터'],
  ['Who is signed in, your plan, what you have used, and your past chats.', '로그인한 계정, 요금제, 사용량, 지난 대화를 관리해요.'],
  ['Models', '모델'],
  ['Choose the main model, backup fallbacks, subagents, and provider keys.', '주 모델과 대체 모델, 서브에이전트, 제공자 키를 골라요.'],
  ['Look and feel', '화면과 알림'],
  ['How Hermes looks, and how it gets your attention.', 'Hermes가 어떻게 보이고 어떻게 알려 주는지 설정해요.'],
  ['Your computers', '내 컴퓨터'],
  ['Where your agents run, and whether Hermes is running well there.', '에이전트가 실행되는 컴퓨터와 상태를 확인해요.'],
  ['Help and advanced', '도움말 및 고급'],
  ['Updates, guides, and options for power users. Most people never need Advanced.', '업데이트, 안내서, 고급 사용자를 위한 옵션이에요. 대부분은 고급 설정이 필요 없어요.'],
  ['Models & fallbacks', '모델 및 대체 모델'],
  ['Your Nous account, plan and billing', 'Nous 계정, 요금제, 결제'],
  ['How much AI you have used, by model and by agent', '모델별·에이전트별 AI 사용량'],
  ['Archiving old chats, and where new chats start', '지난 대화 보관과 새 대화 시작 위치'],
  ['Main model, fallback chain, subagent delegation, and auxiliary models', '주 모델, 대체 모델 연결, 서브에이전트 위임, 보조 모델'],
  ['Back up your settings, or move them to another computer', '설정을 백업하거나 다른 컴퓨터로 옮겨요'],
  ['Manage the accounts and API keys the active agent uses to access AI models.', '현재 에이전트가 AI 모델에 접속할 때 쓰는 계정과 API 키를 관리해요.'],
  ['Light or dark, text size, language and background', '밝게·어둡게, 글자 크기, 언어, 배경'],
  ['Alerts when Hermes needs you, and its sounds', 'Hermes가 확인이 필요할 때 알려 주는 방식과 소리'],
  ['Keys for common actions, and how to change them', '자주 쓰는 동작의 단축키와 변경 방법'],
  ['Computers your agents run on, and connecting more of them', '에이전트가 실행되는 컴퓨터와 추가 연결'],
  ['Check that Hermes is running well on this computer, and fix problems', '이 컴퓨터에서 Hermes가 정상 동작하는지 확인하고 문제를 고쳐요'],
  ['Your version, and getting the latest one', '설치된 버전과 최신 버전 받기'],
  ['Guides and answers on the Hermes website', 'Hermes 웹사이트의 안내서와 답변'],
  ['Settings pages added by your installed plugins', '설치한 플러그인이 추가한 설정 페이지'],
  ['Startup, limits, import and export, and other technical options', '시작 옵션, 제한, 가져오기·내보내기 등 기술 옵션'],
  ['Account & Plan', '계정 및 요금제'],
  ['Chats & History', '대화 및 기록'],
  ['Providers & Keys', '제공자 및 키'],
  ['Machines', '컴퓨터'],
  ['About & Updates', '정보 및 업데이트'],
  ['Search settings...', '설정 검색...']
])

// Keep the node's surrounding whitespace exactly as the app laid it out.
function koreanData(data) {
  const core = data.trim()
  if (!core) return null
  const korean = LABELS.get(core)
  if (!korean || korean === core) return null
  const start = data.indexOf(core)
  return data.slice(0, start) + korean + data.slice(start + core.length)
}

function inTranscript(el) {
  return !!el && !!el.closest(TRANSCRIPT)
}

function accessibleName(el) {
  return el.getAttribute('aria-label') || el.getAttribute('placeholder') ||
    el.getAttribute('title') || ''
}

export default {
  id: 'ko-settings-home',
  name: '설정 홈 (한국어)',
  description: '한국어에서 설정 홈 페이지의 하드코딩된 영어 섹션·행·설명·배너를 번역합니다.',
  defaultEnabled: true,
  register(ctx) {
    const { body, documentElement } = document
    const flags = new URLSearchParams(window.location.search)
    // Mirror the app's main-window flags; never traverse other documents.
    if (!body || window.top !== window || ['secondary', 'hud', 'browser'].includes(flags.get('win')) ||
        flags.get('peer') === '1' || flags.get('watch') === '1') return

    const isKorean = () => /^ko(?:-|$)/i.test(documentElement.lang)

    let container = null
    let owned = new Map()
    let field = null
    let fieldSaved = null
    let active = false

    // Distinct section headers rendered inside `scope`. A closed settings page
    // has several, which is what makes an ancestor the page container.
    function headersIn(scope) {
      const found = new Set()
      const walker = document.createTreeWalker(scope, 4 /* NodeFilter.SHOW_TEXT */)
      for (let node = walker.nextNode(); node; node = walker.nextNode()) {
        const core = node.data.trim()
        if (!core || !HEADER_SET.has(core)) continue
        if (inTranscript(node.parentElement)) continue
        found.add(core)
        if (found.size === HEADER_SET.size) break
      }
      return found
    }

    function isScrollScope(el) {
      if (!el || el === body) return false
      const style = window.getComputedStyle(el)
      return style.overflowY === 'auto' || style.overflowY === 'scroll'
    }

    // The page heading (search pill, top description) sits beside the settings
    // list rather than inside it, usually behind one layout wrapper, so climb a
    // few ancestors to the wrapper that holds both. Stop at one screen's worth
    // of elements so a whole route area can never become the scope.
    function widen(scope) {
      for (let node = scope, depth = 0; node && node !== body && node !== documentElement && depth < 4;
        depth++, node = node.parentElement) {
        if (node.querySelectorAll('*').length > 4000) return scope
        if (!node.querySelector(SEARCH_SELECTOR)) continue
        if (node === scope || headersIn(node).size >= 2) return node
      }
      return scope
    }

    function locate() {
      // Start from a distinctive section heading, then climb to the nearest
      // ancestor that holds two or more headers. Never accept body/html/root.
      let anchor = null
      const walker = document.createTreeWalker(body, 4 /* NodeFilter.SHOW_TEXT */)
      for (let node = walker.nextNode(); node; node = walker.nextNode()) {
        const core = node.data.trim()
        if (!ANCHOR_SET.has(core)) continue
        if (inTranscript(node.parentElement)) continue
        anchor = node
        break
      }
      if (!anchor) return null

      let scope = anchor.parentElement
      for (let depth = 0; depth < 8 && scope && scope !== body; depth++, scope = scope.parentElement) {
        if (scope === documentElement) return null
        if (headersIn(scope).size < 2) continue
        // A page container is one screen, not the whole route area.
        if (scope.querySelectorAll('*').length > 4000) continue
        return widen(scope)
      }

      // Lazily rendered page: one section is up so far. Fall back to the
      // nearest scrollable region that hosts it.
      for (let node = anchor.parentElement, depth = 0; node && node !== body && depth < 8;
        depth++, node = node.parentElement) {
        if (node === documentElement) return null
        if (isScrollScope(node) && node.querySelectorAll('*').length <= 4000) return node
      }
      return null
    }

    // Restore every edit this plugin still owns, except the ones `next` keeps
    // verbatim. A node the app has since rewritten is dropped, not clobbered.
    function restore(next) {
      for (const [node, edit] of owned) {
        const kept = next?.get(node)
        if (kept && kept.english === edit.english && node.data === edit.korean) continue
        if (node.data === edit.korean) node.data = edit.english
      }
      owned = next ?? new Map()
    }

    // Only the settings search input, identified by its accessible name.
    function searchField(scope) {
      for (const el of scope.querySelectorAll('input')) {
        if (SEARCH_NAME.test(accessibleName(el).trim())) return el
      }
      return null
    }

    function restoreField() {
      if (!field) return
      const saved = fieldSaved
      const target = field
      field = null
      fieldSaved = null
      // The app may have written its own placeholder since; leave that alone.
      if (target.getAttribute('placeholder') !== SEARCH_PLACEHOLDER) return
      if (saved?.had) target.setAttribute('placeholder', saved.value)
      else target.removeAttribute('placeholder')
    }

    function translate() {
      const next = new Map()
      const walker = document.createTreeWalker(container, 4 /* NodeFilter.SHOW_TEXT */)
      for (let node = walker.nextNode(); node; node = walker.nextNode()) {
        const el = node.parentElement
        if (!el || inTranscript(el)) continue
        const held = owned.get(node)
        if (held) {
          if (node.data === held.korean) {
            next.set(node, held)
            continue
          }
          owned.delete(node)
        }
        const korean = koreanData(node.data)
        if (korean) next.set(node, { english: node.data, korean })
      }
      restore(next)
      for (const [node, edit] of next) {
        if (node.data === edit.english) node.data = edit.korean
      }

      const input = (field && field.isConnected) ? field : searchField(container)
      if (input !== field) {
        restoreField()
        field = input
        fieldSaved = input ? { had: input.hasAttribute('placeholder'), value: input.getAttribute('placeholder') ?? '' } : null
      }
      if (field) field.setAttribute('placeholder', SEARCH_PLACEHOLDER)

      // Our own writes are not re-entered, including restorations.
      changes.takeRecords()
    }

    function sync() {
      if (!isKorean()) return
      const page = container && container.isConnected ? container : locate()
      if (page !== container) {
        changes.disconnect()
        restore()
        restoreField()
        container = page
        if (container) {
          // Narrow scope: page subtree only, never the document or transcript.
          changes.observe(container, { childList: true, subtree: true, characterData: true })
        }
      }
      if (!container) return
      translate()
    }

    const changes = new MutationObserver(() => sync())

    // Mount/unmount only: look for the page appearing, or for its container
    // being replaced. No characterData here, so chat streaming stays silent.
    const mounts = new MutationObserver(records => {
      if (!isKorean()) return
      if (container && !container.isConnected) {
        sync()
        return
      }
      for (const record of records) {
        for (const node of record.addedNodes) {
          if (node.nodeType !== 1) continue
          if (!container) {
            const text = node.textContent
            if (text && text.length < 20000 && HEADER_HINT.test(text)) {
              sync()
              return
            }
            continue
          }
          // A subtree that could hold a heading re-entered the page.
          if (node.matches?.('h1,h2,h3,h4,h5,[role="heading"]') ||
              node.querySelector?.('h1,h2,h3,h4,h5,[role="heading"]')) {
            if (HEADER_HINT.test(node.textContent ?? '')) {
              sync()
              return
            }
          }
        }
      }
    })

    function stop() {
      if (!active) return
      active = false
      mounts.disconnect()
      changes.disconnect()
      for (const [node, edit] of owned) if (node.data === edit.korean) node.data = edit.english
      owned = new Map()
      restoreField()
      container = null
    }

    function start() {
      if (active) return
      active = true
      mounts.observe(body, { childList: true, subtree: true })
      sync()
    }

    function syncLocale() {
      if (isKorean()) start()
      else stop()
    }

    const locale = new MutationObserver(syncLocale)
    ctx.onDispose(() => {
      locale.disconnect()
      stop()
    })
    locale.observe(documentElement, { attributes: true, attributeFilter: ['lang'] })
    syncLocale()
  }
}
