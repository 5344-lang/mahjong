const E = require('./engine')
const { name, josa, str, idsName, KIND, HON } = E
const won = n => n.toLocaleString('ko-KR')
const GRADES = [
  { id: 'g6', name: '혼천', icon: '👑', min: .985, say: ['완벽해요. 이미 혼천이에요', '눈이 보통이 아니에요', '이 패를 고르다니, 혹시 고수?'] },
  { id: 'g5', name: '작성', icon: '🐉', min: .94, say: ['한 끗 차이였어요!', '거의 정답이에요. 아깝다!'] },
  { id: 'g4', name: '작호', icon: '🐯', min: .87, say: ['나쁘지 않은데 조금 아쉬워요', '괜찮은 선택인데 더 좋은 게 있었어요'] },
  { id: 'g3', name: '작걸', icon: '🦊', min: .78, say: ['무슨 생각인지는 알겠어요', '이유는 있는데 조금 손해예요'] },
  { id: 'g2', name: '작사', icon: '🙂', min: .66, say: ['음… 다시 한번 볼까요?', '손해지만 이해는 돼요'] },
  { id: 'g1', name: '초심', icon: '🐣', min: 0, say: ['괜찮아요, 다들 여기서 시작해요', '초심으로 돌아가 볼까요?'] },
  { id: 'g0', name: '노텐', icon: '💀', min: -1, say: ['이러다 강등당해요 😭', '손패가 울고 있어요', '노텐 벌점 3,000점 내세요 💸'] },
]
const gradeOf = o => o.back ? GRADES[6] : GRADES.find(g => o.r >= g.min)

/** 문제 한 줄을 풀어 순위까지 매긴다 */
function open(line) {
  const [hs, ind, bjt, ds] = line.split('|')
  const q = { h: E.sortTiles(E.parse(hs)), ind, b: +bjt[0], j: +bjt[1], t: +bjt.slice(2) }
  const a = E.ruleScore(E.analyze(q))
  ds.split('_').forEach((s, i) => { const [r, w, p] = s.split('.').map(x => parseInt(x, 36)); Object.assign(a.opts[i], { r: r / 1000, win: w / 10, avg: p * 100 }) })
  const top = a.opts.filter(o => o.r >= .985).sort((x, y) => y.score - x.score)
  // 규칙 7: 어차피 둘 다 버릴 묶음이면 안쪽(더 위험한 쪽)부터
  let best = top[0]
  a.inner = false
  if (a.groups.length > 5 && best.block && ['penchan', 'kanchan', 'ryanmen'].includes(best.block.kind)) {
    const pair = top.filter(o => o.block === best.block)
    if (pair.length === 2) { const mid = o => Math.abs(o.i % 9 - 4); if (mid(pair[0]) !== mid(pair[1])) { best = mid(pair[0]) < mid(pair[1]) ? pair[0] : pair[1]; a.inner = true } }
  }
  const rank = [best, ...top.filter(o => o !== best), ...a.opts.filter(o => o.r < .985).sort((x, y) => x.back - y.back || y.r - x.r)] // 노텐은 늘 맨 뒤
  rank.forEach((o, i) => { o.rank = o.r >= .985 ? 1 : i + 1; o.grade = gradeOf(o) })
  a.maxN = Math.max(...a.opts.filter(o => !o.back).map(o => o.n))
  return { q, a, best, rank, ties: top.length }
}

// 붙어 있는 패를 모아 "445삭"처럼 부른다
function cluster(q, i) {
  if (i >= 27) return ''
  const s = Math.floor(i / 9), ids = q.h.map(E.idx).filter(k => Math.floor(k / 9) === s).sort((x, y) => x - y)
  let lo = i, hi = i
  for (let go = true; go;) { go = false; for (const k of ids) { if (k < lo && lo - k <= 2) { lo = k; go = true } if (k > hi && k - hi <= 2) { hi = k; go = true } } }
  return idsName(ids.filter(k => k >= lo && k <= hi))
}
const WEAK = { penchan: '한쪽 끝만 기다려서 제일 약한 변짱', kanchan: '가운데 한 종류만 기다리는 간짱', ryanmen: '양쪽을 기다리는 양면', pair: '같은 패 2장' }
/** 이 패가 손패에서 어떤 자리인지 한 문장으로 */
function role(x, o) {
  const { q, a } = x, n = name(o.t), have = q.h.filter(t => E.idx(t) === o.i).length, blk = o.block
  if (o.setsLost > 0) { const s = a.groups.find(b => b.kind === 'set' && b.ids.includes(o.i)); return s ? `이미 완성된 ${josa(idsName(s.ids), '을', '를')} 깨게 돼요.` : '완성된 묶음을 깨게 돼요.' }
  if (o.i >= 27 && have === 1) return o.yh
    ? `${josa(n, '은', '는')} 3장을 모으면 역이 되는 패예요. 지금은 1장뿐이라 아직 멀어요.`
    : `${josa(n, '은', '는')} 지금 장풍도 자풍도 아니에요. 3장을 모아도 역이 안 되는 외톨이예요.`
  if (blk && blk.kind === 'set') return `${cluster(q, o.i) || n}에서 ${josa(n, '을', '를')} 빼도 완성된 묶음 수는 그대로예요. 대신 붙어 있던 다른 모양이 조금 약해져요.`
  if (blk && blk.kind === 'pair') {
    const heads = a.groups.filter(b => b.kind === 'pair').length
    return heads > 1 ? `머리로 쓸 수 있는 패가 ${heads}쌍 있어요. 그중 ${josa(n, '을', '를')} 푸는 선택이에요.` : `하나뿐인 머리 후보 ${josa(idsName(blk.ids), '을', '를')} 풀게 돼요.`
  }
  if (blk) return a.groups.length > 5
    ? `지금 묶음이 ${a.groups.length}개예요. 완성에는 5개면 충분해서 하나는 버려도 돼요. ${josa(idsName(blk.ids), '은', '는')} ${WEAK[blk.kind]}이에요.`
    : `${josa(idsName(blk.ids), '을', '를')} 풀게 돼요. ${WEAK[blk.kind]}이에요.`
  if (o.near === 0) return `${josa(n, '은', '는')} 가까이에 이어지는 패가 없는 외톨이예요.${E.yao(o.i) ? ' 1과 9는 한쪽으로만 이어져서 더 약해요.' : ''}`
  return `${cluster(q, o.i)}에서 ${josa(n, '은', '는')} 빼도 묶음 수가 줄지 않는 남는 패예요.`
}
const tanyaoAfter = o => o.yaoLeft === 0
/** 정답인 이유 */
function whyBest(x) {
  const { a, best: o } = x, out = [['이 패의 자리', role(x, o)]]
  if (a.inner) out.push(['안쪽부터', `어차피 ${josa(idsName(o.block.ids), '은', '는')} 둘 다 버릴 가능성이 높아요. 나중에 버리면 더 위험한 안쪽 패, ${name(o.t)}부터 버려요.`])
  const wide = a.opts.filter(z => !z.back && z.n > o.n).sort((p, r) => r.n - p.n || r.r - p.r)[0]
  if (!wide) out.push(['제일 넓어요', `버리고 나서 도움 되는 패가 ${o.acc.length}종 ${o.n}장이에요. ${a.opts.some(z => z !== o && z.n === o.n && !z.back) ? '제일 많은 쪽이에요.' : '다른 패를 버릴 때보다 많아요.'}`, o.acc])
  else {
    const cause = []
    if (o.win > wide.win + .4) cause.push(`나중에 모양이 더 좋아져서 끝까지 치면 완성할 확률이 더 높아요 (${o.win.toFixed(0)}%, ${josa(name(wide.t), '은', '는')} ${wide.win.toFixed(0)}%)`)
    if (o.avg > wide.avg * 1.02) cause.push(`완성했을 때 평균 점수가 더 높아요 (${won(o.avg)}점, ${josa(name(wide.t), '은', '는')} ${won(wide.avg)}점)`)
    out.push(['장수가 전부는 아니에요', `바로 도움 되는 패만 세면 ${name(wide.t)} 쪽이 ${wide.n}장으로 더 많아요. 그래도 ${josa(name(o.t), '이', '가')} 나아요. ${cause.length ? cause.join('. 또 ') + '.' : `완성 확률(${o.win.toFixed(0)}%, ${josa(name(wide.t), '은', '는')} ${wide.win.toFixed(0)}%)과 평균 점수(${won(o.avg)}점, ${josa(name(wide.t), '은', '는')} ${won(wide.avg)}점)를 같이 보면 조금 더 이득이에요.`}`, o.acc])
  }
  const rest = a.opts.filter(z => z !== o && !z.back)
  if (o.useDora) out.push(['도라를 쓸 수 있어요', `도라 ${josa(name(a.dora), '이', '가')} 들어오면 바로 쓸 수 있는 모양이에요.`])
  if (tanyaoAfter(o) && rest.some(z => !tanyaoAfter(z))) out.push(['탕야오가 보여요', '버리고 나면 1, 9, 글자패가 하나도 없어요. 2~8만으로 만드는 탕야오를 노릴 수 있어요.'])
  return out
}
/** 내가 고른 패가 정답보다 아쉬운 이유 */
function whyMine(x, o) {
  const { a, best } = x, b = name(best.t), out = [['이 패의 자리', role(x, o)]]
  if (o.back) out.push(['한 걸음 멀어져요', '버리면 완성까지 필요한 패가 한 장 더 늘어요.'])
  else if (o.n < best.n) out.push(['좁아져요', `도움 되는 패가 ${o.n}장이에요. ${josa(b, '을', '를')} 버리면 ${best.n}장이에요.`])
  else if (o.n > best.n) out.push(['빠르긴 해요', `바로 도움 되는 패는 ${o.n}장으로 정답(${best.n}장)보다 많아요.`])
  if (o.dora) out.push(['도라를 버렸어요', '도라는 1장에 1판이에요. 가능하면 쓰는 쪽이 좋아요.'])
  if (o.red) out.push(['빨간 5를 버렸어요', `적도라는 1장에 1판이에요.${x.q.h.filter(t => E.idx(t) === o.i).length > 1 ? ' 그냥 5가 있으니 그것부터 버려요.' : ''}`])
  if (tanyaoAfter(best) && !tanyaoAfter(o)) out.push(['탕야오가 멀어져요', '1, 9, 글자패가 손패에 남아요.'])
  if (o.win < best.win - 1) out.push(['완성 확률이 낮아져요', `끝까지 치면 약 ${o.win.toFixed(0)}%예요. 정답은 약 ${best.win.toFixed(0)}%예요.`])
  if (!o.back && o.avg < best.avg * .97) out.push(['점수가 싸져요', `완성했을 때 평균 ${won(o.avg)}점이에요. 정답은 ${won(best.avg)}점이에요.`])
  else if (o.avg > best.avg * 1.05) out.push(['비싸긴 해요', `완성하면 평균 ${won(o.avg)}점으로 정답(${won(best.avg)}점)보다 높아요.`])
  return out
}
function tagOf(x, o) {
  if (o.r >= .94) return null
  if (o.dora || o.red) return '🎁 도라 기부천사'
  if (!o.back && o.n === x.a.maxN) return '🏃 급한 성격'
  if (o.avg > x.best.avg * 1.08) return '💰 한탕주의'
  return null
}
/** 순위표에 붙는 한 줄 이유 */
function shortWhy(x, o) {
  const { q, a, best } = x, n = name(o.t), blk = o.block
  if (o.back) {
    const set = o.setsLost > 0 && a.groups.find(b => b.kind === 'set' && b.ids.includes(o.i))
    return set ? `완성된 ${josa(idsName(set.ids), '을', '를')} 깨서 완성에서 멀어져요.` : blk && blk.kind !== 'set' ? `꼭 필요한 ${KIND[blk.kind]} ${josa(idsName(blk.ids), '을', '를')} 깨서 완성에서 멀어져요.` : '필요한 모양이 깨져서 완성에서 멀어져요.'
  }
  const have = q.h.filter(t => E.idx(t) === o.i).length
  const spot = o.setsLost > 0 ? '완성된 묶음을 건드려요'
    : o.i >= 27 && have === 1 ? (o.yh ? '1장뿐인 역패예요' : '역이 안 되는 외톨이 글자패예요')
    : blk && blk.kind === 'pair' ? `머리 후보 ${josa(idsName(blk.ids), '을', '를')} 풀어요`
    : blk && blk.kind !== 'set' ? `${KIND[blk.kind]} ${josa(idsName(blk.ids), '을', '를')} 풀어요`
    : o.near === 0 ? '이어지는 패가 없는 외톨이예요' : `${cluster(q, o.i)}에서 남는 패예요`
  if (o.r >= .985) return `${spot}. ${o.n === a.maxN ? `버려도 도움 되는 패가 ${o.n}장으로 제일 많이 남아요.` : '빠르기와 점수를 같이 보면 제일 이득이에요.'}`
  const win = o.win / best.win, avg = o.avg / best.avg
  let loss
  if ((o.dora || o.red) && avg < .97) loss = `${o.red ? '적도라' : '도라'}를 버려서 점수가 싸져요 (평균 ${won(o.avg)}점, 정답 ${won(best.avg)}점).`
  else if (win <= avg) loss = o.n < best.n ? `도움 되는 패가 ${o.n}장으로 줄어요 (정답 ${best.n}장).` : `나중 모양이 나빠져서 완성 확률이 낮아요 (약 ${o.win.toFixed(0)}%, 정답 ${best.win.toFixed(0)}%).`
  else loss = `완성해도 점수가 싸요 (평균 ${won(o.avg)}점, 정답 ${won(best.avg)}점).`
  return `${spot}. ${o.n === a.maxN && o.n > best.n ? '제일 빠르지만 ' : ''}${loss}`
}
const RULES = [
  ['완성에서 멀어지는 패는 안 버려요', '완성된 묶음을 깨면 노텐이에요.'],
  ['묶음은 5개면 충분해요', '6개면 제일 약한 묶음을 버려요. 양면이 제일 강하고 간짱, 변짱 순이에요.'],
  ['외톨이 패부터 버려요', '역이 안 되는 바람패, 1과 9, 2와 8, 나머지 순서로요.'],
  ['도움 되는 패가 많이 남는 쪽을 골라요', '종류보다 남은 장수가 중요해요.'],
  ['비슷하면 역과 도라가 살아나는 쪽이에요', '핑후, 탕야오, 도라를 봐요.'],
  ['나쁜 모양이 남았으면 서두르지 않아요', '머리를 급하게 정하지 말고 더 좋아질 자리를 남겨요.'],
  ['둘 다 버릴 거면 안쪽부터 버려요', '뒤로 갈수록 안쪽 패가 더 위험해요.'],
]
module.exports = { shortWhy, open, whyBest, whyMine, tagOf, GRADES, RULES, won, cluster }
