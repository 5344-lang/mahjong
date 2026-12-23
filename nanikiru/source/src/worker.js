const maker = require('./maker')
const make = maker(Uint8Array.from(atob(WASM), c => c.charCodeAt(0)))
onmessage = async e => { let line = null; try { line = (await make)(e.data) } catch {} postMessage([e.data, line]) }
