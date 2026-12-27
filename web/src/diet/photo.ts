export interface Guess {
  name: string
  grams: number
  kcal: number
  protein: number
  carbs: number
  fat: number
}

export const PROMPT = `请估算这张照片里食物的营养。先认出每种食物，再用餐具、手或包装判断分量，估算可食部分的克数。中餐要算上炒菜用的油和酱汁。看不清的按常见做法估，不要编造看不到的食物。
只回复 JSON，不要别的文字，格式：
{"items":[{"name":"食物中文名","grams":150,"kcal":174,"protein":3.9,"carbs":38,"fat":0.5}]}
grams 是这份食物的总克数，其他是这份食物的总量（千卡、克）。照片里没有食物就回复 {"items":[]}。`

const number = (value: unknown, most: number) => {
  const n = typeof value === 'string' ? parseFloat(value) : value
  return typeof n === 'number' && Number.isFinite(n) && n >= 0 && n <= most ? Math.round(n * 10) / 10 : null
}

/** Reads the answer of any assistant. It is a stranger's text: only names and numbers in range get through. */
export function readAnswer(text: string): Guess[] {
  const from = text.indexOf('{')
  const end = text.lastIndexOf('}')
  if (from < 0 || end < from) throw new Error('no json')
  const data = JSON.parse(text.slice(from, end + 1)) as { items?: unknown }
  if (!Array.isArray(data.items)) throw new Error('no items')
  const out: Guess[] = []
  for (const raw of data.items.slice(0, 30) as Record<string, unknown>[]) {
    if (!raw || typeof raw.name !== 'string' || !raw.name.trim()) continue
    const grams = number(raw.grams, 5000)
    const kcal = number(raw.kcal, 10000)
    if (!grams || kcal === null || kcal > grams * 9.1) continue
    out.push({ name: raw.name.trim().slice(0, 40), grams, kcal, protein: number(raw.protein, grams) ?? 0, carbs: number(raw.carbs, grams) ?? 0, fat: number(raw.fat, grams) ?? 0 })
  }
  return out
}

/** The parts should add up to the calories. Alcohol is the usual exception. */
export const addsUp = (g: Guess) => Math.abs(4 * g.protein + 4 * g.carbs + 9 * g.fat - g.kcal) <= Math.max(40, g.kcal * 0.3)

/** A smaller JPEG without the place and time that phones store in photos. */
export async function shrink(file: File): Promise<Blob> {
  const url = URL.createObjectURL(file)
  try {
    const image = new Image()
    image.src = url
    await image.decode()
    const scale = Math.min(1, 1280 / Math.max(image.naturalWidth, image.naturalHeight))
    const canvas = document.createElement('canvas')
    canvas.width = Math.max(1, Math.round(image.naturalWidth * scale))
    canvas.height = Math.max(1, Math.round(image.naturalHeight * scale))
    canvas.getContext('2d')!.drawImage(image, 0, 0, canvas.width, canvas.height)
    return await new Promise((resolve, reject) => canvas.toBlob((b) => (b ? resolve(b) : reject(new Error('jpeg'))), 'image/jpeg', 0.82))
  } finally {
    URL.revokeObjectURL(url)
  }
}

export interface Service {
  base: string
  model: string
  key: string
}
/** Alibaba Cloud Model Studio, which lets web pages call it. */
export const QWEN = { base: 'https://dashscope.aliyuncs.com/compatible-mode/v1', model: 'qwen3-vl-plus' }

const dataUrl = (blob: Blob) =>
  new Promise<string>((resolve, reject) => {
    const reader = new FileReader()
    reader.onload = () => resolve(reader.result as string)
    reader.onerror = () => reject(reader.error)
    reader.readAsDataURL(blob)
  })

export async function recognise(photo: Blob, hint: string, service: Service, signal?: AbortSignal): Promise<Guess[]> {
  const text = hint ? `${PROMPT}\n补充说明：${hint}` : PROMPT
  const response = await fetch(`${service.base.replace(/\/+$/, '')}/chat/completions`, {
    method: 'POST',
    signal,
    headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${service.key}` },
    body: JSON.stringify({
      model: service.model,
      temperature: 0,
      messages: [{ role: 'user', content: [{ type: 'image_url', image_url: { url: await dataUrl(photo) } }, { type: 'text', text }] }],
    }),
  })
  if (response.status === 401 || response.status === 403) throw new Error('密钥不对，或者没有开通这个模型。请到“拍照设置”检查。')
  if (response.status === 429) throw new Error('太频繁，或者账户额度用完了。等一会儿再试，或到服务商那里看看余额。')
  if (!response.ok) throw new Error(`服务商返回了错误（${response.status}）。请检查模型名称，或稍后再试。`)
  const answer = (await response.json()) as { choices?: { message?: { content?: unknown } }[] }
  const content = answer.choices?.[0]?.message?.content
  if (typeof content !== 'string') throw new Error('没有看懂 AI 的回复，请再试一次。')
  try {
    return readAnswer(content)
  } catch {
    throw new Error('没有看懂 AI 的回复，请再试一次。')
  }
}
