# 화료는 했는데 점수를 모름

리치마작 역·판·부·점수 맞히기 사이트예요. 랜덤 문제를 풀거나, 직접 문제를 만들어 문제 그림과 해설 그림으로 저장할 수 있어요.

- 사이트: https://5344-lang.github.io/mahjong/
- 만든이: 김마작 ([마작보드](https://mahjongboard.tistory.com))
- 설치나 빌드 없이 `score/index.html` 하나로 동작해요.

## 사용한 자료

- 점수 계산: [riichi, agari, syanten](https://github.com/takayama-lily) (MIT License, Copyright (c) 2020 takayama-lily). 라이선스 전문은 `score/index.html` 안에 있어요.
- 글꼴: Pretendard, Bagel Fat One, Gasoek One, Dokdo (SIL Open Font License 1.1)

## 파일

- `index.html`: 점수 퀴즈와 나니키루 중에 고르는 화면. `score/`: 점수 퀴즈(몇 판 몇 부). `nanikiru/`: 나니키루(뭘 버려야 할지 모름). `guide/`: 점수 계산법, 부 계산, 역 목록, 용어 설명. `about.html`(소개와 사용법), `privacy.html`
- `ads.js`: 애드센스 승인 뒤 `SLOT`에 광고 단위 번호를 넣으면 하단 광고가 켜져요.
- `tiles/`: [riichi-mahjong-tiles](https://github.com/FluffyStuff/riichi-mahjong-tiles) (CC0)
- ads.txt는 [5344-lang.github.io](https://github.com/5344-lang/5344-lang.github.io) 저장소에 있어요.
