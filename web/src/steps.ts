import { needText } from './gear'
import { lang } from './i18n'
import { ask, h } from './plan/ui'
import type { ExercisePlayer } from './player'
import { SITES, type Site } from './body/pain'
import type { Condition } from './me/rules'
import { me } from './me/ui'

/** Asks the library for the steps, in place of a mistake. */
export const STEPS = 'steps'

/** The texts load when somebody first asks for them, and work offline like the page. */
const texts = () => (lang === 'en' ? import('./steps/en.json') : import('./steps/zh.json')).then((m) => m.default as Record<string, string[]>)
const parts = () => import('./steps/play.json').then((m) => m.default as Record<string, (number | number[])[]>)
/** How to get ready, the details that matter, what to feel, mistakes with their cures, and what is most dangerous. */
interface Tips {
  p: string[]
  k: string[]
  f: string[]
  x: [string, string][]
  d?: string[]
}
interface Help extends Tips {
  /** Warnings for some people. `mine` ones fit what this person told us. */
  careful: { text: string; mine: boolean }[]
  /** An old injury of this person at a joint that the exercise loads. */
  old: string[]
  /** The words of these tips that need an explanation. */
  words: [string, string][]
}
const tips = async (id: string): Promise<Help> => {
  const [all, more] = await Promise.all([lang === 'en' ? import('./steps/tips-en.json') : import('./steps/tips-zh.json'), import('./steps/tips-of.json')])
  const { kinds, hazards, words } = all.default as unknown as { kinds: Record<string, Tips>; hazards: Record<string, string>; words: [string, string][] }
  const { of, tags, added, who } = more.default as unknown as { of: Record<string, string>; tags: Record<string, string[]>; added: Record<string, string[]>; who: Record<string, string[]> }
  const kind = of[id]
  const own = kinds[kind]
  const marks = [...new Set([...(added[id] ?? []), ...tags[kind]])]
  const person = me()
  const said = JSON.stringify(own).toLowerCase()
  return {
    ...own,
    // A warning without a list of conditions is for everybody.
    careful: marks.filter((t) => t in hazards).map((t) => ({ text: hazards[t], mine: !who[t].length || who[t].some((c) => person?.conditions.includes(c as Condition)) })),
    old: marks.filter((t) => person?.old.includes(t as Site)).map((t) => SITES[t as Site]),
    words: words.filter(([word]) => said.includes(word)),
  }
}
const LABELS = ['先准备好', '最关键的细节', '哪里该有感觉', '常见错误，怎么改']
const points = (list: string[]) => h('ul', {}, ...list.map((text) => h('li', {}, text)))
const mistakes = (list: [string, string][]) => h('ul', { className: 'fix' }, ...list.map(([wrong, right]) => h('li', {}, h('span', {}, wrong), h('b', {}, right))))
/** What can go badly wrong, and what this person in particular should know. Null if there is nothing. */
function danger(help: Help) {
  const mine = help.careful.filter((c) => c.mine).map((c) => c.text)
  if (help.old.length) mine.unshift(`你说过${help.old.join('、')}受过伤：这个动作会用到，先用很轻的，一疼就停`)
  // What is about this person comes first.
  return help.d || mine.length ? [...mine, ...(help.d ?? [])] : null
}
const sources = () => import('./steps/refs.json').then((m) => m.default as Record<string, string[]>)

/** All steps of an exercise as text. A tap on one shows it with the model. */
async function openSteps(e: { id: string; name: string; mistakes: { id: string; label: string }[] }, showStep: (at: number) => void, showMistake: (id: string) => void) {
  const dialog = h('dialog', { className: 'tall', id: 'steps' }, h('h2', {}, e.name), h('p', { className: 'quiet' }, '加载中…'))
  ask(dialog)
  try {
    const [all, refs, help] = await Promise.all([texts(), sources(), tips(e.id)])
    const needed = needText(e.id)
    const risk = danger(help)
    const others = help.careful.filter((c) => !c.mine).map((c) => c.text)
    dialog.replaceChildren(
      h('h2', {}, e.name),
      h('p', { className: 'quiet' }, needed ? `需要：${needed}` : '不需要器械'),
      h('ol', { className: 'how' }, ...all[e.id].map((s, i) => h('li', {}, h('span', { role: 'button', tabIndex: 0, onclick: () => (dialog.close(), showStep(i)), onkeydown: (k: KeyboardEvent) => k.key === 'Enter' && (dialog.close(), showStep(i)) }, s)))),
      h('h3', {}, '做对的关键'),
      ...(risk ? [h('section', { className: 'danger' }, h('b', {}, '⚠ 最要小心的'), points(risk))] : []),
      h('dl', { className: 'keys' }, ...[points(help.p), points(help.k), points(help.f), mistakes(help.x)].flatMap((part, i) => [h('dt', {}, LABELS[i]), h('dd', {}, part)])),
      ...(help.words.length ? [h('details', { className: 'words' }, h('summary', {}, '这些词是什么意思'), h('dl', {}, ...help.words.flatMap(([word, text]) => [h('dt', {}, word), h('dd', {}, text)])))] : []),
      ...(e.mistakes.length
        ? [
            h('h3', {}, '常见错误（点一下看 3D 对比）'),
            h('div', { className: 'chips' }, ...e.mistakes.map((m) => h('button', { onclick: () => (dialog.close(), showMistake(m.id)) }, m.label))),
          ]
        : []),
      ...(others.length ? [h('h3', {}, '这些人要小心'), points(others)] : []),
      h('h3', {}, '什么时候必须停'),
      points(['胸口疼或闷、头晕、眼前发黑、心跳很乱：马上停下坐好。几分钟还不好，打 120', '刺痛、发麻、关节里面疼：这个动作今天不做了。几天不好就去看医生', '练完一两天，肌肉肿得厉害、没力气，尿像浓茶：马上去医院']),
      h('button', { className: 'main', onclick: () => dialog.close() }, '知道了'),
      h('p', { className: 'quiet' }, '动作要领参考了公共领域数据集 ', h('a', { href: 'https://github.com/yuhonas/free-exercise-db', target: '_blank', rel: 'noopener' }, 'free-exercise-db'), `（${refs[e.id].join('；')}）。“做对的关键”参考了 Jeff Nippard、ATHLEAN-X、Squat University、Bret Contreras、Jeremy Ethier 等教练和物理治疗师的公开教学，安全提醒参考了医学指南和论文，出处在“依据”页。文字由我们改写，没有请教练或医生审核，不能代替看医生。`),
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
  const risk = danger(help)
  // Getting ready comes right after the first position. The rest is easier to follow when the movement is known.
  const ready = typeof first === 'number' && first >= 0 ? first : 0
  const extra: { text: HTMLElement; label: string; part: number | number[] }[] = [{ text: points(help.p), label: LABELS[0], part: ready }]
  if (risk) extra.push({ text: points(risk), label: '⚠ 最要小心的', part: ready })
  const steps: { text: string | HTMLElement; label?: string; part: number | number[] }[] = own.map((text, i) => ({ text, part: play[e.id][i] }))
  steps.splice(1, 0, ...extra)
  steps.push(...[points(help.k), points(help.f), mistakes(help.x)].map((text, i) => ({ text, label: LABELS[i + 1], part: -1 })))
  let at = 0
  let auto = true
  let since = 0
  const line = h('span', { className: 'at' })
  // All steps lie on top of each other, so that the model keeps its size when a longer text comes.
  const words = steps.map((s, i) => h('div', { className: !s.label ? 'step' : risk && i === 2 ? 'step key danger' : 'step key' }, s.label ? h('b', { className: 'label' }, s.label) : '', s.text))
  const dots = steps.map((_, i) => h('i', { onclick: () => show(i, false) }))
  const run = h('button', { className: 'run' })
  const back = h('button', { onclick: () => show(at - 1, false) }, '上一步')
  const next = h('button', { onclick: () => show(at + 1, false) }, '下一步')
  const end = () => {
    box.hidden = true
    player.repeat(null)
    on.end()
  }
  /** Shows that a long list goes on below. */
  const fade = (p: HTMLElement) => p.classList.toggle('more', p.scrollTop + p.clientHeight < p.scrollHeight - 4)
  words.forEach((p) => p.addEventListener('scroll', () => fade(p), { passive: true }))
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
    words[at].scrollTop = 0
    fade(words[at])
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
    h('div', { className: 'head' }, line, h('button', { className: 'link', onclick: () => void openSteps(e, (i) => show(i ? i + extra.length : 0, false), (id) => (end(), on.mistake(id))) }, '全部步骤'), h('button', { className: 'link', onclick: end }, '退出步骤')),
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
      const reading = 1200 + words[at].textContent!.length * (lang === 'en' ? 55 : 170)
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
