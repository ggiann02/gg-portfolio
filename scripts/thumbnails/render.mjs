/*
 * PROJECT THUMBNAIL GENERATOR
 * Renders each <section id="…"> in thumbnails.html to public/images/thumbnails/<id>.webp (1600×1000).
 * Edit thumbnails.html to change a design or add a project (copy a <section>, give it the project's id).
 *
 * One-time setup:   npm install --save-dev playwright sharp && npx playwright install chromium
 * Render all:       node scripts/thumbnails/render.mjs
 * Render some:      node scripts/thumbnails/render.mjs lapse bfriend
 * Then point `image:` in app/projects/<id>/meta.ts at /images/thumbnails/<id>.webp
 */
import { chromium } from "playwright"
import sharp from "sharp"
import path from "node:path"
import fs from "node:fs"
import { fileURLToPath } from "node:url"

const here = path.dirname(fileURLToPath(import.meta.url))
const root = path.resolve(here, "../..")
const html = path.join(here, "thumbnails.html")
const outDir = path.join(root, "public/images/thumbnails")
fs.mkdirSync(outDir, { recursive: true })

const all = [...fs.readFileSync(html, "utf8").matchAll(/<section id="([^"]+)"/g)].map((m) => m[1])
const ids = process.argv.slice(2).length ? process.argv.slice(2) : all

const browser = await chromium.launch()
const page = await browser.newPage({ viewport: { width: 1600, height: 1000 } })
// Serve thumbnails.html and everything in /public from a fake local address
await page.route("http://thumbs.local/**", (route) => {
  const rel = decodeURIComponent(new URL(route.request().url()).pathname).slice(1)
  route.fulfill({ path: rel === "thumbnails.html" ? html : path.join(root, "public", rel) })
})
for (const id of ids) {
  await page.goto(`http://thumbs.local/thumbnails.html?id=${id}`)
  await page.evaluate(() => document.fonts.ready)
  await page.waitForFunction(() => [...document.querySelectorAll("section.show img")].every((i) => i.complete && i.naturalWidth > 0))
  await sharp(await page.screenshot()).webp({ quality: 86 }).toFile(path.join(outDir, `${id}.webp`))
  console.log("✓", id, "→ public/images/thumbnails/" + id + ".webp")
}
await browser.close()
