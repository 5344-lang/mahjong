// 계산 결과에서 헷갈리는 문제만 고른다. 통과하면 한 줄로 줄여서 돌려준다
const E = require('./engine')
/** 혼자 떨어진 패: 글자패는 1장뿐, 숫자패는 1장뿐이고 두 칸 안에 이어지는 패가 없음 */
const lone = p => { const c = E.count(p.h); return c.some((n, i) => n === 1 && (i > 26 || ![-2, -1, 1, 2].some(d => i + d >= 0 && Math.floor((i + d) / 9) === Math.floor(i / 9) && c[i + d]))) }
module.exports = p => {
  if (lone(p)) return null // 외톨이를 버리면 끝이라 고민할 게 없음
  const a = E.ruleScore(E.analyze(p)), m = Object.fromEntries(p.d.map(x => [x[0], x])), best = Math.max(...p.d.map(x => x[1]))
  if (!(best > 0) || a.opts.some(o => !m[o.t])) return null
  const R = o => m[o.t][1] / best, top = a.opts.slice().sort((x, y) => y.score - x.score)[0]
  if (R(top) < .985) return null // 규칙과 계산이 다름: 왜 1등인지 말로 설명하기 어려움
  if (a.opts.some(o => o.back && R(o) > .8)) return null // 돌아가는 게 이득일 수 있음
  // 1~5위가 비슷해야 한다. 빨간 5와 그냥 5는 한 가지로 센다
  const best5 = key => { const k = {}; for (const o of a.opts) if (!o.back) k[key(o)] = Math.max(k[key(o)] || 0, R(o)); return Object.values(k).sort((x, y) => y - x) }
  const v = best5(o => o.i)
  if (v.length < 5 || v[1] < .94 || v[2] < .9 || v[4] < .85) return null
  if (v[2] >= .985) return null // 공동 1등이 셋 이상이면 찍기가 됨
  // 12만의 1만과 2만처럼 같은 묶음을 깨는 건 같은 생각이다. 그렇게 묶어서 세도 갈림길이 있어야 한다
  const w = best5(o => o.block && o.block.kind !== 'set' ? 'b' + a.groups.indexOf(o.block) : o.i)
  if (w.length < 4 || w[1] < .93 || w[2] < .87 || w[3] < .82) return null
  const h = p.h.map((t, i) => t[0] + (i === 13 || p.h[i + 1][1] !== t[1] ? t[1] : '')).join('')
  return [h, p.ind, `${p.b}${p.j}${p.t}`, a.opts.map(o => [Math.round(R(o) * 1000), m[o.t][4], Math.round(m[o.t][1] / Math.max(1, m[o.t][4]) * 10)].map(v => v.toString(36)).join('.')).join('_')].join('|')
}
