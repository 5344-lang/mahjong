// 안내 화면: 한 번에 한 가지만 보여요. 스크립트가 꺼져 있으면 모든 내용이 차례로 보여요.
// .pick: 안의 칸(data-name) 중 하나만 고르는 버튼 줄, .pages: 한 장씩 넘기기, .topics: 주소로만 고르는 큰 주제
const on = (el) => {
  for (const x of el.parentElement.children) if (x.matches("[data-name],.page")) x.classList.toggle("on", x === el);
  el.parentElement.dispatchEvent(new Event("pick"));
};
const kids = (box) => [...box.children].filter((x) => x.matches("[data-name],.page"));

for (const box of document.querySelectorAll(".pick")) {
  const nav = document.createElement("nav");
  nav.className = "chips";
  nav.setAttribute("aria-label", "내용 고르기");
  for (const k of kids(box)) {
    const b = document.createElement("a");
    b.href = k.dataset.href || "#" + k.id;
    b.textContent = k.dataset.name;
    b.onclick = (e) => {
      if (k.dataset.href) return;
      e.preventDefault();
      history.replaceState(null, "", "#" + k.id);
      on(k);
    };
    nav.append(b);
  }
  if (box.dataset.cols) nav.style.setProperty("--n", box.dataset.cols);
  box.prepend(nav);
  box.addEventListener("pick", () => kids(box).forEach((k, i) => {
    k.classList.contains("on") ? nav.children[i].setAttribute("aria-current", "true") : nav.children[i].removeAttribute("aria-current");
  }));
}

for (const box of document.querySelectorAll(".pages")) {
  const list = kids(box), turn = document.createElement("div"), count = document.createElement("p");
  const button = (text, step) => {
    const b = document.createElement("button");
    b.type = "button";
    b.textContent = text;
    b.onclick = () => go(step);
    return b;
  };
  const back = button("이전", -1), next = button("다음", 1);
  turn.className = "turn";
  turn.append(back, next);
  count.className = "count";
  count.setAttribute("aria-live", "polite");
  const now = () => list.findIndex((x) => x.classList.contains("on"));
  const go = (step) => {
    const i = now() + step;
    on(list[i >= list.length ? 0 : Math.max(0, i)]);
    if (box.getBoundingClientRect().top < 0) box.scrollIntoView();
  };
  box.addEventListener("pick", () => {
    const i = now(), page = list[i], more = page.querySelector(":scope > details");
    count.textContent = `${i + 1} / ${list.length}`;
    page.prepend(count);
    // 넘기는 버튼은 더 읽을 내용 위에 두어 펼쳐도 자리가 안 바뀐다
    more ? more.before(turn) : page.append(turn);
    back.disabled = i === 0;
    next.textContent = i === list.length - 1 ? "처음으로" : "다음";
  });
  let x = null, y = 0;
  box.addEventListener("touchstart", (e) => { x = e.target.closest(".scroll") ? null : e.touches[0].clientX; y = e.touches[0].clientY; }, { passive: true });
  box.addEventListener("touchend", (e) => {
    if (x === null) return;
    const dx = e.changedTouches[0].clientX - x, dy = e.changedTouches[0].clientY - y, i = now();
    if (Math.abs(dx) < 60 || Math.abs(dx) < 2 * Math.abs(dy)) return;
    if (dx < 0 && i < list.length - 1) go(1);
    if (dx > 0 && i > 0) go(-1);
  }, { passive: true });
}

// 처음에는 모두 첫 칸. 주소에 #이 있으면 그 칸과 그 칸을 감싼 칸을 연다
function open() {
  const el = location.hash.length > 1 && document.getElementById(decodeURIComponent(location.hash.slice(1)));
  for (const box of document.querySelectorAll(".topics,.pick,.pages")) {
    const list = kids(box), pick = el && list.find((k) => k.contains(el));
    if (pick || box.classList.contains("topics") || !list.some((k) => k.classList.contains("on"))) on(pick || list.find((k) => !k.dataset.href && !k.dataset.skip));
  }
  const topic = document.querySelector(".topics > .on");
  if (topic) {
    document.querySelector("h1").textContent = topic.dataset.name;
    document.title = topic.dataset.name + " | 김마작의 마작 연습장";
  }
}
addEventListener("hashchange", () => { open(); scrollTo(0, 0); });
open();
// 탁자 고르기(amos 아모스, cn 중국탁). 점수 계산기와 같은 "mj-desk" 하나로 기억한다
const root = document.documentElement, desks = document.querySelectorAll(".desk");
function desk(k) {
  root.dataset.desk = k;
  for (const img of document.querySelectorAll("img[data-cn]")) {
    img.dataset.amos ||= img.getAttribute("src");
    img.src = img.dataset[k];
  }
  for (const b of document.querySelectorAll(".desk button")) b.setAttribute("aria-pressed", String(b.dataset.k === k));
}
for (const box of desks) {
  box.setAttribute("role", "group");
  box.setAttribute("aria-label", "탁자 고르기");
  if (!box.classList.contains("small")) box.classList.add("chips");
  for (const [k, name] of [["amos", "아모스"], ["cn", "중국탁"]]) {
    const b = document.createElement("button");
    b.type = "button";
    b.textContent = name;
    b.dataset.k = k;
    b.onclick = () => {
      // 보던 칸(켜기, 이물질 등)을 바꾼 탁자에서도 그대로 연다
      const name = document.querySelector(`.${root.dataset.desk} .pick > .on`)?.dataset.name;
      const same = [...document.querySelectorAll(`.${k} .pick > [data-name]`)].find((x) => x.dataset.name === name);
      if (same) on(same);
      if (location.hash.startsWith("#machine-")) history.replaceState(null, "", "#machine");
      try { localStorage.setItem("mj-desk", JSON.stringify(k)); } catch {}
      desk(k);
    };
    box.append(b);
  }
}
if (root.dataset.desk) desk(root.dataset.desk);
for (const e of ["storage", "pageshow"]) addEventListener(e, () => {
  let k = null;
  try { k = JSON.parse(localStorage.getItem("mj-desk")); } catch {}
  if (k && root.dataset.desk && k !== root.dataset.desk) desk(k);
});

// 점수표: 자와 친, 론과 쯔모
const table = document.getElementById("table");
if (table) {
  for (const td of table.querySelectorAll(".num td")) if (td.querySelector("small")) {
    const s = document.createElement("span");
    s.append(td.firstChild);
    td.querySelector("small").textContent = td.querySelector("small").textContent.replace(" / ", "/");
    td.prepend(s);
  }
  const state = { who: "ja", how: "ron" };
  const WORD = { jaron: "버린 사람이 혼자 다 내요.", jatsumo: "앞은 자 두 사람이 각자, 뒤는 친이 내는 점수예요.", chinron: "버린 사람이 혼자 다 내요.", chintsumo: '"올"은 세 사람이 각자 그 점수를 낸다는 뜻이에요.' };
  const bar = document.createElement("div"), word = document.getElementById("word");
  bar.className = "two";
  const paint = () => {
    table.dataset.who = state.who;
    table.dataset.how = state.how;
    word.textContent = WORD[state.who + state.how];
    // 점수가 하나도 없는 줄(론의 20부)은 뺀다
    for (const tr of table.querySelectorAll("tbody tr")) tr.hidden = [...tr.querySelectorAll("td")].every((td) => (td.querySelector(state.how === "ron" ? "span" : "small") || td).textContent.trim() === "-");
    for (const b of bar.querySelectorAll("button")) b.setAttribute("aria-pressed", String(state[b.dataset.k] === b.dataset.v));
  };
  for (const [k, list] of [["who", [["ja", "자"], ["chin", "친"]]], ["how", [["ron", "론"], ["tsumo", "쯔모"]]]]) {
    const g = document.createElement("div");
    g.className = "chips";
    for (const [v, text] of list) {
      const b = document.createElement("button");
      b.type = "button";
      b.textContent = text;
      b.dataset.k = k;
      b.dataset.v = v;
      b.onclick = () => { state[k] = v; paint(); };
      g.append(b);
    }
    bar.append(g);
  }
  table.prepend(bar);
  paint();
}
