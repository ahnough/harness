(() => {
  const tabs = Array.from(document.querySelectorAll('.tab'))
  const panels = Array.from(document.querySelectorAll('.tab-panel'))

  function show(name) {
    tabs.forEach((t) => {
      const on = t.dataset.tab === name
      t.classList.toggle('is-active', on)
      t.setAttribute('aria-selected', on ? 'true' : 'false')
    })
    panels.forEach((p) => {
      const on = p.dataset.panel === name
      p.classList.toggle('is-active', on)
      if (on) p.removeAttribute('hidden')
      else p.setAttribute('hidden', '')
    })
  }

  tabs.forEach((t) => t.addEventListener('click', () => show(t.dataset.tab)))

  const copyBtn = document.querySelector('.copy-btn')
  if (copyBtn) {
    copyBtn.addEventListener('click', async () => {
      const text = copyBtn.dataset.copy || ''
      try {
        await navigator.clipboard.writeText(text)
      } catch (e) {
        const ta = document.createElement('textarea')
        ta.value = text
        document.body.appendChild(ta)
        ta.select()
        try { document.execCommand('copy') } catch (_) {}
        ta.remove()
      }
      const prev = copyBtn.textContent
      copyBtn.textContent = 'Copied'
      setTimeout(() => { copyBtn.textContent = prev }, 1600)
    })
  }
})()
