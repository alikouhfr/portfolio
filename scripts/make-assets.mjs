import sharp from 'sharp'
import { mkdir } from 'node:fs/promises'
import path from 'node:path'

const root = process.cwd()
const source = path.join(root, 'public/images/portrait.png')
const outDir = path.join(root, 'public/images/portrait')
const iconDir = path.join(root, 'public/icons')

await mkdir(outDir, { recursive: true })
await mkdir(iconDir, { recursive: true })

const { width, height } = await sharp(source).metadata()
const cropHeight = Math.min(height, Math.round((width * 5) / 4))
const cropped = await sharp(source)
  .extract({ left: 0, top: height - cropHeight, width, height: cropHeight })
  .toBuffer()

for (const width of [560, 880]) {
  const height = Math.round((width * 5) / 4)
  const base = sharp(cropped).resize(width, height, { fit: 'cover' })
  await base.clone().avif({ quality: 52 }).toFile(path.join(outDir, `portrait-${width}.avif`))
  await base.clone().webp({ quality: 78 }).toFile(path.join(outDir, `portrait-${width}.webp`))
  await base.clone().jpeg({ quality: 82, mozjpeg: true }).toFile(path.join(outDir, `portrait-${width}.jpg`))
}

const iconSvg = (size, scale, bg) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">
  <rect width="64" height="64" fill="${bg}"/>
  <g fill="#f0ae45" transform="translate(32 32) scale(${scale}) translate(-32 -32)">
    <rect x="19" y="19" width="26" height="26"/>
    <path d="M32 13.6 50.4 32 32 50.4 13.6 32Z"/>
  </g>
</svg>`

const icons = [
  { svg: iconSvg(64, 1, '#0f1b30'), size: 192, out: path.join(iconDir, 'icon-192.png') },
  { svg: iconSvg(64, 1, '#0f1b30'), size: 512, out: path.join(iconDir, 'icon-512.png') },
  { svg: iconSvg(64, 0.74, '#0f1b30'), size: 512, out: path.join(iconDir, 'icon-maskable-512.png') },
  { svg: iconSvg(64, 1, '#0f1b30'), size: 180, out: path.join(root, 'src/app/apple-icon.png') },
]

for (const icon of icons) {
  await sharp(Buffer.from(icon.svg)).resize(icon.size, icon.size).png().toFile(icon.out)
}

console.log('assets written', { cropHeight, icons: icons.length })
