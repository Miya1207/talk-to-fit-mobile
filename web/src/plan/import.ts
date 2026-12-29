import { addPacks, offlineState } from './offline'
import { APPLE, h } from './ui'

/** Where the packs can be fetched inside China. */
export const PACK_LINKS = [
  { id: 'quark', label: '夸克网盘', url: 'https://pan.quark.cn/s/4cb369eda281?pwd=kiNQ', code: 'kiNQ' },
  { id: 'baidu', label: '百度网盘', url: 'https://pan.baidu.com/s/1pPpV366vcjJSbjbScGh1zQ?pwd=arr7', code: 'arr7' },
]

const IPHONE = () =>
  h(
    'details',
    {},
    h('summary', {}, '苹果手机怎么下'),
    h(
      'ol',
      {},
      h('li', {}, '点上面的网盘，在网盘 App 里下载 zip 文件。'),
      h('li', {}, '下载好后，在 App 里点“用其他应用打开”或“分享”，选“存储到‘文件’”。'),
      h('li', {}, '回到这个网页，点“导入模型包”→“选取文件”，找到那个 zip。'),
    ),
    h('p', { className: 'quiet' }, '已经把网页添加到主屏幕的，请从主屏幕图标打开再导入。Safari 和图标里的数据是分开的。'),
  )
const ANDROID = () =>
  h(
    'details',
    {},
    h('summary', {}, '安卓手机怎么下'),
    h(
      'ol',
      {},
      h('li', {}, '点上面的网盘，在网盘 App 里下载 zip 文件。'),
      h('li', {}, '回到这个网页（用 Chrome 或手机自带的浏览器打开，不要在微信里打开）。'),
      h('li', {}, '点“导入模型包”，在文件列表里找那个 zip。看不到时，点左上角菜单选手机存储，再找网盘的下载文件夹。'),
    ),
    h('p', { className: 'quiet' }, '找不到文件时，先在网盘 App 里点“用其他应用打开”或“保存到手机”，存到“下载”文件夹。'),
  )

/** What is on this phone, and a button to take in packs that were fetched elsewhere. */
export function importBox() {
  const status = h('p', { className: 'quiet' })
  const file = h('input', { type: 'file', multiple: true, hidden: true, ariaLabel: '选择模型包' })
  const button = h('button', { data: { import: '' }, onclick: () => file.click() }, '导入模型包')
  const box = h(
    'div',
    { className: 'steps import' },
    h('h3', {}, '下载太慢？从网盘下（可选）'),
    h('p', { className: 'quiet' }, '网页本身就能看 3D 动作，不慢的话跳过这里。如果加载很慢，可以从国内网盘下载模型包，再导入网页。男、女模型各一个文件（80 多 MB），用哪个下哪个。'),
    h('h4', {}, '第 1 步：下载模型包'),
    h('div', { className: 'tools' }, ...PACK_LINKS.map((l) => h('a', { className: 'button', href: l.url, target: '_blank', rel: 'noopener', data: { pan: l.id } }, l.label, h('small', {}, `提取码 ${l.code}`)))),
    ...(APPLE ? [IPHONE(), ANDROID()] : [ANDROID(), IPHONE()]).map((box, i) => ((box.open = i === 0), box)),
    h('h4', {}, '第 2 步：导入网页'),
    h('p', { className: 'quiet' }, '点下面的按钮，选中刚下载的 zip 文件，不用解压。只要导入一次：以后网页会自动识别并使用手机里的模型，不再下载，断网也能看。导入后可以删掉 zip。'),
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
