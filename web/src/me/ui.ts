import { SITES, type Site } from '../body/pain'
import { db } from '../plan/db'
import { local } from '../plan/recovery'
import { languageButton } from '../i18n'
import { h, remember, remembered } from '../plan/ui'
import { CONDITIONS, loadMe, rulesFor, type Condition, type Me } from './rules'

export const me = () => loadMe(remembered('me'))

/** Keeps the numbers of the diet page in step, and closes it where numbers could do harm. */
function tellDiet(m: Me) {
  const has = (...list: Condition[]) => list.some((c) => m.conditions.includes(c))
  const now = remembered('diet')
  if (has('eating')) return remember('diet', JSON.stringify('closed'))
  if (!now) return
  if (has('pregnant', 'diabetes', 'kidney') || m.age < 18 || m.age > 65) return remember('diet', JSON.stringify('track'))
  try {
    const old = JSON.parse(now)
    if (old && typeof old === 'object' && m.height && m.weight) remember('diet', JSON.stringify({ ...old, sex: m.sex, age: m.age, height: m.height, weight: m.weight }))
  } catch {
    // The diet page asks again.
  }
}

const safe = () =>
  h(
    'section',
    { className: 'safe' },
    h('b', {}, '🔒 数据只存在你这台手机里'),
    h('p', {}, '不用注册，也不会上传，我们看不到。只有你自己用 AI 功能并同意附上时，才会发给你选的 AI。'),
  )

/** The first page: who trains here. The plan needs it, the library does not. */
export function startMe(root: HTMLElement, open: (view: 'plan' | 'library' | 'diet') => void) {
  const show = (...children: (Node | string | null | false)[]) => {
    root.replaceChildren(h('div', { className: 'page' }, ...children))
    root.scrollTop = 0
  }

  function done(m: Me) {
    const r = rulesFor(m)
    const about = [m.sex === 'male' ? '男' : '女', `${m.age} 岁`, m.height && `${m.height} 厘米`, m.weight && !m.conditions.includes('eating') && `${m.weight} 公斤`].filter(Boolean).join(' · ')
    show(
      languageButton(),
      h('h1', {}, '我的情况'),
      h('p', { className: 'quiet' }, about),
      safe(),
      r.stop && h('p', { className: 'hint alarm', id: 'stop' }, r.stop.text),
      h('h2', {}, r.stop ? '可以先看看' : '计划会这样为你调整'),
      !r.stop && (r.notes.length ? h('ul', { className: 'checked', id: 'notes' }, ...r.notes.map((t) => h('li', { className: 'yes' }, t))) : h('p', { id: 'notes' }, '没有需要特别避开的，按目标正常安排就行。')),
      !r.stop && h('button', { id: 'plan-it', className: 'main', onclick: () => open('plan') }, '去制定训练计划'),
      h('button', { onclick: () => open('library') }, '看 3D 动作库'),
      !r.stop && h('button', { onclick: () => open('diet') }, '看每天该吃多少'),
      h('button', { className: 'plain', id: 'edit', onclick: () => form(m) }, '修改'),
      h('p', { className: 'quiet' }, '情况变了，比如生病、受伤或怀孕，记得回来改，再重新制定计划。规则的出处在“依据”页的“身体情况怎么影响计划”。这些不能代替体检和医生的意见。'),
    )
  }

  function form(old: Me | null) {
    const m: Partial<Me> = old ? structuredClone(old) : { active: undefined, sleep: undefined, conditions: [], old: [], cleared: false }
    const wrong = h('p', { className: 'hint', hidden: true, role: 'alert' })
    const text = { age: old ? String(old.age) : '', height: old?.height ? String(old.height) : '', weight: old?.weight ? String(old.weight) : '' }
    const field = (label: string, key: keyof typeof text, unit: string) => {
      const input = h('input', { type: 'text', inputMode: 'decimal', value: text[key], autocomplete: 'off', ariaLabel: label })
      input.oninput = () => (text[key] = input.value)
      return h('label', { className: 'field' }, h('span', {}, label), input, h('small', {}, unit))
    }
    const pick = <K extends 'sex' | 'active' | 'sleep'>(title: string, key: K, options: [NonNullable<Me[K]>, string][]) => {
      const buttons = options.map(([v, label]) =>
        h('button', { type: 'button', ariaPressed: String(m[key] === v), data: { [`me${key}`]: String(v) }, onclick: () => ((m[key] = v as Me[K]), buttons.forEach((b, i) => b.setAttribute('aria-pressed', String(options[i][0] === v))), key === 'sex' && health()) }, label),
      )
      return h('fieldset', {}, h('legend', {}, title), ...buttons)
    }
    const box = h('fieldset', { className: 'checks' })
    const doctor = h('div', {})
    const again = () => {
      // The question about the doctor only shows when it matters.
      const age = parseInt(text.age) || 30
      const s = rulesFor({ sex: 'male', height: null, weight: null, sleep: 'good', active: 'some', ...m, age, cleared: false } as Me).stop
      const tick = h('input', { type: 'checkbox', checked: m.cleared === true })
      tick.onchange = () => (m.cleared = tick.checked)
      doctor.replaceChildren(...(s?.can ? [h('p', { className: 'hint' }, s.text), h('label', { className: 'check' }, tick, h('span', {}, '问过医生了，医生同意我做力量训练'))] : []))
    }
    const health = () => {
      const list = (Object.keys(CONDITIONS) as Condition[]).filter((c) => !CONDITIONS[c].only || CONDITIONS[c].only === m.sex)
      m.conditions = m.conditions!.filter((c) => list.includes(c))
      box.replaceChildren(
        h('legend', {}, '有下面的情况吗？有就勾上，没有就空着'),
        ...list.map((c) => {
          const tick = h('input', { type: 'checkbox', value: c, checked: m.conditions!.includes(c) })
          tick.onchange = () => ((m.conditions = tick.checked ? [...m.conditions!, c] : m.conditions!.filter((x) => x !== c)), (m.cleared = false), again())
          return h('label', { className: 'check' }, tick, h('span', {}, CONDITIONS[c].text))
        }),
      )
      again()
    }
    const injuries = (Object.keys(SITES) as Site[]).filter((s) => s !== 'chest').map((s) => {
      const b: HTMLButtonElement = h('button', { type: 'button', ariaPressed: String(m.old!.includes(s)), data: { old: s }, onclick: () => { m.old = m.old!.includes(s) ? m.old!.filter((x) => x !== s) : [...m.old!, s]; b.setAttribute('aria-pressed', String(m.old.includes(s))) } }, SITES[s])
      return b
    })
    const save = async () => {
      const say = (t: string) => {
        wrong.textContent = t
        wrong.hidden = false
      }
      const number = (t: string) => (t.trim() ? parseFloat(t.replace(/[,，。]/g, '.')) : null)
      const [age, height, weight] = [number(text.age), number(text.height), number(text.weight)]
      if (!m.sex) return say('请选择性别。')
      if (!(age! >= 5 && age! <= 100)) return say('请填年龄。')
      if (height !== null && !(height >= 100 && height <= 230)) return say('请检查身高，单位是厘米。不想填可以空着。')
      if (weight !== null && !(weight >= 25 && weight <= 250)) return say('请检查体重，单位是公斤。不想填可以空着。')
      if (!m.active || !m.sleep) return say('请选最近的运动量和睡眠。')
      const next = { ...m, age: Math.floor(age!), height, weight } as Me
      remember('me', JSON.stringify(next))
      if (weight && !next.conditions.includes('eating')) await db.weights.put({ ...(await db.weights.get(local())), date: local(), kg: weight }).catch(() => undefined)
      tellDiet(next)
      dispatchEvent(new Event('me'))
      done(next)
    }
    health()
    show(
      languageButton(),
      h('h1', {}, old ? '修改我的情况' : '先说说你的情况'),
      h('p', { className: 'quiet' }, '大约 1 分钟。训练计划和饮食建议都会按它调整。'),
      safe(),
      pick('性别', 'sex', [['male', '男'], ['female', '女']]),
      h('div', { className: 'fields' }, field('年龄', 'age', '岁'), field('身高', 'height', '厘米'), field('体重', 'weight', '公斤')),
      h('p', { className: 'quiet' }, '身高体重不想填可以空着，只是饮食页没法算。'),
      pick('最近 3 个月的运动', 'active', [['none', '几乎没有'], ['some', '每周 1–2 次'], ['much', '每周 3 次以上']]),
      pick('平时睡多久', 'sleep', [['good', '7 小时左右或更多'], ['poor', '经常不到 6 小时']]),
      box,
      doctor,
      h('fieldset', {}, h('legend', {}, '以前伤过、现在不疼的地方（可以不选）'), ...injuries),
      h('p', { className: 'quiet' }, '现在正在疼的，做好计划后点“哪里疼、哪里发力不对”。'),
      wrong,
      h('button', { id: 'me-save', className: 'main', onclick: () => void save() }, '保存'),
      old ? h('button', { className: 'plain', onclick: () => done(old) }, '取消') : h('button', { className: 'plain', id: 'me-skip', onclick: () => open('library') }, '先跳过，只看动作库'),
    )
  }

  const start = () => {
    const now = me()
    if (now) done(now)
    else form(null)
  }
  addEventListener('restored', start)
  start()
}
