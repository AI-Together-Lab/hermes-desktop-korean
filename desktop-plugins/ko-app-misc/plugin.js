// Korean strings for three inline bundle tables in the desktop app that the
// YAML locale overlay never reaches:
//   * the roster badge "This device",
//   * the chat composer placeholder / suggestion / follow-up labels
//     ("Ask <agent> anything", "What's on your mind?", ...),
//   * the transcript card title "Subagent Task Completed:".
// The plugin rewrites matching text nodes (whole trimmed text) and any
// element's placeholder / aria-placeholder / data-placeholder attribute
// in place, and restores the exact originals on dispose or when the locale
// leaves Korean.
//
// Modelled on ko-sidebar-nav: window-flag guard, ko-only, ownership-first
// translation (re-applied if the app reverts to English, restored byte-exact),
// scoped MutationObservers plus a 1500 ms self-healing sweep. Never touches
// editable values, code blocks, dialogs or session titles, and the chat
// transcript is out of bounds except for the one allowed card title.

export const APP_LABELS = Object.freeze({
  // Roster badge (the uppercased variant also appears in the bundle).
  'This device': '이 기기',
  'THIS DEVICE': '이 기기',
  'Subagent Task Completed': '서브에이전트 작업 완료:',
  'Subagent Task Completed:': '서브에이전트 작업 완료:',
  // New-session composer suggestions / labels.
  'What are we building?': '무엇을 만들고 있나요?',
  'Give Hermes a task': 'Hermes에게 일 맡기기',
  "What's on your mind?": '무엇이 궁금하세요?',
  'What’s on your mind?': '무엇이 궁금하세요?',
  'Describe what you need': '필요한 일을 설명해 주세요',
  'What should we tackle?': '무엇부터 해 볼까요?',
  'Ask anything': '무엇이든 물어보세요',
  'Start with a goal': '목표부터 적어 보세요',
  // Follow-up placeholders.
  'Send a follow-up': '이어서 요청하기',
  'Add more context': '맥락 더 추가하기',
  'Refine the request': '요청 다듬기',
  "What's next?": '다음은 무엇인가요?',
  'What’s next?': '다음은 무엇인가요?',
  'Keep it going': '계속 이어가기',
  'Push it further': '더 밀어붙이기',
  'Adjust or continue': '조정하거나 계속하기',
  // Agent quick actions.
  'Message Hermes': 'Hermes에게 메시지',
  'Talk to Hermes': 'Hermes와 대화'
})

const LABELS = new Map(Object.entries(APP_LABELS))

// Templates match the whole trimmed text (or whole placeholder) only. The
// captured name (agent name, possibly Hangul/Unicode) is kept verbatim.
const TEMPLATES = [
  { re: /^Ask (.+) anything$/, format: name => `${name}에게 무엇이든 물어보세요` },
  { re: /^Give (.+) a task$/, format: name => `${name}에게 일 맡기기` },
  { re: /^Automate something with (.+)$/, format: name => `${name}로 자동화하기` }
]
const TEMPLATE_PREFIX = /^(?:Ask |Give |Automate something with )/

// Streaming status line in the transcript: model names are preserved verbatim.
const WAITING_PREFIX = /^Waiting for /
const WAITING_TIMED = /^Waiting for (.+?) (\d+)s$/
const WAITING_PLAIN = /^Waiting for (.+)$/

function waitingKorean(core) {
  if (!core || !WAITING_PREFIX.test(core)) return null
  const timed = WAITING_TIMED.exec(core)
  if (timed) {
    const name = timed[1]
    if (!name || !name.trim() || name.length > 120) return null
    return `${name} 대기 중 ${timed[2]}초`
  }
  const plain = WAITING_PLAIN.exec(core)
  if (plain) {
    const name = plain[1]
    if (!name || !name.trim() || name.length > 120) return null
    return `${name} 대기 중`
  }
  return null
}

const SUBAGENT_EN = new Set(['Subagent Task Completed', 'Subagent Task Completed:'])
const SUBAGENT_KO = APP_LABELS['Subagent Task Completed:']

export const SWEEP_INTERVAL_MS = 1500

// Chat transcript: user/assistant content. Only SUBAGENT_EN may be translated
// inside it; every other text (e.g. a message that literally says
// "This device") stays as written.
const TRANSCRIPT = '[data-slot="thread"], [role="log"], [data-message-id], .aui-thread, .aui-message'
// Session rows in the sidebar hold user data (a chat can be named anything).
const SESSION_ROW = '[data-slot="sidebar-sessions"], [data-slot="session-list"], [data-slot="sidebar-session-item"], [data-session-id], a[href^="/s/"], a[href*="/session"]'
const DIALOG = 'dialog, [role="dialog"]'
const CODE = 'code, pre, kbd, samp'
// Editable hosts and their values are never touched (only placeholder attrs).
const EDITABLE = 'textarea, input, select, option, [contenteditable=""], [contenteditable="true"], [contenteditable="plaintext-only"]'
const UNTOUCHED = `script, style, noscript, template, ${EDITABLE}, ${CODE}, ${DIALOG}`
const PLACEHOLDER_ATTRS = ['placeholder', 'aria-placeholder', 'data-placeholder']
const PLACEHOLDER_HOST = PLACEHOLDER_ATTRS.map(a => `[${a}]`).join(', ')

const SHOW_TEXT = 4 // NodeFilter.SHOW_TEXT

function templateKorean(core) {
  if (!core || !TEMPLATE_PREFIX.test(core)) return null
  for (const t of TEMPLATES) {
    const m = t.re.exec(core)
    if (!m) continue
    const name = m[1]
    if (!name || !name.trim()) continue
    if (name.length > 120) continue
    const out = t.format(name)
    return out !== core ? out : null
  }
  return null
}

// Whole trimmed text node -> Korean (or null). Inside the transcript only the
// exact subagent card title is allowed through.
function translateCore(core, inTranscript) {
  if (!core) return null
  if (inTranscript) {
    if (SUBAGENT_EN.has(core)) return SUBAGENT_KO
    // The streaming status line is the only other transcript string allowed.
    return waitingKorean(core)
  }
  const exact = LABELS.get(core)
  if (exact) return exact !== core ? exact : null
  return templateKorean(core) || waitingKorean(core)
}

// Whole placeholder attribute value -> Korean (or null). Exact match first,
// then templates on the trimmed value with surrounding whitespace preserved.
function placeholderKorean(value) {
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

// Cheap pre-filter for mutation records: could this trimmed text be one of
// ours? Keeps streaming prose out of the translate path.
function mightMatch(core) {
  return LABELS.has(core) || TEMPLATE_PREFIX.test(core) || WAITING_PREFIX.test(core)
}

export default {
  id: 'ko-app-misc',
  name: '기타 앱 문구 (한국어)',
  description: '한국어에서 에이전트 목록의 "This device" 배지, 요소의 플레이스홀더(placeholder/aria-placeholder/data-placeholder), "Subagent Task Completed:" 카드 제목과 "Waiting for <모델> <N>s" 대기 상태를 번역합니다.',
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
    // left alone, otherwise { transcript: boolean }.
    function contextFor(parent) {
      if (!parent) return null
      if (parent.closest(UNTOUCHED)) return null
      if (parent.closest(SESSION_ROW)) return null
      return { transcript: !!parent.closest(TRANSCRIPT) }
    }

    // Translate one text node. Ownership first: a node we already translated
    // stays ours while it holds our Korean or its exact English original, and
    // the app reverting it to English re-applies Korean instead of dropping it.
    function translateTextNode(node) {
      try {
        if (!node || node.nodeType !== 3) return
        const parent = node.parentElement
        if (!parent) return
        const ctx = contextFor(parent)
        if (!ctx) return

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
        const korean = translateCore(core, ctx.transcript)
        if (!korean || korean === core) return
        const start = data.indexOf(core)
        const nextData = data.slice(0, start) + korean + data.slice(start + core.length)
        owned.set(node, { english: data, korean: nextData })
        node.data = nextData
      } catch (e) { /* skip bad node */ }
    }

    // Translate placeholder / aria-placeholder / data-placeholder on ANY
    // element (contenteditable composer hosts included). Whole value must
    // match a dictionary entry or a template; only dialogs are skipped.
    function translatePlaceholder(el) {
      try {
        if (!el || el.nodeType !== 1) return
        if (typeof el.matches !== 'function' || !el.matches(PLACEHOLDER_HOST)) return
        if (el.closest(DIALOG)) return
        for (const attr of PLACEHOLDER_ATTRS) {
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

            const korean = placeholderKorean(value)
            if (!korean || korean === value) continue
            let map = ownedAttrs.get(el)
            if (!map) ownedAttrs.set(el, map = new Map())
            map.set(attr, { english: value, korean })
            el.setAttribute(attr, korean)
          } catch (e) { /* skip bad attr */ }
        }
      } catch (e) { /* skip bad element */ }
    }

    // Walk a subtree once: text nodes then placeholder-bearing elements.
    function walkInto(root) {
      try {
        if (!root) return
        if (root.nodeType === 3) { translateTextNode(root); return }
        if (root.nodeType !== 1) return
        try { translatePlaceholder(root) } catch (e) { /* skip */ }
        try {
          const walker = document.createTreeWalker(root, SHOW_TEXT)
          for (let node = walker.nextNode(); node; node = walker.nextNode()) {
            try { translateTextNode(node) } catch (e) { /* skip bad node */ }
          }
        } catch (e) { /* skip bad subtree */ }
        try {
          for (const el of root.querySelectorAll(PLACEHOLDER_HOST)) {
            try { translatePlaceholder(el) } catch (e) { /* skip bad host */ }
          }
        } catch (e) { /* skip bad hosts pass */ }
      } catch (e) { /* never abort the caller */ }
    }

    // A node added to the DOM. Transcript subtrees are only scanned when they
    // carry the allowed card title or the streaming wait status, so chat
    // streaming stays cheap.
    function handleAddedNode(node) {
      try {
        if (!node) return
        if (node.nodeType === 3) {
          const parent = node.parentElement
          if (parent && parent.closest(UNTOUCHED)) return
          translateTextNode(node)
          return
        }
        if (node.nodeType !== 1) return
        // A placeholder host is itself in UNTOUCHED (its value must stay
        // verbatim), so translate its attributes before the host exclusion.
        if (node.matches?.(PLACEHOLDER_HOST)) translatePlaceholder(node)
        if (node.closest?.(UNTOUCHED) || node.closest?.(SESSION_ROW)) return
        const textContent = node.textContent || ''
        if (node.closest?.(TRANSCRIPT) &&
            !textContent.includes('Subagent Task Completed') &&
            !textContent.includes('Waiting for ')) return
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

    // One mutation batch, replayed incrementally per record so a streamed
    // transcript update never triggers a full-document walk.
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
                const ctx = parent ? contextFor(parent) : null
                if (!ctx) continue
                const core = node.data.trim()
                if (!core) continue
                if (ctx.transcript) {
                  if (!SUBAGENT_EN.has(core) && !waitingKorean(core)) continue
                } else if (!mightMatch(core)) continue
              }
              translateTextNode(node)
            } else if (record.type === 'childList') {
              for (const n of record.addedNodes) handleAddedNode(n)
              for (const n of record.removedNodes) pruneRemoved(n)
            } else if (record.type === 'attributes') {
              if (PLACEHOLDER_ATTRS.includes(record.attributeName)) translatePlaceholder(record.target)
            }
          } catch (e) { /* skip bad record */ }
        }
      } catch (e) { /* ignore */ } finally {
        // Our own writes are not re-entered, including restorations.
        try { changes.takeRecords() } catch (e) { /* ignore */ }
      }
    })

    // Self-healing safety net: iterates only entries this plugin owns (plus
    // elements carrying a placeholder family attribute) — no full-DOM walk.
    // Re-applies Korean when the app reverted an owned text/placeholder to
    // its exact English.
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
                  translatePlaceholder(el)
                }
              } catch (e) { /* skip bad attr */ }
            }
            if (map.size === 0) ownedAttrs.delete(el)
          } catch (e) { /* skip bad element */ }
        }
        try {
          for (const el of body.querySelectorAll(PLACEHOLDER_HOST)) {
            try { translatePlaceholder(el) } catch (e) { /* skip bad host */ }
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
        // Scoped to the app body: childList/characterData plus the placeholder
        // attribute only; individual records are filtered before any work.
        changes.observe(body, {
          childList: true,
          subtree: true,
          characterData: true,
          attributes: true,
          attributeFilter: PLACEHOLDER_ATTRS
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
