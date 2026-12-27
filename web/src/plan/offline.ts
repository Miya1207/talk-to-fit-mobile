import type { Sex } from '../player'

/** The service worker reads the same cache. */
const CACHE = 'fit3d-data-v1'
type Files = Record<'male' | 'female' | 'common', [name: string, bytes: number][]>
let files: Promise<Files> | undefined

const list = async (sex: Sex) => {
  files ??= fetch('./d/files.json').then((r) => (r.ok ? r.json() : Promise.reject(new Error(String(r.status)))))
  const all = await files
  return [...all.common, ...all[sex]]
}
const address = (name: string) => new URL(`./d/${name}`, location.href).href

async function missing(sex: Sex) {
  const have = new Set((await (await caches.open(CACHE)).keys()).map((r) => r.url))
  return (await list(sex)).filter(([name]) => !have.has(address(name)))
}

export async function offlineState() {
  if (!('caches' in window) || !('serviceWorker' in navigator)) return null
  const state = async (sex: Sex) => {
    const open = await missing(sex)
    return { missing: open.length, size: Math.ceil(open.reduce((sum, [, bytes]) => sum + bytes, 0) / 1e6) }
  }
  return { male: await state('male'), female: await state('female') }
}

export async function downloadAll(sex: Sex, progress: (part: number) => void) {
  const cache = await caches.open(CACHE)
  const open = await missing(sex)
  const total = open.reduce((sum, [, bytes]) => sum + bytes, 0)
  let done = 0
  void navigator.storage?.persist?.()
  const worker = async () => {
    for (let next = open.shift(); next; next = open.shift()) {
      const [name, bytes] = next
      const response = await fetch(address(name))
      if (!response.ok) throw new Error(`${response.status} for ${name}`)
      await cache.put(address(name), response)
      done += bytes
      progress(done / total)
    }
  }
  await Promise.all([worker(), worker(), worker(), worker()])
}
