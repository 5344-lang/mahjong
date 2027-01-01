# 화료는 했는데 점수를 모름

리치마작 역·판·부·점수 맞히기 사이트예요. 랜덤 문제를 풀거나, 직접 문제를 만들어 문제 그림과 해설 그림으로 저장할 수 있어요.

- 사이트: https://kimmajak.web.app/ (2026-12-30에 5344-lang.github.io/mahjong/에서 옮김)
- 만든이: 김마작 ([마작보드](https://mahjongboard.tistory.com))
- 설치나 빌드 없이 `site/score/index.html` 하나로 동작해요.

## 사용한 자료

- 점수 계산: [riichi, agari, syanten](https://github.com/takayama-lily) (MIT License, Copyright (c) 2020 takayama-lily). 라이선스 전문은 `site/score/index.html` 안에 있어요.
- 글꼴: Pretendard, Bagel Fat One, Dokdo (SIL Open Font License 1.1)

## 파일

새 주소에 올라가는 것은 `site/` 폴더예요(Firebase Hosting, 프로젝트 avocadomahjong, 사이트 kimmajak). main에 합쳐도 저절로 올라가지 않아요. 맨 바깥의 html은 옛 주소로 온 분을 새 주소로 보내는 화면이라 고치지 않아요. 바깥의 `tiles/`, `guide.css`, `ads.js`, `og.png`는 마작보드 블로그 등 다른 곳이 옛 주소로 불러 쓰는 파일이라 지우지 않아요.

아래는 `site/` 안의 파일이에요.

- `index.html`: 점수 퀴즈와 나니키루 중에 고르는 화면. `score/`: 점수 퀴즈(몇판몇부). 그 안의 화료계산 탭은 `/score/#calc`로 바로 열려요. `nanikiru/`: 뭘버릴까(뭘 버려야 할지 모름). `guide/`: 점수 계산법, 부 계산, 역 목록, 용어 설명. `about.html`(소개와 사용법), `privacy.html`
- `guide/first.html`: 처음 마작 치는 날(마작 순서, 아모스 탁, 마작 예절). `#machine`, `#manner`로 탭이 바로 열려요. 그림은 `guide/first/`에 있고 직접 그렸어요.
- `ads.js`: 애드센스 승인 뒤 `SLOT`에 광고 단위 번호를 넣으면 하단 광고가 켜져요.
- `tiles/`: [riichi-mahjong-tiles](https://github.com/FluffyStuff/riichi-mahjong-tiles) (CC0)
- `ads.txt`, `robots.txt`, `sitemap.xml`, `404.html`: 새 주소용. `nanikiru/source/`(바깥 폴더)는 뭘버릴까를 만드는 코드예요.
