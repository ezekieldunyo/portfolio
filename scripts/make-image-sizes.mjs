// Makes smaller copies of every screenshot and photo, so phones download small files
// and big screens get sharp ones. Runs automatically before `npm run dev` and `npm run build`.
//
// Input:  the originals in public/projects/ and public/img/ (never changed).
// Output: public/sizes/<same path>-<width>.webp, plus src/data/image-manifest.json,
//         which lists each image's real width, height and smaller versions.
//         The <ResponsiveImage> component reads that list to build `srcset`.
import { readdir, mkdir, stat, writeFile } from 'node:fs/promises'
import path from 'node:path'
import sharp from 'sharp' // image-processing library: reads, resizes and saves images

const ROOT = path.resolve(import.meta.dirname, '..')
const PUBLIC = path.join(ROOT, 'public')
const SOURCES = ['projects', 'img']        // folders inside public/ to process
const WIDTHS = [480, 960, 1440]            // smaller widths to make (the original is the largest)
const OUT = path.join(PUBLIC, 'sizes')
const MANIFEST = path.join(ROOT, 'src', 'data', 'image-manifest.json')

// Lists every image file in a folder and its subfolders.
async function findImages(dir) {
  const entries = await readdir(dir, { withFileTypes: true })
  const files = []
  for (const entry of entries) {
    const full = path.join(dir, entry.name)
    if (entry.isDirectory()) files.push(...(await findImages(full)))
    else if (/\.(webp|jpe?g|png)$/i.test(entry.name)) files.push(full)
  }
  return files
}

// True if `output` exists and is newer than `input`, so we can skip remaking it.
async function isUpToDate(input, output) {
  try {
    return (await stat(output)).mtimeMs >= (await stat(input)).mtimeMs
  } catch {
    return false
  }
}

const manifest = {}
let made = 0

for (const folder of SOURCES) {
  for (const file of await findImages(path.join(PUBLIC, folder))) {
    const relative = path.relative(PUBLIC, file).split(path.sep).join('/') // e.g. projects/ai-tutor/01-landing.webp
    const { width, height } = await sharp(file).metadata()
    const versions = []

    for (const w of WIDTHS.filter((w) => w < width)) {
      const outRelative = `sizes/${relative.replace(/\.\w+$/, '')}-${w}.webp`
      const outFile = path.join(PUBLIC, outRelative)
      if (!(await isUpToDate(file, outFile))) {
        await mkdir(path.dirname(outFile), { recursive: true })
        await sharp(file).resize({ width: w }).webp({ quality: 80 }).toFile(outFile)
        made++
      }
      versions.push({ width: w, src: `/${outRelative}` })
    }
    versions.push({ width, src: `/${relative}` }) // the original, for the sharpest screens

    manifest[`/${relative}`] = { width, height, versions }
  }
}

await mkdir(path.dirname(MANIFEST), { recursive: true })
await writeFile(MANIFEST, JSON.stringify(manifest, null, 2) + '\n')
console.log(`Images: ${Object.keys(manifest).length} found, ${made} new sizes made.`)
