const DIALOG = '[role="dialog"]'
const DESCRIPTION = '[data-slot="dialog-description"]'
const IN_DIALOG = `${DIALOG} ${DESCRIPTION}`
const FIELD = 'model.switch_context_confirm_tokens'

// Match the complete gateway template. Other guards can be joined with a blank line.
const WARNING = /(^|\n\n)!!! LARGE CONTEXT MODEL SWITCH !!!\n\nThis session holds ~([0-9,]+) tokens of context\.\nSwitching to ([^\n]+) makes the next reply re-read all of it uncached \(providers key prompt caches per model\) — a one-time full-price input cost\.\n\nThreshold: model\.switch_context_confirm_tokens \(currently ([0-9,]+); 0 disables this check\)\.\nConfirm only if you intend to switch now\.(?=\n\n|(?![\s\S]))/

function translate(text) {
  return text.replace(WARNING, (_, prefix, tokens, model, threshold) => prefix + [
    '!!! 대용량 컨텍스트 모델 전환 경고 !!!',
    '',
    `이 세션의 컨텍스트는 약 ${tokens}토큰입니다.`,
    `선택한 모델(${model})로 전환하면, 제공업체가 프롬프트 캐시를 모델별로 관리하므로 다음 응답을 생성할 때 전체 컨텍스트를 캐시 없이 다시 읽습니다. 이때 한 번만 전체 입력에 정상 요금이 청구됩니다.`,
    '',
    `확인 기준: ${FIELD} (현재 ${threshold}; 0으로 설정하면 이 확인 기능이 꺼집니다).`,
    '지금 모델을 전환하려는 경우에만 확인하세요.'
  ].join('\n'))
}

export default {
  id: 'ko-model-switch-warning',
  name: '대용량 컨텍스트 모델 전환 경고 (한국어)',
  defaultEnabled: true,
  register(ctx) {
    const { body, documentElement } = document
    const isKorean = () => /^ko(?:-|$)/i.test(documentElement.lang)
    const descriptions = new Map()
    let watching = false

    function watchDescription(description) {
      if (descriptions.has(description) || !body.contains(description)) return
      let edit
      function restore() {
        if (edit && edit.node.data === edit.korean) edit.node.data = edit.english
        edit = undefined
      }
      function update() {
        if (!isKorean() || !body.contains(description) || !description.matches(IN_DIALOG)) return
        const node = description.firstChild
        if (edit?.node === node && node.data === edit.korean && !node.nextSibling) return
        restore()
        // ConfirmDialog passes the backend message as a single string, not markup.
        if (node?.nodeType !== Node.TEXT_NODE || node.nextSibling) return
        const english = node.data
        if (!english.includes('!!! LARGE CONTEXT MODEL SWITCH !!!')) return
        const korean = translate(english)
        if (english === korean) return
        edit = { node, english, korean }
        node.data = korean
      }
      const observer = new MutationObserver(update)
      descriptions.set(description, () => { observer.disconnect(); restore() })
      observer.observe(description, { childList: true, characterData: true, subtree: true })
      update()
    }

    // Discover only from added subtrees, with no characterData watcher on the chat.
    const mounts = new MutationObserver(records => {
      if (!isKorean()) return
      let removedElement = false
      for (const record of records) {
        for (const node of record.removedNodes) {
          if (node.nodeType === Node.ELEMENT_NODE) removedElement = true
        }
        for (const node of record.addedNodes) {
          if (node.nodeType !== Node.ELEMENT_NODE || !body.contains(node)) continue
          if (node.matches(IN_DIALOG)) watchDescription(node)
          if (node.childElementCount) node.querySelectorAll(IN_DIALOG).forEach(watchDescription)
        }
      }
      if (removedElement) {
        for (const [description, dispose] of descriptions) {
          if (body.contains(description) && description.matches(IN_DIALOG)) continue
          dispose()
          descriptions.delete(description)
        }
      }
    })

    function stop() {
      mounts.disconnect()
      for (const dispose of descriptions.values()) dispose()
      descriptions.clear()
      watching = false
    }
    function syncLocale() {
      if (!isKorean()) stop()
      else if (!watching) {
        watching = true
        mounts.observe(body, { childList: true, subtree: true })
        body.querySelectorAll(IN_DIALOG).forEach(watchDescription)
      }
    }
    const locale = new MutationObserver(syncLocale)
    ctx.onDispose(() => { locale.disconnect(); stop() })
    locale.observe(documentElement, { attributes: true, attributeFilter: ['lang'] })
    syncLocale()
  }
}
