const E = require('./engine'), W = require('./why')
const { name, josa, KIND } = E
const { won } = W
/* ---------- 패 그림: FluffyStuff/riichi-mahjong-tiles (CC0) ---------- */
const TILES = require('./tiles.json'), BANK = require('./bank.txt').split('\n')
const FAMILY = '"Pretendard Variable", Pretendard, "Apple SD Gothic Neo", "Malgun Gothic", sans-serif'
const shout = require('./shout.json').map(([u, r]) => new FontFace('Shout', `url(${u})`, { unicodeRange: r }))
shout.forEach(f => { document.fonts.add(f); f.load().catch(() => {}) })
document.head.append(Object.assign(document.createElement('style'), { textContent: Object.keys(TILES).map(k => `.k-${k}{background-image:url("${TILES[k]}"),url("${TILES.front}")}`).join('') }))

function h(tag, props, ...kids) {
  const el = document.createElement(tag)
  for (const [k, v] of Object.entries(props || {})) if (v !== false && v !== undefined && v !== null) el[k] = v
  el.append(...kids.flat(Infinity).filter(x => x !== null && x !== false && x !== undefined))
  return el
}
const tile = (t, cls = '') => h('span', { className: `t k-${t} ${cls}`, role: 'img', ariaLabel: name(t), title: name(t) })
const btn = (text, onclick, className) => h('button', { type: 'button', onclick, className: className || '' }, text)
const pick = a => a[Math.floor(Math.random() * a.length)]
const WIND = ['동(東)', '남(南)', '서(西)', '북(北)']

/* ---------- 번호 ----------
   B0001 ~ : 만들어둔 문제(bank). 오늘의 문제가 하루에 하나씩 순서대로 쓴다
   A0001 ~ A999999 : 그 자리에서 계산해 만드는 문제(auto). 같은 번호는 언제나 같은 문제다
   안에서는 A번호에 백만을 더한 수로 다룬다 */
const AUTO = 1e6, LIVE = AUTO + 1, LIVE_END = AUTO + 999999, DAY1 = Date.UTC(2026, 11, 24)
const today = () => Math.floor((Date.now() + 9 * 36e5 - DAY1) / 864e5) + 1 // 한국 날짜, 2026-12-24가 1번
const dayText = n => { const d = new Date(DAY1 + (n - 1) * 864e5); return `${d.getUTCMonth() + 1}월 ${d.getUTCDate()}일` }
const inBank = no => Number.isInteger(no) && no >= 1 && no <= BANK.length
const isLive = no => Number.isInteger(no) && no >= LIVE && no <= LIVE_END
const codeOf = no => no > AUTO ? 'A' + String(no - AUTO).padStart(4, '0') : 'B' + String(no).padStart(4, '0')
// "a123", "B0012", "12"를 모두 받는다. 한글 자판으로 친 ㅁ과 ㅠ는 a와 b로 본다
const tidy = v => { const u = v.normalize('NFKC').toUpperCase().replace(/[ㅁᄆ]/g, 'A').replace(/[ㅠᅲ]/g, 'B'), m = /[AB]/.exec(u); return (m ? m[0] : '') + u.replace(/[^0-9]/g, '').slice(0, 6) }
const noOf = v => { const n = +v.replace(/\D/g, ''); return v[0] === 'A' ? (n ? AUTO + n : 0) : n > AUTO ? 0 : n }
const isDaily = no => inBank(no) && no === today()
const drawOf = no => (no * 2654435761 >>> 0) % 14

/* ---------- 문제 만드는 일꾼 (화면이 멈추지 않게 뒤에서 계산한다) ---------- */
let worker = null
const waiting = new Map(), made = new Map()
function give(no, line) { const w = waiting.get(no); waiting.delete(no); if (line) made.set(no, line); w && w.forEach(f => f(line)) }
function dead() { worker = false; for (const no of [...waiting.keys()]) give(no, null) }
function make(no) {
  if (made.has(no)) return Promise.resolve(made.get(no))
  if (worker === null) {
    try { worker = new Worker(URL.createObjectURL(new Blob([require('./worker.txt')], { type: 'text/javascript' }))); worker.onmessage = e => give(e.data[0] + AUTO, e.data[1]); worker.onerror = dead } catch { worker = false }
  }
  if (!worker) return Promise.resolve(null)
  return new Promise(ok => { const w = waiting.get(no); if (w) return w.push(ok); waiting.set(no, [ok]); worker.postMessage(no - AUTO) })
}

/* ---------- 상태 ---------- */
const S = { no: 0, line: '', draw: 0, sel: null, done: false, say: '', x: null, seen: [], daily: 0, next: 0, msg: '', find: '' }
function load(no, line) { S.no = no; S.line = line; S.x = W.open(line); S.draw = drawOf(no); S.sel = S.at = null; S.done = false; S.msg = ''; S.find = ''; S.findOpen = false; if (isDaily(no)) S.daily = no }
const save = () => { try { localStorage.setItem('nani2', JSON.stringify({ no: S.no, line: S.line, seen: S.seen.slice(-3000), sel: S.done ? S.sel : null, say: S.say, daily: S.daily })) } catch {} }
const fresh = () => { let n; do n = LIVE + Math.floor(Math.random() * (LIVE_END - LIVE + 1)); while (S.seen.includes(n)); return n }
// 다음 문제를 미리 만들어 둔다
const prepare = () => { if (!S.next || S.seen.includes(S.next)) S.next = fresh(); return make(S.next) }
// 계산이 안 되는 기기에서는 오늘의 문제가 한참 뒤에야 쓸 뒷번호에서 꺼낸다
const spare = () => { let n, k = 0; do n = BANK.length - Math.floor(Math.random() * 1500); while (S.seen.includes(n) && ++k < 50); return n }
async function another() {
  const no = S.next || fresh(); S.next = no
  let line = made.get(no)
  if (!line) { S.msg = '문제를 만들고 있어요…'; render(); line = await Promise.race([make(no), new Promise(ok => setTimeout(ok, 6000))]) }
  const n = line ? no : spare()
  S.seen.push(n); S.next = 0
  load(n, line || BANK[n - 1]); go()
}
async function openNo(no) {
  if (inBank(no)) { load(no, BANK[no - 1]); return go() }
  if (!isLive(no)) { S.msg = `없는 번호예요. B0001~${codeOf(BANK.length)} 또는 A0001~A999999 중에서 적어 주세요.`; return render() }
  S.msg = `${codeOf(no)} 문제를 만들고 있어요…`; render()
  const line = await make(no)
  if (!line) { S.msg = `${codeOf(no)} 문제를 만들지 못했어요. 다른 번호로 해 주세요.`; return render() }
  S.seen.push(no); load(no, line); go()
}
function go() { try { history.replaceState(null, '', '#' + codeOf(S.no).toLowerCase()) } catch {} render(); scrollTo(0, 0) }
const hashNo = () => { const m = /^#([ab]\d{1,6})$/i.exec(location.hash); return m ? noOf(m[1].toUpperCase()) : 0 }
addEventListener('hashchange', () => { const n = hashNo(); if (n && n !== S.no) openNo(n) })
function start() {
  let o = null
  try { o = JSON.parse(localStorage.getItem('nani2')) } catch {}
  if (o) { S.seen = Array.isArray(o.seen) ? o.seen.filter(Number.isInteger) : []; S.daily = +o.daily || 0 }
  const want = hashNo(), keep = o && (inBank(o.no) || isLive(o.no)) && (!want || want === o.no) && (want || S.daily === today())
  try {
    if (keep) {
      load(o.no, inBank(o.no) ? BANK[o.no - 1] : String(o.line))
      if (S.x.rank.some(k => k.t === o.sel)) { S.sel = o.sel; S.done = true; S.say = String(o.say || '').slice(0, 60) }
      return
    }
  } catch {}
  const d = inBank(today()) ? today() : 1
  load(d, BANK[d - 1])
  if (want && want !== d) openNo(want)
}
// 뽑은 패 하나는 오른쪽에 따로 둔다
const handOf = () => { const a = S.x.q.h.slice(), d = a.splice(S.draw, 1)[0]; return [a, d] }

/* ---------- 화면 ---------- */
function board() {
  const { q, a, best } = shown(), [hand, drawn] = handOf()
  const one = (t, k, extra = '') => {
    const cls = S.done ? (t === best.t ? ' best' : '') + (t === S.sel ? ' mine' : '') : S.sel === t && S.at === k ? ' on' : ''
    return h('button', { type: 'button', className: `t k-${t}${extra}${cls}`, disabled: S.done, title: name(t), ariaLabel: name(t), ariaPressed: String(!S.done && S.sel === t && S.at === k),
      onclick: () => { const again = S.sel === t && S.at === k; S.sel = again ? null : t; S.at = again ? null : k; render(); document.querySelectorAll('.hand button')[k].focus({ preventScroll: true }) } })
  }
  return h('div', { className: 'felt' },
    h('div', { className: 'top' }, h('i', null, `${WIND[q.b - 1]}장`), h('i', null, `${WIND[q.j - 1]}가`), h('i', { className: 'turn' }, `${q.t}순`), h('button', { type: 'button', className: 'no', title: '번호로 다른 문제 열기', ariaExpanded: String(!!S.findOpen), onclick: () => { S.findOpen = !S.findOpen; render(); if (S.findOpen) document.getElementById('find').focus() } }, isDaily(S.no) ? h('small', null, '오늘의 문제') : null, codeOf(S.no))),
    h('div', { className: 'doras' }, h('div', null, h('small', null, '도라표시패'), tile(q.ind)), h('b', null, `도라는 ${name(a.dora)}`)),
    h('div', { className: 'shout' }, '뭘 버릴까?'),
    h('div', { className: 'hand' }, hand.map((t, i) => one(t, i)), one(drawn, 13, ' drawn')),
    S.done ? h('div', { className: 'key' }, h('span', null, Object.assign(h('i'), { style: 'color:#35c07a' }), '정답'), S.sel !== best.t ? h('span', null, Object.assign(h('i'), { style: 'color:#ff8a1f' }), '내가 고른 패') : null) : null)
}
const accTiles = acc => h('div', { className: 'acc' }, acc.map(([t, n]) => h('span', null, tile(t), `${n}장`)))
const whyList = list => list.map(([t, s, acc]) => h('div', { className: 'why' }, h('b', null, t), h('p', null, s), acc ? accTiles(acc) : null))
const kindOf = b => b.kind === 'solo' ? '외톨이' : KIND[b.kind]
function submit() {
  if (!S.sel || S.done) return
  S.done = true
  S.findOpen = false
  S.say = pick(mineOf().grade.say)
  prepare()
  render()
  document.getElementById('grade').scrollIntoView({ block: 'start' })
}
// 공동 1등을 골랐으면 그 패를 정답으로 보여 준다
const shown = () => { const me = S.done && mineOf(); return me && me.r >= .985 && me !== S.x.best ? { ...S.x, best: me, a: { ...S.x.a, inner: false } } : S.x }
const mineOf = () => S.x.rank.find(o => o.t === S.sel)
const rankText = o => `버릴 수 있는 ${S.x.rank.length}종 중 ${o.r >= .985 && S.x.ties > 1 ? '공동 ' : ''}${o.rank}등`
function result() {
  const x = shown(), me = mineOf(), { best } = x, tag = W.tagOf(x, me), others = x.rank.filter(o => o !== best && o.r >= .985)
  return [
    h('div', { className: `card grade ${me.grade.id}`, id: 'grade' }, h('div', { className: 'ic' }, me.grade.icon), h('div', { className: 'nm' }, me.grade.name),
      h('div', { className: 'rk' }, `${name(me.t)} · ${rankText(me)}`), h('p', null, S.say), tag ? h('div', { className: 'tag' }, tag) : null),
    h('div', { className: 'row' }, btn('다음 문제', another, 'gold'), btn('다시 풀기', () => { load(S.no, S.line); render(); scrollTo(0, 0) })),
    h('div', { className: 'card' }, h('div', { className: 'ans' }, tile(best.t), h('b', null, me === best ? `${name(best.t)}, 정답이에요!` : `정답은 ${name(best.t)}`, others.length ? h('small', null, `${others.map(o => name(o.t)).join(', ')}도 거의 차이 없는 공동 1등이에요`) : null)), whyList(W.whyBest(x))),
    me !== best ? h('div', { className: 'card' }, h('div', { className: 'ans' }, tile(me.t), h('b', null, `내가 고른 ${name(me.t)}`, h('small', null, `정답의 ${Math.round(me.r * 100)}%만큼 벌 수 있어요`))), whyList(W.whyMine(x, me))) : null,
    h('div', { className: 'card' }, h('h2', null, '손패를 묶음으로 나누면'), h('div', { className: 'blocks' }, E.blocks(E.count(x.q.h)).b.slice().sort((p, r) => (p.kind === 'solo') - (r.kind === 'solo') || p.ids[0] - r.ids[0]).map(b => h('div', null, h('div', { className: 'g' }, b.ids.map(i => tile(E.str(i)))), kindOf(b))))),
    h('div', { className: 'card rank' }, h('h2', null, `${x.rank.length}종 전체 순위`), x.rank.map(o => {
      const bar = h('i'); bar.style.width = Math.max(2, o.r * 100) + '%'
      return h('details', { className: `${o === me ? 'me ' : ''}` }, h('summary', null, h('span', null, `${o.rank}등`), tile(o.t), h('span', { className: `nm ${o.grade.id}` }, `${o.grade.name}`), h('span', { className: `bar ${o.grade.id}` }, bar), h('span', { className: 'n' }, o.back ? '멀어짐' : `${o.n}장`), h('p', null, W.shortWhy(x, o))),
        h('div', null, o.back ? '완성에서 한 걸음 멀어지는 패예요. ' : `도움 되는 패 ${o.acc.length}종 ${o.n}장. `, `완성 확률 약 ${o.win.toFixed(0)}%, 완성하면 평균 ${won(o.avg)}점.`, o.back ? null : accTiles(o.acc)))
    }), h('p', { style: 'margin:12px 0 0;font-size:13px;color:#6b604f' }, '한 줄을 누르면 도움 되는 패가 보여요. 막대는 정답을 100으로 봤을 때 얼마나 버는지예요.')),
    h('div', { className: 'row' }, btn('문제 그림 저장', () => showImage(false)), btn('정답 그림 저장', () => showImage(true)), isDaily(S.no) ? null : btn('오늘의 문제', () => openNo(today()))),
  ]
}
const rules = () => h('details', { className: 'card fold' }, h('summary', null, '순위는 이렇게 정해요'),
  h('ol', null, W.RULES.map(([t, s]) => h('li', null, h('b', null, t), h('span', null, s)))),
  h('p', null, `문제마다 패를 하나씩 버리고 끝까지 쳤을 때 평균 몇 점을 버는지 계산해요. 위 규칙으로 고른 1등과 계산한 1등이 같은 문제만 내요.`), h('p', null, `문제마다 번호가 있고, 같은 번호는 누가 열어도 같은 문제예요. B는 미리 만들어둔 문제, A는 그 자리에서 자동으로 만든 문제예요. 오늘의 문제는 B0001부터 하루에 하나씩 나와요.`),
  h('p', null, '울지 않고 리치로 간다고 보고 계산해요. 다른 사람의 버림패와 수비는 따지지 않아요. 확률과 점수는 어림값이에요.'),
  h('p', null, '등급: ' + W.GRADES.map(g => `${g.icon} ${g.name}`).join(' → ')))
// 번호로 문제 찾기
function finder() {
  const input = h('input', { id: 'find', type: 'text', autocomplete: 'off', autocapitalize: 'characters', spellcheck: false, maxLength: 20, placeholder: 'B0001', value: S.find, ariaLabel: '문제 번호' })
  const clean = () => { const v = tidy(input.value); if (v !== input.value) input.value = v; S.find = v }
  input.oninput = e => { if (!e.isComposing) clean() }
  input.addEventListener('compositionend', clean)
  const f = h('form', { className: 'find' }, input, h('button', { type: 'submit' }, '번호로 열기'))
  f.onsubmit = e => { e.preventDefault(); clean(); if (/\d/.test(S.find)) openNo(noOf(S.find)) }
  return f
}
function render() {
  document.getElementById('view').replaceChildren(...[
    board(),
    S.findOpen ? finder() : null,
    S.msg ? h('p', { className: 'note', role: 'status' }, S.msg) : null,
    S.done ? result() : [
      h('div', { className: 'card ask' }, h('p', { className: 'hint' }, S.sel ? `${josa(name(S.sel), '을', '를')} 버릴까요?` : '14장 중에 버릴 패를 눌러 주세요'), Object.assign(btn(S.sel ? `${name(S.sel)} 버리기` : '패를 먼저 골라요', submit, 'cta'), { disabled: !S.sel })),
      h('div', { className: 'row' }, btn('문제 그림 저장', () => showImage(false)), btn('다른 문제', another), isDaily(S.no) ? null : btn('오늘의 문제', () => openNo(today())))],

    rules(),
    !window.claude ? null : h('a', { className: 'other', href: 'https://5344-lang.github.io/mahjong/score/', target: window.claude ? '_blank' : null, rel: 'noopener' }, '화료는 했는데 점수를 모름🥵', h('small', null, '점수 계산도 연습해 보세요')),
  ].flat(Infinity).filter(Boolean))
  save()
}

/* ---------- 그림 저장 ---------- */
const loadImg = src => new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = no; i.src = src })
async function makeImage(withAnswer) {
  // 정답 그림은 남에게 보내는 것이라 내가 고른 패와 등급은 넣지 않는다
  const x = S.x, { q, a, best } = x, [hand, drawn] = handOf()
  const whys = withAnswer ? W.whyBest(x) : []
  try { await document.fonts.load('800 40px "Pretendard Variable"', JSON.stringify([whys, x.rank.map(o => W.shortWhy(x, o)), '등급별로 보면 거의 차이 없는 도 김마작 뭘 버려야 할지 모름 도라표시패 도라는 동남서북장가순 쯔모 정답은 정답이에요! 내가 고른 패 버릴 수 있는 종 중 공동 등 전체 순위 혼천작성호걸사초심노텐 만통삭백발중적 멀어짐', W.GRADES])) } catch {}
  await Promise.all(shout.map(f => f.load().catch(() => {})))
  const cache = {}
  for (const k of new Set(['front', q.ind, ...q.h, ...x.rank.map(o => o.t), ...best.acc.map(v => v[0])])) cache[k] = await loadImg(TILES[k])
  const WD = 1080, P = 64, cv = document.createElement('canvas'), g = cv.getContext('2d')
  cv.width = WD; cv.height = 4200
  const font = (size, w = 700) => { g.font = `${w} ${size}px ${FAMILY}` }
  const text = (s, x, y, color, align = 'left') => { g.fillStyle = color; g.textAlign = align; g.fillText(s, x, y) }
  const wrap = (s, max) => { const out = []; let line = ''; for (const w of s.split(' ')) { const n = line ? line + ' ' + w : w; if (g.measureText(n).width <= max) line = n; else { out.push(line); line = w } } return out.concat(line) }
  const rect = (x, y, w, hh, r, fill, stroke, lw = 2) => { g.beginPath(); g.roundRect ? g.roundRect(x, y, w, hh, r) : g.rect(x, y, w, hh); if (fill) { g.fillStyle = fill; g.fill() } if (stroke) { g.strokeStyle = stroke; g.lineWidth = lw; g.stroke() } }
  const draw = (t, x, y, w) => { const hh = w * 4 / 3; rect(x + 1, y + 7, w - 2, hh, w * .12, '#d9b25a'); g.drawImage(cache.front, x, y, w, hh); g.drawImage(cache[t], x + w * .08, y + hh * .08, w * .84, hh * .84) }
  const shoutText = (s, size, y, color, lw, rot = 0) => { g.save(); g.translate(WD / 2, y); g.rotate(rot * Math.PI / 180); g.font = `${size}px Shout, ${FAMILY}`; g.textAlign = 'center'; g.lineJoin = 'round'; g.lineWidth = lw; g.strokeStyle = '#fff'; g.strokeText(s, 0, 0); g.fillStyle = color; g.fillText(s, 0, 0); g.restore() }
  { // 배경: 위쪽이 은은하게 밝은 그라데이션 (화면과 같은 모양)
    const bg = g.createRadialGradient(0, 0, 0, 0, 0, 1300); bg.addColorStop(0, '#4d9bd6'); bg.addColorStop(.55, '#3179b4'); bg.addColorStop(1, '#2a6ca4')
    g.fillStyle = '#2a6ca4'; g.fillRect(0, 0, WD, 4200); g.save(); g.translate(WD / 2, 470); g.scale(1, 1.32); g.fillStyle = bg; g.fillRect(-WD, -500, WD * 2, 2000); g.restore()
  }
  try { await document.fonts.load('46px Brush', '김마작x아보카도') } catch {}
  g.font = `33px Brush, ${FAMILY}`; text('🀄 김마작x아보카도 🥑', WD / 2, 60, '#fff', 'center')
  try { await document.fonts.load('60px Title', '뭘 버려야 할지 모름🤯') } catch {}
  g.font = `74px Title, ${FAMILY}`; g.save(); g.textAlign = 'center'; g.lineJoin = 'round'; g.strokeStyle = '#2468a0'; g.lineWidth = 12; g.strokeText('뭘 버려야 할지 모름🤯', WD / 2, 152); g.restore(); text('뭘 버려야 할지 모름🤯', WD / 2, 152, '#fff', 'center')
  // 문제 판
  let y = 190
  const BH = 640
  rect(28, y, WD - 56, BH, 36, '#1c5789', '#e9cf92', 5)
  let bx = 60
  for (const [s, f, c] of [[`${WIND[q.b - 1]}장`, '#fff', '#163a5c'], [`${WIND[q.j - 1]}가`, '#fff', '#163a5c'], [`${q.t}순`, '#ffd23f', '#3a2500']]) { font(33, 800); const w = g.measureText(s).width + 44; rect(bx, y + 32, w, 60, 30, f); text(s, bx + 22, y + 74, c); bx += w + 12 }
  font(42, 800); text(codeOf(S.no), WD - 60, y + 77, '#fdf6e3', 'right')
  font(28); text('도라표시패', 60, y + 142, '#f3e3b5'); draw(q.ind, 60, y + 158, 66)
  font(38, 800); text(`도라는 ${name(a.dora)}`, 148, y + 216, '#f3e3b5')
  shoutText('뭘 버릴까?', 108, y + 392, '#ff5a0a', 20, -3)
  const tw = 67, GAP = 24, all = [...hand, drawn], hx = (WD - 14 * tw - GAP) / 2, hy = y + 490
  all.forEach((t, i) => {
    const tx = hx + i * tw + (i === 13 ? GAP : 0)
    draw(t, tx + 2, hy, tw - 4)
    if (withAnswer && t === best.t) rect(tx, hy - 3, tw, (tw - 4) * 4 / 3 + 13, 9, null, '#35c07a', 7)
  })
  font(27); text('쯔모', hx + 14 * tw + GAP - 2, hy - 16, '#f3e3b5', 'right')
  y += BH + 24
  if (!withAnswer) { font(46, 800); text('여러분이라면 뭘 버리나요?', WD / 2, y + 56, '#fdf6e3', 'center'); y += 90 } else {
    const COL = { g6: ['#d08a00', '#8a5f00'], g5: ['#1f7a4d', '#145238'], g4: ['#1d6fa8', '#134b73'], g3: ['#c25a12', '#7c3a0c'], g2: ['#6d6256', '#4d453c'], g1: ['#a08200', '#5f5210'], g0: ['#a32d2d', '#571717'] }
    // 정답과 이유
    const lines = [], ties = x.rank.filter(o => o !== best && o.r >= .985)
    for (const [t, s, acc] of whys) { lines.push(['h', t]); font(30, 500); wrap(s, WD - 2 * P).forEach(l => lines.push(['p', l])); if (acc) for (let i = 0; i < acc.length; i += 14) lines.push(['t', acc.slice(i, i + 14)]) }
    const LH = { h: 62, p: 46, t: 132 }, CH = 172 + lines.reduce((s, l) => s + LH[l[0]], 0)
    rect(28, y, WD - 56, CH, 36, '#fdf8ec')
    draw(best.t, P, y + 32, 72); font(50, 800); text(`정답은 ${name(best.t)}`, P + 98, y + (ties.length ? 80 : 98), '#163a5c')
    if (ties.length) { font(28); text(`${ties.map(o => name(o.t)).join(', ')}도 거의 차이 없는 공동 1등`, P + 98, y + 122, '#6b604f') }
    let ly = y + 142
    for (const [k, v] of lines) {
      if (k === 'h') { font(34, 800); text(v, P, ly + 46, '#8c2318') } else if (k === 'p') { font(30, 500); text(v, P, ly + 34, '#4d4437') }
      else v.forEach(([t, n], i) => { draw(t, P + i * 67, ly + 10, 54); font(24, 700); text(`${n}장`, P + i * 67 + 27, ly + 118, '#6b604f', 'center') })
      ly += LH[k]
    }
    y += CH + 24
    // 등급마다 어떤 패가 왜 들어가는지
    const TX = P + 84, items = []
    for (const gr of W.GRADES) {
      const list = x.rank.filter(o => o.grade === gr)
      if (!list.length) continue
      items.push({ gr, hh: 84 })
      // 이유가 같은 패는 한 줄로 묶는다
      const same = new Map()
      list.forEach(o => { const w = W.shortWhy(x, o); same.set(w, [...(same.get(w) || []), o]) })
      for (const [w, os] of same) { font(29, 500); const tx = TX + (os.length - 1) * 60, ls = wrap(w, WD - P - tx - 8); items.push({ os, tx, ls, hh: Math.max(94, 58 + ls.length * 40) }) }
    }
    const RH = 100 + items.reduce((s, i) => s + i.hh, 0) + 24
    rect(28, y, WD - 56, RH, 36, '#fdf8ec')
    font(38, 800); text('등급별로 보면', P, y + 72, '#8c2318')
    let ry = y + 100
    for (const it of items) {
      if (it.gr) {
        const [c, dark] = COL[it.gr.id]; font(36, 800)
        rect(P - 12, ry + 14, WD - 2 * P + 24, 58, 14, dark); text(`${it.gr.icon} ${it.gr.name}`, P + 8, ry + 56, '#fff')
      } else {
        const label = it.os.map(o => name(o.t)).join(', ')
        it.os.forEach((o, i) => draw(o.t, P + 4 + i * 60, ry + 8, 54)); font(32, 800); text(label, it.tx, ry + 38, '#2b2116')
        const w = g.measureText(label).width; font(26, 700); text([...new Set(it.os.map(o => o.rank))].join(', ') + '등', it.tx + w + 14, ry + 37, '#6b604f')
        font(29, 500); it.ls.forEach((l, i) => text(l, it.tx, ry + 78 + i * 40, '#4d4437'))
      }
      ry += it.hh
    }
    y += RH
  }
  const out = document.createElement('canvas'); out.width = WD; out.height = y + 28; out.getContext('2d').drawImage(cv, 0, 0)
  return out
}
let downloads = null
window.claude?.use?.('downloads').then(d => { downloads = d })
async function showImage(withAnswer) {
  const cv = await makeImage(withAnswer), url = cv.toDataURL('image/png'), filename = `nanikiru-${codeOf(S.no)}-${withAnswer ? 'answer' : 'quiz'}.png`
  const note = h('p', { className: 'note' }, '그림을 길게 누르거나 오른쪽 클릭해서 저장할 수도 있어요.')
  const close = () => { dlg.remove(); removeEventListener('keydown', esc) }, esc = e => { if (e.key === 'Escape') close() }
  const keep = async () => {
    try {
      const blob = await new Promise((ok, no) => cv.toBlob(b => b ? ok(b) : no(new Error('blob')), 'image/png'))
      if (downloads) return await downloads.save({ filename, data: blob })
      const l = h('a', { href: URL.createObjectURL(blob), download: filename }); document.body.append(l); l.click(); l.remove(); setTimeout(() => URL.revokeObjectURL(l.href), 60000)
    } catch { note.textContent = '저장하지 못했어요. 그림을 길게 누르거나 오른쪽 클릭해 저장해 주세요.' }
  }
  const dlg = h('div', { className: 'dlg', role: 'dialog', ariaLabel: '그림 저장' }, h('div', { className: 'row' }, btn('그림 저장', keep, 'gold'), btn('닫기', close)), note, h('img', { src: url, alt: withAnswer ? '정답 그림' : '문제 그림' }))
  dlg.onclick = e => { if (!e.target.closest('img, button')) close() }
  addEventListener('keydown', esc)
  document.body.append(dlg)
}
start()
render()
prepare()
