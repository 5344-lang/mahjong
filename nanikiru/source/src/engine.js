// 뭘 버릴까: 패를 묶음으로 나누고, 규칙 7가지로 이유를 찾는다
const SUIT = 'mpsz'
const idx = t => SUIT.indexOf(t[1]) * 9 + (t[0] === '0' ? 5 : +t[0]) - 1
const str = i => (i % 9) + 1 + SUIT[Math.floor(i / 9)]
const red = t => t[0] === '0'
const HON = ['동', '남', '서', '북', '백', '발', '중'], KO = { m: '만', p: '통', s: '삭' }
const name = t => t[1] === 'z' ? HON[t[0] - 1] : (red(t) ? '적5' : t[0]) + KO[t[1]]
const josa = (w, a, b) => { const c = w.charCodeAt(w.length - 1) - 0xac00; return w + (c >= 0 && c < 11172 ? (c % 28 ? a : b) : b) }
const order = t => idx(t) * 2 - (red(t) ? 1 : 0) + (red(t) ? 2 : 0)
const sortTiles = a => a.slice().sort((x, y) => order(x) - order(y))
function doraOf(ind) {
  const i = idx(ind)
  if (i < 27) return str(Math.floor(i / 9) * 9 + (i % 9 + 1) % 9)
  return i < 31 ? str(27 + (i - 26) % 4) : str(31 + (i - 30) % 3)
}
const parse = s => [...s.matchAll(/([0-9]+)([mpsz])/g)].flatMap(m => [...m[1]].map(n => n + m[2]))
const count = a => { const c = Array(34).fill(0); for (const t of a) c[idx(t)]++; return c }
// 완성까지 몇 장 남았나(샨텐). 수패·자패마다 [몸통, 덜 된 몸통, 머리] 조합을 외워 두고 합친다
const cut = new Map()
function combos(a, honor) {
  const key = (honor ? 'z' : '') + a.join('')
  if (cut.has(key)) return cut.get(key)
  const c = a.slice(), set = new Set()
  const rec = (i, m, d, p) => {
    while (i < c.length && !c[i]) i++
    if (i >= c.length) { set.add(m * 100 + d * 10 + p); return }
    const go = (ids, m2, d2, p2) => { ids.forEach(k => c[k]--); rec(i, m2, d2, p2); ids.forEach(k => c[k]++) }
    if (c[i] > 2) go([i, i, i], m + 1, d, p)
    if (c[i] > 1) { if (!p) go([i, i], m, d, 1); go([i, i], m, d + 1, p) }
    if (!honor) {
      if (i < 7 && c[i + 1] && c[i + 2]) go([i, i + 1, i + 2], m + 1, d, p)
      if (i < 8 && c[i + 1]) go([i, i + 1], m, d + 1, p)
      if (i < 7 && c[i + 2]) go([i, i + 2], m, d + 1, p)
    }
    const k = c[i]; c[i] = 0; rec(i + 1, m, d, p); c[i] = k
  }
  rec(0, 0, 0, 0)
  const all = [...set].map(v => [Math.floor(v / 100), Math.floor(v / 10) % 10, v % 10])
  const out = all.filter(x => !all.some(y => y !== x && y[0] >= x[0] && y[1] >= x[1] && y[2] >= x[2]))
  if (cut.size > 30000) cut.clear()
  cut.set(key, out)
  return out
}
function sh(c) {
  let kinds = 0, pairs = 0
  for (const n of c) { if (n) kinds++; if (n > 1) pairs++ }
  let best = 6 - pairs + Math.max(0, 7 - kinds)
  const S = [combos(c.slice(0, 9)), combos(c.slice(9, 18)), combos(c.slice(18, 27)), combos(c.slice(27), true)]
  for (const a of S[0]) for (const b of S[1]) { if (a[2] + b[2] > 1) continue
    for (const x of S[2]) { if (a[2] + b[2] + x[2] > 1) continue
      for (const y of S[3]) {
        const p = a[2] + b[2] + x[2] + y[2]
        if (p > 1) continue
        const m = a[0] + b[0] + x[0] + y[0], d = Math.min(4 - m, a[1] + b[1] + x[1] + y[1]), v = 8 - 2 * m - d - p
        if (v < best) best = v
      } } }
  return best
}
const yao = i => i >= 27 || i % 9 === 0 || i % 9 === 8

/** 버린 뒤 완성에 가까워지는 패와 남은 장수 */
function accept(c, seen) {
  const s = sh(c), out = []
  for (let i = 0; i < 34; i++) {
    const left = 4 - seen[i]
    if (left <= 0) continue
    c[i]++
    if (sh(c) < s) out.push([str(i), left])
    c[i]--
  }
  return out
}

/* ---------- 묶음 나누기 ---------- */
const VAL = { set: 12, ryanmen: 6, pair: 5, kanchan: 3.6, penchan: 3, solo: 0 }
const memo = new Map()
function part(c, from, to) {
  const key = from + ':' + c.slice(from, to).join('')
  if (memo.has(key)) return memo.get(key)
  let i = from
  while (i < to && !c[i]) i++
  if (i === to) return { v: 0, b: [] }
  let best = null
  const n = i % 9, num = i < 27
  const go = (ids, kind) => {
    const need = {}
    for (const k of ids) need[k] = (need[k] || 0) + 1
    if (Object.entries(need).some(([k, v]) => c[k] < v)) return
    ids.forEach(k => c[k]--)
    const r = part(c, from, to), v = r.v + VAL[kind]
    ids.forEach(k => c[k]++)
    if (!best || v > best.v + 1e-9) best = { v, b: [{ kind, ids }, ...r.b] }
  }
  go([i, i, i], 'set')
  if (num && n < 7) go([i, i + 1, i + 2], 'set')
  go([i, i], 'pair')
  if (num && n < 8) go([i, i + 1], n === 0 || n === 7 ? 'penchan' : 'ryanmen')
  if (num && n < 7) go([i, i + 2], 'kanchan')
  go([i], 'solo')
  if (memo.size > 20000) memo.clear()
  memo.set(key, best)
  return best
}
function blocks(c) {
  const p = [[0, 9], [9, 18], [18, 27], ...[0, 1, 2, 3, 4, 5, 6].map(k => [27 + k, 28 + k])].map(([a, b]) => part(c, a, b))
  return { v: p.reduce((a, x) => a + x.v, 0), b: p.flatMap(x => x.b) }
}
const KIND = { ryanmen: '양면', pair: '머리', kanchan: '간짱', penchan: '변짱', set: '완성된 묶음' }
const idsName = ids => ids[0] >= 27 ? ids.map(i => HON[i - 27]).join('') : ids.map(i => i % 9 + 1).join('') + KO[SUIT[Math.floor(ids[0] / 9)]]

/** 한 문제를 풀어 본다. q: {h:[14장], ind, b:장풍1~4, j:자풍1~4, t:순} */
function analyze(q) {
  const c = count(q.h), seen = c.slice(), dora = doraOf(q.ind), di = idx(dora)
  seen[idx(q.ind)]++
  const base = sh(c), all = blocks(c), groups = all.b.filter(b => b.kind !== 'solo')
  const yh = i => i >= 31 || i === 26 + q.b || i === 26 + q.j
  const opts = [...new Set(sortTiles(q.h))].map(t => {
    const i = idx(t)
    c[i]--
    const s = sh(c), acc = accept(c, seen), rest = blocks(c)
    const near = i < 27 ? [i - 2, i - 1, i, i + 1, i + 2].filter(k => k >= 0 && Math.floor(k / 9) === Math.floor(i / 9) && c[k]).length : c[i]
    const setsLost = all.b.filter(b => b.kind === 'set').length - rest.b.filter(b => b.kind === 'set').length
    const loss = all.v - rest.v
    let yk = 0; for (let k = 0; k < 34; k++) if (yao(k)) yk += c[k]
    const o = {
      t, i, back: s > base, acc, n: acc.reduce((a, x) => a + x[1], 0), loss, setsLost, near, yaoLeft: yk,
      block: loss > 0.1 ? all.b.find(b => b.kind !== 'solo' && b.ids.includes(i)) : null,
      dora: i === di, red: red(t), yh: yh(i), guest: i >= 27 && !yh(i),
      useDora: i !== di && acc.some(a => a[0] === dora),
    }
    c[i]++
    return o
  })
  return { base, dora, groups, opts, yh }
}

/* ---------- 규칙 점수 ---------- */
const FEATS = (o, a, max) => [
  o.n / max, o.n / max > .999 ? 1 : 0, o.loss, o.setsLost > 0 ? 1 : 0, o.dora ? 1 : 0, o.red ? 1 : 0, o.useDora ? 1 : 0,
  o.yaoLeft === 0 ? 1 : 0, o.yaoLeft === 1 ? 1 : 0, o.guest ? 1 : 0, o.yh ? 1 : 0, o.yh && a.base === 1 ? 1 : 0,
  o.near === 0 && o.i < 27 ? 1 : 0, o.i < 27 && yao(o.i) ? 1 : 0, a.groups.length > 5 && o.block && o.block.kind !== 'set' ? 1 : 0,
  a.groups.length > 5 && o.block && o.block.kind === 'penchan' ? 1 : 0, a.base === 1 ? o.loss : 0,
]
const WEIGHT = require('./weights.json')
function ruleScore(a) {
  const max = Math.max(1, ...a.opts.filter(o => !o.back).map(o => o.n))
  for (const o of a.opts) o.score = o.back ? -9 : FEATS(o, a, max).reduce((z, x, k) => z + x * (WEIGHT[k] || 0), 0)
  return a
}
module.exports = { analyze, ruleScore, FEATS, idx, str, red, name, josa, sortTiles, doraOf, parse, blocks, count, idsName, KIND, HON, yao }
