import { needText } from './gear'
import { lang } from './i18n'
import { ask, h } from './plan/ui'

/** How to do an exercise. The texts load when somebody first asks for them, and work offline like the page. */
const texts = () => (lang === 'en' ? import('./steps/en.json') : import('./steps/zh.json')).then((m) => m.default as Record<string, string[]>)
const sources = () => import('./steps/refs.json').then((m) => m.default as Record<string, string[]>)

export async function openSteps(e: { id: string; name: string; mistakes: { id: string; label: string }[] }, showMistake: (id: string) => void) {
  const dialog = h('dialog', { className: 'tall', id: 'steps' }, h('h2', {}, e.name), h('p', { className: 'quiet' }, '加载中…'))
  ask(dialog)
  try {
    const [all, refs] = await Promise.all([texts(), sources()])
    const needed = needText(e.id)
    dialog.replaceChildren(
      h('h2', {}, e.name),
      h('p', { className: 'quiet' }, needed ? `需要：${needed}` : '不需要器械'),
      h('ol', { className: 'how' }, ...all[e.id].map((s) => h('li', {}, s))),
      ...(e.mistakes.length
        ? [
            h('h3', {}, '常见错误（点一下看 3D 对比）'),
            h('div', { className: 'chips' }, ...e.mistakes.map((m) => h('button', { onclick: () => (dialog.close(), showMistake(m.id)) }, m.label))),
          ]
        : []),
      h('p', { className: 'hint' }, '哪里刺痛、头晕或胸口不舒服，马上停下。'),
      h('button', { className: 'main', onclick: () => dialog.close() }, '知道了'),
      h('p', { className: 'quiet' }, '动作要领参考了公共领域数据集 ', h('a', { href: 'https://github.com/yuhonas/free-exercise-db', target: '_blank', rel: 'noopener' }, 'free-exercise-db'), `（${refs[e.id].join('；')}），文字由我们改写，没有请教练审核。`),
    )
  } catch (error) {
    console.error(error)
    dialog.replaceChildren(h('h2', {}, e.name), h('p', {}, '步骤加载失败，请检查网络再试一次。'), h('button', { className: 'plain', onclick: () => dialog.close() }, '关闭'))
  }
}
