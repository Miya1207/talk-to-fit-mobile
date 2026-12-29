import { isFav } from '../favs'
import { needText, wordsOf } from '../gear'
import { matcher, type Known } from '../plan/own'
import { ask, h, keepAwake } from '../plan/ui'
import { loadFinder, LONGEST, openFilm, showAt, watch, type Film } from './pose'
import { KINDS, kindOf, look as lookAt, second, type Kind, type MoveReport, type MoveTrouble } from './moves'
import { ARMS, isBench, judge, slopes, SURE, toolOf, type Finding, type Frame, type Point, type Report, type Trouble } from './rules'

type Entry = Known & { mistakes: { id: string }[] }
const ALWAYS = 'barbell-bench-press'

/** Exercises that a film can be checked for. */
export const canCheck = (id: string) => isBench(id) || kindOf(id) !== null
export const CHECKED = Object.values(KINDS).reduce((n, k) => n + k.ids.length, 21)

const TROUBLE_MOVE: Record<MoveTrouble, [string, string]> = {
  nobody: ['大部分画面里没找到人', '请离远一点，让全身都在画面里，光线亮一些。旁边不要站人。'],
  unsure: ['身体看不清', '可能被器械或家具挡住，或衣服和背景颜色太接近。请换个位置，让要看的部位都露出来。'],
  angle: ['拍的方向不对，或不是这个动作', '请先看看上面选的动作对不对，再照下面的说明，从指定的方向拍。'],
  still: ['没看到完整的动作', '请拍下至少 3 次完整的动作，拍的时候手机不要动。如果动作幅度很小，也会认不出来。'],
}
const TROUBLE: Record<Trouble, [string, string]> = {
  nobody: ['大部分画面里没找到人', '请离远一点，让头、两只手和脚都在画面里，光线亮一些。旁边不要站人。'],
  unsure: ['手臂看不清', '可能被杠铃片、架子挡住，或衣服和背景颜色太接近。请把手机举高一点，再往旁边挪一步。'],
  side: ['拍得太侧了', '从侧面拍，杠铃片会挡住手臂。请站到脚那头，再往一侧挪一步。'],
  low: ['手机放得太低，或太正对着脚', '请把手机举到眼睛的高度，往下拍，再往一侧挪一步。'],
  behind: ['请从脚那头拍', '现在像是从头那边拍的，或者没认对人。这项检查只会看从脚那头拍的视频。'],
  still: ['没看到完整的一次卧推', '请拍下从手臂伸直、放下、再推到顶的全过程，至少 3 次。'],
}

const times = (reps: number[]) => reps.join('、')
/** A headline, what to do, and the mistake to show in 3D. */
function words(f: Finding, report: Report): [string, string, string?] {
  switch (f.id) {
    case 'deep':
      return ['下放够深', '杠铃或哑铃放到了接近胸口的高度。']
    case 'shallow':
      return ['下放太浅', `第 ${times(f.reps)} 次只放到一半左右。先减一点重量，慢慢放到轻触胸口或手肘略低于凳面，肩膀不疼的前提下做完整。`, 'half']
    case 'maybe':
      return ['可能偏浅，请自己看一眼', '数字正好在边界上，不能下结论。请看下面最低点的截图：杠铃离胸口还有一拳以上，就是偏浅。', 'half']
    case 'fade':
      return ['有几次放得太浅', `第 ${times(f.reps)} 次比其他次浅。多半是累了，可以少做一两次，或下一组减一点重量。`, 'half']
    case 'short':
      return ['有几次没推到顶', `第 ${times(f.reps)} 次手臂没有像其他次那样伸直。推到顶再开始下一次；推不上去就结束这一组。`]
    case 'drop':
      return ['放得太快', '一多半的次数不到半秒就放下来了。放下时控制住，大约 1–2 秒，不要让重量砸向胸口。']
    case 'wide':
      return ['握得很宽', `估计握距是肩宽的 ${f.value!.toFixed(1)} 倍左右。有模型研究算出，握距小于肩宽 1.5 倍时肩关节受力更小。肩膀不舒服的话，可以往里收一点。`]
    case 'lag':
      return ['两只手不同步', `${f.side === 'left' ? '左' : '右'}手慢半拍。先减一点重量，两边同时发力；哑铃可以帮助练弱的一边。`]
    case 'even':
      return ['两只手基本同步', '两边一起放下、一起推起。']
    case 'steady':
      return ['每次都差不多', `${report.reps.length} 次的高低和速度比较稳定。`]
  }
}

const LINES = [...Object.values(ARMS).flatMap(([a, b, c]) => [[a, b], [b, c]]), [11, 12]]
const BODY = [...LINES, [11, 23], [12, 24], [23, 24], [23, 25], [24, 26], [25, 27], [26, 28]]
/** Draws only the points that the model is sure of. */
function drawArms(pen: CanvasRenderingContext2D, points: Point[], scale: number, whole = false) {
  const least = whole ? 0.6 : SURE
  const width = Math.max(3, pen.canvas.width / 110)
  pen.lineWidth = width
  pen.lineCap = 'round'
  pen.strokeStyle = '#03d173'
  pen.fillStyle = '#fff'
  for (const [a, b] of whole ? BODY : LINES) {
    if (Math.min(points[a][2], points[b][2]) < least) continue
    pen.beginPath()
    pen.moveTo(points[a][0] * scale, points[a][1] * scale)
    pen.lineTo(points[b][0] * scale, points[b][1] * scale)
    pen.stroke()
  }
  for (const i of whole ? [11, 12, 13, 14, 15, 16, 23, 24, 25, 26, 27, 28] : [11, 12, 13, 14, 15, 16]) {
    if (points[i][2] < least) continue
    pen.beginPath()
    pen.arc(points[i][0] * scale, points[i][1] * scale, width, 0, 7)
    pen.fill()
  }
}

/** Films of an exercise, looked at on the phone. */
export function openCheck(entries: Entry[], openExercise: (id: string, mistake?: string) => void, start = ALWAYS) {
  const byId = new Map(entries.map((e) => [e.id, e]))
  const groups: [string, Entry[]][] = [...Object.values(KINDS).map((k): [string, Entry[]] => [k.label, k.ids.flatMap((x) => byId.get(x) ?? [])]), ['卧推', entries.filter((e) => isBench(e.id))]]
  let id = canCheck(start) ? start : ALWAYS
  const all = groups.flatMap(([label, list]) => list.map((e) => ({ e, words: `${e.name} ${e.english} ${label} ${wordsOf(e.id)} ${needText(e.id) ? '' : '徒手 自重 bodyweight'}`.toLowerCase() })))
  /** Other names for the same exercise, and small mistakes. */
  const match = matcher(all.map((x) => x.e))
  const kind = (): Kind | null => (isBench(id) ? null : KINDS[kindOf(id)!])
  let film: Film | null = null
  let run = 0
  const dialog = h('dialog', { className: 'tall filming', id: 'check' })
  const file = h('input', { type: 'file', accept: 'video/*', hidden: true, ariaLabel: '选择动作视频' })
  const page = (...children: (Node | string | null | false)[]) => {
    dialog.replaceChildren(...children.filter((c): c is Node | string => c !== null && c !== false), file)
    dialog.scrollTop = 0
  }
  const close = () => h('button', { className: 'plain', onclick: () => dialog.close() }, '关闭')
  const show = (mistake?: string) => {
    dialog.close()
    openExercise(id, mistake)
  }

  /** All exercises that can be checked, by kind, or those that are searched for. */
  function choose() {
    const search = h('input', { type: 'search', placeholder: '搜动作或器械，比如：臀桥、哑铃', ariaLabel: '搜动作', autocomplete: 'off' })
    const list = h('div', { className: 'steps' })
    const button = (e: Entry) => h('button', { ariaPressed: String(e.id === id), data: { pick: e.id }, onclick: () => ((id = e.id), intro()) }, isFav(e.id) ? `★ ${e.name}` : e.name, h('small', {}, needText(e.id) || '徒手'))
    const show = () => {
      const words = search.value.trim().toLowerCase().split(/\s+/).filter(Boolean)
      if (!words.length) {
        const kept = all.filter((x) => isFav(x.e.id)).map((x) => x.e)
        list.replaceChildren(...[...(kept.length ? [['★ 收藏', kept] as [string, Entry[]]] : []), ...groups].flatMap(([label, some]) => [h('h3', {}, label), ...some.map(button)]))
        return
      }
      const like = match(search.value)
      const named = (x: (typeof all)[number]) => words.every((w) => `${x.e.name} ${x.e.english}`.toLowerCase().includes(w))
      const exact = all.filter((x) => words.every((w) => x.words.includes(w))).sort((a, b) => Number(named(b)) - Number(named(a))).map((x) => x.e.id)
      const found = [...new Set([...(like.sure ? like.options.slice(0, 1) : []), ...exact, ...(exact.length ? [] : like.options)])].map((x) => byId.get(x)!)
      list.replaceChildren(...(found.length ? found.map(button) : [h('p', {}, '没有找到，或这个动作还不能检查。换个说法试试。')]))
    }
    search.oninput = show
    page(h('h2', {}, '选要检查的动作'), search, list, h('div', { className: 'stick' }, h('button', { className: 'plain', onclick: () => intro() }, '返回')))
    show()
  }

  function intro(trouble?: Trouble | MoveTrouble | 'broken') {
    const k = kind()
    const said = trouble && trouble !== 'broken' ? (k ? TROUBLE_MOVE[trouble as MoveTrouble] : TROUBLE[trouble as Trouble]) : null
    const picture = (name: string, good: boolean, text: string) => h('figure', { className: good ? 'good' : 'bad' }, h('img', { src: `./check/${name}.webp`, alt: text, width: 480, height: 600 }), h('figcaption', {}, `${good ? '✓' : '✗'} ${text}`))
    page(
      h('h2', {}, '拍视频检查动作', h('small', { className: 'tag' }, '试用')),
      !!trouble && h('div', { className: 'hint', role: 'alert' }, ...(trouble === 'broken' ? [h('b', {}, '这个视频打不开'), h('p', {}, '请换一个视频，或用手机自带的相机重新拍。')] : [h('b', {}, said![0]), h('p', {}, said![1])])),
      h('div', { className: 'field' }, h('span', {}, '哪个动作'), h('button', { id: 'which', onclick: choose }, h('b', {}, byId.get(id)!.name), h('small', {}, '换动作 ›'))),
      h('h3', {}, '怎么拍'),
      k ? h('div', { className: 'shots' }, picture(kindOf(id)!, true, k.view === 'side' ? '从侧面拍' : '从正面拍'), second(id) && picture(`${kindOf(id)!}2`, true, k.other === 'side' ? '再从侧面拍一段' : '再从正面拍一段')) : h('div', { className: 'shots' }, picture('good', true, '脚那头斜着，举高往下拍'), picture('low', false, '太低，手臂被挡住'), picture('side', false, '太侧，杠铃片挡住手臂')),
      k ? h('ol', {}, h('li', {}, k.how), ...(second(id) ? [h('li', {}, k.otherHow!)] : []), h('li', {}, k.move ? `手机离 2–3 米，靠着东西放稳，不用别人帮忙。拍 3–10 次，只看前 ${LONGEST} 秒。` : `手机离 2–3 米，靠着东西放稳，不用别人帮忙。只看前 ${LONGEST} 秒。`), h('li', {}, '穿合身、和背景颜色不同的衣服，旁边不要站人。')) : h(
        'ol',
        {},
        h('li', {}, '请朋友站在你脚那头，往左或右挪一步，离你 2–3 米。'),
        h('li', {}, '手机竖着，举到眼睛的高度往下拍，拍的时候别移动。'),
        h('li', {}, '头、两只手、杠铃和脚都要在画面里，旁边不要站人。'),
        h('li', {}, `拍 3–10 次，从手臂伸直开始。只看前 ${LONGEST} 秒。`),
      ),
      h('p', { className: 'hint' }, k ? '周围留出空间。用平时能轻松做的重量拍，不要为了拍视频冲重量；哪里疼就停下。' : '用平时能轻松做的重量拍，不要为了拍视频冲重量。大重量要有人保护或用安全杆，拍的人别站在杠铃下面。'),
      h('button', { className: 'main', id: 'film', onclick: () => file.click() }, '拍视频，或从相册选'),
      h('p', { className: 'quiet' }, '视频只在手机上看，不会上传，也不会保存。第一次要下载约 13 MB 的识别文件，之后不用再下。'),
      close(),
    )
  }

  async function look(picked: File) {
    const mine = ++run
    const gone = () => mine !== run || !dialog.open
    const status = h('p', { role: 'status' }, '正在准备…')
    const bar = h('div', { className: 'progress' })
    const view = h('canvas', { className: 'film' })
    const set = (text: string, part: number) => {
      status.textContent = text
      bar.style.setProperty('--done', `${Math.round(part * 100)}%`)
    }
    page(h('h2', {}, '正在看你的视频'), status, bar, view, h('p', { className: 'quiet' }, '请保持这个页面打开。绿线是认出的身体，看不清的不画。'), h('button', { onclick: () => (run++, film?.close(), (film = null), intro()) }, '停止'))
    keepAwake(true)
    try {
      film?.close()
      const own = (film = await openFilm(picked))
      if (gone()) return
      set('正在下载识别文件…', 0)
      await loadFinder((part) => !gone() && set(`正在下载识别文件 ${Math.floor(part * 100)}%`, part))
      const frames = await watch(own, (part, picture, points) => {
        if (gone()) return
        set(`看到第 ${Math.round(part * 100)}%`, part)
        view.width = picture.width
        view.height = picture.height
        const pen = view.getContext('2d')!
        pen.drawImage(picture, 0, 0)
        if (points) drawArms(pen, points, 1, kind() !== null)
      }, gone)
      if (gone()) return
      const k = kind()
      if (k) {
        const seen = lookAt(frames, k, id)
        if (seen.trouble) return intro(seen.trouble)
        return await moveResult(seen, k, own, frames)
      }
      const report = judge(frames, toolOf(id), slopes(id))
      if (report.trouble) return intro(report.trouble)
      await result(report, own, frames)
    } catch (error) {
      console.error(error)
      if (gone()) return
      if (error instanceof Error && /^(video|slow)$/.test(error.message)) return intro('broken')
      page(h('h2', {}, '没有看完'), h('p', { className: 'hint', role: 'alert' }, '识别文件没有下载好，或手机内存不够。请检查网络，关掉别的网页，再试一次。'), h('button', { className: 'main', onclick: () => intro() }, '再试一次'), close())
    } finally {
      if (mine === run) keepAwake(false)
    }
  }

  /** The picture at the lowest point of a repetition. */
  async function still(own: Film, seconds: number, points: Point[] | null) {
    const scale = Math.min(1, 640 / Math.max(own.width, own.height))
    const canvas = h('canvas', { className: 'film', width: Math.round(own.width * scale), height: Math.round(own.height * scale) })
    const pen = canvas.getContext('2d')!
    await showAt(own, seconds).catch(() => undefined)
    pen.drawImage(own.video, 0, 0, canvas.width, canvas.height)
    if (points) drawArms(pen, points, 1, kind() !== null)
    return canvas
  }

  const endButtons = () => [
    h('button', { className: 'main', onclick: () => file.click() }, '再拍一个'),
    h('button', { onclick: () => show() }, '看标准的 3D 动作'),
    h('button', { className: 'plain', onclick: () => intro() }, '看怎么拍'),
    close(),
  ]
  const TRIAL = (seen: number) => `${Math.round(seen * 100)}% 的画面看得清。这是试用功能，按固定规则判断，可能看错，不能判断伤病。疼的话请停下来。`

  async function moveResult(r: MoveReport, k: Kind, own: Film, frames: Frame[]) {
    const wrong = r.findings.filter((f) => f.state === 'bad').length
    const order = { bad: 0, maybe: 1, good: 2 }
    const what = k.move ? `看到 ${r.reps.length} 次` : `撑了约 ${Math.round(r.held)} 秒`
    const picture = await still(own, r.key, frames.find((f) => f.t === r.key)?.p ?? null)
    page(
      h('h2', {}, wrong ? `${what}，有 ${wrong} 点要注意` : `${what}，没发现明显问题`),
      ...[...r.findings].sort((a, b) => order[a.state] - order[b.state]).map((f) => {
        const which = f.state === 'bad' && f.reps.length && f.reps.length < r.reps.length ? `第 ${times(f.reps)} 次：` : ''
        const title = f.state === 'maybe' ? `可能${f.title}，请自己看一眼` : f.title
        return h('section', { className: `finding ${f.state === 'good' ? 'good' : 'bad'}`, data: { finding: f.id } }, h('h3', {}, `${f.state === 'good' ? '✓' : f.state === 'maybe' ? '？' : '!'} ${title}`), f.text ? h('p', {}, `${which}${f.text}`) : null, byId.get(id)?.mistakes.some((m) => m.id === f.mistake) ? h('button', { onclick: () => show(f.mistake) }, '看 3D 错误示范') : null)
      }),
      h('h3', {}, r.reps.length ? '这一刻的画面' : '中间的画面'),
      picture,
      second(id) ? h('p', { className: 'hint' }, r.view === k.view ? k.otherHow! : k.how) : null,
      r.reps.length ? h('details', {}, h('summary', {}, '每次的数据'), h('ul', {}, ...r.reps.map((x, i) => h('li', {}, `第 ${i + 1} 次：${(x.to - x.from).toFixed(1)} 秒`)))) : null,
      h('p', { className: 'hint' }, '弯腰驼背、重心、发力感这些，一个镜头看不准，所以这里不判断。请对照 3D 动作，或问教练。'),
      h('p', { className: 'quiet' }, TRIAL(r.seen)),
      ...endButtons(),
    )
  }

  async function result(report: Report, own: Film, frames: { t: number; p: Point[] | null }[]) {
    const bad = report.findings.filter((f) => !f.good)
    // The shallowest repetition says the most.
    const worst = report.reps.reduce((a, b) => (b.bottom > a.bottom ? b : a))
    const picture = await still(own, worst.low, frames.find((f) => f.t === worst.low)?.p ?? null)
    const card = (f: Finding) => {
      const [title, text, mistake] = words(f, report)
      return h('section', { className: `finding ${f.good ? 'good' : 'bad'}`, data: { finding: f.id } }, h('h3', {}, `${f.good ? '✓' : f.id === 'maybe' ? '？' : '!'} ${title}`), h('p', {}, text), mistake ? h('button', { onclick: () => show(mistake) }, '看 3D 错误示范') : null)
    }
    page(
      h('h2', {}, bad.length ? `看到 ${report.reps.length} 次，有 ${bad.length} 点要注意` : `看到 ${report.reps.length} 次，没发现明显问题`),
      ...bad.map(card),
      ...report.findings.filter((f) => f.good).map(card),
      h('h3', {}, `放得最浅的一次（第 ${report.reps.indexOf(worst) + 1} 次的最低点）`),
      picture,
      h('details', {}, h('summary', {}, '每次的数据'), h('ul', {}, ...report.reps.map((r, i) => h('li', {}, `第 ${i + 1} 次：放下 ${r.down.toFixed(1)} 秒，推起 ${r.up.toFixed(1)} 秒`))), report.grip ? h('p', { className: 'quiet' }, `估计握距约为肩宽的 ${report.grip.toFixed(1)} 倍，误差可能有 0.3 倍。`) : null),
      h('p', { className: 'hint' }, '手肘张得大不大、臀部有没有抬起、肩胛有没有收紧，一个手机镜头看不准，所以这里不判断。请对照 3D 动作，或问教练。'),
      h('p', { className: 'quiet' }, TRIAL(report.seen)),
      ...endButtons(),
    )
  }

  file.onchange = () => {
    const picked = file.files?.[0]
    file.value = ''
    if (picked) void look(picked)
  }
  intro()
  ask(dialog)
  dialog.addEventListener('close', () => {
    run++
    film?.close()
    keepAwake(false)
  })
}
