/** Reads the files described in docs/FORMAT.md. */

export type Sex = 'male' | 'female'
export type Vec3 = [number, number, number]

export interface Framing {
  center: Vec3
  from: Vec3
  height: number
  width: number
  radius?: number
}

export interface Header {
  layout: Record<string, [offset: number, bytes: number]>
  counts: number[]
  colors: number[]
}

export interface ClipHeader extends Header {
  rig: string
  rigHash: string
  fps: number
  steps: number[][]
  paths: Record<string, string>
  offsets?: string[]
  timings?: Record<string, string>
  overheadSwitch?: string
  prop?: string
  propJoints?: string[]
  stationary?: string
  /** Machines that stand still: name, position, and turn as a quaternion. */
  pieces?: [string, number, number, number, number, number, number, number][]
  /** Machine parts that move as they are. Their places are in the section `<path>Rigid`. */
  rigid?: string[]
  parts?: number[][]
  /** Height of a water surface. */
  water?: number
  shadows?: [number, number, number, number][]
  bounds?: [Vec3, Vec3]
  camera: Framing
  guides?: Record<string, Framing>
}

export interface RigHeader extends Header {
  joints: string[]
}

type Numbers = Float32Array | Uint16Array | Uint8Array
type Maker<T extends Numbers> = {
  new (buffer: ArrayBuffer, offset: number, length: number): T
  BYTES_PER_ELEMENT: number
}

export class Asset<H extends Header = Header> {
  constructor(
    readonly header: H,
    private readonly bytes: ArrayBuffer,
    private readonly start = 0,
  ) {}

  has(key: string) {
    return key in this.header.layout
  }

  array<T extends Numbers>(key: string, Type: Maker<T>): T {
    const span = this.header.layout[key]
    if (!span) throw new Error(`Missing section "${key}"`)
    const [offset, size] = span
    const from = this.start + offset
    if (offset < 0 || from + size > this.bytes.byteLength || size % Type.BYTES_PER_ELEMENT) {
      throw new Error(`Damaged section "${key}"`)
    }
    return new Type(this.bytes, from, size / Type.BYTES_PER_ELEMENT)
  }

  floats(key: string) {
    return this.array(key, Float32Array)
  }
}

/** A clip is one file: "TTF1", the payload offset, a JSON header, the payload. */
export function readClip(bytes: ArrayBuffer): Asset<ClipHeader> {
  const view = new DataView(bytes)
  if (bytes.byteLength < 16 || view.getUint32(0) !== 0x54544631) throw new Error('Not a TTF1 clip')
  const start = view.getUint32(4, true)
  if (start < 16 || start % 16 || start >= bytes.byteLength) throw new Error('Damaged TTF1 clip')
  const header = JSON.parse(new TextDecoder().decode(new Uint8Array(bytes, 8, start - 8))) as ClipHeader
  return new Asset(header, bytes, start)
}

/** Downloads for later wait while the exercise on the screen loads. */
export const traffic = { urgent: 0 }

type Pack = { index: Record<string, [offset: number, bytes: number]>; bytes: ArrayBuffer }

async function get(url: string, signal?: AbortSignal) {
  const response = await fetch(url, { signal })
  if (!response.ok) throw new Error(`${response.status} for ${url}`)
  return response
}

/** A pack is gzip: the size of the index, the index as JSON, then the files. */
async function readPack(url: string): Promise<Pack> {
  traffic.urgent++
  try {
    return await unpack(url)
  } finally {
    traffic.urgent--
  }
}

async function unpack(url: string): Promise<Pack> {
  const response = await get(url)
  const stream = response.body!.pipeThrough(new DecompressionStream('gzip'))
  const all = await new Response(stream).arrayBuffer()
  const size = new DataView(all).getUint32(0, true)
  const index = JSON.parse(new TextDecoder().decode(new Uint8Array(all, 4, size)))
  return { index, bytes: all.slice(4 + size) }
}

/** Reads small packs of a few exercises each, so that a phone downloads about 1 MB at a time. */
export class Library {
  private readonly shared = new Map<string, Promise<Asset>>()
  private readonly packs = new Map<string, Promise<Pack>>()
  private ready: Pack[] = []
  /** Place of each exercise in the catalog. */
  order = new Map<string, number>()
  perPack = 6

  constructor(readonly base: string) {}

  async clip(id: string, sex: Sex, signal?: AbortSignal) {
    const pack = await this.pack(`${sex[0]}${Math.floor(this.order.get(id)! / this.perPack)}`)
    signal?.throwIfAborted()
    return readClip(cut(pack, `clips/${id}-${sex}.bin`)!)
  }

  rig(name: string) {
    return this.pair('rigs', name, name) as Promise<Asset<RigHeader>>
  }

  equipment(name: string) {
    return this.pair('equipment', name, `e-${name}`)
  }

  async skin(sex: Sex) {
    return URL.createObjectURL(await (await get(`${this.base}/${sex}-1024.jpg`)).blob())
  }

  private pack(name: string) {
    let pack = this.packs.get(name)
    if (pack) this.packs.delete(name)
    else {
      pack = readPack(`${this.base}/${name}.bin`)
      pack.then(
        (p) => (this.ready = [p, ...this.ready].slice(0, 14)),
        () => this.packs.delete(name),
      )
    }
    this.packs.set(name, pack)
    // Keep the last few only: a phone has little memory.
    if (this.packs.size > 14) this.packs.delete(this.packs.keys().next().value!)
    return pack
  }

  private pair(folder: string, name: string, own: string) {
    const path = `${folder}/${name}`
    let asset = this.shared.get(path)
    if (!asset) {
      asset = this.find(path, own)
      asset.catch(() => this.shared.delete(path))
      this.shared.set(path, asset)
    }
    return asset
  }

  private async find(path: string, own: string) {
    const pack = this.ready.find((p) => `${path}.bin` in p.index) ?? (await this.pack(own))
    const header = JSON.parse(new TextDecoder().decode(cut(pack, `${path}.json`)!)) as Header
    return new Asset(header, cut(pack, `${path}.bin`)!)
  }
}

function cut({ index, bytes }: Pack, name: string) {
  const at = index[name]
  if (!at) throw new Error(`Missing ${name}`)
  return bytes.slice(at[0], at[0] + at[1])
}
