import { hardOn, SITES, type Site } from '../body/pain'
import { favs, isFav, star } from '../favs'
import { needText, wordsOf } from '../gear'
import { credit, GROUPS, type Group } from './volume'
import type { Program } from './db'
import { join, matcher, readPlan, type Known, type OwnDay, type OwnMove } from './own'
import { ask, h, note, remember, remembered, WEEK } from './ui'

export interface OwnTools {
  entries: Known[]
  open(id: string): void
  draw(...children: (Node | string | null | false)[]): void
  /** What hurts, or needs care. */
  avoid: Site[]
  hurt: string[]
  save(days: OwnDay[], weeks: number): void
  cancel(): void
  check(days: OwnDay[]): Node | null
  cardio(change: () => void): HTMLElement[]
  /** Ids of what was trained most, from the log. */
  often(): string[]
  /** Exercises for the core, best first. */
  core(): Known[]
}

const EXAMPLE = '周一 胸和肩\n杠铃卧推 4组 8-12次 休息90秒\n哑铃侧平举 3x15\n\n周四 腿\n深蹲 5x5\n平板支撑 3组 45秒'
const blank = (): OwnDay => ({ name: '', weekday: null, moves: [] })

/** A plan that was started and not saved yet. */
export function loadDraft(): { days: OwnDay[]; weeks: number } | null {
  try {
    const d = JSON.parse(remembered('draft') || 'null')
    const fine = (m: OwnMove) => (m.id === null || typeof m.id === 'string') && Array.isArray(m.options) && [m.sets, m.min, m.max, m.rest].every(Number.isFinite)
    return d && Array.isArray(d.days) && d.days.length > 0 && Number.isFinite(d.weeks) && d.days.every((x: OwnDay) => typeof x.name === 'string' && Array.isArray(x.moves) && x.moves.every(fine)) ? d : null
  } catch {
    return null
  }
}

export const daysOf = (program: Program): OwnDay[] =>
  program.days.map((d, i) => ({
    name: d.name,
    weekday: program.weekdays?.[i] ?? null,
    moves: d.exercises.map((e) => ({ id: e.id, text: e.name, options: [], sure: true, sets: e.maxSets, min: e.repMin, max: e.repMax, rest: e.rest, ...(e.unit ? { unit: e.unit } : {}), ...(e.side ? { side: true } : {}) })),
  }))

/** Draws the page that is open again. One listener, however often the page is opened. */
let again: () => void = () => {}
if (typeof addEventListener === 'function') addEventListener('favs', () => document.getElementById('own-save') && again())

/** The page where people put their own plan together: by hand, from text, or from pictures. */
export function ownPlanner(tools: OwnTools, start: { days: OwnDay[]; weeks: number }) {
  const { entries } = tools
  const byId = new Map(entries.map((e) => [e.id, e]))
  const match = matcher(entries)
  let { days, weeks } = start
  let text = ''
  let told: Node | null = null
  const keep = () => remember('draft', JSON.stringify({ days, weeks }))

  const field = (label: string, value: number, low: number, high: number, change: (n: number) => void) => {
    const input = h('input', { type: 'text', inputMode: 'numeric', value: String(value), autocomplete: 'off', ariaLabel: label })
    input.onfocus = () => input.select()
    input.onchange = () => {
      const n = Math.round(Number(input.value.normalize('NFKC')))
      if (Number.isFinite(n) && n >= low && n <= high) change(n)
      draw()
    }
    return h('label', {}, h('span', {}, label), input)
  }

  const fresh = (e: Known): OwnMove => {
    // Held exercises count seconds.
    const held = /hold|hang\b|plank|isometric|stretch/i.test(e.english)
    // The numbers from another day of this plan are the best guess.
    const same = days.flatMap((d) => d.moves).find((m) => m.id === e.id)
    if (same) return { ...same, options: [] }
    return { id: e.id, text: e.name, options: [], sure: true, sets: 3, min: held ? 30 : 8, max: held ? 45 : 12, rest: 60, ...(held && { unit: 'sec' as const }) }
  }

  /** Several kept exercises at once, sorted by what they train. */
  function pickKept(d: OwnDay) {
    const dialog = h('dialog', { className: 'tall', id: 'kept-pick' })
    const here = new Set(d.moves.map((m) => m.id))
    const chosen: Known[] = []
    const known = (ids: string[]) => ids.flatMap((id) => byId.get(id) ?? [])
    const mine = known(favs())
    const usual = known(tools.often()).filter((e) => !isFav(e.id))
    const add = h('button', { className: 'main', id: 'kept-add', disabled: true }, '选好后加入')
    add.onclick = () => (dialog.close(), d.moves.push(...chosen.map(fresh)), draw())
    const line = (e: Known, mark: boolean) => {
      const tap = h('button', { type: 'button', ariaPressed: String(false), disabled: here.has(e.id), data: { kept: e.id } }, e.name, h('small', {}, here.has(e.id) ? '这一天已经有了' : needText(e.id) || '徒手'))
      tap.onclick = () => {
        const at = chosen.indexOf(e)
        if (at < 0) chosen.push(e)
        else chosen.splice(at, 1)
        tap.setAttribute('aria-pressed', String(at < 0))
        add.disabled = !chosen.length
        add.textContent = chosen.length ? `加入这 ${chosen.length} 个动作` : '选好后加入'
      }
      return mark ? h('div', { className: 'keptrow' }, tap, star(e.id, e.name)) : tap
    }
    const groupOf = (e: Known) => (Object.keys(GROUPS) as Group[]).find((g) => credit(e, g) === 1)
    const parts = [...(Object.keys(GROUPS) as Group[]), undefined].flatMap((g) => {
      const some = mine.filter((e) => groupOf(e) === g)
      return some.length ? [h('h3', {}, g ? GROUPS[g].label : '其他'), ...some.map((e) => line(e, false))] : []
    })
    dialog.append(
      h('h2', {}, '从收藏里选'),
      ...(mine.length ? [h('p', { className: 'quiet' }, '可以一次选几个，按点的顺序加入。'), ...parts] : [h('p', {}, '还没有收藏。在“动作库”里点动作名字旁边的 ☆，就会出现在这里。')]),
      ...(usual.length ? [h('h3', {}, '最近常练的（点 ☆ 可以收藏）'), ...usual.map((e) => line(e, true))] : []),
      h('div', { className: 'stick' }, add, h('button', { className: 'plain', onclick: () => dialog.close() }, '取消')),
    )
    ask(dialog)
  }

  /** Looks through the whole library. */
  function pick(title: string, options: string[], taken: Set<string>, choose: (e: Known) => void) {
    const dialog = h('dialog', { className: 'tall', id: 'pick' })
    const search = h('input', { type: 'search', placeholder: '搜动作或器械，比如：臀桥、哑铃', ariaLabel: '搜动作', autocomplete: 'off' })
    const list = h('div', { className: 'steps' })
    const kept = favs().flatMap((id) => byId.get(id) ?? []).filter((e) => !taken.has(e.id))
    const button = (e: Known) => h('button', { data: { pick: e.id }, onclick: () => (dialog.close(), choose(e)) }, isFav(e.id) ? `★ ${e.name}` : e.name, h('small', {}, needText(e.id) || '徒手'))
    const show = () => {
      const words = search.value.trim().toLowerCase().split(/\s+/).filter(Boolean)
      const exact = words.length ? entries.filter((e) => words.every((w) => `${e.name} ${e.english} ${wordsOf(e.id)}`.toLowerCase().includes(w))) : []
      // Other names for the same exercise, and small mistakes.
      const similar = words.length ? match(search.value).options : options
      const found = [...new Set([...(words.length && match(search.value).sure ? similar.slice(0, 1) : []), ...exact.map((e) => e.id), ...similar])].map((id) => byId.get(id)!).filter((e) => e && !taken.has(e.id)).sort((a, b) => Number(isFav(b.id)) - Number(isFav(a.id)))
      list.replaceChildren(
        ...(words.length || options.length ? [] : [h('p', { className: 'quiet' }, `动作库里有 ${entries.length} 个动作，输入名字就能找到。`)]),
        ...(!words.length && options.length ? [h('p', { className: 'quiet' }, '最像的几个：')] : []),
        ...(!words.length && !options.length && kept.length ? [h('h3', {}, '★ 收藏'), ...kept.map(button)] : []),
        ...found.slice(0, 40).map(button),
        ...(words.length && !found.length ? [h('p', {}, '没有找到。换个说法，或少写几个字试试。')] : []),
      )
    }
    search.oninput = show
    dialog.append(h('h2', {}, title), search, list, h('button', { className: 'plain', onclick: () => dialog.close() }, '取消'))
    show()
    ask(dialog)
  }

  function moveCard(d: OwnDay, i: number) {
    const m = d.moves[i]
    const entry = m.id ? byId.get(m.id) : undefined
    const taken = new Set(d.moves.filter((x) => x !== m).map((x) => x.id ?? ''))
    const change = () => pick(entry ? `换掉「${entry.name}」` : `「${m.text}」是哪个动作？`, m.options.filter((o) => o !== m.id), taken, (e) => (Object.assign(m, { id: e.id, sure: true }), draw()))
    const sites = entry ? tools.avoid.filter((s) => hardOn(entry.english, [s])) : []
    const swapWith = (k: number) => (([d.moves[i], d.moves[k]] = [d.moves[k], d.moves[i]]), draw())
    return h(
      'section',
      { className: `own${m.sure && entry ? '' : ' ask'}`, data: { move: m.id ?? '' } },
      h('div', { className: 'row' }, entry ? h('button', { className: 'link', onclick: () => tools.open(entry.id) }, entry.name) : h('b', {}, m.text), h('button', { className: 'small', data: { change: '' }, onclick: change }, entry ? '换' : '选动作')),
      !entry && h('p', { className: 'hint' }, '动作库里没有找到，请选一个。'),
      !!entry && !m.sure && h('div', { className: 'hint' }, h('p', {}, `原文是“${m.text}”，这是最接近的动作，对吗？`), h('button', { className: 'small', data: { yes: '' }, onclick: () => ((m.sure = true), draw()) }, '对，就是它')),
      !!entry && (sites.length > 0 || tools.hurt.includes(entry.english)) && h('p', { className: 'hint' }, sites.length ? `会加重${sites.map((s) => SITES[s]).join('、')}，建议换一个。` : '你说过做这个动作会疼，建议换一个。'),
      h(
        'div',
        { className: 'numbers' },
        field('组', m.sets, 1, 12, (n) => (m.sets = n)),
        field(m.unit ? '秒，最少' : '次，最少', m.min, 1, m.unit ? 7200 : 200, (n) => ((m.min = n), (m.max = Math.max(n, m.max)))),
        field('最多', m.max, 1, m.unit ? 7200 : 200, (n) => ((m.max = n), (m.min = Math.min(n, m.min)))),
        field('休息秒', m.rest, 0, 600, (n) => (m.rest = n)),
      ),
      h(
        'div',
        { className: 'chips' },
        h('button', { type: 'button', ariaPressed: String(Boolean(m.unit)), onclick: () => (m.unit ? (delete m.unit, Object.assign(m, { min: 8, max: 12 })) : Object.assign(m, { unit: 'sec', min: 30, max: 45 }), draw()) }, '按秒计'),
        h('button', { type: 'button', ariaPressed: String(Boolean(m.side)), onclick: () => (m.side ? delete m.side : (m.side = true), draw()) }, '左右分开做'),
        i > 0 && h('button', { type: 'button', ariaLabel: '往上移', onclick: () => swapWith(i - 1) }, '↑'),
        i < d.moves.length - 1 && h('button', { type: 'button', ariaLabel: '往下移', onclick: () => swapWith(i + 1) }, '↓'),
        h('button', { type: 'button', data: { drop: '' }, onclick: () => (d.moves.splice(i, 1), draw()) }, '删除'),
      ),
    )
  }

  function dayCard(d: OwnDay, index: number) {
    const name = h('input', { type: 'text', value: d.name, placeholder: `第 ${index + 1} 天`, maxLength: 20, ariaLabel: '这一天的名字', autocomplete: 'off' })
    name.onchange = () => ((d.name = name.value.trim()), keep())
    const when = h('select', { ariaLabel: '星期几练' }, h('option', { value: '' }, '星期几：自动'), ...[1, 2, 3, 4, 5, 6, 0].map((w) => h('option', { value: String(w), selected: d.weekday === w, disabled: days.some((x) => x !== d && x.weekday === w) }, WEEK[w])))
    when.onchange = () => ((d.weekday = when.value === '' ? null : Number(when.value)), draw())
    return h(
      'section',
      { className: 'card ownday' },
      h('h2', {}, `第 ${index + 1} 天`),
      h('div', { className: 'tools' }, name, when),
      ...d.moves.map((_, i) => moveCard(d, i)),
      h('button', { data: { add: String(index) }, onclick: () => pick('加动作', [], new Set(d.moves.map((m) => m.id ?? '')), (e) => (d.moves.push(fresh(e)), draw())) }, '＋ 加动作'),
      h('button', { data: { kept: String(index) }, onclick: () => pickKept(d) }, favs().length ? `★ 从收藏里选（${favs().length}）` : '★ 从收藏里选'),
      d.moves.length > 0 && h('button', { data: { core: String(index) }, onclick: () => addCore(d) }, '＋ 加 1 个核心动作'),
      days.length > 1 && h('button', { className: 'plain', onclick: () => (days.splice(index, 1), draw()) }, '删掉这一天'),
    )
  }

  function addCore(d: OwnDay) {
    const taken = new Set(days.flatMap((x) => x.moves.map((m) => m.id)))
    const here = new Set(d.moves.map((m) => m.id))
    const all = tools.core()
    const e = all.find((x) => !taken.has(x.id)) ?? all.find((x) => !here.has(x.id))
    if (!e) return note('核心动作都在这一天里了。')
    d.moves.push({ id: e.id, text: e.name, options: [], sure: true, sets: 3, min: 8, max: 12, rest: 60 })
    draw()
  }

  /** Puts what was read behind what is there already. */
  function take(from: string) {
    const r = readPlan(from, match)
    const moves = r.days.flatMap((d) => d.moves)
    if (!moves.length) {
      told = h('p', { className: 'hint', id: 'read' }, '没有认出动作。一行写一个动作，后面跟组数和次数，比如“杠铃卧推 4组 8-12次”。')
      return draw()
    }
    const room = days.filter((d) => d.moves.length)
    days = [...room, ...r.days].slice(0, 7)
    const used = new Set<number>()
    for (const d of days) if (d.weekday !== null && (used.has(d.weekday) || !used.add(d.weekday))) d.weekday = null
    const open = moves.filter((m) => !m.sure || !m.id).length
    told = h(
      'div',
      { className: open ? 'hint' : 'hint good', id: 'read' },
      h('p', {}, `认出 ${r.days.length} 天，共 ${moves.length} 个动作。${open ? `其中 ${open} 个要你确认，下面标了黄色。` : '请核对一下组数和次数。'}`),
      room.length + r.days.length > 7 && h('p', {}, '最多排 7 天，多出来的没有放进来。'),
      r.left.length > 0 && h('details', {}, h('summary', {}, `没用上的文字（${r.left.length} 行）`), ...r.left.slice(0, 20).map((l) => h('p', { className: 'quiet' }, l))),
    )
    draw()
    document.getElementById('read')?.scrollIntoView({ block: 'center' })
  }

  function importCard() {
    const area = h('textarea', { rows: 6, value: text, placeholder: EXAMPLE, ariaLabel: '计划文字' })
    area.oninput = () => (text = area.value)
    const file = h('input', { type: 'file', accept: 'image/*', multiple: true, hidden: true, ariaLabel: '选择计划图片' })
    const status = h('p', { className: 'quiet' }, '图片在手机上识别，不会上传。第一次要下载识别文件（约 4 MB）。截图最准，手写和拍歪的照片可能认不出。')
    const photo = h('button', { id: 'from-picture', onclick: () => file.click() }, '从图片识别')
    file.onchange = async () => {
      const files = [...(file.files ?? [])].slice(0, 6)
      file.value = ''
      if (!files.length) return
      photo.disabled = true
      status.textContent = '正在准备识别…'
      try {
        const { readPictures } = await import('./picture')
        const read = join(await readPictures(files, (part) => (status.textContent = `正在识别图片 ${Math.floor(part * 100)}%`)))
        if (!area.isConnected) return
        text = read
        take(read)
      } catch (error) {
        console.error(error)
        status.textContent = '图片没有读成。请检查网络再试一次，或把计划打成文字贴在上面。'
        photo.disabled = false
      }
    }
    return h(
      'section',
      { className: 'card', id: 'own-import' },
      h('h2', {}, '已经有计划了？导入'),
      h('p', { className: 'quiet' }, '粘贴文字，或选一张计划截图。一行一个动作，可以写几天的。'),
      area,
      h('div', { className: 'tools' }, h('button', { id: 'from-text', onclick: () => (text.trim() ? take(text) : area.focus()) }, '识别文字'), photo),
      file,
      status,
    )
  }

  const page = () => document.getElementById('plan')!
  again = () => draw()
  function draw() {
    keep()
    const top = page().scrollTop
    const filled = days.filter((d) => d.moves.length)
    const open = filled.flatMap((d) => d.moves).filter((m) => !m.id || !m.sure).length
    const save = () => {
      const twice = filled.find((d) => new Set(d.moves.map((m) => m.id)).size < d.moves.length)
      if (twice) return note('有一天里同一个动作出现了两次，请删掉一个，把组数加上去。')
      tools.save(filled, weeks)
    }
    tools.draw(
      h('button', { className: 'plain back', onclick: tools.cancel }, '‹ 返回'),
      h('h1', {}, '自己规划'),
      h('p', { className: 'quiet' }, '自己决定每天练什么，动作都来自 3D 动作库。组数每周不变，网页只记录，不会改你的计划。'),
      importCard(),
      told as HTMLElement | null,
      h('h3', {}, '我的计划'),
      ...days.map(dayCard),
      days.length < 7 && h('button', { id: 'add-day', onclick: () => (days.push(blank()), draw()) }, '＋ 加一天'),
      h('fieldset', {}, h('legend', {}, '练几周'), ...[4, 6, 8, 12].map((n) => h('button', { type: 'button', ariaPressed: String(weeks === n), data: { weeks: String(n) }, onclick: () => ((weeks = n), draw()) }, `${n} 周`))),
      ...tools.cardio(draw),
      filled.length > 0 && !open && tools.check(filled),
      open > 0 && h('p', { className: 'hint' }, `还有 ${open} 个动作要确认。`),
      h('button', { className: 'main', id: 'own-save', disabled: !filled.length || open > 0, onclick: save }, '保存，开始用'),
      h('button', { className: 'plain', onclick: () => ((days = [blank()]), (text = ''), (told = null), draw()) }, '清空重来'),
    )
    page().scrollTop = top
  }
  draw()
}
