import type { Program } from '../plan/db'
import { minutes } from '../plan/generate'
import { ask, h, note, remember, remembered, WEEK } from '../plan/ui'
import { allowed, prompt, readPlan, type Draft, type Entry, type Facts } from './plan'
import { complete, loadService, QWEN, type Service } from './service'

export const service = () => loadService(remembered('photo'))

export function aiSettings(after?: () => void) {
  const now = service()
  const s: Service = now ?? { ...QWEN, key: '' }
  const dialog = h('dialog', {})
  const input = (label: string, key: keyof Service, type = 'text') => {
    const box = h('input', { type, value: s[key], ariaLabel: label, autocomplete: 'off', spellcheck: false })
    box.oninput = () => (s[key] = box.value.trim())
    return h('label', { className: 'field wide' }, h('span', {}, label), box)
  }
  const wrong = h('p', { className: 'hint', hidden: true, role: 'alert' })
  const save = () => {
    if (!s.key || !s.model || !/^https:\/\/[^/]+\.[^/]+/.test(s.base)) {
      wrong.textContent = '三项都要填，地址要以 https:// 开头。'
      wrong.hidden = false
      return
    }
    remember('photo', JSON.stringify(s))
    dialog.close()
    note('已保存。拍照识别、AI 定制计划和 AI 分析都会用它。')
    after?.()
  }
  dialog.append(
    h('h2', {}, 'AI 设置'),
    h('p', {}, '填一次，拍照识别、定制计划和分析不适都能自动用。默认是阿里云百炼的通义千问；也可以换成别家兼容 OpenAI 格式、允许网页调用的服务，比如 Kimi 或硅基流动。拍照要选能看图的模型。'),
    h('p', {}, h('a', { href: 'https://help.aliyun.com/zh/model-studio/get-api-key', target: '_blank', rel: 'noopener' }, '怎么获取通义千问的密钥')),
    input('地址（Base URL）', 'base'),
    input('API 密钥', 'key', 'password'),
    input('模型', 'model'),
    wrong,
    h('p', { className: 'quiet' }, '费用由服务商向你收取，建议在那边设一个很低的额度。密钥只存在这台手机里，不进备份。照片和文字只发给你选的服务商。不要把密钥告诉别人。'),
    h('button', { className: 'main', id: 'key', onclick: save }, '保存'),
    now ? h('button', { className: 'plain', onclick: () => { remember('photo', ''); dialog.close(); note('密钥已从这台手机删除。') } }, '删除密钥') : '',
    h('button', { className: 'plain', onclick: () => dialog.close() }, '取消'),
  )
  ask(dialog)
}

/**
 * Sends a text to the service of the person. Without a key, the person carries the text to any assistant and pastes
 * the answer. `read` throws when the answer makes no sense.
 */
export function talk<T>(box: HTMLElement, text: string, read: (answer: string) => T, done: (value: T) => void, signal: AbortSignal) {
  const s = service()
  const status = h('p', { role: 'status' })
  if (s) {
    const again = h('button', { hidden: true }, '再试一次')
    const go = async () => {
      again.hidden = true
      status.className = ''
      status.textContent = 'AI 正在想，通常要半分钟左右，请不要离开…'
      try {
        const answer = await complete(s, text, signal)
        let value: T
        try {
          value = read(answer)
        } catch {
          throw new Error('AI 的回复不符合要求。再试一次，或者换一个更强的模型。')
        }
        done(value)
      } catch (error) {
        if (signal.aborted) return
        status.className = 'hint'
        status.textContent = error instanceof TypeError ? '连不上 AI 服务。请检查网络，或到“AI 设置”检查地址。' : (error as Error).message
        again.hidden = false
      }
    }
    again.onclick = () => void go()
    box.replaceChildren(status, again)
    void go()
    return
  }
  const paste = h('textarea', { rows: 5, placeholder: '把 AI 的回复粘贴到这里', ariaLabel: 'AI 的回复' })
  const copy = h('button', {}, '复制提问的话')
  copy.onclick = async () => {
    try {
      await navigator.clipboard.writeText(text)
      copy.textContent = '已复制 ✓'
    } catch {
      paste.value = text
      paste.select()
      status.textContent = '没能自动复制。请手动复制下面框里的话，发给 AI。'
    }
  }
  const take = () => {
    let value: T
    try {
      value = read(paste.value)
    } catch {
      status.className = 'hint'
      status.textContent = '没有读懂，或内容不符合要求。请把 AI 回复里从 { 到 } 的整段都复制过来。'
      return
    }
    done(value)
  }
  box.replaceChildren(
    h('ol', {}, h('li', {}, '点“复制提问的话”。'), h('li', {}, '打开你常用的 AI App，粘贴发送。'), h('li', {}, '复制它的回复，贴到下面。')),
    copy,
    paste,
    status,
    h('button', { className: 'main', id: 'take', onclick: take }, '读取结果'),
    h('button', { className: 'plain', onclick: () => aiSettings() }, '填 AI 密钥，以后自动完成'),
  )
}

/** Lets the assistant of the person write the plan. The rules check it, and the person decides. */
export function aiPlan(facts: Facts, byEnglish: Map<string, Entry>, check: (program: Program) => Node, accept: (program: Program) => void) {
  const dialog = h('dialog', { className: 'tall', id: 'coach' })
  const body = h('div', { className: 'steps' })
  const stop = new AbortController()
  const list = allowed(facts.wish, byEnglish)
  dialog.addEventListener('close', () => stop.abort())
  dialog.append(h('h2', {}, 'AI 定制计划'), body, h('button', { className: 'plain', onclick: () => dialog.close() }, '取消'))
  const whole = { body: facts.body, sessions: facts.sessions, notes: facts.notes, limits: facts.limits, taken: facts.taken, private: false }
  const first = () => {
    const say = h('textarea', { rows: 4, value: facts.note, placeholder: '比如：周末要打球；想多练肩；卧推一直上不去；不喜欢深蹲…', ariaLabel: '说说你的情况' })
    say.oninput = () => (facts.note = say.value)
    const share = h('input', { type: 'checkbox', checked: !facts.private })
    const preview = h('pre', {})
    const fill = () => (preview.textContent = prompt(facts, list))
    share.onchange = () => {
      // The rules still hold on the phone, whatever is sent.
      Object.assign(facts, share.checked ? whole : { body: null, sessions: [], notes: [], limits: [], taken: {}, private: true })
      fill()
    }
    const seen = h('details', { className: 'card' }, h('summary', {}, '看看会发出去什么'), preview)
    seen.ontoggle = fill
    body.replaceChildren(
      h('p', {}, '会按你上面选的目标、天数和器械来排。还有什么想告诉它的？'),
      say,
      h('label', { className: 'check' }, share, h('span', {}, '附上身体情况、不适、补剂和最近的训练，会更准')),
      seen,
      h('button', { className: 'main', id: 'ask', onclick: () => send() }, service() ? '生成' : '下一步'),
      h('p', { className: 'quiet' }, 'AI 出的计划会再过一遍这里的规则。研究里，教练给早期 AI 写的计划打分只是中等，所以请把它当参考。'),
    )
  }
  const send = () => talk(body, prompt(facts, list), (text) => readPlan(text, facts.wish, list, facts.pace), result, stop.signal)
  const result = (draft: Draft) => {
    const p = draft.program
    const answers = draft.ask.map((text) => ({ ask: text, answer: '' }))
    body.replaceChildren(
      ...p.days.map((d, i) =>
        h(
          'details',
          { className: 'card', open: i === 0 },
          h('summary', {}, h('b', {}, `${WEEK[p.weekdays![i]]}　${d.name}`), h('small', {}, ` 约 ${minutes(d.exercises, (e) => e.maxSets)} 分钟以内`)),
          ...d.exercises.map((e) => h('div', { className: 'row' }, h('span', {}, e.name), h('span', { className: 'quiet' }, `${e.startSets === e.maxSets ? e.startSets : `${e.startSets}→${e.maxSets}`} 组 × ${e.repMin}–${e.repMax}`))),
        ),
      ),
      ...(draft.why.length ? [h('h3', {}, 'AI 的理由'), h('ul', {}, ...draft.why.map((t) => h('li', {}, t)))] : []),
      ...draft.fixed.map((t) => h('p', { className: 'hint' }, `规则${t}。`)),
      check(p),
      h('button', { className: 'main', id: 'accept', onclick: () => (dialog.close(), accept(p)) }, '用这个计划'),
      ...(answers.length
        ? [
            h('h3', {}, 'AI 还想知道'),
            ...answers.map((a) => {
              const box = h('input', { type: 'text', ariaLabel: a.ask, maxLength: 300 })
              box.oninput = () => (a.answer = box.value)
              return h('label', { className: 'field wide' }, h('span', {}, a.ask), box)
            }),
            h('button', { id: 'reply', onclick: () => ((facts.answers = [...facts.answers, ...answers.filter((a) => a.answer.trim())]), send()) }, '回答后重新生成'),
          ]
        : []),
      h('button', { className: 'plain', onclick: first }, '改一下要求'),
    )
    dialog.scrollTop = 0
  }
  first()
  ask(dialog)
}
