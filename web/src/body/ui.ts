import { bodyPrompt, readBody } from '../coach/plan'
import { talk } from '../coach/ui'
import { ask, h } from '../plan/ui'
import { feel, FELT, flagsFor, levelOf, reasons, REGIONS, SITES, type Report, type Site } from './pain'

export interface Move {
  id: string
  name: string
  english: string
  muscles: { name: string; english: string; share: number }[]
  mistakes: { id: string; label: string; region: string }[]
}
type Child = Node | string | null | false

/** "Something is not right": pain, soreness, or a movement that is felt in another place than the library shows. */
export function askBody(move: Move | null, moves: Move[], tools: { show(id: string, mistake?: string): void; protect(site: Site, score: number, move: Move | null): Promise<string[]>; rest(): void }) {
  const dialog = h('dialog', { className: 'tall', id: 'body' })
  const box = h('div', { className: 'steps' })
  const stop = new AbortController()
  dialog.addEventListener('close', () => stop.abort())
  dialog.append(h('h2', {}, move ? `「${move.name}」哪里不对劲？` : '哪里不对劲？'), box, h('button', { className: 'plain', onclick: () => dialog.close() }, '关闭'))
  const draw = (...children: Child[]) => {
    box.replaceChildren(...children.filter((c): c is Node | string => Boolean(c)))
    dialog.scrollTop = 0
  }
  const choice = <T extends string>(title: string, options: [T, string][], now: () => T | undefined, set: (v: T) => void, key: string) => {
    const buttons = options.map(([v, label]) => h('button', { type: 'button', ariaPressed: String(now() === v), data: { [key]: v }, onclick: () => (set(v), buttons.forEach((b, i) => b.setAttribute('aria-pressed', String(options[i][0] === v)))) }, label))
    return h('fieldset', {}, h('legend', {}, title), ...buttons)
  }
  const which = (next: () => void) =>
    move
      ? null
      : h(
          'label',
          { className: 'field wide' },
          h('span', {}, '做哪个动作时'),
          (() => {
            const select = h('select', { ariaLabel: '动作' }, h('option', { value: '' }, '说不清是哪个动作'), ...moves.map((m) => h('option', { value: m.id }, m.name)))
            select.onchange = () => ((move = moves.find((m) => m.id === select.value) ?? null), next())
            return select
          })(),
        )

  const start = () =>
    draw(
      which(() => undefined),
      h('button', { data: { kind: 'pain' }, onclick: pain }, '疼，或关节不舒服'),
      h('button', { data: { kind: 'feel' }, onclick: other }, '发力的地方和动作库说的不一样'),
      h('button', { data: { kind: 'sore' }, onclick: sore }, '练完肌肉酸'),
    )

  /** The mistakes that belong to a place, each with its 3D view. */
  const watch = (regions: string[]) => {
    const fit = (move?.mistakes ?? []).filter((m) => regions.includes(m.region))
    if (!move || !fit.length) return null
    const { id } = move
    return h('section', {}, h('h3', {}, '对照 3D 错误示范'), h('div', { className: 'chips' }, ...fit.map((m) => h('button', { data: { mistake: m.id }, onclick: () => (dialog.close(), tools.show(id, m.id)) }, m.label))))
  }

  /** The assistant can add to the rules, never replace them. */
  const deeper = (facts: string) => {
    const more = h('textarea', { rows: 3, placeholder: '再说细一点，比如：左边还是右边、蹲到哪里开始、多重、什么时候开始的', ariaLabel: '更多细节', maxLength: 600 })
    const place = h('div', { className: 'steps' })
    const run = (extra = '') =>
      talk(place, bodyPrompt(`${facts}${more.value.trim() ? `\n本人描述：${more.value.trim()}` : ''}${extra}`), readBody, (r) => {
        const answers = r.ask.map((text) => ({ text, value: '' }))
        const parts: Child[] = [
            r.maybe.length > 0 && h('h3', {}, 'AI 觉得可能是'),
            r.maybe.length > 0 && h('ul', {}, ...r.maybe.map((t) => h('li', {}, t))),
            r.try.length > 0 && h('h3', {}, 'AI 建议试试'),
            r.try.length > 0 && h('ul', {}, ...r.try.map((t) => h('li', {}, t))),
            r.doctor && h('p', { className: 'hint' }, `去看医生：${r.doctor}`),
            ...answers.map((a) => {
              const input = h('input', { type: 'text', ariaLabel: a.text, maxLength: 200 })
              input.oninput = () => (a.value = input.value)
              return h('label', { className: 'field wide' }, h('span', {}, a.text), input)
            }),
            answers.length > 0 && h('button', { onclick: () => run(answers.filter((a) => a.value.trim()).map((a) => `\n问：${a.text} 答：${a.value.trim()}`).join('')) }, '回答后再分析'),
            h('p', { className: 'quiet' }, 'AI 看不到你，也可能说错。和上面的规则冲突时，按更保守的来。'),
        ]
        place.replaceChildren(...parts.filter((c): c is Node | string => Boolean(c)))
      }, stop.signal)
    return h('details', { className: 'card' }, h('summary', {}, h('b', {}, '还不清楚？问问 AI（可选）')), more, h('button', { id: 'deeper', onclick: () => run() }, '分析'), place)
  }

  const pain = () => {
    const r: Partial<Report> = { flags: [], score: 3 }
    const flags = h('fieldset', { className: 'checks' })
    const fill = () =>
      flags.replaceChildren(
        h('legend', {}, '有这些情况吗？有就勾上'),
        ...flagsFor(r.site!).map((f) => {
          const tick = h('input', { type: 'checkbox', value: f.id })
          tick.onchange = () => (r.flags = tick.checked ? [...r.flags!, f.id] : r.flags!.filter((x) => x !== f.id))
          return h('label', { className: 'check' }, tick, h('span', {}, f.text))
        }),
      )
    const wrong = h('p', { className: 'hint', hidden: true, role: 'alert' })
    const level = h('output', {}, '3')
    const slider = h('input', { type: 'range', min: '0', max: '10', value: '3', ariaLabel: '有多疼，0 到 10' })
    slider.oninput = () => ((r.score = Number(slider.value)), (level.textContent = slider.value))
    draw(
      choice('哪里疼', Object.entries(SITES) as [Site, string][], () => r.site, (v) => ((r.site = v), (r.flags = []), fill()), 'site'),
      choice('怎么疼', [['dull', '酸胀、隐隐疼'], ['sharp', '刺痛'], ['catch', '卡住、夹住'], ['numb', '麻、像过电']], () => r.type, (v) => (r.type = v), 'type'),
      choice('什么时候疼', [['move', '做到某个位置时'], ['after', '练完或第二天'], ['always', '不动也疼']], () => r.when, (v) => (r.when = v), 'when'),
      choice('多久了', [['today', '今天刚开始'], ['days', '两周以内'], ['weeks', '两周以上']], () => r.since, (v) => (r.since = v), 'since'),
      h('label', { className: 'field' }, h('span', {}, '有多疼'), slider, h('small', {}, level, ' / 10')),
      flags,
      wrong,
      h('button', {
        className: 'main',
        id: 'assess',
        onclick: () => {
          if (!r.site || !r.type || !r.when || !r.since) {
            wrong.textContent = '上面四项都要选，才能判断。'
            wrong.hidden = false
            return
          }
          verdict(r as Report)
        },
      }, '看看怎么办'),
    )
  }

  const verdict = (r: Report) => {
    const level = levelOf(r)
    const place = SITES[r.site]
    if (level === 'now')
      return draw(
        h('p', { className: 'hint alarm', id: 'result' }, '请马上停止训练，去急诊或拨打 120。'),
        h('p', {}, '你勾选的情况可能很严重，不能靠改动作解决，也不要等它自己好。身边有人的话，请他陪着你。'),
      )
    const list = reasons(r.site, move?.english ?? '')
    const facts = `动作：${move ? `${move.name}（${move.english}）` : '说不清'}\n位置：${place}\n感觉：${{ dull: '酸胀隐痛', sharp: '刺痛', catch: '卡住', numb: '发麻' }[r.type]}\n时间：${{ move: '做到某个位置时', after: '练完或第二天', always: '不动也疼' }[r.when]}，${{ today: '今天开始', days: '两周以内', weeks: '两周以上' }[r.since]}\n程度：${r.score}/10`
    const done = h('div', { className: 'steps' })
    const guard = h('button', { className: 'main', id: 'protect' }, `暂时避开会加重${place}的动作`)
    guard.onclick = async () => {
      guard.disabled = true
      const changes = await tools.protect(r.site, r.score, move)
      done.replaceChildren(h('p', { className: 'hint good' }, changes.length ? '计划已经改好，等不疼了可以一键换回来：' : '记下了。现在的计划里没有需要换的动作，下次制定计划也会避开。'), h('ul', {}, ...changes.map((t) => h('li', {}, t))))
    }
    draw(
      h('p', { className: 'hint', id: 'result' }, {
        doctor: `先停下会疼的动作，去医院看一下（骨科或运动医学科）。`,
        change: `今天别再做这个动作了，换成${place}不疼的。几天后还疼，就去看医生。`,
        watch: '可以轻一点继续：重量减两成，只在不疼的幅度里做。',
      }[level]),
      level === 'watch' && h('p', {}, '做的时候不超过 3 分疼，第二天早上能恢复原样，就没关系。越做越疼就停。'),
      h('h3', {}, '常见的原因和改法'),
      ...list.map((a) => h('section', { className: 'rule' }, h('p', {}, `可能是：${a.why}。`), h('p', {}, `试试：${a.fix}。`))),
      watch(REGIONS[r.site]),
      level !== 'watch' && guard,
      level === 'watch' && h('button', { onclick: () => void guard.onclick!(new PointerEvent('click')) }, '还是想先避开'),
      done,
      deeper(facts),
      h('p', { className: 'quiet' }, '这是按常见情况给的提示，不是诊断。'),
    )
  }

  const other = () => {
    const show = (felt: string) => {
      if (!move) return draw(which(() => show(felt)), h('p', {}, '先选是哪个动作。'))
      const f = feel(move.english, move.muscles, felt)
      const main = move.muscles.filter((m) => m.share >= 0.75).map((m) => FELT[m.english] ?? m.name).join('、')
      const place = FELT[felt]
      draw(
        h('p', { className: f.kind === 'main' ? 'hint good' : 'hint', id: 'result' }, {
          main: `没有错，${place}本来就是这个动作主要练的地方。`,
          helper: `${place}本来就会帮忙，有感觉是正常的。但如果只有它累，${main}没感觉，就需要改一改。`,
          other: `这个动作主要练${main}。${place}特别累，多半是在替它用力。`,
          none: `没感觉不等于没练到。能标准做完，重量或次数在慢慢增加，就有效果。`,
        }[f.kind]),
        f.kind !== 'main' && h('h3', {}, '可能的情况和改法'),
        ...(f.kind === 'main' ? [] : f.tips.map((a) => h('section', { className: 'rule' }, h('p', {}, `可能是：${a.why}。`), h('p', {}, `试试：${a.fix}。`)))),
        f.kind !== 'main' && h('section', { className: 'rule' }, h('p', {}, '也可能是：重量太大，或做得太快。'), h('p', {}, `试试：重量减两成，下放用 2–3 秒，用手摸着${main}找发力的感觉。两三次训练后还不对，就换一个动作。`)),
        watch(move.mistakes.map((m) => m.region)),
        f.kind !== 'main' && deeper(`动作：${move.name}（${move.english}）\n动作库说主要练：${main}\n实际感觉发力的地方：${place}`),
        h('button', { className: 'plain', onclick: other }, '重新选'),
      )
    }
    draw(which(() => other()), move && h('p', {}, `动作库：主要练${move.muscles.filter((m) => m.share >= 0.75).map((m) => FELT[m.english] ?? m.name).join('、')}，${move.muscles.filter((m) => m.share >= 0.3 && m.share < 0.75).map((m) => FELT[m.english] ?? m.name).join('、') || '没有其他肌肉'}帮忙。`), h('h3', {}, '你觉得哪里在用力？'), h('div', { className: 'chips' }, ...Object.entries(FELT).map(([k, label]) => h('button', { data: { felt: k }, onclick: () => show(k) }, label))))
  }

  const sore = () => {
    const strong = h('input', { type: 'checkbox' })
    const dark = h('input', { type: 'checkbox' })
    const long = h('input', { type: 'checkbox' })
    draw(
      h('fieldset', { className: 'checks' }, h('legend', {}, '有这些情况吗？'), h('label', { className: 'check' }, dark, h('span', {}, '尿变成茶色或酱油色，或肌肉肿得厉害、几乎动不了')), h('label', { className: 'check' }, long, h('span', {}, '已经酸了 5 天以上，或只有一个点疼')), h('label', { className: 'check' }, strong, h('span', {}, '酸得影响正常动作'))),
      h('button', {
        className: 'main',
        id: 'soreness',
        onclick: () =>
          dark.checked
            ? draw(h('p', { className: 'hint alarm', id: 'result' }, '请马上去急诊。'), h('p', {}, '这可能是肌肉大量受损，会伤到肾。不要再练，也不要自己吃止痛药等它好。'))
            : long.checked
              ? draw(h('p', { className: 'hint', id: 'result' }, '这不太像普通的酸痛。先别练那里，去看一下医生。'), h('button', { onclick: pain }, '按“疼”来判断'))
              : draw(
                  h('p', { className: 'hint good', id: 'result' }, '练完一两天肌肉酸，多半是正常的。'),
                  h('p', {}, '新动作、慢慢下放的动作，或隔很久再练，都容易酸。通常第二、三天最明显，之后自己消失。酸不代表练得好，不酸也不代表没用。'),
                  h('p', {}, strong.checked ? '今天先练别的部位，或者休息。开始训练前选“很酸”，会帮你减量。' : '可以照常练，热身多做一组。散步、轻松活动和睡觉都有帮助。'),
                ),
      }, '看看怎么办'),
    )
  }
  start()
  ask(dialog)
}
