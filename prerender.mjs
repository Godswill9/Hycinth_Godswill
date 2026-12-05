// Static site generation: render the app once at build time into dist/index.html.
import fs from 'node:fs'
import { render } from './dist-ssr/entry-server.js'

const file = 'dist/index.html'
let html = fs.readFileSync(file, 'utf8')
// preload the latin Geist file so text doesn't reflow when the font swaps in
const font = fs.readdirSync('dist/assets').find((f) => /^geist-latin-wght.*\.woff2$/.test(f))
if (font) html = html.replace('</title>', `</title>
    <link rel="preload" href="/assets/${font}" as="font" type="font/woff2" crossorigin />`)
const marker = '<div id="root"></div>'
if (!html.includes(marker)) throw new Error('prerender: root marker not found in dist/index.html')
fs.writeFileSync(file, html.replace(marker, `<div id="root">${render()}</div>`))
fs.rmSync('dist-ssr', { recursive: true, force: true })
console.log('prerendered dist/index.html')
