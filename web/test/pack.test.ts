import { deflateRawSync } from 'node:zlib'
import { describe, expect, it } from 'vitest'
import { markOf, readPacks, unzip, type Known } from '../src/plan/pack'

/** A small zip, squeezed or not. */
function zip(files: [string, Uint8Array][], squeeze = false) {
  const parts: Buffer[] = []
  const list: Buffer[] = []
  let at = 0
  for (const [path, data] of files) {
    const name = Buffer.from(path)
    const body = squeeze ? deflateRawSync(data) : Buffer.from(data)
    const local = Buffer.alloc(30)
    local.writeUInt32LE(0x04034b50, 0)
    local.writeUInt16LE(name.length, 26)
    const entry = Buffer.alloc(46)
    entry.writeUInt32LE(0x02014b50, 0)
    entry.writeUInt16LE(squeeze ? 8 : 0, 10)
    entry.writeUInt32LE(body.length, 20)
    entry.writeUInt32LE(data.length, 24)
    entry.writeUInt16LE(name.length, 28)
    entry.writeUInt32LE(at, 42)
    parts.push(local, name, body)
    list.push(entry, name)
    at += 30 + name.length + body.length
  }
  const middle = Buffer.concat(list)
  const end = Buffer.alloc(22)
  end.writeUInt32LE(0x06054b50, 0)
  end.writeUInt32LE(middle.length, 12)
  end.writeUInt32LE(at, 16)
  return new File([Buffer.concat([...parts, middle, end])], 'pack.zip')
}
const a = new Uint8Array(5000).fill(7)
const b = new Uint8Array([1, 2, 3])
const known = async (): Promise<Known[]> => [['m0.bin', a.length, await markOf(a.buffer)], ['f0.bin', b.length, await markOf(b.buffer)]]

describe('model packs', () => {
  for (const squeeze of [false, true])
    it(`takes in the models of a ${squeeze ? 'squeezed' : 'plain'} pack and nothing else`, async () => {
      const kept: Record<string, number> = {}
      const file = zip([['说明.txt', b], ['folder/m0.bin', a], ['f0.bin', b]], squeeze)
      expect((await unzip(file)).map((f) => f.name)).toEqual(['说明.txt', 'm0.bin', 'f0.bin'])
      const r = await readPacks([file], await known(), () => false, async (n, d) => void (kept[n] = d.byteLength), () => {})
      expect(r).toEqual({ added: 2, had: 0, broken: 0 })
      expect(kept).toEqual({ 'm0.bin': 5000, 'f0.bin': 3 })
    })
  it('leaves out what was changed, and skips what is there', async () => {
    const names: string[] = []
    const wrong = zip([['m0.bin', new Uint8Array(5000).fill(8)], ['f0.bin', b]])
    expect(await readPacks([wrong], await known(), (n) => n === 'f0.bin', async (n) => void names.push(n), () => {})).toEqual({ added: 0, had: 1, broken: 1 })
    expect(names).toEqual([])
  })
  it('finds nothing in other files, and takes models of an opened pack', async () => {
    const none = { added: 0, had: 0, broken: 0 }
    const go = async (f: File) => readPacks([f], await known(), () => false, async () => {}, () => {})
    expect(await go(new File(['hello'], 'photo.jpg'))).toEqual(none)
    expect(await go(new File([], 'empty.zip'))).toEqual(none)
    expect(await go(new File([b], 'f0.bin'))).toEqual({ ...none, added: 1 })
  })
})
