/** Finds the weight and the body fat in the text of a screenshot from the app of a scale. Fixed rules, no model. */
export interface Line {
  text: string
  x0: number
  y0: number
  x1: number
  y1: number
}
export interface Reading {
  /** Kilograms. */
  kg: number | null
  /** Percent. */
  fat: number | null
}

interface Num extends Line {
  value: number
  digits: string
  after: string
}

const bare = (text: string) => text.normalize('NFKC').replace(/\s+/g, '').replace(/，/g, '.')
const FAT = /[体休][脂指胎腊月](率|百分比|$|\(|%)|body ?fat(?! ?(mass|weight))/i
const NOT_FAT = /内脏|内胜|皮下|量|等级|visceral|subcutaneous/i
const WEIGHT = /^[^标目理想脂准]?(今日|今天|最新|当前|本次|我的)?体重(?!指数|控制|管理|变化|目标|趋势|差)|^.?(current|body)?weight(?!loss|goal|control)/i
const NOT_WEIGHT = /标准|目标|理想|去脂|脂体重|建议|上次|上周/

/** The numbers of a line, each about where it stands in it. */
function numbers(line: Line): Num[] {
  const text = bare(line.text)
  const one = (line.x1 - line.x0) / Math.max(1, text.length)
  return [...text.matchAll(/(?<![\d.+-]|\d:)\d{1,3}(?:\.\d{1,3})?(?![\d:])/g)].map((m) => ({
    text,
    digits: m[0],
    value: Number(m[0]),
    after: text.slice(m.index + m[0].length, m.index + m[0].length + 4),
    x0: line.x0 + one * m.index,
    x1: line.x0 + one * (m.index + m[0].length),
    y0: line.y0,
    y1: line.y1,
  }))
}

/** How far a number is from its label: beside it, or right above or below. */
function away(label: Line, n: Num) {
  const high = label.y1 - label.y0
  const row = Math.abs((label.y0 + label.y1) / 2 - (n.y0 + n.y1) / 2)
  if (row < 0.6 * Math.max(high, n.y1 - n.y0) && n.x0 >= label.x0) return Math.max(0, n.x0 - label.x1) * 0.1
  const middle = Math.abs((label.x0 + label.x1) / 2 - (n.x0 + n.x1) / 2)
  if (middle > 0.5 * Math.max(label.x1 - label.x0, n.x1 - n.x0) && Math.abs(label.x0 - n.x0) > high) return Infinity
  const gap = Math.max(n.y0 - label.y1, label.y0 - n.y1)
  return gap <= 5 * high ? Math.max(0, gap) : Infinity
}

const best = (labels: Line[], from: Num[]) => labels.flatMap((l) => from.map((n) => ({ l, n, far: away(l, n) }))).filter((x) => x.far < Infinity).sort((a, b) => a.far - b.far)[0]

/** `known` is the last weight, in kilograms. It tells kilograms from jin when the picture does not. */
export function readScale(lines: Line[], known?: number): Reading {
  const all = lines.flatMap(numbers)
  const labels = lines.map((l) => ({ ...l, text: bare(l.text) }))

  // The sign for percent is often read as "90" or "9%": one decimal is enough.
  const percent = (n: Num) => Number(/^\d{1,2}(\.\d)?/.exec(n.digits)![0])
  const fats = all.filter((n) => n.digits.includes('.') && n.value >= 3 && n.value <= 60 && !/^(kg|公斤|千克|斤|lb)/i.test(n.after))
  const fat = best(labels.filter((l) => FAT.test(l.text) && !NOT_FAT.test(l.text)), fats)

  const kilos = (n: Num, label = '') => {
    const beside = labels.find((l) => l.x0 >= n.x1 - 5 && l.x0 - n.x1 < 2 * (n.y1 - n.y0) && l.y1 > n.y0 && l.y0 < n.y1 && !/\d/.test(l.text))?.text ?? ''
    const unit = [n.after, beside, label].map((t) => /kg|公斤|千克|斤|lb|磅/i.exec(t)?.[0].toLowerCase()).find(Boolean)
    if (unit && /^斤/.test(unit)) return n.value / 2
    if (unit && /lb|磅/.test(unit)) return n.value * 0.4536
    return !unit && known && Math.abs(n.value / 2 - known) < 0.08 * known ? n.value / 2 : n.value
  }
  const heavy = (n: Num, label = '') => {
    const kg = kilos(n, label)
    return kg >= 30 && kg <= 250 && !/^(%|千卡|干卡|岁|分|kcal|厘米|cm)/i.test(n.after)
  }
  const weights = labels.filter((l) => WEIGHT.test(l.text) && !NOT_WEIGHT.test(l.text))
  const named = best(weights, all.filter((n) => heavy(n) && !NOT_WEIGHT.test(n.text)))
  let kg = named ? kilos(named.n, named.l.text) : null
  if (kg === null && labels.some((l) => /bmi|体[脂重]|bodyfat/i.test(l.text))) {
    // No label was read: on these screens the weight is by far the biggest number.
    const sizes = [...all].sort((a, b) => b.y1 - b.y0 - (a.y1 - a.y0))
    const [big, next] = [sizes[0], sizes.find((n) => n.y1 - n.y0 < 0.75 * (sizes[0].y1 - sizes[0].y0))]
    if (big && next && big.digits.includes('.') && heavy(big) && !/^\d+\.\d9?0?%/.test(big.digits + big.after)) kg = kilos(big)
  }
  return { kg: kg === null ? null : Math.round(kg * 100) / 100, fat: fat ? percent(fat.n) : null }
}

/** The numbers that stand out by their size. These are the ones that go wrong when a whole screen is read at once. */
export function tall(lines: Line[]) {
  const high = (l: Line) => l.y1 - l.y0
  const middle = lines.map(high).sort((a, b) => a - b)[lines.length >> 1] ?? 0
  return lines.filter((l) => high(l) > 1.6 * middle && l.x1 - l.x0 > 1.2 * high(l) && !/体|脂|重/.test(l.text)).sort((a, b) => high(b) - high(a)).slice(0, 3)
}

/** The same screen was read a few times. What most looks agree on counts, the first ones before the later ones. */
export function vote(looks: Reading[]): Reading & { unsure: boolean } {
  let unsure = false
  const pick = (values: (number | null)[]) => {
    const some = values.filter((v) => v !== null)
    if (!some.length) return null
    const same = some.map((v) => some.filter((w) => Math.abs(v - w) < 0.05).length)
    const most = Math.max(...same)
    if (most < 2 || some.length - most >= most) unsure = true
    return some[same.indexOf(most)]
  }
  return { kg: pick(looks.map((l) => l.kg)), fat: pick(looks.map((l) => l.fat)), unsure }
}
