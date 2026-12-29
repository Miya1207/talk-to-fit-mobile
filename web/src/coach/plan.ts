import { GENTLE, hardOn, SITES, type Limit } from '../body/pain'
import { SUPPLEMENTS, type Supplement, type Taken } from '../diet/supplements'
import type { Exercise, Program, Session, TrainingDay } from '../plan/db'
import { choices, FOCUS, idOf, isSport, shape, SLOTS, SPORT, titleOf, type Wish } from '../plan/generate'
import { layout, type Pace } from '../plan/recovery'
import { ENOUGH, GROUPS, POWER, type Worked } from '../plan/volume'
import { lines, objectIn } from './service'
import { THINGS } from '../gear'

export type Entry = Worked & { name: string; english: string }
export interface Facts {
  wish: Wish
  pace: Pace
  limits: Limit[]
  taken: Taken
  body: { sex: 'male' | 'female'; age: number; height: number; weight: number; goal: string } | null
  sessions: Session[]
  now: Program | null
  note: string
  answers: { ask: string; answer: string }[]
  /** What the person's health and age ask for. */
  notes: string[]
  /** Nothing about the person is sent, only what the plan should look like. */
  private?: boolean
}

/** The exercises that an assistant may choose from: those of the plan for this gear, without what hurts. */
export function allowed(wish: Wish, byEnglish: Map<string, Entry>) {
  const list = new Map<string, { entry: Entry; slot: string }>()
  for (const slot of Object.keys(SLOTS)) {
    const names = wish.have ? choices(slot, wish) : [...choices(slot, wish), ...(wish.gear === 'gym' ? choices(slot, { ...wish, gear: 'dumbbell' }) : []), ...(wish.gear === 'gym' ? (GENTLE[slot] ?? []) : [])]
    for (const name of names) {
      const entry = byEnglish.get(name)
      if (entry && !list.has(entry.id) && !hardOn(name, wish.avoid ?? [], wish.hurt)) list.set(entry.id, { entry, slot })
    }
  }
  return list
}

const STYLE: Record<string, string> = { auto: '由你决定', parts: '分部位', full: '全身', half: '上下肢分开', ppl: '推拉腿', custom: '自选部位' }
const DAYS = ['周日', '周一', '周二', '周三', '周四', '周五', '周六']

export function prompt(f: Facts, list: ReturnType<typeof allowed>): string {
  const w = f.wish
  const recent = f.sessions
    .filter((s) => s.finished)
    .sort((a, b) => b.date.localeCompare(a.date))
    .slice(0, 6)
    .map((s) => `${s.date.slice(0, 10)}：${s.exercises.map((e) => ({ e, sets: e.sets.filter((x) => x.done) })).filter((x) => x.sets.length).map(({ e, sets }) => `${e.name} ${sets.map((x) => `${x.weight ? `${x.weight}kg×` : ''}${x.reps ?? 0}`).join('/')}`).join('；')}`)
  const facts = [
    `目标：${titleOf(w)}`,
    w.focus?.length && w.goal === 'muscle' && `主要为了好看，想突出：${w.focus.map((f) => FOCUS[f].label).join('、')}。这些部位多排，其他部位少排一点但不能不练；不要承诺能减掉某个部位的脂肪，也不要建议节食`,
    isSport(w.goal) && `${SPORT[w.goal].about}本人每周练这项运动 ${{ 1: '0–2', 3: '3–4', 5: '5 次以上' }[w.play ?? 1]} 次，力量训练是辅助，不要练到影响运动本身`,
    `每周 ${w.days} 天，每次最多 ${w.time} 分钟`,
    w.have ? `手边只有这些器材：${w.have.map((t) => THINGS[t]).join('、') || '什么都没有，只能徒手'}` : `器械：${{ gym: '健身房', dumbbell: '只有哑铃', body: '徒手，最好有单杠' }[w.gear]}`,
    `经验：${{ new: '不到半年', some: '半年到两年', much: '两年以上' }[w.level]}`,
    !isSport(w.goal) && `喜欢的分法：${STYLE[w.style]}`,
    w.weekdays.length === w.days && `能练的日子：${w.weekdays.map((d) => DAYS[d]).join('、')}`,
    !f.private && `恢复速度：${{ slow: '偏慢', normal: '一般', fast: '偏快' }[f.pace]}；睡眠：${w.sleep === 'poor' ? '经常不到 6 小时' : '7 小时左右'}`,
    f.body && `${f.body.sex === 'male' ? '男' : '女'}，${f.body.age} 岁，${f.body.height} 厘米，${f.body.weight} 公斤`,
    f.notes.length && `身体情况带来的要求（必须遵守）：${f.notes.join(' ')}`,
    w.liked && `本人收藏的常练动作，合适就优先用（id）：${Object.values(w.liked).flat().map(idOf).join('、')}`,
    w.minRep && `每组至少 ${w.minRep} 次`,
    w.calm && '不要跳跃和快速提拉（已从列表去掉）',
    f.limits.length && `现在不舒服的地方：${f.limits.map((l) => `${SITES[l.site]}（疼 ${l.score}/10，从 ${l.since} 开始）`).join('、')}。会加重它的动作已经从列表里去掉`,
    Object.keys(f.taken).length && `在吃的补剂：${(Object.keys(f.taken) as Supplement[]).map((s) => SUPPLEMENTS[s].label).join('、')}。不要因此增加训练量`,
    recent.length && `最近的训练：\n${recent.join('\n')}`,
    f.now && `现在的计划：${f.now.days.map((d) => `${d.name}：${d.exercises.map((e) => `${e.id}×${e.startSets}-${e.maxSets}组`).join('，')}`).join(' | ')}`,
    f.note.trim() && `本人补充：${f.note.trim().slice(0, 1000)}`,
    ...f.answers.filter((a) => a.answer.trim()).map((a) => `你问过“${a.ask}”，回答：${a.answer.trim().slice(0, 300)}`),
  ].filter(Boolean)
  return `你是谨慎的力量训练教练。请根据下面的情况，制定一份 6 周训练计划。

【情况】
${facts.join('\n')}

【必须遵守】
1. 正好 ${w.days} 个训练日，每天 3–9 个动作，时间不超过 ${w.time} 分钟（每组按 40 秒加休息算）。
2. 只能用下面列表里的动作，原样写它的 id，不能自己编。
3. ${isSport(w.goal) ? `${SPORT[w.goal].focus.map((g) => GROUPS[g].label).join('、')}和核心每周至少练 2 次` : '除非本人要求，每个大肌群（胸、背、大腿前侧、大腿后侧、臀）和核心每周至少练 2 次'}，同一块肌肉中间隔 2 天。
4. 一块肌肉一次不超过 ${ENOUGH} 组。大肌群每周组数：新手 6–10 组，有基础 10–14 组，老手 12–18 组；目标是力量或运动能力时少三分之一左右。
5. 长力量用 4–6 次的大重量；增肌 5–30 次都可以；新手不低于 5 次。大动作休息 120–180 秒，小动作 60–90 秒。
6. 跳跃和快速提拉放最前面，每次全力 3–5 次，每次训练不超过 80 跳。
7. 不要诊断疾病，不要建议药物。有危险信号就在 why 里提醒看医生。
8. 信息不够、会明显影响计划时，在 ask 里问最多 3 个问题，同时仍给出一份稳妥的计划。

【可用的动作】id｜名称｜用途
${[...list.values()].map(({ entry, slot }) => `${entry.id}｜${entry.name}｜${SLOTS[slot].label}`).join('\n')}

【回复格式】只回复 JSON，不要别的文字：
{"days":[{"name":"全身 A","exercises":[{"id":"动作id","sets":3,"setsLast":4,"repMin":6,"repMax":10,"rest":120}]}],"why":["为什么这样安排，最多 5 条，每条一句话"],"ask":["想再了解的问题"]}
sets 是第 1 周的组数，setsLast 是第 6 周的组数。`
}

export interface Draft {
  program: Program
  why: string[]
  ask: string[]
  /** What was changed to stay inside the rules. */
  fixed: string[]
}
const whole = (value: unknown, low: number, high: number, usual: number) => {
  const n = Math.round(typeof value === 'string' ? parseFloat(value) : (value as number))
  return Number.isFinite(n) ? Math.min(high, Math.max(low, n)) : usual
}

/** Reads the plan of an assistant. It is a stranger's text: unknown exercises go, and every number is held to the limits. */
export function readPlan(text: string, wish: Wish, list: ReturnType<typeof allowed>, pace: Pace, start = new Date().getDay()): Draft {
  const data = objectIn(text)
  if (!Array.isArray(data.days) || !data.days.length) throw new Error('no days')
  const fixed: string[] = []
  let unknown = 0
  let cut = 0
  const days: TrainingDay[] = []
  for (const raw of data.days.slice(0, wish.days) as Record<string, unknown>[]) {
    if (!raw || !Array.isArray(raw.exercises)) continue
    const exercises: Exercise[] = []
    for (const e of raw.exercises.slice(0, 12) as Record<string, unknown>[]) {
      const found = typeof e?.id === 'string' ? list.get(e.id) : undefined
      if (!found) {
        unknown++
        continue
      }
      if (exercises.some((x) => x.id === found.entry.id)) continue
      const usual = shape(found.slot, wish)
      const power = POWER.has(found.slot)
      const repMin = whole(e.repMin, power ? 1 : Math.max(wish.minRep ?? 0, wish.level === 'new' ? 5 : 3), power ? 10 : 25, usual.repMin)
      const startSets = whole(e.sets, 1, wish.light ? 3 : 5, 3)
      const last = whole(e.setsLast, startSets, Math.min(wish.light ? 3 : 6, startSets + 2), startSets)
      exercises.push({ id: found.entry.id, name: found.entry.name, slot: found.slot, repMin, repMax: Math.max(repMin + 1, whole(e.repMax, repMin, power ? 12 : 30, usual.repMax)), rest: whole(e.rest, 45, 300, usual.rest), startSets, maxSets: power ? startSets : last })
    }
    // A muscle never gets more sets in one workout than studies support.
    for (const field of ['startSets', 'maxSets'] as const)
      for (const group of Object.keys(GROUPS) as (keyof typeof GROUPS)[]) {
        const part = (x: Exercise) => {
          const share = Math.max(0, ...list.get(x.id)!.entry.muscles.filter((m) => GROUPS[group].muscles.includes(m.english)).map((m) => m.share))
          return (share >= 0.75 ? 1 : share >= 0.3 ? 0.5 : 0) * (POWER.has(x.slot) ? 0.5 : 1)
        }
        while (exercises.reduce((s, x) => s + x[field] * part(x), 0) > ENOUGH) {
          const most = exercises.filter((x) => part(x) > 0 && x[field] > 1).sort((a, b) => b[field] - a[field])[0]
          if (!most) break
          most[field]--
          cut++
        }
      }
    const seconds = (field: 'startSets' | 'maxSets') => exercises.reduce((s, x) => s + x[field] * (40 + x.rest), 0) / 60
    for (const field of ['startSets', 'maxSets'] as const)
      while (seconds(field) > wish.time + 5) {
        const most = [...exercises].reverse().sort((a, b) => b[field] - a[field])[0]
        if (most[field] > 1) most[field]--
        else exercises.pop()
        cut++
      }
    for (const x of exercises) x.maxSets = Math.max(x.maxSets, x.startSets)
    const name = typeof raw.name === 'string' && raw.name.trim() ? raw.name.trim().slice(0, 24) : `第 ${days.length + 1} 天`
    if (exercises.length) days.push({ name, exercises })
  }
  if (days.length !== wish.days || days.some((d) => d.exercises.length < 2)) throw new Error('days')
  if (unknown) fixed.push(`去掉了 ${unknown} 个动作库里没有、或现在不适合你的动作`)
  if (cut) fixed.push('减少了几组，避免时间太长，或一块肌肉一次练太多')
  const byId = (id: string) => list.get(id)?.entry
  const place = layout(days, byId, 1, pace, start, wish.weekdays.length === days.length ? wish.weekdays : null, true)
  return {
    program: { goal: wish.goal, level: wish.level, sleep: wish.sleep, careful: wish.careful, ai: true, ...(wish.focus && wish.goal === 'muscle' && { focus: wish.focus }), weekdays: place.weekdays, name: `${titleOf(wish)} · AI 定制`, weeks: 6, days: place.order.map((i) => days[i]), status: 'active', createdAt: new Date().toISOString() },
    why: lines(data.why, 5),
    ask: lines(data.ask, 3),
    fixed,
  }
}

/** Asks about a pain or a strange feeling, after the fixed rules have ruled out what needs a doctor. */
export const bodyPrompt = (text: string) => `你是谨慎的力量训练教练，不是医生。固定规则已经排除了需要急诊的情况。请根据下面的描述，列出和动作有关的可能情况，以及怎么改动作、重量或安排。不要诊断疾病，不要建议药物或注射。拿不准就说拿不准。

${text}

只回复 JSON，不要别的文字：
{"maybe":["可能的情况，从最可能到最不可能，最多 4 条"],"try":["现在可以试的改法，具体到做法，最多 5 条"],"ask":["还想知道什么才能更准，最多 3 个问题"],"doctor":"什么情况下要去看医生，一句话"}`
export function readBody(text: string) {
  const data = objectIn(text)
  const out = { maybe: lines(data.maybe, 4), try: lines(data.try, 5), ask: lines(data.ask, 3), doctor: typeof data.doctor === 'string' ? data.doctor.trim().slice(0, 200) : '' }
  if (!out.maybe.length && !out.try.length) throw new Error('empty')
  return out
}
