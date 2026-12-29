import type { Exercise } from './db'
import data from './aliases.json'
import { SLOTS } from './generate'

/** Reads a plan that somebody wrote, or that was read off a picture, with fixed rules. */
export interface Known {
  id: string
  name: string
  english: string
  muscles: { english: string; share: number }[]
}
export interface OwnMove {
  id: string | null
  /** As it was written. */
  text: string
  /** The nearest exercises, best first. */
  options: string[]
  sure: boolean
  sets: number
  min: number
  max: number
  unit?: 'sec'
  side?: boolean
  rest: number
}
export interface OwnDay {
  name: string
  /** 0 is Sunday. */
  weekday: number | null
  moves: OwnMove[]
}
export interface Read {
  days: OwnDay[]
  /** Lines that nothing was made of. */
  left: string[]
}

const HAN = /[\u3400-\u9fff]/
const { names: ALIASES, alike, fix, equipment, digits, week } = data as unknown as { names: Record<string, string>; alike: string[]; fix: [string, string][]; equipment: string[]; digits: string; week: string }

export function clean(line: string) {
  let s = line.normalize('NFKC').replace(/[×✕✖Ⅹ＊*]/g, 'x').replace(/[—–−~～〜]/g, '-').replace(/\u200b/g, '')
  // Reading a picture puts spaces between Chinese letters.
  s = s.replace(/([\u3400-\u9fff（），。：、])\s+(?=[\u3400-\u9fff（），。：、])/g, '$1').replace(/(\d)\s+(?=[\u3400-\u9fff])/g, '$1')
  for (const [bad, good] of fix) s = s.replaceAll(bad, good)
  return s.replace(/\s+/g, ' ').trim()
}

const bare = (s: string) => s.toLowerCase().normalize('NFKC').replace(/[^a-z0-9\u3400-\u9fff]/g, '')
const GROUP = new Map(alike.flatMap((group, i) => [...group].map((c) => [c, i] as const)))
const near = (a: string, b: string) => GROUP.has(a) && GROUP.get(a) === GROUP.get(b)

/** From 0 to 1. Letters that look alike cost less. */
export function likeness(a: string, b: string) {
  if (!a || !b) return 0
  let row = Array.from({ length: b.length + 1 }, (_, j) => j)
  for (let i = 1; i <= a.length; i++) {
    const next = [i]
    for (let j = 1; j <= b.length; j++) next[j] = Math.min(row[j] + 1, next[j - 1] + 1, row[j - 1] + (a[i - 1] === b[j - 1] ? 0 : near(a[i - 1], b[j - 1]) ? 0.25 : 1))
    row = next
  }
  return 1 - row[b.length] / Math.max(a.length, b.length)
}

const without = (s: string) => equipment.reduce((rest, e) => (rest.startsWith(e) && rest.length > e.length + 1 ? rest.slice(e.length) : rest), s)
const equipmentOf = (s: string) => equipment.find((e) => s.startsWith(e)) ?? ''

export interface Match {
  options: string[]
  score: number
  sure: boolean
}

/** Finds the exercises of the library that a written name can mean. */
export function matcher(entries: Known[]) {
  const byEnglish = new Map(entries.map((e) => [e.english, e]))
  const list = [
    ...entries.flatMap((e) => [
      { key: bare(e.name), id: e.id, loose: false, own: true },
      { key: bare(e.english), id: e.id, loose: false, own: true },
    ]),
    ...Object.entries(ALIASES).flatMap(([name, english]) => {
      const e = byEnglish.get(english.replace('~', ''))
      return e ? [{ key: bare(name), id: e.id, loose: english.startsWith('~'), own: false }] : []
    }),
  ]
  const seen = new Map<string, Match>()
  return (text: string): Match => {
    const q = bare(text)
    const known = seen.get(q)
    if (known) return known
    const best = new Map<string, { score: number; loose: boolean }>()
    for (const { key, id, loose, own } of list) {
      if (HAN.test(q) !== HAN.test(key)) continue
      let score = q === key ? 1 : likeness(q, key)
      const [short, long] = q.length < key.length ? [q, key] : [key, q]
      const least = HAN.test(short) ? 2 : 4
      // A name inside the other one: "卧推" in "杠铃卧推（慢放）".
      if (score < 1 && short.length >= least && long.includes(short)) score = Math.max(score, 0.6 + 0.35 * (short.length / long.length))
      // The other equipment is another exercise.
      const [a, b] = [equipmentOf(q), equipmentOf(key)]
      if (score < 1 && a && b && a !== b) score -= 0.15
      if (own && score === 1) score = 1.01
      if (score > (best.get(id)?.score ?? 0)) best.set(id, { score, loose })
    }
    const top = [...best].sort((x, y) => y[1].score - x[1].score).slice(0, 6)
    const found = { options: top.filter(([, m]) => m.score > 0.35).map(([id]) => id), score: top[0]?.[1].score ?? 0, sure: (top[0]?.[1].score ?? 0) >= 0.82 && !top[0][1].loose }
    seen.set(q, found)
    return found
  }
}

const numeral = (s: string) => (/^\d+$/.test(s) ? Number(s) : /两/.test(s) ? 2 : digits.indexOf(s))
const DAY = /^(?:第\s*([一二两三四五六七\d]+)\s*天|(?:周|星期|礼拜)([一二三四五六日天])|day\s*(\d+)|(mon|tue|wed|thu|fri|sat|sun)[a-z]*(?![a-z]))\s*[:：\-、.]?\s*/i
const WEEKDAYS = ['sun', 'mon', 'tue', 'wed', 'thu', 'fri', 'sat']
const LABEL = /^(?:运动|恢复|训练|动作|动作名称|组数|次数|重量|时间|休息|备注|热身|放松|拉伸|冷身|正式训练|exercise|sets?|reps?|rest|recovery|warm ?-?up|cool ?-?down|work)?$/i
const time = (n: string, unit?: string) => Math.round(Number(n) * (unit && /分|min/i.test(unit) ? 60 : 1))

interface Facts {
  sets?: number
  min?: number
  max?: number
  seconds?: number
  rest?: number
  side?: 'left' | 'right' | 'both'
}

/** Takes the numbers out of a piece of text. What is left is the name. */
function facts(piece: string): Facts & { name: string } {
  const f: Facts = {}
  let s = piece.replace(/^\s*(?:[-•·●○▪►>✓√]|\(?\d{1,2}\s*[.、)）](?!\d))\s*/, '')
  const take = (r: RegExp, use: (m: RegExpExecArray) => void) => {
    const m = r.exec(s)
    if (!m) return false
    use(m)
    s = `${s.slice(0, m.index)} ${s.slice(m.index + m[0].length)}`
    return true
  }
  take(/(?:组间|每组)?(?:休息|间歇|恢复|rest)\s*[:：]?\s*(\d+(?:\.\d+)?)(?:-(\d+))?\s*(分钟|分|min(?:ute)?s?|秒钟?|sec(?:ond)?s?|s|'|")?/i, (m) => (f.rest = time(m[2] ?? m[1], m[3])))
  if (f.rest === undefined) take(/(\d+)\s*(分钟|分|min|秒|sec|s)\s*(?:组间)?(?:休息|间歇|rest)/i, (m) => (f.rest = time(m[1], m[2])))
  take(/\d+(?:\.\d+)?(?:-\d+(?:\.\d+)?)?\s*(?:kg|公斤|千克|斤|lbs?|磅|%|rm\b)/i, () => {})
  // Remarks that are no part of the name.
  while (take(/(?:至|到|做到)?力竭|尽力|最大次数|递减组?|超级组|热身组|正式组|to failure|amrap|drop ?sets?|supersets?/i, () => {}));
  take(/@?\s*rpe\s*\d+(?:\.\d)?/i, () => {})
  const span = (a: string, b?: string) => ((f.min = Number(a)), (f.max = Number(b ?? a)))
  const amount = /(\d{1,3})\s*(?:-|到|至)?\s*(\d{1,3})?\s*(秒钟?|sec(?:ond)?s?|s(?![a-z])|分钟|min|次|下|个|reps?)?/.source
  const count = (a: string, b: string | undefined, unit?: string) => (unit && /秒|^s|分|min/i.test(unit) ? (f.seconds = time(b ?? a, unit)) : span(a, b))
  // 4x12, 4组x12次, 4组12次, 4组每组12次
  if (!take(new RegExp(/(\d{1,2})\s*(?:组|sets?)\s*(?:x|of|,|，|每组|各)*\s*/.source + amount, 'i'), (m) => ((f.sets = Number(m[1])), count(m[2], m[3], m[4]))))
    if (!take(/(\d{1,3})(?:-(\d{1,3}))?\s*(秒|次|下|个|reps?)\s*[x,，]?\s*(\d{1,2})\s*(?:组|sets?)/i, (m) => ((f.sets = Number(m[4])), count(m[1], m[2], m[3]))))
      if (!take(new RegExp(`(\\d{1,2})\\s*x\\s*${amount}`, 'i'), (m) => ((f.sets = Number(m[1])), count(m[2], m[3], m[4])))) {
        take(/(\d{1,2})(?:-\d{1,2})?\s*(?:组|sets?)/i, (m) => (f.sets = Number(m[1])))
        take(/(\d{1,3})(?:\s*(?:-|到|至)\s*(\d{1,3}))?\s*(?:次|下|个|reps?)/i, (m) => span(m[1], m[2]))
        take(/(\d{1,2}):([0-5]\d)(?!\d)/, (m) => (f.seconds = Number(m[1]) * 60 + Number(m[2])))
        take(/(\d+)\s*(分钟|min(?:ute)?s?|秒钟?|sec(?:ond)?s?)/i, (m) => (f.seconds = time(m[1], m[2])))
        // A row of a table: the name, sets, repetitions.
        if (f.sets === undefined && f.min === undefined && f.seconds === undefined) take(/\s(\d{1,2})\s+(\d{1,3})(?:-(\d{1,3}))?\s*$/, (m) => ((f.sets = Number(m[1])), span(m[2], m[3])))
      }
  if (take(/每侧|每边|单侧|左右(?:各|交替)?|两侧|each side|per side|\/side/i, () => {})) f.side = 'both'
  else if (take(/(?:^|[\s(])左(?:侧|边|腿|手|脚)?(?=[\s)]|$)/, () => {})) f.side = 'left'
  else if (take(/(?:^|[\s(])右(?:侧|边|腿|手|脚)?(?=[\s)]|$)/, () => {})) f.side = 'right'
  // Letters of a picture run together: "蚌式左12次".
  else if (f.min !== undefined && take(/左(?=\s*$)/, () => {})) f.side = 'left'
  else if (f.min !== undefined && take(/右(?=\s*$)/, () => {})) f.side = 'right'
  if (f.min !== undefined && (f.min < 1 || f.max! < f.min || f.max! > 200)) f.min = f.max = undefined
  if (f.sets !== undefined && (f.sets < 1 || f.sets > 12)) f.sets = undefined
  return { ...f, name: s.replace(/^[\s:：,，.。\-|/x每组()]+|[\s:：,，.。\-|/()]+$/g, '').replace(/\s+/g, ' ') }
}

/** Without the arrows and dots around it, which reading a picture turns into letters. */
const title = (s: string) => s.replace(/^[^\w\u3400-\u9fff]+/, '').replace(/(训练|计划)\s*[^\x00-\x7f]$/, '$1').replace(/\s*([\u3400-\u9fff])\s*/g, '$1').slice(0, 20)

const told = (f: Facts) => f.sets !== undefined || f.min !== undefined || f.seconds !== undefined

interface Open extends Omit<OwnMove, 'sets' | 'min' | 'max' | 'rest'> {
  facts: Facts
  rounds?: number
  times: number
  sides: Set<string>
  /** Named again, and the numbers may follow. */
  again: boolean
}

export function readPlan(text: string, match: ReturnType<typeof matcher>): Read {
  const days: { name: string; weekday: number | null; moves: Open[] }[] = []
  const left: string[] = []
  let current: Open | null = null
  let rounds: number | undefined
  let resting = false
  const today = () => days.at(-1) ?? (days.push({ name: '', weekday: null, moves: [] }), days[0])

  const merge = (move: Open, f: Facts) => {
    const numbers = f.min !== undefined || f.seconds !== undefined
    if (f.side) {
      const fresh = !move.sides.has(f.side)
      if (!fresh && move.again && numbers) move.times++
      move.sides.add(f.side)
      move.side = true
    } else if (numbers && move.again && move.facts.min !== undefined && f.min !== undefined) move.times++
    if (numbers) move.again = false
    for (const key of ['sets', 'seconds', 'rest'] as const) move.facts[key] = f[key] ?? move.facts[key]
    if (f.min !== undefined) [move.facts.min, move.facts.max] = [f.min, f.max]
  }

  const piece = (raw: string, whole: string) => {
    const { name, ...f } = facts(raw)
    const label = LABEL.test(name.replace(/^[-\s]+$/, ''))
    if (label) {
      if (/恢复|休息|rest|recovery/i.test(name)) resting = true
      else if (name) resting = false
      if (f.rest !== undefined && current) current.facts.rest = f.rest
      if (!told(f)) return
      const only = f.sets !== undefined && f.min === undefined && f.seconds === undefined
      if (only && (!current || current.facts.sets !== undefined || rounds !== undefined)) {
        // "2 组" above several exercises.
        rounds = f.sets
        current = null
      } else if (resting && f.seconds !== undefined) {
        if (current) current.facts.rest = f.seconds
        resting = false
      } else if (current) merge(current, f)
      return
    }
    if (/^\d+$/.test(name)) return
    const found = match(name)
    const good = found.score >= (told(f) ? 0.5 : 0.62)
    if (current) {
      const same = good && found.options[0] === current.id
      const alikeText = likeness(without(bare(name)), without(bare(current.text))) >= 0.6 && found.score < 0.95
      if (same || (alikeText && current.facts.min === undefined)) {
        if (!told(f)) current.again = true
        merge(current, f)
        resting = false
        return
      }
    }
    const letters = (name.match(/[\u3400-\u9fff]|[a-z]{3,}/gi) ?? []).length
    if (!good && (!told(f) || letters < 2)) {
      const day = today()
      // The title above the exercises.
      if (!day.name && !day.moves.length && letters >= 2 && /训练|计划|日$|day|workout|plan/i.test(name)) day.name = title(name)
      else if (letters >= 2 && !left.includes(whole)) left.push(whole)
      return
    }
    resting = false
    const move: Open = { id: good ? found.options[0] : null, text: name, options: found.options, sure: good && found.sure, facts: {}, rounds, times: 1, sides: new Set(), again: false }
    merge(move, f)
    current = move
    today().moves.push(move)
  }

  for (const raw of text.split(/\r?\n/)) {
    let line = clean(raw)
    // The clock at the top of a screenshot.
    if (!line || (/^\d{1,2}:\d{2}\b/.test(line) && line.length > 5 && !days.some((d) => d.moves.length))) continue
    const head = DAY.exec(line)
    if (head) {
      const weekday = head[2] ? Math.max(0, week.indexOf(head[2])) : head[4] ? WEEKDAYS.indexOf(head[4].toLowerCase()) : null
      const rest = line.slice(head[0].length)
      const cut = /[:：]/.exec(rest)
      const title = cut ? rest.slice(0, cut.index) : rest
      const isTitle = title.length <= 14 && !told(facts(title)) && match(title).score < 0.9
      const number = head[1] ?? head[3]
      if (/^(?:休息|rest)/i.test(rest)) continue
      if (days.length === 1 && !days[0].moves.length) days.pop()
      days.push({ name: isTitle ? title.trim() : '', weekday, moves: [] })
      current = null
      rounds = undefined
      line = isTitle ? (cut ? rest.slice(cut.index + 1) : '') : rest
      if (!line || (number && !numeral(number))) continue
    }
    // Several exercises in one line.
    const parts = line.replace(/^\s*\(?\d{1,2}\s*[.、)）](?!\d)\s*/, '').split(/[、;；|]|[,，](?!\s*(?:每组|组间|休息|\d))/).map((p) => p.trim()).filter(Boolean)
    for (const p of parts) piece(p, line)
  }

  return {
    days: days
      .filter((d) => d.moves.length)
      .slice(0, 7)
      .map((d) => {
        const moves: OwnMove[] = []
        for (const { facts: f, rounds: r, times, sides: _, again: __, ...m } of d.moves) {
          const timed = f.min === undefined && f.seconds !== undefined
          // Half an hour on the bike is done once.
          const long = timed && f.seconds! >= 300
          const sets = Math.min(12, f.sets ?? (r ?? (long ? 1 : undefined) ?? (times > 1 ? 1 : 3)) * times)
          const next: OwnMove = { ...m, sets, min: timed ? f.seconds! : (f.min ?? 8), max: timed ? f.seconds! : (f.max ?? 12), rest: Math.min(600, f.rest ?? (long ? 0 : 60)) }
          if (timed) next.unit = 'sec'
          // One exercise appears once in a day: more of it means more sets.
          const before = m.id && moves.find((x) => x.id === m.id)
          if (before) before.sets = Math.min(12, before.sets + sets)
          else moves.push(next)
        }
        return { name: d.name, weekday: d.weekday, moves: moves.slice(0, 20) }
      }),
    left,
  }
}

/** Puts the texts of several pictures together. Screenshots of a long page often show some lines twice. */
export function join(texts: string[]) {
  const lines = (t: string) => t.split(/\r?\n/).map(clean).filter(Boolean)
  return texts.map(lines).reduce((all, next) => {
    if (!all.length) return next
    // The same bar at the top of every picture.
    let top = 0
    while (top < 3 && top < next.length && likeness(bare(next[top]), bare(all[top] ?? '')) >= 0.7) top++
    const rest = next.slice(top)
    for (let n = Math.min(rest.length, all.length, 40); n >= 2; n--) {
      const tail = all.slice(-n)
      if (tail.filter((l, i) => likeness(bare(l), bare(rest[i])) >= 0.6 || bare(l) === bare(rest[i])).length >= n * 0.8) return [...all, ...rest.slice(n)]
    }
    return [...all, ...rest]
  }, [] as string[]).join('\n')
}

const BY_MUSCLE: Record<string, string> = { Quads: 'squat', Glutes: 'glute', Hamstrings: 'ham', Adductors: 'groin', Abductors: 'glute', Calves: 'calf', Tibialis: 'calf', Chest: 'chest', Lats: 'pulldown', 'Upper Back': 'row', Traps: 'row', 'Lower Back': 'hinge', 'Front Delts': 'shoulder', 'Side Delts': 'side', 'Rear Delts': 'rear', Biceps: 'biceps', Triceps: 'triceps', Forearms: 'grip', Obliques: 'twist', Core: 'core', 'Hip Flexors': 'core', Neck: 'core' }

/** What an exercise is for, which decides what it can be changed for later. */
export function slotOf(entry: Pick<Known, 'english' | 'muscles'>) {
  for (const [slot, s] of Object.entries(SLOTS)) if ([...s.gym, ...s.dumbbell, ...s.body].includes(entry.english)) return slot
  if (/jump|hop|bound/i.test(entry.english) && !/rope|jack/i.test(entry.english)) return 'jump'
  if (/lunge|split squat|step-up/i.test(entry.english)) return 'lunge'
  if (/deadlift|good morning/i.test(entry.english)) return 'hinge'
  const main = [...entry.muscles].sort((a, b) => b.share - a.share)[0]?.english
  return BY_MUSCLE[main] ?? 'core'
}

export function exerciseOf(move: OwnMove, entry: Known): Exercise {
  return { id: entry.id, name: entry.name, slot: slotOf(entry), startSets: move.sets, maxSets: move.sets, repMin: move.min, repMax: move.max, rest: move.rest, ...(move.unit ? { unit: move.unit } : {}), ...(move.side ? { side: true } : {}) }
}
