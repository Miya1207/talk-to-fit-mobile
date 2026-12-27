import { db, type Exercise, type Program, type Session, type SetLog } from './db'
import { clashes, between, layout, local, nextDay, pace, tired, verdict, type Check, type Pace } from './recovery'
import { aim, choices, generate, GOALS, minutes, PARTS, shape, SLOTS, STYLES, suggestedParts, type Gear, type Goal, type Level, type Part, type Style, type Wish } from './generate'
import { setsForWeek } from './progression'
import { coverage, ENOUGH, GROUPS, weekly, type Group, type Worked } from './volume'
import { findOrCreateSession, isBodyweight, logFor, nextWorkout, spare } from './training'
import { downloadAll, offlineState, removeAll } from './offline'

type Entry = Worked & { name: string; english: string }
type Child = Node | string | null | false

const $ = (id: string) => document.getElementById(id)!

/** Text is always text here, never markup. */
export function h<K extends keyof HTMLElementTagNameMap>(tag: K, props: Partial<HTMLElementTagNameMap[K]> & { data?: Record<string, string> } = {}, ...children: Child[]) {
  const element = document.createElement(tag)
  const { data, ...rest } = props
  Object.assign(element, rest)
  if (data) Object.assign(element.dataset, data)
  element.append(...children.filter((c): c is Node | string => c !== null && c !== false))
  return element
}

const day = (iso: string) => new Date(iso).toLocaleDateString('zh-CN', { month: 'long', day: 'numeric' })
const GEAR: Record<Gear, string> = { gym: '健身房', dumbbell: '只有哑铃', body: '徒手（最好有单杠）' }
const LEVEL: Record<Level, string> = { new: '新手（不到半年）', some: '有基础（半年到两年）', much: '老手（两年以上）' }

let loading: { text: string; tell: (text: string) => void; end: () => void } | null = null
let failed = false

export function startPlanner(entries: Entry[], openExercise: (id: string) => void, openLibrary: () => void) {
  const root = $('plan')
  const byEnglish = new Map(entries.map((e) => [e.english, e]))
  const byId = new Map(entries.map((e) => [e.id, e]))
  const english = (id: string) => byId.get(id)?.english ?? ''
  let wish: Wish = { goal: 'muscle', gear: 'gym', level: 'new', days: 3, style: 'auto', parts: suggestedParts(3), time: 60, sleep: 'good', twice: true, weekdays: [] }
  let speed: Pace = 'normal'
  const find = (id: string) => byId.get(id)
  /** Workouts that the person started without the questions. */
  const skipped = new Set<number>()
  let session: Session | null = null

  function draw(...children: Child[]) {
    root.replaceChildren(h('div', { className: 'page' }, ...children))
    root.scrollTop = 0
  }

  const active = () => db.programs.where({ status: 'active' }).last()

  async function home() {
    session = null
    keepAwake(false)
    const program = await active()
    const every = await db.sessions.toArray()
    const learned = pace(every, program?.sleep ?? wish.sleep)
    speed = learned.pace
    if (!program) {
      remember('next', '')
      dispatchEvent(new Event('trained'))
      return form()
    }
    const sessions = await db.sessions.where({ programId: program.id }).toArray()
    const open = sessions.filter((s) => !s.finished && s.exercises.some((e) => e.sets.some((x) => x.done))).at(-1)
    const next = open ?? nextWorkout(program, sessions)
    const finished = sessions.filter((s) => s.finished)
    const today = next && program.days[next.dayIndex]
    const now = local()
    const reserve = next ? spare(program, next.week) : 2
    if (!program.weekdays && next) {
      // Plans from before there were days of the week.
      const { weekdays } = layout(program.days, find, reserve, speed, 0, null, false)
      const turn = new Date().getDay() - weekdays[next.dayIndex] + 7
      program.weekdays = weekdays.map((w) => (w + turn) % 7)
      await db.programs.put(program)
    }
    const ready = tired(every, find, reserve, speed, now)
    const when = next && nextDay(program, sessions, next.dayIndex, find, ready, now)
    const trained = every.some((s) => s.finished && local(s.date) === now)
    const wait = !open && when !== null && when.day > now
    remember('next', next && when ? JSON.stringify({ day: open ? now : when.day, name: today!.name, sets: today!.exercises.reduce((n, e) => n + setsForWeek(e, next.week, program.weeks), 0), week: program.days.map((d) => d.exercises.reduce((n, e) => n + setsForWeek(e, next.week, program.weeks), 0)) }) : '')
    dispatchEvent(new Event('trained'))
    draw(
      h('h1', {}, program.name),
      h('p', { className: 'quiet' }, next ? `第 ${next.week} 周，共 ${program.weeks} 周 · 已完成 ${finished.length} 次训练` : `${program.weeks} 周计划全部完成 🎉`),
      next && today
        ? h(
            'section',
            { className: 'next' },
            h('p', {}, open ? '训练进行中' : wait ? `${trained ? '今天练完了，' : '今天休息，'}下次 ${dayName(when.day, now)}` : '今天练'),
            h('h2', {}, today.name),
            h('p', {}, `${today.exercises.length} 个动作，约 ${minutes(today.exercises, (e) => setsForWeek(e, next.week, program.weeks))} 分钟`),
            wait && h('p', { className: 'told' }, when.waiting.length ? `${when.waiting.map((g) => GROUPS[g].label).join('、')}还在恢复，等到那天再练更好。` : trained ? '接下来好好吃饭，睡够觉。' : '休息日可以散散步、拉伸，睡够觉，蛋白质照常吃。'),
            h('button', { id: 'start', className: wait ? '' : 'main', onclick: () => void train(program, next.week, next.dayIndex) }, open ? '继续训练' : wait ? '今天就想练' : '开始训练'),
          )
        : h('button', { className: 'main', onclick: () => form() }, '制定下一个计划'),
      weekCard(program),
      recoveryCard(ready, learned, now),
      h('h3', {}, '本计划的训练日'),
      !program.goal && h('p', { className: 'hint' }, '训练规则已经按研究更新。你现在的计划是旧规则生成的，点下面的“重新制定计划”就能用新规则，训练记录会保留。'),
      ...program.days.map((_, i) => dayCard(program, i, next?.week ?? program.weeks)),
      checkCard(program, program.weekdays ?? []),
      volumeCard(program),
      await history(),
      h('button', { onclick: () => form(program) }, '重新制定计划 / 换部位'),
      offline(program),
      backup(),
    )
  }

  function weekCard(program: Pick<Program, 'days' | 'weekdays'>) {
    const on = program.weekdays ?? []
    const rests = 7 - on.length
    return h(
      'section',
      { className: 'card' },
      h('h2', {}, '建议的一周'),
      h(
        'div',
        { className: 'week' },
        ...[1, 2, 3, 4, 5, 6, 0].map((w) => {
          const i = on.indexOf(w)
          return h('div', { className: `${i >= 0 ? 'on' : ''}${w === new Date().getDay() ? ' now' : ''}` }, h('b', {}, '日一二三四五六'[w]), h('span', {}, i >= 0 ? `第 ${i + 1} 天` : '休息'))
        }),
      ),
      h('p', { className: 'quiet' }, `每周练 ${on.length} 天，休息 ${rests} 天。哪天没练成也没关系，会自动往后顺延。`),
    )
  }

  function recoveryCard(ready: Map<Group, string>, learned: ReturnType<typeof pace>, now: string) {
    const label = { slow: '偏慢', normal: '一般', fast: '偏快' }[learned.pace]
    const why =
      learned.seen < 4
        ? `${learned.pace === 'slow' ? '因为你平时睡得少，先按偏慢安排。' : '先按多数人的速度安排。'}同样的动作一周内再练到，才能比较。比较满 4 次训练后，就按你自己的记录算（现在 ${learned.seen} 次）。`
        : `最近能比较的 ${learned.seen} 次训练里，有 ${learned.bad} 次没练好（成绩明显比上次差，或很酸痛）。${{ slow: '所以每块肌肉多休息一天。', normal: '所以按多数人的速度安排。', fast: '所以练得特别多时，也不再额外多休息。' }[learned.pace]}`
    return h(
      'details',
      { className: 'card', id: 'recovery' },
      h('summary', {}, h('b', {}, ready.size ? `恢复情况：${ready.size} 个部位还没恢复` : '恢复情况：都恢复好了')),
      ...(Object.keys(GROUPS) as Group[]).map((g) => h('div', { className: 'row' }, h('span', {}, GROUPS[g].label), h('span', { className: 'quiet' }, ready.has(g) ? `预计${dayName(ready.get(g)!, now)}恢复` : '可以练'))),
      h('p', {}, `你的恢复速度：${label}`),
      h('p', { className: 'quiet' }, `${why}这是估计，不是测量；身体觉得累，就多休息。`),
    )
  }

  /** What the research would say about a plan. */
  function checkCard(program: Pick<Program, 'days' | 'goal' | 'level'>, on: number[], isOpen = false) {
    const cover = coverage(program, find)
    const wishOf = { goal: program.goal ?? 'muscle', level: program.level ?? 'some' }
    const names = (list: { label: string }[]) => [...new Set(list.map((c) => c.label))].join('、')
    const none = cover.filter((c) => c.end === 0)
    const once = cover.filter((c) => !c.small && c.days === 1)
    const few = cover.filter((c) => !c.small && c.end > 0 && c.end < aim(wishOf, c.group, 1) * 0.85)
    const core = cover.find((c) => c.group === 'core')!
    const much = (Object.keys(GROUPS) as Group[]).filter((g) => program.days.some((d) => weekly([d], g, 'maxSets', find) > ENOUGH)).map((g) => GROUPS[g])
    const close = clashes(program.days, on, find, 1, speed).map((c) => GROUPS[c.group])
    const line = (good: boolean, yes: string, no: string) => h('li', { className: good ? 'yes' : 'no' }, good ? yes : no)
    const lines = [
      line(!once.length && !none.some((c) => !c.small), '每个大肌群每周练到 2 次以上', `${names([...none.filter((c) => !c.small), ...once])}每周不到 2 次。总组数够的话增肌差别不大，但对力量不利`),
      line(!few.length, '大肌群每周的组数够', `${names(few)}每周组数偏少。加一天，或每次多练一会儿`),
      line(!much.length, `每次训练，一块肌肉不超过 ${ENOUGH} 组`, `${names(much)}一次练得太多，后面的组收益很小`),
      line(!close.length, '同一块肌肉两次之间休息够', `${names(close)}有时隔得太近。换一天练，或减少每周天数`),
      line(core.days >= 2, `核心每周练 ${core.days} 次`, core.end ? '核心每周只练 1 次' : '没有安排核心'),
    ]
    const bad = lines.filter((l) => l.className === 'no').length
    return h(
      'details',
      { className: 'card', id: 'checked', open: isOpen },
      h('summary', {}, h('b', {}, bad ? `对照研究：${lines.length - bad} 项合适，${bad} 项要注意` : `对照研究：${lines.length} 项都合适`)),
      h('ul', { className: 'checked' }, ...lines),
      h('p', { className: 'quiet' }, '每一项的论文出处，在“说明 → 训练计划的依据”。'),
    )
  }

  function dayCard(program: Program, index: number, week: number) {
    const d = program.days[index]

    return h(
      'details',
      { className: 'card' },
      h('summary', {}, h('b', {}, `第 ${index + 1} 天　${d.name}`)),
      ...d.exercises.map((e) =>
        h(
          'div',
          { className: 'row' },
          h('button', { className: 'link', onclick: () => openExercise(e.id) }, e.name),
          h('span', { className: 'quiet' }, `${setsForWeek(e, week, program.weeks)} 组 × ${e.repMin}–${e.repMax}`),
        ),
      ),
      h('button', { className: 'plain', onclick: () => void train(program, week, index) }, '练这一天'),
    )
  }

  function volumeCard(program: Program) {
    const wishOf = { goal: program.goal ?? 'muscle', level: program.level ?? 'some' }
    return h(
      'details',
      { className: 'card' },
      h('summary', {}, h('b', {}, '每块肌肉每周练几组')),
      h('div', { className: 'volume head' }, h('span', {}, '肌肉'), h('span', {}, '第 1 周 → 最后一周'), h('span', {}, '每周几次')),
      ...coverage(program, (id) => byId.get(id)).map((c) => {
        const goal = aim(wishOf, c.group, 1)
        const state = c.end === 0 ? '没安排' : c.end < goal * 0.85 ? `偏少，目标 ${goal}` : ''
        return h('div', { className: 'volume' }, h('span', {}, c.label), h('span', {}, `${c.start} → ${c.end} 组`, state && h('small', {}, state)), h('span', {}, `${c.days} 次`))
      }),
      h('p', { className: 'quiet' }, '主要发力的肌肉算 1 组，帮忙发力的算半组。“偏少”多半是训练天数或每次的时间不够，加一天就能补上。'),
    )
  }

  async function history() {
    const all = (await db.sessions.orderBy('date').reverse().filter((s) => s.finished).limit(8).toArray())
    if (!all.length) return null
    return h(
      'details',
      { className: 'card' },
      h('summary', {}, h('b', {}, '最近的训练')),
      ...all.map((s) => {
        const sets = s.exercises.flatMap((e) => e.sets.filter((x) => x.done))
        const volume = Math.round(sets.reduce((sum, x) => sum + (x.weight ?? 0) * (x.reps ?? 0), 0))
        return h(
          'details',
          { className: 'past' },
          h('summary', {}, `${day(s.date)}　${sets.length} 组${volume ? `，共 ${volume.toLocaleString('zh-CN')} 公斤` : ''}`),
          ...s.exercises.filter((e) => e.sets.some((x) => x.done)).map((e) => h('p', {}, `${e.name}：${e.sets.filter((x) => x.done).map(setText).join('，')}`)),
        )
      }),
    )
  }

  function form(old?: Program) {
    const pick = <T extends string | number>(title: string, key: keyof Wish, options: [T, string][]) =>
      h(
        'fieldset',
        {},
        h('legend', {}, title),
        ...options.map(([value, label]) =>
          h('button', { type: 'button', ariaPressed: String(wish[key] === value), data: { [key]: String(value) }, onclick: () => choose({ [key]: value }) }, label),
        ),
      )
    const choose = (change: Partial<Wish>) => {
      wish = { ...wish, ...change }
      const usual = suggestedParts(wish.days)
      if (change.days) {
        wish.parts = usual.map((p, i) => wish.parts[i] ?? p)
        // Two days cannot hold push, pull and legs.
        if (wish.days < 3 && wish.style === 'ppl') wish.style = 'auto'
        if (wish.weekdays.length > wish.days) wish.weekdays = []
      }
      form(old)
    }
    const partsOf = (index: number) =>
      h(
        'fieldset',
        {},
        h('legend', {}, `第 ${index + 1} 天练什么`),
        ...(Object.keys(PARTS) as Part[]).map((part) => {
          const has = wish.parts[index].includes(part)
          const toggle = () => {
            const now = has ? wish.parts[index].filter((p) => p !== part) : [...wish.parts[index], part]
            // In the usual order, big muscles first.
            const sorted = (Object.keys(PARTS) as Part[]).filter((p) => now.includes(p))
            choose({ parts: wish.parts.map((p, i) => (i === index ? sorted : p)) })
          }
          return h('button', { type: 'button', ariaPressed: String(has), data: { part }, onclick: toggle }, PARTS[part].label)
        }),
      )
    const empty = wish.style === 'custom' && wish.parts.slice(0, wish.days).some((p) => !p.length)
    const preview = empty ? null : generate(wish, (name) => byEnglish.get(name), paceFor())
    const about: Record<Style, string> = {
      auto: '按你的天数，选最容易做到“每块肌肉每周 2 次、中间休息够”的分法：2–3 天练全身，4 天上下肢分开，5 天混合，6 天推拉腿。',
      parts: '每次集中练一两个部位。总组数一样时，和全身练的增肌效果差不多。',
      full: '每次把全身练一遍。每周 2–3 天最合适，隔天练正好休息够。',
      half: '上半身和下半身轮流练。每周 4 天最合适，每块肌肉隔 2–3 天再练。',
      ppl: '推（胸、肩、三头）、拉（背、二头）、腿轮流练。每周 6 天时，每块肌肉正好练 2 次。',
      custom: '自己决定每天练哪些部位，可以多选。下面会对照研究，告诉你哪里要注意。',
    }
    const top = root.scrollTop
    draw(
      h('button', { className: 'plain back', onclick: openLibrary }, '先看看 3D 动作库 ›'),
      h('h1', {}, '制定训练计划'),
      h('p', { className: 'quiet' }, '选好下面几项，自动排出 6 周计划。每个动作都能看 3D 演示，也能换。'),
      pick<Goal>('目标', 'goal', Object.entries(GOALS) as [Goal, string][]),
      pick<number>('每周练几天', 'days', [2, 3, 4, 5, 6].map((n) => [n, `${n} 天`])),
      pick<Style>('怎么分', 'style', (Object.entries(STYLES) as [Style, string][]).filter(([s]) => s !== 'ppl' || wish.days > 2)),
      h('p', { className: 'quiet' }, about[wish.style]),
      ...(wish.style === 'custom' ? wish.parts.slice(0, wish.days).map((_, i) => partsOf(i)) : []),
      ['parts', 'ppl', 'half', 'custom'].includes(wish.style) &&
        h(
          'fieldset',
          {},
          h('legend', {}, '一周只练到 1 次的大肌群和核心'),
          ...[true, false].map((v) => h('button', { type: 'button', ariaPressed: String(wish.twice === v), data: { twice: String(v) }, onclick: () => choose({ twice: v }) }, v ? '另一天补 1 个动作（推荐）' : '不补')),
        ),
      pick<Gear>('有什么器械', 'gear', Object.entries(GEAR) as [Gear, string][]),
      pick<Level>('训练经验', 'level', Object.entries(LEVEL) as [Level, string][]),
      pick<number>('每次能练多久', 'time', [[45, '45 分钟以内'], [60, '1 小时左右'], [90, '1 个半小时']]),
      pick<string>('平时睡多久', 'sleep', [['good', '7 小时左右或更多'], ['poor', '经常不到 6 小时']]),
      h(
        'fieldset',
        {},
        h('legend', {}, `哪 ${wish.days} 天方便练（可以不选）`),
        ...[1, 2, 3, 4, 5, 6, 0].map((w) => {
          const has = wish.weekdays.includes(w)
          return h('button', { type: 'button', ariaPressed: String(has), disabled: !has && wish.weekdays.length >= wish.days, data: { weekday: String(w) }, onclick: () => choose({ weekdays: has ? wish.weekdays.filter((x) => x !== w) : [...wish.weekdays, w] }) }, `周${'日一二三四五六'[w]}`)
        }),
      ),
      h('p', { className: 'quiet' }, wish.weekdays.length && wish.weekdays.length < wish.days ? `还要选 ${wish.days - wish.weekdays.length} 天。` : wish.weekdays.length ? '会在这几天里，把同一块肌肉尽量隔开。' : '不选就自动安排，把休息日均匀插进去。'),
      wish.level === 'new' && wish.days > 4 && h('p', { className: 'hint' }, '新手每周练 3 天通常就够了，恢复也更充分。'),
      wish.goal === 'fat' && h('p', { className: 'hint' }, '减脂主要靠饮食。力量训练帮你在减脂时保住肌肉，所以练法和增肌一样，不用刻意多做次数。另外建议每周做 150 分钟以上的中等强度有氧，比如快走。'),
      empty && h('p', { className: 'hint' }, '每天至少选一个部位。'),
      preview && h('h3', {}, '这样安排'),
      preview && h('ol', { className: 'plain-list' }, ...preview.days.map((d) => h('li', {}, `${d.name}，约 ${minutes(d.exercises, (e) => e.maxSets)} 分钟以内`))),
      preview && weekCard(preview),
      preview && checkCard(preview, preview.weekdays ?? [], true),
      h('button', { id: 'make', className: 'main', disabled: empty, onclick: () => void make() }, '生成计划'),
      old ? h('button', { className: 'plain', onclick: () => void home() }, '取消') : null,
      old ? h('p', { className: 'quiet' }, '新计划会替换当前计划，训练记录会保留。') : null,
      h('p', { className: 'quiet' }, '计划按固定规则生成，不能代替教练或医生。有伤病、心血管问题或怀孕，先问医生。训练中胸痛、头晕或关节刺痛，请立刻停下。'),
      old ? null : offline(),
      old ? null : backup(),
    )
    root.scrollTop = top
  }

  /** What the log says about recovery, or else the sleep. */
  const paceFor = (): Pace => (wish.sleep === 'poor' ? 'slow' : speed)

  async function make() {
    const program = generate(wish, (name) => byEnglish.get(name), paceFor())
    await db.transaction('rw', db.programs, async () => {
      await db.programs.where({ status: 'active' }).modify({ status: 'done' })
      await db.programs.add(program)
    })
    void navigator.storage?.persist?.()
    remember('wish', JSON.stringify(wish))
    await home()
  }

  async function train(program: Program, week: number, dayIndex: number) {
    unlockSound()
    keepAwake(true)
    let current = await findOrCreateSession(program, week, dayIndex, english)
    if (current.finished) {
      // The same day again: a fresh workout beside the finished one.
      const fresh: Session = { ...structuredClone(current), date: new Date().toISOString(), finished: false }
      delete fresh.id
      fresh.exercises = await Promise.all(program.days[dayIndex].exercises.map((e) => logFor(e, english(e.id), setsForWeek(e, week, program.weeks))))
      fresh.id = await db.sessions.add(fresh)
      current = fresh
    }
    if (!current.check && !skipped.has(current.id!) && !current.exercises.some((e) => e.sets.some((x) => x.done))) return checkIn(program, current)
    session = current
    drawSession(program)
  }

  /** Asks how the person feels, and makes the workout smaller when needed. */
  function checkIn(program: Program, current: Session) {
    const check: Check = { sleep: 0, sore: 0, energy: 0 }
    const dialog = h('dialog', { className: 'tall', id: 'checkin' })
    const start = async (cut: (n: number) => number) => {
      for (const e of current.exercises) e.sets.length = Math.max(1, cut(e.sets.length))
      current.check = check
      await db.sessions.put(current)
      dialog.close()
      session = current
      drawSession(program)
    }
    const rest = async () => {
      await db.sessions.delete(current.id!)
      dialog.close()
      keepAwake(false)
      await home()
      note('好，今天休息。明天再来看看。')
    }
    const row = (title: string, key: keyof Check, labels: string[]) => {
      const buttons = labels.map((label, n) =>
        h('button', { type: 'button', ariaPressed: String(n === 0), data: { [key]: String(n) }, onclick: () => ((check[key] = n), buttons.forEach((b, i) => b.setAttribute('aria-pressed', String(i === n))), advise()) }, label),
      )
      return h('fieldset', {}, h('legend', {}, title), ...buttons)
    }
    const advice = h('div', { className: 'steps' })
    const advise = () => {
      const v = verdict(check)
      const text = { go: '状态不错，按计划练。', less: '有点累。今天每个动作少做 1 组，离做不动也多留一点余力。', rest: '今天更适合休息。非要练的话，组数减半，用轻一点的重量。' }[v]
      advice.replaceChildren(
        h('p', { className: v === 'go' ? 'hint good' : 'hint' }, text),
        v === 'rest' ? h('button', { className: 'main', id: 'restday', onclick: () => void rest() }, '今天休息') : '',
        h('button', { className: v === 'rest' ? '' : 'main', id: 'go', onclick: () => void start(v === 'go' ? (n) => n : v === 'less' ? (n) => n - 1 : (n) => Math.ceil(n / 2)) }, v === 'rest' ? '减半练' : '开始'),
      )
    }
    advise()
    dialog.append(
      h('h2', {}, '练之前，感觉怎么样？'),
      row('昨晚睡得', 'sleep', ['好', '一般', '很差']),
      row('今天要练的肌肉', 'sore', ['不酸', '有点酸', '很酸，动作受影响']),
      row('精神', 'energy', ['好', '一般', '很累']),
      advice,
      h('button', { className: 'plain', onclick: () => (skipped.add(current.id!), dialog.close(), (session = current), drawSession(program)) }, '不回答，按计划练'),
    )
    ask(dialog)
  }

  const save = () => (session ? db.sessions.put(session) : undefined)

  function drawSession(program: Program) {
    const s = session!
    const top = root.scrollTop
    draw(
      h('button', { className: 'plain back', onclick: () => void home() }, '‹ 返回计划'),
      h('h1', {}, program.days[s.dayIndex].name),
      h('p', { className: 'quiet' }, `第 ${s.week} 周 · 每组结束时，感觉还能再做 ${spare(program, s.week) + (s.check && verdict(s.check) !== 'go' ? 1 : 0)} 次左右就停`),
      h('p', { className: 'hint' }, '正式组之前，先用很轻的重量热身 1–2 组。'),
      ...s.exercises.map((_, i) => exerciseCard(program, i)),
      h('button', { id: 'finish', className: 'main', onclick: () => void finish() }, '完成训练'),
    )
    root.scrollTop = top
  }

  function exerciseCard(program: Program, index: number) {
    const s = session!
    const e = s.exercises[index]
    const body = isBodyweight(english(e.id))
    const again = () => drawSession(program)
    return h(
      'section',
      { className: 'card work' },
      h('h2', {}, e.name),
      h('p', { className: 'quiet' }, `${e.repMin}–${e.repMax} 次 · 休息 ${e.rest} 秒`),
      h('p', {}, e.note),
      e.previous.length > 0 && h('p', { className: 'quiet' }, `上次：${e.previous.map(setText).join('，')}`),
      h('div', { className: 'tools' }, h('button', { onclick: () => openExercise(e.id) }, '看 3D 动作'), h('button', { onclick: () => swap(program, index) }, '换动作')),
      h('div', { className: 'set head' }, h('span', {}, '组'), h('span', {}, body ? '负重 kg' : '重量 kg'), h('span', {}, '次数'), h('span', {}, '完成')),
      ...e.sets.map((set, n) => {
        const weight = number(set.weight, body ? '自重' : '—', 'decimal', (v) => ((set.weight = v), void save()))
        const reps = number(set.reps, String(e.targetReps), 'numeric', (v) => ((set.reps = v), void save()))
        weight.ariaLabel = `${e.name} 第 ${n + 1} 组重量`
        reps.ariaLabel = `${e.name} 第 ${n + 1} 组次数`
        return h(
          'div',
          { className: `set${set.done ? ' done' : ''}` },
          h('span', {}, String(n + 1)),
          weight,
          reps,
          h('button', {
            ariaLabel: `${e.name} 第 ${n + 1} 组完成`,
            ariaPressed: String(set.done),
            textContent: '✓',
            onclick: () => {
              if (!set.done && set.weight === null && !body) {
                weight.focus()
                weight.classList.add('missing')
                return
              }
              set.done = !set.done
              if (set.done) {
                set.reps ??= e.targetReps
                // The next set starts with the same weight.
                const following = e.sets[n + 1]
                if (following && !following.done && following.weight === null) following.weight = set.weight
                rest(e.rest)
              }
              void save()
              again()
            },
          }),
        )
      }),
      h(
        'div',
        { className: 'tools' },
        h('button', { onclick: () => (e.sets.push({ weight: e.sets.at(-1)?.weight ?? e.targetWeight, reps: null, rir: null, done: false }), void save(), again()) }, '加一组'),
        e.sets.length > 1 && h('button', { onclick: () => (e.sets.pop(), void save(), again()) }, '减一组'),
      ),
    )
  }

  function swap(program: Program, index: number) {
    const s = session!
    const e = s.exercises[index]
    const taken = new Set(s.exercises.map((x) => x.id))
    const names = (['gym', 'dumbbell', 'body'] as Gear[]).flatMap((gear) => choices(e.slot, { gear, level: 'some' }))
    const options = [...new Set(names)].map((n) => byEnglish.get(n)).filter((x): x is Entry => x !== undefined && !taken.has(x.id))
    const dialog = h('dialog', {})
    const change = async (to: Entry) => {
      const base: Exercise = { id: to.id, name: to.name, slot: e.slot, startSets: e.startSets, maxSets: e.maxSets, repMin: e.repMin, repMax: e.repMax, rest: e.rest }
      if (isBodyweight(to.english) !== isBodyweight(english(e.id))) Object.assign(base, shape(e.slot, { ...wish, gear: isBodyweight(to.english) ? 'body' : 'gym' }))
      s.exercises[index] = await logFor(base, to.english, e.sets.length, s.id)
      const place = program.days[s.dayIndex].exercises.findIndex((x) => x.id === e.id)
      if (place >= 0) program.days[s.dayIndex].exercises[place] = base
      await db.programs.put(program)
      await save()
      dialog.close()
      drawSession(program)
    }
    dialog.append(
      h('h2', {}, `换掉「${e.name}」`),
      h('p', { className: 'quiet' }, `同样练${SLOTS[e.slot].label}的动作，之后的训练也会一起换。`),
      ...options.map((o) => h('button', { onclick: () => void change(o) }, o.name)),
      h('button', { className: 'plain', onclick: () => dialog.close() }, '取消'),
    )
    ask(dialog)
  }

  async function backupFile() {
    const text = JSON.stringify({
      app: 'fit3d',
      programs: await db.programs.toArray(),
      sessions: await db.sessions.toArray(),
      eaten: await db.eaten.toArray(),
      foods: await db.foods.toArray(),
      weights: await db.weights.toArray(),
      // The key of the photo service stays on the phone.
      diet: remembered('diet'),
    })
    return new File([text], `健身备份-${new Date().toLocaleDateString('sv')}.json`, { type: 'application/json' })
  }

  /** After a workout, when the last backup is too old. */
  async function backupIfDue() {
    const every = remembered('every') || 'week'
    const last = Date.parse(remembered('backup'))
    if (every === 'never' || (every === 'week' && Date.now() - last < 6.5 * 86_400_000)) return
    const file = await backupFile()
    if (!APPLE) {
      await deliver(file)
      note('备份已开始下载，在手机的“下载”文件夹里')
      return
    }
    const dialog = h('dialog', {})
    const go = async () => {
      if (await deliver(file)) {
        dialog.close()
        await home()
      }
    }
    dialog.append(
      h('h2', {}, '训练完成，备份一下？'),
      h('p', {}, '点下面的按钮，再选“存储到文件”，建议存到 iCloud 云盘。'),
      h('button', { className: 'main', data: { backup: '' }, onclick: () => void go() }, '保存备份'),
      h('button', { className: 'plain', onclick: () => dialog.close() }, '这次不用'),
    )
    ask(dialog)
  }

  async function finish() {
    const s = session!
    const done = s.exercises.flatMap((e) => e.sets).filter((x) => x.done).length
    const all = s.exercises.flatMap((e) => e.sets).length
    const end = async () => {
      s.finished = true
      await save()
      rest(0)
      await backupIfDue()
      await home()
    }
    if (done === all) return end()
    const dialog = h('dialog', {})
    dialog.append(
      h('h2', {}, done ? `还有 ${all - done} 组没打勾` : '还没有完成任何一组'),
      done ? h('button', { className: 'main', onclick: () => (dialog.close(), void end()) }, '就到这里，完成训练') : h('p', {}, '做完一组后，点右边的 ✓ 记录。'),
      h('button', { className: 'plain', onclick: () => dialog.close() }, '继续练'),
    )
    ask(dialog)
  }

  /** The packs with the exercises of the plan. */
  const packsOf = (program?: Program) => new Set((program?.days ?? []).flatMap((d) => d.exercises.map((e) => Math.floor(entries.findIndex((x) => x.id === e.id) / 6))))
  const sexNow = () => (document.querySelector('[data-sex=female][aria-pressed=true]') ? 'female' : 'male')

  function offline(program?: Program) {
    const status = h('p', { className: 'quiet' }, '正在检查…')
    const box = h('section', { className: 'card' }, h('h2', {}, '离线下载（可选）'), status)
    const buttons = () => box.querySelectorAll('button')
    const show = async () => {
      if (loading) {
        // The box is drawn again while a download goes on.
        const button = h('button', { disabled: true }, loading.text)
        loading.tell = (text) => (button.textContent = text)
        loading.end = () => void show()
        status.textContent = '下载时请保持这个页面打开。'
        buttons().forEach((b) => b.remove())
        return box.append(button)
      }
      const sex = sexNow()
      const packs = packsOf(program)
      const state = await offlineState(sex, packs)
      if (!state) return void (status.textContent = '这个浏览器不支持离线。苹果手机请用 Safari，安卓手机请用 Chrome 打开。')
      status.textContent = failed ? '下载中断了。已经下好的会保留，再点一次可以继续。' : '不下载也能用：联网时点到哪个动作，就加载哪个，每个约 1–2 MB。健身房信号不好时，再提前下载，只下计划里的就够了。'
      buttons().forEach((b) => b.remove())
      const who = sex === 'female' ? '女模型' : '男模型'
      const add = (key: string, label: string, part: { missing: number; size: number }, of: 'male' | 'female', only?: Set<number>) => {
        const button = h('button', { disabled: !part.missing, data: { offline: key } }, part.missing ? `下载${label}（约 ${part.size} MB）` : `${label}已下载 ✓`)
        if (key === 'plan') button.className = part.missing ? 'main' : ''
        button.onclick = async () => {
          const job = { text: `${label}下载中 0%`, tell: (_: string) => {}, end: () => {} }
          loading = job
          failed = false
          await show()
          try {
            await downloadAll(of, (done) => job.tell((job.text = `${label}下载中 ${Math.floor(done * 100)}%`)), only)
          } catch {
            failed = true
          }
          loading = null
          job.end()
        }
        box.append(button)
      }
      if (state.plan) add('plan', `计划里的动作 · ${who}`, state.plan, sex, packs)
      add('male', '全部动作 · 男模型', state.male, 'male')
      add('female', '全部动作 · 女模型', state.female, 'female')
      if (state.kept) {
        const confirmRemoval = () => {
          const dialog = h('dialog', {})
          const remove = async () => {
            await removeAll()
            dialog.close()
            await show()
          }
          dialog.append(
            h('h2', {}, '删除已下载的模型？'),
            h('p', {}, `会腾出约 ${state.kept} MB。训练计划和记录不会删除，联网时仍然可以看 3D 动作。`),
            h('button', { className: 'main', onclick: () => void remove() }, '删除'),
            h('button', { className: 'plain', onclick: () => dialog.close() }, '取消'),
          )
          ask(dialog)
        }
        box.append(h('button', { className: 'plain', data: { remove: '' }, onclick: confirmRemoval }, `删除已下载的模型（${state.kept} MB）`))
      }
    }
    void show().catch(() => (status.textContent = '暂时无法检查离线数据。'))
    return box
  }

  function backup() {
    const file = h('input', { type: 'file', accept: '.json,application/json', hidden: true, ariaLabel: '选择备份文件' })
    const status = h('p', { className: 'quiet' }, '计划、训练和饮食记录只存在这台手机的这个浏览器里。有了备份文件，换手机或数据丢了都能恢复。')
    file.onchange = async () => {
      try {
        const data = JSON.parse(await file.files![0].text())
        if (data.app !== 'fit3d' || !Array.isArray(data.programs) || !Array.isArray(data.sessions)) throw new Error('format')
        for (const p of data.programs as Program[]) if (!Array.isArray(p.days) || !p.days.every((d) => Array.isArray(d.exercises))) throw new Error('format')
        for (const s of data.sessions as Session[]) if (!Array.isArray(s.exercises) || !s.exercises.every((e) => Array.isArray(e.sets) && e.slot in SLOTS)) throw new Error('format')
        const nutrients = (x: Record<string, unknown>) => ['kcal', 'protein', 'carbs', 'fat', 'grams'].every((k) => Number.isFinite(x[k]))
        for (const key of ['eaten', 'foods', 'weights']) if (data[key] !== undefined && !Array.isArray(data[key])) throw new Error('format')
        if (!(data.eaten ?? []).every((x: Record<string, unknown>) => typeof x.date === 'string' && typeof x.name === 'string' && nutrients(x))) throw new Error('format')
        if (!(data.foods ?? []).every((x: { name: unknown; per100: unknown }) => typeof x.name === 'string' && Array.isArray(x.per100) && x.per100.length === 4 && x.per100.every(Number.isFinite))) throw new Error('format')
        if (!(data.weights ?? []).every((x: { date: unknown; kg: unknown }) => typeof x.date === 'string' && Number.isFinite(x.kg))) throw new Error('format')
        const dialog = h('dialog', {})
        const replace = async () => {
          await db.transaction('rw', [db.programs, db.sessions, db.eaten, db.foods, db.weights], async () => {
            await db.programs.clear()
            await db.sessions.clear()
            await db.programs.bulkAdd(data.programs)
            await db.sessions.bulkAdd(data.sessions)
            // Older backups have no food in them: then what is on the phone stays.
            for (const key of ['eaten', 'foods', 'weights'] as const) {
              if (!data[key]) continue
              await db.table(key).clear()
              await db.table(key).bulkAdd(data[key])
            }
          })
          if (typeof data.diet === 'string' && data.diet) remember('diet', data.diet)
          dispatchEvent(new Event('restored'))
          dialog.close()
          await home()
        }
        dialog.append(h('h2', {}, '用备份替换现有数据？'), h('p', {}, `备份里有 ${data.sessions.length} 次训练。这台手机上现有的计划和记录会被覆盖。`), h('button', { className: 'main', onclick: () => void replace() }, '替换'), h('button', { className: 'plain', onclick: () => dialog.close() }, '取消'))
        ask(dialog)
      } catch {
        status.textContent = '这不是有效的备份文件，没有改动任何数据。'
      }
      file.value = ''
    }
    const last = remembered('backup')
    const every = remembered('every') || 'week'
    const options = Object.entries(EVERY).map(([key, label]) =>
      h('button', {
        ariaPressed: String(key === every),
        data: { every: key },
        onclick: (event) => {
          remember('every', key)
          const buttons = (event.currentTarget as HTMLElement).parentElement!.querySelectorAll('button')
          buttons.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.every === key)))
        },
      }, label),
    )
    const save = async () => {
      if (await deliver(await backupFile())) when.textContent = '上次备份：刚刚'
    }
    const when = h('p', {}, last ? `上次备份：${day(last)}` : '还没有备份过')
    return h(
      'section',
      { className: 'card' },
      h('h2', {}, '备份'),
      status,
      when,
      h('fieldset', {}, h('legend', {}, APPLE ? '练完后提醒我备份' : '练完后自动备份'), ...options),
      h('p', { className: 'quiet' }, APPLE ? '苹果手机不让网页自己存文件，所以练完会弹出提示，选“存储到文件”就行。' : '备份会下载到手机的“下载”文件夹。'),
      h('button', { onclick: () => void save() }, '现在备份'),
      h('button', { onclick: () => file.click() }, '用备份恢复'),
      file,
    )
  }

  try {
    const old = JSON.parse(localStorage.getItem('wish') ?? 'null')
    if (old && old.goal in GOALS && old.gear in GEAR && old.level in LEVEL && old.days >= 2 && old.days <= 6) {
      const parts = Array.isArray(old.parts) && old.parts.length >= old.days && old.parts.every((d: unknown) => Array.isArray(d) && d.every((p) => p in PARTS))
      const kept = Array.isArray(old.weekdays) && old.weekdays.length <= old.days && old.weekdays.every((w: unknown) => Number.isInteger(w) && (w as number) >= 0 && (w as number) < 7)
      Object.assign(old, { time: [45, 60, 90].includes(old.time) ? old.time : 60, sleep: old.sleep === 'poor' ? 'poor' : 'good', twice: old.twice !== false, weekdays: kept ? old.weekdays : [] })
      wish = { ...wish, ...old, style: old.style in STYLES ? old.style : 'auto', parts: parts ? old.parts : suggestedParts(old.days) }
    }
  } catch {
    // Start with the usual choices.
  }
  home().catch(() => draw(h('h1', {}, '训练计划'), h('p', {}, '这个浏览器不能保存数据，计划功能用不了。请关闭无痕模式，或换用 Safari（苹果）、Chrome（安卓）打开。')))
}

/** "今天", "明天" or "周三（12月30日）". */
const dayName = (date: string, now: string) => {
  const ahead = between(now, date)
  return ahead === 0 ? '今天' : ahead === 1 ? '明天' : `周${'日一二三四五六'[new Date(`${date}T12:00:00`).getDay()]}（${day(`${date}T12:00:00`)}）`
}
const setText = (s: SetLog) => (s.weight ? `${s.weight} kg × ${s.reps ?? 0}` : `${s.reps ?? 0} 次`)

const EVERY = { each: '每次', week: '每周一次', never: '关闭' }
export const APPLE = /iPhone|iPad|iPod/.test(navigator.userAgent) || (/Macintosh/.test(navigator.userAgent) && navigator.maxTouchPoints > 1)

/** Gives the file to the phone. False when the person closed the sheet without saving. */
async function deliver(file: File) {
  if (APPLE && navigator.canShare?.({ files: [file] })) {
    try {
      await navigator.share({ files: [file] })
    } catch {
      return false
    }
  } else {
    const link = h('a', { href: URL.createObjectURL(file), download: file.name })
    document.body.append(link)
    link.click()
    link.remove()
    setTimeout(() => URL.revokeObjectURL(link.href), 60_000)
  }
  remember('backup', new Date().toISOString())
  return true
}

export function note(text: string) {
  const box = h('p', { className: 'note', role: 'status' }, text)
  document.body.append(box)
  setTimeout(() => box.remove(), 6000)
}

export function remembered(key: string) {
  try {
    return localStorage.getItem(key) ?? ''
  } catch {
    return ''
  }
}

export function remember(key: string, value: string) {
  try {
    localStorage.setItem(key, value)
  } catch {
    // Private windows may not keep anything.
  }
}

function number(value: number | null, placeholder: string, inputMode: string, change: (value: number | null) => void) {
  const input = h('input', { type: 'text', inputMode, placeholder, value: value === null ? '' : String(value), autocomplete: 'off' })
  input.oninput = () => {
    const n = parseFloat(input.value.replace(/[,，。]/g, '.'))
    input.classList.remove('missing')
    change(Number.isFinite(n) && n >= 0 && n < 1000 ? n : null)
  }
  input.onfocus = () => input.select()
  return input
}

export function ask(dialog: HTMLDialogElement) {
  dialog.onclose = () => dialog.remove()
  document.body.append(dialog)
  dialog.showModal()
}

// The break between sets.
let end = 0
let total = 0
let ticker = 0
let audio: AudioContext | undefined
let lock: WakeLockSentinel | null = null
let awake = false

function unlockSound() {
  // Safari only allows sound that starts from a touch.
  audio ??= 'AudioContext' in window ? new AudioContext() : undefined
  void audio?.resume()
}

function beep() {
  if (!audio) return
  for (const at of [0, 0.25, 0.5]) {
    const tone = audio.createOscillator()
    const gain = audio.createGain()
    tone.frequency.value = 880
    gain.gain.value = 0.25
    tone.connect(gain).connect(audio.destination)
    tone.start(audio.currentTime + at)
    tone.stop(audio.currentTime + at + 0.15)
  }
  navigator.vibrate?.([200, 100, 200])
}

function rest(seconds: number) {
  clearInterval(ticker)
  end = Date.now() + seconds * 1000
  total = seconds
  $('rest').hidden = seconds <= 0
  if (seconds <= 0) return
  unlockSound()
  tick()
  ticker = window.setInterval(tick, 250)
}

function tick() {
  const left = Math.ceil((end - Date.now()) / 1000)
  if (left <= 0) {
    clearInterval(ticker)
    $('left').textContent = '休息结束，开始下一组'
    $('rest').style.setProperty('--rest', '100%')
    // Not long after the end, for example when the phone was locked.
    if (left > -3) beep()
    ticker = window.setTimeout(() => ($('rest').hidden = true), 6000)
    return
  }
  $('left').textContent = `休息 ${Math.floor(left / 60)}:${String(left % 60).padStart(2, '0')}`
  $('rest').style.setProperty('--rest', `${100 * (1 - left / total)}%`)
}

export function bindRest() {
  $('more').onclick = () => {
    if (end < Date.now()) return rest(30)
    end += 30_000
    total += 30
    tick()
  }
  $('skip').onclick = () => rest(0)
  document.addEventListener('visibilitychange', () => {
    if (!document.hidden && awake) keepAwake(true)
  })
}

function keepAwake(on: boolean) {
  awake = on
  if (!on) return void lock?.release().catch(() => undefined)
  navigator.wakeLock?.request('screen').then((l) => (lock = l)).catch(() => undefined)
}
