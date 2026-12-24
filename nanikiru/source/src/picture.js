/** 그림을 띄우고 바로 복사한다. 복사 · 공유(깃헙판, 폰에서만) · 저장 버튼이 있다.
 *  make: 캔버스를 만드는 함수, downloads: claude.ai에서 저장할 때 쓰는 기능 (없으면 null) */
const el = (tag, props, ...kids) => { const e = Object.assign(document.createElement(tag), props); e.append(...kids.filter(Boolean)); return e }
const PNG = 'image/png'

module.exports = async function picture({ make, filename, alt, title, downloads }) {
  const canvas = Promise.resolve().then(make)
  const blob = canvas.then(cv => new Promise((ok, no) => cv.toBlob(b => (b ? ok(b) : no(new Error('blob'))), PNG)))
  blob.catch(() => {})
  // 사파리는 누른 순간에 바로 불러야 복사를 허락하므로, 그림이 다 되기를 기다리지 않고 약속(promise)을 넘긴다
  const copy = async () => {
    try { await navigator.clipboard.write([new ClipboardItem({ [PNG]: blob })]); return true } catch { return false }
  }
  const copied = copy()
  const url = (await canvas).toDataURL(PNG), data = await blob
  const note = el('p', { className: 'note copied' }); note.setAttribute('role', 'status')
  const tell = ok => { note.textContent = ok ? '복사했어요! 채팅방에 붙여넣으세요.' : '이 기기에서는 복사가 안 돼요. 저장하거나 그림을 길게 눌러 주세요.'; note.classList.toggle('no', !ok) }
  const button = (text, onclick, className) => el('button', { type: 'button', onclick, className: className || '' }, text)

  const file = new File([data], filename, { type: PNG })
  const phone = matchMedia('(pointer: coarse)').matches, ours = document.querySelector('link[rel=canonical]')
  let canShare = false
  try { canShare = !!(phone && ours && navigator.canShare?.({ files: [file] })) } catch {}
  const share = async () => {
    try { await navigator.share({ files: [file], title }) } catch (e) { if (e.name !== 'AbortError') note.textContent = '공유하지 못했어요. 복사하거나 저장해 주세요.' }
  }
  const save = async () => {
    try {
      const d = downloads?.()
      if (d) return void await d.save({ filename, data })
      const a = el('a', { href: URL.createObjectURL(data), download: filename })
      document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 60000)
    } catch { note.textContent = '저장하지 못했어요. 그림을 길게 누르거나 오른쪽 클릭해 저장해 주세요.' }
  }
  const back = document.activeElement
  const close = () => { dlg.remove(); removeEventListener('keydown', esc); back?.focus?.({ preventScroll: true }) }, esc = e => { if (e.key === 'Escape') close() }
  const first = button('복사', async () => tell(await copy()), canShare ? '' : 'gold')
  const dlg = el('div', { className: 'dlg' }, el('div', { className: 'row' }, canShare && button('공유', share, 'gold'), first, button('저장', save), button('닫기', close)), note, el('img', { src: url, alt }))
  dlg.setAttribute('role', 'dialog'); dlg.setAttribute('aria-modal', 'true'); dlg.setAttribute('aria-label', alt)
  // 그림과 버튼 말고 바깥을 누르면 닫는다
  dlg.onclick = e => { if (!e.target.closest('img, button')) close() }
  addEventListener('keydown', esc)
  document.body.append(dlg)
  dlg.querySelector('button').focus({ preventScroll: true })
  tell(await copied)
}
