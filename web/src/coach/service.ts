/** Any service with the interface of OpenAI that lets web pages call it. The key only lives on the phone. */
export interface Service {
  base: string
  model: string
  key: string
}
/** Alibaba Cloud Model Studio. The model reads pictures and text. */
export const QWEN = { base: 'https://dashscope.aliyuncs.com/compatible-mode/v1', model: 'qwen3-vl-plus' }

export function loadService(text: string): Service | null {
  try {
    const s = JSON.parse(text || 'null')
    return s && typeof s.key === 'string' && s.key && typeof s.base === 'string' && typeof s.model === 'string' ? s : null
  } catch {
    return null
  }
}

export async function complete(service: Service, content: unknown, signal?: AbortSignal): Promise<string> {
  const response = await fetch(`${service.base.replace(/\/+$/, '')}/chat/completions`, {
    method: 'POST',
    signal,
    headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${service.key}` },
    body: JSON.stringify({ model: service.model, temperature: 0, messages: [{ role: 'user', content }] }),
  })
  if (response.status === 401 || response.status === 403) throw new Error('密钥不对，或者没有开通这个模型。请到“AI 设置”检查。')
  if (response.status === 429) throw new Error('太频繁，或者账户额度用完了。等一会儿再试，或到服务商那里看看余额。')
  if (!response.ok) throw new Error(`服务商返回了错误（${response.status}）。请检查模型名称，或稍后再试。`)
  const answer = (await response.json()) as { choices?: { message?: { content?: unknown } }[] }
  const text = answer.choices?.[0]?.message?.content
  if (typeof text !== 'string') throw new Error('没有看懂 AI 的回复，请再试一次。')
  return text
}

/** The JSON object inside an answer. */
export function objectIn(text: string): Record<string, unknown> {
  const from = text.indexOf('{')
  const end = text.lastIndexOf('}')
  if (from < 0 || end < from) throw new Error('no json')
  const data: unknown = JSON.parse(text.slice(from, end + 1))
  if (typeof data !== 'object' || data === null || Array.isArray(data)) throw new Error('no object')
  return data as Record<string, unknown>
}
/** Short plain texts from an answer. They are only ever shown as text. */
export const lines = (value: unknown, most: number, length = 200) => (Array.isArray(value) ? value.filter((v): v is string => typeof v === 'string' && v.trim().length > 0).slice(0, most).map((v) => v.trim().slice(0, length)) : [])
