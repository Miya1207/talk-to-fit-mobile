import { h } from './plan/ui'

export const steps = (...items: string[]) => h('ol', {}, ...items.map((text) => h('li', {}, text)))
export const list = (...items: string[]) => h('ul', {}, ...items.map((text) => h('li', {}, text)))
export const more = (title: string, ...children: Node[]) => h('details', { className: 'card' }, h('summary', {}, h('b', {}, title)), ...children)

/** A rule of the plan, how sure the research is, and where it comes from. */
export const rule = (title: string, text: string, ...sources: [string, string][]) =>
  h(
    'section',
    { className: 'rule' },
    h('h3', {}, title),
    h('p', {}, text),
    h('p', { className: 'quiet' }, '出处：', ...sources.flatMap(([name, url], i) => [i ? '；' : '', h('a', { href: url, target: '_blank', rel: 'noopener' }, name)])),
  )
