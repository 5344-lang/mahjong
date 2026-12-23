# 뭘 버려야 할지 모름

리치마작 나니키루(무엇을 버릴까) 연습 사이트예요. 14장 중에 버릴 패를 고르면 등수와 등급(혼천부터 노텐까지), 이유가 나와요.

- 사이트: https://5344-lang.github.io/mahjong/nanikiru/
- 만든이: 김마작 ([마작보드](https://mahjongboard.tistory.com))
- 짝꿍 사이트: [화료는 했는데 점수를 모름](https://5344-lang.github.io/mahjong/score/)

## 문제 번호

- B0001부터: 미리 만들어둔 문제예요. 오늘의 문제는 2026-12-24가 B0001이고 하루에 하나씩 넘어가요.
- A0001부터 A999999까지: 브라우저에서 바로 계산해 만드는 문제예요. 같은 번호는 누가 열어도 같은 문제예요.
- 주소 끝에 `#b0002`처럼 번호를 붙이면 그 문제가 바로 열려요.

번호가 바뀌지 않으려면 `source/src/bank.txt`의 순서, `source/gen/live.wasm`, `source/src/filter.js`, `source/src/engine.js`, `source/src/weights.json`을 바꾸지 말아야 해요. 새 B 문제는 `bank.txt` 맨 뒤에만 더해요.

## 사용한 자료

- 패 그림: [riichi-mahjong-tiles](https://github.com/FluffyStuff/riichi-mahjong-tiles) (CC0)
- 글꼴: Pretendard, Bagel Fat One, Gasoek One, Dokdo (SIL Open Font License 1.1)
