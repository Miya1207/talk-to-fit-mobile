import { addPacks, offlineState } from './offline'
import { h } from './ui'

/** Where the packs can be fetched inside China. Fill these in and the links appear on the site. */
export const PACK_LINKS: { label: string; url: string; code?: string }[] = []

/** What is on this phone, and a button to take in packs that were fetched elsewhere. */
export function importBox() {
  const status = h('p', { className: 'quiet' })
  const file = h('input', { type: 'file', multiple: true, hidden: true, ariaLabel: '选择模型包' })
  const button = h('button', { data: { import: '' }, onclick: () => file.click() }, '导入模型包')
  const box = h(
    'div',
    { className: 'steps import' },
    h('h3', {}, '下载慢？用模型包'),
    h('p', { className: 'quiet' }, '先把模型包存到手机，再点“导入模型包”选中它，不用解压。只要导入一次，网页就会自动用手机里的模型。'),
    ...PACK_LINKS.map((l) => h('p', {}, h('a', { href: l.url, target: '_blank', rel: 'noopener' }, l.label), l.code ? ` ${l.code}` : '')),
    button,
    file,
    status,
  )
  const detect = async () => {
    const state = await offlineState('male', new Set())
    if (!state) {
      button.disabled = true
      return '这个浏览器不能保存模型。苹果手机请用 Safari，安卓手机请用 Chrome 打开。'
    }
    const say = (s: { missing: number; all: number }) => (s.missing ? `${s.all - s.missing}/${s.all}` : '全部都在 ✓')
    return `手机里已有的模型：男 ${say(state.male)}，女 ${say(state.female)}。`
  }
  const look = () => void detect().then((text) => (status.textContent = text)).catch(() => (status.textContent = '暂时无法检查离线数据。'))
  file.onchange = async () => {
    const chosen = [...(file.files ?? [])]
    file.value = ''
    if (!chosen.length) return
    button.disabled = true
    status.className = 'quiet'
    status.textContent = '正在读取模型包…'
    let text = ''
    let good = false
    try {
      const r = await addPacks(chosen, (part) => (status.textContent = `导入中 ${Math.floor(part * 100)}%，请保持这个页面打开。`))
      good = r.added + r.had > 0 && !r.broken
      text = !(r.added + r.had + r.broken)
        ? '这个文件里没有找到模型。请选下载来的模型包（.zip 文件）。'
        : r.broken
          ? `有 ${r.broken} 个模型不完整或版本不同，没有导入。请重新下载模型包再试，其他模型可以正常用。`
          : r.added
            ? `导入好了，新增 ${r.added} 个模型文件。`
            : '这些模型手机里都有了，不用再导入。'
    } catch (error) {
      text = error instanceof DOMException && error.name === 'QuotaExceededError' ? '手机空间不够，只导入了一部分。腾出空间后再导入一次，会接着来。' : '没有读完。请再选一次，已经导入的会保留。'
    }
    button.disabled = false
    status.className = good ? 'hint good' : 'hint'
    status.textContent = `${text}${await detect().catch(() => '')}`
    dispatchEvent(new CustomEvent('models', { detail: box }))
  }
  // Models come and go in other places of the site too.
  const other = (e: Event) => {
    if (!box.isConnected) return removeEventListener('models', other)
    if ((e as CustomEvent).detail === box) return
    status.className = 'quiet'
    look()
  }
  addEventListener('models', other)
  look()
  return box
}
