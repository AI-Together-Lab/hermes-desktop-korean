const TRIGGER = '[data-hermes-context-menu-trigger][data-state="open"]'
const BOT_ROW = '[data-roster-key]'
const MENU = '[data-slot="context-menu-content"][role="menu"][data-state="open"]'
const LABEL_ITEM = '[role="menuitem"], [role="menuitemcheckbox"], [role="menuitemradio"]'
const DESTRUCTIVE = '[data-variant="destructive"]'
const CANDIDATES = `${TRIGGER}, ${MENU}`

// Exact English label -> Korean. Nothing else identifies the menu: an app
// update may add, drop, or reorder items and the known labels still translate.
// Labels outside this table (the destructive entry, unknown commands) are
// never touched.
const LABELS = new Map([
  ['Open bot chat', '봇 채팅 열기'],
  ['Open bot chat in new tab', '새 탭에서 봇 채팅 열기'],
  ['Open Screen', '화면 열기'],
  ['Open Screen when the bot uses it', '봇이 화면을 사용하면 자동으로 열기'],
  ['Pin to top', '맨 위에 고정'],
  ['Unpin', '맨 위에 고정 해제'],
  ['Hide', '숨기기'],
  ['Unhide', '숨김 해제'],
  ['Edit…', '편집…'],
  ['Manage groups…', '그룹 관리…'],
  ['Duplicate', '복제'],
  ['New chat with this bot', '이 봇과 새 채팅 시작'],
  ['Open recent session', '최근 세션 열기'],
  ['Move to section', '섹션으로 이동']
])

// `Groups: Work, Play…` is the only label with variable content: the bot's
// group names stay verbatim, only the `Groups:` prefix is localized.
const GROUPS = /^Groups: (.+?)(…)?$/u

// Roster chrome. The app ships en/ja/zh/zh-hant only, so Korean users still
// see these pieces of English chrome.
const NEW_BOT_LABEL = 'New bot or group chat'
const NEW_BOT_KOREAN = '새 봇 또는 그룹 채팅'
const NEW_BOT_SELECTOR = `[aria-label="${NEW_BOT_LABEL}"], [aria-label="${NEW_BOT_KOREAN}"]`
// The header renders "Bots" and CSS uppercases it; accept the literal too.
const HEADER_ENGLISH = new Set(['Bots', 'BOTS'])
const HEADER_KOREAN = '봇'
// Row tooltips read `Name · @handle · gateway · status`. Only these exact
// segments are localized; the bot name, handle, separators and every other
// status string stay verbatim.
const ROW_SEGMENTS = new Map([
  ['This device', '이 기기'],
  ['Ready', '준비됨'],
  ['Unavailable', '사용 불가']
])
const SEGMENT_SEPARATOR = ' · '

function koreanFor(text) {
  const exact = LABELS.get(text)
  if (exact) return exact
  const groups = GROUPS.exec(text)
  return groups ? `그룹: ${groups[1]}${groups[2] ?? ''}` : null
}

function koreanRowLabel(text) {
  if (!text.includes(SEGMENT_SEPARATOR)) return null
  const parts = text.split(SEGMENT_SEPARATOR)
  let changed = false
  const next = parts.map((part, index) => {
    // parts[0] is the bot's name and parts[1] its @handle: never translated,
    // even when a bot happens to be called "Ready".
    if (index < 2 || part.startsWith('@')) return part
    const korean = ROW_SEGMENTS.get(part)
    if (!korean) return part
    changed = true
    return korean
  })
  return changed ? next.join(SEGMENT_SEPARATOR) : null
}

function labelNode(item) {
  // The check indicator, chevron and icons are element siblings, not part of
  // the label; a plain label is exactly one non-blank text node.
  let found = null
  const walker = item.ownerDocument.createTreeWalker(item, 4 /* NodeFilter.SHOW_TEXT */)
  for (let node = walker.nextNode(); node; node = walker.nextNode()) {
    if (!node.data.trim()) continue
    if (found) return null
    found = node
  }
  return found
}

export default {
  id: 'ko-bot-context-menu',
  name: '봇 우클릭 메뉴 (한국어)',
  description: '한국어에서 봇 행 우클릭 메뉴와 봇 목록 머리글·새 봇 버튼·상태 문구를 번역합니다.',
  defaultEnabled: true,
  register(ctx) {
    const { body, documentElement } = document
    const flags = new URLSearchParams(window.location.search)
    // Mirror the app's main-window flags; never traverse other documents.
    if (!body || window.top !== window || ['secondary', 'hud', 'browser'].includes(flags.get('win')) ||
        flags.get('peer') === '1' || flags.get('watch') === '1') return

    const isKorean = () => /^ko(?:-|$)/i.test(documentElement.lang)
    const owned = new Map()
    let menu = null
    let trigger = null
    let watching = false

    // Roster chrome ownership, kept apart from the menu map: text nodes and
    // aria/title attributes need different restore rules.
    let chromeText = new Map()
    let chromeAttrs = new Map()
    let rosterRoot = null

    // Restore every edit this plugin still owns, except the ones `next` keeps
    // verbatim. A node the app has since rewritten is dropped, not clobbered.
    function restore(next) {
      for (const [node, edit] of owned) {
        const kept = next?.get(node)
        if (kept?.item === edit.item && kept.english === edit.english && node.data === edit.korean) continue
        if (node.data === edit.korean) node.data = edit.english
        owned.delete(node)
      }
    }

    function translate() {
      const next = new Map()
      for (const item of menu.querySelectorAll(LABEL_ITEM)) {
        // Only the open menu's own entries; submenu contents live elsewhere.
        if (item.closest('[role="menu"]') !== menu) continue
        // Destructive actions keep their exact wording and styling.
        if (item.closest(DESTRUCTIVE)) continue
        const node = labelNode(item)
        if (!node) continue
        const held = owned.get(node)
        if (held?.item === item) {
          if (node.data === held.korean) {
            next.set(node, held)
            continue
          }
          owned.delete(node)
        }
        const korean = koreanFor(node.data)
        if (korean && korean !== node.data) next.set(node, { item, english: node.data, korean })
      }
      restore(next)
      for (const [node, edit] of next) {
        if (node.data !== edit.english) continue
        owned.set(node, edit)
        node.data = edit.korean
      }
      // Suppress synchronous writes from this pass, including restorations.
      menuChanges.takeRecords()
    }

    function updateMenu() {
      if (isKorean() && trigger && menu && body.contains(trigger) && body.contains(menu) &&
          trigger.matches(BOT_ROW) && menu.matches(MENU)) translate()
      else {
        restore()
        menuChanges.takeRecords()
      }
    }

    const menuChanges = new MutationObserver(updateMenu)

    // Restore every chrome edit `nextText`/`nextAttrs` no longer carries, but
    // only while the value still holds our Korean. App rewrites are dropped.
    function restoreChrome(nextText, nextAttrs) {
      for (const [node, edit] of chromeText) {
        const kept = nextText.get(node)
        if (kept && kept.english === edit.english && node.data === edit.korean) continue
        if (node.data === edit.korean) node.data = edit.english
      }
      chromeText = nextText
      for (const [el, edits] of chromeAttrs) {
        const kept = nextAttrs.get(el)
        for (const attr of Object.keys(edits)) {
          const edit = edits[attr]
          const keptEdit = kept?.[attr]
          if (keptEdit && keptEdit.english === edit.english && el.getAttribute(attr) === edit.korean) continue
          if (el.getAttribute(attr) === edit.korean) el.setAttribute(attr, edit.english)
        }
      }
      chromeAttrs = nextAttrs
    }

    function clearChrome() {
      restoreChrome(new Map(), new Map())
    }

    // Reuse an ownership entry while the attribute still holds our Korean,
    // otherwise translate the current English value. Anything else (nil,
    // unknown, already rewritten) yields no edit.
    function editFor(el, attr, koreanOf) {
      const current = el.getAttribute(attr)
      if (current == null) return null
      const prev = chromeAttrs.get(el)?.[attr]
      if (prev && current === prev.korean) return prev
      const korean = koreanOf(current)
      return korean && korean !== current ? { english: current, korean } : null
    }

    function putAttr(next, el, attr, edit) {
      if (!edit) return
      const entry = next.get(el) ?? {}
      entry[attr] = edit
      next.set(el, entry)
    }

    function findNewBotButton() {
      const buttons = body.querySelectorAll(NEW_BOT_SELECTOR)
      return buttons.length === 1 ? buttons[0] : null
    }

    // The header is the nearest pure-label text node above the new-bot button
    // whose data is exactly the English (CSS-uppercased) section title.
    // Scoping the walk to the button's ancestors keeps chat transcripts and
    // bot rows (whose names may be "Bots") out of reach.
    function findHeaderText(button) {
      let scope = button.parentElement
      for (let depth = 0; depth < 8 && scope && scope !== body; depth++, scope = scope.parentElement) {
        const found = []
        const walker = document.createTreeWalker(scope, 4 /* NodeFilter.SHOW_TEXT */)
        for (let node = walker.nextNode(); node; node = walker.nextNode()) {
          if (!HEADER_ENGLISH.has(node.data)) continue
          if (button.contains(node)) continue
          const parent = node.parentElement
          if (!parent || parent.closest(`${BOT_ROW}, [role="menu"]`)) continue
          if (parent.textContent.trim() !== node.data.trim()) continue
          found.push(node)
          if (found.length > 1) break
        }
        if (found.length === 1) return found[0]
        if (found.length > 1) return null
      }
      return null
    }

    // Nearest ancestor that also holds roster rows: the pane itself, so row
    // mounts and status-label rewrites are observed without touching chat.
    function findRosterRoot(button) {
      let scope = button.parentElement
      for (let depth = 0; depth < 10 && scope && scope !== body; depth++, scope = scope.parentElement) {
        if (scope.querySelector(BOT_ROW)) return scope
      }
      return null
    }

    function syncChrome() {
      if (!isKorean() || !body) {
        clearChrome()
        return
      }
      const button = findNewBotButton()
      const root = button ? findRosterRoot(button) : null
      if (root !== rosterRoot) {
        rosterChanges.disconnect()
        rosterRoot = root
        if (root) rosterChanges.observe(root, {
          childList: true, subtree: true, attributes: true,
          attributeFilter: ['aria-label', 'title', 'data-roster-key']
        })
      }

      const nextText = new Map()
      const nextAttrs = new Map()

      if (button) {
        putAttr(nextAttrs, button, 'aria-label',
          editFor(button, 'aria-label', text => (text === NEW_BOT_LABEL ? NEW_BOT_KOREAN : null)))
        if (button.hasAttribute('title')) {
          putAttr(nextAttrs, button, 'title',
            editFor(button, 'title', text => (text === NEW_BOT_LABEL ? NEW_BOT_KOREAN : null)))
        }

        let header = null
        for (const [node, edit] of chromeText) {
          if (node.isConnected && node.data === edit.korean) header = node
        }
        if (!header) header = findHeaderText(button)
        if (header) {
          const prev = chromeText.get(header)
          if (prev && header.data === prev.korean) nextText.set(header, prev)
          else if (HEADER_ENGLISH.has(header.data)) nextText.set(header, { english: header.data, korean: HEADER_KOREAN })
        }
      }

      for (const row of body.querySelectorAll(BOT_ROW)) {
        if (row.closest('[data-slot="context-menu-content"], [role="menu"]')) continue
        putAttr(nextAttrs, row, 'aria-label', editFor(row, 'aria-label', koreanRowLabel))
        if (row.hasAttribute('title')) putAttr(nextAttrs, row, 'title', editFor(row, 'title', koreanRowLabel))
      }

      restoreChrome(nextText, nextAttrs)
      for (const [node, edit] of nextText) if (node.data === edit.english) node.data = edit.korean
      for (const [el, edits] of nextAttrs) {
        for (const attr of Object.keys(edits)) {
          const edit = edits[attr]
          if (el.getAttribute(attr) === edit.english) el.setAttribute(attr, edit.korean)
        }
      }
      // Our own writes are not re-entered, including restorations.
      rosterChanges.takeRecords()
    }

    const rosterChanges = new MutationObserver(syncChrome)

    function discover() {
      const triggers = body.querySelectorAll(TRIGGER)
      const menus = body.querySelectorAll(MENU)
      const nextTrigger = triggers.length === 1 && triggers[0].matches(BOT_ROW) ? triggers[0] : null
      const nextMenu = nextTrigger && menus.length === 1 ? menus[0] : null
      trigger = nextTrigger
      if (menu !== nextMenu) {
        menuChanges.disconnect()
        restore()
        menu = nextMenu
        if (menu) menuChanges.observe(menu, {
          childList: true, characterData: true, subtree: true, attributes: true,
          attributeFilter: ['role', 'data-slot', 'data-variant', 'data-state', 'aria-haspopup']
        })
      }
      updateMenu()
    }

    // No document-wide characterData observer or scan on ordinary chat updates.
    const mounts = new MutationObserver(records => {
      if (!isKorean()) return
      const rosterTouched = records.some(record => {
        if (record.type === 'attributes') return record.target.hasAttribute?.('data-roster-key')
        return [...record.addedNodes, ...record.removedNodes].some(node =>
          node.nodeType === 1 && (node.matches(BOT_ROW) || node.querySelector(BOT_ROW) ||
            node.matches(NEW_BOT_SELECTOR) || node.querySelector(NEW_BOT_SELECTOR)))
      })
      if ((menu && !body.contains(menu)) || (trigger && !body.contains(trigger)) || rosterTouched ||
          (rosterRoot && !body.contains(rosterRoot)) || records.some(record => {
        if (record.type === 'attributes') {
          return record.target === menu || record.target === trigger || record.target.matches(CANDIDATES) ||
            (record.attributeName === 'data-state' && (record.target.hasAttribute('data-hermes-context-menu-trigger') ||
              record.target.matches('[data-slot="context-menu-content"]')))
        }
        // Removal of a second open trigger/menu can clear an ambiguous match.
        return [...record.addedNodes, ...record.removedNodes].some(node =>
          node.nodeType === 1 && (node.matches(CANDIDATES) || node.querySelector(CANDIDATES)))
      })) {
        discover()
        syncChrome()
      }
    })

    function stop() {
      mounts.disconnect()
      menuChanges.disconnect()
      rosterChanges.disconnect()
      rosterRoot = null
      restore()
      clearChrome()
      menu = trigger = null
      watching = false
    }

    function syncLocale() {
      if (!isKorean()) stop()
      else if (!watching) {
        watching = true
        mounts.observe(body, { childList: true, subtree: true, attributes: true,
          attributeFilter: ['data-state', 'data-roster-key', 'data-hermes-context-menu-trigger'] })
        discover()
        syncChrome()
      }
    }

    const locale = new MutationObserver(syncLocale)
    ctx.onDispose(() => { locale.disconnect(); stop() })
    locale.observe(documentElement, { attributes: true, attributeFilter: ['lang'] })
    syncLocale()
  }
}
