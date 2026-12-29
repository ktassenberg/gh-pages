import sharp from "sharp"

const source = process.argv[2]
if (!source) throw new Error("Pass the path of the source portrait to pnpm portrait")

const portrait = "src/pages/home/karl.webp"
await sharp(source).rotate().resize(800, 800).webp({ quality: 90 }).toFile(portrait)

const mask = Buffer.from(`<svg width="340" height="340">
  <circle cx="170" cy="170" r="170" fill="white"/>
</svg>`)
const avatar = await sharp(portrait)
  .resize(340)
  .composite([{ input: mask, blend: "dest-in" }])
  .png()
  .toBuffer()

const overlay = Buffer.from(`<svg width="1200" height="630" xmlns="http://www.w3.org/2000/svg">
  <linearGradient id="bg"><stop stop-color="#102742"/><stop offset="1" stop-color="#102742" stop-opacity=".28"/></linearGradient>
  <rect width="1200" height="630" fill="url(#bg)"/>
  <text x="74" y="290" font-family="Georgia, serif" font-size="72" font-weight="bold" fill="white">Karl Tassenberg</text>
  <text x="78" y="360" font-family="Arial, sans-serif" font-size="36" fill="#a5f2ed">Engineering &amp; Materials Science</text>
  <circle cx="945" cy="315" r="176" fill="#f8fbfb"/>
</svg>`)

await sharp("src/assets/alchemite.webp")
  .resize(1200, 630)
  .composite([{ input: overlay }, { input: avatar, left: 775, top: 145 }])
  .jpeg({ quality: 90 })
  .toFile("public/preview.jpg")
