### S4 round 1 — wf_3122bd18-b36 (30 agent, 95,803 out-tok)

| label | model | calls | out | in | cache_read | s |
|---|---|--:|--:|--:|--:|--:|
| review:bugs | claude-opus-5-5 | 18 | 15,509 | 36 | 1,390,063 | 181 |
| review:measurement | claude-opus-5-5 | 12 | 15,080 | 24 | 905,365 | 179 |
| review:conventions | claude-opus-5-5 | 17 | 10,975 | 34 | 1,177,131 | 143 |
| synthesize:report | claude-sonnet-5-5 | 2 | 9,482 | 4 | 55,412 | 56 |
| baseline:diffBase | claude-sonnet-5-5 | 3 | 7,736 | 6 | 97,832 | 43 |
| machine:bash tests/scripts/run-tests.sh --manh m | claude-haiku-5-5 | 14 | 7,041 | 28 | 527,627 | 1508 |
| machine:bash tests/scripts/run-tests.sh --manh m | claude-haiku-5-5 | 6 | 4,067 | 12 | 173,979 | 939 |
| machine:bash tests/scripts/run-tests.sh --manh m | claude-haiku-5-5 | 7 | 4,011 | 14 | 220,249 | 1072 |
| triage | claude-sonnet-5-5 | 2 | 3,618 | 4 | 39,573 | 27 |
| refute:gate-card.js | claude-sonnet-5-5 | 4 | 1,492 | 8 | 116,903 | 23 |
| refute:so-gioi-han.cjs | claude-sonnet-5-5 | 4 | 1,373 | 8 | 123,830 | 20 |
| machine:bash _acceptance/so-gioi-han-co-nguong/r | claude-haiku-5-5 | 2 | 1,178 | 4 | 38,337 | 13 |
| machine:bash -c 'set -o pipefail; bash tests/plu | claude-haiku-5-5 | 2 | 1,104 | 4 | 38,424 | 206 |
| machine:bash _acceptance/so-gioi-han-co-nguong/r | claude-haiku-5-5 | 2 | 1,054 | 4 | 38,337 | 10 |
| machine:bash _acceptance/so-gioi-han-co-nguong/r | claude-haiku-5-5 | 2 | 1,007 | 4 | 38,337 | 11 |
| machine:bash tests/workflows/run-tests.sh | claude-haiku-5-5 | 2 | 1,000 | 4 | 38,368 | 111 |
| refute:so-gioi-han.cjs | claude-sonnet-5-5 | 2 | 984 | 4 | 37,033 | 14 |
| machine:bash _acceptance/so-gioi-han-co-nguong/r | claude-haiku-5-5 | 2 | 923 | 4 | 38,337 | 10 |
| machine:bash -c 'set -o pipefail; bash tests/plu | claude-haiku-5-5 | 2 | 872 | 4 | 38,424 | 58 |
| machine:bash _acceptance/so-gioi-han-co-nguong/r | claude-haiku-5-5 | 2 | 858 | 4 | 38,337 | 7 |
| machine:bash _acceptance/so-gioi-han-co-nguong/r | claude-haiku-5-5 | 2 | 789 | 4 | 38,337 | 9 |
| machine:bash _acceptance/so-gioi-han-co-nguong/r | claude-haiku-5-5 | 2 | 780 | 4 | 38,337 | 8 |
| machine:bash _acceptance/so-gioi-han-co-nguong/r | claude-haiku-5-5 | 2 | 776 | 4 | 38,337 | 8 |
| machine:bash tests/scripts/run-tests.sh --manh b | claude-haiku-5-5 | 2 | 765 | 4 | 34,940 | 249 |
| machine:bash tests/hooks/run-tests.sh | claude-haiku-5-5 | 2 | 725 | 4 | 38,368 | 12 |
| machine:node tests/scripts/kiem-ban-cai.ca.mjs - | claude-haiku-5-5 | 2 | 704 | 4 | 38,394 | 6 |
| machine:bash -c 'set -o pipefail; bash tests/plu | claude-haiku-5-5 | 2 | 577 | 4 | 38,424 | 114 |
| machine:node plugins/acceptance-gate/scripts/pro | claude-haiku-5-5 | 2 | 521 | 4 | 38,384 | 6 |
| machine:bash _acceptance/so-gioi-han-co-nguong/r | claude-haiku-5-5 | 2 | 457 | 4 | 38,337 | 7 |
| capture:provenance | claude-sonnet-5-5 | 2 | 345 | 4 | 33,749 | 7 |


wall: 4395s

| vai tro | agents | out | cache_read | wall s | bat dau | ket thuc |
|---|--:|--:|--:|--:|---|---|
| baseline | 1 | 7,736 | 97,832 | 43 | 15:13:15 | 15:13:59 |
| review | 3 | 41,564 | 3,472,559 | 190 | 15:13:15 | 15:16:25 |
| machine | 20 | 29,209 | 1,570,614 | 4281 | 15:13:15 | 16:24:36 |
| triage | 1 | 3,618 | 39,573 | 27 | 16:24:36 | 16:25:03 |
| refute | 3 | 3,849 | 277,766 | 24 | 16:25:03 | 16:25:27 |
| capture | 1 | 345 | 33,749 | 7 | 16:25:27 | 16:25:34 |
| synthesize | 1 | 9,482 | 55,412 | 56 | 16:25:34 | 16:26:30 |

- **claude-opus-5-5**: 3 agent · 47 calls · out 41,564 · in 94 · cache_read 3,472,559 · cache_create 304,282
- **claude-sonnet-5-5**: 7 agent · 19 calls · out 25,030 · in 38 · cache_read 504,332 · cache_create 338,650
- **claude-haiku-5-5**: 20 agent · 61 calls · out 29,209 · in 122 · cache_read 1,570,614 · cache_create 887,151

### S4 round 2 — wf_68819ec1-af3 (28 agent, 74,703 out-tok)

| label | model | calls | out | in | cache_read | s |
|---|---|--:|--:|--:|--:|--:|
| review:measurement | claude-opus-5-5 | 10 | 9,319 | 20 | 571,108 | 115 |
| review:conventions | claude-opus-5-5 | 15 | 8,979 | 30 | 876,384 | 128 |
| synthesize:report | claude-sonnet-5-5 | 2 | 7,755 | 4 | 52,778 | 41 |
| baseline:diffBase | claude-sonnet-5-5 | 3 | 7,675 | 6 | 97,565 | 48 |
| review:bugs | claude-opus-5-5 | 17 | 6,926 | 34 | 1,055,908 | 126 |
| machine:bash tests/scripts/run-tests.sh --manh m | claude-haiku-5-5 | 14 | 6,759 | 28 | 555,581 | 1498 |
| machine:bash tests/scripts/run-tests.sh --manh m | claude-haiku-5-5 | 11 | 6,736 | 22 | 413,986 | 1258 |
| machine:bash tests/scripts/run-tests.sh --manh m | claude-haiku-5-5 | 6 | 2,990 | 12 | 174,766 | 902 |
| triage | claude-sonnet-5-5 | 2 | 2,077 | 4 | 38,753 | 16 |
| machine:bash tests/workflows/run-tests.sh | claude-haiku-5-5 | 2 | 1,933 | 4 | 38,197 | 116 |
| refute:so-gioi-han.cjs | claude-sonnet-5-5 | 2 | 1,414 | 4 | 34,144 | 12 |
| machine:bash _acceptance/so-gioi-han-co-nguong/r | claude-haiku-5-5 | 2 | 1,022 | 4 | 38,222 | 9 |
| machine:bash _acceptance/so-gioi-han-co-nguong/r | claude-haiku-5-5 | 2 | 959 | 4 | 38,222 | 12 |
| machine:bash _acceptance/so-gioi-han-co-nguong/r | claude-haiku-5-5 | 2 | 945 | 4 | 38,222 | 9 |
| machine:bash tests/hooks/run-tests.sh | claude-haiku-5-5 | 2 | 944 | 4 | 38,197 | 13 |
| machine:bash tests/scripts/run-tests.sh --manh b | claude-haiku-5-5 | 2 | 932 | 4 | 34,825 | 258 |
| machine:bash _acceptance/so-gioi-han-co-nguong/r | claude-haiku-5-5 | 2 | 761 | 4 | 38,222 | 11 |
| machine:bash -c 'set -o pipefail; bash tests/plu | claude-haiku-5-5 | 2 | 690 | 4 | 38,253 | 217 |
| machine:bash _acceptance/so-gioi-han-co-nguong/r | claude-haiku-5-5 | 2 | 682 | 4 | 38,222 | 9 |
| machine:bash _acceptance/so-gioi-han-co-nguong/r | claude-haiku-5-5 | 2 | 677 | 4 | 38,222 | 8 |
| machine:bash _acceptance/so-gioi-han-co-nguong/r | claude-haiku-5-5 | 2 | 672 | 4 | 38,222 | 8 |
| machine:node plugins/acceptance-gate/scripts/pro | claude-haiku-5-5 | 2 | 659 | 4 | 38,213 | 6 |
| machine:node tests/scripts/kiem-ban-cai.ca.mjs - | claude-haiku-5-5 | 2 | 612 | 4 | 38,223 | 7 |
| machine:bash -c 'set -o pipefail; bash tests/plu | claude-haiku-5-5 | 2 | 610 | 4 | 38,253 | 130 |
| machine:bash _acceptance/so-gioi-han-co-nguong/r | claude-haiku-5-5 | 2 | 606 | 4 | 38,222 | 9 |
| machine:bash -c 'set -o pipefail; bash tests/plu | claude-haiku-5-5 | 2 | 517 | 4 | 38,253 | 119 |
| machine:bash _acceptance/so-gioi-han-co-nguong/r | claude-haiku-5-5 | 2 | 506 | 4 | 38,222 | 10 |
| capture:provenance | claude-sonnet-5-5 | 2 | 346 | 4 | 33,578 | 6 |


wall: 4602s

| vai tro | agents | out | cache_read | wall s | bat dau | ket thuc |
|---|--:|--:|--:|--:|---|---|
| baseline | 1 | 7,675 | 97,565 | 48 | 17:00:39 | 17:01:27 |
| machine | 20 | 30,212 | 1,790,745 | 4526 | 17:00:39 | 18:16:05 |
| review | 3 | 25,224 | 2,503,400 | 135 | 17:00:39 | 17:02:54 |
| triage | 1 | 2,077 | 38,753 | 16 | 18:16:05 | 18:16:21 |
| refute | 1 | 1,414 | 34,144 | 12 | 18:16:21 | 18:16:33 |
| capture | 1 | 346 | 33,578 | 6 | 18:16:34 | 18:16:39 |
| synthesize | 1 | 7,755 | 52,778 | 41 | 18:16:40 | 18:17:21 |

- **claude-opus-5-5**: 3 agent · 42 calls · out 25,224 · in 84 · cache_read 2,503,400 · cache_create 232,958
- **claude-sonnet-5-5**: 5 agent · 11 calls · out 19,267 · in 22 · cache_read 256,818 · cache_create 256,528
- **claude-haiku-5-5**: 20 agent · 65 calls · out 30,212 · in 130 · cache_read 1,790,745 · cache_create 888,774

