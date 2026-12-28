// Korean labels for the in-app agent profile page. The app ships en/ja/zh/
// zh-hant only, and these strings are compiled into the agent-dialogs chunk,
// so they never arrive through the YAML locale overlay. This plugin rewrites
// the rendered text nodes in place and restores them on dispose.

// The four content section headers are also the anchor used to locate the
// page: the nearest ancestor that holds at least two of them is the profile
// page container. "Advanced" is deliberately not an anchor (it appears in
// other navigation chrome) but is still translated inside the page.
const HEADER_TEXTS = ['Who it is', 'How it thinks', 'What it can use', 'How it works on its own']
const HEADER_SET = new Set(HEADER_TEXTS)
const HEADER_HINT = /Who it is|How it thinks|What it can use|How it works on its own/u

// Current Profiles page (the agent directory). The page container carries
// .agent-directory, the lists live in .agent-directory-sections, and each
// list is a <section data-slot="portal-section"> whose h2 is its heading.
// Those anchors exist only on this page.
const DIRECTORY_SCOPE = '.agent-directory'
const DIRECTORY_SECTIONS = '.agent-directory-sections'
const SECTION_SLOT = '[data-slot="portal-section"]'
const SECTION_HEAD = '[data-slot="portal-section-head"]'
const DIRECTORY_ANCHORS = new Set(['Your agents', 'All agents'])
const DIRECTORY_HINT = /Your agents|All agents|AI accounts & keys|Shared by all your agents\. Managed in Settings\./u

// Fallback when no page scope can be found: the document body is accepted,
// but only these exact directory strings (and the composite device suffix)
// may be rewritten. Generic labels stay off in this mode.
const DIRECTORY_LABELS = new Map([
  ['Your agents', '내 에이전트'],
  ['All agents', '모든 에이전트'],
  ['AI accounts & keys', 'AI 계정 및 키'],
  ['Shared by all your agents. Managed in Settings.', '모든 에이전트가 함께 씁니다. 설정에서 관리해요.'],
  ['Open in Settings', '설정에서 열기'],
  ['Default · This device', '기본 · 이 기기'],
  ['기본 · This device', '기본 · 이 기기']
])

// Agent card subtitle: `${defaultBadge} · ${gateway}`. The default badge is
// already Korean via the locale overlay and "This device" is owned globally
// by ko-app-misc, but the composite arrives as one text node. Rewrite only
// the device suffix and keep whatever sits before the separator verbatim.
const DEVICE_SUFFIX = /^(.{1,120}) · This device$/u

// Chat transcript / message bubbles are out of bounds even when they happen
// to sit inside the page container (a profile page can embed a chat preview).
const TRANSCRIPT = '[data-slot="thread"], [role="log"], [data-message-id], .aui-thread, .aui-message'

// Exact English text -> Korean. Only whole text nodes match, so agent names,
// model names, handles and paths that merely contain a keyword are untouched.
const LABELS = new Map([
  ['{name} is disconnected', '{name} 연결이 끊겼어요'],
  ['Messages sent there won’t reach this agent until you reconnect.',
    '다시 연결할 때까지 그곳에서 보낸 메시지가 이 에이전트에 전달되지 않아요.'],
  ['Duplicate agent', '에이전트 복제'],
  ['Set as default agent', '기본 에이전트로 설정'],
  ['Open agent in new window', '새 창에서 에이전트 열기'],
  ['Copy agent folder path', '에이전트 폴더 경로 복사'],
  ['Setting a default agent is unavailable for this machine in this app.',
    '이 앱에서는 이 기기의 기본 에이전트를 설정할 수 없어요.'],
  ['Needs your attention', '확인이 필요해요'],
  ['No AI provider is set up. Add one to start chatting.',
    'AI 제공자가 설정되어 있지 않아요. 하나를 추가하면 대화를 시작할 수 있어요.'],
  ['Fix', '해결'],
  ['Who it is', '기본 정보'],
  ['How it thinks', '사고 방식'],
  ['What it can use', '사용할 수 있는 기능'],
  ['How it works on its own', '자동 동작'],
  ['Advanced', '고급'],
  ['Name & color', '이름 및 색상'],
  ['Instructions', '지침'],
  ['Conversation style', '대화 스타일'],
  ['Voice', '음성'],
  ['AI model', 'AI 모델'],
  ['Memory', '메모리'],
  ['What it remembers between chats', '대화 사이에 기억하는 내용'],
  ['Usage', '사용량'],
  ['AI providers & keys', 'AI 제공자 및 키'],
  ['Shared by all your agents', '모든 에이전트가 함께 사용해요'],
  // Current Profiles (agent directory) page — hardcoded in directory-*.js.
  ['Your agents', '내 에이전트'],
  ['All agents', '모든 에이전트'],
  ['AI accounts & keys', 'AI 계정 및 키'],
  ['Shared by all your agents. Managed in Settings.',
    '모든 에이전트가 함께 씁니다. 설정에서 관리해요.'],
  ['Default · This device', '기본 · 이 기기'],
  ['기본 · This device', '기본 · 이 기기'],
  ['Open in Settings', '설정에서 열기'],
  ['More settings', '설정 더 보기'],
  ['No models are available yet.', '아직 사용할 수 있는 모델이 없어요.'],
  ['Settings', '설정'],
  ['Connected apps', '연결된 앱'],
  ['Apps it can read and act in, like Google Docs', 'Google Docs처럼 읽고 작업할 수 있는 앱'],
  ['Skills', '스킬'],
  ['Know-how it follows for a kind of task', '특정 작업에서 따르는 노하우'],
  ['Actions', '액션'],
  ['Things it can do, like search the web or run code', '웹 검색이나 코드 실행처럼 할 수 있는 일'],
  ['Plugins', '플러그인'],
  ['Extra features from Hermes Market', 'Hermes Market에서 추가한 기능'],
  ['None', '없음'],
  ['Runs in the app', '앱에서 실행'],
  ['Switching or removing here applies to all agents.', '여기서 전환하거나 제거하면 모든 에이전트에 적용돼요.'],
  ['Website logins', '웹사이트 로그인'],
  ['Sites it can sign in to in the built-in browser', '내장 브라우저에서 로그인할 수 있는 사이트'],
  ['Chat apps', '채팅 앱'],
  ['Talk to it from Telegram, Discord or Slack', 'Telegram, Discord, Slack에서 대화할 수 있어요'],
  ['Not set up', '설정되지 않음'],
  ['Routines', '루틴'],
  ['Tasks it runs on a schedule', '일정에 따라 실행하는 작업'],
  ['Ask before acting', '실행 전 확인'],
  ['When it checks with you first', '먼저 확인하는 시점'],
  ['Workspace', '작업 공간'],
  ['Runtime & limits', '실행 및 제한'],
  ['How this agent looks and what it is called.', '이 에이전트의 모습과 이름이에요.'],
  ['The personality this agent brings to every chat.', '이 에이전트가 모든 대화에 담아가는 성격이에요.'],
  ['The model this agent thinks with.', '이 에이전트가 생각에 쓰는 모델이에요.'],
  ['When this agent checks with you before it acts.', '이 에이전트가 실행 전에 확인하는 시점이에요.'],
  ['Couldn’t save. Your change was reverted.', '저장하지 못했어요. 변경 내용이 되돌려졌어요.'],
  ['Try again', '다시 시도'],
  ['Default', '기본'],
  ['Failed', '실패'],
  ['Find more', '더 찾아보기'],
  ['Turn all on', '모두 켜기'],
  ['Turn all off', '모두 끄기'],
  ['Undo', '실행 취소'],
  ['On', '켜짐'],
  ['Off', '꺼짐'],
  ['Needs a key', '키 필요'],
  ['Set up', '설정'],
  ['Nothing here yet.', '아직 여기에 아무것도 없어요.'],
  ['Couldn’t save. The switch was put back.', '저장하지 못했어요. 스위치를 되돌려 놨어요.'],
  ['Couldn’t load this list.', '이 목록을 불러오지 못했어요.'],
  ['Retry', '재시도'],
  ['What this agent remembers between chats.', '이 에이전트가 대화 사이에 기억하는 내용이에요.'],
  ['Sites this agent can sign in to in the built-in browser.',
    '이 에이전트가 내장 브라우저에서 로그인할 수 있는 사이트예요.'],
  ['Leave without saving?', '저장하지 않고 나갈까요?'],
  ['Your changes to Instructions will be lost.', '지침에 대한 변경 내용이 사라져요.'],
  ['Keep editing', '계속 편집'],
  ['Discard changes', '변경 내용 버리기'],
  ['The system prompt and persona for this agent. Every new chat starts from it.',
    '이 에이전트의 시스템 지침과 성격이에요. 모든 새 대화가 여기서 시작해요.'],
  ['This agent’s name, folder and management actions.', '이 에이전트의 이름, 폴더, 관리 작업이에요.'],
  ['Where this agent works and how its code runs.', '이 에이전트가 작업하는 위치와 코드 실행 방식이에요.'],
  ['Where this agent’s commands run, and how far a run can go.',
    '이 에이전트의 명령이 실행되는 위치와 실행 범위예요.'],
  ['Accounts and keys this agent uses to reach models.',
    '이 에이전트가 모델에 연결할 때 쓰는 계정과 키예요.'],
  ['Channels where you can talk to this agent outside Hermes.',
    'Hermes 밖에서 이 에이전트와 대화할 수 있는 채널이에요.'],
  ['This deletes the agent and its folder, with its chats, memory and skills. This can’t be undone.',
    '이 에이전트와 폴더를 대화, 메모리, 스킬과 함께 삭제해요. 되돌릴 수 없어요.'],
  ['Delete agent', '에이전트 삭제'],
  ['Couldn’t load', '불러오지 못했어요'],
  // Labels that live in neighbouring chunks but render on the same screen.
  ['THIS DEVICE', '이 기기'],
  ['DEFAULT AGENT', '기본 에이전트'],
  ['Chat with agent', '에이전트와 대화']
])

// Values that mix a number with a word. Anchored so a bare number, a model
// name or a path is never rewritten, and the number itself is preserved.
const TEMPLATES = [
  [DEVICE_SUFFIX, m => `${m[1]} · 이 기기`],
  [/^([\d.,]+[KMB]?) tokens?$/u, m => `${m[1]} 토큰`],
  [/^(\d+) of (\d+) on$/u, m => `${m[2]}개 중 ${m[1]}개 사용`],
  [/^(\d+) routines?$/u, m => `루틴 ${m[1]}개`],
  [/^(\d+) connected apps?$/u, m => `연결된 앱 ${m[1]}개`],
  [/^(\d+) failing$/u, m => `${m[1]}개 실패`],
  [/^(\d+) on$/u, m => `${m[1]}개 사용`]
]

// Sentences with a variable subject (a chat app name, an agent name). The
// captured text is user data: it stays verbatim.
const PHRASES = [
  [/^(.+) is disconnected\.$/u, m => `${m[1]} 연결이 끊겼어요.`],
  [/^(.+) failed on its last run\.$/u, m => `${m[1]}의 마지막 실행이 실패했어요.`],
  [/^(.+) is offline\. Its settings will show again once it reconnects\.$/u,
    m => `${m[1]} 오프라인 상태예요. 다시 연결되면 설정이 다시 표시돼요.`],
  [/^Delete (.+)\?$/u, m => `${m[1]} 삭제할까요?`]
]

function koreanFor(text, restricted = false) {
  if (restricted) {
    const exactDirectory = DIRECTORY_LABELS.get(text)
    if (exactDirectory) return exactDirectory
    const device = DEVICE_SUFFIX.exec(text)
    if (device) return `${device[1]} · 이 기기`
    return null
  }
  const exact = LABELS.get(text)
  if (exact) return exact
  for (const [re, to] of TEMPLATES) {
    const m = re.exec(text)
    if (m) return to(m)
  }
  for (const [re, to] of PHRASES) {
    const m = re.exec(text)
    if (m) return to(m)
  }
  return null
}

// Keep the node's surrounding whitespace exactly as the app laid it out.
function koreanData(data, restricted = false) {
  const core = data.trim()
  if (!core) return null
  const korean = koreanFor(core, restricted)
  if (!korean || korean === core) return null
  const start = data.indexOf(core)
  return data.slice(0, start) + korean + data.slice(start + core.length)
}

function inTranscript(el) {
  return !!el && !!el.closest(TRANSCRIPT)
}

export default {
  id: 'ko-agent-profile',
  name: '에이전트 프로필 (한국어)',
  description: '한국어에서 에이전트 프로필 페이지의 하드코딩된 영어 섹션·라벨을 번역합니다.',
  defaultEnabled: true,
  register(ctx) {
    const { body, documentElement } = document
    const flags = new URLSearchParams(window.location.search)
    // Mirror the app's main-window flags; never traverse other documents.
    if (!body || window.top !== window || ['secondary', 'hud', 'browser'].includes(flags.get('win')) ||
        flags.get('peer') === '1' || flags.get('watch') === '1') return

    const isKorean = () => /^ko(?:-|$)/i.test(documentElement.lang)

    let container = null
    let restricted = false
    let owned = new Map()
    let active = false

    // Distinct section headers rendered inside `scope`. A closed page has at
    // least two, which is what makes an ancestor the page container.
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

    function locateLegacy() {
      // Start from a real section heading, then climb to the nearest ancestor
      // that holds two or more of them. Never accept body/html/root.
      let anchor = null
      const walker = document.createTreeWalker(body, 4 /* NodeFilter.SHOW_TEXT */)
      for (let node = walker.nextNode(); node; node = walker.nextNode()) {
        const core = node.data.trim()
        if (!HEADER_SET.has(core)) continue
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
        return scope
      }

      // Lazily rendered page: one section is up so far. Fall back to the
      // nearest scrollable / main region that hosts it.
      for (let node = anchor.parentElement, depth = 0; node && node !== body && depth < 8;
        depth++, node = node.parentElement) {
        if (node === documentElement) return null
        if (isScrollScope(node) && node.querySelectorAll('*').length <= 4000) return node
      }
      return null
    }

    function locateDirectory() {
      // Current Profiles page: the AgentDirectory container. Its class is
      // unique to this screen; require one of its English strings inside so
      // an empty shell is not mistaken for a loaded page.
      for (const el of body.querySelectorAll(DIRECTORY_SCOPE)) {
        if (inTranscript(el)) continue
        const text = el.textContent
        if (text && text.length < 200000 && DIRECTORY_HINT.test(text)) return el
      }
      // Wrapper missing: climb from a "Your agents" / "All agents" section
      // heading to its list container instead.
      for (const section of body.querySelectorAll(SECTION_SLOT)) {
        if (inTranscript(section)) continue
        const heading = section.querySelector(`${SECTION_HEAD} h2, ${SECTION_HEAD} h3`) ||
          section.querySelector('h2, h3')
        const title = heading?.textContent?.trim()
        if (!title || !DIRECTORY_ANCHORS.has(title)) continue
        let scope = section.parentElement
        for (let depth = 0; depth < 6 && scope && scope !== body; depth++, scope = scope.parentElement) {
          if (scope === documentElement) break
          if (scope.matches?.(DIRECTORY_SECTIONS) || scope.matches?.(DIRECTORY_SCOPE)) return scope
          if (scope.querySelectorAll(SECTION_SLOT).length >= 2 &&
              scope.querySelectorAll('*').length <= 4000) return scope
        }
        if (section.parentElement && section.parentElement !== body) return section.parentElement
      }
      return null
    }

    function locate() {
      const directory = locateDirectory()
      if (directory) return { page: directory, restricted: false }
      const legacy = locateLegacy()
      if (legacy) return { page: legacy, restricted: false }
      // Last resort: accept the document body, but translate only the exact
      // directory strings in DIRECTORY_LABELS (see `restricted`).
      if (DIRECTORY_HINT.test(body.textContent || '')) return { page: body, restricted: true }
      return { page: null, restricted: false }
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

    function translate() {
      const next = new Map()
      const walker = document.createTreeWalker(container, 4 /* NodeFilter.SHOW_TEXT */)
      for (let node = walker.nextNode(); node; node = walker.nextNode()) {
        const el = node.parentElement
        if (!el || inTranscript(el)) continue
        // The page heading is the agent's name: chrome, never a label.
        if (el.closest('h1')) continue
        const held = owned.get(node)
        if (held) {
          if (node.data === held.korean) {
            next.set(node, held)
            continue
          }
          owned.delete(node)
        }
        const korean = koreanData(node.data, restricted)
        if (korean) next.set(node, { english: node.data, korean })
      }
      restore(next)
      for (const [node, edit] of next) {
        if (node.data === edit.english) node.data = edit.korean
      }
      // Our own writes are not re-entered, including restorations.
      changes.takeRecords()
    }

    function currentScope() {
      if (container && container.isConnected) {
        if (!restricted || container !== body) return { page: container, restricted }
        // Body fallback: try to upgrade to a real container, otherwise stay.
        const directory = locateDirectory() || locateLegacy()
        if (directory) return { page: directory, restricted: false }
        return { page: body, restricted: true }
      }
      return locate()
    }

    function sync() {
      if (!isKorean()) return
      const next = currentScope()
      if (next.page !== container || next.restricted !== restricted) {
        changes.disconnect()
        restore()
        container = next.page
        restricted = next.restricted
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
            if (text && text.length < 20000 &&
                (HEADER_HINT.test(text) || DIRECTORY_HINT.test(text))) {
              sync()
              return
            }
            continue
          }
          // A subtree that could hold a heading re-entered the page.
          if (node.matches?.('h1,h2,h3,h4,h5,[role="heading"],[data-slot="portal-section"]') ||
              node.querySelector?.('h1,h2,h3,h4,h5,[role="heading"],[data-slot="portal-section"]')) {
            const text = node.textContent ?? ''
            if (HEADER_HINT.test(text) || DIRECTORY_HINT.test(text)) {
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
      container = null
      restricted = false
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
