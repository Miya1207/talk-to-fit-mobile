/** The language of the site. Chinese unless the person picks English; a change loads the page again. */
export type Lang = 'zh' | 'en'
const read = (): Lang => {
  try {
    return localStorage.getItem('lang') === 'en' ? 'en' : 'zh'
  } catch {
    return 'zh'
  }
}
export const lang: Lang = read()
export const locale = lang === 'en' ? 'en-US' : 'zh-CN'
const english: Record<string, string> = lang === 'en' ? (await import('./en.json')).default : {}

/** `{0|set|sets}` picks a word by the number. */
const fill = (text: string, values: unknown[]) =>
  text.replace(/\{(\d+)(?:\|([^|{}]*)\|([^|{}]*))?\}/g, (_, i, one, many) => (one === undefined ? String(values[i]) : parseFloat(String(values[i])) === 1 ? one : many))

/** The build puts this around every Chinese text of the source. */
export function t(key: string, ...values: unknown[]): string {
  return fill(english[key] ?? key, values)
}

/**
 * Puts texts that were saved in the other language into this one: "上肢 A · 补胸" or "Upper A · plus Chest".
 * Whole texts first, then their parts. What nobody translated stays as it is.
 */
export async function savedNames(): Promise<(text: string) => string> {
  const all = Object.entries((await import('./en.json')).default as Record<string, string>)
  const table = new Map<string, string>()
  // When several mean the same in English, the shortest is the name.
  for (const [zh, en] of all.sort((a, b) => b[0].length - a[0].length)) table.set(...((lang === 'en' ? [zh, en] : [en, zh]) as [string, string]))
  const patterns = all.filter(([zh]) => zh.includes('{0}') && !zh.includes('{1}')).map(([zh, en]) => (lang === 'en' ? [zh, en] : [en.replace(/\{0\|[^|{}]*\|([^|{}]*)\}/g, '$1'), zh]))
  const [plus, here] = lang === 'en' ? ['\u8865', 'plus '] : ['plus ', '\u8865']
  const one = (text: string): string => {
    const known = table.get(text)
    if (known) return known
    if (text.startsWith(plus)) return here + one(text.slice(plus.length))
    for (const [from, to] of patterns) {
      const [a, b, more] = from.split('{0}')
      if (more !== undefined || !text.startsWith(a) || !text.endsWith(b) || text.length <= a.length + b.length) continue
      const middle = text.slice(a.length, text.length - b.length)
      if (/^[\d.]+$/.test(middle)) return fill(to, [middle])
    }
    return text
  }
  return (text) => {
    const whole = one(text)
    if (whole !== text) return whole
    return text.split(/( · | \+ |\u3001|, )/).map((p, i) => (i % 2 ? (p === '\u3001' || p === ', ' ? (lang === 'en' ? ', ' : '\u3001') : p) : one(p))).join('')
  }
}

/** Changes the language of the whole site. */
export function languageButton() {
  const button = document.createElement('button')
  button.className = 'language'
  button.type = 'button'
  button.lang = lang === 'en' ? 'zh-CN' : 'en'
  button.textContent = lang === 'en' ? '\u4e2d\u6587' : 'English'
  button.onclick = () => {
    try {
      localStorage.setItem('lang', lang === 'en' ? 'zh' : 'en')
    } catch {
      return
    }
    location.reload()
  }
  return button
}

/** The texts that stand in the page itself. */
export function translatePage() {
  document.documentElement.lang = lang === 'en' ? 'en' : 'zh-CN'
  if (lang !== 'en') return
  document.title = t(document.title)
  const walk = document.createTreeWalker(document.body, NodeFilter.SHOW_ELEMENT | NodeFilter.SHOW_TEXT)
  for (let node = walk.nextNode(); node; node = walk.nextNode()) {
    if (node instanceof Element) {
      for (const name of ['aria-label', 'placeholder']) if (node.hasAttribute(name)) node.setAttribute(name, t(node.getAttribute(name)!))
    } else if (node.nodeValue?.trim()) node.nodeValue = t(node.nodeValue.trim())
  }
}
