import foods from './foods'
import { lang, locale } from '../i18n'
import { db, type Eaten, type OwnFood } from '../plan/db'
import { me } from '../me/ui'
import { local, plus } from '../plan/recovery'
import { ask, h, note, remember, remembered } from '../plan/ui'
import { loadService, type Service } from '../coach/service'
import { aiSettings } from '../coach/ui'
import { addsUp, PROMPT, readAnswer, recognise, shrink, type Guess } from './photo'
import { loadTaken, steady, SUPPLEMENTS, type Supplement } from './supplements'
import { daily, forDay, loadOf, menu, plain, portionOf, type Load } from './day'
import { bodyFat, soundFat, advise, measure, targets, trend, type DietGoal, type Profile } from './targets'

type Per100 = [number, number, number, number]
/** `both` is the name in both languages, for the search. */
type Food = { name: string; both?: string; per100: Per100; portions: [string, number][]; group: string; own?: OwnFood }

const MEALS: Record<Eaten['meal'], string> = { breakfast: '早餐', lunch: '午餐', dinner: '晚餐', snack: '加餐' }
const GOALS: Record<DietGoal, string> = { gain: '增肌、长力量', keep: '保持体重', cut: '减脂' }
const ACTIVITY: [number, string][] = [
  [1.4, '基本坐着，很少运动'],
  [1.55, '基本坐着，每周练 2–4 次'],
  [1.7, '走动较多，或每周练 5 次以上'],
  [2, '体力工作，或每天大量训练'],
]
/** "3 个" for three times "1 个", "半盒 × 2" for others. */
const amountOf = (label: string, times: number) => (lang === 'en' ? (times > 1 ? `${times} × ${label.replace(/^1 | ?\(.*?\)/g, '')}` : label) : /^1 /.test(label) ? label.replace(/^1/, String(times)).replace(/（.*?）/g, '') : times > 1 ? `${label} × ${times}` : label)
const round = (n: number) => Math.round(n * 10) / 10
const mealNow = (): Eaten['meal'] => {
  const hour = new Date().getHours()
  return hour >= 4 && hour < 10 ? 'breakfast' : hour >= 10 && hour < 15 ? 'lunch' : hour >= 17 && hour < 21 ? 'dinner' : 'snack'
}
const amount = (food: Per100, grams: number) => ({ kcal: Math.round((food[0] * grams) / 100), protein: round((food[1] * grams) / 100), carbs: round((food[2] * grams) / 100), fat: round((food[3] * grams) / 100) })

function field(label: string, value: string, change: (n: number) => void, unit = '') {
  const input = h('input', { type: 'text', inputMode: 'decimal', value, autocomplete: 'off', ariaLabel: label })
  input.oninput = () => change(parseFloat(input.value.replace(/[,，。]/g, '.')))
  return h('label', { className: 'field' }, h('span', {}, label), input, unit && h('small', {}, unit))
}

function picks<T extends string | number>(title: string, options: [T, string][], now: () => T | undefined, choose: (value: T) => void, key: string) {
  const buttons = options.map(([value, label]) =>
    h('button', {
      type: 'button',
      ariaPressed: String(now() === value),
      data: { [key]: String(value) },
      onclick: () => {
        choose(value)
        buttons.forEach((b, i) => b.setAttribute('aria-pressed', String(options[i][0] === value)))
      },
    }, label),
  )
  return h('fieldset', {}, h('legend', {}, title), ...buttons)
}

/** 'track' keeps the diary without numbers to reach, 'closed' shows no numbers at all. */
type Saved = Profile | 'track' | 'closed' | null

function load(): Saved {
  try {
    const data = JSON.parse(remembered('diet') || 'null')
    if (data === 'track' || data === 'closed') return data
    const fine = data && ['age', 'height', 'weight', 'activity', 'adjust'].every((k) => Number.isFinite(data[k])) && data.goal in GOALS && (data.sex === 'male' || data.sex === 'female')
    return fine ? data : null
  } catch {
    return null
  }
}

const service = (): Service | null => loadService(remembered('photo'))

export function startDiet(root: HTMLElement) {
  let day = local()
  let all: Food[] = []
  /** The page shows the diary, and the training changed since it was drawn. */
  let diary = false
  let stale = false
  let suppOpen = false

  const show = (...children: (Node | string | null | false)[]) => root.replaceChildren(h('div', { className: 'page diet' }, ...children))

  async function draw() {
    const saved = load()
    diary = false
    if (saved === 'closed') return closed()
    if (!saved) return form(null)
    const own = await db.foods.toArray()
    all = [
      ...own.map((f) => ({ name: f.name, per100: f.per100, portions: [] as [string, number][], group: '我的食物', own: f })),
      ...foods.map((f) => ({ name: f.zh, both: f.both, per100: f.per100 as Per100, portions: f.portions as [string, number][], group: f.group })),
    ]
    const eaten = await db.eaten.where({ date: day }).toArray()
    const profile = saved === 'track' ? null : { ...saved, fat: bodyFat(await db.weights.toArray(), local()) }
    const own28 = profile && measure(await db.eaten.where('date').aboveOrEqual(plus(local(), -28)).toArray(), steady(await db.weights.toArray(), loadTaken(remembered('taken')), local()), profile, local())
    const base = profile && targets(profile, own28?.use ?? undefined)
    const training = loadOf(day, local(), await db.sessions.toArray(), await db.programs.toArray(), remembered('next'))
    const goal = base && forDay(base, training)
    const top = root.scrollTop
    diary = true
    stale = false
    show(
      h('h1', {}, '饮食'),
      days(),
      summary(eaten, goal, training),
      h('div', { className: 'tools' }, h('button', { id: 'photo', className: 'main', onclick: () => photo() }, '拍照估算')),
      h('div', { className: 'tools' }, h('button', { id: 'find', onclick: () => search() }, '搜食物'), h('button', { id: 'label', onclick: () => packaged() }, '按包装输入')),
      goal && advice(eaten, goal, training),
      ...(Object.keys(MEALS) as Eaten['meal'][]).map((meal) => list(meal, eaten.filter((e) => e.meal === meal))),
      base && own28 && metabolism(base, own28, profile?.fat),
      await scale(profile, own28?.use ?? null),
      supplements(profile),
      profile && base && how(profile, base, own28?.use != null),
      h('button', { onclick: () => form(saved === 'track' ? null : saved) }, saved === 'track' ? '计算每日建议' : '修改身体数据和目标'),
      h('button', { className: 'plain', onclick: () => aiSettings() }, 'AI 设置'),
      h('p', { className: 'quiet' }, '数字都是估算，用来了解大概就好，不用追求一克不差。如果记录饮食让你焦虑，或总想少吃、吃完想补偿，请停下来，和信任的人或医生聊聊。'),
    )
    root.scrollTop = top
  }

  function closed() {
    show(
      h('h1', {}, '饮食'),
      h('p', {}, '数热量可能会让进食方面的困扰变重，所以这里不显示任何数字。动作库和训练计划可以照常用，练之前也请先问问医生。'),
      h('p', {}, '吃饭这件事不用一个人扛。可以和信任的人说说，也可以去医院的精神科、心理科或临床营养科，那里有人能帮你。'),
      h('button', { className: 'plain', onclick: () => form(null) }, '返回设置'),
    )
  }

  function form(old: Profile | null) {
    const who = me()
    const p: Partial<Profile> = old ? { ...old } : { activity: who?.active === 'none' ? 1.4 : who?.active === 'much' ? 1.7 : 1.55, goal: 'gain', adjust: 0, ...(who && { sex: who.sex, age: who.age, height: who.height ?? undefined, weight: who.weight ?? undefined }) }
    const wrong = h('p', { className: 'hint', hidden: true, role: 'alert' })
    const say = (text: string) => {
      wrong.textContent = text
      wrong.hidden = false
    }
    let medical = who ? who.conditions.some((c) => ['pregnant', 'diabetes', 'kidney'].includes(c)) : false
    let troubled = who ? who.conditions.includes('eating') : false
    const check = (text: string, on: boolean, change: (on: boolean) => void) => {
      const box = h('input', { type: 'checkbox', checked: on })
      box.onchange = () => change(box.checked)
      return h('label', { className: 'check' }, box, h('span', {}, text))
    }
    const save = async () => {
      if (troubled) remember('diet', JSON.stringify('closed'))
      else if (medical) {
        remember('diet', JSON.stringify('track'))
        note('这种情况需要医生或营养师来定目标，这里只帮你记录。')
      } else {
        if (!p.sex) return say('请选择性别。公式里男女的基础消耗不同。')
        if (!(p.age! >= 18 && p.age! <= 65)) return say('这个计算只适合 18–65 岁。未成年人还在长身体，65 岁以上的需要也不同，请问医生或营养师。')
        if (!(p.height! >= 120 && p.height! <= 230)) return say('请检查身高，单位是厘米。')
        if (!(p.weight! >= 30 && p.weight! <= 250)) return say('请检查体重，单位是公斤。')
        if (old && (old.goal !== p.goal || old.activity !== p.activity)) p.adjust = 0
        remember('diet', JSON.stringify(p))
        await db.weights.put({ ...(await db.weights.get(local())), date: local(), kg: p.weight! })
        const now = me()
        if (now) remember('me', JSON.stringify({ ...now, sex: p.sex, age: p.age, height: p.height, weight: p.weight }))
      }
      await draw()
      root.scrollTop = 0
    }
    show(
      h('h1', {}, '每天该吃多少'),
      h('p', { className: 'quiet' }, '填好身体数据，算出每天的热量、蛋白质、碳水和脂肪。数据只存在这台手机里。'),
      picks('性别', [['male', '男'], ['female', '女']], () => p.sex, (v) => (p.sex = v), 'sexed'),
      h('div', { className: 'fields' }, field('年龄', p.age ? String(p.age) : '', (n) => (p.age = n), '岁'), field('身高', p.height ? String(p.height) : '', (n) => (p.height = n), '厘米'), field('体重', p.weight ? String(p.weight) : '', (n) => (p.weight = n), '公斤')),
      picks('平时活动量', ACTIVITY, () => p.activity, (v) => (p.activity = v), 'activity'),
      picks('目标', Object.entries(GOALS) as [DietGoal, string][], () => p.goal, (v) => (p.goal = v), 'aim'),
      h('fieldset', { className: 'checks' }, h('legend', {}, '有下面的情况请勾选'), check('怀孕、哺乳，或有糖尿病、肾病等需要特殊饮食的疾病', medical, (on) => (medical = on)), check('有或曾经有进食障碍，比如过度节食、暴食、催吐', troubled, (on) => (troubled = on))),
      wrong,
      h('button', { id: 'calc', className: 'main', onclick: () => void save() }, '计算'),
      load() !== null && h('button', { className: 'plain', onclick: () => void draw() }, '取消'),
    )
    root.scrollTop = 0
  }

  function days() {
    const move = (by: number) => {
      const next = new Date(`${day}T12:00:00`)
      next.setDate(next.getDate() + by)
      if (local(next) <= local()) day = local(next)
      void draw()
    }
    const title = day === local() ? '今天' : new Date(`${day}T12:00:00`).toLocaleDateString(locale, { month: 'long', day: 'numeric', weekday: 'short' })
    return h('div', { className: 'days' }, h('button', { ariaLabel: '前一天', onclick: () => move(-1) }, '‹'), h('b', {}, title), h('button', { ariaLabel: '后一天', disabled: day === local(), onclick: () => move(1) }, '›'))
  }

  const total = (list: Eaten[], key: 'kcal' | 'protein' | 'carbs' | 'fat') => Math.round(list.reduce((sum, e) => sum + e[key], 0))

  function summary(eaten: Eaten[], goal: ReturnType<typeof forDay> | null, training: Load | null) {
    const kcal = total(eaten, 'kcal')
    const bar = (label: string, key: 'protein' | 'carbs' | 'fat', most?: number) => {
      const has = total(eaten, key)
      const line = h('div', { className: 'bar' }, h('i', {}))
      line.style.setProperty('--part', `${most ? Math.min(100, (100 * has) / most) : 0}%`)
      return h('div', { className: 'part' }, h('span', {}, label), h('b', {}, most ? `${has} / ${most} 克` : `${has} 克`), most ? line : null)
    }
    const left = goal ? goal.kcal - kcal : 0
    return h(
      'section',
      { className: 'next', id: 'summary' },
      h('p', {}, goal ? `${training ? (training.kind === 'rest' ? '休息日' : '训练日') + ' · ' : ''}已吃 / 建议` : '已吃'),
      h('h2', {}, goal ? `${kcal} / ${goal.kcal} 千卡` : `${kcal} 千卡`),
      goal && h('p', {}, left >= 0 ? `还可以吃 ${left} 千卡` : `比建议多 ${-left} 千卡。偶尔一天没关系，看一周的平均就好。`),
      bar('蛋白质', 'protein', goal?.protein),
      bar('碳水', 'carbs', goal?.carbs),
      bar('脂肪', 'fat', goal?.fat),
      ...(goal?.notes ?? []).map((text) => h('p', { className: 'told' }, text)),
    )
  }

  /** What matters on this day, and everyday food for what is still missing. */
  function advice(eaten: Eaten[], goal: ReturnType<typeof forDay>, training: Load | null) {
    const now = day === local()
    const left = { protein: goal.protein - total(eaten, 'protein'), carbs: goal.carbs - total(eaten, 'carbs') }
    const sets = training?.sets ?? 0
    const text = !training
      ? ['每天的重点', '蛋白质吃够，主食别省。做好训练计划后，这里会跟着当天的训练变。']
      : training.kind === 'rest'
        ? ['休息日：蛋白质照样吃够', `肌肉在休息时继续修复，蛋白质和训练日一样多。${goal.shift < 0 ? `没有训练消耗，碳水比平均少 ${-goal.shift} 克，留给训练日。` : ''}`]
        : [
            sets >= 18 ? '今天练得多：重点补碳水，蛋白质吃够' : sets >= 10 ? '训练日：碳水多一点，蛋白质吃够' : '今天练得少：和平时差不多就行',
            `${training.name}，${sets} 组。${goal.shift > 0 ? `训练主要消耗碳水，所以比平均多 ${goal.shift} 克。` : ''}练前 1–3 小时吃一顿有主食的饭，练完的下一餐有主食也有肉、蛋、奶或豆腐就行。`,
          ]
    const row = (label: string, key: 'protein' | 'carbs', near: number) => [
      h('h3', {}, left[key] > near ? `${label}还差 ${left[key]} 克` : `${label}够了 ✓`),
      left[key] > near &&
        h(
          'div',
          { className: 'rich' },
          ...daily(key).map((f) => {
            const p = portionOf(f, key)
            return h('button', { data: { rich: key }, onclick: () => portion({ name: f.zh, per100: f.per100 as Per100, portions: f.portions as [string, number][], group: f.group }) }, h('b', {}, plain(f.zh)), h('span', {}, `${p.label} ≈ ${p.holds} 克`))
          }),
        ),
    ]
    const order = !training || training.kind === 'rest' || sets < 10 ? [...row('蛋白质', 'protein', 6), ...row('碳水', 'carbs', 12)] : [...row('碳水', 'carbs', 12), ...row('蛋白质', 'protein', 6)]
    const combo = now ? menu(left.protein, left.carbs, Math.floor(Date.parse(day) / 86_400_000)) : []
    return h(
      'section',
      { className: 'card', id: 'advice' },
      h('h2', {}, text[0]),
      h('p', {}, text[1]),
      combo.length > 0 && h('p', { className: 'told' }, `一种搭配（分到剩下的几餐）：${combo.map(({ food, times }) => `${plain(food.zh)} ${amountOf((food.portions as [string, number][])[0][0].replace('中等', ''), times)}`).join(' + ')}。不爱吃或过敏的，换成上面别的。`),
      ...order,
      h('p', { className: 'quiet' }, '脂肪一般不用特意补，炒菜油、鸡蛋、花生里就有。每天再吃 300 克以上蔬菜、200–350 克水果；出汗多就多喝水。'),
    )
  }

  /** What the person takes. The page says what it does, and what it does not. */
  function supplements(profile: Profile | null) {
    const taken = loadTaken(remembered('taken'))
    const mine = (Object.keys(SUPPLEMENTS) as Supplement[]).filter((s) => taken[s])
    const sure = { good: '证据较充分', some: '部分情况有用', weak: '证据不足', bad: '不建议' }
    const keep = (next: typeof taken) => {
      remember('taken', JSON.stringify(next))
      dispatchEvent(new Event('taken'))
      void draw()
    }
    return h(
      'details',
      { className: 'card', id: 'supplements', open: suppOpen, ontoggle: (e) => (suppOpen = (e.target as HTMLDetailsElement).open) },
      h('summary', {}, h('b', {}, mine.length ? `补剂：${mine.map((s) => SUPPLEMENTS[s].label).join('、')}` : '补剂')),
      h('p', {}, '在吃什么就点什么。补剂不是必需的，睡觉、吃饭和训练更重要。'),
      h('div', { className: 'chips' }, ...(Object.keys(SUPPLEMENTS) as Supplement[]).map((s) => h('button', { ariaPressed: String(Boolean(taken[s])), data: { taken: s }, onclick: () => { const next = { ...taken }; if (next[s]) delete next[s]; else next[s] = local(); keep(next) } }, SUPPLEMENTS[s].label))),
      ...mine.map((s) => {
        const x = SUPPLEMENTS[s]
        const since = h('input', { type: 'date', value: taken[s]!, max: local(), ariaLabel: `从哪天开始吃${x.label}` })
        since.onchange = () => /^\d{4}-\d\d-\d\d$/.test(since.value) && since.value <= local() && keep({ ...taken, [s]: since.value })
        return h(
          'section',
          { className: 'rule' },
          h('h3', {}, `${x.label} · ${sure[x.sure]}`),
          h('p', {}, x.use),
          h('p', {}, `恢复：${x.recovery}`),
          !x.dose ? null : (profile ? h('p', {}, `用量：${x.dose(profile.weight)}。`) : h('p', {}, '你的情况比较特殊，吃之前请先问医生。')),
          h('label', { className: 'field' }, h('span', {}, '从哪天开始吃'), since),
        )
      }),
      Boolean(taken.creatine) && h('p', { className: 'quiet' }, '刚吃肌酸时体重会因为水分上升，所以开始吃的头 10 天体重不用来计算代谢。'),
      mine.length > 0 && h('p', { className: 'quiet' }, '你吃了以后恢复有没有变化，会用训练记录前后对比，显示在“训练 → 恢复情况”。'),
      h('p', { className: 'quiet' }, '选有第三方检测的产品，保健品可能混入没写明的成分。有肾病、高血压、心脏问题、怀孕或在吃药，先问医生。要参加有药检的比赛，更要小心。'),
    )
  }

  function metabolism(t: ReturnType<typeof targets>, m: ReturnType<typeof measure>, fat?: number) {
    const need = [m.days < 10 && `完整记录饮食 ${10 - m.days} 天`, m.weights < 6 && `称体重 ${6 - m.weights} 次`, m.span < 14 && `前后至少隔 ${14 - m.span} 天`].filter(Boolean)
    return h(
      'details',
      { className: 'card', id: 'metabolism' },
      h('summary', {}, h('b', {}, `你的代谢：每天约消耗 ${t.use} 千卡`)),
      h('p', {}, `躺着不动约 ${t.rest} 千卡；按公式加上活动，约 ${m.formula} 千卡。`),
      h('p', {}, fat !== undefined ? `已参考你的体脂率 ${fat}%（最近几次的中间值）。` : '有体脂秤的话，在下面“体重和体脂”里填上体脂率，头几周能估得更贴近你一些。'),
      m.use !== null
        ? h('p', {}, `按你最近 ${m.span} 天吃的和体重变化倒推，实际约 ${m.raw} 千卡。记录越久越可信，现在按 ${Math.round(m.trust * 100)}% 采用你的数据，其余用公式。`)
        : m.odd
          ? h('p', { className: 'hint' }, `按你的记录倒推是 ${m.raw} 千卡，和公式差太多，${m.raw! < m.formula ? '很可能漏记了一些食物' : '体重或饮食记录可能有误'}，所以先用公式。`)
          : h('p', {}, `公式只是平均值。再${need.join('、')}，就能算出你自己的实际消耗。`),
      h('p', { className: 'quiet' }, '算法：实际消耗 = 平均每天吃的 − 体重变化折合的热量。吃得很少的那几天会当作没记全，不计入。'),
    )
  }

  function list(meal: Eaten['meal'], eaten: Eaten[]) {
    if (!eaten.length) return null
    return h(
      'section',
      { className: 'card' },
      h('div', { className: 'row' }, h('h2', {}, MEALS[meal]), h('span', { className: 'quiet' }, `${total(eaten, 'kcal')} 千卡`)),
      ...eaten.map((e) =>
        h('button', { className: 'item', data: { eaten: String(e.id) }, onclick: () => change(e) }, h('span', {}, e.name, h('small', {}, ` ${e.grams} 克${e.guess ? ' · 照片估算' : ''}`)), h('span', {}, `${e.kcal} 千卡`, h('small', {}, `蛋白 ${e.protein} 克`))),
      ),
    )
  }

  const per100 = (e: Eaten): Per100 => [e.kcal, e.protein, e.carbs, e.fat].map((n) => (n / e.grams) * 100) as Per100

  function change(e: Eaten) {
    portion({ name: e.name, per100: per100(e), portions: [], group: '' }, e)
  }

  /** How much of a food was eaten. */
  function portion(food: Food, old?: Eaten) {
    let grams = old?.grams ?? food.portions[0]?.[1] ?? 100
    let meal = old?.meal ?? mealNow()
    const result = h('p', { className: 'big' })
    const count = () => {
      const fine = grams > 0 && grams <= 5000
      const a = amount(food.per100, fine ? grams : 0)
      result.textContent = `${a.kcal} 千卡 · 蛋白 ${a.protein} · 碳水 ${a.carbs} · 脂肪 ${a.fat} 克`
      add.disabled = !fine
    }
    const weight = field('吃了多少', String(grams), (n) => ((grams = n), count()), '克')
    const dialog = h('dialog', {})
    const add = h('button', { className: 'main', id: 'add' }, old ? '保存' : '添加')
    add.onclick = async () => {
      const entry: Eaten = { ...(old ?? { date: day }), meal, name: food.name, grams, ...amount(food.per100, grams) } as Eaten
      await db.eaten.put(entry)
      dialog.close()
      await draw()
    }
    dialog.append(
      h('h2', {}, food.name),
      ...(food.portions.length ? [h('div', { className: 'chips' }, ...food.portions.map(([label, g]) => h('button', { onclick: () => { grams = g; weight.querySelector('input')!.value = String(g); count() } }, `${label}（约 ${g} 克）`)))] : []),
      weight,
      result,
      picks('哪一餐', Object.entries(MEALS) as [Eaten['meal'], string][], () => meal, (v) => (meal = v), 'meal'),
      add,
    )
    if (old) dialog.append(h('button', { className: 'plain', id: 'remove', onclick: async () => { await db.eaten.delete(old.id!); dialog.close(); await draw() } }, '删除这一条'))
    if (food.own) dialog.append(h('button', { className: 'plain', onclick: async () => { await db.foods.delete(food.own!.id!); dialog.close(); await draw() } }, '从“我的食物”里删除'))
    dialog.append(h('button', { className: 'plain', onclick: () => dialog.close() }, '取消'))
    count()
    ask(dialog)
  }

  function search() {
    const dialog = h('dialog', { className: 'tall' })
    const box = h('input', { type: 'search', placeholder: '比如：鸡胸肉、米饭', ariaLabel: '搜食物', autocomplete: 'off' })
    const results = h('div', { className: 'results' })
    const fill = () => {
      const words = box.value.trim().toLowerCase().split(/\s+/)
      const found = all.filter((f) => words.every((w) => `${f.both ?? f.name} ${f.group}`.toLowerCase().includes(w)))
      results.replaceChildren(
        ...found.map((f) => h('button', { className: 'item', onclick: () => { dialog.close(); portion(f) } }, h('span', {}, f.name, h('small', {}, ` ${f.group}`)), h('span', {}, `${Math.round(f.per100[0])} 千卡`, h('small', {}, '每 100 克')))),
      )
      if (!found.length) results.append(h('p', {}, '没有找到。做好的中餐可以分开记食材和炒菜油，或者用“拍照估算”；包装食品用“按包装输入”。'))
    }
    box.oninput = fill
    fill()
    dialog.append(h('h2', {}, '搜食物'), box, h('p', { className: 'quiet' }, '炒菜别忘了加油：1 汤匙约 124 千卡。'), results, h('button', { className: 'plain', onclick: () => dialog.close() }, '取消'))
    ask(dialog)
  }

  function packaged() {
    const dialog = h('dialog', {})
    const v = { energy: NaN, protein: NaN, fat: NaN, carbs: NaN }
    let unit: 'kj' | 'kcal' = 'kj'
    const name = h('input', { type: 'text', ariaLabel: '名称', placeholder: '名称', autocomplete: 'off', maxLength: 40 })
    const wrong = h('p', { className: 'hint', hidden: true, role: 'alert' })
    const next = async () => {
      const kcal = unit === 'kj' ? v.energy / 4.184 : v.energy
      const fine = name.value.trim() && kcal >= 0 && kcal <= 905 && [v.protein, v.fat, v.carbs].every((n) => n >= 0 && n <= 100) && v.protein + v.fat + v.carbs <= 101
      if (!fine) {
        wrong.textContent = '请对照包装检查：名称要填；四个数都按每 100 克（或 100 毫升）填；注意单位是千焦还是千卡。'
        wrong.hidden = false
        return
      }
      const food: OwnFood = { name: name.value.trim(), per100: [round(kcal), v.protein, v.carbs, v.fat] }
      food.id = await db.foods.add(food)
      dialog.close()
      await draw()
      portion({ name: food.name, per100: food.per100, portions: [], group: '我的食物', own: food })
    }
    dialog.append(
      h('h2', {}, '按包装输入'),
      h('p', { className: 'quiet' }, '照着营养成分表“每 100 克”那一列填。会存进“我的食物”，下次直接搜。'),
      name,
      picks('能量的单位', [['kj', '千焦 kJ'], ['kcal', '千卡 kcal']], () => unit, (u) => (unit = u), 'unit'),
      field('能量', '', (n) => (v.energy = n)),
      field('蛋白质', '', (n) => (v.protein = n), '克'),
      field('脂肪', '', (n) => (v.fat = n), '克'),
      field('碳水化合物', '', (n) => (v.carbs = n), '克'),
      wrong,
      h('button', { className: 'main', id: 'keep', onclick: () => void next() }, '下一步'),
      h('button', { className: 'plain', onclick: () => dialog.close() }, '取消'),
    )
    ask(dialog)
  }

  function photo() {
    const dialog = h('dialog', { className: 'tall' })
    const pick = h('input', { type: 'file', accept: 'image/*', hidden: true, ariaLabel: '选择食物照片' })
    const body = h('div', { className: 'steps' })
    const stop = new AbortController()
    dialog.append(h('h2', {}, '拍照估算'), pick, body, h('button', { className: 'plain', onclick: () => dialog.close() }, '取消'))
    dialog.addEventListener('close', () => stop.abort())
    const start = () => {
      // Without a service of one's own a photo is of no use here. It goes from the album to the AI app.
      if (!service()) return byHand()
      body.replaceChildren(
        h('p', {}, '从斜上方拍，把整份食物拍全。旁边放筷子或手，分量会估得准一些。'),
        h('button', { className: 'main', onclick: () => pick.click() }, '拍照或选照片'),
        h('p', { className: 'quiet' }, '照片会发给你设置的 AI 服务商，不会存在别处。'),
        h('button', { id: 'by-hand', onclick: byHand }, '不用自动识别，自己发给 AI App'),
      )
    }
    pick.onchange = async () => {
      const file = pick.files?.[0]
      pick.value = ''
      if (!file) return
      let small: Blob
      try {
        small = await shrink(file)
      } catch {
        body.replaceChildren(h('p', { className: 'hint' }, '这张照片打不开，换一张试试。'), h('button', { onclick: () => pick.click() }, '重新选'))
        return
      }
      const url = URL.createObjectURL(small)
      dialog.addEventListener('close', () => URL.revokeObjectURL(url))
      const view = h('img', { src: url, alt: '你选的食物照片' })
      automatic(small, view, service()!)
    }
    const automatic = (small: Blob, view: HTMLImageElement, s: Service) => {
      const hint = h('input', { type: 'text', placeholder: '补充说明（可选），比如：少油，米饭吃了一半', ariaLabel: '补充说明', maxLength: 200 })
      const status = h('p', { role: 'status' })
      const go = h('button', { className: 'main', id: 'recognise' }, '开始识别')
      go.onclick = async () => {
        go.disabled = true
        status.className = ''
        status.textContent = '正在识别，通常要几秒到十几秒…'
        try {
          review(await recognise(small, hint.value.trim(), s, stop.signal), view)
        } catch (error) {
          if (stop.signal.aborted) return
          go.disabled = false
          status.className = 'hint'
          status.textContent = error instanceof TypeError ? '连不上 AI 服务。请检查网络，或到“AI 设置”检查地址。' : (error as Error).message
        }
      }
      body.replaceChildren(view, hint, go, status)
    }
    const byHand = () => {
      const paste = h('textarea', { rows: 4, placeholder: '把 AI 的回复粘贴到这里', ariaLabel: 'AI 的回复' })
      const status = h('p', { role: 'alert' })
      const copy = h('button', {}, '复制提问的话')
      copy.onclick = async () => {
        try {
          await navigator.clipboard.writeText(PROMPT)
          copy.textContent = '已复制 ✓'
        } catch {
          paste.value = PROMPT
          paste.select()
          status.textContent = '没能自动复制。请手动复制下面框里的话，发给 AI。'
        }
      }
      const read = () => {
        try {
          review(readAnswer(paste.value))
        } catch {
          status.className = 'hint'
          status.textContent = '没有读懂。请把 AI 回复里从 { 到 } 的整段都复制过来。'
        }
      }
      body.replaceChildren(
        h('p', { className: 'quiet' }, '照片不用传到这里，直接发给你常用的 AI App，再把回复贴回来。'),
        h('ol', {}, h('li', {}, '用手机相机拍下食物。从斜上方拍全，旁边放筷子或手，分量会估得准一些。'), h('li', {}, '点“复制提问的话”。'), h('li', {}, '打开你常用的 AI App，比如豆包、通义千问或 Kimi，把照片和这段话一起发给它。'), h('li', {}, '复制它的回复，贴到下面。')),
        copy,
        paste,
        status,
        h('button', { className: 'main', id: 'read', onclick: read }, '读取结果'),
        !service() ? h('button', { className: 'plain', onclick: () => { dialog.close(); aiSettings() } }, '有 AI 密钥？设置自动识别') : '',
      )
    }
    const review = (guesses: Guess[], view?: HTMLImageElement) => {
      const top = view ? [view] : []
      if (!guesses.length) return void body.replaceChildren(...top, h('p', { className: 'hint' }, '没有认出食物。换个角度重拍，或者用“搜食物”记录。'), h('button', { onclick: () => (view ? pick.click() : byHand()) }, '重新拍'))
      let meal = mealNow()
      let items = guesses.map((g) => ({ ...g, per: [g.kcal, g.protein, g.carbs, g.fat].map((n) => (n / g.grams) * 100) as Per100 }))
      const sum = h('p', { className: 'big' })
      const rows = h('div', { className: 'steps' })
      const save = h('button', { className: 'main', id: 'save' }, '记下来')
      const count = () => {
        const fine = items.length > 0 && items.every((i) => i.grams > 0 && i.grams <= 5000 && i.name.trim())
        sum.textContent = `一共约 ${fine ? items.reduce((s, i) => s + amount(i.per, i.grams).kcal, 0) : '—'} 千卡`
        save.disabled = !fine
      }
      const drawRows = () => {
        rows.replaceChildren(
          ...items.map((item) => {
            const numbers = h('small', {})
            const update = () => {
              const a = amount(item.per, item.grams > 0 ? item.grams : 0)
              numbers.textContent = `${a.kcal} 千卡 · 蛋白 ${a.protein} · 碳水 ${a.carbs} · 脂肪 ${a.fat} 克`
              count()
            }
            const name = h('input', { type: 'text', value: item.name, ariaLabel: '食物名称', maxLength: 40 })
            name.oninput = () => ((item.name = name.value), count())
            const grams = h('input', { type: 'text', inputMode: 'decimal', value: String(item.grams), ariaLabel: `${item.name}的克数` })
            grams.oninput = () => ((item.grams = parseFloat(grams.value.replace(/[,，。]/g, '.'))), update())
            update()
            return h('div', { className: 'guess' }, name, h('label', {}, grams, '克'), h('button', { ariaLabel: `去掉${item.name}`, onclick: () => ((items = items.filter((i) => i !== item)), drawRows()) }, '×'), numbers, !addsUp(item) ? h('small', { className: 'odd' }, '热量和三种营养对不上，请留意') : null)
          }),
        )
        count()
      }
      save.onclick = async () => {
        await db.eaten.bulkAdd(items.map((i) => ({ date: day, meal, name: i.name.trim(), grams: i.grams, ...amount(i.per, i.grams), guess: true })))
        dialog.close()
        await draw()
      }
      drawRows()
      body.replaceChildren(
        ...top,
        h('p', { className: 'hint' }, '请先改克数，再保存。AI 认食物比较准，估分量不太准：研究里平均差三成左右，大份更容易估少，油也容易漏。'),
        rows,
        sum,
        picks('哪一餐', Object.entries(MEALS) as [Eaten['meal'], string][], () => meal, (v) => (meal = v), 'meal'),
        save,
      )
    }
    start()
    ask(dialog)
  }

  async function scale(profile: Profile | null, measured: number | null) {
    const weights = await db.weights.orderBy('date').toArray()
    let kg = NaN
    let fat: number | undefined
    const kgField = field('今天的体重', '', (n) => (kg = n), '公斤')
    const fatField = field('体脂率（可选）', '', (n) => (fat = Number.isNaN(n) ? undefined : n), '%')
    const file = h('input', { type: 'file', accept: 'image/*', hidden: true, ariaLabel: '选择体脂秤截图' })
    const status = h('p', { className: 'quiet', role: 'status' }, '体脂秤的 App 里截一张图，能自动读出体重和体脂率。图片在手机上识别，不会上传。第一次要下载识别文件（约 4 MB）。')
    const shot = h('button', { id: 'from-scale', onclick: () => file.click() }, '用体脂秤截图填')
    file.onchange = async () => {
      const picture = file.files?.[0]
      file.value = ''
      if (!picture) return
      shot.disabled = true
      status.className = 'quiet'
      status.textContent = '正在识别，通常要几秒…'
      try {
        const { readScreenshot } = await import('../plan/picture')
        const known = weights.at(-1)?.kg ?? profile?.weight
        const found = await readScreenshot(picture, known)
        const fill = (label: HTMLElement, value: number | null) => {
          const input = label.querySelector('input')!
          input.value = value === null ? '' : String(value)
          input.dispatchEvent(new Event('input'))
        }
        if (found.kg === null && found.fat === null) status.textContent = '没有读到体重和体脂率。请换一张能看到这两个数字的截图，或直接填写。'
        else {
          fill(kgField, found.kg)
          fill(fatField, found.fat)
          const far = found.kg !== null && known !== undefined && Math.abs(found.kg - known) > 0.08 * known
          const got = found.kg === null ? '只读到了体脂率，体重请自己填。' : found.fat === null ? '只读到了体重。' : '读到了体重和体脂率。'
          status.textContent = `${got}${found.unsure || far ? '有的数字拿不准，请仔细核对，' : '请核对上面的数字，'}没问题再点“记录”。会记在今天。`
        }
        status.className = 'hint'
      } catch (error) {
        console.error(error)
        status.className = 'hint'
        status.textContent = '图片没有读成。请检查网络再试一次，或直接填写。'
      }
      shot.disabled = false
    }
    const add = async () => {
      if (!(kg >= 30 && kg <= 250)) return note('请检查体重，单位是公斤。')
      if (fat !== undefined && !soundFat(fat)) return note('请检查体脂率，一般在 3% 到 60% 之间。不知道可以不填。')
      const old = await db.weights.get(local())
      await db.weights.put({ ...old, date: local(), kg, ...(fat !== undefined && { fat }) })
      if (profile) remember('diet', JSON.stringify({ ...profile, fat: undefined, weight: kg }))
      const now = me()
      if (now) remember('me', JSON.stringify({ ...now, weight: kg }))
      await draw()
    }
    const change = trend(steady(weights, loadTaken(remembered('taken')), local()), local())
    const advice = change !== null && profile && measured === null ? advise(targets(profile).goal, change, weights.at(-1)!.kg) : null
    const apply = async () => {
      const adjust = Math.max(-300, Math.min(400, profile!.adjust + advice!.step))
      remember('diet', JSON.stringify({ ...profile, fat: undefined, adjust }))
      note('已调整每日建议。过一两周再看。')
      await draw()
    }
    return h(
      'details',
      { className: 'card' },
      h('summary', {}, h('b', {}, '体重和体脂')),
      h('p', {}, weights.length ? `最近：${weights.slice(-5).map((w) => `${Number(w.date.slice(5, 7))}/${Number(w.date.slice(8))} ${w.kg} 公斤${w.fat ? `（体脂 ${w.fat}%）` : ''}`).join('，')}` : '还没有记录。'),
      h('div', { className: 'fields two' }, kgField, profile && fatField),
      h('div', { className: 'steps' }, profile && shot, h('button', { id: 'weigh', onclick: () => void add() }, '记录')),
      profile && file,
      profile && status,
      change === null
        ? h('p', { className: 'quiet' }, '公式只是起点，体重变化才最准。早上空腹称，每周称 3 次以上，连续两周后会告诉你要不要调整。')
        : h('p', {}, `这 7 天比前 7 天${change >= 0 ? '重' : '轻'}了 ${Math.abs(change).toFixed(1)} 公斤。${measured !== null ? '每日建议已经按你的实际消耗自动调整。' : (advice?.text ?? '')}`),
      advice && advice.step !== 0 && h('button', { onclick: () => void apply() }, `每天${advice.step > 0 ? '加' : '减'} ${Math.abs(advice.step)} 千卡`),
    )
  }

  function how(profile: Profile, t: ReturnType<typeof targets>, own: boolean) {
    return h(
      'details',
      { className: 'card' },
      h('summary', {}, h('b', {}, '这些数字怎么来的')),
      h('ul', {},
        h('li', {}, `躺着不动约消耗 ${t.rest} 千卡，一天总共约 ${t.use} 千卡。`),
        profile.fat !== undefined && h('li', {}, '躺着不动的消耗用两个公式各算一半：一个看身高体重，一个看去掉脂肪后的体重。家用体脂秤误差不小，所以不全按体脂率算。'),
        h('li', {}, t.goal === 'cut' ? '减脂：每天最多少吃 500 千卡，也不超过总消耗的五分之一；每周大约减体重的 0.7% 以内。' : t.goal === 'gain' ? '增肌：只多吃约 5%。多吃太多，多出来的主要变成脂肪。' : '保持：吃的和消耗的差不多。'),
        h('li', {}, `蛋白质每天 ${t.proteinRange[0]}–${t.proteinRange[1]} 克都可以，分到三四餐里吃。`),
        h('li', {}, '脂肪约占热量的 25%，剩下的给碳水。碳水和脂肪可以按口味互换，总热量差不多就行。'),
      ),
      !own && profile.adjust !== 0 && h('p', {}, `已按体重变化${profile.adjust > 0 ? '加' : '减'}了 ${Math.abs(profile.adjust)} 千卡。`),
      h('p', { className: 'quiet' }, '论文出处在“依据”页最下面。'),
    )
  }

  const again = () => void draw().catch(() => show(h('h1', {}, '饮食'), h('p', {}, '这个浏览器不能保存数据。请关闭无痕模式，或换用 Safari（苹果）、Chrome（安卓）。')))
  addEventListener('restored', again)
  addEventListener('me', again)
  addEventListener('trained', () => {
    stale = true
    if (diary && root.offsetParent) again()
  })
  // The app stayed open over night.
  addEventListener('awake', () => {
    if (!root.dataset.today || root.dataset.today === local() || document.querySelector('dialog[open]')) return
    if (day === root.dataset.today) day = local()
    root.dataset.today = local()
    stale = true
    if (diary && root.offsetParent) again()
  })
  again()
  return () => {
    // After midnight, show the new day.
    if (root.dataset.today === local()) {
      if (diary && stale) again()
    } else {
      root.dataset.today = local()
      day = local()
      again()
    }
  }
}
