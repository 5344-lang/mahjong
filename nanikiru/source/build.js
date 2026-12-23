const esbuild = require('esbuild'), fs = require('fs')
const pack = (entry, extra) => esbuild.buildSync({ entryPoints: [entry], bundle: true, minify: true, format: 'iife', write: false, charset: 'utf8', loader: { '.txt': 'text' }, ...extra }).outputFiles[0].text
fs.writeFileSync('src/worker.txt', pack('src/worker.js', { define: { WASM: JSON.stringify(fs.readFileSync('gen/live.wasm').toString('base64')) } }))
const js = pack('src/ui.js')
fs.writeFileSync('dist/index.html', fs.readFileSync('src/page.html', 'utf8').replace('/*__BUNDLE__*/', () => js.replace(/<\/script/g, '<\\/script')))
console.log((fs.statSync('dist/index.html').size / 1024).toFixed(0) + 'KB')
