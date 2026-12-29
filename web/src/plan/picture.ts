/** Reads the text of pictures on the phone itself, with Tesseract (Apache-2.0). No picture leaves the phone. */

const at = (file: string) => new URL(`./ocr/7/${file}`, location.href.split('#')[0]).href

/** Big enough to read, small enough for a phone, and dark letters on a light ground. */
async function prepare(file: File) {
  const image = await createImageBitmap(file)
  const wide = Math.min(1400, Math.max(1000, image.width))
  const scale = Math.min(wide / image.width, Math.sqrt(9e6 / (image.width * image.height)))
  const canvas = document.createElement('canvas')
  canvas.width = Math.round(image.width * scale)
  canvas.height = Math.round(image.height * scale)
  const pen = canvas.getContext('2d', { willReadFrequently: true })!
  pen.drawImage(image, 0, 0, canvas.width, canvas.height)
  image.close()
  const all = pen.getImageData(0, 0, canvas.width, canvas.height)
  const { data } = all
  let sum = 0
  for (let i = 0; i < data.length; i += 4) {
    const grey = data[i] * 0.3 + data[i + 1] * 0.59 + data[i + 2] * 0.11
    data[i] = data[i + 1] = data[i + 2] = grey
    sum += grey
  }
  if (sum / (data.length / 4) < 110) for (let i = 0; i < data.length; i += 4) data[i] = data[i + 1] = data[i + 2] = 255 - data[i]
  pen.putImageData(all, 0, 0)
  return canvas
}

export async function readPictures(files: File[], progress: (part: number) => void) {
  const { createWorker } = await import('tesseract.js')
  let done = 0
  const worker = await createWorker('chi_sim', 1, {
    workerPath: at('worker.min.js'),
    corePath: at('tesseract-core-simd-lstm.wasm.js'),
    langPath: at('').replace(/\/$/, ''),
    workerBlobURL: false,
    // The service worker keeps the files.
    cacheMethod: 'none',
    logger: (m) => m.status === 'recognizing text' && progress((done + m.progress) / files.length),
  })
  try {
    const texts: string[] = []
    for (const file of files) {
      texts.push((await worker.recognize(await prepare(file))).data.text)
      progress(++done / files.length)
    }
    return texts
  } finally {
    await worker.terminate()
  }
}
