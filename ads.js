// 애드센스 승인 뒤 광고 단위를 만들고 SLOT에 광고 단위 번호를 넣으면 하단 광고가 켜져요.
// 비어 있는 동안에는 광고 자리도, 구글 스크립트도 불러오지 않아요.
const SLOT = "";
const CLIENT = "ca-pub-0542794622304512";
const box = document.getElementById("ad");
if (SLOT && box) {
  box.innerHTML = '<small>광고</small><ins class="adsbygoogle" style="display:block" data-ad-format="auto" data-full-width-responsive="true"></ins>';
  Object.assign(box.lastChild.dataset, { adClient: CLIENT, adSlot: SLOT });
  box.hidden = false;
  const s = document.createElement("script");
  s.async = true;
  s.crossOrigin = "anonymous";
  s.src = "https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=" + CLIENT;
  s.onerror = () => { box.hidden = true; };
  document.head.append(s);
  (window.adsbygoogle = window.adsbygoogle || []).push({});
}
