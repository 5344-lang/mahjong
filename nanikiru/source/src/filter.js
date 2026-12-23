// 계산 결과에서 문제로 쓸 만한 것만 고른다. 통과하면 한 줄로 줄여서 돌려준다
const E = require('./engine')
module.exports = p => {
  const a = E.ruleScore(E.analyze(p)), m = Object.fromEntries(p.d.map(x => [x[0], x])), best = Math.max(...p.d.map(x => x[1]))
  if (!(best > 0) || a.opts.some(o => !m[o.t])) return null
  const R = o => m[o.t][1] / best, front = a.opts.filter(o => !o.back), top = a.opts.slice().sort((x, y) => y.score - x.score)[0]
  if (R(top) < .985) return null // 규칙과 계산이 다름
  if (a.opts.some(o => o.back && R(o) > .8)) return null // 돌아가는 게 이득일 수 있음
  if (a.opts.filter(o => R(o) >= .985).length > 3) return null // 공동 1등이 너무 많음
  if (front.length < 4 || front.filter(o => R(o) > .75).length < 3) return null // 너무 쉬움
  const h = p.h.map((t, i) => t[0] + (i === 13 || p.h[i + 1][1] !== t[1] ? t[1] : '')).join('')
  return [h, p.ind, `${p.b}${p.j}${p.t}`, a.opts.map(o => [Math.round(R(o) * 1000), m[o.t][4], Math.round(m[o.t][1] / Math.max(1, m[o.t][4]) * 10)].map(v => v.toString(36)).join('.')).join('_')].join('|')
}
