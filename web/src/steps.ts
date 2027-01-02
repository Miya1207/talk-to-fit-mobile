import { needText } from './gear'
import { lang } from './i18n'
import { ask, h } from './plan/ui'
import type { ExercisePlayer } from './player'

/** Asks the library for the steps, in place of a mistake. */
export const STEPS = 'steps'

/** The texts load when somebody first asks for them, and work offline like the page. */
const texts = () => (lang === 'en' ? import('./steps/en.json') : import('./steps/zh.json')).then((m) => m.default as Record<string, string[]>)
const parts = () => import('./steps/play.json').then((m) => m.default as Record<string, (number | number[])[]>)
/** How to get ready, the detail that matters, what to feel, and the usual mistake with its cure. */
type Tips = [string, string, string, string]
const tips = async (id: string) => {
  const [all, of] = await Promise.all([lang === 'en' ? import('./steps/tips-en.json') : import('./steps/tips-zh.json'), import('./steps/tips-of.json')])
  return (all.default as unknown as Record<string, Tips>)[(of.default as Record<string, string>)[id]]
}
const LABELS = ['先准备好', '最关键的细节', '哪里该有感觉', '常见错误，怎么改']
const sources = () => import('./steps/refs.json').then((m) => m.default as Record<string, string[]>)

/** All steps of an exercise as text. A tap on one shows it with the model. */
async function openSteps(e: { id: string; name: string; mistakes: { id: string; label: string }[] }, showStep: (at: number) => void, showMistake: (id: string) => void) {
  const dialog = h('dialog', { className: 'tall', id: 'steps' }, h('h2', {}, e.name), h('p', { className: 'quiet' }, '加载中…'))
  ask(dialog)
  try {
    const [all, refs, help] = await Promise.all([texts(), sources(), tips(e.id)])
    const needed = needText(e.id)
    dialog.replaceChildren(
      h('h2', {}, e.name),
      h('p', { className: 'quiet' }, needed ? `需要：${needed}` : '不需要器械'),
      h('ol', { className: 'how' }, ...all[e.id].map((s, i) => h('li', {}, h('span', { role: 'button', tabIndex: 0, onclick: () => (dialog.close(), showStep(i)), onkeydown: (k: KeyboardEvent) => k.key === 'Enter' && (dialog.close(), showStep(i)) }, s)))),
      h('h3', {}, '做对的关键'),
      h('dl', { className: 'keys' }, ...help.flatMap((text, i) => [h('dt', {}, LABELS[i]), h('dd', {}, text)])),
      ...(e.mistakes.length
        ? [
            h('h3', {}, '常见错误（点一下看 3D 对比）'),
            h('div', { className: 'chips' }, ...e.mistakes.map((m) => h('button', { onclick: () => (dialog.close(), showMistake(m.id)) }, m.label))),
          ]
        : []),
      h('p', { className: 'hint' }, '哪里刺痛、头晕或胸口不舒服，马上停下。'),
      h('button', { className: 'main', onclick: () => dialog.close() }, '知道了'),
      h('p', { className: 'quiet' }, '动作要领参考了公共领域数据集 ', h('a', { href: 'https://github.com/yuhonas/free-exercise-db', target: '_blank', rel: 'noopener' }, 'free-exercise-db'), `（${refs[e.id].join('；')}），“做对的关键”参考了 ATHLEAN-X、Squat University、Bret Contreras、Jeremy Ethier 等教练和物理治疗师的公开教学。文字由我们改写，没有请教练审核。`),
    )
  } catch (error) {
    console.error(error)
    dialog.replaceChildren(h('h2', {}, e.name), h('p', {}, '步骤加载失败，请检查网络再试一次。'), h('button', { className: 'plain', onclick: () => dialog.close() }, '关闭'))
  }
}

export interface Walk {
  /** The model did the current part once more. */
  repeated(): void
  end(): void
}

/** Goes through the steps under the model, while the model repeats the part of the movement that each one is about. */
export async function startWalk(e: Parameters<typeof openSteps>[0], player: ExercisePlayer, box: HTMLElement, on: { mistake: (id: string) => void; end: () => void }): Promise<Walk> {
  const [all, play, help] = await Promise.all([texts(), parts(), tips(e.id)])
  const own = all[e.id]
  const first = play[e.id][0]
  // Getting ready comes right after the first position. The rest is easier to follow when the movement is known.
  const steps: { text: string; label?: string; part: number | number[] }[] = own.map((text, i) => ({ text, part: play[e.id][i] }))
  steps.splice(1, 0, { text: help[0], label: LABELS[0], part: typeof first === 'number' && first >= 0 ? first : 0 })
  steps.push(...[1, 2, 3].map((i) => ({ text: help[i], label: LABELS[i], part: -1 })))
  let at = 0
  let auto = true
  let since = 0
  const line = h('span', { className: 'at' })
  // All steps lie on top of each other, so that the model keeps its size when a longer text comes.
  const words = steps.map((s) => h('p', { className: s.label ? 'key' : '' }, s.label ? h('b', {}, s.label) : '', s.text))
  const dots = steps.map((_, i) => h('i', { onclick: () => show(i, false) }))
  const run = h('button', { className: 'run' })
  const back = h('button', { onclick: () => show(at - 1, false) }, '上一步')
  const next = h('button', { onclick: () => show(at + 1, false) }, '下一步')
  const end = () => {
    box.hidden = true
    player.repeat(null)
    on.end()
  }
  function press() {
    run.textContent = auto ? '停在这步' : '自动播放'
    run.setAttribute('aria-pressed', String(auto))
  }
  function show(i: number, going = auto) {
    at = Math.max(0, Math.min(steps.length - 1, i))
    auto = going
    since = performance.now()
    line.textContent = `第 ${at + 1} 步，共 ${steps.length} 步`
    words.forEach((p, k) => p.classList.toggle('now', k === at))
    dots.forEach((d, k) => d.classList.toggle('now', k <= at))
    back.disabled = at === 0
    next.disabled = at === steps.length - 1
    press()
    player.repeat(steps[at].part)
    player.play()
  }
  run.onclick = () => {
    if (auto) show(at, false)
    else show(at === steps.length - 1 ? 0 : at, true)
  }
  box.replaceChildren(
    h('div', { className: 'head' }, line, h('button', { className: 'link', onclick: () => void openSteps(e, (i) => show(i ? i + 1 : 0, false), (id) => (end(), on.mistake(id))) }, '全部步骤'), h('button', { className: 'link', onclick: end }, '退出步骤')),
    h('div', { className: 'dots' }, ...dots),
    h('div', { className: 'words' }, ...words),
    h('div', { className: 'turns' }, back, run, next),
  )
  words.forEach((p) => p.setAttribute('aria-live', 'polite'))
  box.hidden = false
  show(0)
  return {
    repeated() {
      if (!auto) return
      // Long enough to read the text as well.
      const reading = 1200 + steps[at].text.length * (lang === 'en' ? 55 : 170)
      if (performance.now() - since < reading) return
      if (at < steps.length - 1) show(at + 1)
      else {
        auto = false
        press()
      }
    },
    end,
  }
}
