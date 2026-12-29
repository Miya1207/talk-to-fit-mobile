import { ExercisePlayer, type Mistake, type Sex } from './player'
import { bindRest, note, startPlanner } from './plan/ui'
import { startDiet } from './diet/ui'
import { drawGuide } from './guide'
import { drawWhy } from './why'
import { startWalk, STEPS, type Walk } from './steps'
import { me, startMe } from './me/ui'
import { lang, translatePage } from './i18n'
import zh from './zh.json'
import { canCheck, openCheck } from './check/ui'
import { favs, isFav, star } from './favs'
import { FIRST, needText, THINGS, thingsOf, tiles, wordsOf, type Thing } from './gear'

const translate = (text: string) => (lang === 'en' ? text : ((zh as Record<string, string>)[text] ?? text))
translatePage()

interface Exercise {
  id: string
  name: string
  english: string
  fps: number
  frames: number
  /** In the order of the clip. The hardest working muscle has a share of 1. */
  muscles: { name: string; english: string; share: number }[]
  mistakes: (Mistake & { label: string })[]
  /** What the search looks at: the names, and those of the things that it needs. */
  words: string
}

const $ = <T extends HTMLElement>(id: string) => document.getElementById(id) as T
const time = $<HTMLInputElement>('time')
const search = $<HTMLInputElement>('search')
const filter = $<HTMLSelectElement>('muscle')
const message = $('message')

let exercises: Exercise[] = []
let shown: Exercise[] = []
let current: Exercise | undefined
let sex: Sex = 'male'
let muscle = 0
let mistake: Mistake | null = null
let wrong = false

const player = new ExercisePlayer($<HTMLCanvasElement>('stage'), {
  data: './d',
  onFrame(frame) {
    time.value = String(frame)
    time.style.setProperty('--at', `${(100 * frame) / Math.max(1, player.frames - 1)}%`)
    $('frame').textContent = `${frame + 1} / ${player.frames}`
  },
  onTurn(degrees, turning) {
    const turn = $<HTMLInputElement>('turn')
    turn.value = String(Math.round(degrees))
    turn.setAttribute('aria-valuetext', `${Math.round(degrees)} 度`)
    $('spin').setAttribute('aria-pressed', String(turning))
  },
  onRepeat: () => walk?.repeated(),
  onMuscle: (hit) => pickMuscle(hit === muscle ? 0 : hit),
})

function say(text: string) {
  message.textContent = text
  message.hidden = !text
}

function chip(text: string, onclick: () => void) {
  const button = document.createElement('button')
  button.textContent = text
  button.onclick = onclick
  return button
}

function pickMuscle(index: number) {
  // The mark of a mistake would hide the muscle.
  if (index && mistake) {
    mistake = null
    wrong = false
    player.compare(null)
  }
  muscle = index
  player.select(index)
  press()
}

/** The steps under the model, while they are shown. */
let walk: Walk | null = null
async function walkThrough() {
  const e = current!
  if (walk || !player.frames) return
  show(null, false)
  player.spin(false)
  player.home()
  document.body.classList.add('walking')
  try {
    const started = await startWalk(e, player, $('walk'), { mistake: (id) => show(e.mistakes.find((m) => m.id === id) ?? null, true), end: stopWalk })
    // Another exercise may have come while the texts loaded.
    if (current === e) walk = started
    else started.end()
  } catch (error) {
    console.error(error)
    stopWalk()
    say('步骤加载失败，请检查网络再试一次。')
  }
}
function stopWalk() {
  walk = null
  $('walk').hidden = true
  document.body.classList.remove('walking')
  press()
}

/** Shows a mistake, or the good form at the same place. Without a mistake the whole body is shown. */
function show(next: Mistake | null, bad: boolean) {
  mistake = next
  wrong = Boolean(next) && bad
  player.compare(mistake, wrong)
  press()
}

function press() {
  ;[...$('muscles').children].forEach((b, i) => b.setAttribute('aria-pressed', String(muscle === i + 1)))
  ;[...$('mistakes').children].forEach((b, i) => {
    b.setAttribute('aria-pressed', String(mistake?.id === current!.mistakes[i].id))
    b.classList.toggle('good', !wrong)
  })
  for (const b of document.querySelectorAll<HTMLElement>('[data-form]')) {
    b.setAttribute('aria-pressed', String((b.dataset.form === 'wrong') === wrong))
  }
  for (const b of document.querySelectorAll<HTMLElement>('[data-sex]')) {
    b.setAttribute('aria-pressed', String(b.dataset.sex === sex))
  }
  $('play').textContent = player.playing ? '暂停' : '播放'
}

async function open() {
  const [id, body] = (location.hash.slice(1) || remembered()).split('--')
  const next = exercises.find((e) => e.id === id) ?? exercises[0]
  // The list is still loading. It opens the exercise when it is there.
  if (!next) return
  // The steps stay open when only the model changes.
  const again = walk !== null && next === current
  walk?.end()
  sex = body === 'female' ? 'female' : 'male'
  current = next
  muscle = 0
  mistake = null
  wrong = false
  $('forms').hidden = !next.mistakes.length
  document.title = `${next.name} · TalktoFit 3D 健身动作`
  $('name').textContent = next.name
  $('keep').replaceChildren(star(next.id, next.name))
  const needed = needText(next.id)
  $('english').textContent = lang === 'en' ? '' : next.english
  $('needs').textContent = needed ? `需要：${needed}` : '不需要器械'
  if (canCheck(next.id)) {
    const film = chip('拍视频检查（试用）', () => openCheck(exercises, (id, wanted) => ((point = wanted), current!.id === id ? pointOut() : go(id)), next.id))
    film.className = 'link'
    film.id = 'film-me'
    $('needs').append(' · ', film)
  }
  $('muscles').replaceChildren(...next.muscles.map((m, i) => chip(m.name, () => pickMuscle(muscle === i + 1 ? 0 : i + 1))))
  $('mistakes').replaceChildren(...next.mistakes.map((m) => chip(m.label, () => (mistake?.id === m.id && wrong ? show(null, false) : show(m, true)))))
  time.max = String(next.frames - 1)
  mark()
  press()
  if (visit === null) remember('last', place(next.id, sex))
  say('')
  const slow = setTimeout(() => current === next && say('3D 动作加载中，网络慢时要等一会儿…'), 300)
  try {
    await player.load(next.id, sex, next.muscles.map((m) => m.share))
    if (current === next) {
      say('')
      if (point) pointOut()
      else if (again) void walkThrough()
    }
  } catch (error) {
    if (current !== next || (error instanceof DOMException && error.name === 'AbortError')) return
    console.error(error)
    say('这个动作加载失败，请检查网络，再点一次这个动作。')
  } finally {
    clearTimeout(slow)
  }
}

function remember(key: string, value: string) {
  try {
    localStorage.setItem(key, value)
  } catch {
    // Private windows may not keep anything.
  }
}

function remembered(key = 'last') {
  try {
    return localStorage.getItem(key) ?? ''
  } catch {
    return ''
  }
}

/** The plan covers the player, which then rests to save the battery. */
type View = 'me' | 'plan' | 'library' | 'diet' | 'guide' | 'why'
function view(name: View) {
  const library = name === 'library'
  const before = document.body.dataset.view
  if (!library && before === 'library') {
    resume = player.playing
    player.pause()
  } else if (library && before !== 'library' && resume) player.play()
  document.body.dataset.view = name
  if (name === 'diet') freshDiet()
  for (const b of document.querySelectorAll<HTMLElement>('[data-to]')) b.setAttribute('aria-pressed', String(b.dataset.to === name))
  if (current) press()
}
let resume = true
const freshDiet = startDiet($('diet'))

/** The exercise of the library while the plan shows one of its own, or null. */
let visit: string | null = null

/** The mistake to show when the exercise is there, or its steps. */
let point: string | undefined

function visitFromPlan(id: string, wanted?: string) {
  visit ??= place(current!.id, sex)
  $('back').hidden = false
  const here = current!.id === id
  point = wanted
  if (here) pointOut()
  else go(id)
  view('library')
}

function pointOut() {
  const steps = point === STEPS
  const found = current?.mistakes.find((m) => m.id === point)
  point = undefined
  walk?.end()
  if (steps) void walkThrough()
  if (found) show(found, true)
}

/** Back to the workout. The library returns to where it was. */
function endVisit() {
  if (visit === null) return
  const own = visit
  visit = null
  $('back').hidden = true
  location.hash = own
}

function drawer(open: boolean) {
  $('library').classList.toggle('open', open)
  $('browse').setAttribute('aria-expanded', String(open))
  if (open) mark()
}

function go(id: string) {
  location.hash = place(id, sex)
}

function place(id: string, body: string) {
  return body === 'female' ? `${id}--female` : id
}

function mark() {
  $('list').querySelector('[aria-current]')?.removeAttribute('aria-current')
  const link = $('list').querySelector(`[data-id="${current?.id}"]`)
  link?.setAttribute('aria-current', 'true')
  link?.scrollIntoView({ block: 'nearest' })
}

function list() {
  const words = search.value.trim().toLowerCase().split(/\s+/)
  shown = exercises.filter(
    (e) => (!kept || isFav(e.id)) && words.every((w) => e.words.includes(w)) && (!filter.value || e.muscles.some((m) => m.name === filter.value)) && (!thing || (thing === 'none' ? !thingsOf(e.id).length : thingsOf(e.id).includes(thing))),
  )
  $('count').textContent = kept && !favs().length ? '还没有收藏。点动作旁边的 ☆ 就能收藏。' : `${shown.length} 个动作`
  $('list').replaceChildren(
    ...shown.map((e) => {
      const item = document.createElement('li')
      const link = document.createElement('a')
      link.href = `#${place(e.id, sex)}`
      link.dataset.id = e.id
      link.textContent = e.name
      link.title = e.english
      link.onclick = (event) => {
        if (event.metaKey || event.ctrlKey) return
        event.preventDefault()
        go(e.id)
        drawer(false)
      }
      item.append(link, star(e.id, e.name))
      return item
    }),
  )
  mark()
}

/** Only what the person kept. */
let kept = false
$('kept').onclick = () => {
  kept = !kept
  $('kept').setAttribute('aria-pressed', String(kept))
  list()
}
let told = remembered('toldfavs') !== ''
addEventListener('favs', () => {
  if (kept) list()
  if (told || !favs().length) return
  told = true
  remember('toldfavs', '1')
  note('收藏好了。自己规划时可以直接选，生成新计划时也会优先用。')
})

/** The thing that the list is limited to. */
let thing: Thing | 'none' | '' = ''
const opened = new Set([FIRST])
function pickThing() {
  const dialog = document.createElement('dialog')
  dialog.className = 'tall'
  const choose = (next: typeof thing) => {
    thing = next
    $('thing').textContent = thing === 'none' ? '徒手' : thing ? THINGS[thing] : '全部器械'
    $('thing').setAttribute('aria-pressed', String(Boolean(thing)))
    dialog.close()
    list()
  }
  const title = document.createElement('h2')
  title.textContent = '按器械找动作'
  const used = new Set(exercises.flatMap((e) => thingsOf(e.id)))
  const close = chip('关闭', () => dialog.close())
  close.className = 'plain'
  dialog.append(title, chip('全部器械', () => choose('')), chip('徒手，不用器械', () => choose('none')), ...tiles((t) => used.has(t), (t) => t === thing, choose, opened), close)
  dialog.onclose = () => dialog.remove()
  document.body.append(dialog)
  dialog.showModal()
}

function step(by: number) {
  if (!shown.length) return
  const at = shown.findIndex((e) => e.id === current?.id)
  go(shown[at < 0 ? 0 : (at + by + shown.length) % shown.length].id)
}

function toggle() {
  if (player.playing) player.pause()
  else player.play()
  press()
}

$('previous').onclick = () => step(-1)
$('next').onclick = () => step(1)
$('play').onclick = toggle
$('browse').onclick = () => drawer(true)
$('close').onclick = () => drawer(false)
time.oninput = () => {
  player.pause()
  player.seek(Number(time.value))
  press()
}
$('turn').oninput = () => player.turn(Number($<HTMLInputElement>('turn').value))
$('spin').onclick = () => {
  const on = $('spin').getAttribute('aria-pressed') !== 'true'
  // The body only turns while the movement plays and no mistake is marked.
  if (on && mistake) show(null, false)
  if (on && !player.playing) toggle()
  player.spin(on)
}
$<HTMLSelectElement>('speed').onchange = (e) => (player.speed = Number((e.target as HTMLSelectElement).value))
search.oninput = filter.onchange = list
$('thing').onclick = pickThing
$('how').onclick = () => (walk ? walk.end() : void walkThrough())
for (const b of document.querySelectorAll<HTMLElement>('[data-sex]')) {
  b.onclick = () => (location.hash = place(current!.id, b.dataset.sex!))
}
for (const b of document.querySelectorAll<HTMLElement>('[data-form]')) {
  // A second click on the good form goes back to the whole body.
  b.onclick = () => (b.dataset.form === 'wrong' ? show(mistake ?? current!.mistakes[0], true) : show(wrong ? mistake : null, false))
}
for (const b of document.querySelectorAll<HTMLElement>('[data-to]')) {
  b.onclick = () => {
    const to = b.dataset.to as View
    // A second tap on the library opens its list.
    const again = to === 'library' && document.body.dataset.view === 'library'
    if (to !== 'library' || again) endVisit()
    view(to)
    drawer(again && !$('library').classList.contains('open'))
  }
}
bindRest()
$('back').onclick = () => {
  drawer(false)
  endVisit()
  view('plan')
}
// Who trains here comes before the plan and the library.
drawGuide($('guide'), (to) => view(to === 'why' || me() ? to : 'me'))
const why = drawWhy($('why'))
addEventListener('why', (e) => {
  view('why')
  why((e as CustomEvent<string>).detail)
})
startMe($('me'), (to) => {
  const m = me()
  // The model of the library follows the person.
  if (m && to === 'library' && current && (sex === 'female') !== (m.sex === 'female')) location.hash = place(current.id, m.sex)
  view(to)
})
addEventListener('hashchange', open)
addEventListener('keydown', (e) => {
  if (e.target !== document.body || document.body.dataset.view !== 'library') return
  if (e.key === ' ') {
    e.preventDefault()
    toggle()
  } else if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
    player.pause()
    player.seek(player.frame + (e.key === 'ArrowLeft' ? -1 : 1))
    press()
  }
})

fetch('./d/catalog.json')
  .then((r) => (r.ok ? r.json() : Promise.reject(new Error(String(r.status)))))
  .then((all: Exercise[]) => {
    for (const e of all) {
      e.english = e.name
      e.name = translate(e.name)
      for (const m of e.muscles) {
        m.english = m.name
        m.name = translate(m.name)
      }
      for (const m of e.mistakes) m.label = translate(m.label)
      e.words = `${e.name} ${e.english} ${(zh as Record<string, string>)[e.english] ?? ''} ${wordsOf(e.id)}`.toLowerCase()
    }
    exercises = all
    player.library.order = new Map(all.map((e, i) => [e.id, i]))
    for (const name of [...new Set(all.flatMap((e) => e.muscles.map((m) => m.name)))].sort((a, b) => a.localeCompare(b, lang))) filter.add(new Option(name))
    list()
    // The guide is the front page. Only a link from someone else opens the library, not the address left from last time.
    view(location.hash.length > 1 && location.hash.slice(1) !== remembered() ? 'library' : 'guide')
    startPlanner(all, visitFromPlan, () => view('library'), () => view('me'))
    return open()
  })
  .catch((error) => {
    console.error(error)
    say('动作列表加载失败。')
  })

if (import.meta.env.PROD && 'serviceWorker' in navigator) navigator.serviceWorker.register('./sw.js').catch(console.error)
