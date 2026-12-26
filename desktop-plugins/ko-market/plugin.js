// Korean strings for two screens whose copy ships without a Korean locale:
//
//   * the Hermes Market page — its heading is hard-coded (`Hermes Market`), the
//     subtitle lives in the sdk bundle's `capabilitiesPage` i18n table (en/fr/
//     de/es/ja/zh/zh-hant/ru/ar — no ko), and the catalog banners, section
//     headings, counts and empty labels live in the sdk bundle's
//     `agentCapability` table (same locale list, no ko).
//   * the agent Plugins page ("Extra features from Hermes Market") — its static
//     UI belongs to the agent-dialogs bundle's inline table (again no ko):
//     heading, subtitle, search placeholder, bulk buttons, section headings and
//     empty / error labels.
//
// The plugin rewrites whole text nodes (trimmed text must equal a dictionary key
// or a count template) and placeholder-family attributes in place, and restores
// the exact originals on dispose or when the locale leaves Korean.
//
// Modelled on ko-app-misc / ko-sidebar-nav: main-window guard, ko-only,
// ownership-first translation (re-applied when React reverts to English),
// byte-exact restores, scoped MutationObserver on the app body plus a 1500 ms
// self-healing sweep. Never touches transcripts, session titles, code blocks,
// editable values or plugin/package manifest text (names and descriptions).
//
// The subtitle is rendered from three fragments around a link:
//   "Everything Hermes can use: … signed in." + " To turn something on or off
//   for one agent, open " + <a>프로필 설정</a> + "."
// so the dictionary holds the individual fragments, the joined pre-link node,
// and a contextual rule turns the trailing "." after the link into "을 여세요.".

// ---------------------------------------------------------------------------
// Dictionary
// ---------------------------------------------------------------------------

// Curly/straight apostrophe pairs: the bundle uses ’ (U+2019); a renderer or a
// test may hand us '. Every entry is registered under both spellings.
function expandApostrophes(obj) {
  const out = {}
  for (const [en, ko] of Object.entries(obj)) {
    out[en] = ko
    if (/[’']/.test(en)) {
      out[en.replace(/’/g, "'")] = ko
      out[en.replace(/'/g, '’')] = ko
    }
  }
  return Object.freeze(out)
}

// Distinctive sentences and labels: safe to translate anywhere outside the
// protected areas (transcript, code, editable, session rows, sidebar nav).
const RAW_LABELS = {
  // ---- Hermes Market page: header (capabilitiesPage table) ----------------
  // First fragment, the "open <link>" fragment, and the joined pre-link node
  // React produces when it merges the two text children.
  'Everything Hermes can use: what exists, what’s allowed, and what’s signed in.':
    'Hermes가 쓸 수 있는 모든 것: 무엇이 있고, 무엇이 허용되며, 무엇에 로그인되어 있는지 한눈에 볼 수 있어요.',
  'To turn something on or off for one agent, open':
    '한 에이전트에서 무언가를 켜거나 끄려면',
  'Everything Hermes can use: what exists, what’s allowed, and what’s signed in. To turn something on or off for one agent, open':
    'Hermes가 쓸 수 있는 모든 것: 무엇이 있고, 무엇이 허용되며, 무엇에 로그인되어 있는지 한눈에 볼 수 있어요. 한 에이전트에서 무언가를 켜거나 끄려면',

  // ---- Hermes Market page: catalog / capability copy (agentCapability) ----
  'Not added to this agent': '이 에이전트에 추가되지 않음',
  'In the catalog, not on this agent yet.': '카탈로그에는 있지만 아직 이 에이전트에는 없어요.',

  // tools tab
  'More toolsets in the catalog': '카탈로그에 있는 도구 세트 더 보기',
  'Search, media, desktop control and more. All built in.': '검색, 미디어, 데스크톱 제어 등이 모두 들어 있어요.',
  'A toolset switches all of its tools on or off together.': '도구 세트는 포함된 도구를 한 번에 켜거나 꺼요.',

  // skills tab
  'Give this agent new expertise': '이 에이전트에 새 전문성 더하기',
  'Browse the skill catalog': '스킬 카탈로그 둘러보기',
  'Built in': '기본 제공',
  'Added from the catalog': '카탈로그에서 추가함',
  'Installed for this agent only. Removing one doesn’t affect other agents.':
    '이 에이전트에만 설치돼 있어요. 하나를 제거해도 다른 에이전트에는 영향이 없어요.',

  // connectors section
  'Bring your apps into chat': '쓰는 앱을 대화로 불러오기',
  'Sign in once, use it in every agent.': '한 번 로그인하면 모든 에이전트에서 쓸 수 있어요.',
  'Connect apps & add MCP servers': '앱 연결 및 MCP 서버 추가',
  'Connected apps': '연결된 앱',
  'Signed in once for every agent. Turn off any this agent shouldn’t use.':
    '한 번 로그인하면 모든 에이전트가 함께 써요. 이 에이전트가 쓰지 않아야 할 것은 꺼 두세요.',
  'MCP servers': 'MCP 서버',
  'Installed for this agent only, with its own server address and arguments.':
    '이 에이전트에만 설치되며, 자체 서버 주소와 인자를 사용해요.',
  'Add MCP server': 'MCP 서버 추가',

  // plugins tab
  'Extend Hermes with plugins': '플러그인으로 Hermes 확장하기',
  'Browse the plugin catalog': '플러그인 카탈로그 둘러보기',
  'On this agent': '이 에이전트에서',
  'This agent’s copy of each plugin. Removing one here doesn’t affect other agents.':
    '이 에이전트가 쓰는 플러그인 사본이에요. 여기서 제거해도 다른 에이전트에는 영향이 없어요.',
  'Runs in the app': '앱에서 실행',
  'Desktop plugins work for every agent at once. Switching or removing one here applies to all of them.':
    '데스크톱 플러그인은 모든 에이전트가 함께 써요. 여기서 전환하거나 제거하면 모든 에이전트에 적용돼요.',

  // ---- Agent Plugins page (agent-dialogs table) ----------------------------
  'Plugins': '플러그인',
  'Extra features from Hermes Market': 'Hermes 마켓에서 추가한 기능',
  'Turn all on': '모두 켜기',
  'Turn all off': '모두 끄기',
  'Find more': '더 찾아보기',
  'Switching or removing here applies to all agents.':
    '여기서 전환하거나 제거하면 모든 에이전트에 적용돼요.',
  'Nothing here yet.': '아직 여기에 아무것도 없어요.',
  'Couldn’t load this list.': '이 목록을 불러오지 못했어요.',
  'Couldn’t save. The switch was put back.': '저장하지 못했어요. 스위치를 되돌려 놨어요.'
}

export const MARKET_LABELS = expandApostrophes(RAW_LABELS)

// Short, generic words from the same tables: only translated inside a page
// surface (main region / page scroll / agent collection / capabilities list /
// heading), never in sidebars, popovers or dialogs. Values match the Korean
// already used by ko-connections, ko-data-main and ko-agent-profile.
const RAW_SCOPED = {
  On: '켜짐',
  Off: '꺼짐',
  Less: '접기',
  Other: '기타'
}
export const SCOPED_LABELS = expandApostrophes(RAW_SCOPED)

// Hard-coded page heading. Only rewritten outside the sidebar / navigation so
// ko-sidebar-nav keeps sole ownership of the rail row with the same label.
export const HEADING_LABELS = Object.freeze({
  'Hermes Market': 'Hermes 마켓'
})

// The subtitle's trailing fragment, translated only when it directly follows
// the profile-settings link that follows our Korean "open" fragment.
export const SUBTITLE_PERIOD_KO = '을 여세요.'

const LABELS = new Map(Object.entries(MARKET_LABELS))
const SCOPED = new Map(Object.entries(SCOPED_LABELS))

// The Korean values the "open" fragment (alone or joined with the first
// sentence) ends up as; used by the trailing-period rule.
const KO_OPEN_VALUES = new Set([
  MARKET_LABELS['To turn something on or off for one agent, open'],
  MARKET_LABELS['Everything Hermes can use: what exists, what’s allowed, and what’s signed in. To turn something on or off for one agent, open']
])

// Values that mix a number with words. Anchored so a bare number, a plugin
// name or a path is never rewritten; the number itself is preserved.
const TEMPLATES = [
  [/^Show all ([\d.,]+)$/u, m => `전체 ${m[1]}개 보기`],
  [/^\+([\d.,]+) more$/u, m => `+${m[1]}개 더`],
  [/^Ship with every agent\. Showing ([\d.,]+) of ([\d.,]+)\.$/u,
    m => `모든 에이전트에 기본으로 들어 있어요. ${m[2]}개 중 ${m[1]}개를 보여 줘요.`],
  [/^Ship with every agent\.$/u, () => '모든 에이전트에 기본으로 들어 있어요.'],
  [/^Showing ([\d.,]+) of ([\d.,]+)\. Turn one on to give this agent its tools\.$/u,
    m => `${m[2]}개 중 ${m[1]}개를 보여 줘요. 도구를 주려면 도구 세트를 켜세요.`],
  [/^Turn one on to give this agent its tools\.$/u, () => '도구를 주려면 도구 세트를 켜세요.'],
  [/^([\d.,]+) ready-made skills, one click to add\.$/u,
    m => `바로 쓸 수 있는 스킬 ${m[1]}개, 클릭 한 번으로 추가해요.`],
  [/^([\d.,]+) plugins from Nous and the community\.$/u,
    m => `Nous와 커뮤니티가 만든 플러그인 ${m[1]}개예요.`],
  [/^Search ([\d.,]+) plugins$/u, m => `플러그인 ${m[1]}개 검색`],
  [/^Turned ([\d.,]+) on$/u, m => `${m[1]}개를 켰어요`],
  [/^Turned ([\d.,]+) off$/u, m => `${m[1]}개를 껐어요`]
]

// Cheap pre-filter: the trimmed prefix of a template key.
const TEMPLATE_HINT = /^(?:Show all |\+|Ship with every agent|Showing |Turn one on|Turned |Search |[\d.,]+ (?:ready-made skills|plugins from Nous))/

export const SWEEP_INTERVAL_MS = 1500

// Whole-trimmed text -> Korean (or null). `headingOk` allows the hard-coded
// page heading outside navigation; `scoped` allows the short generic words.
export function koFor(text, { heading = false, scoped = false } = {}) {
  const core = typeof text === 'string' ? text.trim() : ''
  if (!core) return null
  const exact = LABELS.get(core)
  if (exact) return exact
  if (heading) {
    const title = HEADING_LABELS[core]
    if (title) return title
  }
  if (scoped) {
    const short = SCOPED.get(core)
    if (short) return short
  }
  for (const [re, to] of TEMPLATES) {
    const m = re.exec(core)
    if (m) return to(m)
  }
  return null
}

// Values NOT translated here on purpose (owned by another installed plugin, or
// not static UI on these two pages). Exported for coverage checks and reports.
export const SKIPPED = Object.freeze({
  'Undo': 'owned globally by ko-data-main (toast action)',
  'Retry': 'owned globally by ko-lib-dialogs',
  'Try again': 'owned globally by ko-lib-dialogs / ko-settings-pages',
  'None': 'agent overview value, handled on the profile page by ko-agent-profile',
  'Needs a key': 'plugin rows on this page never show it (Actions page only)',
  'Set up': 'plugin rows on this page never show it (Actions page only)',
  'Default': 'not shown on the Plugins page',
  'Failed': 'not shown on the Plugins page',
  'Search {n} skills / actions': 'only the plugins noun is translated (this plugin owns the Plugins page)',
  'tools.summary': 'unused key in the agentCapability table',
  'skills.summary': 'unused key in the agentCapability table',
  'Plugins/package names and descriptions': 'manifest metadata, stays English by design',
  'aria-label strings on rows/switches': 'constructed attributes, not visible text'
})

// ---------------------------------------------------------------------------
// DOM context
// ---------------------------------------------------------------------------

const TRANSCRIPT = '[data-slot="thread"], [role="log"], [data-message-id], .aui-thread, .aui-message'
const SESSION_ROW = '[data-slot="sidebar-sessions"], [data-slot="session-list"], [data-slot="sidebar-session-item"], [data-session-id], a[href^="/s/"], a[href*="/session"]'
const CODE = 'code, pre, kbd, samp'
const EDITABLE = 'textarea, input, select, option, [contenteditable=""], [contenteditable="true"], [contenteditable="plaintext-only"]'
const UNTOUCHED = `script, style, noscript, template, ${EDITABLE}, ${CODE}`
const DIALOG = 'dialog, [role="dialog"], [role="alertdialog"]'
const NAV = 'nav, aside, [role="navigation"], [data-slot="global-nav"], [data-slot="sidebar"], [data-slot="sidebar-sessions"], [data-tour^="sidebar-nav-"], .portal-global-nav, .portal-nav-row'
const HEADING = 'h1, h2, h3, h4, h5, h6, [role="heading"]'

// Page surfaces that hold the short generic labels. Headings count so a bare
// section heading ("On") is translated even when its wrapper is unmarked.
const SCOPED_SCOPE = `.agent-collection, .agent-page-scroll, .capabilities-page, .agent-capability-list, .catalog-discovery, .catalog-search-header, .catalog-section-heading, [data-capabilities-v2], [data-slot="page-scroll"], main, [role="main"], ${HEADING}`

const PLACEHOLDER_ATTRS = ['placeholder', 'aria-placeholder', 'data-placeholder']
const PLACEHOLDER_HOST = PLACEHOLDER_ATTRS.map(a => `[${a}]`).join(', ')

const SHOW_TEXT = 4 // NodeFilter.SHOW_TEXT

function collapseText(value) {
  return (value || '').replace(/\s+/g, ' ').trim()
}

function inDialog(el) {
  try { return !!el.closest(DIALOG) } catch (e) { return false }
}

function inNav(el) {
  try { return !!el.closest(NAV) } catch (e) { return false }
}

// Where a text node's parent sits. Returns null when the node must be left
// alone.
function contextFor(parent) {
  if (!parent) return null
  try {
    if (parent.closest(UNTOUCHED)) return null
    if (parent.closest(SESSION_ROW)) return null
    if (parent.closest(TRANSCRIPT)) return null
  } catch (e) { return null }
  return true
}

function isHeadingContext(el) {
  if (!el || inNav(el)) return false
  try { return !!el.closest(HEADING) } catch (e) { return false }
}

function inScopedContext(el) {
  if (!el || inDialog(el)) return false
  try { return !!el.closest(SCOPED_SCOPE) } catch (e) { return false }
}

// Previous sibling that can carry text (skips React comment markers).
function meaningfulPrev(node) {
  let n = node ? node.previousSibling : null
  while (n && n.nodeType === 8) n = n.previousSibling
  return n
}

// The "open <link>" fragment ends right before the link, so the trailing "."
// becomes the Korean verb ending that attaches to the link label.
function trailingKorean(node, core) {
  if (core !== '.') return null
  try {
    const link = meaningfulPrev(node)
    if (!link || link.nodeType !== 1) return null
    const label = collapseText(link.textContent)
    let anchorish = label === '프로필 설정'
    if (!anchorish) {
      try { anchorish = !!link.matches('a, .page-description-link') } catch (e) { anchorish = false }
    }
    if (!anchorish) return null
    const before = meaningfulPrev(link)
    if (!before || before.nodeType !== 3) return null
    const open = collapseText(before.data)
    if (!KO_OPEN_VALUES.has(open)) return null
    return SUBTITLE_PERIOD_KO
  } catch (e) { return null }
}

function mightMatch(core) {
  if (!core) return false
  return LABELS.has(core) || SCOPED.has(core) || !!HEADING_LABELS[core] ||
    TEMPLATE_HINT.test(core) || core === '.'
}

// Whole placeholder attribute value -> Korean (or null). Matching is done on
// the trimmed value with the surrounding whitespace kept verbatim.
function placeholderKorean(value) {
  if (value === null || value === undefined) return null
  const core = value.trim()
  if (!core) return null
  const korean = koFor(core)
  if (!korean || korean === core) return null
  const start = value.indexOf(core)
  return value.slice(0, start) + korean + value.slice(start + core.length)
}

export default {
  id: 'ko-market',
  name: 'Hermes 마켓 · 플러그인 페이지 (한국어)',
  description: '한국어에서 Hermes 마켓 페이지의 제목·부제·카탈로그 안내(섹션 제목, 전체 보기, 배너)와 에이전트 플러그인 페이지의 정적 UI 문구(부제, 검색창, 모두 켜기/더 찾아보기, On/Off/Runs in the app 섹션)를 번역합니다.',
  defaultEnabled: true,
  register(ctx) {
    const { body, documentElement } = document
    const flags = new URLSearchParams(window.location.search)
    // Mirror the app's main-window flags; never traverse other documents.
    if (!body || window.top !== window ||
        ['secondary', 'hud', 'browser', 'peer', 'watch'].includes(flags.get('win')) ||
        flags.get('peer') === '1' || flags.get('watch') === '1') return

    const isKorean = () => /^ko(?:-|$)/i.test(documentElement.lang)

    let owned = new Map()       // text node -> { english, korean }
    let ownedAttrs = new Map()  // element -> Map(attr -> { english, korean })
    let active = false
    let timer = null

    // Translate one text node. Ownership first: a node we already translated
    // stays ours while it holds our Korean or its exact English original, and
    // the app reverting it to English re-applies Korean instead of dropping it.
    function translateTextNode(node) {
      try {
        if (!node || node.nodeType !== 3) return
        const parent = node.parentElement
        if (!parent) return
        if (!contextFor(parent)) return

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
        let korean = null
        if (core === '.') {
          korean = trailingKorean(node, core)
        } else {
          korean = koFor(core, {
            heading: isHeadingContext(parent),
            scoped: inScopedContext(parent)
          })
        }
        if (!korean || korean === core) return
        const start = data.indexOf(core)
        const nextData = data.slice(0, start) + korean + data.slice(start + core.length)
        owned.set(node, { english: data, korean: nextData })
        node.data = nextData
      } catch (e) { /* skip bad node */ }
    }

    // Translate placeholder / aria-placeholder / data-placeholder on ANY
    // element (the Plugins search box included). Whole value must match a
    // dictionary entry or a template.
    function translatePlaceholder(el) {
      try {
        if (!el || el.nodeType !== 1) return
        if (typeof el.matches !== 'function' || !el.matches(PLACEHOLDER_HOST)) return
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
        try {
          const walker = document.createTreeWalker(root, SHOW_TEXT)
          for (let node = walker.nextNode(); node; node = walker.nextNode()) {
            try { translateTextNode(node) } catch (e) { /* skip bad node */ }
          }
        } catch (e) { /* skip bad subtree */ }
        try {
          if (root.matches(PLACEHOLDER_HOST)) translatePlaceholder(root)
        } catch (e) { /* skip bad host */ }
        try {
          for (const el of root.querySelectorAll(PLACEHOLDER_HOST)) {
            try { translatePlaceholder(el) } catch (e) { /* skip bad host */ }
          }
        } catch (e) { /* skip bad hosts pass */ }
      } catch (e) { /* never abort the caller */ }
    }

    // A node added to the DOM. Transcript, session rows, code and editable
    // subtrees stay untouched; placeholder hosts are handled before that check
    // because an input's value must stay verbatim while its placeholder changes.
    function handleAddedNode(node) {
      try {
        if (!node) return
        if (node.nodeType === 3) {
          translateTextNode(node)
          return
        }
        if (node.nodeType !== 1) return
        if (typeof node.matches === 'function' && node.matches(PLACEHOLDER_HOST)) translatePlaceholder(node)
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
                if (!parent || !contextFor(parent)) continue
                const core = node.data.trim()
                if (!core) continue
                if (core === '.') {
                  const link = meaningfulPrev(node)
                  if (!link || link.nodeType !== 1) continue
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
