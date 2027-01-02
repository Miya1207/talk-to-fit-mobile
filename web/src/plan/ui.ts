import { soundFat } from '../diet/targets'
import { db, type Exercise, type ExerciseLog, type Program, type Session, type SetLog } from './db'
import { GENTLE, hardOn, loadLimits, SITES, type Limit, type Site } from '../body/pain'
import { askBody, type Move } from '../body/ui'
import { aiPlan, aiSettings } from '../coach/ui'
import { me } from '../me/ui'
import { loadMe, rulesFor } from '../me/rules'
import { loadTaken, SUPPLEMENTS, type Supplement } from '../diet/supplements'
import { carryOn, clashes, between, agenda, dateOf, layout, local, nextDay, plus, pace, tired, verdict, type Check, type Pace } from './recovery'
import { aim, choices, FOCUS, generate, GOALS, titleOf, hasFor, idOf, NAMES, isSport, SPORT, sportDays, SPORTS, SURE, minutes, PARTS, shape, SLOTS, STYLES, suggestedParts, type Focus, type Gear, type Goal, type Level, type Part, type Style, type Wish } from './generate'
import type { Sport } from './sports'
import { bestSet, estimated1RM, setsForWeek } from './progression'
import { coverage, ENOUGH, GROUPS, POWER, weekly, type Group } from './volume'
import { addDrop, adjust, breakAfter, canDrop, goalOf, hasDrop, lighter, pair, partner, plainSets, simple } from './methods'
import { startOf, amount, findOrCreateSession, freshSession, isBodyweight, KNOWN, logFor, nextWorkout, pastOf, prescribe, spare } from './training'
import { canDo, FIRST, isThing, needText, thingsOf, tiles, type Thing } from '../gear'
import { lang, locale, savedNames } from '../i18n'
import { STEPS } from '../steps'
import { importBox } from './import'
import { CARDIO, cardioFor, cardioMinutes, freeDay, ENOUGH_MINUTES, kindsFor, soundCardio, TIMES, type CardioKind, type CardioWish } from './cardio'
import { canCheck, CHECKED, openCheck } from '../check/ui'
import { warmFor } from './warm'
import { allSets, cheer, doneSets, nextUp, speak, summary, welcome } from './company'
import { daysOf, loadDraft, ownPlanner } from './own-ui'
import { exerciseOf, slotOf, type OwnDay } from './own'
import { favs, isFav, loadFavs, setFavs, star } from '../favs'
import { downloadAll, offlineState, removeAll } from './offline'

type Entry = Move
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

const day = (iso: string) => new Date(iso).toLocaleDateString(locale, { month: 'long', day: 'numeric' })
/** Days of the week, 0 is Sunday. */
export const WEEK = ['周日', '周一', '周二', '周三', '周四', '周五', '周六']
const SHORT = ['日', '一', '二', '三', '四', '五', '六']
const GEAR: Record<Gear, string> = { gym: '健身房', dumbbell: '只有哑铃', body: '徒手（最好有单杠）' }
const LEVEL: Record<Level, string> = { new: '新手（不到半年）', some: '有基础（半年到两年）', much: '老手（两年以上）' }

let loading: { text: string; tell: (text: string) => void; end: () => void } | null = null
let failed = false

export function startPlanner(entries: Entry[], openExercise: (id: string, mistake?: string) => void, openLibrary: () => void, openMe: () => void) {
  const root = $('plan')
  const byEnglish = new Map(entries.map((e) => [e.english, e]))
  const byId = new Map(entries.map((e) => [e.id, e]))
  const english = (id: string) => byId.get(id)?.english ?? ''
  let wish: Wish = { goal: 'muscle', gear: 'gym', level: 'new', days: 3, style: 'auto', parts: suggestedParts(3), time: 60, sleep: 'good', twice: true, weekdays: [] }
  let speed: Pace = 'normal'
  let cardio: CardioWish = { times: 2, kind: 'walk' }
  try {
    const c = JSON.parse(remembered('cardio') || 'null')
    if (c && TIMES.includes(c.times) && c.kind in CARDIO) cardio = c
  } catch {
    // Starts with the usual.
  }
  const find = (id: string) => byId.get(id)
  /** The things that plans can use. */
  const useful = new Set(NAMES.flatMap((n) => thingsOf(idOf(n))))
  const opened = new Set([FIRST])
  /** Workouts that the person started without the questions. */
  const skipped = new Set<number>()
  const limits = () => loadLimits(remembered('limits'))
  const rules = () => {
    const m = me()
    return m && rulesFor(m)
  }
  /** Kept exercises that a plan can use by itself: no stretches, no endurance, nothing that is only held or done at full speed. */
  const plannable = (e: Entry & { set?: string }) => !/^[qr]_/.test(e.set ?? '') && (!/^n_/.test(e.set ?? '') || POWER.has(slotOf(e))) && !/hold|hang\b|plank|isometric|stretch/i.test(e.english)
  const likedSlots = () => {
    const slots: Record<string, string[]> = {}
    for (const e of favs().flatMap((id) => byId.get(id) ?? [])) if (plannable(e)) (slots[slotOf(e)] ??= []).push(e.english)
    return Object.keys(slots).length ? slots : undefined
  }
  /** The wish, without what hurts right now and within what suits this person. */
  const wanted = (): Wish => {
    const r = rules()
    const own = me()?.conditions.includes('bones') ? (['lowback', 'neck'] as Site[]) : []
    return {
      ...wish,
      avoid: [...new Set([...limits().map((l) => l.site), ...own])],
      hurt: limits().flatMap((l) => l.moves ?? []),
      ...(r && { level: r.level ?? wish.level, sleep: me()!.sleep, soft: r.soft, calm: r.calm, light: r.light, careful: r.careful, minRep: r.minRep, goal: r.noFat && wish.goal === 'fat' ? 'muscle' : wish.goal }),
      focus: noCardio() ? undefined : wish.focus,
      liked: likedSlots(),
    }
  }
  let session: Session | null = null

  function draw(...children: Child[]) {
    root.replaceChildren(h('div', { className: 'page' }, ...children))
    root.scrollTop = 0
  }

  const active = () => db.programs.where({ status: 'active' }).last()

  /** The day that the page shows. */
  let drawn = local()
  async function home() {
    session = null
    keepAwake(false)
    const program = await active()
    // Nobody pressed the button at the end: what was done on an earlier day counts.
    const left = (await db.sessions.toArray()).filter((s) => !s.finished && doneSets(s) > 0 && dateOf(s, new Date()) !== s.date && local(s.date) < local())
    for (const s of left) await db.sessions.update(s.id!, { finished: true })
    if (left.length) note('上次的训练没点“完成训练”，已经自动记为完成。日期不对可以在“最近的训练”里改。')
    drawn = local()
    await countOften()
    const every = await db.sessions.toArray()
    const learned = pace(every, me()?.sleep ?? program?.sleep ?? wish.sleep)
    speed = learned.pace
    if (!program) {
      remember('next', '')
      dispatchEvent(new Event('trained'))
      return form()
    }
    const sessions = await db.sessions.where({ programId: program.id }).toArray()
    if (!program.from && !sessions.some((s) => s.finished || doneSets(s))) {
      const chosen = wish.weekdays.length === program.days.length && wish.weekdays.every((d) => program.weekdays?.includes(d))
      const on = carryOn(program, every, find, program.own && !loose(program) ? 'fixed' : chosen && !program.own ? 'chosen' : 'free')
      if (on) {
        Object.assign(program, on)
        if (program.cardio) Object.assign(program, { cardio: withCardio(program).cardio })
        await db.programs.put(program)
      }
    }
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
            h('h2', {}, `第 ${next.dayIndex + 1} 天　${today.name}`),
            h('p', {}, `${today.exercises.length} 个动作，约 ${minutes(today.exercises, (e) => setsForWeek(e, next.week, program.weeks))} 分钟`),
            wait && h('p', { className: 'told' }, when.waiting.length ? `${when.waiting.map((g) => GROUPS[g].label).join('、')}还在恢复，等到那天再练更好。` : trained ? '接下来好好吃饭，睡够觉。' : '休息日可以散散步、拉伸，睡够觉，蛋白质照常吃。'),
            startOf(program) > 0 && !finished.length && !open && h('p', { className: 'told' }, `换计划之前刚练过差不多的，所以接着从第 ${next.dayIndex + 1} 天开始。`),
            h('button', { id: 'start', className: wait ? '' : 'main', onclick: () => void train(program, next.week, next.dayIndex) }, open ? '继续训练' : wait ? '今天就想练' : '开始训练'),
            startOf(program) > 0 && !finished.length && !open && h('button', { id: 'from-first', onclick: () => void fromFirst(program) }, '还是从第 1 天开始'),
          )
        : h('button', { className: 'main', onclick: () => form() }, '制定下一个计划'),
      ...limits().map((l) => painCard(program, l, now)),
      weekCard(program, { every, done: await db.cardio.toArray(), coming: comingDays(program, sessions, every, open, reserve, now), now }),
      await cardioCard(program, next?.week ?? program.weeks, now),
      h('section', { className: 'card' }, h('h2', {}, '拍视频检查动作', h('small', { className: 'tag' }, '试用')), h('p', {}, `拍一段视频，看幅度够不够、有没有塌腰、膝盖内扣、身体晃这类问题。支持 ${CHECKED} 个动作，深蹲、弓步、俯卧撑、平板支撑、臀桥这些在家就能做。视频不上传。`), h('button', { id: 'open-check', onclick: () => openCheck(entries, openExercise, 'bodyweight-squat') }, '拍视频检查')),
      recoveryCard(ready, learned, now, every),
      h('h3', {}, '本计划的训练日'),
      !me() && h('div', { className: 'hint' }, h('p', {}, '新功能：先说说你的身体情况，计划会更适合你。'), h('button', { id: 'tell', onclick: openMe }, '填写我的情况')),
      rules()?.stop ? h('p', { className: 'hint alarm' }, `${rules()!.stop!.text}在那之前，先不要照这份计划练。`) : null,
      me() && !rules()?.stop && program.goal && !program.own && remembered('rules') !== mark() ? h('p', { className: 'hint', id: 'changed' }, '这份计划还没有按你现在的身体情况调整。点下面的“重新制定计划”就能更新，训练记录会保留。') : null,
      !program.goal && h('p', { className: 'hint' }, '训练规则已经按研究更新。你现在的计划是旧规则生成的，点下面的“重新制定计划”就能用新规则，训练记录会保留。'),
      ...program.days.map((_, i) => dayCard(program, i, next?.week ?? program.weeks, every)),
      checkCard(program, program.weekdays ?? []),
      volumeCard(program),
      isSport(program.goal ?? 'muscle') && (await testsCard()),
      progressCard(every),
      await history(),
      h('button', { id: 'wrong', onclick: () => trouble(null, program) }, '哪里疼、哪里发力不对'),
      h('button', { id: 'edit-plan', onclick: () => own(program, program) }, program.own ? '修改我的计划' : '在这份计划上自己改'),
      h('button', { onclick: () => form(program) }, '重新制定计划 / 换部位'),
      offline(program),
      h('button', { className: 'plain', onclick: () => aiSettings() }, 'AI 设置'),
      backup(),
    )
  }

  /** Older plans do not say it, but those began on the day they were made. */
  const loose = (p: Program) => p.loose ?? p.weekdays?.[0] === new Date(p.createdAt).getDay()

  /** The plan begins with its first day after all, today. */
  async function fromFirst(program: Program) {
    program.from = { day: 0, date: '' }
    if (program.weekdays && (!program.own || loose(program))) {
      const turn = new Date().getDay() - program.weekdays[0] + 7
      program.weekdays = program.weekdays.map((w) => (w + turn) % 7)
      if (program.cardio) program.cardio = withCardio(program).cardio
    }
    await db.programs.put(program)
    await home()
  }

  /** A tap on a day: say what was trained, or put a workout on the day it belongs to. */
  async function tick(program: Program, date: string) {
    const every = (await db.sessions.toArray()).filter((s) => s.finished)
    const programs = await db.programs.toArray()
    const nameOf = (s: Session) => programs.find((p) => p.id === s.programId)?.days[s.dayIndex]?.name ?? '训练'
    const here = every.filter((s) => local(s.date) === date)
    const near = every.filter((s) => local(s.date) !== date && Math.abs(between(local(s.date), date)) < 7).sort((a, b) => b.date.localeCompare(a.date))
    const title = (d: string) => (d === local() ? '今天' : `${WEEK[new Date(`${d}T12:00`).getDay()]}（${day(`${d}T12:00`)}）`)
    const dialog = h('dialog', { id: 'tick' })
    const end = async (text: string) => {
      dialog.close()
      const top = root.scrollTop
      await home()
      root.scrollTop = top
      note(text)
    }
    const at = date === local() ? new Date().toISOString() : new Date(`${date}T12:00:00`).toISOString()
    const move = async (s: Session) => {
      await db.sessions.update(s.id!, { date: at })
      await end('改好了，这一周和饮食也跟着更新了。')
    }
    const mark = async (index: number) => {
      const next = nextWorkout(program, await db.sessions.where({ programId: program.id }).toArray())
      const s = await freshSession(program, next?.week ?? program.weeks, index, english, false)
      for (const e of s.exercises) for (const x of e.sets) Object.assign(x, { done: true, reps: e.targetReps })
      await db.sessions.put({ ...s, date: at, finished: true, ticked: true })
      await end('打好勾了，后面几天和饮食也跟着更新了。')
    }
    const undo = async (s: Session) => {
      await db.sessions.delete(s.id!)
      await end('已经取消打勾。')
    }
    dialog.append(
      h('h2', {}, here.length ? `${title(date)}练了` : `${title(date)}练了什么？`),
      ...here.map((s) => h('div', { className: 'row' }, h('span', {}, `✓ ${nameOf(s)}`), !!s.ticked && h('button', { className: 'small', data: { undo: '' }, onclick: () => void undo(s) }, '取消打勾'))),
      ...(near.length ? [h('h3', {}, '日期记错了？移到这一天'), ...near.map((s) => h('button', { data: { move: String(s.id) }, onclick: () => void move(s) }, `${title(local(s.date))}的「${nameOf(s)}」`))] : []),
      h('h3', {}, here.length ? '还练了别的' : '直接打勾'),
      ...program.days.map((d, i) => h('button', { data: { mark: String(i) }, onclick: () => void mark(i) }, `第 ${i + 1} 天　${d.name}`)),
      h('p', { className: 'quiet' }, '直接打勾会当成按计划的组数和次数做完。想记下每组的重量，请点“练这一天”。'),
      h('button', { className: 'plain', onclick: () => dialog.close() }, '取消'),
    )
    ask(dialog)
  }

  const sunday = (now: string) => plus(now, (7 - new Date(`${now}T12:00`).getDay()) % 7)
  function comingDays(program: Program, sessions: Session[], every: Session[], open: Session | undefined, reserve: number, now: string) {
    if (!open) return agenda(program, sessions, every, find, reserve, speed, now, sunday(now))
    // The one that is going on belongs to today.
    const ended = (list: Session[]) => list.map((s) => (s.id === open.id ? { ...s, date: new Date().toISOString(), finished: true } : s))
    return agenda(program, ended(sessions), ended(every), find, reserve, speed, now, sunday(now)).set(now, open.dayIndex)
  }

  /** This week as it really goes: what was done, what moved, and what comes. */
  function thisWeek(program: Program, { every, done, coming, now }: { every: Session[]; done: { date: string }[]; coming: Map<string, number>; now: string }) {
    const week = Array.from({ length: 7 }, (_, i) => plus(sunday(now), i - 6))
    const made = local(program.createdAt)
    const trained = (d: string) => every.filter((s) => s.finished && local(s.date) === d)
    let owed = 0
    let moved = false
    const cells = week.map((d) => {
      const weekday = new Date(`${d}T12:00`).getDay()
      const there = trained(d)
      const slot = (d >= made || (startOf(program) > 0 && d >= program.from!.date)) && program.weekdays?.includes(weekday)
      if (slot) owed++
      owed -= there.length
      const lines: string[] = []
      let look = ''
      if (there.length) {
        look = 'did'
        const own = there.find((s) => s.programId === program.id)
        lines.push(own ? `第 ${own.dayIndex + 1} 天` : '训练', '✓')
      } else if (coming.has(d)) {
        look = 'on'
        lines.push(`第 ${coming.get(d)! + 1} 天`)
      } else if (d < now && slot && owed > 0) {
        look = 'late'
        moved = true
        lines.push('顺延')
      }
      const walked = done.some((x) => x.date === d)
      if (walked) lines.push(lines.length ? '＋有氧' : '有氧', '✓')
      else if (d >= now && program.cardio?.days.includes(weekday)) lines.push(lines.length ? '＋有氧' : '有氧')
      look ||= walked ? 'did' : lines.length ? 'move' : ''
      return h('button', { className: `${look}${d === now ? ' now' : ''}`, disabled: d > now, data: { date: d }, onclick: () => void tick(program, d) }, h('b', {}, SHORT[weekday]), ...(lines.length ? lines : ['休息']).map((l) => h('span', {}, l)))
    })
    return h(
      'section',
      { className: 'card' },
      h('h2', {}, '这一周'),
      h('div', { className: 'week' }, ...cells),
      h('p', { className: 'quiet' }, moved ? '没练成的那次已经往后顺延，后面几天也重新排了。点今天或之前的某一天，可以自己打勾或改正。' : '✓ 是练完的，会自动打。也可以点今天或之前的某一天，自己打勾或改正。'),
    )
  }

  function weekCard(program: Pick<Program, 'days' | 'weekdays' | 'cardio'>, real?: Parameters<typeof thisWeek>[1]) {
    if (real) return thisWeek(program as Program, real)
    const on = program.weekdays ?? []
    const move = program.cardio?.days ?? []
    const rests = [0, 1, 2, 3, 4, 5, 6].filter((d) => !on.includes(d) && !move.includes(d)).length
    return h(
      'section',
      { className: 'card' },
      h('h2', {}, '建议的一周'),
      h(
        'div',
        { className: 'week' },
        ...[1, 2, 3, 4, 5, 6, 0].map((w) => {
          const i = on.indexOf(w)
          return h('div', { className: `${i >= 0 ? 'on' : move.includes(w) ? 'move' : ''}${w === new Date().getDay() ? ' now' : ''}` }, h('b', {}, SHORT[w]), h('span', {}, i >= 0 ? `第 ${i + 1} 天` : move.includes(w) ? '有氧' : '休息'), i >= 0 && move.includes(w) && h('span', {}, '＋有氧'))
        }),
      ),
      h('p', { className: 'quiet' }, move.length ? `每周力量 ${on.length} 天、有氧 ${move.length} 次，完全休息 ${rests} 天。哪天没练成也没关系，力量训练会自动往后顺延。` : `每周练 ${on.length} 天，休息 ${rests} 天。哪天没练成也没关系，会自动往后顺延。`),
    )
  }

  const noCardio = () => Boolean(me()?.conditions.some((c) => c === 'eating' || c === 'noperiod'))
  const withCardio = (program: Program): Program => {
    const kinds = kindsFor(Boolean(rules()?.calm), wanted().avoid ?? [])
    const c = noCardio() ? undefined : cardioFor({ ...cardio, kind: kinds.includes(cardio.kind) ? cardio.kind : 'walk' }, program.weekdays ?? [], me()?.active ?? 'some')
    return c ? { ...program, cardio: c } : program
  }

  /** How often and what. */
  function cardioFields(change: () => void) {
    if (noCardio()) return []
    const set = (next: Partial<CardioWish>) => {
      cardio = { ...cardio, ...next }
      remember('cardio', JSON.stringify(cardio))
      change()
    }
    const kinds = kindsFor(Boolean(rules()?.calm), wanted().avoid ?? [])
    const kind = kinds.includes(cardio.kind) ? cardio.kind : 'walk'
    return [
      h('fieldset', {}, h('legend', {}, '每周做几次有氧'), ...TIMES.map((n) => h('button', { type: 'button', ariaPressed: String(cardio.times === n), data: { cardio: String(n) }, onclick: () => set({ times: n }) }, n ? `${n} 次` : '不加'))),
      cardio.times > 0 && h('fieldset', {}, h('legend', {}, '做哪种有氧'), ...kinds.map((k) => h('button', { type: 'button', ariaPressed: String(kind === k), data: { kind: k }, onclick: () => set({ kind: k }) }, CARDIO[k].label))),
      cardio.times > 0 && h('p', { className: 'quiet' }, '优先放在休息日，至少留一天完全休息。做到能说话、但唱不了歌的程度，时间每周慢慢加。'),
    ].filter((x) => x !== false) as HTMLElement[]
  }

  /** The endurance of this week. */
  async function cardioCard(program: Program, week: number, now: string) {
    if (noCardio()) return null
    const c = program.cardio
    const settings = h('details', { id: 'cardio-settings' }, h('summary', {}, c ? '修改有氧安排' : '加上有氧'))
    const redraw = async () => {
      const { cardio: _, ...rest } = program
      Object.assign(program, { cardio: withCardio(rest).cardio })
      await db.programs.put(program)
      const top = root.scrollTop
      await home()
      root.scrollTop = top
      document.querySelector<HTMLDetailsElement>('#cardio-settings')!.open = true
    }
    if (c) [cardio.times, cardio.kind] = [c.times, c.kind]
    else cardio = { ...cardio, times: 0 }
    settings.append(...cardioFields(() => void redraw()))
    if (!c) return h('section', { className: 'card', id: 'cardio' }, h('h2', {}, '有氧'), h('p', { className: 'quiet' }, '这份计划还没有有氧。快走、骑车都行，对心肺和健康有好处，也不会明显影响增肌。'), settings)
    const monday = (new Date(`${now}T12:00`).getDay() + 6) % 7
    const done = (await db.cardio.toArray()).filter((x) => between(x.date, now) <= monday && x.date <= now)
    const minutes = cardioMinutes(c, week, program.weeks)
    const today = c.days.includes(new Date(`${now}T12:00`).getDay()) && !done.some((x) => x.date === now)
    const lifting = JSON.parse(remembered('next') || 'null')?.day === now || (await db.sessions.toArray()).some((s) => s.finished && local(s.date) === now)
    const log = () => {
      const dialog = h('dialog', { id: 'cardio-log' })
      let kind: CardioKind = c.kind
      const input = h('input', { type: 'text', inputMode: 'numeric', value: String(minutes), ariaLabel: '做了几分钟', autocomplete: 'off' })
      const chips = (Object.keys(CARDIO) as CardioKind[]).map((k) => h('button', { type: 'button', ariaPressed: String(k === kind), onclick: () => ((kind = k), chips.forEach((b, i) => b.setAttribute('aria-pressed', String(Object.keys(CARDIO)[i] === k)))) }, CARDIO[k].label))
      const add = async () => {
        const n = Math.round(Number(input.value.normalize('NFKC')))
        if (!(n >= 1 && n <= 600)) return note('请填做了几分钟。')
        await db.cardio.add({ date: now, kind, minutes: n })
        dialog.close()
        const top = root.scrollTop
        await home()
        root.scrollTop = top
        note(`记下了：${CARDIO[kind].label} ${n} 分钟。`)
      }
      dialog.append(h('h2', {}, '记录有氧'), h('fieldset', {}, ...chips), h('label', { className: 'field' }, h('span', {}, '做了多久'), input, h('small', {}, '分钟')), h('button', { className: 'main', id: 'cardio-add', onclick: () => void add() }, '记录'), h('button', { className: 'plain', onclick: () => dialog.close() }, '取消'))
      ask(dialog)
    }
    const total = done.reduce((n, x) => n + x.minutes, 0)
    return h(
      'section',
      { className: 'card', id: 'cardio' },
      h('h2', {}, '有氧'),
      today && h('p', { className: 'told' }, lifting ? `今天练完力量后，再做 ${minutes} 分钟${CARDIO[c.kind].label}。` : `今天安排了 ${minutes} 分钟${CARDIO[c.kind].label}。`),
      h('p', {}, `这周目标 ${c.times} 次，每次 ${minutes} 分钟。已经做了 ${done.length} 次，共 ${total} 分钟。`),
      h('div', { className: 'tools' }, h('button', { id: 'cardio-done', onclick: log }, '记录有氧'), h('button', { onclick: () => openExercise(CARDIO[c.kind].id) }, '看 3D 动作')),
      settings,
    )
  }

  function recoveryCard(ready: Map<Group, string>, learned: ReturnType<typeof pace>, now: string, sessions: Session[]) {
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
      ...supplementEffect(sessions),
      h('p', { className: 'quiet' }, `${why}这是估计，不是测量；身体觉得累，就多休息。`),
    )
  }

  /** Compares the workouts before and after a supplement was started. One person's log, no proof. */
  function supplementEffect(sessions: Session[]) {
    const taken = loadTaken(remembered('taken'))
    return (Object.keys(taken) as Supplement[]).map((s) => {
      const from = taken[s]!
      const [before, after] = [sessions.filter((x) => local(x.date) < from), sessions.filter((x) => local(x.date) >= from)].map((list) => pace(list))
      const { label } = SUPPLEMENTS[s]
      if (before.seen < 4 || after.seen < 4) return h('p', { className: 'quiet' }, `${label}：吃之前和之后各有 4 次能比较的训练，才能看出你的恢复有没有变化（现在 ${before.seen} 次和 ${after.seen} 次）。`)
      const [a, b] = [before, after].map((x) => Math.round((100 * x.bad) / x.seen))
      return h('p', {}, `${label}：吃之前没恢复好的占 ${a}%，吃之后 ${b}%。${Math.abs(a - b) < 25 ? '看不出明显差别。' : '有差别，但也可能是睡眠、饮食或训练变了。'}`)
    })
  }

  /** What a sport needs, how sure that is, and where to look further. */
  function sportCard(goal: Sport) {
    const s = SPORT[goal]
    const link = (text: string, url: string) => h('a', { href: url, target: '_blank', rel: 'noopener' }, text)
    return h(
      'section',
      { className: 'card', id: 'sport' },
      h('h2', {}, `${s.label}：练什么`),
      h('p', {}, s.about),
      h('p', {}, s.outside),
      h('button', { id: 'to-why-sport', onclick: () => dispatchEvent(new CustomEvent('why', { detail: goal })) }, `看肌肉、效果和论文（${SURE[s.sure]}）`),
      h('p', { className: 'quiet' }, '想看教练示范：', link('B 站', `https://search.bilibili.com/all?keyword=${encodeURIComponent(s.video)}`), '、', link('YouTube', `https://www.youtube.com/results?search_query=${encodeURIComponent(s.video)}`), '。视频没有经过我们核对，和这里不一样时以不疼、能控制为准。'),
    )
  }

  /** What the research would say about a plan. */
  function checkCard(program: Pick<Program, 'days' | 'goal' | 'level' | 'cardio' | 'focus'>, on: number[], isOpen = false) {
    const cover = coverage(program, find)
    const wishOf = { goal: program.goal ?? 'muscle', level: program.level ?? 'some', focus: program.focus }
    const names = (list: { label: string }[]) => [...new Set(list.map((c) => c.label))].join('、')
    const none = cover.filter((c) => c.end === 0)
    const once = cover.filter((c) => !c.small && c.days === 1)
    const few = cover.filter((c) => !c.small && c.end > 0 && c.end < aim(wishOf, c.group, 1) * 0.85)
    const core = cover.find((c) => c.group === 'core')!
    const much = (Object.keys(GROUPS) as Group[]).filter((g) => program.days.some((d) => weekly([d], g, 'maxSets', find) > ENOUGH)).map((g) => GROUPS[g])
    const close = clashes(program.days, on, find, 1, speed).map((c) => GROUPS[c.group])
    const line = (good: boolean, yes: string, no: string) => h('li', { className: good ? 'yes' : 'no' }, good ? yes : no)
    const sport = isSport(wishOf.goal)
    const minutesAWeek = program.cardio ? program.cardio.times * program.cardio.to : 0
    const jumps = program.days.map((d) => d.exercises.filter((e) => ['jump', 'hop', 'bound', 'land'].includes(e.slot)).reduce((n, e) => n + e.maxSets * e.repMax, 0))
    const main = isSport(wishOf.goal) ? cover.filter((c) => SPORT[wishOf.goal as Sport].focus.includes(c.group)) : []
    const sportLines = [
      line(main.every((c) => c.days >= 2), `${names(main)}每周练 2 次以上`, `${names(main.filter((c) => c.days < 2))}每周不到 2 次`),
      jumps.some((n) => n > 0) && h('li', { className: 'yes' }, `每周约 ${jumps.reduce((a, b) => a + b, 0)} 跳`),
      line(jumps.every((n) => n <= 80) && jumps.reduce((a, b) => a + b, 0) <= 250, '跳跃总数不过量（每次 80 跳、每周 250 跳以内）', '跳得太多，容易伤小腿和膝盖'),
    ]
    const sizeLines = [
      line(!once.length && !none.some((c) => !c.small), '每个大肌群每周练到 2 次以上', `${names([...none.filter((c) => !c.small), ...once])}每周不到 2 次。总组数够的话增肌差别不大，但对力量不利`),
      line(!few.length, '大肌群每周的组数够', `${names(few)}每周组数偏少。加一天，或每次多练一会儿`),
    ]
    const shown = (program.focus ?? []).flatMap((f) => FOCUS[f].groups.map(([g]) => cover.find((c) => c.group === g)!))
    const lines = [
      ...shown.map((c) => line(c.days >= 2 && c.end >= aim(wishOf, c.group, 1) * 0.8, `想突出的${c.label}：每周练 ${c.days} 次，加到 ${c.end} 组`, `想突出的${c.label}每周只有 ${c.end} 组。加一天，或每次多练一会儿`)),
      ...(sport ? sportLines.filter((l) => l !== false) : sizeLines),
      line(!much.length, `每次训练，一块肌肉不超过 ${ENOUGH} 组`, `${names(much)}一次练得太多，后面的组收益很小`),
      line(!close.length, '同一块肌肉两次之间休息够', `${names(close)}有时隔得太近。换一天练，或减少每周天数`),
      line(core.days >= 2, `核心每周练 ${core.days} 次`, core.end ? '核心每周只练 1 次' : '没有安排核心'),
      // Who plays a sport often has enough of it.
      ...(noCardio() || (sport && (wish.play ?? 1) >= 3) ? [] : [line(minutesAWeek >= 90, minutesAWeek >= ENOUGH_MINUTES ? `有氧每周加到 ${minutesAWeek} 分钟，达到健康建议` : `有氧每周加到 ${minutesAWeek} 分钟。健康建议是 ${ENOUGH_MINUTES} 分钟，其余可以平时多走路`, `没有安排有氧。健康建议是每周 ${ENOUGH_MINUTES} 分钟，运动、走路上班都算`)]),
    ]
    const bad = lines.filter((l) => l.className === 'no').length
    return h(
      'details',
      { className: 'card', id: 'checked', open: isOpen },
      h('summary', {}, h('b', {}, bad ? `对照研究：${lines.length - bad} 项合适，${bad} 项要注意` : `对照研究：${lines.length} 项都合适`)),
      h('ul', { className: 'checked' }, ...lines),
      h('p', { className: 'quiet' }, '每一项的论文出处，都在“依据”页。'),
    )
  }

  /** Opens the questions about pain or a strange feeling. */
  function trouble(id: string | null, program: Program | null) {
    const moves = [...new Set((program?.days ?? []).flatMap((d) => d.exercises.map((e) => e.id)))].map((x) => byId.get(x)).filter((m): m is Entry => m !== undefined)
    askBody(id ? (byId.get(id) ?? null) : null, moves, { show: openExercise, protect: (site, score, move) => protect(site, score, program, move?.english), rest: () => void home() })
  }

  /** Takes out the exercises that load a sore place, and remembers them for later. */
  async function protect(site: Site, score: number, program: Program | null, move?: string) {
    const before = limits()
    const sites = [...new Set([...before.map((l) => l.site), site])]
    const old = before.find((l) => l.site === site)
    // The exercise that hurts goes too, even if it is usually gentle there.
    const moves = [...new Set([...(old?.moves ?? []), ...(move ? [move] : [])])]
    const hurt = [...new Set([...before.flatMap((l) => l.moves ?? []), ...moves])]
    const changed: Limit['changed'] = []
    const told: string[] = []
    if (program)
      program.days.forEach((d, day) => {
        for (let index = d.exercises.length - 1; index >= 0; index--) {
          const from = d.exercises[index]
          if (!hardOn(english(from.id), sites, hurt)) continue
          const taken = new Set(d.exercises.map((x) => x.id))
          const to = [...choices(from.slot, { ...wanted(), avoid: sites, hurt }), ...(GENTLE[from.slot] ?? []).filter((n) => (wish.have ? hasFor(n, wish) : wish.gear === 'gym') && !hardOn(n, sites, hurt))].map((n) => byEnglish.get(n)).find((x) => x && !taken.has(x.id))
          changed.push({ day, index, from, to: to?.id ?? null })
          if (to) d.exercises[index] = { ...from, id: to.id, name: to.name, ...shape(from.slot, { ...wanted(), goal: program.goal ?? wish.goal, gear: isBodyweight(to.english) ? 'body' : 'gym' }) }
          else if (d.exercises.length > 1) d.exercises.splice(index, 1)
          else changed.pop()
          told.push(to ? `${from.name} → ${to.name}` : `去掉 ${from.name}`)
        }
      })
    if (program && changed.length) await db.programs.put(program)
    const next: Limit = { site, score, since: old?.since ?? local(), asked: local(), programId: program?.id, moves, changed: [...(old?.changed ?? []), ...changed] }
    remember('limits', JSON.stringify([...before.filter((l) => l.site !== site), next]))
    if (session && program) {
      // Today's workout too, except for what is already done.
      const s = session
      const kept = []
      for (const e of s.exercises) {
        if (!hardOn(english(e.id), sites, hurt) || e.sets.some((x) => x.done)) {
          kept.push(e)
          continue
        }
        const swap = changed.find((c) => c.day === s.dayIndex && c.from.id === e.id)
        const to = swap?.to && program.days[s.dayIndex].exercises.find((x) => x.id === swap.to)
        if (to) kept.push(await logFor(to, english(to.id), e.sets.length, s.id))
      }
      if (kept.length) s.exercises = kept
      await save()
      drawSession(program)
    } else await home()
    return [...new Set(told)]
  }

  /** Asks every day how a sore place is doing. */
  function painCard(program: Program, l: Limit, now: string) {
    const place = SITES[l.site]
    const days = between(l.since, now)
    const store = (next: Limit[]) => remember('limits', JSON.stringify(next))
    const better = async () => {
      if (l.programId === program.id)
        for (const c of [...l.changed].reverse()) {
          const list = program.days[c.day]?.exercises
          if (!list || list.some((e) => e.id === c.from.id)) continue
          // Something else may hurt still.
          const others = limits().filter((x) => x.site !== l.site)
          if (hardOn(english(c.from.id), others.map((x) => x.site), others.flatMap((x) => x.moves ?? []))) continue
          const at = c.to ? list.findIndex((e) => e.id === c.to) : -1
          c.from.name = byId.get(c.from.id)?.name ?? c.from.name
          if (at >= 0) list[at] = c.from
          else if (!c.to) list.splice(Math.min(c.index, list.length), 0, c.from)
        }
      await db.programs.put(program)
      store(limits().filter((x) => x.site !== l.site))
      await home()
      note('太好了，原来的动作换回来了。第一周重量先减两成。')
    }
    const same = async () => {
      store(limits().map((x) => (x.site === l.site ? { ...x, asked: now } : x)))
      await home()
      note(days >= 14 ? '已经两周多了还疼，建议去骨科或运动医学科看一下。' : '好，继续避开。明天再问你。')
    }
    return h(
      'section',
      { className: 'card', data: { pain: l.site } },
      h('h2', {}, `${place}：正在避开加重它的动作`),
      h('p', {}, l.asked < now ? `今天${place}怎么样？` : `已经 ${days + 1} 天。疼得更厉害、发麻或没力气，就去看医生。`),
      days >= 14 && h('p', { className: 'hint' }, '超过两周了，建议去骨科或运动医学科看一下。'),
      h('div', { className: 'tools' }, h('button', { data: { better: l.site }, onclick: () => void better() }, '不疼了'), h('button', { onclick: () => void same() }, '差不多'), h('button', { onclick: () => trouble(null, program) }, '更疼了')),
    )
  }

  /** Lighter sets before the first heavy exercises. */
  function warmup(e: Exercise & { targetWeight: number | null }, index: number) {
    const w = e.targetWeight ?? 0
    if (index > 1 || w < 30 || !SLOTS[e.slot].big) return null
    const at = (part: number) => Math.round((w * part) / 2.5) * 2.5
    return h('p', { className: 'quiet' }, `热身：${at(0.5)} 公斤 × 8，${at(0.7)} × 4${w >= 60 ? `，${at(0.85)} × 2` : ''}`)
  }

  /** The estimated best of every exercise, first and now. */
  function progressCard(sessions: Session[]) {
    const best = new Map<string, { name: string; list: number[] }>()
    for (const s of sessions.filter((x) => x.finished).sort((a, b) => a.date.localeCompare(b.date)))
      for (const e of s.exercises) {
        const top = bestSet(e.sets.filter((x) => (x.weight ?? 0) > 0))
        if (!top) continue
        const row = best.get(e.id) ?? { name: e.name, list: [] }
        row.list.push(estimated1RM(top))
        best.set(e.id, row)
      }
    const rows = [...best.values()].filter((r) => r.list.length >= 2).sort((a, b) => b.list.length - a.list.length).slice(0, 8)
    if (!rows.length) return null
    return h(
      'details',
      { className: 'card', id: 'progress' },
      h('summary', {}, h('b', {}, '力量进步')),
      ...rows.map((r) => {
        const [low, high] = [Math.min(...r.list), Math.max(...r.list)]
        const line = document.createElementNS('http://www.w3.org/2000/svg', 'svg')
        line.setAttribute('viewBox', '0 0 80 24')
        line.setAttribute('aria-hidden', 'true')
        const path = document.createElementNS('http://www.w3.org/2000/svg', 'polyline')
        path.setAttribute('points', r.list.map((v, i) => `${2 + (76 * i) / (r.list.length - 1)},${22 - (20 * (v - low)) / Math.max(high - low, 1)}`).join(' '))
        line.append(path)
        const change = Math.round((100 * (r.list.at(-1)! - r.list[0])) / r.list[0])
        return h('div', { className: 'grow' }, h('span', {}, r.name), line, h('span', {}, `${Math.round(r.list.at(-1)!)} 公斤`, h('small', {}, ` ${change >= 0 ? '+' : ''}${change}%`)))
      }),
      h('p', { className: 'quiet' }, '数字是按重量和次数估算的“最多能举一次的重量”，不用真的去试。'),
    )
  }

  /** Tests for jumping and running, every few weeks. */
  async function testsCard() {
    const KINDS: Record<string, [string, string, boolean]> = { jump: ['原地摸高', '厘米', true], broad: ['立定跳远', '厘米', true], sprint: ['30 米冲刺', '秒', false], run: ['5 公里', '分钟', false] }
    const all = await db.tests.toArray()
    return h(
      'details',
      { className: 'card', id: 'tests' },
      h('summary', {}, h('b', {}, '成绩测试')),
      h('p', { className: 'quiet' }, '每 3–4 周测一次，休息好再测，每次条件尽量一样。'),
      ...Object.entries(KINDS).map(([kind, [label, unit, up]]) => {
        const list = all.filter((t) => t.kind === kind).sort((a, b) => a.date.localeCompare(b.date) || a.id! - b.id!)
        const input = h('input', { type: 'text', inputMode: 'decimal', ariaLabel: label, autocomplete: 'off' })
        const add = async () => {
          const value = parseFloat(input.value.replace(/[,，。]/g, '.'))
          if (!(value > 0 && value < 1000)) return note('请填一个数字。')
          await db.tests.add({ kind, date: local(), value })
          await home()
        }
        const change = list.length > 1 ? Math.round((list.at(-1)!.value - list[0].value) * 100) / 100 : 0
        return h('div', {}, h('div', { className: 'tools' }, h('label', { className: 'field' }, h('span', {}, label), input, h('small', {}, unit)), h('button', { data: { test: kind }, onclick: () => void add() }, '记录')), list.length > 0 && h('p', { className: 'quiet' }, `最近：${list.slice(-4).map((t) => t.value).join(' → ')} ${unit}${change ? `，比第一次${change > 0 === up ? '进步' : '退步'} ${Math.abs(change)} ${unit}` : ''}`))
      }),
    )
  }

  /** The weight for the next time. */
  const nextWeight = (e: Exercise, every: Session[]) => {
    if (isBodyweight(english(e.id)) || e.unit) return ''
    const { weight } = prescribe(e, english(e.id), pastOf(e.id, every))
    return weight ? ` · ${weight} 公斤` : ''
  }

  function dayCard(program: Program, index: number, week: number, every: Session[]) {
    const d = program.days[index]

    return h(
      'details',
      { className: 'card' },
      h('summary', {}, h('b', {}, `第 ${index + 1} 天　${d.name}`)),
      h('div', { className: 'row' }, h('span', {}, '热身'), h('span', { className: 'quiet' }, '约 8 分钟，点“练这一天”看')),
      ...d.exercises.map((e) =>
        h(
          'div',
          { className: 'row' },
          h('span', { className: 'named' }, h('button', { className: 'link', onclick: () => openExercise(e.id) }, e.name), isCore(e) && h('small', { className: 'tag' }, '核心')),
          h('span', { className: 'quiet' }, `${setsForWeek(e, week, program.weeks)} 组 × ${amount(e)}${nextWeight(e, every)}`),
        ),
      ),
      h('p', { className: 'quiet' }, '重量按上次的记录自动安排。没做过的动作，第一次自己填。'),
      h('button', { className: 'plain', onclick: () => void train(program, week, index) }, '练这一天'),
    )
  }

  function volumeCard(program: Program) {
    const wishOf = { goal: program.goal ?? 'muscle', level: program.level ?? 'some', focus: program.focus }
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

  /** For a workout that was written down on another day. */
  function whenField(s: Session) {
    const input = h('input', { type: 'date', value: local(s.date), max: local(), ariaLabel: '训练日期' })
    input.onchange = async () => {
      if (!/^\d{4}-\d\d-\d\d$/.test(input.value) || input.value > local()) return
      await db.sessions.update(s.id!, { date: new Date(`${input.value}T12:00:00`).toISOString() })
      await home()
      note('日期改好了，这一周和饮食也跟着更新了。')
    }
    return h('label', { className: 'field' }, h('span', {}, '训练日期（不对可以改）'), input)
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
          h('summary', {}, `${day(s.date)}　${sets.length} 组${volume ? `，共 ${volume.toLocaleString(locale)} 公斤` : ''}`),
          whenField(s),
          ...s.exercises.filter((e) => e.sets.some((x) => x.done)).map((e) => h('p', {}, `${e.name}：${e.sets.filter((x) => x.done).map((x) => setText(x, e.unit)).join('，')}`)),
        )
      }),
    )
  }

  /** No plan before the person is known, or while a doctor should decide first. */
  function first(old?: Program) {
    const r = rules()
    draw(
      h('h1', {}, '制定训练计划'),
      h('p', { className: r?.stop ? 'hint alarm' : '' }, r?.stop?.text ?? '计划要适合你的身体，所以先花 1 分钟说说你的情况：年龄、体型、运动量、疾病和旧伤。'),
      h('button', { className: 'main', id: 'tell', onclick: openMe }, r ? '修改我的情况' : '填写我的情况'),
      h('button', { onclick: openLibrary }, '先看 3D 动作库'),
      old ? h('button', { className: 'plain', onclick: () => void home() }, '返回') : null,
      old ? null : backup(),
    )
  }

  let formAgain = () => {}
  // Kept or let go in the library: the preview follows.
  addEventListener('favs', () => root.querySelector('#make') && formAgain())
  function form(old?: Program) {
    formAgain = () => form(old)
    const r = rules()
    if (!r || r.stop) return first(old)
    if (r.noFat && wish.goal === 'fat') wish.goal = 'muscle'
    if (wish.days > r.most) {
      wish.days = r.most
      wish.weekdays = []
    }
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
      if (isSport(wish.goal)) delete wish.focus
      // Playing five times a week leaves room for two workouts.
      if (change.play === 5 && wish.days > 2) change = { ...change, days: (wish.days = 2) }
      if (isSport(wish.goal) && !sportDays(wish.goal).includes(wish.days)) {
        wish.days = Math.min(Math.max(...sportDays(wish.goal)), wish.days)
        change = { ...change, days: wish.days }
      }
      const usual = suggestedParts(wish.days)
      if (change.days) {
        wish.parts = usual.map((p, i) => wish.parts[i] ?? p)
        // Two days cannot hold push, pull and legs.
        if (wish.days < 3 && wish.style === 'ppl') wish.style = 'auto'
        if (wish.weekdays.length > wish.days) wish.weekdays = []
      }
      form(old)
    }
    const gearField = () => {
      const have = wish.have
      const toggle = (t: Thing) => choose({ have: have!.includes(t) ? have!.filter((x) => x !== t) : [...have!, t] })
      const pull = have && !have.some((t) => ['pullup', 'band', 'latmachine', 'cable', 'assistmachine', 'suspension'].includes(t))
      return h(
        'div',
        {},
        h(
          'fieldset',
          {},
          h('legend', {}, '有什么器械'),
          ...(Object.entries(GEAR) as [Gear, string][]).map(([value, label]) => h('button', { type: 'button', ariaPressed: String(!have && wish.gear === value), data: { gear: value }, onclick: () => choose({ gear: value, have: undefined }) }, label)),
          h('button', { type: 'button', id: 'own', ariaPressed: String(Boolean(have)), onclick: () => choose({ have: have ?? [] }) }, '看图勾选手边的（可选）'),
        ),
        !!have && h('p', { className: 'quiet' }, '手边有什么就勾什么，叫不出名字可以看图。计划只用勾上的器材和徒手动作。'),
        ...(have ? tiles((t) => useful.has(t), (t) => have.includes(t), toggle, opened) : []),
        !!pull && h('p', { className: 'hint' }, '现在没有能往下拉的器材，背会练得少一些。加一条弹力带或一根单杠就能补上。'),
      )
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
    const looks = wish.goal === 'muscle' && Boolean(wish.focus) && !noCardio()
    const shapeCard = (thin: boolean) => {
      const on = wish.focus!
      const toggle = (f: Focus) => choose({ focus: on.includes(f) ? on.filter((x) => x !== f) : [...on, f] })
      return h(
        'section',
        { className: 'card', id: 'focus' },
        h('fieldset', {}, h('legend', {}, '最想突出哪里（最多选 2 个）'), ...(Object.keys(FOCUS) as Focus[]).map((f) => h('button', { type: 'button', ariaPressed: String(on.includes(f)), disabled: !on.includes(f) && on.length >= 2, data: { focus: f }, onclick: () => toggle(f) }, FOCUS[f].label))),
        h('p', { className: 'quiet' }, on.length ? '选中的部位多排动作和组数，其他部位少排一点，但还是全身都练，看起来才匀称。' : '先选想突出的部位。不选就全身平均练。'),
        on.includes('shoulders') && h('p', { className: 'told' }, '肩膀：骨架宽度改不了，能练厚的是肩膀外侧的中束，主要靠侧平举；背练宽一点，也会显得肩宽腰细。'),
        on.includes('waist') && h('p', { className: 'told' }, thin ? '马甲线：先把腹肌和腹斜肌练强、饭吃够就好。你的情况不建议为了线条去减重。' : '马甲线：腹肌要练厚，腰腹脂肪也不能太多，才看得出来。练肚子基本不能专门减肚子的脂肪；本来就偏瘦的话，先练肌肉，不用减重。脂肪长在哪里、腹肌的形状主要看天生，练得好也可能不明显。'),
        h('p', { className: 'quiet' }, '男生女生用同样的动作和组数就行，按比例算长得差不多。想要的样子不同，选不同的重点就好。'),
      )
    }
    const empty = !isSport(wish.goal) && wish.style === 'custom' && wish.parts.slice(0, wish.days).some((p) => !p.length)
    const preview = empty ? null : withCardio(generate(wanted(), (name) => byEnglish.get(name), paceFor()))
    const about: Record<Style, string> = {
      auto: '按你的天数，选最容易做到“每块肌肉每周 2 次、中间休息够”的分法：2–3 天练全身，4 天上下肢分开，5 天混合，6 天推拉腿。',
      parts: '每次集中练一两个部位。总组数一样时，和全身练的增肌效果差不多。',
      full: '每次把全身练一遍。每周 2–3 天最合适，隔天练正好休息够。',
      half: '上半身和下半身轮流练。每周 4 天最合适，每块肌肉隔 2–3 天再练。',
      ppl: '推（胸、肩、三头）、拉（背、二头）、腿轮流练。每周 6 天时，每块肌肉正好练 2 次。',
      custom: '自己决定每天练哪些部位，可以多选。下面会对照研究，告诉你哪里要注意。',
    }
    const favCard = (p: Program) => {
      const mine = favs().flatMap((id) => byId.get(id) ?? [])
      if (!mine.length) return h('p', { className: 'quiet' }, '有常练的动作？在动作库里点 ☆ 收藏，计划会优先用。')
      const used = new Set(p.days.flatMap((d) => d.exercises.map((e) => e.id)))
      const [yes, no] = [mine.filter((e) => used.has(e.id)), mine.filter((e) => !used.has(e.id))]
      const names = (l: Entry[]) => l.map((e) => e.name).join('、')
      return h(
        'section',
        { className: 'card', id: 'favs' },
        h('h3', {}, `★ 收藏的动作用上了 ${yes.length} 个`),
        yes.length > 0 && h('p', {}, names(yes)),
        no.length > 0 && h('details', {}, h('summary', {}, `${no.length} 个没排进去`), h('p', {}, names(no)), h('p', { className: 'quiet' }, '可能是没有对应的器械、会加重不舒服的地方、和别的动作练同一处，或是有氧、拉伸这类不自动排的。想一定要练，可以用“自己规划”。')),
      )
    }
    const top = root.scrollTop
    draw(
      h('button', { className: 'plain back', onclick: openLibrary }, '先看看 3D 动作库 ›'),
      h('h1', {}, '制定训练计划'),
      h('p', { className: 'quiet' }, '选好下面几项，自动排出 6 周计划。每个动作都能看 3D 演示，也能换。'),
      h('section', { className: 'card' }, h('h2', {}, '想自己安排？'), h('p', { className: 'quiet' }, '自己选动作，也可以粘贴文字或用截图导入已有的计划。'), h('button', { id: 'own-plan', onclick: () => own(old) }, loadDraft() ? '继续自己规划' : '自己规划')),
      h(
        'details',
        { className: 'card', id: 'forme' },
        h('summary', {}, h('b', {}, r.notes.length ? `按你的情况做了 ${r.notes.length} 项调整` : '按你的情况，没有需要特别避开的')),
        h('ul', { className: 'checked' }, ...r.notes.map((x) => h('li', { className: 'yes' }, x))),
        h('button', { className: 'plain', onclick: openMe }, '修改我的情况'),
      ),
      h(
        'fieldset',
        {},
        h('legend', {}, '练身材和力量'),
        // Looks are left out where thinking about them can do harm.
        !noCardio() && h('button', { type: 'button', id: 'shape', ariaPressed: String(looks), onclick: () => choose({ goal: 'muscle', focus: wish.focus ?? [] }) }, '塑形（为了好看）'),
        ...(Object.entries(GOALS) as [Goal, string][]).filter(([g]) => !isSport(g) && !(g === 'fat' && r.noFat)).map(([g, label]) => h('button', { type: 'button', ariaPressed: String(!looks && wish.goal === g), data: { goal: g }, onclick: () => choose({ goal: g, focus: undefined }) }, label)),
      ),
      looks && shapeCard(r.noFat),
      ...(['ability', 'ball', 'other'] as const).map((kind) => pick<Goal>({ ability: '练运动能力', ball: '为了打球', other: '为了其他运动' }[kind], 'goal', SPORTS.filter((g) => SPORT[g].kind === kind).map((g) => [g, GOALS[g]]))),
      isSport(wish.goal) && sportCard(wish.goal),
      isSport(wish.goal) && pick<number>(SPORT[wish.goal].kind === 'ability' ? '跑、跳或打球，每周几次' : `${GOALS[wish.goal]}本身每周练几次`, 'play', [[1, '0–2 次'], [3, '3–4 次'], [5, '5 次以上']]),
      isSport(wish.goal) && (wish.play ?? 1) >= 3 && h('p', { className: 'hint' }, (wish.play ?? 1) >= 5 ? '已经练得很多了，力量训练每周 2 天就够。跳跃和组数也会少排一些。' : '跳跃会少排一组，组数也不再逐周增加，把体力留给运动本身。'),
      pick<number>(isSport(wish.goal) ? '每周做几次力量训练' : '每周练几天', 'days', (isSport(wish.goal) ? sportDays(wish.goal) : [2, 3, 4, 5, 6]).filter((n) => n <= r.most).map((n) => [n, `${n} 天`])),
      !isSport(wish.goal) && pick<Style>('怎么分', 'style', (Object.entries(STYLES) as [Style, string][]).filter(([s]) => s !== 'ppl' || wish.days > 2)),
      !isSport(wish.goal) && h('p', { className: 'quiet' }, about[wish.style]),
      ...(wish.style === 'custom' && !isSport(wish.goal) ? wish.parts.slice(0, wish.days).map((_, i) => partsOf(i)) : []),
      !isSport(wish.goal) && ['parts', 'ppl', 'half', 'custom'].includes(wish.style) &&
        h(
          'fieldset',
          {},
          h('legend', {}, '一周只练到 1 次的大肌群和核心'),
          ...[true, false].map((v) => h('button', { type: 'button', ariaPressed: String(wish.twice === v), data: { twice: String(v) }, onclick: () => choose({ twice: v }) }, v ? '另一天补 1 个动作（推荐）' : '不补')),
        ),
      ...cardioFields(() => form(old)),
      gearField(),
      !r.level && pick<Level>('训练经验', 'level', Object.entries(LEVEL) as [Level, string][]),
      pick<number>('每次能练多久', 'time', [[45, '45 分钟以内'], [60, '1 小时左右'], [90, '1 个半小时']]),
      h(
        'fieldset',
        {},
        h('legend', {}, `哪 ${wish.days} 天方便练（可以不选）`),
        ...[1, 2, 3, 4, 5, 6, 0].map((w) => {
          const has = wish.weekdays.includes(w)
          return h('button', { type: 'button', ariaPressed: String(has), disabled: !has && wish.weekdays.length >= wish.days, data: { weekday: String(w) }, onclick: () => choose({ weekdays: has ? wish.weekdays.filter((x) => x !== w) : [...wish.weekdays, w] }) }, WEEK[w])
        }),
      ),
      h('p', { className: 'quiet' }, wish.weekdays.length && wish.weekdays.length < wish.days ? `还要选 ${wish.days - wish.weekdays.length} 天。` : wish.weekdays.length ? '会在这几天里，把同一块肌肉尽量隔开。' : '不选就自动安排，把休息日均匀插进去。'),
      wanted().level === 'new' && wish.days > 4 && h('p', { className: 'hint' }, '新手每周练 3 天通常就够了，恢复也更充分。'),
      wish.goal === 'fat' && h('p', { className: 'hint' }, '减脂主要靠饮食。力量训练帮你在减脂时保住肌肉，所以练法和增肌一样，不用刻意多做次数。另外建议每周做 150 分钟以上的中等强度有氧，比如快走。'),
      empty && h('p', { className: 'hint' }, '每天至少选一个部位。'),
      preview && h('h3', {}, '这样安排'),
      preview && h('ol', { className: 'plain-list' }, ...preview.days.map((d) => h('li', {}, `${d.name}，约 ${minutes(d.exercises, (e) => e.maxSets)} 分钟以内`))),
      preview && favCard(preview),
      preview && weekCard(preview),
      preview && checkCard(preview, preview.weekdays ?? [], true),
      h('button', { id: 'make', className: 'main', disabled: empty, onclick: () => void make() }, '生成计划'),
      h('button', { id: 'custom', disabled: empty, onclick: () => void coach(old) }, '让 AI 按你的情况定制（可选）'),
      limits().length > 0 && h('p', { className: 'hint' }, `会避开加重${limits().map((l) => SITES[l.site]).join('、')}的动作。`),
      old ? h('button', { className: 'plain', onclick: () => void home() }, '取消') : null,
      old ? h('p', { className: 'quiet' }, '新计划会替换当前计划，训练记录会保留。') : null,
      h('p', { className: 'quiet' }, '计划按固定规则生成，不能代替教练或医生。有伤病、心血管问题或怀孕，先问医生。训练中胸痛、头晕或关节刺痛，请立刻停下。'),
      old ? null : offline(),
      old ? null : backup(),
    )
    root.scrollTop = top
  }

  /** The page for a plan of one's own. `from` is a plan to start with. */
  /** What was trained most, for the planner. */
  let often: string[] = []
  async function countOften() {
    const times = new Map<string, number>()
    for (const s of await db.sessions.toArray()) if (s.finished) for (const e of s.exercises) if (e.sets.some((x) => x.done)) times.set(e.id, (times.get(e.id) ?? 0) + 1)
    often = [...times].filter(([id, n]) => n >= 2 && byId.has(id)).sort((a, b) => b[1] - a[1]).map(([id]) => id).slice(0, 15)
  }
  function own(old?: Program, from?: Program) {
    const r = rules()
    if (!r || r.stop) return first(old)
    const saved = loadDraft()
    if (from) cardio = from.cardio ? { times: from.cardio.times, kind: from.cardio.kind } : { ...cardio, times: 0 }
    const goal = isSport(wish.goal) ? 'muscle' : wish.goal
    /** The days as the planner writes them. */
    const made = (days: OwnDay[], weeks: number): Program => {
      const list = days.map((d, i) => ({ name: d.name || `第 ${i + 1} 天`, exercises: d.moves.map((m) => exerciseOf(m, find(m.id!)!)) }))
      const fixed = days.some((d) => d.weekday !== null)
      const weekdays = fixed ? days.map((d) => d.weekday ?? -1) : layout(list, find, 2, paceFor(), new Date().getDay(), null, false).weekdays
      // Days without a wish go as far from the others as they can.
      for (const i of weekdays.keys()) if (weekdays[i] < 0) weekdays[i] = freeDay(weekdays.filter((d) => d >= 0))
      // A new plan begins with the next day that comes. One that goes on keeps its beginning.
      const start = (from?.own && from.days.length === days.length ? from.weekdays?.[0] : undefined) ?? new Date().getDay()
      const order = fixed ? [...weekdays.keys()].sort((a, b) => ((weekdays[a] - start + 7) % 7) - ((weekdays[b] - start + 7) % 7)) : [...weekdays.keys()]
      return withCardio({ name: `我的计划 · 每周 ${days.length} 天`, weeks, days: order.map((i) => list[i]), weekdays: order.map((i) => weekdays[i]), goal, level: r.level ?? wish.level, sleep: me()?.sleep ?? wish.sleep, careful: r.careful, own: true, loose: !fixed, status: 'active', createdAt: new Date().toISOString() })
    }
    const save = async (days: OwnDay[], weeks: number) => {
      const next = made(days, weeks)
      remember('draft', '')
      if (from?.own && from.id !== undefined && from.days.length === next.days.length) {
        // The same plan goes on. Workouts that were opened and not begun are made anew.
        await db.programs.put({ ...from, ...next, id: from.id, createdAt: from.createdAt })
        await db.sessions.where({ programId: from.id }).filter((s) => !s.finished && !s.exercises.some((e) => e.sets.some((x) => x.done))).delete()
        await home()
      } else await use(next)
      root.scrollTop = 0
      note('计划保存好了，可以开始训练。')
    }
    ownPlanner(
      {
        entries,
        open: openExercise,
        draw,
        avoid: wanted().avoid ?? [],
        hurt: wanted().hurt ?? [],
        save: (days, weeks) => void save(days, weeks),
        cancel: () => void (old ? home() : form()),
        cardio: cardioFields,
        often: () => often,
        core: () => choices('core', wanted()).flatMap((n) => byEnglish.get(n) ?? []),
        check: (days) => {
          const p = made(days, 6)
          return checkCard(p, p.weekdays ?? [])
        },
      },
      from ? { days: daysOf(from), weeks: from.weeks } : (saved ?? { days: [{ name: '', weekday: null, moves: [] }], weeks: 6 }),
    )
    root.scrollTop = 0
  }

  /** What the log says about recovery, or else the sleep. */
  const paceFor = (): Pace => ((me()?.sleep ?? wish.sleep) === 'poor' ? 'slow' : speed)

  async function coach(old?: Program) {
    const m = me()
    let body: { sex: 'male' | 'female'; age: number; height: number; weight: number; goal: string } | null = m && m.height && m.weight && !m.conditions.includes('eating') ? { sex: m.sex, age: m.age, height: m.height, weight: m.weight, goal: '' } : null
    try {
      const d = JSON.parse(remembered('diet') || 'null')
      if (!m && d && typeof d === 'object' && Number.isFinite(d.weight)) body = { sex: d.sex, age: d.age, height: d.height, weight: d.weight, goal: d.goal }
    } catch {
      // Goes on without the numbers.
    }
    const facts = { wish: wanted(), pace: paceFor(), limits: limits(), taken: loadTaken(remembered('taken')), body, sessions: await db.sessions.toArray(), now: old ?? null, note: '', answers: [], notes: rules()?.notes ?? [] }
    aiPlan(facts, byEnglish, (p) => checkCard(p, p.weekdays ?? [], true), (p) => void use(withCardio(p)))
  }

  async function make() {
    await use(withCardio(generate(wanted(), (name) => byEnglish.get(name), paceFor())))
  }

  /** The rules that a plan was made with, to notice when they change. */
  const mark = () => JSON.stringify({ ...rules(), notes: undefined })

  async function use(program: Program) {
    remember('rules', mark())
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
    const current = await findOrCreateSession(program, week, dayIndex, english, methods(program))
    if (!current.check && !skipped.has(current.id!) && !current.exercises.some((e) => e.sets.some((x) => x.done))) return checkIn(program, current)
    current.date = dateOf(current, new Date())
    session = current
    await greet()
    drawSession(program)
  }

  /** Pairs and drops: only for building muscle, and not beside pain or illness. In a plan of their own, people ask for them. */
  const mayMethods = (program: Program) => !program.careful && !limits().length && ['muscle', 'fat'].includes(program.goal ?? 'muscle')
  const methods = (program: Program) => mayMethods(program) && (remembered('methods') || (program.own ? 'off' : 'on')) === 'on'

  const greet = async () => {
    said = doneSets(session!) ? '接着练，前面的都记着呢。' : welcome(session!, await db.sessions.toArray(), new Date())
  }

  /** Asks how the person feels, and makes the workout smaller when needed. */
  function checkIn(program: Program, current: Session) {
    const check: Check = { sleep: 0, sore: 0, energy: 0 }
    const dialog = h('dialog', { className: 'tall', id: 'checkin' })
    const start = async (cut: (n: number) => number) => {
      if (verdict(check) !== 'go') simple(current)
      for (const e of current.exercises) {
        const plain = plainSets(e)
        e.sets = [...plain.slice(0, Math.max(1, cut(plain.length))), ...e.sets.filter((x) => x.drop)]
        if (verdict(check) !== 'rest' || !e.targetWeight) continue
        e.targetWeight = lighter(e.targetWeight)
        e.move = 'down'
        e.note = `今天状态不好，减到 ${e.targetWeight} 公斤`
        for (const x of e.sets) x.weight = e.targetWeight
      }
      current.check = check
      await db.sessions.put(current)
      dialog.close()
      session = current
      await greet()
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
      h('button', { className: 'plain', onclick: () => (skipped.add(current.id!), dialog.close(), (session = current), void greet().then(() => drawSession(program))) }, '不回答，按计划练'),
    )
    ask(dialog)
  }

  function warmCard(program: Program, s: Session) {
    const list = warmFor(s.exercises, find, english, wanted().avoid ?? [], Boolean(rules()?.calm))
    const box = h('details', { className: 'card', id: 'warm', open: !s.warm && !doneSets(s) })
    const done = () => {
      s.warm = true
      void save()
      said = `身体热起来了，开始第一组：${nextUp(s)}。`
      if (voice()) speak(said)
      drawSession(program)
    }
    box.append(
      h('summary', {}, h('b', {}, s.warm ? '热身做完了 ✓' : '先热身，约 8 分钟')),
      h('ol', { className: 'warm' },
        h('li', {}, '快走、慢骑或原地踏步 5 分钟，到身体发热、微微出汗'),
        ...list.map(([id, much]) => h('li', {}, h('button', { className: 'link', onclick: () => openExercise(id) }, find(id)!.name), `：${much}`)),
        h('li', {}, '每个用重量的动作，正式组之前先用很轻的重量做 1–2 组'),
      ),
      s.warm ? '' : h('button', { className: 'main', id: 'warm-done', onclick: done }, '热身做完了'),
    )
    return box
  }

  /** The last words of the company, above the exercises. */
  let said = ''
  const voice = () => remembered('voice') === 'on'
  function companyBar(s: Session) {
    const [done, all] = [doneSets(s), allSets(s)]
    const toggle = h('button', { className: 'small', id: 'voice', ariaPressed: String(voice()) }, voice() ? '🔊 语音开' : '🔈 语音关')
    toggle.onclick = () => {
      remember('voice', voice() ? '' : 'on')
      toggle.setAttribute('aria-pressed', String(voice()))
      toggle.textContent = voice() ? '🔊 语音开' : '🔈 语音关'
      if (voice()) speak('语音打开了。每组做完，和休息结束时，我会提醒你。')
      else if ('speechSynthesis' in window) speechSynthesis.cancel()
    }
    const bar = h('div', { className: 'progress', role: 'progressbar', ariaLabel: '今天的进度', ariaValueMin: '0', ariaValueMax: String(all), ariaValueNow: String(done) })
    bar.style.setProperty('--done', `${all ? (100 * done) / all : 0}%`)
    return h('div', { className: 'company', id: 'company' }, h('div', { className: 'row' }, h('b', {}, `${done} / ${all} 组`), toggle), bar, h('p', { role: 'status' }, said))
  }

  const save = () => (session ? db.sessions.put(session) : undefined)

  function drawSession(program: Program) {
    const s = session!
    const top = root.scrollTop
    draw(
      h('button', { className: 'plain back', onclick: () => void home() }, '‹ 返回计划'),
      h('h1', {}, program.days[s.dayIndex].name),
      h('p', { className: 'quiet' }, `第 ${s.week} 周 · 每组结束时，感觉还能再做 ${spare(program, s.week) + (s.check && verdict(s.check) !== 'go' ? 1 : 0)} 次左右就停`),
      isSport(program.goal ?? 'muscle') && program.level !== 'new' && s.exercises.some((e) => e.slot === 'squat') && s.exercises.some((e) => e.slot === 'jump' || e.slot === 'bound') && h('p', { className: 'told' }, '深蹲和跳可以穿插着做：做 1 组深蹲，休息 2–3 分钟，再全力跳 1 组。'),
      companyBar(s),
      warmCard(program, s),
      ...s.exercises.map((_, i) => exerciseCard(program, i)),
      methodsCard(program),
      h('button', { id: 'finish', className: 'main', onclick: () => void finish() }, '完成训练'),
    )
    root.scrollTop = top
  }

  function methodsCard(program: Program) {
    if (!mayMethods(program)) return null
    const pick = (on: boolean) => h('button', { ariaPressed: String(methods(program) === on), data: { methods: on ? 'on' : 'off' }, onclick: () => (remember('methods', on ? 'on' : 'off'), drawSession(program), note('下次训练开始生效。这次可以在每个动作下面单独改。')) }, on ? '自动安排' : '不用')
    return h(
      'details',
      { className: 'card', id: 'methods' },
      h('summary', {}, h('b', {}, '超级组和递减组')),
      h('p', {}, '超级组：两个动作轮流做，各做一组再休息，省时间。只配互不影响的小动作，比如二头和三头。'),
      h('p', {}, '递减组：最后一组做完马上减两成重量接着做。只在同一个重量连续 3 次没进步时，给小动作加一组。'),
      h('p', { className: 'quiet' }, `练完 ${KNOWN} 次、熟悉动作以后才会出现。每次最多各一个，睡不好或很累的那天不排。`),
      h('fieldset', {}, h('legend', {}, '以后的训练'), pick(true), pick(false)),
    )
  }

  const MOVES = { first: '第一次', up: '↑ 加重', same: '＝ 重量不变', down: '↓ 减重' }

  /** Other ways to do an exercise, for this workout. */
  function ways(e: ExerciseLog, index: number, again: () => void) {
    const s = session!
    const other = partner(s.exercises, e)
    const next = s.exercises[index + 1]
    const begun = (x: ExerciseLog) => x.sets.some((y) => y.done)
    const change = (act: () => void) => () => (act(), void save(), again())
    const buttons = [
      other && h('button', { data: { apart: e.id }, onclick: change(() => (delete e.pair, delete other.pair)) }, '分开做'),
      !other && next && !next.pair && !begun(e) && !begun(next) && h('button', { data: { pair: e.id }, onclick: change(() => pair(s.exercises, index, index + 1)) }, `和「${next.name}」轮流做`),
      hasDrop(e) ? h('button', { data: { undrop: e.id }, onclick: change(() => (e.sets = plainSets(e))) }, '去掉递减组') : canDrop(e) && !e.sets.every((x) => x.done) && h('button', { data: { drop: e.id }, onclick: change(() => addDrop(e)) }, '最后加递减组'),
    ].filter((x): x is HTMLButtonElement => Boolean(x))
    return buttons.length ? h('details', { className: 'ways' }, h('summary', {}, '换个做法'), h('div', { className: 'tools' }, ...buttons)) : null
  }

  function exerciseCard(program: Program, index: number) {
    const s = session!
    const e = s.exercises[index]
    const body = isBodyweight(english(e.id))
    const again = () => drawSession(program)
    const other = partner(s.exercises, e)
    return h(
      'section',
      { className: `card work${other ? ' paired' : ''}` },
      h('div', { className: 'row' }, h('h2', {}, e.name, ' ', star(e.id, e.name)), !!e.move && h('small', { className: `tag ${e.move}` }, MOVES[e.move])),
      h('p', { className: 'quiet' }, `${plainSets(e).length} 组 × ${amount(e)} · 休息 ${e.rest} 秒`),
      !!other && h('p', { className: 'told' }, `超级组：和「${other.name}」轮流做，各做一组再休息。器械被占了就点“换个做法”分开做。`),
      canCheck(e.id) && h('button', { data: { check: e.id }, onclick: () => openCheck(entries, openExercise, e.id) }, '拍视频检查动作（试用）'),
      hasDrop(e) && h('p', { className: 'told' }, '最后是递减组：做完上一组，马上减重量接着做，到还剩 1 次左右就停。'),
      h('p', {}, e.note),
      e.previous.length > 0 && h('p', { className: 'quiet' }, `上次：${e.previous.map((x) => setText(x, e.unit)).join('，')}`),
      h('div', { className: 'tools four' }, h('button', { onclick: () => openExercise(e.id) }, '看 3D 动作'), h('button', { data: { how: e.id }, onclick: () => openExercise(e.id, STEPS) }, '动作步骤'), h('button', { onclick: () => swap(program, index) }, '换动作'), h('button', { data: { wrong: e.id }, onclick: () => trouble(e.id, program) }, '不对劲')),
      warmup(e, index),
      h('div', { className: 'set head' }, h('span', {}, '组'), h('span', {}, body ? '负重 kg' : '重量 kg'), h('span', {}, e.unit ? '秒数' : '次数'), h('span', {}, '完成')),
      ...e.sets.map((set, n) => {
        const weight = number(set.weight, body ? '自重' : '—', 'decimal', (v) => ((set.weight = v), void save()))
        const reps = number(set.reps ?? goalOf(e, set), String(goalOf(e, set)), 'numeric', (v) => ((set.reps = v), void save()))
        weight.ariaLabel = `${e.name} 第 ${n + 1} 组重量`
        reps.ariaLabel = `${e.name} 第 ${n + 1} 组次数`
        return h(
          'div',
          { className: `set${set.done ? ' done' : ''}${set.drop ? ' drop' : ''}` },
          h('span', {}, set.drop ? '减' : String(n + 1)),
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
              if (!set.done) s.date = dateOf(s, new Date())
              set.done = !set.done
              if (set.done) {
                set.reps ??= goalOf(e, set)
                // The other sets follow what was really lifted, unless the person wrote something else there.
                const weight = set.drop ? null : adjust(set, e)
                if (weight !== null) {
                  const planned = e.targetWeight
                  for (const x of e.sets.slice(n + 1)) {
                    if (x.done) continue
                    if (x.drop) x.weight = lighter(weight, 0.8)
                    else if (x.weight === null || x.weight === planned) x.weight = weight
                  }
                  e.targetWeight = weight
                }
                said = cheer(s, index, n)
                if (weight !== null && set.weight && weight !== set.weight && e.sets.some((x) => !x.done && !x.drop)) said = `${weight > set.weight ? '比计划轻松' : '有点重'}，后面几组改成 ${weight} 公斤。${said}`
                const after = nextUp(s)
                rest(breakAfter(s, e), after)
                if (voice()) speak(said)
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
        h('button', { onclick: () => (e.sets.splice(plainSets(e).length, 0, { weight: plainSets(e).at(-1)?.weight ?? e.targetWeight, reps: null, rir: null, done: false }), void save(), again()) }, '加一组'),
        plainSets(e).length > 1 && h('button', { onclick: () => (e.sets.splice(plainSets(e).length - 1, 1), void save(), again()) }, '减一组'),
      ),
      ways(e, index, again),
    )
  }

  function swap(program: Program, index: number) {
    const s = session!
    const e = s.exercises[index]
    const taken = new Set(s.exercises.map((x) => x.id))
    const names = (['gym', 'dumbbell', 'body'] as Gear[]).flatMap((gear) => choices(e.slot, { gear, level: 'some' }))
    const near = wish.have
    const options = [...new Set([...(near ? choices(e.slot, { gear: 'gym', have: near, level: 'some' }) : []), ...names])].map((n) => byEnglish.get(n)).filter((x): x is Entry => x !== undefined && !taken.has(x.id))
    // What can be done with the things at hand comes first.
    if (near) options.sort((a, b) => Number(canDo(b.id, near)) - Number(canDo(a.id, near)))
    const mine = favs().flatMap((id) => byId.get(id) ?? []).filter((x) => slotOf(x) === e.slot && !taken.has(x.id) && (!near || canDo(x.id, near)))
    options.splice(0, options.length, ...new Set([...mine, ...options]))
    const dialog = h('dialog', {})
    const change = async (to: Entry) => {
      const base: Exercise = { id: to.id, name: to.name, slot: e.slot, startSets: e.startSets, maxSets: e.maxSets, repMin: e.repMin, repMax: e.repMax, rest: e.rest }
      if (isBodyweight(to.english) !== isBodyweight(english(e.id))) Object.assign(base, shape(e.slot, { ...wanted(), gear: isBodyweight(to.english) ? 'body' : 'gym' }))
      s.exercises[index] = { ...(await logFor(base, to.english, plainSets(e).length, s.id)), ...(e.pair && { pair: e.pair }) }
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
      ...options.map((o) => h('button', { onclick: () => void change(o) }, isFav(o.id) ? `★ ${o.name}` : o.name, h('small', {}, needText(o.id) || '徒手'))),
      h('button', { className: 'plain', onclick: () => dialog.close() }, '取消'),
    )
    ask(dialog)
  }

  async function everything() {
    return JSON.stringify({
      app: 'fit3d',
      lang,
      programs: await db.programs.toArray(),
      sessions: await db.sessions.toArray(),
      eaten: await db.eaten.toArray(),
      foods: await db.foods.toArray(),
      weights: await db.weights.toArray(),
      // The key of the photo service stays on the phone.
      diet: remembered('diet'),
      me: remembered('me'),
      rules: remembered('rules'),
      taken: remembered('taken'),
      limits: remembered('limits'),
      favs: favs(),
      tests: await db.tests.toArray(),
      cardio: await db.cardio.toArray(),
    })
  }
  const backupFile = async () => new File([await everything()], `健身备份-${new Date().toLocaleDateString('sv')}.json`, { type: 'application/json' })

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

  /** What the workout was, before the plan comes back. */
  const wellDone = (r: ReturnType<typeof summary>) =>
    new Promise<void>((go) => {
      const dialog = h('dialog', { id: 'welldone' })
      dialog.append(
        h('h2', {}, r.total === 1 ? '第一次训练完成 🎉' : '练完了，辛苦了 💪'),
        ...r.lines.map((l) => h('p', {}, l)),
        ...(r.gains.length ? [h('h3', {}, '比上次进步的'), h('ul', { className: 'checked' }, ...r.gains.map((g) => h('li', { className: 'yes' }, g)))] : []),
        h('p', { className: 'quiet' }, '接下来喝水、吃饭、睡好。身体是在休息时变强的。'),
        h('button', { className: 'main', id: 'welldone-ok', onclick: () => dialog.close() }, '好'),
      )
      if (voice()) speak(`练完了，辛苦了。${r.lines[0]}`)
      ask(dialog)
      dialog.addEventListener('close', () => go())
    })

  async function finish() {
    const s = session!
    const done = s.exercises.flatMap((e) => e.sets).filter((x) => x.done).length
    const all = s.exercises.flatMap((e) => e.sets).length
    const end = async () => {
      const report = summary(s, await db.sessions.toArray(), new Date())
      s.finished = true
      await save()
      rest(0)
      if (done) await wellDone(report)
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
    const apart = !APPLE ? null : installed() ? '苹果手机里，Safari 下过的模型在图标里用不了，这里要另外下载或导入一次。Safari 里那份可以删掉，腾出空间。' : '准备用主屏幕图标的话，请在图标里下载，不要在这里下。苹果手机把两边的模型分开存，在两边都下会占两份空间。'
    const box = h('section', { className: 'card' }, h('h2', {}, '离线下载（可选）'), apart && h('p', { className: 'told' }, apart), status)
    const buttons = () => box.querySelectorAll(':scope > button')
    let packs: HTMLElement | null = null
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
      const wantedPacks = packsOf(program)
      const state = await offlineState(sex, wantedPacks)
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
          dispatchEvent(new CustomEvent('models'))
        }
        box.append(button)
      }
      if (state.plan) add('plan', `计划里的动作 · ${who}`, state.plan, sex, wantedPacks)
      add('male', '全部动作 · 男模型', state.male, 'male')
      add('female', '全部动作 · 女模型', state.female, 'female')
      if (state.kept) {
        const confirmRemoval = () => {
          const dialog = h('dialog', {})
          const remove = async () => {
            await removeAll()
            dialog.close()
            dispatchEvent(new CustomEvent('models'))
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
      // Kept as it is, with what it just said.
      packs ??= importBox()
      box.append(packs)
    }
    const again = () => (box.isConnected ? void show() : removeEventListener('models', again))
    addEventListener('models', again)
    void show().catch(() => (status.textContent = '暂时无法检查离线数据。'))
    return box
  }

  /** On an iPhone, Safari and the icon keep separate data. The clipboard takes it across. */
  function carry(takeIn: (text: string) => boolean) {
    const status = h('p', { className: 'quiet', role: 'status' })
    const box = (...children: Child[]) => h('div', { className: 'steps', id: 'carry' }, ...children, status)
    if (!installed()) {
      const copy = () => {
        // The text is not ready yet when the button is pressed, and Safari only waits for a promise.
        const text = everything()
        const done = 'ClipboardItem' in window ? navigator.clipboard.write([new ClipboardItem({ 'text/plain': text.then((t) => new Blob([t], { type: 'text/plain' })) })]) : text.then((t) => navigator.clipboard.writeText(t))
        done.then(() => (status.textContent = '复制好了。现在从主屏幕图标打开，在“训练”页最下面点“粘贴数据”。')).catch(() => (status.textContent = '没有复制成功。请改用下面的“现在备份”，再到图标里点“用备份恢复”。'))
      }
      return box(h('h3', {}, '搬到主屏幕图标'), h('p', {}, '苹果手机里，Safari 和主屏幕图标的数据是分开存的，不会自动同步。请选定一个入口一直用，推荐用图标。'), h('button', { data: { copy: '' }, onclick: copy }, '复制数据'))
    }
    const area = h('textarea', { rows: 3, hidden: true, placeholder: '在这里长按，选“粘贴”', ariaLabel: '粘贴数据' })
    const take = (text: string) => {
      const good = takeIn(text)
      status.textContent = good ? '' : '剪贴板里没有找到数据。请先在 Safari 里打开网页，点“复制数据”。'
      return good
    }
    area.oninput = () => area.value.length > 20 && take(area.value) && (area.value = '')
    const paste = async () => {
      try {
        take(await navigator.clipboard.readText())
      } catch {
        area.hidden = false
        status.textContent = '请在上面的框里长按，选“粘贴”。'
      }
    }
    return box(h('h3', {}, 'Safari 里有数据？搬过来'), h('p', {}, '先在 Safari 里打开网页，在“训练”页最下面点“复制数据”，再回到这里点“粘贴数据”。这里现有的记录会被替换。'), h('button', { data: { paste: '' }, onclick: () => void paste() }, '粘贴数据'), area)
  }

  function backup() {
    const file = h('input', { type: 'file', accept: '.json,application/json', hidden: true, ariaLabel: '选择备份文件' })
    const status = h('p', { className: 'quiet' }, '计划、训练和饮食记录只存在这台手机的这个浏览器里。有了备份文件，换手机或数据丢了都能恢复。')
    const takeIn = (text: string) => {
      try {
        const data = JSON.parse(text)
        if (data.app !== 'fit3d' || !Array.isArray(data.programs) || !Array.isArray(data.sessions)) throw new Error('format')
        for (const p of data.programs as Program[]) if (!Array.isArray(p.days) || !p.days.every((d) => Array.isArray(d.exercises)) || !soundCardio(p.cardio)) throw new Error('format')
        for (const s of data.sessions as Session[]) if (!Array.isArray(s.exercises) || !s.exercises.every((e) => Array.isArray(e.sets) && e.slot in SLOTS)) throw new Error('format')
        const nutrients = (x: Record<string, unknown>) => ['kcal', 'protein', 'carbs', 'fat', 'grams'].every((k) => Number.isFinite(x[k]))
        for (const key of ['eaten', 'foods', 'weights', 'tests', 'cardio']) if (data[key] !== undefined && !Array.isArray(data[key])) throw new Error('format')
        if (!(data.eaten ?? []).every((x: Record<string, unknown>) => typeof x.date === 'string' && typeof x.name === 'string' && nutrients(x))) throw new Error('format')
        if (!(data.foods ?? []).every((x: { name: unknown; per100: unknown }) => typeof x.name === 'string' && Array.isArray(x.per100) && x.per100.length === 4 && x.per100.every(Number.isFinite))) throw new Error('format')
        if (!(data.weights ?? []).every((x: { date: unknown; kg: unknown }) => typeof x.date === 'string' && Number.isFinite(x.kg))) throw new Error('format')
        if (!(data.tests ?? []).every((x: { kind: unknown; date: unknown; value: unknown }) => typeof x.kind === 'string' && typeof x.date === 'string' && Number.isFinite(x.value))) throw new Error('format')
        if (!(data.cardio ?? []).every((x: { kind: string; date: unknown; minutes: unknown }) => x.kind in CARDIO && typeof x.date === 'string' && Number.isFinite(x.minutes))) throw new Error('format')
        const dialog = h('dialog', {})
        const replace = async () => {
          await db.transaction('rw', [db.programs, db.sessions, db.eaten, db.foods, db.weights, db.tests, db.cardio], async () => {
            await db.programs.clear()
            await db.sessions.clear()
            await db.programs.bulkAdd(data.programs)
            await db.sessions.bulkAdd(data.sessions)
            // Older backups have no food in them: then what is on the phone stays.
            for (const key of ['eaten', 'foods', 'weights', 'tests', 'cardio'] as const) {
              if (!data[key]) continue
              await db.table(key).clear()
              await db.table(key).bulkAdd(key === 'weights' ? data[key].map(({ date, kg, fat }: { date: string; kg: number; fat?: unknown }) => ({ date, kg, ...(soundFat(fat) && { fat }) })) : data[key])
            }
          })
          if (typeof data.diet === 'string' && data.diet) remember('diet', data.diet)
          if (typeof data.me === 'string' && loadMe(data.me)) remember('me', JSON.stringify(loadMe(data.me)))
          if (typeof data.rules === 'string') remember('rules', data.rules)
          if (typeof data.taken === 'string') remember('taken', JSON.stringify(loadTaken(data.taken)))
          if (Array.isArray(data.favs)) setFavs(loadFavs(JSON.stringify(data.favs)).filter((id) => byId.has(id)))
          if (typeof data.limits === 'string') remember('limits', JSON.stringify(loadLimits(data.limits).filter((l) => l.changed.every((c) => c.from.slot in SLOTS))))
          remember('named', data.lang === 'en' ? 'en' : 'zh')
          dispatchEvent(new Event('restored'))
          await rename()
          dialog.close()
          await home()
        }
        dialog.append(h('h2', {}, '用备份替换现有数据？'), h('p', {}, `备份里有 ${data.sessions.length} 次训练。这台手机上现有的计划和记录会被覆盖。`), h('button', { className: 'main', onclick: () => void replace() }, '替换'), h('button', { className: 'plain', onclick: () => dialog.close() }, '取消'))
        ask(dialog)
        return true
      } catch {
        return false
      }
    }
    file.onchange = async () => {
      const text = (await file.files?.[0]?.text().catch(() => '')) ?? ''
      if (!takeIn(text)) status.textContent = '这不是有效的备份文件，没有改动任何数据。'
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
      APPLE && carry(takeIn),
      when,
      h('fieldset', {}, h('legend', {}, APPLE ? '练完后提醒我备份' : '练完后自动备份'), ...options),
      h('p', { className: 'quiet' }, APPLE ? '苹果手机不让网页自己存文件，所以练完会弹出提示，选“存储到文件”就行。' : '备份会下载到手机的“下载”文件夹。'),
      h('button', { onclick: () => void save() }, '现在备份'),
      h('button', { onclick: () => file.click() }, '用备份恢复'),
      file,
    )
  }

  /** After a change of the language, saved names follow. */
  async function rename() {
    if ((remembered('named') || 'zh') === lang) return
    const say = await savedNames()
    const move = (e: { id: string; name: string; note?: string }) => {
      e.name = byId.get(e.id)?.name ?? e.name
      if (e.note) e.note = say(e.note)
    }
    await db.programs.toCollection().modify((p) => {
      p.name = !p.goal || p.own ? say(p.name) : p.ai ? `${titleOf({ goal: p.goal, focus: p.focus })} · AI 定制` : `${titleOf({ goal: p.goal, focus: p.focus })} · 每周 ${p.days.length} 天`
      for (const d of p.days) {
        d.name = say(d.name)
        d.exercises.forEach(move)
      }
    })
    await db.sessions.toCollection().modify((s) => s.exercises.forEach(move))
    await db.eaten.toCollection().modify((e) => {
      e.name = say(e.name)
    })
    remember('named', lang)
    dispatchEvent(new Event('restored'))
  }

  // What the person told may change the form or stop the plan.
  addEventListener('me', () => void home())
  try {
    const old = JSON.parse(localStorage.getItem('wish') ?? 'null')
    if (old && old.goal in GOALS && old.gear in GEAR && old.level in LEVEL && old.days >= 2 && old.days <= 6) {
      const parts = Array.isArray(old.parts) && old.parts.length >= old.days && old.parts.every((d: unknown) => Array.isArray(d) && d.every((p) => p in PARTS))
      const kept = Array.isArray(old.weekdays) && old.weekdays.length <= old.days && old.weekdays.every((w: unknown) => Number.isInteger(w) && (w as number) >= 0 && (w as number) < 7)
      if (![1, 3, 5].includes(old.play)) delete old.play
      if (Array.isArray(old.focus)) old.focus = old.focus.filter((f: unknown) => typeof f === 'string' && f in FOCUS).slice(0, 2)
      else delete old.focus
      if (Array.isArray(old.have)) old.have = old.have.filter(isThing)
      else delete old.have
      Object.assign(old, { time: [45, 60, 90].includes(old.time) ? old.time : 60, sleep: old.sleep === 'poor' ? 'poor' : 'good', twice: old.twice !== false, weekdays: kept ? old.weekdays : [] })
      wish = { ...wish, ...old, style: old.style in STYLES ? old.style : 'auto', parts: parts ? old.parts : suggestedParts(old.days) }
    }
  } catch {
    // Start with the usual choices.
  }
  // The app stayed open over night.
  addEventListener('awake', () => {
    if (drawn === local()) return
    const dialog = document.querySelector<HTMLDialogElement>('dialog[open]')
    if (session) {
      // A workout of an earlier day is over, also when nobody pressed the button at the end.
      if (session.finished || local(session.date) === local() || dateOf(session, new Date()) === session.date) return
      dialog?.close()
      rest(0)
      void home()
    } else if (root.querySelector('.week .now') && !dialog) void home()
  })
  rename().then(home).catch(() => draw(h('h1', {}, '训练计划'), h('p', {}, '这个浏览器不能保存数据，计划功能用不了。请关闭无痕模式，或换用 Safari（苹果）、Chrome（安卓）打开。')))
}

/** "今天", "明天" or "周三（12月30日）". */
const dayName = (date: string, now: string) => {
  const ahead = between(now, date)
  return ahead === 0 ? '今天' : ahead === 1 ? '明天' : `${WEEK[new Date(`${date}T12:00:00`).getDay()]}（${day(`${date}T12:00:00`)}）`
}
const isCore = (e: Exercise) => e.slot === 'core' || e.slot === 'twist'
const setText = (s: SetLog, unit?: 'sec') => (s.weight ? `${s.weight} kg × ${s.reps ?? 0}${unit ? 's' : ''}` : unit ? `${s.reps ?? 0} 秒` : `${s.reps ?? 0} 次`)

const EVERY = { each: '每次', week: '每周一次', never: '关闭' }
/** Opened from the icon on the home screen. */
export const installed = () => matchMedia('(display-mode: standalone)').matches || (navigator as { standalone?: boolean }).standalone === true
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

let coming = ''
function rest(seconds: number, next = coming) {
  coming = next
  $('next').textContent = next ? `下一组：${next}` : ''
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
    if (left > -3) {
      beep()
      if (remembered('voice') === 'on') setTimeout(() => speak(`休息结束。${coming}`), 900)
    }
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
    if (!document.hidden) dispatchEvent(new Event('awake'))
  })
}

export function keepAwake(on: boolean) {
  awake = on
  if (!on) return void lock?.release().catch(() => undefined)
  navigator.wakeLock?.request('screen').then((l) => (lock = l)).catch(() => undefined)
}
