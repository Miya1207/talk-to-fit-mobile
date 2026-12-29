import { ask, h, keepAwake } from '../plan/ui'
import { loadFinder, LONGEST, openFilm, showAt, watch, type Film } from './pose'
import { ARMS, isBench, judge, slopes, SURE, toolOf, type Finding, type Point, type Report, type Trouble } from './rules'

type Entry = { id: string; name: string }
const ALWAYS = 'barbell-bench-press'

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
/** Draws only the points that the model is sure of. */
function drawArms(pen: CanvasRenderingContext2D, points: Point[], scale: number) {
  const width = Math.max(3, pen.canvas.width / 110)
  pen.lineWidth = width
  pen.lineCap = 'round'
  pen.strokeStyle = '#03d173'
  pen.fillStyle = '#fff'
  for (const [a, b] of LINES) {
    if (Math.min(points[a][2], points[b][2]) < SURE) continue
    pen.beginPath()
    pen.moveTo(points[a][0] * scale, points[a][1] * scale)
    pen.lineTo(points[b][0] * scale, points[b][1] * scale)
    pen.stroke()
  }
  for (const i of [11, 12, 13, 14, 15, 16]) {
    if (points[i][2] < SURE) continue
    pen.beginPath()
    pen.arc(points[i][0] * scale, points[i][1] * scale, width, 0, 7)
    pen.fill()
  }
}

/** Films of a bench press, looked at on the phone. */
export function openCheck(entries: Entry[], openExercise: (id: string, mistake?: string) => void, start = ALWAYS) {
  const kinds = entries.filter((e) => isBench(e.id))
  let id = kinds.some((e) => e.id === start) ? start : ALWAYS
  let film: Film | null = null
  let run = 0
  const dialog = h('dialog', { className: 'tall filming', id: 'check' })
  const file = h('input', { type: 'file', accept: 'video/*', hidden: true, ariaLabel: '选择卧推视频' })
  const page = (...children: (Node | string | null | false)[]) => {
    dialog.replaceChildren(...children.filter((c): c is Node | string => c !== null && c !== false), file)
    dialog.scrollTop = 0
  }
  const close = () => h('button', { className: 'plain', onclick: () => dialog.close() }, '关闭')
  const show = (mistake?: string) => {
    dialog.close()
    openExercise(id, mistake)
  }

  function intro(trouble?: Trouble | 'broken') {
    const pick = h('select', { ariaLabel: '哪种卧推', onchange: () => (id = pick.value) }, ...kinds.map((e) => h('option', { value: e.id, selected: e.id === id }, e.name)))
    const picture = (name: string, good: boolean, text: string) => h('figure', { className: good ? 'good' : 'bad' }, h('img', { src: `./check/${name}.webp`, alt: text, width: 480, height: 600 }), h('figcaption', {}, `${good ? '✓' : '✗'} ${text}`))
    page(
      h('h2', {}, '拍视频检查卧推', h('small', { className: 'tag' }, '试用')),
      !!trouble && h('div', { className: 'hint', role: 'alert' }, ...(trouble === 'broken' ? [h('b', {}, '这个视频打不开'), h('p', {}, '请换一个视频，或用手机自带的相机重新拍。')] : [h('b', {}, TROUBLE[trouble][0]), h('p', {}, TROUBLE[trouble][1])])),
      h('label', { className: 'field' }, h('span', {}, '哪种卧推'), pick),
      h('h3', {}, '怎么拍'),
      h('div', { className: 'shots' }, picture('good', true, '脚那头斜着，举高往下拍'), picture('low', false, '太低，手臂被挡住'), picture('side', false, '太侧，杠铃片挡住手臂')),
      h(
        'ol',
        {},
        h('li', {}, '请朋友站在你脚那头，往左或右挪一步，离你 2–3 米。'),
        h('li', {}, '手机竖着，举到眼睛的高度往下拍，拍的时候别移动。'),
        h('li', {}, '头、两只手、杠铃和脚都要在画面里，旁边不要站人。'),
        h('li', {}, `拍 3–10 次，从手臂伸直开始。只看前 ${LONGEST} 秒。`),
      ),
      h('p', { className: 'hint' }, '用平时能轻松做的重量拍，不要为了拍视频冲重量。大重量要有人保护或用安全杆，拍的人别站在杠铃下面。'),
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
    page(h('h2', {}, '正在看你的视频'), status, bar, view, h('p', { className: 'quiet' }, '请保持这个页面打开。绿线是认出的手臂，看不清的不画。'), h('button', { onclick: () => (run++, film?.close(), (film = null), intro()) }, '停止'))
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
        if (points) drawArms(pen, points, 1)
      }, gone)
      if (gone()) return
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
    if (points) drawArms(pen, points, 1)
    return canvas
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
      h('p', { className: 'quiet' }, `${Math.round(report.seen * 100)}% 的画面看得清。这是试用功能，按固定规则判断，可能看错，不能判断伤病。疼的话请停下来。`),
      h('button', { className: 'main', onclick: () => file.click() }, '再拍一个'),
      h('button', { onclick: () => show() }, '看标准的 3D 动作'),
      h('button', { className: 'plain', onclick: () => intro() }, '看怎么拍'),
      close(),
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
