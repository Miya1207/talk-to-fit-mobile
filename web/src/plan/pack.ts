/** Reads packs of 3D models that people got elsewhere, so that they need not load them from this site. */
export type Known = [name: string, bytes: number, mark: string]
export interface Found {
  name: string
  read(): Promise<ArrayBuffer>
}

const view = async (blob: Blob) => new DataView(await blob.arrayBuffer())

/** The files in a zip, found through its list at the end. Nothing is read into memory before it is needed. */
export async function unzip(file: Blob): Promise<Found[]> {
  const from = Math.max(0, file.size - 65557)
  const end = await view(file.slice(from))
  let at = end.byteLength - 22
  while (at >= 0 && end.getUint32(at, true) !== 0x06054b50) at--
  if (at < 0) return []
  const start = end.getUint32(at + 16, true)
  const list = await view(file.slice(start, start + end.getUint32(at + 12, true)))
  const found: Found[] = []
  for (let p = 0; p + 46 <= list.byteLength && list.getUint32(p, true) === 0x02014b50; ) {
    const [method, packed, name, extra, note, head] = [list.getUint16(p + 10, true), list.getUint32(p + 20, true), list.getUint16(p + 28, true), list.getUint16(p + 30, true), list.getUint16(p + 32, true), list.getUint32(p + 42, true)]
    if (p + 46 + name > list.byteLength) break
    const path = new TextDecoder().decode(new Uint8Array(list.buffer, p + 46, name))
    found.push({
      name: path.split('/').pop()!,
      read: async () => {
        const local = await view(file.slice(head, head + 30))
        const data = head + 30 + local.getUint16(26, true) + local.getUint16(28, true)
        const body = file.slice(data, data + packed)
        // Some apps pack the files again and squeeze them.
        return method === 8 ? new Response(body.stream().pipeThrough(new DecompressionStream('deflate-raw'))).arrayBuffer() : body.arrayBuffer()
      },
    })
    p += 46 + name + extra + note
  }
  return found
}

export const markOf = async (data: ArrayBuffer) => [...new Uint8Array(await crypto.subtle.digest('SHA-256', data))].slice(0, 8).map((b) => b.toString(16).padStart(2, '0')).join('')

export interface Result {
  added: number
  /** Models that were in the packs already on this phone. */
  had: number
  /** Models that are not the same as on this site. */
  broken: number
}

/** Hands every model that is just like the one of this site to `keep`. Also takes the models of an opened pack. */
export async function readPacks(files: File[], known: Known[], have: (name: string) => boolean, keep: (name: string, data: ArrayBuffer) => Promise<void>, progress: (part: number) => void): Promise<Result> {
  const list = new Map(known.map((k) => [k[0], k]))
  const found = new Map<string, Found>()
  for (const file of files) {
    const inside = list.has(file.name) ? [{ name: file.name, read: () => file.arrayBuffer() }] : await unzip(file)
    for (const f of inside) if (list.has(f.name)) found.set(f.name, f)
  }
  const result: Result = { added: 0, had: 0, broken: 0 }
  let done = 0
  for (const { name, read } of found.values()) {
    if (have(name)) result.had++
    else {
      const [, bytes, mark] = list.get(name)!
      const data = await read().catch(() => null)
      if (data?.byteLength === bytes && (await markOf(data)) === mark) {
        await keep(name, data)
        result.added++
      } else result.broken++
    }
    progress(++done / found.size)
  }
  return result
}
