// 번호 → 문제. 같은 번호는 어느 기기에서나 같은 문제다
const pass = require('./filter')
module.exports = async bytes => {
  const noop = () => 0, { instance } = await WebAssembly.instantiate(bytes, { wasi_snapshot_preview1: new Proxy({}, { get: () => noop }) })
  const x = instance.exports
  if (x._initialize) x._initialize()
  return no => {
    for (let k = 0; k < 4000; k++) {
      const at = x.make((no * 4001 + k) >>> 0), mem = new Uint8Array(x.memory.buffer)
      let end = at; while (mem[end]) end++
      if (end === at) continue
      const line = pass(JSON.parse(new TextDecoder().decode(mem.subarray(at, end))))
      if (line) return line
    }
    return null
  }
}
