import type { Sex } from '../player'
import { traffic } from '../player/asset'
import { readPacks, type Known } from './pack'

/** The service worker reads the same cache. */
const CACHE = 'fit3d-data-v1'
type Files = Record<'male' | 'female' | 'common', Known[]>
let files: Promise<Files> | undefined

const list = async (sex: Sex) => {
  files ??= fetch('./d/files.json').then((r) => (r.ok ? r.json() : Promise.reject(new Error(String(r.status)))))
  const all = await files
  return [...all.common, ...all[sex]]
}
const address = (name: string) => new URL(`./d/${name}`, location.href).href

/** `packs` limits the exercises to these packs; the bodies and the equipment always come along. */
async function missing(sex: Sex, packs?: Set<number>) {
  const have = new Set((await (await caches.open(CACHE)).keys()).map((r) => r.url))
  return (await list(sex)).filter(([name]) => {
    const pack = /^[mf](\d+)\.bin$/.exec(name)
    return !have.has(address(name)) && !(pack && packs && !packs.has(Number(pack[1])))
  })
}

/** Bytes of the exercises kept on this phone. */
async function kept() {
  const have = new Set((await (await caches.open(CACHE)).keys()).map((r) => r.url))
  const all = new Map([...(await list('male')), ...(await list('female'))].map(([name, bytes]) => [name, bytes]))
  return [...all].reduce((sum, [name, bytes]) => sum + (have.has(address(name)) ? bytes : 0), 0)
}

/** Plans and records live elsewhere and stay. */
export const removeAll = () => caches.delete(CACHE)

export async function offlineState(sexNow: Sex, packs: Set<number>) {
  if (!('caches' in window) || !('serviceWorker' in navigator)) return null
  const state = async (sex: Sex, only?: Set<number>) => {
    const open = await missing(sex, only)
    return { all: (await list(sex)).length, missing: open.length, size: Math.ceil(open.reduce((sum, [, bytes]) => sum + bytes, 0) / 1e6) }
  }
  return { kept: Math.ceil((await kept()) / 1e6), plan: packs.size ? await state(sexNow, packs) : null, male: await state('male'), female: await state('female') }
}

/** Takes models out of packs that came from elsewhere. */
export async function addPacks(chosen: File[], progress: (part: number) => void) {
  const cache = await caches.open(CACHE)
  const have = new Set((await cache.keys()).map((r) => r.url))
  const all = new Map([...(await list('male')), ...(await list('female'))].map((k) => [k[0], k]))
  void navigator.storage?.persist?.()
  return readPacks(
    chosen,
    [...all.values()],
    (name) => have.has(address(name)),
    (name, data) => cache.put(address(name), new Response(data, { headers: { 'content-type': 'application/octet-stream', 'content-length': String(data.byteLength) } })),
    progress,
  )
}

export async function downloadAll(sex: Sex, progress: (part: number) => void, packs?: Set<number>) {
  const cache = await caches.open(CACHE)
  const open = await missing(sex, packs)
  const total = open.reduce((sum, [, bytes]) => sum + bytes, 0)
  let done = 0
  void navigator.storage?.persist?.()
  const worker = async () => {
    for (let next = open.shift(); next; next = open.shift()) {
      const [name, bytes] = next
      while (traffic.urgent) await new Promise((r) => setTimeout(r, 200))
      const response = await fetch(address(name))
      if (!response.ok) throw new Error(`${response.status} for ${name}`)
      await cache.put(address(name), response)
      done += bytes
      progress(done / total)
    }
  }
  await Promise.all([worker(), worker(), worker(), worker()])
}
