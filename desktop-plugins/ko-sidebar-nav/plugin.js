// Korean labels for three left-sidebar navigation rows: Connections,
// Hermes Market and Notifications. Those labels come from plugin-side bundles
// that ship no Korean, so they render in English under 한국어. The plugin
// rewrites the rendered text node (or the row's aria-label / title when that
// is the label) and restores the originals on dispose.
//
// Modelled on ko-connections: window-flag guard, ko-only, text nodes + two
// attributes only (never innerHTML), ownership maps so restores are
// byte-exact, and scoped MutationObservers instead of polling. The scope is
// the left sidebar nav rows alone: the page body, chat transcript, dialogs and
// session titles (a chat literally named "Connections") are out of bounds.

export const NAV_LABELS = Object.freeze({
  Connections: '연결',
  'Hermes Market': 'Hermes 마켓',
  Notifications: '알림'
})

const LABELS = new Map(Object.entries(NAV_LABELS))
const ATTRS = ['aria-label', 'title']
// Safety-net sweep period: re-applies translations the app reverted without a
// mutation the scoped observers could see. The observers stay primary.
export const SWEEP_INTERVAL_MS = 1500

// The real navigation rail in the live app: <nav aria-label="Hermes"
// class="portal-rail portal-global-nav" data-slot="global-nav">. A separate
// element also carries data-slot="sidebar" (the sessions sidebar) and holds
// none of these labels, so the global nav wins whenever it exists.
const GLOBAL_NAV = '[data-slot="global-nav"], .portal-global-nav, nav[aria-label="Hermes"]'
// Explicit sidebar roots the app marks on its shell (fallback only).
const SIDEBAR_STRONG = '[data-slot="sidebar"], [data-sidebar="sidebar"], [data-tour="sessions-sidebar"]'
// Unmarked shells: only a nav/aside that actually carries a sidebar nav row
// and sits outside the page body is accepted.
const SIDEBAR_FALLBACK = 'nav, [role="navigation"], aside'
// The label span of an app nav row, e.g. data-tour="sidebar-nav-connections".
const NAV_MARK = '[data-tour^="sidebar-nav-"]'
// The global nav row label span: button.portal-nav-row > span.portal-nav-row-label.
const PORTAL_ROW_LABEL = 'span.portal-nav-row-label'
const PORTAL_ROW = '.portal-nav-row, .portal-nav-row-label'
// Interactive rows. A nav row is one of these inside the sidebar / global nav.
const NAV_ITEM = 'a, button, [role="link"], [role="button"], [role="tab"], [role="menuitem"], [data-slot="sidebar-menu-button"], [data-sidebar="menu-button"], button.portal-nav-row, .portal-nav-row, span.portal-nav-row-label'
// Session rows inside the sidebar are user data: a chat named "Connections"
// keeps its name. Covers the session list slot, session ids, and session links.
const SESSION_ROW = '[data-slot="sidebar-sessions"], [data-slot="session-list"], [data-slot="session-item"], [data-session-id], a[href^="/s/"], a[href*="/session"]'
const TRANSCRIPT = '[data-slot="thread"], [role="log"], [data-message-id], .aui-thread, .aui-message'
const DIALOG = 'dialog, [role="dialog"]'
const PAGE_BODY = 'main, [role="main"], dialog, [role="dialog"], [data-slot="thread"], [role="log"], [data-message-id], .aui-thread, .aui-message'
const UNTOUCHED = `script, style, textarea, [contenteditable="true"], ${DIALOG}`

// Keep the node's surrounding whitespace exactly as the app laid it out.
function koreanFor(data) {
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

function inDialog(el) {
  return !!el && !!el.closest(DIALOG)
}

// A marked nav label span is authoritative wherever the app renders it,
// unless it sits in user data, a transcript, a dialog, or the page body.
function allowedMark(mark) {
  if (!mark || mark.closest(SESSION_ROW) || inTranscript(mark) || inDialog(mark)) return false
  if (mark.closest(UNTOUCHED) || mark.closest(PAGE_BODY)) return false
  return true
}

export default {
  id: 'ko-sidebar-nav',
  name: '사이드바 메뉴 (한국어)',
  description: '한국어에서 왼쪽 사이드바의 Connections, Hermes Market, Notifications 메뉴 라벨과 해당 행의 접근성 라벨을 번역합니다.',
  defaultEnabled: true,
  register(ctx) {
    const { body, documentElement } = document
    const flags = new URLSearchParams(window.location.search)
    // Mirror the app's main-window flags; never traverse other documents.
    if (!body || window.top !== window ||
        ['secondary', 'hud', 'browser', 'peer', 'watch'].includes(flags.get('win')) ||
        flags.get('peer') === '1' || flags.get('watch') === '1') return

    const isKorean = () => /^ko(?:-|$)/i.test(documentElement.lang)

    let sidebar = null
    let owned = new Map()      // text node -> { english, korean }
    let attrs = new Map()      // element -> Map(attr -> { english, korean })
    let active = false

    function inSessionRow(el) {
      return !!el && !!el.closest(SESSION_ROW)
    }

    function sidebarContains(el) {
      return !!sidebar && !!el && (el === sidebar || sidebar.contains(el))
    }

    // The interactive row that owns `el`. A global-nav label span
    // (span.portal-nav-row-label) resolves to its button.portal-nav-row
    // ancestor so the row's aria-label / title are translated with its text.
    function rowFor(el) {
      const item = el.closest(NAV_ITEM)
      if (!item) return null
      if (item.matches(PORTAL_ROW_LABEL)) {
        return item.closest('button, a, [role="button"], [role="link"], [role="tab"], [role="menuitem"], .portal-nav-row') || item
      }
      return item
    }

    // The sidebar nav row (interactive element, or the marked label itself
    // when no interactive wrapper exists) that owns `el`, or null when `el` is
    // not part of a sidebar navigation row. Session rows never qualify, even
    // when they sit inside the sidebar.
    function navRowFor(el) {
      if (!el || inTranscript(el) || inDialog(el) || !sidebarContains(el)) return null
      const marked = el.closest(NAV_MARK)
      const item = rowFor(el)
      const row = item || marked
      if (!row || !sidebarContains(row) || inSessionRow(row)) return null
      // A portal rail row is the global nav's, never the sessions sidebar's:
      // a .portal-nav-row / .portal-nav-row-label inside the old sidebar shell
      // (with no global nav around it) is left alone even in fallback mode.
      if (!marked && item && item.matches(PORTAL_ROW) && row.closest(SIDEBAR_STRONG) &&
          !row.closest(GLOBAL_NAV)) return null
      // Unmarked shells: only an interactive row (button / anchor) counts.
      if (marked) return row
      return item || null
    }

    // Does this element hold a sidebar nav row whose label is one of ours?
    // Error-safe: one unreadable node never hides the rest of the subtree.
    function carries(el) {
      for (const mark of el.querySelectorAll(NAV_MARK)) {
        try {
          if (inSessionRow(mark)) continue
          if (LABELS.has(mark.textContent.trim())) return true
          for (const attr of ATTRS) if (LABELS.has(mark.getAttribute(attr) ?? '')) return true
        } catch (e) { /* skip bad node */ }
      }
      try {
        const walker = document.createTreeWalker(el, 4 /* NodeFilter.SHOW_TEXT */)
        for (let node = walker.nextNode(); node; node = walker.nextNode()) {
          try {
            const core = node.data.trim()
            if (!core || !LABELS.has(core)) continue
            const parent = node.parentElement
            const item = parent ? parent.closest(NAV_ITEM) : null
            if (item && el.contains(item) && !inSessionRow(item)) return true
          } catch (e) { /* skip bad node */ }
        }
      } catch (e) { /* skip bad subtree */ }
      for (const row of el.querySelectorAll(NAV_ITEM)) {
        try {
          if (inSessionRow(row)) continue
          for (const attr of ATTRS) if (LABELS.has(row.getAttribute(attr) ?? '')) return true
        } catch (e) { /* skip bad node */ }
      }
      return false
    }

    function findGlobalNav() {
      let first = null
      for (const el of body.querySelectorAll(GLOBAL_NAV)) {
        if (inTranscript(el) || inDialog(el)) continue
        if (!first) first = el
        if (carries(el)) return el
      }
      return first
    }

    function findSidebar() {
      // Primary root: the global navigation rail. A separate, different
      // element carries data-slot="sidebar" (the sessions sidebar) and holds
      // none of these labels, so prefer the real nav whenever it exists and
      // fall back to the older sidebar roots only when it does not.
      const globalNav = findGlobalNav()
      if (globalNav) return globalNav
      let firstStrong = null
      for (const el of body.querySelectorAll(SIDEBAR_STRONG)) {
        if (inTranscript(el) || inDialog(el)) continue
        if (!firstStrong) firstStrong = el
        // The app can keep an empty/hidden shell first; prefer the root that
        // actually holds a usable nav label span.
        for (const mark of el.querySelectorAll(NAV_MARK)) {
          if (allowedMark(mark)) return el
        }
      }
      if (firstStrong) return firstStrong
      for (const mark of body.querySelectorAll(NAV_MARK)) {
        if (!allowedMark(mark)) continue
        const root = mark.closest(SIDEBAR_FALLBACK) || mark.closest(SIDEBAR_STRONG) || mark
        if (!inTranscript(root) && !inDialog(root)) return root
      }
      // Unmarked shell: a nav/aside outside the page body that carries a row.
      for (const el of body.querySelectorAll(SIDEBAR_FALLBACK)) {
        if (inTranscript(el) || inDialog(el)) continue
        if (el.closest('main, [role="main"]') || el.matches('main, [role="main"]')) continue
        if (el.querySelectorAll('*').length > 4000) continue
        if (carries(el)) return el
      }
      return null
    }

    // Restore every edit this plugin still owns, except the ones `next` keeps.
    // A node/attribute the app has since rewritten is dropped, not clobbered;
    // anything the new pass still owns is never reverted.
    function restore(nextNodes, nextAttrs) {
      for (const [node, edit] of owned) {
        try {
          if (nextNodes?.has(node)) continue
          if (node.data === edit.korean) node.data = edit.english
        } catch (e) { /* skip bad node */ }
      }
      owned = nextNodes ?? new Map()

      for (const [el, map] of attrs) {
        try {
          const keptMap = nextAttrs?.get(el)
          for (const [attr, edit] of map) {
            try {
              if (keptMap?.has(attr)) continue
              if (el.getAttribute(attr) === edit.korean) el.setAttribute(attr, edit.english)
            } catch (e) { /* skip bad attribute */ }
          }
        } catch (e) { /* skip bad element */ }
      }
      attrs = nextAttrs ?? new Map()
    }

    // Track a label text node. If the app reverted a node we still own back to
    // its exact English text, keep the original ownership record (so the
    // original English is never lost) and let the apply loop re-apply Korean.
    function visitText(node, next) {
      const held = owned.get(node)
      if (held) {
        if (node.data === held.korean || node.data === held.english) {
          next.set(node, held)
          return
        }
      }
      const korean = koreanFor(node.data)
      if (korean) next.set(node, { english: node.data, korean })
    }

    function visitAttr(el, attr, nextAttrs) {
      const value = el.getAttribute(attr)
      if (value === null) return
      const held = attrs.get(el)?.get(attr)
      let edit = null
      if (held && (value === held.korean || value === held.english)) edit = held
      else {
        // Attributes match only the exact English string, no trimming.
        const korean = LABELS.get(value)
        if (korean && korean !== value) edit = { english: value, korean }
      }
      if (!edit) return
      let map = nextAttrs.get(el)
      if (!map) nextAttrs.set(el, map = new Map())
      map.set(attr, edit)
    }

    // One translation pass. Never throws: every node and every stage is
    // isolated so one bad node can't abort the rest of the pass.
    function translate() {
      try {
        const next = new Map()
        const nextAttrs = new Map()

        // Before anything else: if the resolved root went away (or the app
        // mounted a fresh nav elsewhere), re-detect it so the pass sees the
        // live rows instead of a detached shell.
        if (!sidebar || !sidebar.isConnected) {
          const side = findSidebar()
          if (side && side !== sidebar) {
            changes.disconnect()
            sidebar = side
            changes.observe(sidebar, { childList: true, subtree: true, characterData: true })
          }
        }

        // Primary path: a span[data-tour^="sidebar-nav-"] is an authoritative
        // nav-label marker wherever it sits. A hidden/duplicate sidebar shell
        // must not hide the real rows from translation.
        for (const mark of body.querySelectorAll(NAV_MARK)) {
          try {
            if (!allowedMark(mark)) continue
            for (const child of mark.childNodes) {
              try {
                if (child.nodeType !== 3) continue
                // Ownership first: a node this plugin already translated stays
                // in `next` whether it still holds Korean or the app reverted
                // it to our exact English, so restore() never flips it back.
                const held = owned.get(child)
                if (held && (child.data === held.korean || child.data === held.english)) {
                  next.set(child, held)
                  continue
                }
                const core = child.data.trim()
                if (!core || !LABELS.has(core)) continue
                visitText(child, next)
              } catch (e) { /* skip bad text node */ }
            }
            const row = mark.closest(NAV_ITEM) || mark
            if (!row.closest(UNTOUCHED) && !row.closest(PAGE_BODY) &&
                !inTranscript(row) && !inSessionRow(row)) {
              for (const attr of ATTRS) {
                try { visitAttr(row, attr, nextAttrs) } catch (e) { /* skip bad row */ }
              }
            }
          } catch (e) { /* skip bad mark */ }
        }

        // Secondary path: unmarked sidebars, or marked rows inside a resolved
        // sidebar root (keeps attribute-only icon rows working).
        const scope = sidebar && sidebar.isConnected ? sidebar : null
        if (scope) {
          try {
            const walker = document.createTreeWalker(scope, 4 /* NodeFilter.SHOW_TEXT */)
            for (let node = walker.nextNode(); node; node = walker.nextNode()) {
              try {
                const el = node.parentElement
                if (!el || el.closest(UNTOUCHED) || inTranscript(el)) continue
                // Ownership first (same reason as the mark path above).
                const held = owned.get(node)
                if (held && (node.data === held.korean || node.data === held.english)) {
                  next.set(node, held)
                  continue
                }
                const core = node.data.trim()
                if (!core || !LABELS.has(core)) continue
                // Only text inside a sidebar navigation row; session titles stay.
                if (!navRowFor(el)) continue
                visitText(node, next)
              } catch (e) { /* skip bad text node */ }
            }
          } catch (e) { /* skip bad subtree */ }

          try {
            const rows = new Set()
            for (const el of scope.querySelectorAll(`${NAV_ITEM}, ${NAV_MARK}`)) {
              try {
                if (el.closest(UNTOUCHED) || inTranscript(el)) continue
                const row = navRowFor(el)
                if (row) rows.add(row)
              } catch (e) { /* skip bad row */ }
            }
            for (const row of rows) {
              for (const attr of ATTRS) {
                try { visitAttr(row, attr, nextAttrs) } catch (e) { /* skip bad row */ }
              }
            }
          } catch (e) { /* skip bad rows pass */ }
        }

        restore(next, nextAttrs)
        for (const [node, edit] of next) {
          try {
            // Re-applies Korean when the app reverted an owned node (or attr)
            // to its exact English text.
            if (node.data === edit.english) node.data = edit.korean
          } catch (e) { /* skip bad node */ }
        }
        for (const [el, map] of nextAttrs) {
          for (const [attr, edit] of map) {
            try {
              if (el.getAttribute(attr) === edit.english) el.setAttribute(attr, edit.korean)
            } catch (e) { /* skip bad attribute */ }
          }
        }
      } catch (e) { /* never abort the caller */ } finally {
        // Our own writes are not re-entered, including restorations.
        try { changes.takeRecords() } catch (e) { /* ignore */ }
        try { marksObs.takeRecords() } catch (e) { /* ignore */ }
      }
    }

    // Scoped observer on each marked nav label span: if the app rewrites the
    // label text or swaps its children, translate again even when the resolved
    // sidebar root is another (hidden/duplicate) shell.
    const marks = new Set()
    const marksObs = new MutationObserver(() => {
      try {
        if (active && isKorean()) sync()
      } catch (e) { /* ignore */ }
    })

    function observeMarks() {
      try {
        for (const mark of body.querySelectorAll(NAV_MARK)) {
          try {
            if (!allowedMark(mark)) continue
            if (marks.has(mark)) continue
            marks.add(mark)
            marksObs.observe(mark, { childList: true, subtree: true, characterData: true })
          } catch (e) { /* skip bad mark */ }
        }
        for (const mark of [...marks]) {
          if (!mark.isConnected) marks.delete(mark)
        }
      } catch (e) { /* ignore */ }
    }

    function sync() {
      try {
        if (!active || !isKorean()) return
        const side = sidebar && sidebar.isConnected ? sidebar : findSidebar()
        if (side !== sidebar) {
          changes.disconnect()
          restore()
          sidebar = side
          if (sidebar) {
            // Narrow scope: the sidebar subtree only, never the document.
            changes.observe(sidebar, { childList: true, subtree: true, characterData: true })
          }
        }
        translate()
        observeMarks()
      } catch (e) { /* one bad pass never breaks the observers */ }
    }

    // Self-healing safety net: one interval, only while active and Korean.
    // Covers React re-renders that write the English labels back without a
    // mutation the scoped observers see. Cleared in stop() / onDispose.
    function sweep() {
      try {
        if (!active || !isKorean()) return
        if (!sidebar || !sidebar.isConnected) {
          changes.disconnect()
          restore()
          sidebar = findSidebar()
          if (sidebar) {
            changes.observe(sidebar, { childList: true, subtree: true, characterData: true })
          }
        }
        if (!sidebar) {
          // No root yet; still translate marked rows that exist anywhere else.
          translate()
          observeMarks()
          return
        }
        translate()
        observeMarks()
      } catch (e) { /* sweep never throws */ }
    }

    const changes = new MutationObserver(() => {
      try { sync() } catch (e) { /* ignore */ }
    })

    // Late mount / sidebar replacement only: body childList, no characterData,
    // so chat streaming stays silent. Subtree mutations inside a mounted
    // sidebar are handled by the scoped observers above.
    const mounts = new MutationObserver(records => {
      try {
        if (!isKorean() || !active) return
        if (sidebar && !sidebar.isConnected) {
          sidebar = null
          sync()
          return
        }
        for (const record of records) {
          for (const node of record.addedNodes) {
            if (node.nodeType !== 1) continue
            if (node.matches?.(PAGE_BODY) || node.closest?.(PAGE_BODY)) continue
            const hasGlobal = node.matches?.(GLOBAL_NAV) || !!node.querySelector?.(GLOBAL_NAV)
            if (hasGlobal) {
              // A global nav mounted or replaced: re-detect the root. A wrong
              // (sidebar) root must yield to the incoming rail.
              if (sidebar && !node.contains(sidebar)) sidebar = null
              sync()
              return
            }
            const hasMark = node.matches?.(NAV_MARK) || !!node.querySelector?.(NAV_MARK)
            const hasStrong = node.matches?.(SIDEBAR_STRONG) || !!node.querySelector?.(SIDEBAR_STRONG)
            const hasFallback = node.matches?.(SIDEBAR_FALLBACK) || !!node.querySelector?.(SIDEBAR_FALLBACK)
            if (hasMark) {
              sync()
              return
            }
            if (hasStrong) {
              if (sidebar && !sidebar.contains(node)) sidebar = null
              sync()
              return
            }
            if (!sidebar && hasFallback) {
              sync()
              return
            }
          }
        }
      } catch (e) { /* ignore */ }
    })

    let timer = null

    function clearSweep() {
      if (timer === null) return
      try { window.clearInterval(timer) } catch (e) { /* ignore */ }
      timer = null
    }

    function stop() {
      clearSweep()
      if (!active) return
      active = false
      mounts.disconnect()
      changes.disconnect()
      marksObs.disconnect()
      marks.clear()
      restore()
      sidebar = null
    }

    function start() {
      if (active) return
      active = true
      mounts.observe(body, { childList: true, subtree: true })
      if (timer === null) {
        timer = window.setInterval(sweep, SWEEP_INTERVAL_MS)
      }
      sync()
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
      locale.disconnect()
      stop()
    })
    locale.observe(documentElement, { attributes: true, attributeFilter: ['lang'] })
    syncLocale()
  }
}
